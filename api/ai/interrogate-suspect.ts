import { generateText, readText, sendAiError } from "../_lib/ai.js";
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const b = req.body ?? {};
  const suspectName = readText(b.suspectName, "Fictional suspect", 120);
  const suspectRole = readText(b.suspectRole, "Person of interest", 200);
  const caseContext = readText(b.caseContext, "Fictional training scenario", 2500);
  const history = Array.isArray(b.chatHistory) ? b.chatHistory.slice(-12).map((m: any) => ({ role: readText(m?.role, "cadet", 20), content: readText(m?.content, "", 800) })) : [];
  const question = readText(b.cadetQuestion, "", 1500);
  if (!question) return res.status(400).json({ error: "Enter an interview question" });
  try {
    const raw = await generateText(`Roleplay as a fictional suspect in an educational interview simulation. Stay consistent with the case facts but do not coach coercive or unlawful interrogation. Do not claim that facial expressions, eye contact, stress or other behavior reliably proves deception. Answer in 2-4 sentences.
Name: ${suspectName}
Role: ${suspectRole}
Case context: ${caseContext}
Prior dialogue: ${JSON.stringify(history)}
Question: ${question}
End with [EVALUATION: {"deceptionScore": 0, "stressLevel": "Simulation only", "microExpression": "Not a validated indicator"}]. The score is a fictional game mechanic, not a scientific assessment of truthfulness.`);
    const match = raw.match(/\[EVALUATION:\s*({.*?})\]/s);
    let evaluation = { deceptionScore: 0, stressLevel: "Simulation only", microExpression: "Not a validated indicator" };
    let reply = raw;
    if (match?.[1]) {
      try { evaluation = JSON.parse(match[1]); reply = raw.replace(match[0], "").trim(); } catch { reply = raw.replace(/\[EVALUATION:.*$/s, "").trim(); }
    }
    return res.status(200).json({ reply, evaluation });
  } catch (error) { return sendAiError(res, error); }
}
