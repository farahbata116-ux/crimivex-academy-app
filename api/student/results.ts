import { ACADEMY_COURSES } from "../../src/data/academyData.js";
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
    await db`INSERT INTO public.academy_student_profiles (user_id, display_name) VALUES (${id}::uuid, ${"Learner"}) ON CONFLICT (user_id) DO UPDATE SET updated_at = now()`;
    if (req.method === "GET") {
      const rows = await db`SELECT id, course_id, assessment_id, score, max_score, passed, feedback, submitted_at FROM public.academy_assessment_results WHERE student_user_id = ${id}::uuid ORDER BY submitted_at DESC LIMIT 200`;
      return res.status(200).json({results:rows});
    }
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const courseId = String(body.courseId || "").trim();
    const assessmentId = String(body.assessmentId || "").trim();
    const questionId = String(body.questionId || "").trim();
    const selectedAnswer = Number(body.selectedAnswer);
    if (!courseId || !assessmentId || !questionId || courseId.length>120 || assessmentId.length>120 || questionId.length>120 || !Number.isInteger(selectedAnswer) || selectedAnswer<0 || selectedAnswer>20) return res.status(400).json({error:"Invalid assessment answer."});
    const course = ACADEMY_COURSES.find((item: any) => item.id === courseId);
    const lesson = course?.modules.flatMap((module: any) => module.lessons).find((item: any) => item.id === assessmentId);
    const question = lesson?.quiz?.find((item: any) => item.id === questionId);
    if (!question) return res.status(404).json({error:"Assessment question was not found."});
    if (selectedAnswer >= question.options.length) return res.status(400).json({error:"Selected answer is not valid for this question."});
    const score = selectedAnswer === question.correctAnswer ? 1 : 0;
    const maxScore = 1;
    const passed = score >= 0.8;
    const feedback = question.explanation;
    const rows = await db`INSERT INTO public.academy_assessment_results (student_user_id, course_id, assessment_id, score, max_score, passed, feedback) VALUES (${id}::uuid, ${courseId}, ${assessmentId}, ${score}, ${maxScore}, ${passed}, ${feedback}) ON CONFLICT (student_user_id, course_id, assessment_id) DO UPDATE SET score=EXCLUDED.score, max_score=EXCLUDED.max_score, passed=EXCLUDED.passed, feedback=EXCLUDED.feedback, submitted_at=now() RETURNING id, course_id, assessment_id, score, max_score, passed, feedback, submitted_at`;
    return res.status(200).json({result:rows[0]});
  } catch (error) {
    console.error("Academy results API error", error);
    return res.status(500).json({error:"Unable to access results at this time."});
  }
}
