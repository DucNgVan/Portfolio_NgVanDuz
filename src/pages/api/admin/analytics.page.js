import { getAnalyticsSummary } from '@src/lib/analyticsDb';
import { isRequestAuthorized } from '@src/lib/adminAuth';

export default async function handler(req, res) {
  if (!isRequestAuthorized(req)) {
    return res.status(404).json({ error: 'Not found' });
  }

  try {
    const summary = await getAnalyticsSummary();
    return res.status(200).json(summary);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
