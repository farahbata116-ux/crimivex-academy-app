import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Student account service is not configured" });
  }
  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to access your Academy account" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const displayName = user.name?.trim() || user.email.split("@")[0];
    const founderEmail = (process.env.CRIMIVEX_ADMIN_EMAIL || "").trim().toLowerCase();
    const rows = await sql.query(
      `WITH auth_user AS MATERIALIZED (
         SELECT id, email, "emailVerified"
         FROM neon_auth."user"
         WHERE id = $1 AND "emailVerified" = true AND lower(email) = lower($4)
       ),
       admin_state AS MATERIALIZED (
         SELECT EXISTS (
           SELECT 1 FROM public.academy_profiles
           WHERE role = 'administrator' AND account_status = 'active'
         ) AS active_admin_exists
       ),
       existing_profile AS MATERIALIZED (
         SELECT role FROM public.academy_profiles WHERE user_id = $1
       ),
       role_context AS MATERIALIZED (
         SELECT
           set_config('crimivex.actor_user_id', $1::text, true) AS actor_id,
           set_config('crimivex.role_change_reason', 'Verified founder email bootstrap', true) AS reason
       ),
       upserted AS (
         INSERT INTO public.academy_profiles AS profile (user_id, display_name, role)
         SELECT auth_user.id, $2,
           CASE WHEN lower(auth_user.email) = lower($3) AND NOT admin_state.active_admin_exists
                THEN 'administrator' ELSE 'student' END
         FROM auth_user CROSS JOIN admin_state CROSS JOIN role_context
         ON CONFLICT (user_id) DO UPDATE
           SET display_name = EXCLUDED.display_name,
               role = CASE
                 WHEN lower((SELECT email FROM auth_user)) = lower($3)
                   AND NOT (SELECT active_admin_exists FROM admin_state)
                 THEN 'administrator' ELSE profile.role END,
               updated_at = now()
         RETURNING user_id, display_name, role, badge_number, account_status, created_at
       ),
       bootstrap_role_audit AS (
         INSERT INTO public.academy_role_audit
           (target_user_id, actor_user_id, previous_role, new_role, reason)
         SELECT user_id, user_id, NULL, 'administrator', 'Verified founder email bootstrap'
         FROM upserted
         WHERE role = 'administrator' AND NOT EXISTS (SELECT 1 FROM existing_profile)
         RETURNING id
       ),
       bootstrap_audit AS (
         INSERT INTO public.academy_audit_log
           (actor_user_id, action, entity_type, entity_reference, metadata)
         SELECT user_id, 'founder_admin_bootstrap', 'academy_profile', user_id::text,
           jsonb_build_object('role', 'administrator', 'reason', 'verified founder email')
         FROM upserted
         WHERE role = 'administrator' AND NOT EXISTS (SELECT 1 FROM existing_profile)
         RETURNING audit_id
       )
       SELECT upserted.* FROM upserted`,
      [user.id, displayName, founderEmail, user.email]
    );
    const profile = rows[0];
    if (!profile) {
      return res.status(403).json({ error: "Verify your email before accessing your Academy account. The founder administrator role is assigned only to the verified configured founder email." });
    }
    if (profile.account_status !== "active") {
      return res.status(403).json({ error: "This Academy account is not active" });
    }
    const enrollments = await sql.query(
      `SELECT e.enrollment_id, e.course_id, c.title AS course_title,
              e.enrollment_status, e.enrollment_type, e.tuition_fee_kes,
              e.certificate_fee_kes, e.enrolled_at, e.completed_at,
              (COUNT(lp.progress_id) FILTER (WHERE lp.completed = true))::int AS lessons_completed
       FROM public.student_enrollments e
       JOIN public.course_catalog c ON c.course_id = e.course_id
       LEFT JOIN public.lesson_progress lp ON lp.enrollment_id = e.enrollment_id
       WHERE e.user_id = $1
       GROUP BY e.enrollment_id, c.title
       ORDER BY e.enrolled_at DESC`,
      [user.id]
    );
    const assessmentAttempts = await sql.query(
      `SELECT aa.attempt_id, aa.assessment_id, ca.title AS assessment_title,
              aa.score, aa.max_score, aa.passed, aa.submitted_at
       FROM public.assessment_attempts aa
       JOIN public.student_enrollments e ON e.enrollment_id = aa.enrollment_id
       LEFT JOIN public.course_assessments ca ON ca.assessment_id = aa.assessment_id
       WHERE e.user_id = $1
       ORDER BY aa.submitted_at DESC LIMIT 100`,
      [user.id]
    );
    const assignmentSubmissions = await sql.query(
      `SELECT s.submission_id, s.assessment_id, a.title AS assessment_title,
              s.status, s.score, s.max_score, s.feedback, s.submitted_at, s.reviewed_at
       FROM public.course_assessment_submissions s
       JOIN public.student_enrollments e ON e.enrollment_id = s.enrollment_id
       LEFT JOIN public.course_assessments a ON a.assessment_id = s.assessment_id
       WHERE e.user_id = $1
       ORDER BY s.submitted_at DESC LIMIT 100`,
      [user.id]
    );
    const certificates = await sql.query(
      `SELECT cr.certificate_id, cr.grade, cr.certificate_status, cr.issued_at,
              c.title AS course_title
       FROM public.certificate_registry cr
       JOIN public.student_enrollments e ON e.enrollment_id = cr.enrollment_id
       JOIN public.course_catalog c ON c.course_id = e.course_id
       WHERE e.user_id = $1
       ORDER BY cr.issued_at DESC`,
      [user.id]
    );
    return res.status(200).json({
      profile: { ...profile, email: user.email },
      academicRecord: { enrollments, assessmentAttempts, assignmentSubmissions, certificates }
    });
  } catch (error) {
    console.error("Academy profile lookup failed:", error);
    return res.status(503).json({ error: "Student account service is temporarily unavailable" });
  }
}
