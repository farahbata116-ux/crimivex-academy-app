import { GoogleGenAI } from "@google/genai";

const MAX_INPUT = 12000;

export function readText(value: unknown, fallback = "", max = MAX_INPUT): string {
  return typeof value === "string" ? value.trim().slice(0, max) : fallback;
}

export async function generateText(prompt: string, json = false): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("AI service is not configured");
    (error as any).statusCode = 503;
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    ...(json ? { config: { responseMimeType: "application/json" } } : {}),
  });
  const output = response.text?.trim();
  if (!output) throw new Error("AI service returned an empty response");
  return output;
}

export function sendAiError(res: any, error: unknown) {
  const status = Number((error as any)?.statusCode) || 502;
  console.error("CRIMIVEX AI request failed:", error);
  return res.status(status).json({
    error: status === 503 ? "AI service is not configured" : "AI request failed. Please try again.",
  });
}
