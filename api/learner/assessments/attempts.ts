import { requireLearner, learnerDb } from '../../_lib/learner-auth.js';
import { setPrivateJsonHeaders } from '../../../lib/gemini';
import { ACADEMY_COURSES } from '../../../src/data/academyData.js';
import { QUIZ_ANSWER_KEYS } from '../../_lib/quiz-answer-keys.js';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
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
        `SELECT id, course_id, assessment_id, score_percent, passed, submitted_at
         FROM public.academy_assessment_attempts
         WHERE user_id = $1 ORDER BY submitted_at DESC LIMIT 100`,
        [identity.id]
      );
      return res.status(200).json({ attempts: rows });
    }

    const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId : '';
    const lessonId = typeof req.body?.lessonId === 'string' ? req.body.lessonId : '';
    const answers = req.body?.answers;
    if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
      return res.status(400).json({ error: 'Submit one selected answer for every quiz question.' });
    }

    const course = ACADEMY_COURSES.find((item) => item.id === courseId);
    const lesson = course?.modules.flatMap((module) => module.lessons).find((item) => item.id === lessonId);
    const questions = lesson?.quiz;
    if (!course || !lesson || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'Unknown assessment or this lesson has no quiz.' });
    }
    const keys = Object.keys(answers);
    if (keys.length !== questions.length || questions.some((question) => !Object.prototype.hasOwnProperty.call(answers, question.id))) {
      return res.status(400).json({ error: 'Answer every quiz question exactly once.' });
    }
    const normalized: Record<string, number> = {};
    for (const question of questions) {
      const value = answers[question.id];
      if (!Number.isInteger(value) || value < 0 || value >= question.options.length) {
        return res.status(400).json({ error: 'One or more selected answers are invalid.' });
      }
      normalized[question.id] = value;
    }

    const enrolment = await sql.query(
      `SELECT id FROM public.academy_enrolments
       WHERE user_id = $1 AND course_id = $2 AND status IN ('enrolled','completed') LIMIT 1`,
      [identity.id, courseId]
    );
    if (!enrolment.length) return res.status(403).json({ error: 'An approved enrolment is required before submitting an assessment.' });

    const hasCompleteAnswerKey = questions.every((question) =>
      Object.prototype.hasOwnProperty.call(QUIZ_ANSWER_KEYS, question.id)
    );
    if (!hasCompleteAnswerKey) {
      console.error('Assessment answer key missing for configured lesson:', lessonId);
      return res.status(503).json({ error: 'This assessment is temporarily unavailable. No attempt was recorded.' });
    }
    const correct = questions.reduce((count, question) =>
      count + (normalized[question.id] === QUIZ_ANSWER_KEYS[question.id] ? 1 : 0), 0
    );
    const score = Math.round((correct / questions.length) * 10000) / 100;
    const passed = score >= 80;
    const rows = await sql.query(
      `INSERT INTO public.academy_assessment_attempts
        (user_id, course_id, assessment_id, score_percent, passed, answers)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)
       RETURNING id, course_id, assessment_id, score_percent, passed, submitted_at`,
      [identity.id, courseId, lessonId, score, passed, JSON.stringify(normalized)]
    );
    return res.status(201).json({ attempt: rows[0], correctAnswers: correct, totalQuestions: questions.length, passMark: 80 });
  } catch (error) {
    console.error('Learner assessment error:', error);
    return res.status(500).json({ error: 'Unable to record the assessment attempt.' });
  }
}
