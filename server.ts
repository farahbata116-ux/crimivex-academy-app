import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "256kb" }));

const PORT = 3000;

// Lazy initialization of Gemini client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// --- API Endpoints ---

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", academy: "Crimivex Academy of Forensic Sciences", version: "2.4.0" });
});

// AI Case File Analysis Endpoint
app.post("/api/ai/analyze-case", async (req, res) => {
  try {
    const { caseTitle, evidenceList, suspectStatement, question } = req.body || {};
    const validOptionalText = (value: unknown, max: number) =>
      value === undefined || value === null || (typeof value === "string" && value.length <= max);
    if (
      !validOptionalText(caseTitle, 200) ||
      !validOptionalText(suspectStatement, 2000) ||
      !validOptionalText(question, 2000) ||
      !Array.isArray(evidenceList) ||
      evidenceList.length > 20 ||
      evidenceList.some((item: unknown) => typeof item !== "string" || item.length > 2000)
    ) {
      return res.status(400).json({ error: "Invalid training input. Use text within the stated limits." });
    }
    const ai = getGenAI();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please configure your API key in Settings > Secrets.",
      });
    }

    const prompt = `You are an AI study assistant for CRIMIVEX Academy. Do not claim to be the founder, an instructor, a forensic examiner, or a legal professional.
Treat the supplied material as fictional training content only. If it appears to contain real case details or identifiable personal information, do not analyse it; remind the user to use synthetic examples.
Do not determine guilt, authenticity, admissibility, identity, or legal liability. Do not present generated content as an expert finding.
Case Title: ${caseTitle || "Unspecified fictional training case"}
Training Evidence Notes: ${JSON.stringify(evidenceList || [])}
Fictional Statement: ${suspectStatement || "None provided"}
Learning Question: ${question || "Identify useful questions for further study."}

Structure your response as:
1. **Information supplied**: Restate only what the training prompt says.
2. **Assumptions and unknowns**: Identify what cannot be concluded.
3. **Alternative explanations**: Offer plausible competing interpretations.
4. **Learning questions**: Suggest cautious, lawful next questions for a fictional exercise.
5. **Scientific limitations**: Explain why this AI output is not a forensic examination or expert opinion.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ analysis: response.text });
  } catch (err: any) {
    console.error("AI Analysis error:", err);
    res.status(500).json({ error: err.message || "Failed to run AI case analysis." });
  }
});

// AI Dynamic Case Generator Endpoint
app.post("/api/ai/generate-case", async (req, res) => {
  try {
    const { difficulty, track } = req.body || {};
    if (
      (difficulty !== undefined && (typeof difficulty !== "string" || difficulty.length > 40)) ||
      (track !== undefined && (typeof track !== "string" || track.length > 100))
    ) {
      return res.status(400).json({ error: "Invalid training case settings." });
    }
    const ai = getGenAI();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please configure your API key in Settings > Secrets.",
      });
    }

    const prompt = `Generate a fictional, synthetic interactive mystery training case for CRIMIVEX Academy learners. Do not use real people, real case identifiers, or real personal data. Mark the scenario as fictional in its summary.
Specialized Track: ${track || "Cyber Forensics & Homicide"}
Difficulty: ${difficulty || "Intermediate"}

Respond strictly in valid JSON format matching this schema:
{
  "id": "CASE-GEN-${Date.now()}",
  "title": "Case Name",
  "codename": "Operation Code",
  "track": "${track || "Cyber Forensics"}",
  "difficulty": "${difficulty || "Intermediate"}",
  "summary": "Brief 2-3 sentence overview of the incident",
  "location": "Primary scene location",
  "timestamp": "Date and time of occurrence",
  "victim": "Victim background or affected system",
  "suspects": [
    {
      "name": "Suspect Full Name",
      "role": "Motive / Relationship",
      "alibi": "Claimed alibi",
      "suspicionLevel": "Low / Medium / High",
      "keyQuote": "Notable quote during preliminary interrogation"
    }
  ],
  "evidence": [
    {
      "id": "EV-101",
      "name": "Evidence Item Name",
      "type": "Physical / Digital / Trace / Biological / Document",
      "description": "Technical forensic description",
      "significance": "Why this evidence matters"
    }
  ],
  "forensicPuzzle": {
    "question": "The primary core deduction question the cadet must answer to solve the case",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Detailed breakdown explaining why this is correct based on forensic science principles"
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const caseData = JSON.parse(response.text || "{}");
    res.json({ caseData });
  } catch (err: any) {
    console.error("AI Case Generation error:", err);
    res.status(500).json({ error: err.message || "Failed to generate dynamic case file." });
  }
});

// AI Interrogation Simulation Endpoint
app.post("/api/ai/interrogate-suspect", async (req, res) => {
  try {
    const { suspectName, suspectRole, caseContext, chatHistory, cadetQuestion } = req.body || {};
    const validText = (value: unknown, max: number) => typeof value === "string" && value.length <= max;
    if (
      !validText(suspectName, 100) ||
      !validText(suspectRole, 100) ||
      !validText(caseContext, 2000) ||
      !validText(cadetQuestion, 1000) ||
      !Array.isArray(chatHistory) ||
      chatHistory.length > 12 ||
      chatHistory.some((item: any) => !item || !["cadet", "suspect"].includes(item.role) || !validText(item.content, 1000))
    ) {
      return res.status(400).json({ error: "Invalid interview simulation input." });
    }
    const ai = getGenAI();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please configure your API key in Settings > Secrets.",
      });
    }

    const prompt = `You are role-playing a wholly fictional character in a CRIMIVEX Academy interview-skills exercise.
Character: ${suspectName} (${suspectRole})
Fictional scenario context: ${caseContext}
Previous role-play messages: ${JSON.stringify(chatHistory)}
Learner question: "${cadetQuestion}"

Respond in character in 2–4 sentences. Keep the scenario fictional. Do not generate, infer, score, or label deception, truthfulness, guilt, stress, credibility, eye contact, body language, or micro-expressions. Do not provide hidden evaluation metadata. The character's words are invented dialogue and are not evidence about any real person.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ reply: response.text || "The fictional character has no response for this turn." });
  } catch (err: any) {
    console.error("AI Interrogation error:", err);
    res.status(500).json({ error: err.message || "Failed to process interrogation response." });
  }
});

// AI Academy Tutor Endpoint
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { question, topic } = req.body || {};
    if (
      typeof question !== "string" || question.trim().length === 0 || question.length > 2000 ||
      (topic !== undefined && (typeof topic !== "string" || topic.length > 120))
    ) {
      return res.status(400).json({ error: "Enter a question of up to 2,000 characters and a topic of up to 120 characters." });
    }
    const ai = getGenAI();

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please configure your API key in Settings > Secrets.",
      });
    }

    const prompt = `You are the CRIMIVEX Academy AI study assistant, not Farah Abdi Hassan and not a human instructor.
Topic: ${topic || "General Forensics & Criminology"}
Learner question: "${question}"

Provide a clear educational explanation, define key terms, identify uncertainty, and distinguish general learning information from jurisdiction-specific legal advice or real forensic conclusions. Do not claim to issue official findings, professional opinions, or institutional decisions.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ answer: response.text });
  } catch (err: any) {
    console.error("AI Tutor error:", err);
    res.status(500).json({ error: err.message || "Failed to get response from AI Professor." });
  }
});

// Start Server & Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Crimivex Academy] Server active on port ${PORT}`);
  });
}

startServer();
