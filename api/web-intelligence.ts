import { createRemoteJWKSet, jwtVerify } from 'jose';
import { neon } from '@neondatabase/serverless';

const json = (res: any, status: number, body: Record<string, unknown>) =>
  res.status(status).setHeader('Cache-Control', 'no-store').json(body);

function isPublicHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 2048) return false;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return false;
    const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host === '::1') return false;
    if (/^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) return false;
    if (/^(0|127|10|192\.168)\./.test(host) || host === '0.0.0.0') return false;
    return true;
  } catch { return false; }
}

async function requireAdministrator(req: any, res: any): Promise<boolean> {
  const header = typeof req.headers?.authorization === 'string' ? req.headers.authorization : '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) { json(res, 401, { error: 'Sign in with an administrator account.' }); return false; }
  try {
    const baseUrl = process.env.NEON_AUTH_BASE_URL?.trim();
    const databaseUrl = process.env.DATABASE_URL?.trim();
    if (!baseUrl || !databaseUrl) { json(res, 503, { error: 'Administrator authentication is not configured.' }); return false; }
    const issuer = new URL(baseUrl).origin;
    const jwksUrl = process.env.NEON_AUTH_JWKS_URL?.trim() || `${baseUrl.replace(/\/$/, '')}/.well-known/jwks.json`;
    const { payload } = await jwtVerify(token, createRemoteJWKSet(new URL(jwksUrl)), { algorithms: ['EdDSA'], issuer, audience: issuer });
    const userId = typeof payload.sub === 'string' ? payload.sub : '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId)) {
      json(res, 403, { error: 'Administrator role required.' }); return false;
    }
    const sql = neon(databaseUrl);
    const roles = await sql.query('SELECT role FROM public.academy_user_roles WHERE user_id = $1 LIMIT 1', [userId]);
    if (!['administrator', 'admin'].includes(String(roles[0]?.role || '').toLowerCase())) {
      json(res, 403, { error: 'This feature is restricted to authorised administrators.' }); return false;
    }
    return true;
  } catch (error) {
    console.error('[CRIMIVEX Web Intelligence] Authentication failed:', error);
    json(res, 401, { error: 'Your session is invalid or expired. Sign in again.' }); return false;
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Vary', 'Authorization');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Method not allowed.' });
  }
  if (!await requireAdministrator(req, res)) return;

  const apiKey = process.env.TINYFISH_API_KEY?.trim();
  if (!apiKey) return json(res, 503, { error: 'TinyFish is not connected yet. Configure TINYFISH_API_KEY in the server environment.' });

  const mode = req.body?.mode;
  try {
    if (mode === 'search') {
      const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      if (query.length < 3 || query.length > 500) return json(res, 400, { error: 'Enter a search query between 3 and 500 characters.' });
      const params = new URLSearchParams({ query, location: 'KE', language: 'en' });
      const upstream = await fetch(`https://api.search.tinyfish.ai/?${params}`, {
        headers: { 'X-API-Key': apiKey, Accept: 'application/json' },
        signal: AbortSignal.timeout(25000),
      });
      const body = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json(res, upstream.status === 429 ? 429 : 502, { error: 'TinyFish search request failed.', details: body });
      return json(res, 200, { mode, result: body });
    }
    if (mode === 'fetch') {
      const urls = req.body?.urls;
      if (!Array.isArray(urls) || urls.length < 1 || urls.length > 5 || !urls.every(isPublicHttpUrl)) {
        return json(res, 400, { error: 'Provide 1–5 valid public HTTP or HTTPS page URLs. Private and local addresses are not allowed.' });
      }
      const upstream = await fetch('https://api.fetch.tinyfish.ai/', {
        method: 'POST',
        headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ urls, format: 'markdown', links: true }),
        signal: AbortSignal.timeout(60000),
      });
      const body = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json(res, upstream.status === 429 ? 429 : 502, { error: 'TinyFish page extraction failed.', details: body });
      return json(res, 200, { mode, result: body });
    }
    return json(res, 400, { error: 'Unsupported operation. Choose search or fetch.' });
  } catch (error) {
    console.error('[CRIMIVEX Web Intelligence] Provider request failed:', error);
    return json(res, 502, { error: 'TinyFish could not complete the request. Please try again later.' });
  }
}
