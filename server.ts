import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import adminApplicationsHandler from "./api/admin/applications";
import adminLoginHandler from "./api/admin/login";
import adminLogoutHandler from "./api/admin/logout";
import adminSessionHandler from "./api/admin/session";
import sponsorshipHandler from "./api/sponsorship";
import academyAdmissionsHandler from "./api/academy/admissions";
import academyAssessmentsHandler from "./api/academy/assessments";
import adminAdmissionsHandler from "./api/admin/admissions";
import adminCourseStaffHandler from "./api/admin/course-staff";
import academyMeHandler from "./api/academy/me";
import academyLabsHandler from "./api/academy/labs";
import academyRolesHandler from "./api/academy/admin/roles";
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
app.get("/api/admin/admissions", adminAdmissionsHandler);
app.patch("/api/admin/admissions", adminAdmissionsHandler);
app.get("/api/admin/course-staff", adminCourseStaffHandler);
app.post("/api/admin/course-staff", adminCourseStaffHandler);
app.delete("/api/admin/course-staff", adminCourseStaffHandler);
app.post("/api/sponsorship", sponsorshipHandler);
app.get("/api/academy/admissions", academyAdmissionsHandler);
app.post("/api/academy/admissions", academyAdmissionsHandler);
app.get("/api/academy/assessments", academyAssessmentsHandler);
app.post("/api/academy/assessments", academyAssessmentsHandler);
app.get("/api/academy/me", academyMeHandler);
app.get("/api/academy/labs", academyLabsHandler);
app.get("/api/academy/admin/roles", academyRolesHandler);
app.post("/api/academy/admin/roles", academyRolesHandler);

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
