import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { ACADEMY_COURSES } from "../../src/data/academyData";

async function requireStudent(req: any, res: any) {
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    res.status(503).json({ error: "Academy enrollment service is not configured" });
    return null;
  }
  const user = await getAcademyAuthUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in with your Academy student account" });
    return null;
  }
  const sql = neon(process.env.DATABASE_URL);
  const profiles = await sql.query(
    "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'student' AND account_status = 'active' LIMIT 1",
    [user.id]
  );
  if (!profiles[0]) {
    res.status(403).json({ error: "An active student profile is required to request course enrollment" });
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
      const enrollments = await sql.query(
        "SELECT e.enrollment_id, e.course_id, e.enrollment_status, e.enrollment_type, e.tuition_fee_kes, e.certificate_fee_kes, e.enrolled_at, e.completed_at, c.title AS course_title, c.course_status FROM public.student_enrollments e JOIN public.course_catalog c ON c.course_id = e.course_id WHERE e.user_id = $1 ORDER BY e.enrolled_at DESC",
        [user.id]
      );
      return res.status(200).json({ enrollments, paymentProcessingEnabled: false });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const withCertificate = body.withCertificate === true;
    if (!/^[A-Z0-9-]{3,32}$/.test(courseId)) return res.status(400).json({ error: "Enter a valid course reference" });

    const content = ACADEMY_COURSES.find(course => course.id === courseId);
    if (!content || content.modules.length === 0) {
      return res.status(409).json({ error: "This course is still in development and cannot accept enrollment requests" });
    }
    const catalogue = await sql.query(
      "SELECT course_id, title, course_status, tuition_fee_kes, certificate_fee_kes FROM public.course_catalog WHERE course_id = $1 LIMIT 1",
      [courseId]
    );
    if (!catalogue[0] || catalogue[0].course_status !== "published") {
      return res.status(409).json({ error: "This course is not currently open for enrollment" });
    }

    const inserted = await sql.query(
      "INSERT INTO public.student_enrollments (user_id, course_id, enrollment_status, enrollment_type, tuition_fee_kes, certificate_fee_kes) VALUES ($1, $2, 'pending', 'standard', $3, $4) ON CONFLICT (user_id, course_id) DO UPDATE SET enrollment_status = CASE WHEN student_enrollments.enrollment_status = 'withdrawn' THEN 'pending' ELSE student_enrollments.enrollment_status END, enrolled_at = CASE WHEN student_enrollments.enrollment_status = 'withdrawn' THEN now() ELSE student_enrollments.enrolled_at END, certificate_fee_kes = CASE WHEN student_enrollments.enrollment_status = 'withdrawn' THEN EXCLUDED.certificate_fee_kes ELSE student_enrollments.certificate_fee_kes END RETURNING enrollment_id, course_id, enrollment_status, enrollment_type, tuition_fee_kes, certificate_fee_kes, enrolled_at, completed_at",
      [user.id, courseId, catalogue[0].tuition_fee_kes, withCertificate ? catalogue[0].certificate_fee_kes : 0]
    );
    const enrollment = inserted[0];
    return res.status(201).json({
      enrollment,
      accessGranted: enrollment.enrollment_status === "active" || enrollment.enrollment_status === "completed",
      paymentProcessingEnabled: false,
      message: enrollment.enrollment_status === "pending"
        ? "Your enrollment request is saved and awaiting manual payment or financial-aid review. No payment was collected and course access has not been granted."
        : "An enrollment record already exists for this course.",
    });
  } catch (error) {
    console.error("Academy enrollment request failed:", error);
    return res.status(503).json({ error: "Enrollment service is temporarily unavailable" });
  }
}
