import { neon } from "@neondatabase/serverless";
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://ep-mute-resonance-bcl7c2jy.neonauth.c-16.us-east-1.aws.neon.tech/neondb/auth/.well-known/jwks.json"));
const sql = () => {
  if (!process.env.DATABASE_URL) throw new Error("Database is not configured");
  return neon(process.env.DATABASE_URL);
};
async function studentId(req: any) {
  const header = String(req.headers.authorization || "");
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWKS);
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch { return null; }
}
export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "POST"].includes(req.method)) { res.setHeader("Allow", "GET, POST"); return res.status(405).json({error:"Method not allowed"}); }
  const id = await studentId(req);
  if (!id) return res.status(401).json({error:"Sign in to access your assessment results."});
  try {
    const db = sql();
    await db`INSERT INTO public.academy_student_profiles (user_id, display_name) SELECT id, name FROM neon_auth."user" WHERE id = ${id}::uuid ON CONFLICT (user_id) DO UPDATE SET display_name = EXCLUDED.display_name, updated_at = now()`;
    if (req.method === "GET") {
      const rows = await db`SELECT id, course_id, assessment_id, score, max_score, passed, feedback, submitted_at FROM public.academy_assessment_results WHERE student_user_id = ${id}::uuid ORDER BY submitted_at DESC LIMIT 200`;
      return res.status(200).json({results:rows});
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const courseId = String(body.courseId || "").trim();
    const assessmentId = String(body.assessmentId || "").trim();
    const score = Number(body.score), maxScore = Number(body.maxScore);
    if (!courseId || !assessmentId || courseId.length>120 || assessmentId.length>120 || !Number.isFinite(score) || !Number.isFinite(maxScore) || maxScore<=0 || score<0 || score>maxScore) return res.status(400).json({error:"Invalid assessment result."});
    const passed = score / maxScore >= 0.8;
    const feedback = typeof body.feedback === "string" ? body.feedback.slice(0,2000) : null;
    const rows = await db`INSERT INTO public.academy_assessment_results (student_user_id, course_id, assessment_id, score, max_score, passed, feedback) VALUES (${id}::uuid, ${courseId}, ${assessmentId}, ${score}, ${maxScore}, ${passed}, ${feedback}) ON CONFLICT (student_user_id, course_id, assessment_id) DO UPDATE SET score=EXCLUDED.score, max_score=EXCLUDED.max_score, passed=EXCLUDED.passed, feedback=EXCLUDED.feedback, submitted_at=now() RETURNING id, course_id, assessment_id, score, max_score, passed, feedback, submitted_at`;
    return res.status(200).json({result:rows[0]});
  } catch (error) {
    console.error("Academy results API error", error);
    return res.status(500).json({error:"Unable to access results at this time."});
  }
}
