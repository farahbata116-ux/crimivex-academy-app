import { generateText, readText, sendAiError } from "../_lib/ai.js";
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const b = req.body ?? {};
  const caseTitle = readText(b.caseTitle, "Unspecified case", 200);
  const evidence = Array.isArray(b.evidenceList) ? b.evidenceList.slice(0, 30).map((x: unknown) => readText(x, "", 1500)) : [];
  const statement = readText(b.suspectStatement, "None provided", 3000);
  const question = readText(b.question, "Provide an educational forensic assessment", 2000);
  try {
    const analysis = await generateText(`You are an educational forensic science tutor for CRIMIVEX Academy. Analyze the supplied training scenario without asserting guilt or treating unverified statements as facts. Distinguish observations, inferences and unknowns. Explain chain of custody, integrity limitations, alternative hypotheses and lawful next steps. This is educational guidance, not a real case determination or legal advice.
Case: ${caseTitle}
Evidence: ${JSON.stringify(evidence)}
Statement: ${statement}
Question: ${question}
Use clear headings and concise professional language.`);
    return res.status(200).json({ analysis });
  } catch (error) { return sendAiError(res, error); }
}
