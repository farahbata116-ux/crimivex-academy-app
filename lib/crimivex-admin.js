import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { promisify } from 'node:util';

const scrypt = promisify(crypto.scrypt);
function safeEqual(a, b) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function decodeHashPart(value) {
  return /^[a-f0-9]+$/i.test(value) && value.length % 2 === 0
    ? Buffer.from(value, 'hex')
    : Buffer.from(value.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}
async function verifyScrypt(password, stored) {
  let salt, digest, N = 16384, r = 8, p = 1;
  const match = stored.match(/^\\$scrypt\\$ln=(\\d+),r=(\\d+),p=(\\d+)\\$([^$]+)\\$([^$]+)$/);
  if (match) { N = 2 ** Number(match[1]); r = Number(match[2]); p = Number(match[3]); salt = match[4]; digest = match[5]; }
  else if (stored.startsWith('scrypt$')) { const parts = stored.split('$'); salt = parts[1]; digest = parts[2]; }
  else if (stored.startsWith('scrypt:')) { const parts = stored.split(':'); salt = parts[1]; digest = parts[2]; }
  if (!salt || !digest || N < 2 || N > 1048576 || r < 1 || r > 32 || p < 1 || p > 16) return false;
  const expected = decodeHashPart(digest);
  if (!expected.length || expected.length > 128) return false;
  try {
    const actual = await new Promise((resolve, reject) => crypto.scrypt(password, decodeHashPart(salt), expected.length, { N, r, p, maxmem: 128 * 1024 * 1024 }, (err, key) => err ? reject(err) : resolve(key)));
    return safeEqual(actual.toString('hex'), expected.toString('hex'));
  } catch { return false; }
}
export async function verify(email, password) {
  const allowed = (process.env.CRIMIVEX_ADMIN_EMAIL || '').toLowerCase().trim();
  const hash = (process.env.CRIMIVEX_ADMIN_PASSWORD_HASH || '').trim();
  if (!allowed || !hash || email.toLowerCase().trim() !== allowed || !password) return false;
  if (hash.startsWith('$2')) return bcrypt.compare(password, hash);
  if (hash.toLowerCase().includes('scrypt')) return verifyScrypt(password, hash);
  const expected = hash.replace(/^sha256:/i, '').toLowerCase();
  const actual = crypto.createHash('sha256').update(password).digest('hex');
  return /^[a-f0-9]{64}$/.test(expected) && safeEqual(actual, expected);
}
export function sign(email) {
  const secret = process.env.CRIMIVEX_SESSION_SECRET;
  if (!secret) throw new Error('Missing session secret');
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 28800000 })).toString('base64url');
  return payload + '.' + crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}
export function session(cookie = '') {
  const token = cookie.split(';').map(part => part.trim()).find(part => part.startsWith('crimivex_admin='))?.slice(15);
  if (!token) return null;
  const [payload, signature] = token.split('.');
  const secret = process.env.CRIMIVEX_SESSION_SECRET;
  if (!payload || !signature || !secret) return null;
  if (!safeEqual(signature, crypto.createHmac('sha256', secret).update(payload).digest('base64url'))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() && data.email === (process.env.CRIMIVEX_ADMIN_EMAIL || '').toLowerCase() ? data : null;
  } catch { return null; }
}
