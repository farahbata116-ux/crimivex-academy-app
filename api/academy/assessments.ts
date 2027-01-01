import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { ACADEMY_COURSES } from "../../src/data/academyData";

type SubmittedAnswer = { questionId: string; selectedAnswer: number };

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Assessment service is not configured" });
  }

  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to submit an assessment" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profiles = await sql.query(
      "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'student' AND account_status = 'active' LIMIT 1",
      [user.id]
    );
    if (!profiles[0]) return res.status(403).json({ error: "An active student profile is required" });

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const assessmentId = typeof body.assessmentId === "string" ? body.assessmentId.trim() : "";
    const answers = body.answers;
    if (!/^[A-Z0-9-]{3,32}$/.test(courseId) || !/^[A-Za-z0-9._:-]{1,100}$/.test(assessmentId)) {
      return res.status(400).json({ error: "A valid courseId and assessmentId are required" });
    }
    if (!Array.isArray(answers) || answers.length < 1 || answers.length > 100) {
      return res.status(400).json({ error: "Submit between 1 and 100 answers" });
    }

    const course = ACADEMY_COURSES.find((item) => item.id === courseId);
    if (!course) return res.status(404).json({ error: "Course not found" });
    const lesson = course.modules.flatMap((module) => module.lessons).find((item) => item.id === assessmentId);
    if (!lesson || !lesson.quiz?.length) {
      return res.status(404).json({ error: "Assessment not found for this course" });
    }

    const questions = lesson.quiz;
    const normalized: SubmittedAnswer[] = [];
    const seen = new Set<string>();
    for (const item of answers) {
      if (!item || typeof item !== "object" ||
          typeof item.questionId !== "string" ||
          !Number.isInteger(item.selectedAnswer) ||
          item.selectedAnswer < 0) {
        return res.status(400).json({ error: "Each answer must contain a questionId and a non-negative integer selectedAnswer" });
      }
      if (seen.has(item.questionId)) return res.status(400).json({ error: "Duplicate question answers are not allowed" });
      seen.add(item.questionId);
      normalized.push({ questionId: item.questionId, selectedAnswer: item.selectedAnswer });
    }

    if (normalized.length !== questions.length ||
        questions.some((question) => !seen.has(question.id))) {
      return res.status(400).json({ error: "Submit exactly one answer for every question in this assessment" });
    }
    for (const answer of normalized) {
      const question = questions.find((item) => item.id === answer.questionId)!;
      if (answer.selectedAnswer >= question.options.length) {
        return res.status(400).json({ error: "An answer selection is outside the available options" });
      }
    }

    const enrollments = await sql.query(
      "SELECT enrollment_id, enrollment_status FROM public.student_enrollments WHERE user_id = $1 AND course_id = $2 LIMIT 1",
      [user.id, courseId]
    );
    const enrollment = enrollments[0];
    if (!enrollment || !["active", "completed"].includes(enrollment.enrollment_status)) {
      return res.status(403).json({ error: "Approved active course enrollment is required before assessment submission" });
    }

    const score = normalized.reduce((total, answer) => {
      const question = questions.find((item) => item.id === answer.questionId)!;
      return total + (answer.selectedAnswer === question.correctAnswer ? 1 : 0);
    }, 0);
    const maxScore = questions.length;
    const passed = score / maxScore >= 0.8;
    const recordedAnswers = normalized.map((answer) => {
      const question = questions.find((item) => item.id === answer.questionId)!;
      return {
        questionId: answer.questionId,
        selectedAnswer: answer.selectedAnswer,
        correct: answer.selectedAnswer === question.correctAnswer,
      };
    });

    const rows = await sql.query(
      "INSERT INTO public.assessment_attempts (enrollment_id, assessment_id, score, max_score, passed, answers) VALUES ($1, $2, $3, $4, $5, $6::jsonb) RETURNING attempt_id, assessment_id, score, max_score, passed, submitted_at",
      [enrollment.enrollment_id, assessmentId, score, maxScore, passed, JSON.stringify(recordedAnswers)]
    );
    return res.status(201).json({
      attempt: rows[0],
      percentage: Math.round((score / maxScore) * 100),
      passThreshold: 80,
      passed,
      feedback: questions.map((question) => ({
        questionId: question.id,
        explanation: question.explanation,
      })),
      message: passed
        ? "Assessment passed. Your result has been recorded."
        : "Assessment not yet passed. Review the explanations and try again.",
    });
  } catch (error) {
    console.error("Assessment submission failed:", error);
    return res.status(503).json({ error: "Assessment submission is temporarily unavailable" });
  }
}
