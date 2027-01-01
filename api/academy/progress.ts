import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { ACADEMY_COURSES } from "../../src/data/academyData";

async function requireStudent(req: any, res: any) {
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    res.status(503).json({ error: "Academy progress service is not configured" });
    return null;
  }
  const user = await getAcademyAuthUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to save your learning progress" });
    return null;
  }
  const sql = neon(process.env.DATABASE_URL);
  const profiles = await sql.query(
    "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'student' AND account_status = 'active' LIMIT 1",
    [user.id]
  );
  if (!profiles[0]) {
    res.status(403).json({ error: "An active student profile is required" });
    return null;
  }
  return { user, sql };
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const context = await requireStudent(req, res);
  if (!context) return;
  const { user, sql } = context;

  try {
    if (req.method === "GET") {
      const progress = await sql.query(
        "SELECT e.course_id, p.lesson_id, p.completed, p.completed_at, p.updated_at FROM public.lesson_progress p JOIN public.student_enrollments e ON e.enrollment_id = p.enrollment_id WHERE e.user_id = $1 AND e.enrollment_status IN ('active', 'completed') ORDER BY p.updated_at DESC",
        [user.id]
      );
      return res.status(200).json({ progress });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const lessonId = typeof body.lessonId === "string" ? body.lessonId.trim() : "";
    if (body.completed !== true) return res.status(400).json({ error: "Only verified lesson completion can be recorded" });
    const course = ACADEMY_COURSES.find(item => item.id === courseId);
    const lesson = course?.modules.flatMap(module => module.lessons).find(item => item.id === lessonId);
    if (!course || !lesson) return res.status(400).json({ error: "The lesson reference does not belong to this published course" });
    const quiz = lesson.quiz?.[0];
    if (quiz && (!Number.isInteger(body.answerIndex) || body.answerIndex < 0 || body.answerIndex >= quiz.options.length)) {
      return res.status(400).json({ error: "Submit a valid answer to the lesson knowledge check before recording completion" });
    }
    if (quiz && body.answerIndex !== quiz.correctAnswer) {
      return res.status(422).json({ error: "The lesson knowledge check was not passed. Review the explanation and try again." });
    }

    const enrollments = await sql.query(
      "SELECT e.enrollment_id FROM public.student_enrollments e JOIN public.course_catalog c ON c.course_id = e.course_id WHERE e.user_id = $1 AND e.course_id = $2 AND e.enrollment_status = 'active' AND c.course_status = 'published' LIMIT 1",
      [user.id, courseId]
    );
    if (!enrollments[0]) return res.status(403).json({ error: "An active course enrollment is required before lesson progress can be saved" });

    const rows = await sql.query(
      "INSERT INTO public.lesson_progress (enrollment_id, lesson_id, completed, completed_at) VALUES ($1, $2, true, now()) ON CONFLICT (enrollment_id, lesson_id) DO UPDATE SET completed = true, completed_at = COALESCE(lesson_progress.completed_at, now()), updated_at = now() RETURNING progress_id, lesson_id, completed, completed_at, updated_at",
      [enrollments[0].enrollment_id, lessonId]
    );
    const counts = await sql.query(
      "SELECT COUNT(*)::int AS completed_lessons FROM public.lesson_progress WHERE enrollment_id = $1 AND completed = true",
      [enrollments[0].enrollment_id]
    );
    return res.status(200).json({ progress: rows[0], completedLessons: counts[0]?.completed_lessons ?? 0 });
  } catch (error) {
    console.error("Academy lesson progress failed:", error);
    return res.status(503).json({ error: "Lesson progress could not be saved" });
  }
}
