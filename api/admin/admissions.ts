import { neon } from "@neondatabase/serverless";
import { session } from "../_lib/admin";

const STATUSES = new Set(["under_review", "more_information_required", "approved", "declined", "waitlisted"]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const admin = session(req.headers?.cookie);
  if (!admin) return res.status(401).json({ error: "Administrator sign-in required" });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Database unavailable" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const actors = await sql.query(
      `SELECT p.user_id, p.role
       FROM public.academy_profiles p
       JOIN neon_auth."user" u ON u.id = p.user_id
       WHERE lower(u.email) = lower($1) AND p.account_status = 'active'
       LIMIT 1`,
      [admin.email]
    );
    const actor = actors[0];
    if (!actor || actor.role !== "administrator") {
      return res.status(403).json({ error: "An active Academy administrator profile is required" });
    }

    if (req.method === "GET") {
      const applications = await sql.query(
        `SELECT a.application_id, a.user_id, p.display_name, u.email,
                a.course_id, c.title AS course_title, a.pathway, a.status,
                a.payment_status, a.aid_award_type, a.campaign_code, ca.slot_number AS campaign_award_slot, a.approved_tuition_fee_kes,
                a.approved_certificate_fee_kes, a.supporting_authority, a.supporting_letter_reference,
                a.applicant_statement, a.accommodation_request, a.review_note,
                a.submitted_at, a.updated_at, a.reviewed_at
         FROM public.academy_admission_applications a
         JOIN public.academy_profiles p ON p.user_id = a.user_id
         JOIN neon_auth."user" u ON u.id = a.user_id
         JOIN public.course_catalog c ON c.course_id = a.course_id
         LEFT JOIN public.academy_campaign_awards ca ON ca.application_id = a.application_id
         ORDER BY a.submitted_at DESC LIMIT 500`
      );
      return res.status(200).json({ applications });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const id = typeof body.applicationId === "string" ? body.applicationId.trim() : "";
    const nextStatus = typeof body.status === "string" ? body.status.trim() : "";
    const note = typeof body.note === "string" ? body.note.trim() : "";
    const verifyPayment = body.verifyPayment === true;
    const receiptReference = typeof body.receiptReference === "string" ? body.receiptReference.trim() : "";
    const requestedAwardType = typeof body.aidAwardType === "string" ? body.aidAwardType.trim() : "";
    const awardCampaign = body.awardCampaign === true;
    if (!id || !STATUSES.has(nextStatus) || note.length > 2000) {
      return res.status(400).json({ error: "Provide an application, valid review decision and a note of no more than 2,000 characters" });
    }
    if (verifyPayment && (receiptReference.length < 4 || receiptReference.length > 160)) {
      return res.status(400).json({ error: "A valid receipt reference is required to verify payment" });
    }

    const currentRows = await sql.query(
`SELECT application_id, user_id, course_id, pathway, status, payment_status,
              aid_award_type, campaign_code, approved_tuition_fee_kes, approved_certificate_fee_kes
       FROM public.academy_admission_applications
       WHERE application_id = $1 LIMIT 1`,
      [id]
    );
    const current = currentRows[0];
    if (!current) return res.status(404).json({ error: "Application not found" });
    if (["approved", "declined", "withdrawn"].includes(current.status)) {
      return res.status(409).json({ error: "This application has a final decision and cannot be changed here" });
    }
    if (nextStatus === "approved" && current.pathway === "standard" &&
        current.payment_status !== "verified" && !verifyPayment) {
      return res.status(409).json({ error: "Standard admission cannot be approved until payment is verified against a receipt" });
    }

    let approvedTuitionFee = current.approved_tuition_fee_kes;
    let approvedCertificateFee = current.approved_certificate_fee_kes;
    let awardType = current.aid_award_type || "none";
    if (nextStatus === "approved") {
      const feeRows = await sql.query(
        "SELECT tuition_fee_kes, certificate_fee_kes FROM public.course_catalog WHERE course_id = $1 LIMIT 1",
        [current.course_id]
      );
      if (!feeRows[0]) return res.status(404).json({ error: "Course fee schedule was not found" });
      const baseTuition = Number(feeRows[0].tuition_fee_kes);
      const baseCertificate = Number(feeRows[0].certificate_fee_kes);
      if (current.pathway === "standard") {
        awardType = "none";
        approvedTuitionFee = baseTuition;
        approvedCertificateFee = baseCertificate;
      } else if (current.pathway === "disability_support") {
        awardType = "full";
        approvedTuitionFee = 0;
        approvedCertificateFee = 0;
      } else {
        if (!["full", "partial"].includes(requestedAwardType)) {
          return res.status(400).json({ error: "Select full or partial financial-aid support before approving this application" });
        }
        awardType = requestedAwardType;
        if (awardType === "full") {
          approvedTuitionFee = 0;
          approvedCertificateFee = 0;
        } else {
          const tuition = Number(body.approvedTuitionFeeKes);
          const certificate = Number(body.approvedCertificateFeeKes);
          if (!Number.isInteger(tuition) || !Number.isInteger(certificate) ||
              tuition < 0 || tuition > baseTuition || certificate < 0 || certificate > baseCertificate ||
              (tuition === baseTuition && certificate === baseCertificate)) {
            return res.status(400).json({ error: "Partial aid must specify valid reduced tuition and certificate fees within the published course fees" });
          }
          approvedTuitionFee = tuition;
          approvedCertificateFee = certificate;
        }
      }
    }

    if (verifyPayment) {
      if (current.pathway !== "standard") {
        return res.status(400).json({ error: "Payment verification applies only to standard admission" });
      }
      await sql.query(
        "UPDATE public.academy_admission_applications SET payment_status = 'verified', updated_at = now() WHERE application_id = $1",
        [id]
      );
      await sql.query(
        `INSERT INTO public.academy_admission_audit
          (application_id, actor_user_id, actor_type, action, note)
         VALUES ($1, $2, 'administrator', 'payment_verified', $3)`,
        [id, actor.user_id, "Receipt reference: " + receiptReference]
      );
    }

    let campaignAwardSlot: number | null = null;
    if (awardCampaign) {
      if (nextStatus !== "approved" || current.pathway !== "financial_aid" || current.campaign_code !== "CRIMIDEC26") {
        return res.status(400).json({ error: "Only an approved CRIMIDEC26 financial-aid application can receive a campaign place" });
      }
      const slots = await sql.query(
        `WITH free AS (
           SELECT gs.slot_number FROM generate_series(1,10) AS gs(slot_number)
           WHERE NOT EXISTS (
             SELECT 1 FROM public.academy_campaign_awards
             WHERE campaign_code = 'CRIMIDEC26' AND slot_number = gs.slot_number
           )
           ORDER BY gs.slot_number LIMIT 1
         )
         INSERT INTO public.academy_campaign_awards(slot_number, application_id, campaign_code, awarded_by)
         SELECT free.slot_number, $1, 'CRIMIDEC26', $2 FROM free
         ON CONFLICT DO NOTHING
         RETURNING slot_number`,
        [id, actor.user_id]
      );
      if (!slots.length) return res.status(409).json({ error: "All ten CRIMIDEC26 campaign places are awarded or this application already has a place" });
      campaignAwardSlot = Number(slots[0].slot_number);
      await sql.query(
        `INSERT INTO public.academy_admission_audit
          (application_id, actor_user_id, actor_type, action, note)
         VALUES ($1, $2, 'administrator', 'campaign_award_allocated', $3)`,
        [id, actor.user_id, "CRIMIDEC26 slot " + campaignAwardSlot]
      );
    }

    const updatedRows = await sql.query(
      `UPDATE public.academy_admission_applications
       SET status = $2, review_note = NULLIF($3, ''), reviewed_by = $4,
           aid_award_type = $5, approved_tuition_fee_kes = $6,
           approved_certificate_fee_kes = $7,
           reviewed_at = now(), updated_at = now()
       WHERE application_id = $1
       RETURNING application_id, user_id, course_id, pathway, status, payment_status,
                 aid_award_type, approved_tuition_fee_kes, approved_certificate_fee_kes, reviewed_at`,
      [id, nextStatus, note, actor.user_id, awardType, approvedTuitionFee, approvedCertificateFee]
    );
    const updated = updatedRows[0];



    if (nextStatus === "approved") {
      const enrollmentType = current.pathway === "financial_aid" ? "financial_aid"
        : current.pathway === "disability_support" ? "sponsored" : "standard";
      await sql.query(
        `INSERT INTO public.student_enrollments
          (user_id, course_id, enrollment_status, enrollment_type, tuition_fee_kes, certificate_fee_kes)
         VALUES ($1, $2, 'active', $3, $4, $5)
         ON CONFLICT (user_id, course_id) DO UPDATE
           SET enrollment_status = 'active',
               enrollment_type = EXCLUDED.enrollment_type,
               tuition_fee_kes = EXCLUDED.tuition_fee_kes,
               certificate_fee_kes = EXCLUDED.certificate_fee_kes
         WHERE public.student_enrollments.enrollment_status <> 'completed'`,
        [current.user_id, current.course_id, enrollmentType, approvedTuitionFee, approvedCertificateFee]
      );
    }

    await sql.query(
      `INSERT INTO public.academy_admission_audit
        (application_id, actor_user_id, actor_type, action, previous_status, new_status, note)
       VALUES ($1, $2, 'administrator', 'review_decision', $3, $4, NULLIF($5, ''))`,
      [id, actor.user_id, current.status, nextStatus, note]
    );
    return res.status(200).json({ application: updated, enrollmentActivated: nextStatus === "approved", campaignAwardSlot });
  } catch (error) {
    console.error("Academy admission review failed:", error);
    return res.status(503).json({ error: "Admission review service is temporarily unavailable" });
  }
}
