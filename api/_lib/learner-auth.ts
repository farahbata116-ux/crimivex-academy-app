import { createRemoteJWKSet, jwtVerify } from 'jose';
import { neon } from '@neondatabase/serverless';

export type LearnerIdentity = { id: string; email?: string; name?: string };

export async function requireLearner(req: any, res: any): Promise<LearnerIdentity | null> {
  const header = typeof req.headers?.authorization === 'string' ? req.headers.authorization : '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Sign in to your CRIMIVEX learner account.' });
    return null;
  }

  let issuer: string;
  let jwks: ReturnType<typeof createRemoteJWKSet>;
  try {
    const baseUrl = process.env.NEON_AUTH_BASE_URL?.trim();
    const configuredJwks = process.env.NEON_AUTH_JWKS_URL?.trim();
    if (!baseUrl) throw new Error('NEON_AUTH_BASE_URL is not configured');
    const normalizedBaseUrl = new URL(baseUrl).toString().replace(/\/$/, '');
    const jwksUrl = configuredJwks || `${normalizedBaseUrl}/.well-known/jwks.json`;
    issuer = new URL(normalizedBaseUrl).origin;
    jwks = createRemoteJWKSet(new URL(jwksUrl));
  } catch {
    res.status(503).json({ error: 'Learner sign-in is not configured for this environment.' });
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, jwks, {
      algorithms: ['EdDSA'],
      issuer,
      audience: issuer,
    });
    if (payload.banned === true) {
      res.status(403).json({ error: 'This account is currently restricted. Contact Academy support.' });
      return null;
    }
    const id = typeof payload.sub === 'string' ? payload.sub : '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      res.status(401).json({ error: 'The sign-in token has no valid learner identity.' });
      return null;
    }
    return {
      id,
      email: typeof payload.email === 'string' ? payload.email : undefined,
      name: typeof payload.name === 'string' ? payload.name : undefined,
    };
  } catch {
    res.status(401).json({ error: 'Your session is invalid or expired. Please sign in again.' });
    return null;
  }
}

export function learnerDb(res: any) {
  if (!process.env.DATABASE_URL) {
    res.status(503).json({ error: 'Learner records are temporarily unavailable.' });
    return null;
  }
  return neon(process.env.DATABASE_URL);
}
