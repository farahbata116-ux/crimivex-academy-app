import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { ACADEMY_COURSES } from "../../src/data/academyData";

const ASSESSMENT_ID = "CRIM-101-FINAL-01";
const PASS_PERCENT = 80;
const COURSE_ID = "CRIM-101";

const QUESTION_BANK = [
  {
    id: "Q1",
    outcome: "Define criminology",
    question: "Which statement best describes criminology?",
    options: [
      "The study of fingerprints and trace evidence only",
      "The systematic study of crime, offending, victimisation and social responses",
      "The process of deciding guilt before a trial",
      "A synonym for criminal law"
    ],
    correctAnswer: 1,
    explanation: "Criminology is an interdisciplinary study of crime, victimisation and society's responses; it is broader than criminal law or forensic techniques."
  },
  {
    id: "Q2",
    outcome: "Distinguish related disciplines",
    question: "Which field applies scientific methods to examine physical, biological, chemical and digital traces?",
    options: [
      "Criminalistics and forensic science",
      "Sentencing policy",
      "Victim support administration",
      "Criminal legislation"
    ],
    correctAnswer: 0,
    explanation: "Criminalistics and forensic science use scientific methods to recognise, recover, examine and interpret traces, while acknowledging method limitations."
  },
  {
    id: "Q3",
    outcome: "Apply fair-process principles",
    question: "A person has been formally charged. What does that fact establish?",
    options: [
      "The person has been convicted",
      "The allegation has been proved beyond reasonable doubt",
      "A formal accusation has been made; guilt has not thereby been established",
      "The investigation must stop"
    ],
    correctAnswer: 2,
    explanation: "A charge is a formal accusation, not proof or a judicial finding. The presumption of innocence and fair-trial rights remain."
  },
  {
    id: "Q4",
    outcome: "Explain the principle of legality",
    question: "What does the principle of legality require in criminal justice?",
    options: [
      "Investigators may create offences when conduct appears suspicious",
      "Offences and penalties must have a basis in law",
      "A witness statement automatically establishes guilt",
      "Social disapproval is sufficient for criminal liability"
    ],
    correctAnswer: 1,
    explanation: "Criminal offences and penalties must be grounded in law. Investigators must identify the applicable legal provision rather than rely on moral judgement."
  },
  {
    id: "Q5",
    outcome: "Evaluate evidence objectively",
    question: "Why should an investigator preserve and record information that may weaken the initial theory?",
    options: [
      "It is unnecessary once a suspect is identified",
      "It makes the investigation less objective",
      "It supports fair, balanced testing of competing explanations",
      "It automatically invalidates all other evidence"
    ],
    correctAnswer: 2,
    explanation: "A sound investigation considers inculpatory and exculpatory material and tests alternative explanations instead of confirming only the first theory."
  }
] as const;

async function getStudentContext(req: any, res: any) {
  if (!process.env.DATABASE_URL || !process.env.NEON_AUTH_JWKS_URL) {
    res.status(503).json({ error: "Assessment service is not configured" });
    return null;
  }
  const user = await getAcademyAuthUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to access the course assessment" });
    return null;
  }
  const sql = neon(process.env.DATABASE_URL);
  const profiles = await sql.query(
    "SELECT user_id FROM public.academy_profiles WHERE user_id = $1 AND role = 'student' AND account_status = 'active' LIMIT 1",
    [user.id]
  );
  if (!profiles[0]) {
    res.status(403).json({ error: "An active student profile is required" });
    return null;
  }
  return { user, sql };
}

