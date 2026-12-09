import { neon } from "@neondatabase/serverless";
import { session } from "../_lib/admin.js";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return res.status(405).json({ error: "Method not allowed" }); }
  const admin = session(req.headers.cookie || "");
  if (!admin) return res.status(401).json({ error: "Administrator sign-in required" });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Database unavailable" });
  try {
    const db = neon(process.env.DATABASE_URL);
    const results = await db`SELECT student_user_id, course_id, assessment_id, score, max_score, passed, feedback, submitted_at FROM public.academy_assessment_results ORDER BY submitted_at DESC LIMIT 500`;
    return res.status(200).json({ results });
  } catch (error) {
    console.error("Admin results API error", error);
    return res.status(500).json({ error: "Unable to load Academy results." });
  }
}
