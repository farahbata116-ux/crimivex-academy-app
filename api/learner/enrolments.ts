import { requireLearner, learnerDb } from '../_lib/learner-auth.js';
import { setPrivateJsonHeaders } from '../../lib/gemini';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const identity = await requireLearner(req, res);
  if (!identity) return;
  const sql = learnerDb(res);
  if (!sql) return;
  try {
    const rows = await sql.query(
      `SELECT id, course_id, status, enrolment_type, enrolled_at, updated_at
       FROM public.academy_enrolments WHERE user_id = $1 ORDER BY enrolled_at DESC`,
      [identity.id]
    );
    return res.status(200).json({ enrolments: rows });
  } catch (error) {
    console.error('Learner enrolment read error:', error);
    return res.status(500).json({ error: 'Unable to load course enrolments.' });
  }
}
