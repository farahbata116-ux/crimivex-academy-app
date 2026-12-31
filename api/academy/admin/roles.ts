import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";

const ALLOWED_ROLES = new Set([
  "student",
  "instructor",
  "examiner",
  "lab_technician",
  "administrator",
]);

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST" && req.method !== "GET") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Academy role management is not configured" });
  }

  const actor = await getAcademyAuthUser(req);
  if (!actor) return res.status(401).json({ error: "Sign in with an authorised Academy account" });

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const targetUserId = typeof body.targetUserId === "string" ? body.targetUserId.trim() : "";
  const newRole = typeof body.role === "string" ? body.role.trim() : "";
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";

  if (req.method === "POST") {
    if (!UUID_PATTERN.test(targetUserId)) {
      return res.status(400).json({ error: "A valid target user ID is required" });
    }
    if (!ALLOWED_ROLES.has(newRole)) {
      return res.status(400).json({ error: "Select one of the five recognised Academy roles" });
    }
    if (reason.length < 4 || reason.length > 500) {
      return res.status(400).json({ error: "Provide a role-change reason between 4 and 500 characters" });
    }
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const actorRows = await sql.query(
      `SELECT role, account_status
       FROM public.academy_profiles
       WHERE user_id = $1
       LIMIT 1`,
      [actor.id]
    );
    const actorProfile = actorRows[0];
    if (!actorProfile || actorProfile.account_status !== "active" || actorProfile.role !== "administrator") {
      return res.status(403).json({ error: "Only an active Academy administrator can manage roles" });
    }

    const founderEmail = (process.env.CRIMIVEX_ADMIN_EMAIL || "").trim().toLowerCase();
    if (req.method === "POST" && newRole === "administrator" && actor.email.toLowerCase() !== founderEmail) {
      return res.status(403).json({ error: "Only the configured Founder can assign administrator access" });
    }
    if (req.method === "POST" && ["instructor", "examiner", "lab_technician"].includes(newRole)) {
      const gates = await sql.query(
        "SELECT gate_key, enabled FROM public.academy_governance_gates WHERE gate_key IN ('wave1_human_recruitment', 'non_admin_staff_invitations')"
      );
      const enabledGates = new Set(gates.filter((gate: any) => gate.enabled).map((gate: any) => gate.gate_key));
      if (!enabledGates.has("wave1_human_recruitment") || !enabledGates.has("non_admin_staff_invitations")) {
        return res.status(423).json({ error: "Staff role assignments remain locked until the Founder approves Wave 1 recruitment and staff invitations" });
      }
    }

    if (req.method === "GET") {
      const profiles = await sql.query(
        `SELECT profile.user_id, profile.display_name, auth_user.email,
                profile.role, profile.badge_number, profile.account_status, profile.created_at
         FROM public.academy_profiles AS profile
         JOIN neon_auth."user" AS auth_user ON auth_user.id = profile.user_id
         ORDER BY profile.created_at DESC
         LIMIT 200`
      );
      return res.status(200).json({ profiles });
    }

    if (targetUserId === actor.id && newRole !== "administrator") {
      const otherAdmins = await sql.query(
        `SELECT COUNT(*)::int AS count
         FROM public.academy_profiles
         WHERE role = 'administrator' AND account_status = 'active' AND user_id <> $1`,
        [actor.id]
      );
      if (Number(otherAdmins[0]?.count ?? 0) === 0) {
        return res.status(409).json({ error: "The last active administrator cannot remove their own administrator role" });
      }
    }

    const rows = await sql.query(
      `WITH role_change_context AS MATERIALIZED (
         SELECT
           set_config('crimivex.actor_user_id', $1, true) AS actor_id,
           set_config('crimivex.role_change_reason', $2, true) AS change_reason
       )
       UPDATE public.academy_profiles AS profile
       SET role = $3, updated_at = now()
       FROM role_change_context
       WHERE profile.user_id = $4
       RETURNING profile.user_id, profile.display_name, profile.role, profile.account_status`,
      [actor.id, reason, newRole, targetUserId]
    );

    if (!rows[0]) return res.status(404).json({ error: "The target Academy profile was not found" });
    return res.status(200).json({ profile: rows[0] });
  } catch (error) {
    console.error("Academy role assignment failed:", error);
    return res.status(503).json({ error: "Role assignment is temporarily unavailable" });
  }
}
