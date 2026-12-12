import { requireLearner, learnerDb } from '../_lib/learner-auth.js';
import { setPrivateJsonHeaders } from '../../lib/gemini';
import { ACADEMY_COURSES } from '../../src/data/academyData.js';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'GET' && req.method !== 'PUT') {
    res.setHeader('Allow', 'GET, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const identity = await requireLearner(req, res);
  if (!identity) return;
  const sql = learnerDb(res);
  if (!sql) return;
  try {
    if (req.method === 'GET') {
      const rows = await sql.query(
        `SELECT course_id, lesson_id, completed_at, xp_awarded
         FROM public.academy_lesson_progress WHERE user_id = $1 ORDER BY completed_at DESC`,
        [identity.id]
      );
      return res.status(200).json({ progress: rows });
    }
    const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId : '';
    const lessonId = typeof req.body?.lessonId === 'string' ? req.body.lessonId : '';
    const course = ACADEMY_COURSES.find((item) => item.id === courseId);
    const lessonExists = course?.modules.some((module) => module.lessons.some((lesson) => lesson.id === lessonId));
    if (!course || !lessonExists) return res.status(400).json({ error: 'Unknown course or lesson.' });
    const enrolment = await sql.query(
      `SELECT id FROM public.academy_enrolments
       WHERE user_id = $1 AND course_id = $2 AND status IN ('enrolled','completed') LIMIT 1`,
      [identity.id, courseId]
    );
    if (!enrolment.length) return res.status(403).json({ error: 'An approved enrolment is required before progress can be saved.' });
    const lesson = course.modules.flatMap((module) => module.lessons).find((item) => item.id === lessonId);
    if (Array.isArray(lesson?.quiz) && lesson.quiz.length > 0) {
      const passedAttempt = await sql.query(
        `SELECT id FROM public.academy_assessment_attempts
         WHERE user_id = $1 AND course_id = $2 AND assessment_id = $3 AND passed = true
         ORDER BY submitted_at DESC LIMIT 1`,
        [identity.id, courseId, lessonId]
      );
      if (!passedAttempt.length) {
        return res.status(403).json({ error: 'Pass this lesson assessment (80% or higher) before recording lesson completion.' });
      }
    }
    const inserted = await sql.query(
      `INSERT INTO public.academy_lesson_progress (user_id, course_id, lesson_id, xp_awarded)
       VALUES ($1, $2, $3, 150)
       ON CONFLICT (user_id, course_id, lesson_id) DO NOTHING
       RETURNING course_id, lesson_id, completed_at, xp_awarded`,
      [identity.id, courseId, lessonId]
    );
    if (inserted.length) return res.status(200).json({ progress: inserted[0], alreadyCompleted: false });
    const existing = await sql.query(
      `SELECT course_id, lesson_id, completed_at, xp_awarded FROM public.academy_lesson_progress
       WHERE user_id = $1 AND course_id = $2 AND lesson_id = $3 LIMIT 1`,
      [identity.id, courseId, lessonId]
    );
    return res.status(200).json({ progress: existing[0], alreadyCompleted: true });
  } catch (error) {
    console.error('Learner progress error:', error);
    return res.status(500).json({ error: 'Unable to save learning progress.' });
  }
}
