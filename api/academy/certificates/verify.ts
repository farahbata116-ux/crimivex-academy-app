import { neon } from "@neondatabase/serverless";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, public, max-age=0");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Certificate registry is not configured" });

  const raw = typeof req.query?.certificateId === "string" ? req.query.certificateId.trim() : "";
  const certificateId = raw.toUpperCase();
  if (!/^[A-Z0-9-]{4,64}$/.test(certificateId)) return res.status(400).json({ error: "Enter a valid certificate reference" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql.query(
      `SELECT certificate_status, issued_at, revoked_at
       FROM public.certificate_registry
       WHERE upper(certificate_id) = $1
       LIMIT 1`,
      [certificateId]
    );
    if (!rows[0]) return res.status(404).json({ verified: false, status: "not_found" });
    const status = rows[0].certificate_status === "valid" && !rows[0].revoked_at ? "valid" : "revoked";
    return res.status(200).json({ verified: status === "valid", status, issuedAt: rows[0].issued_at });
  } catch (error) {
    console.error("Public certificate verification failed:", error);
    return res.status(503).json({ error: "Certificate verification is temporarily unavailable" });
  }
}
