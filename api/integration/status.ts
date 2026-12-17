import { neon } from "@neondatabase/serverless";
import { session as readAdminSession } from "../../_lib/admin";

/**
 * Founder-only, read-only integration probe.
 * It verifies the configured Academy database connection without returning
 * connection details, user records, table contents, or credential values.
 */
export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, private");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!readAdminSession(req.headers.cookie || "")) {
    return res.status(401).json({ error: "Administrator authentication required" });
  }

  const databaseUrl =
    process.env.CRIMIBASE_DATABASE_URL || process.env.DATABASE_URL;

  if (!databaseUrl) {
    return res.status(503).json({
      status: "not_configured",
      service: "CRIMIBASE",
      message: "The Academy database connection is not configured for this deployment.",
    });
  }

  try {
    const sql = neon(databaseUrl);
    const rows = await sql.query(
      `SELECT
         current_database() AS database_name,
         current_schema() AS schema_name,
         to_regclass('public.course_catalog') IS NOT NULL AS course_catalog_ready,
         to_regclass('public.student_enrollments') IS NOT NULL AS enrollments_ready,
         to_regclass('public.assessment_attempts') IS NOT NULL AS assessments_ready,
         to_regclass('public.certificate_registry') IS NOT NULL AS certificates_ready,
         to_regclass('public.evidence_ledger') IS NOT NULL AS evidence_ledger_ready`
    );

    const result = rows[0] || {};
    const checks = {
      courseCatalog: Boolean(result.course_catalog_ready),
      enrollments: Boolean(result.enrollments_ready),
      assessments: Boolean(result.assessments_ready),
      certificates: Boolean(result.certificates_ready),
      evidenceLedger: Boolean(result.evidence_ledger_ready),
    };

    const ready = Object.values(checks).every(Boolean);
    return res.status(ready ? 200 : 503).json({
      service: "CRIMIBASE",
      status: ready ? "connected" : "connected_schema_incomplete",
      database: "reachable",
      checks,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    // Keep provider details and connection metadata out of the HTTP response.
    console.error("[CRIMIVEX integration probe] Database connectivity check failed.");
    return res.status(503).json({
      service: "CRIMIBASE",
      status: "unavailable",
      database: "unreachable",
      message: "Database connectivity could not be verified.",
    });
  }
}
