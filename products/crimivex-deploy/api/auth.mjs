import { createRemoteJWKSet, jwtVerify } from 'jose';

const required = ['CRIMIVEX_AUTH_ISSUER', 'CRIMIVEX_AUTH_AUDIENCE', 'CRIMIVEX_AUTH_JWKS_URL'];
let jwks;
let jwksUrl;

function getJwks() {
  const url = process.env.CRIMIVEX_AUTH_JWKS_URL;
  if (!url || !process.env.CRIMIVEX_AUTH_ISSUER || !process.env.CRIMIVEX_AUTH_AUDIENCE) {
    const error = new Error('Authentication is not configured. Set issuer, audience and JWKS URL before enabling the API.');
    error.status = 503;
    throw error;
  }
  if (!jwks || jwksUrl !== url) {
    jwksUrl = url;
    jwks = createRemoteJWKSet(new URL(url));
  }
  return jwks;
}

export function isUuidSubject(value) {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function requirePrincipal(req, res, next) {
  try {
    const missing = required.filter((key) => !process.env[key]);
    if (missing.length) {
      return res.status(503).json({ error: 'Authentication provider is not configured.', missing });
    }
    const header = req.headers.authorization || '';
    const match = /^Bearer ([A-Za-z0-9._~-]+)$/.exec(header);
    if (!match) return res.status(401).json({ error: 'A valid bearer session is required.' });
    const { payload } = await jwtVerify(match[1], getJwks(), {
      issuer: process.env.CRIMIVEX_AUTH_ISSUER,
      audience: process.env.CRIMIVEX_AUTH_AUDIENCE,
      algorithms: ['RS256', 'ES256', 'EdDSA'],
    });
    if (!isUuidSubject(payload.sub)) {
      return res.status(401).json({ error: 'Session subject must be a valid UUID.' });
    }
    req.principal = { userId: payload.sub, claims: payload };
    next();
  } catch (error) {
    if (error.status === 503) return res.status(503).json({ error: error.message });
    return res.status(401).json({ error: 'Session verification failed.' });
  }
}
