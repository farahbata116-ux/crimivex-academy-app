import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";

const ALLOWED_STATUSES = new Set(["open", "under_review", "waiting_for_student", "resolved", "closed"]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "PATCH") {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Academy support administration is not configured" });
  }
  const actor = await getAcademyAuthUser(req);
  if (!actor) return res.status(401).json({ error: "Sign in with an administrator account" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profiles = await sql.query(
      `SELECT user_id FROM public.academy_profiles
       WHERE user_id = $1 AND role = 'administrator' AND account_status = 'active'
       LIMIT 1`,
      [actor.id]
    );
    if (!profiles[0]) return res.status(403).json({ error: "Only an active Academy administrator can access support requests" });

    if (req.method === "GET") {
      const tickets = await sql.query(
        `SELECT ticket_reference, contact_name, contact_email, category, subject,
                description, status, created_at, updated_at, resolved_at
         FROM public.academy_support_tickets
         ORDER BY created_at DESC
         LIMIT 100`
      );
      return res.status(200).json({ tickets });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const ticketReference = typeof body.ticketReference === "string" ? body.ticketReference.trim() : "";
    const status = typeof body.status === "string" ? body.status.trim() : "";
    if (!/^CRX-SUP-[A-F0-9]{8}$/.test(ticketReference)) return res.status(400).json({ error: "A valid support ticket reference is required" });
    if (!ALLOWED_STATUSES.has(status)) return res.status(400).json({ error: "Select a valid support status" });

    const updated = await sql.query(
      `UPDATE public.academy_support_tickets
       SET status = $2, updated_at = now(),
           resolved_at = CASE WHEN $2 IN ('resolved', 'closed') THEN now() ELSE NULL END
       WHERE ticket_reference = $1
       RETURNING ticket_reference, status, updated_at, resolved_at`,
      [ticketReference, status]
    );
    if (!updated[0]) return res.status(404).json({ error: "Support ticket not found" });
    return res.status(200).json({ ticket: updated[0] });
  } catch (error) {
    console.error("Academy support administration failed:", error);
    return res.status(503).json({ error: "The support inbox is temporarily unavailable" });
  }
}
