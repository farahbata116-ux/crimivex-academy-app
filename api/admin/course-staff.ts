import { neon } from "@neondatabase/serverless";
import { session } from "../_lib/admin";

const STAFF_ROLES = new Set(["instructor", "examiner", "lab_technician"]);

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!["GET", "POST", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const admin = session(req.headers?.cookie);
  if (!admin) return res.status(401).json({ error: "Administrator sign-in required" });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Database unavailable" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    const actors = await sql.query(
      `SELECT p.user_id, p.role FROM public.academy_profiles p
       JOIN neon_auth."user" u ON u.id = p.user_id
       WHERE lower(u.email) = lower($1) AND p.account_status = 'active'
       LIMIT 1`,
      [admin.email]
    );
    const actor = actors[0];
    if (!actor || actor.role !== "administrator") {
      return res.status(403).json({ error: "An active Academy administrator profile is required" });
    }

    if (req.method === "GET") {
      const staff = await sql.query(
        `SELECT p.user_id, p.display_name, u.email, p.role
         FROM public.academy_profiles p
         JOIN neon_auth."user" u ON u.id = p.user_id
         WHERE p.account_status = 'active'
           AND p.role IN ('instructor','examiner','lab_technician')
         ORDER BY p.display_name`
      );
      const courses = await sql.query(
        "SELECT course_id, title FROM public.course_catalog ORDER BY title"
      );
      const assignments = await sql.query(
        `SELECT cs.user_id, p.display_name, u.email, cs.course_id, c.title AS course_title,
                cs.staff_role, cs.is_active, cs.assigned_at
         FROM public.academy_course_staff cs
         JOIN public.academy_profiles p ON p.user_id = cs.user_id
         JOIN neon_auth."user" u ON u.id = cs.user_id
         JOIN public.course_catalog c ON c.course_id = cs.course_id
         ORDER BY cs.assigned_at DESC`
      );
      return res.status(200).json({ staff, courses, assignments });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const userId = typeof body.userId === "string" ? body.userId.trim() : "";
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const staffRole = typeof body.staffRole === "string" ? body.staffRole.trim() : "";
    if (!userId || !courseId || !STAFF_ROLES.has(staffRole)) {
      return res.status(400).json({ error: "Select an eligible staff member, course and staff role" });
    }
    const staffRows = await sql.query(
      "SELECT user_id, role FROM public.academy_profiles WHERE user_id = $1 AND account_status = 'active' LIMIT 1",
      [userId]
    );
    if (!staffRows[0] || staffRows[0].role !== staffRole) {
      return res.status(400).json({ error: "The selected account does not have the required Academy staff role" });
    }

    if (req.method === "DELETE") {
      const rows = await sql.query(
        `UPDATE public.academy_course_staff SET is_active = false
         WHERE user_id = $1 AND course_id = $2 AND staff_role = $3
         RETURNING user_id`,
        [userId, courseId, staffRole]
      );
      if (!rows.length) return res.status(404).json({ error: "Course assignment not found" });
      await sql.query(
        `INSERT INTO public.academy_course_staff_audit
          (actor_user_id, staff_user_id, course_id, staff_role, action)
         VALUES ($1, $2, $3, $4, 'deactivated')`,
        [actor.user_id, userId, courseId, staffRole]
      );
      return res.status(200).json({ success: true });
    }

    await sql.query(
      `INSERT INTO public.academy_course_staff
        (user_id, course_id, staff_role, is_active, assigned_by)
       VALUES ($1, $2, $3, true, $4)
       ON CONFLICT (user_id, course_id, staff_role) DO UPDATE
         SET is_active = true, assigned_by = EXCLUDED.assigned_by, assigned_at = now()`,
      [userId, courseId, staffRole, actor.user_id]
    );
    await sql.query(
      `INSERT INTO public.academy_course_staff_audit
        (actor_user_id, staff_user_id, course_id, staff_role, action)
       VALUES ($1, $2, $3, $4, 'assigned')`,
      [actor.user_id, userId, courseId, staffRole]
    );
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Academy course staff assignment failed:", error);
    return res.status(503).json({ error: "Course staff service is temporarily unavailable" });
  }
}
