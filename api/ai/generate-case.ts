import { randomUUID } from "node:crypto";
import { failAiUnavailable, getAiClient, getAiModel, guardAiRequest, readText } from "../_lib/ai";

const allowedTracks = new Set([
  "All Tracks",
  "Criminology & Criminal Justice",
  "Crime Scene Investigation (CSI)",
  "Cyber Forensics & OSINT",
  "Criminal Psychology & Profiling",
  "Forensic Chemistry & DNA",
]);
const allowedDifficulties = new Set(["Beginner", "Intermediate", "Advanced", "Master Investigator"]);
const evidenceTypes = new Set(["Fingerprint", "Ballistics", "DNA Electrophoresis", "Hex Dump", "Digital Dump", "Bloodstain", "Chemical Trace", "Document"]);
const avatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%231f2937'/%3E%3Ccircle cx='32' cy='23' r='12' fill='%239ca3af'/%3E%3Cpath d='M10 60c2-14 10-21 22-21s20 7 22 21' fill='%239ca3af'/%3E%3C/svg%3E";

export default async function handler(req: any, res: any) {
  if (!(await guardAiRequest(req, res))) return;
  const body = req.body || {};
  const trackInput = readText(body.track, 100, "All Tracks");
  const difficultyInput = readText(body.difficulty, 40, "Intermediate");
  const track = allowedTracks.has(trackInput) ? trackInput : "All Tracks";
  const difficulty = allowedDifficulties.has(difficultyInput) ? difficultyInput : "Intermediate";

  const ai = getAiClient();
  if (!ai) return failAiUnavailable(res);

  const prompt = `Create ONE wholly fictional, non-operational CRIMIVEX Academy learning case.
Track: ${track}
Difficulty: ${difficulty}

The scenario must be safe and educational. Prefer non-violent matters such as a fictional document discrepancy, simulated account misuse, property inventory discrepancy, or synthetic digital evidence handling exercise. Do not depict real attacks, mass-casualty events, real persons, real locations, weapon specifications, attack sequences, entry points, or evasion instructions. Do not teach how to commit or conceal a crime.

Return valid JSON only with this shape:
{
 "title":"short title",
 "codename":"fictional codename",
 "summary":"2-3 sentence fictional scenario",
 "location":"fictional setting only",
 "timestamp":"Fictional training timeline — Day 1",
 "victim":"fictional affected party or system; no real person",
 "suspects":[{"name":"fictional name","role":"fictional relationship to scenario","age":30,"occupation":"fictional role","alibi":"fictional account","suspicionLevel":"Low","notes":"fictional training profile","keyQuote":"short fictional quote"}],
 "evidence":[{"name":"synthetic evidence item","type":"Document","description":"synthetic description","foundLocation":"fictional training setting","collectedBy":"training simulation"}],
 "forensicPuzzle":{"question":"educational reasoning question","options":["A","B","C","D"],"correctIndex":0,"explanation":"explain the educational principle and limitations"}
}
Return 1-3 fictional suspects and 1-4 synthetic evidence items. Never claim a match, identification, probability, laboratory validation, or court-ready conclusion.`;

  try {
    const response = await ai.models.generateContent({
      model: getAiModel(),
      contents: prompt,
      config: { responseMimeType: "application/json", maxOutputTokens: 1800 },
    });
    const raw = readText(response.text, 16000).replace(/^\`\`\`(?:json)?\s*/i, "").replace(/\s*\`\`\`$/, "");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !readText(parsed.title, 140) || !readText(parsed.summary, 900)) {
      return res.status(502).json({ error: "The AI service returned an incomplete training case. Please retry." });
    }

    const suspects = (Array.isArray(parsed.suspects) ? parsed.suspects : []).slice(0, 3).map((s: any) => ({
      id: `SUS-${randomUUID().slice(0, 8)}`,
      name: readText(s?.name, 100, "Fictional participant"),
      role: readText(s?.role, 180, "Fictional case participant"),
      age: Number.isFinite(Number(s?.age)) ? Math.min(90, Math.max(18, Number(s.age))) : 30,
      occupation: readText(s?.occupation, 120, "Fictional training role"),
      alibi: readText(s?.alibi, 500, "No fictional account supplied"),
      suspicionLevel: ["Low", "Medium", "High", "Prime Suspect"].includes(s?.suspicionLevel) ? s.suspicionLevel : "Medium",
      avatar,
      notes: readText(s?.notes, 500, "Synthetic training profile; not a real person."),
      keyQuote: readText(s?.keyQuote, 300, ""),
    }));
    const evidence = (Array.isArray(parsed.evidence) ? parsed.evidence : []).slice(0, 4).map((e: any, index: number) => ({
      id: `EV-${index + 1}-${randomUUID().slice(0, 6)}`,
      name: readText(e?.name, 120, `Synthetic item ${index + 1}`),
      type: evidenceTypes.has(e?.type) ? e.type : "Document",
      description: readText(e?.description, 700, "Synthetic educational material."),
      foundLocation: readText(e?.foundLocation, 140, "Fictional training setting"),
      collectedBy: "Training simulation",
      chainOfCustodyVerified: false,
    }));
    const puzzle = parsed.forensicPuzzle && typeof parsed.forensicPuzzle === "object" ? parsed.forensicPuzzle : {};
    const options = Array.isArray(puzzle.options) ? puzzle.options.slice(0, 4).map((v: unknown) => readText(v, 180)) : [];
    if (suspects.length === 0 || evidence.length === 0 || options.length !== 4) {
      return res.status(502).json({ error: "The AI service returned an incomplete training case. Please retry." });
    }
    const correctIndex = Number.isInteger(puzzle.correctIndex) && puzzle.correctIndex >= 0 && puzzle.correctIndex < 4 ? puzzle.correctIndex : 0;
    const caseData = {
      id: `CASE-GEN-${randomUUID()}`,
      title: readText(parsed.title, 140),
      codename: readText(parsed.codename, 80, "TRAINING EXERCISE"),
      track,
      difficulty,
      status: "Open Cold Case",
      summary: readText(parsed.summary, 900),
      location: readText(parsed.location, 120, "Fictional training setting"),
      timestamp: readText(parsed.timestamp, 100, "Fictional training timeline"),
      victim: readText(parsed.victim, 180, "Fictional affected party; no real person"),
      coverImage: "",
      suspects,
      evidence,
      forensicPuzzle: {
        question: readText(puzzle.question, 500, "Which conclusion is best supported by the synthetic materials?"),
        options,
        correctIndex,
        explanation: readText(puzzle.explanation, 1200, "Review the limitations of the synthetic training materials."),
      },
    };
    return res.status(200).json({ caseData });
  } catch {
    return res.status(502).json({ error: "The AI service could not generate a valid fictional training case. Please retry." });
  }
}
