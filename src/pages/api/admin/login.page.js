import {
  ADMIN_SECRET_KEY,
  createSessionCookieHeader,
  createSessionToken,
} from '@src/lib/adminAuth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { key } = req.body || {};

  if (!key || String(key).trim() !== ADMIN_SECRET_KEY) {
    // Add artificial delay to deter brute-force
    await new Promise((resolve) => setTimeout(resolve, 800));
    return res.status(401).json({ success: false, message: 'Invalid master key' });
  }

  const token = createSessionToken('ducngvan');
  const cookieHeader = createSessionCookieHeader(token, 30);
  res.setHeader('Set-Cookie', cookieHeader);

  return res.status(200).json({ success: true, message: 'Authenticated successfully' });
}
