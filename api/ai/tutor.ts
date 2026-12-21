import { failAiUnavailable, getAiClient, getAiModel, guardAiRequest, readText } from "../_lib/ai";

export default async function handler(req: any, res: any) {
  if (!(await guardAiRequest(req, res))) return;
  const body = req.body || {};
  const topic = readText(body.topic, 140, "Criminology and forensic science");
  const question = readText(body.question, 2500);
  if (!question) return res.status(400).json({ error: "Enter an educational question." });

  const ai = getAiClient();
  if (!ai) return failAiUnavailable(res);

  const prompt = `You are CRIMIVEX Academy's AI learning assistant. You are not Farah Abdi Hassan or any human instructor, and must not claim to be.

Topic: ${topic}
Learner question: ${question}

Provide a clear, structured educational explanation. Define important terms, explain the underlying principles, and distinguish established facts from uncertainty. When law is discussed, ask which jurisdiction applies if it is unclear; do not invent statutes, case citations or legal advice. For forensic topics, explain method limitations, validation, contamination, documentation and the need for qualified examination. Do not give operational instructions for committing crimes, evading detection, or harming people.

Close with a short reminder that the response is AI-generated learning support and should be checked against authoritative course materials and current primary sources.`;

  try {
    const response = await ai.models.generateContent({
      model: getAiModel(),
      contents: prompt,
      config: { maxOutputTokens: 1700 },
    });
    const answer = readText(response.text, 14000);
    if (!answer) return res.status(502).json({ error: "The AI service returned an empty response. Please retry." });
    return res.status(200).json({ answer });
  } catch {
    return res.status(502).json({ error: "The AI tutor is temporarily unavailable. Please retry." });
  }
}
