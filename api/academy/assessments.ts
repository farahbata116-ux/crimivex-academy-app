import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { ACADEMY_COURSES } from "../../src/data/academyData";

type SubmittedAnswer = { questionId: string; selectedAnswer: number };

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method === "GET") {
    if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
      return res.status(503).json({ error: "Assessment service is not configured" });
    }
    const user = await getAcademyAuthUser(req);
    if (!user) return res.status(401).json({ error: "Sign in to access the assessment" });
    try {
      const courseId = typeof req.query?.courseId === "string" ? req.query.courseId.trim() : "";
      if (!/^[A-Z0-9-]{3,32}$/.test(courseId)) return res.status(400).json({ error: "A valid courseId is required" });
      const sql = neon(process.env.DATABASE_URL);
      const profiles = await sql.query(
        "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'student' AND account_status = 'active' LIMIT 1",
        [user.id]
      );
      if (!profiles[0]) return res.status(403).json({ error: "An active student profile is required" });
      const course = ACADEMY_COURSES.find((item) => item.id === courseId);
      if (!course) return res.status(404).json({ error: "Course not found" });
      const enrollments = await sql.query(
        "SELECT e.enrollment_id, e.enrollment_status FROM public.student_enrollments e JOIN public.course_catalog c ON c.course_id = e.course_id WHERE e.user_id = $1 AND e.course_id = $2 AND e.enrollment_status IN ('active', 'completed') AND c.course_status = 'published' LIMIT 1",
        [user.id, courseId]
      );
      const enrollment = enrollments[0];
      if (!enrollment) {
        return res.status(403).json({ error: "An approved enrolment in a published course is required to access this assessment" });
      }
      const requiredLessonIds = course.modules.flatMap((module) => module.lessons.map((item) => item.id));
      const completedRows = await sql.query(
        "SELECT lesson_id FROM public.lesson_progress WHERE enrollment_id = $1 AND completed = true",
        [enrollment.enrollment_id]
      );
      const completedLessonIds = new Set(completedRows.map((row) => row.lesson_id));
      if (!requiredLessonIds.length || !requiredLessonIds.every((lessonId) => completedLessonIds.has(lessonId))) {
        return res.status(403).json({
          error: "Complete every published lesson before accessing the final assessment",
          completedLessons: requiredLessonIds.filter((lessonId) => completedLessonIds.has(lessonId)).length,
          requiredLessons: requiredLessonIds.length,
        });
      }
      const lesson = [...course.modules].reverse().flatMap((module) => [...module.lessons].reverse()).find((item) => item.quiz?.length);
      if (!lesson?.quiz?.length) return res.status(404).json({ error: "No published assessment is available for this course yet" });
      const attempts = await sql.query(
        "SELECT attempt_id, assessment_id, score, max_score, passed, submitted_at FROM public.assessment_attempts WHERE enrollment_id = $1 AND assessment_id = $2 ORDER BY submitted_at DESC LIMIT 10",
        [enrollment.enrollment_id, lesson.id]
      );
      return res.status(200).json({
        assessment: {
          id: lesson.id,
          title: "Final Knowledge Assessment — " + course.title,
          passPercent: 80,
          questions: lesson.quiz.map((question) => ({
            id: question.id,
            outcome: "Course knowledge",
            question: question.question,
            options: question.options,
          })),
        },
        attempts: attempts.map((attempt) => ({
          ...attempt,
          score: attempt.max_score ? Math.round((Number(attempt.score) / Number(attempt.max_score)) * 100) : 0,
        })),
      });
    } catch (error) {
      console.error("Assessment retrieval failed:", error);
      return res.status(503).json({ error: "Assessment retrieval is temporarily unavailable" });
    }
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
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
    const rawAnswers = body.answers;
    if (!/^[A-Z0-9-]{3,32}$/.test(courseId) || !/^[A-Za-z0-9._:-]{1,100}$/.test(assessmentId)) {
      return res.status(400).json({ error: "A valid courseId and assessmentId are required" });
    }
    const answers = Array.isArray(rawAnswers)
      ? rawAnswers
      : rawAnswers && typeof rawAnswers === "object"
        ? Object.entries(rawAnswers).map(([questionId, selectedAnswer]) => ({ questionId, selectedAnswer }))
        : [];
    if (answers.length < 1 || answers.length > 100) {
      return res.status(400).json({ error: "Submit between 1 and 100 answers" });
    }

    const course = ACADEMY_COURSES.find((item) => item.id === courseId);
    if (!course) return res.status(404).json({ error: "Course not found" });
    const finalAssessmentLesson = [...course.modules].reverse()
      .flatMap((module) => [...module.lessons].reverse())
      .find((item) => item.quiz?.length);
    const lesson = finalAssessmentLesson?.id === assessmentId ? finalAssessmentLesson : undefined;
    if (!lesson || !lesson.quiz?.length) {
      return res.status(404).json({ error: "The published final assessment was not found for this course" });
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
      "SELECT e.enrollment_id, e.enrollment_status FROM public.student_enrollments e JOIN public.course_catalog c ON c.course_id = e.course_id WHERE e.user_id = $1 AND e.course_id = $2 AND e.enrollment_status IN ('active', 'completed') AND c.course_status = 'published' LIMIT 1",
      [user.id, courseId]
    );
    const enrollment = enrollments[0];
    if (!enrollment) {
      return res.status(403).json({ error: "An approved enrolment in a published course is required before assessment submission" });
    }
    const requiredLessonIds = course.modules.flatMap((module) => module.lessons.map((item) => item.id));
    const completedRows = await sql.query(
      "SELECT lesson_id FROM public.lesson_progress WHERE enrollment_id = $1 AND completed = true",
      [enrollment.enrollment_id]
    );
    const completedLessonIds = new Set(completedRows.map((row) => row.lesson_id));
    if (!requiredLessonIds.length || !requiredLessonIds.every((lessonId) => completedLessonIds.has(lessonId))) {
      return res.status(403).json({
        error: "Complete every published lesson before submitting the final assessment",
        completedLessons: requiredLessonIds.filter((lessonId) => completedLessonIds.has(lessonId)).length,
        requiredLessons: requiredLessonIds.length,
      });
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
    const percentage = Math.round((score / maxScore) * 100);
    return res.status(201).json({
      attempt: { ...rows[0], score: percentage, passed },
      percentage,
      passThreshold: 80,
      passed,
      feedback: questions.map((question) => {
        const submitted = normalized.find((answer) => answer.questionId === question.id)!;
        return {
          questionId: question.id,
          correct: submitted.selectedAnswer === question.correctAnswer,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
        };
      }),
      message: passed
        ? "Assessment passed. Your result has been recorded."
        : "Assessment not yet passed. Review the explanations and try again.",
    });
  } catch (error) {
    console.error("Assessment submission failed:", error);
    return res.status(503).json({ error: "Assessment submission is temporarily unavailable" });
  }
}
