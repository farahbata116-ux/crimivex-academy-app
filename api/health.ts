import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const databaseConfigured = Boolean(process.env.DATABASE_URL?.trim());
  const deepCheck = req.query?.deep === '1';

  if (!deepCheck) {
    return res.status(200).json({
      status: 'ok',
      academy: 'CRIMIVEX Academy',
      databaseConfigured,
      database: 'not_checked',
      note: 'A basic health response does not verify database, authentication, AI, email or payment services.',
      hint: 'Use ?deep=1 for a read-only database connectivity check.',
    });
  }

  if (!databaseConfigured) {
    return res.status(503).json({
      status: 'degraded',
      academy: 'CRIMIVEX Academy',
      database: 'not_configured',
    });
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql.query('SELECT 1 AS health_check');
    return res.status(200).json({
      status: 'ok',
      academy: 'CRIMIVEX Academy',
      database: 'connected',
      check: 'read_only_select_1',
    });
  } catch {
    return res.status(503).json({
      status: 'degraded',
      academy: 'CRIMIVEX Academy',
      database: 'unavailable',
    });
  }
}
