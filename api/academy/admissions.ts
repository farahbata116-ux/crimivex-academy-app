import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

const PATHWAYS = new Set(["standard", "financial_aid", "disability_support"]);
const AUTHORITIES = new Set([
  "Area Chief", "Assistant Chief", "Mosque Imam", "Pastor",
  "County Commissioner", "County Commander", "OScPd", "Other accepted authority"
]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("Vary", "Authorization");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Academy admission service is not configured" });
  }
  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to your CRIMIVEX Academy account first" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profiles = await sql.query(
      "SELECT user_id, account_status FROM public.academy_profiles WHERE user_id = $1 LIMIT 1",
      [user.id]
    );
    if (!profiles[0] || profiles[0].account_status !== "active") {
      return res.status(403).json({ error: "An active Academy learner profile is required" });
    }

    if (req.method === "GET") {
      const applications = await sql.query(
        `SELECT a.application_id, a.course_id, c.title AS course_title, a.pathway,
                a.status, a.payment_status, a.aid_award_type, a.campaign_code,
                ca.slot_number AS campaign_award_slot,
                a.approved_tuition_fee_kes, a.approved_certificate_fee_kes,
                a.supporting_authority, a.supporting_letter_reference, a.applicant_statement,
                a.accommodation_request, a.review_note, a.submitted_at, a.updated_at
         FROM public.academy_admission_applications a
         JOIN public.course_catalog c ON c.course_id = a.course_id
         LEFT JOIN public.academy_campaign_awards ca ON ca.application_id = a.application_id
         WHERE a.user_id = $1
         ORDER BY a.submitted_at DESC LIMIT 50`,
        [user.id]
      );
      const courses = await sql.query(
        "SELECT course_id, title FROM public.course_catalog WHERE course_status = 'published' ORDER BY title"
      );
      return res.status(200).json({ applications, courses });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const pathway = typeof body.pathway === "string" ? body.pathway.trim() : "";
    const authority = typeof body.supportingAuthority === "string" ? body.supportingAuthority.trim() : "";
    const letterReference = typeof body.supportingLetterReference === "string" ? body.supportingLetterReference.trim() : "";
    const statement = typeof body.applicantStatement === "string" ? body.applicantStatement.trim() : "";
    const accommodation = typeof body.accommodationRequest === "string" ? body.accommodationRequest.trim() : "";
    const campaignCode = typeof body.campaignCode === "string" ? body.campaignCode.trim().toUpperCase() : "";

    if (!courseId || courseId.length > 40 || !PATHWAYS.has(pathway) || body.applicantConsent !== true) {
      return res.status(400).json({ error: "Select a course and pathway and confirm the application declaration" });
    }
    if (pathway === "financial_aid" && (!AUTHORITIES.has(authority) || letterReference.length < 4)) {
      return res.status(400).json({ error: "Financial-aid applications require an accepted supporting authority and letter reference" });
    }
    if (pathway !== "financial_aid" && (authority || letterReference)) {
      return res.status(400).json({ error: "Supporting-authority details are only required for financial-aid applications" });
    }
    if (campaignCode && (campaignCode !== "CRIMIDEC26" || pathway !== "financial_aid")) {
      return res.status(400).json({ error: "The campaign code is valid only for a financial-aid application" });
    }
    if (statement.length > 3000 || accommodation.length > 1500 || letterReference.length > 160) {
      return res.status(400).json({ error: "One or more application fields exceed the permitted length" });
    }
    if (pathway !== "disability_support" && accommodation) {
      return res.status(400).json({ error: "Accommodation details are only collected for disability support" });
    }

    const courses = await sql.query(
      "SELECT course_id FROM public.course_catalog WHERE course_id = $1 AND course_status = 'published' LIMIT 1",
      [courseId]
    );
    if (!courses[0]) return res.status(404).json({ error: "This course is not currently open for admission" });

    const rows = await sql.query(
      `INSERT INTO public.academy_admission_applications
        (user_id, course_id, pathway, payment_status, supporting_authority,
         supporting_letter_reference, applicant_statement, accommodation_request, campaign_code)
       VALUES ($1, $2, $3, $4, NULLIF($5, ''), NULLIF($6, ''),
               NULLIF($7, ''), NULLIF($8, ''), NULLIF($9, ''))
       RETURNING application_id, course_id, pathway, status, payment_status, campaign_code, submitted_at`,
      [user.id, courseId, pathway, pathway === "standard" ? "unpaid" : "not_required",
       pathway === "financial_aid" ? authority : "", pathway === "financial_aid" ? letterReference : "",
       statement, pathway === "disability_support" ? accommodation : "", campaignCode]
    );
    const application = rows[0];
    await sql.query(
      `INSERT INTO public.academy_admission_audit
        (application_id, actor_user_id, actor_type, action, new_status)
       VALUES ($1, $2, 'applicant', 'application_submitted', $3)`,
      [application.application_id, user.id, application.status]
    );
    return res.status(201).json({
      application,
      message: pathway === "standard"
        ? "Application received. Payment must be verified before admission is approved."
        : "Application received for confidential review. Submission does not mean approval."
    });
  } catch (error: any) {
    if (error?.code === "23505") {
      return res.status(409).json({ error: "You already have an active application for this course. Check your application status before submitting another." });
    }
    console.error("Academy admission submission failed:", error);
    return res.status(503).json({ error: "Admission service is temporarily unavailable" });
  }
}
