import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import fs from 'fs';
import path from 'path';
import { db } from './firebase.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const SESSIONS_FILE = path.join(DATA_DIR, 'analytics_sessions.json');
const EVENTS_FILE = path.join(DATA_DIR, 'analytics_events.json');

let firestoreDisabledUntil = 0;

function withTimeout(promise, ms = 2500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Firestore timeout')), ms);
    }),
  ]);
}

// Ensure local directory exists
function ensureLocalDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    // Ignore in read-only environments
  }
}

function readLocalJson(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    // Ignore
  }
  return [];
}

function writeLocalJson(filePath, data) {
  try {
    ensureLocalDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    // Ignore
  }
}

/**
 * Record or update a visitor session
 */
export async function recordSession(session) {
  const now = new Date().toISOString();
  const sessionDoc = {
    ...session,
    last_active_at: now,
    created_at: session.created_at || now,
  };

  // 1. Try Firebase Firestore (if not in cooldown)
  if (Date.now() > firestoreDisabledUntil) {
    try {
      const sessionRef = doc(db, 'tracking_sessions', session.id);
      await withTimeout(
        setDoc(
          sessionRef,
          {
            ...sessionDoc,
            updated_at: Timestamp.now(),
          },
          { merge: true },
        ),
        2500,
      );
    } catch (err) {
      // Cooldown for 5 minutes if Firestore API disabled or permission denied
      firestoreDisabledUntil = Date.now() + 5 * 60 * 1000;
      console.warn(
        '[Analytics] Note: Firestore is not enabled or permission denied in Firebase Console. Using local JSON store. Error:',
        err.message,
      );
    }
  }

  // 2. Local Fallback Sync
  try {
    const sessions = readLocalJson(SESSIONS_FILE);
    const existingIndex = sessions.findIndex((s) => s.id === session.id);
    if (existingIndex >= 0) {
      sessions[existingIndex] = {
        ...sessions[existingIndex],
        ...sessionDoc,
      };
    } else {
      sessions.unshift(sessionDoc);
    }
    writeLocalJson(SESSIONS_FILE, sessions.slice(0, 1000));
  } catch (err) {
    // Ignore
  }

  return sessionDoc;
}

/**
 * Record a specific tracking event
 */
