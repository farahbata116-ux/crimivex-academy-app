import { session } from '../_lib/admin';

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, private');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const admin = session(req.headers.cookie || '');
  return res.status(200).json({ authenticated: Boolean(admin) });
}
