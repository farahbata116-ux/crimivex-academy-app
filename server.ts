import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { registerApiBridge } from "./server/express-bridge";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));
registerApiBridge(app);

const PORT = 3000;

// Lazy initialization of Gemini client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
};

// Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", academy: "CRIMIVEX Academy", version: "2.5.0" });
});

// AI Case File Analysis Endpoint
app.post("/api/ai/analyze-case", async (req, res) => {
  try {
    const { caseTitle, evidenceList, suspectStatement, question } = req.body;
    const ai = getGenAI();
    if (!ai) return res.status(503).json({ error: "AI service is not configured." });
    const prompt = `You are an educational assistant for CRIMIVEX Academy.
Analyze this fictional training case. Do not claim to conduct a real investigation or make a legal determination.
Case Title: ${caseTitle || "Unspecified Case"}
Evidence: ${JSON.stringify(evidenceList || [])}
Statement: ${suspectStatement || "None provided"}
Learner question: ${question || "Provide an educational evidence review."}
Structure: 1. Evidence observations and limitations 2. Potential inconsistencies requiring corroboration 3. Lawful, ethical next learning steps 4. Relevant forensic and criminological concepts.
Distinguish facts supplied in the exercise from hypotheses. Do not infer guilt.`;
    const response = await ai.models.generateContent({ model: "gemini-3.6-flash", contents: prompt });
    res.json({ analysis: response.text });
  } catch (err) {
    console.error("AI Analysis error:", err);
    res.status(500).json({ error: "Failed to run AI case analysis." });
  }
});

// AI Dynamic Case Generator Endpoint
app.post("/api/ai/generate-case", async (req, res) => {
  try {
    const { difficulty, track } = req.body;
    const ai = getGenAI();
    if (!ai) return res.status(503).json({ error: "AI service is not configured." });
    const safeTrack = typeof track === "string" ? track.slice(0, 100) : "Digital Forensics";
    const safeDifficulty = typeof difficulty === "string" ? difficulty.slice(0, 40) : "Intermediate";
    const prompt = `Create a fictional educational investigation exercise for CRIMIVEX Academy.
Track: ${safeTrack}; difficulty: ${safeDifficulty}.
Return valid JSON only with: id, title, codename, track, difficulty, summary, location, timestamp, victim, suspects (array), evidence (array), forensicPuzzle (question, options, correctIndex, explanation).
Use fictional names and places. Do not include real personal data, operational investigative instructions, or claim the exercise is a real case.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });
    const caseData = JSON.parse(response.text || "{}");
    if (!caseData.title || !Array.isArray(caseData.evidence) || !caseData.forensicPuzzle) {
      return res.status(502).json({ error: "The generated exercise did not match the required format." });
    }
    res.json({ caseData });
  } catch (err) {
    console.error("AI Case Generation error:", err);
    res.status(500).json({ error: "Failed to generate training case." });
  }
});

// Fictional suspect roleplay. Generated language is not a deception detector.
app.post("/api/ai/interrogate-suspect", async (req, res) => {
  try {
    const { suspectName, suspectRole, caseContext, chatHistory, cadetQuestion } = req.body;
    if (typeof cadetQuestion !== "string" || !cadetQuestion.trim()) {
      return res.status(400).json({ error: "A learner question is required." });
    }
    const ai = getGenAI();
    if (!ai) return res.status(503).json({ error: "AI service is not configured." });
    const prompt = `Roleplay a fictional character named "${String(suspectName || "Training character").slice(0,100)}" with role "${String(suspectRole || "Witness").slice(0,100)}" in a fictional classroom case.
Case context: ${String(caseContext || "").slice(0,3000)}
Recent conversation: ${JSON.stringify(Array.isArray(chatHistory) ? chatHistory.slice(-12) : [])}
Learner question: ${cadetQuestion.slice(0,3000)}
Reply in character in 2-4 sentences. This is fictional roleplay only. Do not output deception scores, stress scores, micro-expression interpretations, or claims about whether a real person is truthful. Behaviour and generated text cannot reliably establish deception.`;
    const response = await ai.models.generateContent({ model: "gemini-3.6-flash", contents: prompt });
    res.json({
      reply: response.text || "The fictional character has no response.",
      evaluation: null,
      notice: "Fictional roleplay only. No deception or psychological assessment is performed.",
    });
  } catch (err) {
    console.error("AI Interrogation error:", err);
    res.status(500).json({ error: "Failed to process roleplay response." });
  }
});

// AI Academy Tutor Endpoint
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { question, topic } = req.body;
    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ error: "A learner question is required." });
    }
    const ai = getGenAI();
    if (!ai) return res.status(503).json({ error: "AI service is not configured." });
    const prompt = `You are an educational tutor for CRIMIVEX Academy.
Topic: ${String(topic || "Criminology and forensic science").slice(0,200)}
Question: ${question.slice(0,6000)}
Give a careful educational explanation, distinguish general principles from jurisdiction-specific law, avoid legal advice, and define key terms. State uncertainty where appropriate.`;
    const response = await ai.models.generateContent({ model: "gemini-3.6-flash", contents: prompt });
    res.json({ answer: response.text });
  } catch (err) {
    console.error("AI Tutor error:", err);
    res.status(500).json({ error: "Failed to get a response from the Academy tutor." });
  }
});

// Start Server & Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => res.sendFile(path.join(distPath, "index.html")));
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CRIMIVEX Academy] Server active on port ${PORT}`);
  });
}

startServer();
