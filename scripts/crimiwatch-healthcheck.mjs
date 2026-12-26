#!/usr/bin/env node
/**
 * CRIMIWATCH - CRIMIVEX deployment health probe.
 * Usage: CRIMIVEX_HEALTHCHECK_URL=https://your-service.onrender.com node scripts/crimiwatch-healthcheck.mjs
 * This probe performs GET requests only and never prints secrets or response bodies beyond safe status fields.
 */
const base = process.env.CRIMIVEX_HEALTHCHECK_URL?.trim();
if (!base) {
  console.error("CRIMIWATCH: CRIMIVEX_HEALTHCHECK_URL is not configured.");
  process.exit(2);
}

let parsed;
try {
  parsed = new URL(base);
  if (!["https:", "http:"].includes(parsed.protocol)) throw new Error("Unsupported protocol");
} catch {
  console.error("CRIMIWATCH: health-check URL is invalid.");
  process.exit(2);
}

const origin = parsed.origin;
const timeoutMs = 10_000;

async function probe(path) {
  try {
    const response = await fetch(new URL(path, origin), {
      method: "GET",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
      redirect: "error",
    });
    let payload = {};
    try { payload = await response.json(); } catch { /* invalid JSON is reported below */ }
    const ok = response.ok && payload?.status === "ok";
    return {
      ok,
      httpStatus: response.status,
      applicationStatus: typeof payload?.status === "string" ? payload.status : "invalid_response",
      database: typeof payload?.database === "string" ? payload.database : "not_reported",
    };
  } catch (error) {
    return {
      ok: false,
      httpStatus: null,
      applicationStatus: error?.name === "TimeoutError" ? "timeout" : "unreachable",
      database: "not_checked",
    };
  }
}

const basic = await probe("/api/health");
const deep = await probe("/api/health?deep=1");
console.log(JSON.stringify({ system: "CRIMIWATCH", checkedAt: new Date().toISOString(), basic, deep }, null, 2));

if (!basic.ok || !deep.ok || deep.database !== "connected") {
  console.error("CRIMIWATCH: deployment health check failed. Review Render deploy and runtime logs; no automatic restart or data changes were attempted.");
  process.exit(1);
}
console.log("CRIMIWATCH: application and read-only database checks passed.");
