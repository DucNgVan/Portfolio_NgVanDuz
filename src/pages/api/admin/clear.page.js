import { clearAnalyticsData } from '@src/lib/analyticsDb';
import { isRequestAuthorized } from '@src/lib/adminAuth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isRequestAuthorized(req)) {
    return res.status(404).json({ error: 'Not found' });
  }

  try {
    await clearAnalyticsData();
    return res.status(200).json({ success: true, message: 'Analytics data wiped successfully' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
