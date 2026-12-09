import { generateText, readText, sendAiError } from "../_lib/ai.js";
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const b = req.body ?? {};
  const topic = readText(b.topic, "General criminology and forensic science", 200);
  const question = readText(b.question, "", 2500);
  if (!question) return res.status(400).json({ error: "Enter a question" });
  try {
    const answer = await generateText(`You are an educational tutor for CRIMIVEX Academy, an independent learning initiative. Explain accurately and distinguish general educational information from jurisdiction-specific legal advice. Define technical terms, give practical examples and note uncertainty where relevant.
Topic: ${topic}
Question: ${question}`);
    return res.status(200).json({ answer });
  } catch (error) { return sendAiError(res, error); }
}
