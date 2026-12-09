import { generateText, readText, sendAiError } from "../_lib/ai.js";
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const b = req.body ?? {};
  const difficulty = readText(b.difficulty, "Intermediate", 40);
  const track = readText(b.track, "Cyber Forensics", 100);
  const prompt = `Create one fictional, educational forensic investigation training case for CRIMIVEX Academy. Do not use real private individuals or real unsolved cases. Return only valid JSON with keys: id,title,codename,track,difficulty,summary,location,timestamp,victim,suspects,evidence,forensicPuzzle. suspects must be an array of objects with name,role,alibi,suspicionLevel,keyQuote. evidence must be an array of objects with id,name,type,description,significance. forensicPuzzle must contain question, options (four strings), correctIndex (0-3), explanation. Avoid graphic details and do not present behavioral cues as reliable lie detection.
Track: ${track}
Difficulty: ${difficulty}`;
  try {
    const raw = await generateText(prompt, true);
    const caseData = JSON.parse(raw);
    if (!caseData || typeof caseData.title !== "string" || !Array.isArray(caseData.evidence) || !caseData.forensicPuzzle) throw new Error("Invalid case response");
    return res.status(200).json({ caseData });
  } catch (error) { return sendAiError(res, error); }
}
