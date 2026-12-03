import { createClearCookieHeader } from '@src/lib/adminAuth';

export default async function handler(req, res) {
  const clearCookie = createClearCookieHeader();
  res.setHeader('Set-Cookie', clearCookie);

  if (req.method === 'GET') {
    // If accessed via link/browser, redirect to /admin (which will now show 404!)
    res.writeHead(302, { Location: '/admin' });
    return res.end();
  }

  return res.status(200).json({ success: true, message: 'Logged out successfully' });
}
