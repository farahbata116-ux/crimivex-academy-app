import { session } from '../_lib/admin';

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, private');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  let authenticated = false;
  try { authenticated = Boolean(session(req.headers?.cookie)); } catch { authenticated = false; }
  return res.status(200).json({ authenticated });
}
