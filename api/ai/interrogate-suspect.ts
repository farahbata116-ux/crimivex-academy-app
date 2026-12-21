import { failAiUnavailable, getAiClient, getAiModel, guardAiRequest, isPlainRecord, readText } from "../_lib/ai";

export default async function handler(req: any, res: any) {
  if (!(await guardAiRequest(req, res))) return;
  const body = req.body || {};
  const suspectName = readText(body.suspectName, 100, "Fictional participant");
  const suspectRole = readText(body.suspectRole, 160, "Fictional case participant");
  const caseContext = readText(body.caseContext, 1400);
  const cadetQuestion = readText(body.cadetQuestion, 800);
  const chatHistory = Array.isArray(body.chatHistory)
    ? body.chatHistory.slice(-8).map((item: unknown) => {
        if (!isPlainRecord(item)) return null;
        return {
          role: item.role === "cadet" ? "learner" : "fictional participant",
          content: readText(item.content, 500),
        };
      }).filter(Boolean)
    : [];

  if (!caseContext || !cadetQuestion) {
    return res.status(400).json({ error: "Provide a fictional scenario and a question." });
  }

  const ai = getAiClient();
  if (!ai) return failAiUnavailable(res);

  const prompt = `You are role-playing a wholly fictional training character for a CRIMIVEX Academy classroom exercise.
Fictional character: ${suspectName}
Fictional role: ${suspectRole}
Scenario: ${caseContext}
Recent dialogue: ${JSON.stringify(chatHistory)}
Learner question: ${cadetQuestion}

Respond in character in 2–4 sentences, staying within the fictional scenario. Do not describe real people or real investigations. Do not provide instructions for violence, crime, concealment, or evasion. Do not infer guilt or truthfulness from facial expressions, stress, voice, eye contact, or other behavioural cues. Do not generate deception scores, psychological diagnoses, or lie-detection claims.

This is role-play only, not an interview record or evidence. Return only the character's dialogue.`;

  try {
    const response = await ai.models.generateContent({
      model: getAiModel(),
      contents: prompt,
      config: { maxOutputTokens: 450 },
    });
    const reply = readText(response.text, 1800);
    if (!reply) return res.status(502).json({ error: "The role-play service returned an empty response. Please retry." });
    return res.status(200).json({
      reply,
      simulationNote: "Fictional role-play only. No lie detection, truthfulness assessment or psychological evaluation is provided.",
    });
  } catch {
    return res.status(502).json({ error: "The role-play service is temporarily unavailable. Please retry." });
  }
}
