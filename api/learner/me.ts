type LearnerIdentity = { id: string; email?: string; name?: string };

async function requireLearner(req: any, res: any): Promise<LearnerIdentity | null> {
  const header = typeof req.headers?.authorization === 'string' ? req.headers.authorization : '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Sign in to your CRIMIVEX learner account.' });
    return null;
  }
  try {
    const baseUrl = process.env.NEON_AUTH_BASE_URL?.trim();
    const configuredJwks = process.env.NEON_AUTH_JWKS_URL?.trim();
    if (!baseUrl) {
      res.status(503).json({ error: 'Learner sign-in is not configured for this environment.' });
      return null;
    }
    const normalizedBaseUrl = new URL(baseUrl).toString().replace(/\/$/, '');
    const jwksUrl = configuredJwks || `${normalizedBaseUrl}/.well-known/jwks.json`;
    const issuer = new URL(normalizedBaseUrl).origin;
    const { createRemoteJWKSet, jwtVerify } = await import('jose');
    const jwks = createRemoteJWKSet(new URL(jwksUrl));
    const { payload } = await jwtVerify(token, jwks, { algorithms: ['EdDSA'], issuer, audience: issuer });
    if (payload.banned === true) {
      res.status(403).json({ error: 'This account is currently restricted. Contact Academy support.' });
      return null;
    }
    const id = typeof payload.sub === 'string' ? payload.sub : '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      res.status(401).json({ error: 'The sign-in token has no valid learner identity.' });
      return null;
    }
    return { id, email: typeof payload.email === 'string' ? payload.email : undefined, name: typeof payload.name === 'string' ? payload.name : undefined };
  } catch (error) {
    console.error('Learner token verification failed:', error);
    res.status(401).json({ error: 'Your session is invalid or expired. Please sign in again.' });
    return null;
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const identity = await requireLearner(req, res);
  if (!identity) return;
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) return res.status(503).json({ error: 'Learner records are temporarily unavailable.' });
  try {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(databaseUrl);
    if (req.method === 'GET') {
      const rows = await sql.query(
        `SELECT p.user_id, p.display_name, p.badge_number, p.financial_status,
                p.created_at, p.updated_at, COALESCE(r.role, 'student') AS role
         FROM public.academy_profiles p
         LEFT JOIN public.academy_user_roles r ON r.user_id = p.user_id
         WHERE p.user_id = $1 LIMIT 1`,
        [identity.id]
      );
      if (!rows.length) return res.status(404).json({ profile: null, error: 'Complete your learner profile to continue.' });
      return res.status(200).json({ profile: rows[0] });
    }
    const name = typeof req.body?.displayName === 'string' ? req.body.displayName.trim() : '';
    const financialStatus = typeof req.body?.financialStatus === 'string' ? req.body.financialStatus : 'Standard Cadet';
    const allowed = ['Standard Cadet', 'Orphan Student', 'Person with Disability (PWD)', 'Financially Disadvantaged'];
    if (name.length < 2 || name.length > 120 || !allowed.includes(financialStatus)) {
      return res.status(400).json({ error: 'Enter a valid learner name and financial category.' });
    }
    const { randomBytes } = await import('node:crypto');
    const badge = `CRIM-2026-${randomBytes(3).toString('hex').toUpperCase()}`;
    const rows = await sql.query(
      `WITH role_insert AS (
         INSERT INTO public.academy_user_roles (user_id, role)
         VALUES ($1, 'student') ON CONFLICT (user_id) DO NOTHING
         RETURNING user_id
       )
       INSERT INTO public.academy_profiles (user_id, display_name, badge_number, financial_status)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id) DO UPDATE
         SET display_name = EXCLUDED.display_name,
             financial_status = EXCLUDED.financial_status,
             updated_at = now()
       RETURNING user_id, display_name, badge_number, financial_status, created_at, updated_at`,
      [identity.id, name, badge, financialStatus]
    );
    const role = await sql.query('SELECT role FROM public.academy_user_roles WHERE user_id = $1', [identity.id]);
    return res.status(200).json({ profile: { ...rows[0], role: role[0]?.role || 'student' } });
  } catch (error) {
    console.error('Learner profile error:', error);
    return res.status(500).json({ error: 'Unable to save the learner profile.' });
  }
}