async function getEligibleEnrollment(sql: any, userId: string) {
  const course = ACADEMY_COURSES.find(item => item.id === COURSE_ID);
  const expectedLessons = course?.modules.reduce((count, module) => count + module.lessons.length, 0) ?? 0;
  if (!expectedLessons) return null;

  const rows = await sql.query(
    `SELECT e.enrollment_id,
            (SELECT COUNT(*)::int FROM public.lesson_progress p
             WHERE p.enrollment_id = e.enrollment_id AND p.completed = true) AS completed_lessons
     FROM public.student_enrollments e
     JOIN public.course_catalog c ON c.course_id = e.course_id
     WHERE e.user_id = $1 AND e.course_id = $2
       AND e.enrollment_status = 'active' AND c.course_status = 'published'
     LIMIT 1`,
    [userId, COURSE_ID]
  );
  if (!rows[0] || Number(rows[0].completed_lessons) < expectedLessons) return null;
  return { enrollmentId: rows[0].enrollment_id, expectedLessons };
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const context = await getStudentContext(req, res);
  if (!context) return;
  const { user, sql } = context;

  try {
    const enrollment = await getEligibleEnrollment(sql, user.id);
    if (!enrollment) {
      return res.status(403).json({
        error: "The final assessment unlocks after an active CRIM-101 enrolment and completion of every published lesson.",
      });
    }

    if (req.method === "GET") {
      const attempts = await sql.query(
        "SELECT score, max_score, passed, submitted_at FROM public.assessment_attempts WHERE enrollment_id = $1 AND assessment_id = $2 ORDER BY submitted_at DESC LIMIT 10",
        [enrollment.enrollmentId, ASSESSMENT_ID]
      );
      return res.status(200).json({
        assessment: {
          id: ASSESSMENT_ID,
          courseId: COURSE_ID,
          title: "CRIM-101 Final Knowledge Assessment",
          passPercent: PASS_PERCENT,
          questionCount: QUESTION_BANK.length,
          questions: QUESTION_BANK.map(({ id, outcome, question, options }) => ({ id, outcome, question, options })),
        },
        attempts,
      });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (body.assessmentId !== ASSESSMENT_ID || !body.answers || typeof body.answers !== "object" || Array.isArray(body.answers)) {
      return res.status(400).json({ error: "Submit the published assessment reference and an answer for every question." });
    }

    const answerKeys = Object.keys(body.answers);
    const expectedIds = QUESTION_BANK.map(question => question.id);
    if (answerKeys.length !== expectedIds.length || expectedIds.some(id => !Object.prototype.hasOwnProperty.call(body.answers, id))) {
      return res.status(400).json({ error: "Answer all questions before submitting the assessment." });
    }
    for (const question of QUESTION_BANK) {
      const selected = body.answers[question.id];
      if (!Number.isInteger(selected) || selected < 0 || selected >= question.options.length) {
        return res.status(400).json({ error: "One or more answer selections are invalid." });
      }
    }

    const correctCount = QUESTION_BANK.filter(question => body.answers[question.id] === question.correctAnswer).length;
    const score = Math.round((correctCount / QUESTION_BANK.length) * 10000) / 100;
    const passed = score >= PASS_PERCENT;
    const savedAnswers = QUESTION_BANK.map(question => ({
      questionId: question.id,
      selectedOption: body.answers[question.id],
    }));

    const saved = await sql.query(
      "INSERT INTO public.assessment_attempts (enrollment_id, assessment_id, score, max_score, passed, answers) VALUES ($1, $2, $3, 100, $4, $5::jsonb) RETURNING attempt_id, score, max_score, passed, submitted_at",
      [enrollment.enrollmentId, ASSESSMENT_ID, score, passed, JSON.stringify(savedAnswers)]
    );

    return res.status(201).json({
      attempt: saved[0],
      passPercent: PASS_PERCENT,
      correctCount,
      questionCount: QUESTION_BANK.length,
      feedback: QUESTION_BANK.map(question => ({
        questionId: question.id,
        correct: body.answers[question.id] === question.correctAnswer,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
      })),
      certificateIssued: false,
      message: passed
        ? "Assessment passed. Your result has been recorded. Certificate issuance remains subject to separate Founder approval and verified completion checks."
        : "Assessment not passed. Review the feedback and attempt the assessment again.",
    });
  } catch (error) {
    console.error("CRIMIVEX assessment request failed:", error);
    return res.status(503).json({ error: "Assessment could not be processed. Please try again later." });
  }
}
