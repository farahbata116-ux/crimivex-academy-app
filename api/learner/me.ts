import crypto from 'node:crypto';
import { requireLearner, learnerDb } from '../_lib/learner-auth';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const identity = await requireLearner(req, res);
  if (!identity) return;
  const sql = learnerDb(res);
  if (!sql) return;
  try {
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
    const badge = `CRIM-2026-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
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
