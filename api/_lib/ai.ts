import { createHmac } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;
let configuredKey: string | null = null;
let sqlClient: ReturnType<typeof neon> | null = null;
let configuredDatabaseUrl: string | null = null;
let lastCleanupAt = 0;
const WINDOW_SECONDS = 5 * 60;
const MAX_REQUESTS = 12;

function getSqlClient() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return null;
  if (!sqlClient || configuredDatabaseUrl !== databaseUrl) {
    sqlClient = neon(databaseUrl);
    configuredDatabaseUrl = databaseUrl;
  }
  return sqlClient;
}

/**
 * Shared, database-backed rate limit across serverless instances.
 * Only an HMAC of the client IP is stored; the raw address is never persisted.
 */
export async function guardAiRequest(req: any, res: any): Promise<boolean> {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return false;
  }

  const databaseUrl = process.env.DATABASE_URL;
  const sessionSecret = process.env.SESSION_SECRET;
  if (!databaseUrl || !sessionSecret) {
    res.status(503).json({ error: "AI request protection is not configured on this deployment." });
    return false;
  }

  const forwarded = req.headers?.["x-forwarded-for"];
  const rawIp = (typeof forwarded === "string" ? forwarded.split(",")[0] : "") ||
    req.headers?.["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  const keyHash = createHmac("sha256", sessionSecret).update(String(rawIp)).digest("hex");
  const sql = getSqlClient();
  if (!sql) {
    res.status(503).json({ error: "AI request protection is not available. Please retry later." });
    return false;
  }

  try {
    const rows = await sql`
      INSERT INTO public.ai_rate_limits (key_hash, window_started_at, request_count, updated_at)
      VALUES (${keyHash}, now(), 1, now())
      ON CONFLICT (key_hash) DO UPDATE SET
        request_count = CASE
          WHEN public.ai_rate_limits.window_started_at <= now() - interval '5 minutes' THEN 1
          ELSE public.ai_rate_limits.request_count + 1
        END,
        window_started_at = CASE
          WHEN public.ai_rate_limits.window_started_at <= now() - interval '5 minutes' THEN now()
          ELSE public.ai_rate_limits.window_started_at
        END,
        updated_at = now()
      RETURNING request_count,
        GREATEST(1, CEIL(EXTRACT(EPOCH FROM (window_started_at + interval '5 minutes' - now()))))::int AS retry_after
    `;

    const requestCount = Number(rows[0]?.request_count ?? 0);
    if (requestCount > MAX_REQUESTS) {
      res.setHeader("Retry-After", String(Number(rows[0]?.retry_after ?? WINDOW_SECONDS)));
      res.status(429).json({ error: "AI request limit reached. Please wait a few minutes and try again." });
      return false;
    }

    // Opportunistic cleanup keeps the shared limiter table bounded.
    if (Date.now() - lastCleanupAt > 60 * 60 * 1000) {
      await sql`DELETE FROM public.ai_rate_limits WHERE updated_at < now() - interval '1 day'`;
      lastCleanupAt = Date.now();
    }
    return true;
  } catch {
    // Fail closed: never expose a paid AI endpoint without shared rate limiting.
    res.status(503).json({ error: "AI request protection is temporarily unavailable. Please retry later." });
    return false;
  }
}

export function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!client || configuredKey !== apiKey) {
    client = new GoogleGenAI({ apiKey });
    configuredKey = apiKey;
  }
  return client;
}

export function getAiModel(): string {
  return process.env.GEMINI_MODEL || "gemini-3.8-flash";
}

export function readText(value: unknown, maxLength: number, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, maxLength);
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

export function failAiUnavailable(res: any): void {
  res.status(503).json({ error: "AI learning assistance is not configured on this deployment." });
}
