import { session } from '../../lib/crimivex-admin.js';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const authenticated = Boolean(session(req.headers.cookie || ''));
  res.setHeader('Cache-Control', 'no-store, private');
  return res.status(200).json({ authenticated });
}
