import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";

const ALLOWED_GATES = new Set([
  "wave1_human_recruitment",
  "non_admin_staff_invitations",
  "student_ai_tutoring",
  "live_certificate_issuance",
  "live_payment_processing",
  "pass_threshold_80",
  "course_13_alignment",
  "courses_07_11_alignment",
]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const founderEmail = (process.env.CRIMIVEX_ADMIN_EMAIL || "").trim().toLowerCase();
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL || !founderEmail) {
    return res.status(503).json({ error: "Founder governance is not configured" });
  }

  const actor = await getAcademyAuthUser(req);
  if (!actor || actor.email.toLowerCase() !== founderEmail) {
    return res.status(403).json({ error: "Only the configured Founder account can view or change governance gates" });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profiles = await sql.query(
      "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'administrator' AND account_status = 'active' LIMIT 1",
      [actor.id]
    );
    if (!profiles[0]) return res.status(403).json({ error: "The configured Founder must have an active administrator profile" });

    if (req.method === "GET") {
      const gates = await sql.query(
        "SELECT gate_key, label, description, enabled, approval_note, approved_at, updated_at FROM public.academy_governance_gates ORDER BY gate_key"
      );
      return res.status(200).json({ gates });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const gateKey = typeof body.gateKey === "string" ? body.gateKey.trim() : "";
    const enabled = body.enabled;
    const approvalNote = typeof body.approvalNote === "string" ? body.approvalNote.trim() : "";
    if (!ALLOWED_GATES.has(gateKey)) return res.status(400).json({ error: "Select a recognised governance gate" });
    if (typeof enabled !== "boolean") return res.status(400).json({ error: "A true or false gate state is required" });
    if (enabled && approvalNote.length < 10) return res.status(400).json({ error: "Provide a Founder approval reason of at least 10 characters" });
    if (approvalNote.length > 500) return res.status(400).json({ error: "Approval reason must be 500 characters or fewer" });

    const updateSql = [
      "WITH previous AS MATERIALIZED (",
      "  SELECT enabled FROM public.academy_governance_gates WHERE gate_key = $1 FOR UPDATE",
      "), updated AS (",
      "  UPDATE public.academy_governance_gates",
      "  SET enabled = $2,",
      "      approval_note = CASE WHEN $2 THEN $3 ELSE NULL END,",
      "      approved_by = CASE WHEN $2 THEN $4 ELSE NULL END,",
      "      approved_at = CASE WHEN $2 THEN now() ELSE NULL END,",
      "      updated_at = now()",
      "  WHERE gate_key = $1",
      "  RETURNING gate_key, label, description, enabled, approval_note, approved_at, updated_at",
      "), audit AS (",
      "  INSERT INTO public.academy_governance_audit",
      "    (gate_key, actor_user_id, previous_enabled, new_enabled, approval_note)",
      "  SELECT updated.gate_key, $4, previous.enabled, updated.enabled, updated.approval_note",
      "  FROM updated CROSS JOIN previous",
      "  RETURNING audit_id",
      ")",
      "SELECT updated.* FROM updated"
    ].join("\n");
    const rows = await sql.query(updateSql, [gateKey, enabled, approvalNote || null, actor.id]);
    if (!rows[0]) return res.status(404).json({ error: "Governance gate not found" });
    return res.status(200).json({ gate: rows[0] });
  } catch (error) {
    console.error("Founder governance update failed:", error);
    return res.status(503).json({ error: "Founder governance is temporarily unavailable" });
  }
}
