import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

const ALLOWED_LABS = new Set([
  "fingerprints", "biology", "digital", "scene", "documents", "trace",
  "toxicology", "ballistics", "pathology", "reconstruction", "intelligence", "evidence"
]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Practical submission service is not configured" });
  }

  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to submit your practical examination" });

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const labId = typeof body.labId === "string" ? body.labId.trim() : "";
  const practicalNumber = Number(body.practicalNumber);
  const responseText = typeof body.response === "string" ? body.response.trim() : "";

  if (!ALLOWED_LABS.has(labId)) return res.status(400).json({ error: "Select a valid Academy laboratory" });
  if (!Number.isInteger(practicalNumber) || practicalNumber < 1 || practicalNumber > 3) {
    return res.status(400).json({ error: "Practical number must be between 1 and 3" });
  }
  if (responseText.length < 40 || responseText.length > 12000) {
    return res.status(400).json({ error: "Your response must contain between 40 and 12,000 characters" });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const profiles = await sql.query(
      `SELECT user_id FROM public.academy_profiles
       WHERE user_id = $1 AND account_status = 'active'
       LIMIT 1`,
      [user.id]
    );
    if (!profiles[0]) return res.status(403).json({ error: "Your Academy student profile is not active" });

    const rows = await sql.query(
      `INSERT INTO public.academy_lab_submissions
         (user_id, lab_id, practical_number, response_text)
       VALUES ($1, $2, $3, $4)
       RETURNING submission_id, lab_id, practical_number, review_status, submitted_at`,
      [user.id, labId, practicalNumber, responseText]
    );
    return res.status(201).json({ submission: rows[0] });
  } catch (error) {
    console.error("Academy practical submission failed:", error);
    return res.status(503).json({ error: "Submission could not be saved. Please try again later." });
  }
}
