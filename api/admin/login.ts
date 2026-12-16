import { verify, sign } from '../_lib/admin';

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, private');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email = '', password = '' } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Enter valid administrator credentials' });
  }

  try {
    if (!await verify(email, password)) {
      return res.status(401).json({ error: 'Invalid administrator credentials' });
    }

    const token = sign(email.toLowerCase().trim());
    res.setHeader(
      'Set-Cookie',
      `crimivex_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`
    );
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error('Administrator sign-in error:', error);
    return res.status(500).json({ error: 'Sign-in unavailable. Check administrator server configuration.' });
  }
}
