import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

const recentRequests = new Map<string, { startedAt: number; count: number }>();
const SUBJECT_CATEGORIES: Record<string, string> = {
  "General Inquiry": "other",
  "Course Admission & Fees": "course_enrolment",
  "Financial Aid Sponsorship Application": "financial_aid",
  "Certificate Verification Assistance": "certificate",
  "Academic Mentorship with Instructor Farah": "other",
};

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: "The Academy support service is not configured" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(400).json({ error: "The support request could not be accepted" });
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "General Inquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) return res.status(400).json({ error: "Enter a name between 2 and 120 characters" });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Enter a valid email address" });
  if (!Object.prototype.hasOwnProperty.call(SUBJECT_CATEGORIES, subject)) return res.status(400).json({ error: "Select a valid support category" });
  if (message.length < 10 || message.length > 4000) return res.status(400).json({ error: "Your message must contain between 10 and 4,000 characters" });

  const forwarded = req.headers?.["x-forwarded-for"];
  const ip = typeof req.ip === "string" ? req.ip : typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "unknown";
  const now = Date.now();
  const bucket = recentRequests.get(ip);
  if (bucket && now - bucket.startedAt < 15 * 60 * 1000 && bucket.count >= 5) {
    return res.status(429).json({ error: "Too many support requests. Please wait before trying again." });
  }
  if (!bucket || now - bucket.startedAt >= 15 * 60 * 1000) recentRequests.set(ip, { startedAt: now, count: 1 });
  else recentRequests.set(ip, { ...bucket, count: bucket.count + 1 });

  try {
    const user = await getAcademyAuthUser(req);
    const ticketReference = "CRX-SUP-" + randomBytes(4).toString("hex").toUpperCase();
    const emailParts = email.split("@");
    const localPart = emailParts[0];
    const recipientRedacted = (localPart.length <= 2 ? localPart.slice(0, 1) : localPart.slice(0, 1) + "***" + localPart.slice(-1)) + "@" + emailParts[1];
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql.query(
      `WITH ticket AS (
         INSERT INTO public.academy_support_tickets
           (ticket_reference, user_id, contact_name, contact_email, category, subject, description)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING ticket_reference, status, created_at
       ),
       queued AS (
         INSERT INTO public.academy_email_outbox
           (ticket_reference, recipient_redacted, template_key, subject, payload, status)
         SELECT ticket_reference, $8, 'support_ticket_received',
                'CRIMIVEX Academy support request received',
                jsonb_build_object('ticketReference', ticket_reference), 'pending'
         FROM ticket
         RETURNING outbox_id
       )
       SELECT ticket.*, queued.outbox_id FROM ticket CROSS JOIN queued`,
      [ticketReference, user?.id ?? null, name, email, SUBJECT_CATEGORIES[subject], subject, message, recipientRedacted]
    );
    return res.status(201).json({
      ticketReference: rows[0].ticket_reference,
      status: rows[0].status,
      createdAt: rows[0].created_at,
      emailQueueStatus: "pending",
      recipientRedacted,
    });
  } catch (error) {
    console.error("Academy support request failed:", error);
    return res.status(503).json({ error: "Your support request could not be saved. Please try again later." });
  }
}
