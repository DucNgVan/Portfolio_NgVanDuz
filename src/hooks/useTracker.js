import { useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';

function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function parseClientEnvironment() {
  if (typeof window === 'undefined') {
    return { device: 'Desktop', browser: 'Browser', os: 'OS' };
  }

  const ua = navigator.userAgent || '';

  // In-app browsers
  let browser = 'Other';
  if (/Zalo/i.test(ua)) browser = 'Zalo In-App';
  else if (/FBAV|FBAN/i.test(ua)) browser = 'Facebook In-App';
  else if (/Instagram/i.test(ua)) browser = 'Instagram In-App';
  else if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  // Device
  let device = 'Desktop';
  const isMobile = /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isTablet) device = 'Tablet';
  else if (isMobile) device = 'Mobile';

  // OS
  let os = 'Other';
  if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/Linux/i.test(ua)) os = 'Linux';

  return { device, browser, os };
}

function detectAffiliateSource() {
  if (typeof window === 'undefined') return 'direct';

  // Check stored source first for session persistence
  const cachedSource = sessionStorage.getItem('duc_session_source');
  if (cachedSource) return cachedSource;

  const urlParams = new URLSearchParams(window.location.search);
  const refParam =
    urlParams.get('ref') ||
    urlParams.get('utm_source') ||
    urlParams.get('source');

  let detectedSource = 'direct';

  if (refParam) {
    const cleanRef = refParam.toLowerCase();
    if (cleanRef.includes('zalo')) detectedSource = 'zalo';
    else if (cleanRef.includes('linkedin')) detectedSource = 'linkedin';
    else if (cleanRef.includes('facebook') || cleanRef === 'fb') detectedSource = 'facebook';
    else if (cleanRef.includes('instagram') || cleanRef === 'ig') detectedSource = 'instagram';
    else if (cleanRef.includes('github')) detectedSource = 'github';
    else detectedSource = cleanRef;
  } else if (document.referrer) {
    const ref = document.referrer.toLowerCase();
    if (ref.includes('zalo.me')) detectedSource = 'zalo';
    else if (ref.includes('linkedin.com')) detectedSource = 'linkedin';
    else if (ref.includes('facebook.com') || ref.includes('fb.com')) detectedSource = 'facebook';
    else if (ref.includes('instagram.com')) detectedSource = 'instagram';
    else if (ref.includes('github.com')) detectedSource = 'github';
    else if (!ref.includes(window.location.hostname)) {
      try {
        const url = new URL(document.referrer);
        detectedSource = url.hostname.replace('www.', '');
      } catch (e) {
        detectedSource = 'other';
      }
    }
  }

  sessionStorage.setItem('duc_session_source', detectedSource);
  return detectedSource;
}

export function useTracker() {
  const router = useRouter();
  const sessionRef = useRef(null);
  const visitedPagesRef = useRef(new Set());
  const hasDownloadedCvRef = useRef(false);

  // Send payload to backend
  const sendTrackingData = useCallback((event = null) => {
    if (typeof window === 'undefined' || !sessionRef.current) return;

    const payload = {
      session: {
        ...sessionRef.current,
        pages_visited: Array.from(visitedPagesRef.current),
        has_downloaded_cv: hasDownloadedCvRef.current,
      },
      event,
    };

    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', blob);
    } else {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    }
  }, []);

  // Initialize or restore session
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Visitor UUID
    let visitorId = localStorage.getItem('duc_visitor_id');
    if (!visitorId) {
      visitorId = generateId('vst');
      localStorage.setItem('duc_visitor_id', visitorId);
    }

    // Session ID
    let sessionId = sessionStorage.getItem('duc_session_id');
    if (!sessionId) {
      sessionId = generateId('ses');
      sessionStorage.setItem('duc_session_id', sessionId);
    }

    const { device, browser, os } = parseClientEnvironment();
    const source = detectAffiliateSource();

    const urlParams = new URLSearchParams(window.location.search);
    const utm_source = urlParams.get('utm_source');
    const utm_medium = urlParams.get('utm_medium');
    const utm_campaign = urlParams.get('utm_campaign');

    sessionRef.current = {
      id: sessionId,
      visitor_id: visitorId,
      source,
      utm_source,
      utm_medium,
      utm_campaign,
      referrer: document.referrer || null,
      device,
      browser,
      os,
    };
  }, []);

  // Track pageviews
  useEffect(() => {
    const handleRouteChange = (url) => {
      const cleanPath = url.split('?')[0];
      if (cleanPath.startsWith('/admin')) return;

      visitedPagesRef.current.add(cleanPath);

      sendTrackingData({
        event_type: 'pageview',
        page: cleanPath,
        timestamp: new Date().toISOString(),
      });
    };

    // Initial page load
    if (router.asPath && !router.asPath.startsWith('/admin')) {
      handleRouteChange(router.asPath);
    }

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router, sendTrackingData]);

  // Track CV Downloads and section visibility
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Intercept CV Download clicks
    const handleGlobalClick = (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href') || '';
      const download = link.getAttribute('download');

      if (
        download === 'NguyenVanDuc_CV.pdf' ||
        href.includes('NguyenVanDuc_CV.pdf') ||
        (href.toLowerCase().includes('cv') && href.endsWith('.pdf'))
      ) {
        hasDownloadedCvRef.current = true;
        sendTrackingData({
          event_type: 'cv_download',
          page: router.asPath,
          timestamp: new Date().toISOString(),
          metadata: {
            fileName: 'NguyenVanDuc_CV.pdf',
            source: sessionRef.current?.source || 'direct',
          },
        });
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });

    // 2. Observe major sections for heatmap dwell time
    const observedSections = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            const sectionName =
              entry.target.getAttribute('id') ||
              entry.target.getAttribute('data-section') ||
              entry.target.tagName.toLowerCase();

            if (sectionName && !observedSections.has(sectionName)) {
              observedSections.add(sectionName);
              sendTrackingData({
                event_type: 'section_view',
                page: router.asPath,
                section: `#${sectionName}`,
                timestamp: new Date().toISOString(),
              });
            }
          }
        });
      },
      { threshold: [0.4] },
    );

    const scanAndObserveSections = () => {
      const sections = document.querySelectorAll(
        'section, #hero, #about, #skills, #projects, #certificates, #contact, footer',
      );
      sections.forEach((sec) => observer.observe(sec));
    };

    // Scan after initial DOM render
    const timer = setTimeout(scanAndObserveSections, 1500);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleGlobalClick, { capture: true });
      observer.disconnect();
    };
  }, [router.asPath, sendTrackingData]);

  return {
    trackEvent: (eventType, metadata = {}) => {
      sendTrackingData({
        event_type: eventType,
        page: router.asPath,
        timestamp: new Date().toISOString(),
        metadata,
      });
    },
  };
}