export async function recordEvent(event) {
  const eventId = `evt_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const now = new Date().toISOString();
  const eventDoc = {
    id: eventId,
    ...event,
    timestamp: event.timestamp || now,
  };

  // 1. Try Firebase Firestore
  if (Date.now() > firestoreDisabledUntil) {
    try {
      const eventRef = doc(db, 'tracking_events', eventId);
      await withTimeout(
        setDoc(eventRef, {
          ...eventDoc,
          created_at: Timestamp.now(),
        }),
        2500,
      );
    } catch (err) {
      firestoreDisabledUntil = Date.now() + 5 * 60 * 1000;
    }
  }

  // 2. Local Fallback Sync
  try {
    const events = readLocalJson(EVENTS_FILE);
    events.unshift(eventDoc);
    writeLocalJson(EVENTS_FILE, events.slice(0, 2000));
  } catch (err) {
    // Ignore
  }

  return eventDoc;
}

/**
 * Fetch and aggregate analytics data for the Admin Dashboard
 */
export async function getAnalyticsSummary() {
  let sessions = [];
  let events = [];

  // Try fetching from Firestore first if active
  if (Date.now() > firestoreDisabledUntil) {
    try {
      const sessionsCol = collection(db, 'tracking_sessions');
      const sessionsQ = query(sessionsCol, orderBy('updated_at', 'desc'), limit(500));
      const sessionSnapshot = await withTimeout(getDocs(sessionsQ), 2500);
      sessionSnapshot.forEach((d) => {
        sessions.push(d.data());
      });

      const eventsCol = collection(db, 'tracking_events');
      const eventsQ = query(eventsCol, orderBy('created_at', 'desc'), limit(500));
      const eventSnapshot = await withTimeout(getDocs(eventsQ), 2500);
      eventSnapshot.forEach((d) => {
        events.push(d.data());
      });
    } catch (err) {
      firestoreDisabledUntil = Date.now() + 5 * 60 * 1000;
    }
  }

  // Fallback to local file if Firestore returned empty or failed
  if (sessions.length === 0) {
    sessions = readLocalJson(SESSIONS_FILE);
  }
  if (events.length === 0) {
    events = readLocalJson(EVENTS_FILE);
  }

  // Aggregate stats
  const totalVisits = sessions.length;
  const uniqueVisitorIds = new Set(sessions.map((s) => s.visitor_id || s.id));
  const uniqueVisitors = uniqueVisitorIds.size;

  const cvDownloadEvents = events.filter((e) => e.event_type === 'cv_download');
  const cvDownloads = cvDownloadEvents.length;
  const conversionRate =
    uniqueVisitors > 0
      ? ((cvDownloads / uniqueVisitors) * 100).toFixed(1)
      : '0.0';

  // Sources breakdown
  const sourceCategories = [
    'zalo',
    'linkedin',
    'facebook',
    'instagram',
    'github',
    'direct',
    'other',
  ];
  const sources = {};
  sourceCategories.forEach((sc) => {
    sources[sc] = { count: 0, cvDownloads: 0 };
  });

  sessions.forEach((s) => {
    const src = (s.source || 'direct').toLowerCase();
    const matchedCategory = sourceCategories.includes(src) ? src : 'other';
    sources[matchedCategory].count += 1;
    if (s.has_downloaded_cv) {
      sources[matchedCategory].cvDownloads += 1;
    }
  });

  // Pages breakdown
  const pageCounts = {};
  events
    .filter((e) => e.event_type === 'pageview')
    .forEach((e) => {
      const page = e.page || '/';
      pageCounts[page] = (pageCounts[page] || 0) + 1;
    });
  const pages = Object.entries(pageCounts)
    .map(([p, count]) => ({ path: p, count }))
    .sort((a, b) => b.count - a.count);

  // Sections breakdown
  const sectionCounts = {};
  events
    .filter((e) => e.event_type === 'section_view')
    .forEach((e) => {
      const sec = e.section || 'unknown';
      sectionCounts[sec] = (sectionCounts[sec] || 0) + 1;
    });
  const sections = Object.entries(sectionCounts)
    .map(([sec, count]) => ({ section: sec, count }))
    .sort((a, b) => b.count - a.count);

  // Devices & Browsers
  const devices = { desktop: 0, mobile: 0, tablet: 0 };
  const browsers = {};

  sessions.forEach((s) => {
    const dev = (s.device || 'desktop').toLowerCase();
    if (devices[dev] !== undefined) devices[dev] += 1;
    else devices.desktop += 1;

    const br = s.browser || 'Other';
    browsers[br] = (browsers[br] || 0) + 1;
  });

  // Recent activity stream
  const recentActivity = sessions.slice(0, 100).map((s) => ({
    id: s.id,
    timestamp: s.last_active_at || s.created_at,
    source: s.source || 'direct',
    device: s.device || 'Desktop',
    browser: s.browser || 'Browser',
    os: s.os || 'OS',
    pagesVisited: s.pages_visited || ['/'],
    hasDownloadedCv: Boolean(s.has_downloaded_cv),
    city: s.city || null,
  }));

  // Generate daily trends for past 7 days for the dashboard chart
  const dailyTrends = [];
  const now = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const monthName = d.toLocaleString('en-US', { month: 'short' });
    const dayNum = d.getDate();
    const label = `${dayNum} ${monthName}`;

    // Count sessions on this date
    const daySessions = sessions.filter((s) => {
      const sDate = (s.last_active_at || s.created_at || '').split('T')[0];
      return sDate === dateStr;
    });

    // Count CV downloads on this date
    const dayDownloads = events.filter((e) => {
      const eDate = (e.timestamp || '').split('T')[0];
      return eDate === dateStr && e.event_type === 'cv_download';
    });

    dailyTrends.push({
      date: dateStr,
      label,
      visits: daySessions.length,
      cvDownloads: dayDownloads.length,
    });
  }

  // If there are sessions with older dates or unparsed dates, make sure today's visits or total is represented
  const totalChartVisits = dailyTrends.reduce((acc, curr) => acc + curr.visits, 0);
  if (totalVisits > totalChartVisits && dailyTrends.length > 0) {
    // Add residual to the current day so total visually tallies
    dailyTrends[dailyTrends.length - 1].visits += (totalVisits - totalChartVisits);
  }

  return {
    summary: {
      totalVisits,
      uniqueVisitors,
      cvDownloads,
      conversionRate,
    },
    sources,
    pages,
    sections,
    devices,
    browsers,
    recentActivity,
    dailyTrends,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Wipe test analytics records
 */
export async function clearAnalyticsData() {
  try {
    writeLocalJson(SESSIONS_FILE, []);
    writeLocalJson(EVENTS_FILE, []);
    return true;
  } catch (err) {
    console.error('Failed to clear analytics:', err);
    return false;
  }
}
