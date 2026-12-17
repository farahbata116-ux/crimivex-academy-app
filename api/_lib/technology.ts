import crypto from "node:crypto";
import express, { type NextFunction, type Request, type Response } from "express";
import { neon } from "@neondatabase/serverless";
import { session as readAdminSession } from "./admin";

export const technologyRouter = express.Router();

const serviceDirectory = [
  { id: "crimihub", name: "CRIMIHUB", purpose: "Central service directory and Academy entry point", mode: "internal" },
  { id: "crimicel", name: "CRIMICEL", purpose: "Authenticated service-to-service integration gateway", mode: "internal" },
  { id: "crimibase", name: "CRIMIBASE", purpose: "Academy database connectivity and data foundation", mode: "database" },
  { id: "crimimail", name: "CRIMIMAIL", purpose: "Transactional email delivery and retry integration", mode: "provider-adapter" },
  { id: "crimiflare", name: "CRIMIFLARE", purpose: "Application security headers and request protection", mode: "middleware" },
] as const;

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!readAdminSession(req.headers.cookie || "")) {
    return res.status(401).json({ error: "Administrator authentication required" });
  }
  next();
}

function present(name: string) {
  return Boolean(process.env[name]?.trim());
}

/**
 * CRIMIFLARE baseline middleware. This is application-level hardening,
 * not a replacement for managed edge WAF, DNS, DDoS protection or TLS.
 */
const requestWindows = new Map<string, { start: number; count: number }>();
export function crimiflareMiddleware(req: Request, res: Response, next: NextFunction) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");

  if (req.path.startsWith("/api/")) {
    const key = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const current = requestWindows.get(key);
    if (!current || now - current.start >= 60_000) {
      requestWindows.set(key, { start: now, count: 1 });
    } else {
      current.count += 1;
      if (current.count > 120) {
        res.setHeader("Retry-After", "60");
        return res.status(429).json({ error: "Request limit reached. Try again shortly." });
      }
    }
    if (requestWindows.size > 5000) {
      for (const [ip, window] of requestWindows) {
        if (now - window.start > 120_000) requestWindows.delete(ip);
      }
    }
  }
  next();
}

technologyRouter.get("/directory", (_req, res) => {
  res.setHeader("Cache-Control", "public, max-age=60");
  res.json({
    platform: "CRIMIVEX Technology",
    academy: { name: "CRIMIVEX Academy", tagline: "Learn. Investigate. Lead." },
    services: serviceDirectory,
  });
});

technologyRouter.get("/status", requireAdmin, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store, private");
  const checks: Record<string, { configured: boolean; state: string }> = {
    crimihub: { configured: true, state: "internal-directory-ready" },
    crimicel: {
      configured: present("CRIMICEL_BASE_URL") && present("CRIMICEL_SERVICE_TOKEN"),
      state: present("CRIMICEL_BASE_URL") && present("CRIMICEL_SERVICE_TOKEN") ? "credentials-present-unverified" : "internal-gateway-awaiting-upstream",
    },
    crimimail: {
      configured: present("CRIMIMAIL_API_URL") && present("CRIMIMAIL_API_KEY"),
      state: present("CRIMIMAIL_API_URL") && present("CRIMIMAIL_API_KEY") ? "credentials-present-unverified" : "provider-not-configured",
    },
    crimiflare: { configured: true, state: "application-baseline-active-edge-provider-not-connected" },
    crimibase: { configured: present("CRIMIBASE_DATABASE_URL") || present("DATABASE_URL"), state: "not-yet-checked" },
  };

  const dbUrl = process.env.CRIMIBASE_DATABASE_URL || process.env.DATABASE_URL;
  if (dbUrl) {
    try {
      const sql = neon(dbUrl);
      const rows = await sql`SELECT current_database() AS database_name, current_schema() AS schema_name, (SELECT count(*)::int FROM information_schema.tables WHERE table_schema = 'public') AS public_table_count`;
      checks.crimibase.state = "connected";
      return res.json({
        platform: "CRIMIVEX Technology",
        academy: "CRIMIVEX Academy",
        checks,
        database: { reachable: true, publicTableCount: Number(rows[0]?.public_table_count || 0) },
        checkedAt: new Date().toISOString(),
      });
    } catch {
      checks.crimibase.state = "connection-failed";
    }
  }
  return res.status(503).json({
    platform: "CRIMIVEX Technology",
    academy: "CRIMIVEX Academy",
    checks,
    database: { reachable: false },
    checkedAt: new Date().toISOString(),
  });
});

/**
 * CRIMICEL signed service request helper. No arbitrary destination or
 * client-supplied URL is accepted; only the configured gateway base URL.
 */
technologyRouter.post("/crimicel/ping", requireAdmin, async (_req, res) => {
  const baseUrl = process.env.CRIMICEL_BASE_URL;
  const token = process.env.CRIMICEL_SERVICE_TOKEN;
  if (!baseUrl || !token) {
    return res.status(503).json({ service: "CRIMICEL", state: "not-configured" });
  }
  try {
    const url = new URL("/health", baseUrl);
    if (url.protocol !== "https:" && process.env.NODE_ENV === "production") {
      return res.status(400).json({ service: "CRIMICEL", state: "https-required" });
    }
    const timestamp = Date.now().toString();
    const signature = crypto.createHmac("sha256", token).update(timestamp).digest("hex");
    const response = await fetch(url, {
      method: "GET",
      headers: { "X-CRIMIVEX-Timestamp": timestamp, "X-CRIMIVEX-Signature": signature },
      signal: AbortSignal.timeout(5000),
    });
    return res.status(response.ok ? 200 : 502).json({
      service: "CRIMICEL",
      state: response.ok ? "reachable" : "upstream-error",
      upstreamStatus: response.status,
    });
  } catch {
    return res.status(502).json({ service: "CRIMICEL", state: "unreachable" });
  }
});

/**
 * CRIMIMAIL test delivery is intentionally restricted to the configured
 * administrator address. It cannot be used to send arbitrary messages.
 */
technologyRouter.post("/crimimail/test", requireAdmin, async (_req, res) => {
  const endpoint = process.env.CRIMIMAIL_API_URL;
  const key = process.env.CRIMIMAIL_API_KEY;
  const recipient = process.env.CRIMIVEX_ADMIN_EMAIL;
  if (!endpoint || !key || !recipient) {
    return res.status(503).json({ service: "CRIMIMAIL", state: "provider-not-configured" });
  }
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" && process.env.NODE_ENV === "production") {
      return res.status(400).json({ service: "CRIMIMAIL", state: "https-required" });
    }
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        to: recipient,
        subject: "CRIMIVEX Mail connection test",
        text: "This is a connection test from CRIMIVEX Academy. No learner or investigation data is included.",
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.status(response.ok ? 200 : 502).json({
      service: "CRIMIMAIL",
      state: response.ok ? "provider-accepted" : "provider-rejected",
      providerStatus: response.status,
    });
  } catch {
    return res.status(502).json({ service: "CRIMIMAIL", state: "delivery-test-failed" });
  }
});
