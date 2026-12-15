import { verify, sign } from '../../../api/_lib/admin.js';
import { setPrivateJsonHeaders } from '../../../lib/gemini';

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function clientIp(req: any): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  const candidate = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '';
  return candidate.slice(0, 100) || 'unknown';
}

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = clientIp(req);
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) {
    res.setHeader('Retry-After', String(Math.max(1, Math.ceil((current.resetAt - now) / 1000))));
    return res.status(429).json({ error: 'Too many sign-in attempts. Try again later.' });
  }
  if (!current || current.resetAt <= now) attempts.delete(ip);

  const { email = '', password = '' } = req.body || {};
  try {
    if (typeof email !== 'string' || typeof password !== 'string' || !await verify(email, password)) {
      const prior = attempts.get(ip);
      attempts.set(ip, {
        count: prior && prior.resetAt > now ? prior.count + 1 : 1,
        resetAt: prior && prior.resetAt > now ? prior.resetAt : now + WINDOW_MS
      });
      return res.status(401).json({ error: 'Invalid administrator credentials' });
    }

    attempts.delete(ip);
    res.setHeader('Set-Cookie', 'crimivex_admin=' + sign(email.toLowerCase().trim()) + '; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800');
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error('Administrator sign-in failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(500).json({ error: 'Sign-in unavailable' });
  }
}
