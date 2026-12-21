import { createHash } from "node:crypto";
import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;
let configuredKey: string | null = null;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQUESTS = 12;

export function guardAiRequest(req: any, res: any): boolean {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return false;
  }

  const forwarded = req.headers?.["x-forwarded-for"];
  const rawIp = (typeof forwarded === "string" ? forwarded.split(",")[0] : "") ||
    req.headers?.["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  const key = createHash("sha256").update(String(rawIp)).digest("hex");
  const now = Date.now();

  for (const [bucketKey, bucket] of rateBuckets) {
    if (bucket.resetAt <= now) rateBuckets.delete(bucketKey);
  }

  const bucket = rateBuckets.get(key);
  if (bucket && bucket.resetAt > now && bucket.count >= MAX_REQUESTS) {
    res.setHeader("Retry-After", String(Math.ceil((bucket.resetAt - now) / 1000)));
    res.status(429).json({ error: "AI request limit reached. Please wait a few minutes and try again." });
    return false;
  }

  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    bucket.count += 1;
  }
  return true;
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
