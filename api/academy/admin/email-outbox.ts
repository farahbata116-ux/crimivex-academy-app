import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";

const RETRY_MINUTES = [1, 5, 15, 60, 180];

async function requireAdministrator(req: any, res: any) {
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    res.status(503).json({ error: "Academy email queue is not configured" });
    return null;
  }
  const actor = await getAcademyAuthUser(req);
  if (!actor) {
    res.status(401).json({ error: "Sign in with an administrator account" });
    return null;
  }
  const sql = neon(process.env.DATABASE_URL);
  const profiles = await sql.query(
    "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'administrator' AND account_status = 'active' LIMIT 1",
    [actor.id]
  );
  if (!profiles[0]) {
    res.status(403).json({ error: "Only an active Academy administrator can access the email queue" });
    return null;
  }
  return sql;
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const sql = await requireAdministrator(req, res);
  if (!sql) return;

  try {
    if (req.method === "GET") {
      const messages = await sql.query(
        "SELECT outbox_id, ticket_reference, recipient_redacted, template_key, subject, status, attempt_count, next_attempt_at, last_error_redacted, created_at, sent_at FROM public.academy_email_outbox ORDER BY created_at DESC LIMIT 100"
      );
      return res.status(200).json({ messages });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CRIMIVEX_EMAIL_FROM;
    if (!apiKey || !from) {
      return res.status(503).json({
        error: "Email delivery is not configured. Pending notifications remain safely queued; no retry attempt was consumed.",
        queued: true,
      });
    }

    await sql.query(
      "UPDATE public.academy_email_outbox SET status = 'failed', last_error_redacted = 'STALE_PROCESSING', next_attempt_at = now(), updated_at = now() WHERE status = 'processing' AND updated_at < now() - interval '10 minutes' AND attempt_count < 5"
    );
    const pending = await sql.query(
      "SELECT outbox_id, ticket_reference, subject, attempt_count FROM public.academy_email_outbox WHERE status IN ('pending', 'failed') AND next_attempt_at <= now() AND attempt_count < 5 ORDER BY created_at ASC LIMIT 10"
    );
    let sent = 0;
    let failed = 0;
    let skipped = 0;

    for (const item of pending) {
      const claimed = await sql.query(
        "UPDATE public.academy_email_outbox SET status = 'processing', attempt_count = attempt_count + 1, updated_at = now() WHERE outbox_id = $1 AND status IN ('pending', 'failed') AND attempt_count < 5 RETURNING attempt_count",
        [item.outbox_id]
      );
      if (!claimed[0]) { skipped += 1; continue; }

      try {
        const recipients = await sql.query(
          "SELECT contact_email, contact_name FROM public.academy_support_tickets WHERE ticket_reference = $1 LIMIT 1",
          [item.ticket_reference]
        );
        if (!recipients[0]) {
          await sql.query(
            "UPDATE public.academy_email_outbox SET status = 'failed', last_error_redacted = 'TICKET_NOT_FOUND', next_attempt_at = now() + interval '5 minutes', updated_at = now() WHERE outbox_id = $1",
            [item.outbox_id]
          );
          failed += 1;
          continue;
        }

        const reference = String(item.ticket_reference);
        const name = String(recipients[0].contact_name || "Learner").slice(0, 120);
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            from,
            to: [recipients[0].contact_email],
            subject: item.subject,
            text: "Hello " + name + ",\n\nYour CRIMIVEX Academy support request has been received. Your reference is " + reference + ". Please keep this reference for follow-up.\n\nCRIMIVEX Academy Support",
          }),
        });

        if (response.ok) {
          await sql.query(
            "UPDATE public.academy_email_outbox SET status = 'sent', sent_at = now(), last_error_redacted = NULL, updated_at = now() WHERE outbox_id = $1",
            [item.outbox_id]
          );
          sent += 1;
        } else {
          const attempt = Number(claimed[0].attempt_count) || 1;
          const delay = RETRY_MINUTES[Math.min(attempt - 1, RETRY_MINUTES.length - 1)];
          await sql.query(
            "UPDATE public.academy_email_outbox SET status = 'failed', last_error_redacted = $2, next_attempt_at = now() + make_interval(mins => $3), updated_at = now() WHERE outbox_id = $1",
            [item.outbox_id, "PROVIDER_HTTP_" + response.status, delay]
          );
          failed += 1;
        }
      } catch {
        const attempt = Number(claimed[0].attempt_count) || 1;
        const delay = RETRY_MINUTES[Math.min(attempt - 1, RETRY_MINUTES.length - 1)];
        await sql.query(
          "UPDATE public.academy_email_outbox SET status = 'failed', last_error_redacted = 'NETWORK_ERROR', next_attempt_at = now() + make_interval(mins => $2), updated_at = now() WHERE outbox_id = $1",
          [item.outbox_id, delay]
        );
        failed += 1;
      }
    }

    return res.status(200).json({ processed: pending.length, sent, failed, skipped });
  } catch (error) {
    console.error("Academy email retry queue failed:", error);
    return res.status(503).json({ error: "The email retry queue is temporarily unavailable" });
  }
}
