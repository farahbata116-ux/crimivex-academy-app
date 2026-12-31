import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";

const VERIFICATION_TYPES = new Set(["offline_payment_verified", "financial_aid_awarded", "free_promotion_approved"]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Enrollment administration is not configured" });
  }
  const actor = await getAcademyAuthUser(req);
  if (!actor) return res.status(401).json({ error: "Sign in with an administrator account" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const admins = await sql.query(
      "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'administrator' AND account_status = 'active' LIMIT 1",
      [actor.id]
    );
    if (!admins[0]) return res.status(403).json({ error: "Only an active Academy administrator can review enrollment requests" });

    if (req.method === "GET") {
      const requests = await sql.query(
        "SELECT e.enrollment_id, e.user_id, p.display_name, u.email, e.course_id, c.title AS course_title, e.enrollment_status, e.enrollment_type, e.tuition_fee_kes, e.certificate_fee_kes, e.enrolled_at FROM public.student_enrollments e JOIN public.academy_profiles p ON p.user_id = e.user_id JOIN public.course_catalog c ON c.course_id = e.course_id LEFT JOIN neon_auth.\"user\" u ON u.id = e.user_id WHERE e.enrollment_status = 'pending' ORDER BY e.enrolled_at ASC LIMIT 100"
      );
      return res.status(200).json({ requests, paymentProcessingEnabled: false });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const enrollmentId = typeof body.enrollmentId === "string" ? body.enrollmentId.trim() : "";
    const verificationType = typeof body.verificationType === "string" ? body.verificationType.trim() : "";
    const approvalNote = typeof body.approvalNote === "string" ? body.approvalNote.trim() : "";
    if (!/^[0-9a-f-]{36}$/i.test(enrollmentId)) return res.status(400).json({ error: "A valid enrollment reference is required" });
    if (!VERIFICATION_TYPES.has(verificationType)) return res.status(400).json({ error: "Select a valid manual verification type" });
    if (approvalNote.length < 10 || approvalNote.length > 500) return res.status(400).json({ error: "Record a verification note between 10 and 500 characters" });

    const enrollmentType = verificationType === "financial_aid_awarded" ? "financial_aid" : verificationType === "free_promotion_approved" ? "free_promotion" : "standard";
    const rows = await sql.query(
      "WITH changed AS (UPDATE public.student_enrollments e SET enrollment_status = 'active', enrollment_type = $3 FROM public.course_catalog c WHERE e.enrollment_id = $1 AND e.course_id = c.course_id AND c.course_status = 'published' AND e.enrollment_status = 'pending' RETURNING e.enrollment_id, e.user_id, e.course_id, e.enrollment_status, e.enrollment_type, e.tuition_fee_kes, e.certificate_fee_kes, e.enrolled_at), audit AS (INSERT INTO public.academy_enrollment_audit (enrollment_id, actor_user_id, previous_status, new_status, verification_type, approval_note) SELECT enrollment_id, $2, 'pending', 'active', $4, $5 FROM changed RETURNING audit_id) SELECT changed.* FROM changed",
      [enrollmentId, actor.id, enrollmentType, verificationType, approvalNote]
    );
    if (!rows[0]) return res.status(409).json({ error: "Enrollment request was not found, is no longer pending, or its course is not published" });
    return res.status(200).json({ enrollment: rows[0], paymentProcessingEnabled: false });
  } catch (error) {
    console.error("Enrollment review failed:", error);
    return res.status(503).json({ error: "Enrollment review is temporarily unavailable" });
  }
}
