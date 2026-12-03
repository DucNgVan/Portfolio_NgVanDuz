import { recordEvent, recordSession } from '@src/lib/analyticsDb';

export default async function handler(req, res) {
  // Allow beacon / CORS from the site domain
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date',
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    let body = req.body;
    // When sendBeacon is used with Blob/text, body might need JSON parsing
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        // use as-is
      }
    }

    const { session, event } = body || {};

    // Extract geo and IP metadata from Vercel / proxy headers
    const clientIp =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.headers['x-real-ip'] ||
      req.socket.remoteAddress ||
      'unknown';
    const city = req.headers['x-vercel-ip-city'] || null;
    const country = req.headers['x-vercel-ip-country'] || null;

    if (session && session.id) {
      await recordSession({
        ...session,
        ip: clientIp,
        city: city ? `${city}, ${country}` : country,
      });
    }

    if (event && event.event_type) {
      await recordEvent({
        ...event,
        session_id: session?.id || 'unknown',
        ip: clientIp,
      });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('[API /api/track] Error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
