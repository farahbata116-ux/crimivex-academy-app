import { createHash, randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";
import { ACADEMY_COURSES } from "../../../src/data/academyData";

const PASS_PERCENT = 80;
const founderEmail = () => (process.env.CRIMIVEX_ADMIN_EMAIL || "").trim().toLowerCase();

async function requireFounder(req: any, res: any) {
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL || !founderEmail()) {
    res.status(503).json({ error: "Founder certificate administration is not configured." });
    return null;
  }
  const actor = await getAcademyAuthUser(req);
  if (!actor || actor.email.toLowerCase() !== founderEmail()) {
    res.status(403).json({ error: "Only the configured CRIMIVEX Founder may review and issue certificates." });
    return null;
  }
  const sql = neon(process.env.DATABASE_URL);
  const profile = await sql.query(
    "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'administrator' AND account_status = 'active' LIMIT 1",
    [actor.id]
  );
  if (!profile[0]) {
    res.status(403).json({ error: "The Founder account needs an active administrator profile." });
    return null;
  }
  return { actor, sql };
}

function expectedLessonCount(courseId: string) {
  const course = ACADEMY_COURSES.find(item => item.id === courseId);
  return course?.modules.reduce((sum, module) => sum + module.lessons.length, 0) || 0;
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const context = await requireFounder(req, res);
  if (!context) return;
  const { actor, sql } = context;

  try {
    const gates = await sql.query(
      "SELECT enabled FROM public.academy_governance_gates WHERE gate_key = 'live_certificate_issuance' LIMIT 1"
    );
    const issuanceEnabled = gates[0]?.enabled === true;

    if (req.method === "GET") {
      const rows = await sql.query(
        "SELECT DISTINCT ON (e.enrollment_id) e.enrollment_id, e.course_id, c.title AS course_title, p.display_name AS student_name, p.badge_number, a.score, a.submitted_at, (SELECT COUNT(*)::int FROM public.lesson_progress lp WHERE lp.enrollment_id = e.enrollment_id AND lp.completed = true) AS completed_lessons FROM public.student_enrollments e JOIN public.academy_profiles p ON p.user_id = e.user_id JOIN public.course_catalog c ON c.course_id = e.course_id JOIN public.assessment_attempts a ON a.enrollment_id = e.enrollment_id WHERE e.enrollment_status IN ('active','completed') AND c.course_status = 'published' AND a.passed = true AND a.score >= $1 AND NOT EXISTS (SELECT 1 FROM public.certificate_registry cr WHERE cr.enrollment_id = e.enrollment_id) ORDER BY e.enrollment_id, a.submitted_at DESC",
        [PASS_PERCENT]
      );
      const candidates = rows.filter((row: any) => Number(row.completed_lessons) >= expectedLessonCount(row.course_id))
        .map((row: any) => ({ ...row, expected_lessons: expectedLessonCount(row.course_id) }));
      const issued = await sql.query(
        "SELECT cr.certificate_id, cr.certificate_status, cr.grade, cr.issued_at, p.display_name AS student_name, e.course_id, c.title AS course_title FROM public.certificate_registry cr JOIN public.student_enrollments e ON e.enrollment_id = cr.enrollment_id JOIN public.academy_profiles p ON p.user_id = e.user_id JOIN public.course_catalog c ON c.course_id = e.course_id ORDER BY cr.issued_at DESC LIMIT 100"
      );
      return res.status(200).json({ issuanceEnabled, candidates, issued, passPercent: PASS_PERCENT });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const enrollmentId = typeof body.enrollmentId === "string" ? body.enrollmentId.trim() : "";
    const approvalNote = typeof body.approvalNote === "string" ? body.approvalNote.trim() : "";
    if (!/^[0-9a-f-]{36}$/i.test(enrollmentId)) return res.status(400).json({ error: "Select a valid eligible enrolment." });
    if (approvalNote.length < 10 || approvalNote.length > 500) {
      return res.status(400).json({ error: "Enter a Founder approval reason between 10 and 500 characters." });
    }
    if (!issuanceEnabled) {
      return res.status(423).json({ error: "Live certificate issuance is locked. The Founder must first approve the live_certificate_issuance governance gate." });
    }

    const enrollmentRows = await sql.query(
      "SELECT e.enrollment_id, e.course_id, p.display_name, (SELECT COUNT(*)::int FROM public.lesson_progress lp WHERE lp.enrollment_id = e.enrollment_id AND lp.completed = true) AS completed_lessons, (SELECT a.score FROM public.assessment_attempts a WHERE a.enrollment_id = e.enrollment_id AND a.passed = true AND a.score >= $2 ORDER BY a.submitted_at DESC LIMIT 1) AS passing_score FROM public.student_enrollments e JOIN public.academy_profiles p ON p.user_id = e.user_id JOIN public.course_catalog c ON c.course_id = e.course_id WHERE e.enrollment_id = $1 AND e.enrollment_status IN ('active','completed') AND c.course_status = 'published' LIMIT 1",
      [enrollmentId, PASS_PERCENT]
    );
    const enrollment = enrollmentRows[0];
    if (!enrollment) return res.status(404).json({ error: "Eligible enrolment was not found." });
    const expected = expectedLessonCount(enrollment.course_id);
    if (!expected || Number(enrollment.completed_lessons) < expected || enrollment.passing_score === null || Number(enrollment.passing_score) < PASS_PERCENT) {
      return res.status(409).json({ error: "Certificate eligibility failed: every published lesson and a passing final assessment are required." });
    }

    const certificateId = `CRV-${new Date().getUTCFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
    const verificationHash = createHash("sha256").update(`${certificateId}:${enrollmentId}:${actor.id}:${Date.now()}`).digest("hex");
    const inserted = await sql.query(
      "WITH issued AS (INSERT INTO public.certificate_registry (certificate_id, enrollment_id, verification_hash, certificate_status, grade, issued_at, issued_by) VALUES ($1, $2, $3, 'valid', 'PASS', now(), $4) ON CONFLICT (enrollment_id) DO NOTHING RETURNING certificate_id, certificate_status, grade, issued_at), audit AS (INSERT INTO public.academy_governance_audit (gate_key, actor_user_id, previous_enabled, new_enabled, approval_note) SELECT 'live_certificate_issuance', $4, true, true, $5 FROM issued RETURNING audit_id) SELECT issued.* FROM issued",
      [certificateId, enrollmentId, verificationHash, actor.id, `Certificate ${certificateId} issued for enrolment ${enrollmentId}. ${approvalNote}`]
    );
    if (!inserted[0]) return res.status(409).json({ error: "A certificate is already registered for this enrolment." });
    return res.status(201).json({
      certificate: inserted[0],
      studentName: enrollment.display_name,
      courseId: enrollment.course_id,
      certificateIssued: true,
      message: "Certificate issued and registered. Public verification is available using the certificate ID."
    });
  } catch (error) {
    console.error("Founder certificate administration failed:", error);
    return res.status(503).json({ error: "Certificate administration is temporarily unavailable." });
  }
}
