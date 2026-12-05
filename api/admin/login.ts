import crypto from 'node:crypto';
import { verify, sign } from '../_lib/admin';

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function rateLimitKey(req: any): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0] : Array.isArray(forwarded) ? forwarded[0] : '') ||
    req.socket?.remoteAddress || 'unknown';
  const secret = process.env.CRIMIVEX_SESSION_SECRET || 'crimivex-admin-rate-limit-fallback';
  return crypto.createHmac('sha256', secret).update(String(ip).trim()).digest('hex');
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = rateLimitKey(req);
  const now = Date.now();
  let bucket = attempts.get(key);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + WINDOW_MS };
    attempts.set(key, bucket);
  }
  if (bucket.count >= MAX_ATTEMPTS) {
    res.setHeader('Retry-After', String(Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))));
    return res.status(429).json({ error: 'Too many sign-in attempts. Please wait before trying again.' });
  }

  const { email = '', password = '' } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 1024) {
    bucket.count += 1;
    return res.status(400).json({ error: 'Invalid sign-in request' });
  }

  try {
    if (!await verify(email, password)) {
      bucket.count += 1;
      return res.status(401).json({ error: 'Invalid administrator credentials' });
    }
    attempts.delete(key);
    res.setHeader('Set-Cookie', 'crimivex_admin=' + sign(email.toLowerCase().trim()) + '; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800');
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error('CRIMIVEX administrator sign-in failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(503).json({ error: 'Sign-in unavailable. Check administrator configuration.' });
  }
}
