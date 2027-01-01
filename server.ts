import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import adminApplicationsHandler from "./api/admin/applications";
import adminLoginHandler from "./api/admin/login";
import adminLogoutHandler from "./api/admin/logout";
import adminSessionHandler from "./api/admin/session";
import sponsorshipHandler from "./api/sponsorship";
import academyMeHandler from "./api/academy/me";
import academyLabsHandler from "./api/academy/labs";
import academyLabSubmissionsHandler from "./api/academy/lab-submissions";
import academyUnitResourcesHandler from "./api/academy/unit-resources";
import academyRolesHandler from "./api/academy/admin/roles";
import academySupportHandler from "./api/academy/support";
import academyAdminSupportHandler from "./api/academy/admin/support";
import academyGovernanceHandler from "./api/academy/admin/governance";
import academyEmailOutboxHandler from "./api/academy/admin/email-outbox";
import academyEnrollmentsHandler from "./api/academy/enrollments";
import academyProgressHandler from "./api/academy/progress";
import academyAssessmentsHandler from "./api/academy/assessments";
import academyAdminEnrollmentsHandler from "./api/academy/admin/enrollments";
import certificateVerifyHandler from "./api/academy/certificates/verify";
import founderCertificatesHandler from "./api/academy/admin/certificates";
import analyzeCaseHandler from "./api/ai/analyze-case";
import generateCaseHandler from "./api/ai/generate-case";
import interrogateSuspectHandler from "./api/ai/interrogate-suspect";
import tutorHandler from "./api/ai/tutor";
import healthHandler from "./api/health";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = Number(process.env.PORT || 3000);

import { tinyfishRouter } from "./tinyfish";

app.use("/api/tinyfish", tinyfishRouter);

// Shared admin, sponsorship and Academy account handlers used by Vercel and Express.
app.get("/api/admin/session", adminSessionHandler);
app.post("/api/admin/login", adminLoginHandler);
app.post("/api/admin/logout", adminLogoutHandler);
app.get("/api/admin/applications", adminApplicationsHandler);
app.patch("/api/admin/applications", adminApplicationsHandler);
app.post("/api/sponsorship", sponsorshipHandler);
app.get("/api/academy/me", academyMeHandler);
app.get("/api/academy/labs", academyLabsHandler);
app.post("/api/academy/lab-submissions", academyLabSubmissionsHandler);
app.get("/api/academy/unit-resources", academyUnitResourcesHandler);
app.post("/api/academy/unit-resources", academyUnitResourcesHandler);
app.get("/api/academy/admin/roles", academyRolesHandler);
app.post("/api/academy/admin/roles", academyRolesHandler);
app.post("/api/academy/support", academySupportHandler);
app.get("/api/academy/admin/support", academyAdminSupportHandler);
app.patch("/api/academy/admin/support", academyAdminSupportHandler);
app.get("/api/academy/admin/governance", academyGovernanceHandler);
app.patch("/api/academy/admin/governance", academyGovernanceHandler);
app.get("/api/academy/admin/email-outbox", academyEmailOutboxHandler);
app.post("/api/academy/admin/email-outbox", academyEmailOutboxHandler);
app.get("/api/academy/enrollments", academyEnrollmentsHandler);
app.post("/api/academy/enrollments", academyEnrollmentsHandler);
app.get("/api/academy/progress", academyProgressHandler);
app.post("/api/academy/progress", academyProgressHandler);
app.get("/api/academy/assessments", academyAssessmentsHandler);
app.post("/api/academy/assessments", academyAssessmentsHandler);
app.get("/api/academy/admin/enrollments", academyAdminEnrollmentsHandler);
app.patch("/api/academy/admin/enrollments", academyAdminEnrollmentsHandler);
app.get("/api/academy/certificates/verify", certificateVerifyHandler);
app.get("/api/academy/admin/certificates", founderCertificatesHandler);
app.post("/api/academy/admin/certificates", founderCertificatesHandler);

// One shared health handler for Render and Vercel. ?deep=1 performs a read-only SELECT 1.
app.get("/api/health", healthHandler);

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
