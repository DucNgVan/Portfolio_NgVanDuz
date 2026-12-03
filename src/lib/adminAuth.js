import crypto from 'crypto';

export const ADMIN_SECRET_KEY =
  process.env.ADMIN_SECRET_KEY || 'Nvd1795@@..';

const COOKIE_NAME = 'duc_admin_session';

/**
 * Sign session payload with HMAC-SHA256
 */
export function createSessionToken(username = 'ducngvan') {
  const timestamp = Date.now();
  const raw = `${username}:${timestamp}`;
  const hmac = crypto
    .createHmac('sha256', ADMIN_SECRET_KEY)
    .update(raw)
    .digest('hex');
  return Buffer.from(`${raw}:${hmac}`).toString('base64');
}

/**
 * Verify a session token string
 */
export function verifySessionToken(token) {
  if (!token) return false;

  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [username, timestampStr, signature] = decoded.split(':');
    if (!username || !timestampStr || !signature) return false;

    const timestamp = Number(timestampStr);
    const now = Date.now();
    // Valid for 30 days
    if (Number.isNaN(timestamp) || now - timestamp > 30 * 24 * 60 * 60 * 1000) {
      return false;
    }

    const expectedHmac = crypto
      .createHmac('sha256', ADMIN_SECRET_KEY)
      .update(`${username}:${timestamp}`)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedHmac),
    );
  } catch (e) {
    return false;
  }
}

/**
 * Parse cookies from request header
 */
export function parseCookies(req) {
  const cookieHeader = req?.headers?.cookie || '';
  const cookies = {};
  cookieHeader.split(';').forEach((item) => {
    const [name, ...rest] = item.split('=');
    if (name) {
      cookies[name.trim()] = decodeURIComponent(rest.join('=').trim());
    }
  });
  return cookies;
}

/**
 * Check if the incoming SSR request has a valid admin session
 */
export function isRequestAuthorized(req) {
  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  return verifySessionToken(token);
}

/**
 * Generate Set-Cookie header string for admin session
 */
export function createSessionCookieHeader(token, maxAgeDays = 30) {
  const isProd = process.env.NODE_ENV === 'production';
  const maxAge = maxAgeDays * 24 * 60 * 60;
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Strict${isProd ? '; Secure' : ''}`;
}

/**
 * Generate Set-Cookie header string to clear session (Logout)
 */
export function createClearCookieHeader() {
  const isProd = process.env.NODE_ENV === 'production';
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Strict${isProd ? '; Secure' : ''}`;
}
