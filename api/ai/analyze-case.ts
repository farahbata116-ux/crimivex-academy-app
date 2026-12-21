import { failAiUnavailable, getAiClient, getAiModel, guardAiRequest, readText } from "../_lib/ai";

export default async function handler(req: any, res: any) {
  if (!(await guardAiRequest(req, res))) return;
  const body = req.body || {};
  const caseTitle = readText(body.caseTitle, 180, "Fictional training scenario");
  const suspectStatement = readText(body.suspectStatement, 1200, "No statement supplied");
  const question = readText(body.question, 1000, "Identify alternative explanations and evidence limitations.");
  const evidenceList = Array.isArray(body.evidenceList)
    ? body.evidenceList.slice(0, 8).map((item: unknown) => readText(typeof item === "string" ? item : JSON.stringify(item), 700))
    : [];

  if (!caseTitle || evidenceList.length === 0) {
    return res.status(400).json({ error: "Provide a fictional case title and at least one synthetic evidence item." });
  }

  const ai = getAiClient();
  if (!ai) return failAiUnavailable(res);

  const prompt = `You are the CRIMIVEX Academy AI learning assistant. You are not a human instructor, forensic examiner, investigator, lawyer, or expert witness.

Analyze ONLY this fictional educational scenario. All names, events and evidence are synthetic. Do not infer guilt, identify a real person, claim a laboratory result is validated, or present this as a forensic report or legal opinion. Explain uncertainty, alternative hypotheses, contamination risks, chain-of-custody limitations, and what a qualified professional would need to verify. Do not provide operational instructions for committing crimes or evading investigation.

Scenario title: ${caseTitle}
Synthetic evidence items: ${JSON.stringify(evidenceList)}
Fictional participant statement: ${suspectStatement}
Learner question: ${question}

Use these headings:
1. Educational observations
2. Alternative explanations and limitations
3. Evidence integrity questions
4. Safe next learning steps
5. Key concepts to review

Do not invent legal citations or claim that any conclusion is court-ready.`;

  try {
    const response = await ai.models.generateContent({
      model: getAiModel(),
      contents: prompt,
      config: { maxOutputTokens: 1500 },
    });
    const analysis = readText(response.text, 12000);
    if (!analysis) return res.status(502).json({ error: "The AI service returned an empty response. Please retry." });
    return res.status(200).json({ analysis });
  } catch {
    return res.status(502).json({ error: "The AI service could not complete this educational analysis. Please retry." });
  }
}
