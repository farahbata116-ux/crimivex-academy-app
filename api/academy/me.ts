import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Student account service is not configured" });
  }

  const user = await getAcademyAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in to access your Academy account" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const displayName = user.name?.trim() || user.email.split("@")[0];
    const rows = await sql.query(
      `INSERT INTO public.academy_profiles (user_id, display_name)
       VALUES ($1, $2)
       ON CONFLICT (user_id) DO UPDATE
         SET display_name = EXCLUDED.display_name, updated_at = now()
       RETURNING user_id, display_name, role, badge_number, account_status, created_at`,
      [user.id, displayName]
    );
    const profile = rows[0];
    if (!profile || profile.account_status !== "active") {
      return res.status(403).json({ error: "This Academy account is not active" });
    }
    res.setHeader("Cache-Control", "no-store, private");
    return res.status(200).json({ profile: { ...profile, email: user.email } });
  } catch (error) {
    console.error("Academy profile lookup failed:", error);
    return res.status(503).json({ error: "Student account service is temporarily unavailable" });
  }
}
