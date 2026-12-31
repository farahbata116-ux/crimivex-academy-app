import { neon } from "@neondatabase/serverless";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: "Lab catalogue service is not configured" });
  }
  try {
    const sql = neon(process.env.DATABASE_URL);
    const labs = await sql.query(
      `SELECT lab_id, title, domain, difficulty, description, learning_outcomes, lab_status
       FROM public.virtual_lab_catalog
       WHERE lab_status = 'published'
       ORDER BY sort_order, lab_id`
    );
    return res.status(200).json({ labs });
  } catch (error) {
    console.error("Virtual lab catalogue lookup failed:", error);
    return res.status(503).json({ error: "Lab catalogue is temporarily unavailable" });
  }
}
