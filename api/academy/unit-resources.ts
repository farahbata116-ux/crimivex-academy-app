import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";

const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{1,119}$/;
const safeUrl = (value: unknown) => {
  if (typeof value !== "string" || value.length > 2048) return null;
  try { const url = new URL(value); return url.protocol === "https:" ? url.toString() : null; }
  catch { return null; }
};

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", req.method === "GET" ? "public, s-maxage=60, stale-while-revalidate=120" : "no-store, private");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    return res.status(503).json({ error: "Unit learning resources are not configured" });
  }

  const courseId = String(req.method === "GET" ? req.query?.courseId || "" : req.body?.courseId || "").trim();
  const lessonId = String(req.method === "GET" ? req.query?.lessonId || "" : req.body?.lessonId || "").trim();
  if (!ID.test(courseId) || !ID.test(lessonId)) return res.status(400).json({ error: "Valid course and lesson IDs are required" });

  try {
    const sql = neon(process.env.DATABASE_URL);
    if (req.method === "GET") {
      const rows = await sql.query(
        `SELECT course_id, lesson_id, pdf_url, pdf_version, video_url, video_title,
                tutor_name, tutor_title, transcript, video_chapters, resource_status, updated_at
         FROM public.academy_unit_resources
         WHERE course_id = $1 AND lesson_id = $2 AND resource_status = 'published'
         LIMIT 1`,
        [courseId, lessonId]
      );
      return res.status(200).json({ resource: rows[0] || null });
    }

    const actor = await getAcademyAuthUser(req);
    if (!actor) return res.status(401).json({ error: "Sign in with an authorised Academy account" });
    const profiles = await sql.query(
      `SELECT role, account_status FROM public.academy_profiles WHERE user_id = $1 LIMIT 1`,
      [actor.id]
    );
    const profile = profiles[0];
    if (!profile || profile.account_status !== "active" || !["administrator", "instructor"].includes(profile.role)) {
      return res.status(403).json({ error: "Only active Academy instructors or administrators can manage unit resources" });
    }

    const existingRows = await sql.query(
      `SELECT resource_status FROM public.academy_unit_resources
       WHERE course_id = $1 AND lesson_id = $2 LIMIT 1`,
      [courseId, lessonId]
    );
    if (existingRows[0]?.resource_status === "published" && profile.role !== "administrator") {
      return res.status(403).json({ error: "Only an administrator can replace or withdraw already-published unit media" });
    }

    const body = req.body || {};
    const pdfUrl = body.pdfUrl ? safeUrl(body.pdfUrl) : null;
    const videoUrl = body.videoUrl ? safeUrl(body.videoUrl) : null;
    if (body.pdfUrl && !pdfUrl) return res.status(400).json({ error: "PDF URL must be a valid HTTPS address" });
    if (body.videoUrl && !videoUrl) return res.status(400).json({ error: "Video URL must be a valid HTTPS address" });
    const pdfVersion = typeof body.pdfVersion === "string" ? body.pdfVersion.trim().slice(0, 40) : "";
    const videoTitle = typeof body.videoTitle === "string" ? body.videoTitle.trim().slice(0, 180) : "";
    const tutorName = typeof body.tutorName === "string" ? body.tutorName.trim().slice(0, 120) : "";
    const tutorTitle = typeof body.tutorTitle === "string" ? body.tutorTitle.trim().slice(0, 160) : "";
    const transcript = typeof body.transcript === "string" ? body.transcript.trim().slice(0, 100000) : "";
    const chapters = Array.isArray(body.videoChapters) ? body.videoChapters.slice(0, 100) : [];
    if (chapters.some((item: any) => !item || typeof item.title !== "string" || item.title.length > 160 || !Number.isInteger(item.timestampSeconds) || item.timestampSeconds < 0 || (item.pdfPage !== undefined && (!Number.isInteger(item.pdfPage) || item.pdfPage < 1)))) {
      return res.status(400).json({ error: "Video chapters must have a title, non-negative timestamp and optional positive PDF page" });
    }
    const requestedStatus = body.resourceStatus === "published" ? "published" : "draft";
    if (requestedStatus === "published") {
      if (profile.role !== "administrator") return res.status(403).json({ error: "Only an administrator can publish unit media" });
      if (!pdfUrl || !videoUrl || !pdfVersion || !tutorName || body.tutorVerified !== true || body.scientificReviewConfirmed !== true || body.mediaRightsConfirmed !== true) {
        return res.status(400).json({ error: "Publishing requires the official PDF, tutor recording, PDF edition, verified tutor identity, scientific review and media-rights confirmation" });
      }
    }
    const rows = await sql.query(
      `INSERT INTO public.academy_unit_resources
        (course_id, lesson_id, pdf_url, pdf_version, video_url, video_title, tutor_name, tutor_title,
         transcript, video_chapters, resource_status, updated_by, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12,now())
       ON CONFLICT (course_id, lesson_id) DO UPDATE SET
         pdf_url = EXCLUDED.pdf_url, pdf_version = EXCLUDED.pdf_version,
         video_url = EXCLUDED.video_url, video_title = EXCLUDED.video_title,
         tutor_name = EXCLUDED.tutor_name, tutor_title = EXCLUDED.tutor_title,
         transcript = EXCLUDED.transcript, video_chapters = EXCLUDED.video_chapters,
         resource_status = EXCLUDED.resource_status, updated_by = EXCLUDED.updated_by, updated_at = now()
       RETURNING course_id, lesson_id, resource_status, updated_at`,
      [courseId, lessonId, pdfUrl, pdfVersion || null, videoUrl, videoTitle || null, tutorName || null, tutorTitle || null, transcript || null, JSON.stringify(chapters), requestedStatus, actor.id]
    );
    return res.status(200).json({ resource: rows[0] });
  } catch (error) {
    console.error("Academy unit resource operation failed:", error);
    return res.status(503).json({ error: "Unit learning resources are temporarily unavailable" });
  }
}
