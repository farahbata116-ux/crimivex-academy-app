import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

async function getProfile(sql: any, userId: string) {
  const rows = await sql.query(
    "SELECT user_id, role, account_status FROM public.academy_profiles WHERE user_id = $1 LIMIT 1",
    [userId]
  );
  return rows[0] || null;
}

async function findPublishedAssessment(sql: any, assessmentId: string) {
  const rows = await sql.query(
    `SELECT a.assessment_id, a.title, a.assessment_type, a.instructions,
            a.pass_mark_percent, a.total_marks, a.question_bank,
            COALESCE(um.course_id, ul.course_id) AS course_id
     FROM public.course_assessments a
     LEFT JOIN public.course_modules m ON m.module_id = a.module_id
     LEFT JOIN public.course_units um ON um.unit_id = m.unit_id
     LEFT JOIN public.course_lessons l ON l.lesson_id = a.lesson_id
     LEFT JOIN public.course_modules lm ON lm.module_id = l.module_id
     LEFT JOIN public.course_units ul ON ul.unit_id = lm.unit_id
     WHERE a.assessment_id = $1 AND a.content_status = 'published'
       AND (a.module_id IS NULL OR (m.content_status = 'published' AND um.content_status = 'published'))
       AND (a.lesson_id IS NULL OR (l.content_status = 'published' AND lm.content_status = 'published' AND ul.content_status = 'published'))
     LIMIT 1`,
    [assessmentId]
  );
  return rows[0] || null;
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("Vary", "Authorization");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Assessment service is not configured" });
  }
  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to your Academy account first" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profile = await getProfile(sql, user.id);
    if (!profile || profile.account_status !== "active") {
      return res.status(403).json({ error: "An active Academy profile is required" });
    }

    if (req.method === "GET" && typeof req.query?.assessmentId === "string") {
      const assessmentId = req.query.assessmentId.trim();
      const assessment = await findPublishedAssessment(sql, assessmentId);
      if (!assessment || !assessment.course_id) return res.status(404).json({ error: "This assessment is not published or is not available" });
      const enrolled = await sql.query(
        `SELECT enrollment_id FROM public.student_enrollments
         WHERE user_id = $1 AND course_id = $2 AND enrollment_status = 'active' LIMIT 1`,
        [user.id, assessment.course_id]
      );
      if (!enrolled[0]) return res.status(403).json({ error: "Active course enrolment is required to access this assessment" });
      const questionBank = Array.isArray(assessment.question_bank) ? assessment.question_bank : [];
      return res.status(200).json({
        assessment: {
          assessmentId: assessment.assessment_id,
          title: assessment.title,
          type: assessment.assessment_type,
          instructions: assessment.instructions,
          passMarkPercent: Number(assessment.pass_mark_percent),
          totalMarks: Number(assessment.total_marks),
          questions: questionBank.map((q: any) => ({
            id: q.id, question: q.question || q.prompt, options: q.options,
            points: Number.isFinite(Number(q.points)) ? Number(q.points) : 1
          }))
        }
      });
    }

    if (req.method === "GET" && req.query?.queue === "1") {
      if (!["instructor", "examiner", "administrator"].includes(profile.role)) {
        return res.status(403).json({ error: "Academic staff access is required" });
      }
      const queue = await sql.query(
        `SELECT s.submission_id, s.submission_text, s.status, s.max_score, s.submitted_at,
                a.title AS assessment_title, a.assessment_type, c.title AS course_title,
                p.display_name AS student_name, u.email
         FROM public.course_assessment_submissions s
         JOIN public.student_enrollments e ON e.enrollment_id = s.enrollment_id
         JOIN public.academy_profiles p ON p.user_id = e.user_id
         JOIN neon_auth."user" u ON u.id = e.user_id
         JOIN public.course_assessments a ON a.assessment_id = s.assessment_id
         JOIN public.course_modules m ON m.module_id = COALESCE(a.module_id, (SELECT module_id FROM public.course_lessons WHERE lesson_id = a.lesson_id))
         JOIN public.course_units cu ON cu.unit_id = m.unit_id
         JOIN public.course_catalog c ON c.course_id = cu.course_id
         WHERE s.status IN ('submitted','under_review')
           AND ($1 = 'administrator' OR EXISTS (
             SELECT 1 FROM public.academy_course_staff cs
             WHERE cs.user_id = $2 AND cs.course_id = cu.course_id
               AND cs.staff_role = $1 AND cs.is_active = true
           ))
         ORDER BY s.submitted_at ASC LIMIT 200`,
        [profile.role, user.id]
      );
      return res.status(200).json({ queue });
    }

    if (req.method === "GET") {
      const attempts = await sql.query(
        `SELECT aa.attempt_id, aa.assessment_id, ca.title, ca.assessment_type,
                aa.score, aa.max_score, aa.passed, aa.submitted_at
         FROM public.assessment_attempts aa
         JOIN public.student_enrollments e ON e.enrollment_id = aa.enrollment_id
         JOIN public.course_assessments ca ON ca.assessment_id = aa.assessment_id
         WHERE e.user_id = $1 ORDER BY aa.submitted_at DESC LIMIT 100`,
        [user.id]
      );
      const submissions = await sql.query(
        `SELECT s.submission_id, s.assessment_id, a.title, a.assessment_type,
                s.status, s.score, s.max_score, s.feedback, s.submitted_at, s.reviewed_at
         FROM public.course_assessment_submissions s
         JOIN public.student_enrollments e ON e.enrollment_id = s.enrollment_id
         JOIN public.course_assessments a ON a.assessment_id = s.assessment_id
         WHERE e.user_id = $1 ORDER BY s.submitted_at DESC LIMIT 100`,
        [user.id]
      );
      return res.status(200).json({ attempts, submissions });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (body.action === "grade") {
      if (!["instructor", "examiner", "administrator"].includes(profile.role)) {
        return res.status(403).json({ error: "Only authorised academic staff can grade submissions" });
      }
      const submissionId = typeof body.submissionId === "string" ? body.submissionId.trim() : "";
      const score = Number(body.score);
      const feedback = typeof body.feedback === "string" ? body.feedback.trim() : "";
      if (!submissionId || !Number.isFinite(score) || feedback.length < 4 || feedback.length > 5000) {
        return res.status(400).json({ error: "Provide a submission, valid score and written feedback" });
      }
      const existing = await sql.query(
        `SELECT s.submission_id, s.max_score, s.status, cu.course_id
         FROM public.course_assessment_submissions s
         JOIN public.student_enrollments e ON e.enrollment_id = s.enrollment_id
         JOIN public.course_assessments a ON a.assessment_id = s.assessment_id
         JOIN public.course_modules m ON m.module_id = COALESCE(a.module_id, (SELECT module_id FROM public.course_lessons WHERE lesson_id = a.lesson_id))
         JOIN public.course_units cu ON cu.unit_id = m.unit_id
         WHERE s.submission_id = $1 LIMIT 1`,
        [submissionId]
      );
      if (!existing[0]) return res.status(404).json({ error: "Submission not found" });
      if (profile.role !== "administrator") {
        const assignments = await sql.query(
          "SELECT 1 FROM public.academy_course_staff WHERE user_id = $1 AND course_id = $2 AND staff_role = $3 AND is_active = true LIMIT 1",
          [user.id, existing[0].course_id, profile.role]
        );
        if (!assignments[0]) return res.status(403).json({ error: "You are not assigned to review this course" });
      }
      if (score < 0 || score > Number(existing[0].max_score)) {
        return res.status(400).json({ error: "Score must be between zero and the assessment maximum" });
      }
      const graded = await sql.query(
        `UPDATE public.course_assessment_submissions
         SET status = 'graded', score = $2, feedback = $3, reviewed_by = $4, reviewed_at = now()
         WHERE submission_id = $1
         RETURNING submission_id, status, score, max_score, feedback, reviewed_at`,
        [submissionId, score, feedback, user.id]
      );
      await sql.query(
        `INSERT INTO public.course_assessment_audit
          (submission_id, actor_user_id, action, details)
         VALUES ($1, $2, 'submission_graded', $3::jsonb)`,
        [submissionId, user.id, JSON.stringify({ score, maxScore: existing[0].max_score })]
      );
      return res.status(200).json({ submission: graded[0] });
    }

    const assessmentId = typeof body.assessmentId === "string" ? body.assessmentId.trim() : "";
    if (!assessmentId || assessmentId.length > 100) {
      return res.status(400).json({ error: "A valid assessment ID is required" });
    }
    const assessment = await findPublishedAssessment(sql, assessmentId);
    if (!assessment || !assessment.course_id) {
      return res.status(404).json({ error: "This assessment is not published or is not available" });
    }
    const enrollments = await sql.query(
      `SELECT enrollment_id FROM public.student_enrollments
       WHERE user_id = $1 AND course_id = $2 AND enrollment_status = 'active' LIMIT 1`,
      [user.id, assessment.course_id]
    );
    if (!enrollments[0]) return res.status(403).json({ error: "Active course enrolment is required to submit this assessment" });

    const autoMarked = ["knowledge_check", "quiz", "final_exam"].includes(assessment.assessment_type);
    if (autoMarked) {
      const questions = Array.isArray(assessment.question_bank) ? assessment.question_bank : [];
      const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
      if (questions.length === 0 || questions.length > 200) {
        return res.status(409).json({ error: "This assessment has no published question bank" });
      }
      const invalidQuestion = questions.find((q: any) =>
        !q || typeof q.id !== "string" || !Array.isArray(q.options) ||
        !Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length
      );
      if (invalidQuestion) return res.status(503).json({ error: "This assessment question bank needs academic review" });
      const missing = questions.find((q: any) => !Object.prototype.hasOwnProperty.call(answers, q.id));
      if (missing) return res.status(400).json({ error: "Answer every question before submitting" });
      let possible = 0, earned = 0;
      const reviewedAnswers = questions.map((q: any) => {
        const points = Number.isFinite(Number(q.points)) && Number(q.points) > 0 ? Number(q.points) : 1;
        const selected = Number(answers[q.id]);
        if (!Number.isInteger(selected) || selected < 0 || selected >= q.options.length) {
          throw new Error("An answer selection is invalid");
        }
        possible += points;
        const correct = selected === q.correctIndex;
        if (correct) earned += points;
        return { questionId: q.id, selectedIndex: selected, correct, explanation: typeof q.explanation === "string" ? q.explanation : "" };
      });
      const maxScore = Number(assessment.total_marks);
      const score = possible > 0 ? Math.round((earned / possible) * maxScore * 100) / 100 : 0;
      const passed = score >= maxScore * (Number(assessment.pass_mark_percent) / 100);
      const rows = await sql.query(
        `INSERT INTO public.assessment_attempts
          (enrollment_id, assessment_id, score, max_score, passed, answers)
         VALUES ($1, $2, $3, $4, $5, $6::jsonb)
         RETURNING attempt_id, assessment_id, score, max_score, passed, submitted_at`,
        [enrollments[0].enrollment_id, assessmentId, score, maxScore, passed, JSON.stringify(reviewedAnswers)]
      );
      await sql.query(
        `INSERT INTO public.course_assessment_audit
          (attempt_id, actor_user_id, action, details)
         VALUES ($1, $2, 'auto_marked_attempt', $3::jsonb)`,
        [rows[0].attempt_id, user.id, JSON.stringify({ passMarkPercent: assessment.pass_mark_percent })]
      );
      return res.status(201).json({
        attempt: rows[0],
        scorePercent: Math.round((score / maxScore) * 10000) / 100,
        passMarkPercent: Number(assessment.pass_mark_percent),
        reviewedAnswers
      });
    }

    const responseText = typeof body.responseText === "string" ? body.responseText.trim() : "";
    if (responseText.length < 30 || responseText.length > 20000) {
      return res.status(400).json({ error: "Submit a written response between 30 and 20,000 characters" });
    }
    const rows = await sql.query(
      `INSERT INTO public.course_assessment_submissions
        (enrollment_id, assessment_id, submission_text, max_score)
       VALUES ($1, $2, $3, $4)
       RETURNING submission_id, assessment_id, status, max_score, submitted_at`,
      [enrollments[0].enrollment_id, assessmentId, responseText, Number(assessment.total_marks)]
    );
    await sql.query(
      `INSERT INTO public.course_assessment_audit
        (submission_id, actor_user_id, action, details)
       VALUES ($1, $2, 'assignment_submitted', $3::jsonb)`,
      [rows[0].submission_id, user.id, JSON.stringify({ assessmentType: assessment.assessment_type })]
    );
    return res.status(201).json({ submission: rows[0], message: "Your work has been submitted for academic review." });
  } catch (error: any) {
    if (error?.message === "An answer selection is invalid") {
      return res.status(400).json({ error: error.message });
    }
    console.error("Academy assessment request failed:", error);
    return res.status(503).json({ error: "Assessment service is temporarily unavailable" });
  }
}
