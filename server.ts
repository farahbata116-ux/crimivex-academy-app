import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { verify as verifyAdmin, sign as signAdmin, session as readAdminSession } from "./api/_lib/admin";
import analyzeCaseHandler from "./api/ai/analyze-case";
import generateCaseHandler from "./api/ai/generate-case";
import interrogateSuspectHandler from "./api/ai/interrogate-suspect";
import tutorHandler from "./api/ai/tutor";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = 3000;

import { tinyfishRouter } from "./tinyfish";

app.use("/api/tinyfish", tinyfishRouter);

// Administrator session routes used by the AI Studio Express server and local preview.
app.get("/api/admin/session", (req, res) => {
  res.setHeader("Cache-Control", "no-store, private");
  return res.status(200).json({ authenticated: Boolean(readAdminSession(req.headers.cookie || "")) });
});

app.post("/api/admin/login", async (req, res) => {
  const { email = "", password = "" } = req.body || {};
  try {
    if (typeof email !== "string" || typeof password !== "string" || !await verifyAdmin(email, password)) {
      return res.status(401).json({ error: "Invalid administrator credentials" });
    }
    const token = signAdmin(email.toLowerCase().trim());
    res.setHeader("Set-Cookie", "crimivex_admin=" + token + "; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800");
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error("Administrator sign-in error:", error);
    return res.status(500).json({ error: "Sign-in unavailable. Check administrator server configuration." });
  }
});

app.post("/api/admin/logout", (_req, res) => {
  res.setHeader("Set-Cookie", "crimivex_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");
  return res.status(200).json({ loggedOut: true });
});

// --- API Endpoints ---

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", academy: "Crimivex Academy of Forensic Sciences", version: "2.4.0" });
});

// Shared AI endpoints: same validated handlers run locally and on Vercel.
app.post("/api/ai/analyze-case", analyzeCaseHandler);
app.post("/api/ai/generate-case", generateCaseHandler);
app.post("/api/ai/interrogate-suspect", interrogateSuspectHandler);
app.post("/api/ai/tutor", tutorHandler);
app.post("/api/ai-chat", tutorHandler);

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
