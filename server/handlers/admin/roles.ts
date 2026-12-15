import { neon } from '@neondatabase/serverless';
import { session } from '../../../api/_lib/admin.js';
import { setPrivateJsonHeaders } from '../../../lib/gemini';

const ALLOWED_ROLES = new Set([
  'student',
  'instructor',
  'examiner',
  'lab_technician',
  'administrator',
]);

type AdminSession = { email: string };

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  const admin = session(req.headers.cookie || '') as AdminSession | null;
  if (!admin) return res.status(401).json({ error: 'Administrator sign-in required.' });
  if (req.method !== 'GET' && req.method !== 'PATCH') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: 'Role management database is unavailable.' });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const roles = await sql.query(
        `SELECT user_id, role, assigned_at, reason
         FROM public.academy_user_roles
         ORDER BY assigned_at DESC
         LIMIT 500`
      );
      return res.status(200).json({ roles });
    }

    const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
    const role = typeof req.body?.role === 'string' ? req.body.role : '';
    const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim() : '';
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(userId) || !ALLOWED_ROLES.has(role) || reason.length < 10 || reason.length > 1000) {
      return res.status(400).json({
        error: 'Provide a valid learner UUID, one of the five supported roles, and a reason of 10–1,000 characters.',
      });
    }

    // The configured administrator session is the authority for this action.
    // The administrator is not assumed to have a Neon user UUID, so actor_user_id
    // remains NULL and the authenticated administrator email is preserved in reason.
    const auditReason = `Administrator (${admin.email}): ${reason}`;
    const result = await sql.query(
      `WITH prior AS MATERIALIZED (
         SELECT role
         FROM public.academy_user_roles
         WHERE user_id = $1::uuid
         FOR UPDATE
       ),
       saved AS (
         INSERT INTO public.academy_user_roles (user_id, role, assigned_by, assigned_at, reason)
         VALUES ($1::uuid, $2, NULL, now(), $3)
         ON CONFLICT (user_id) DO UPDATE
           SET role = EXCLUDED.role,
               assigned_by = NULL,
               assigned_at = now(),
               reason = EXCLUDED.reason
         RETURNING user_id, role, assigned_at
       ),
       logged AS (
         INSERT INTO public.academy_role_audit
           (target_user_id, actor_user_id, previous_role, new_role, reason)
         SELECT saved.user_id, NULL, prior.role, saved.role, $4
         FROM saved
         LEFT JOIN prior ON true
         RETURNING id
       )
       SELECT saved.user_id, saved.role, saved.assigned_at
       FROM saved
       JOIN logged ON true`,
      [userId, role, auditReason, auditReason]
    );

    if (!result.length) return res.status(500).json({ error: 'The role assignment could not be recorded.' });
    return res.status(200).json({ assignment: result[0], auditRecorded: true });
  } catch (error) {
    console.error('Academy role management error:', error);
    return res.status(500).json({ error: 'Unable to process role management request.' });
  }
}
