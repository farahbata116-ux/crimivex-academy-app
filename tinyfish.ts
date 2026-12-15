import { Router } from "express";

export const tinyfishRouter = Router();
const API_BASE = "https://agent.tinyfish.ai";

function getApiKey() {
  return process.env.TINYFISH_API_KEY;
}

function validTarget(raw: unknown): raw is string {
  if (typeof raw !== "string" || raw.length > 2048) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    const host = u.hostname.toLowerCase();
    if (host === "localhost" || host === "::1" || host.endsWith(".local") ||
        /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) ||
        /^169\.254\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false;
    return true;
  } catch { return false; }
}

tinyfishRouter.get("/status", (_req, res) => {
  res.json({
    service: "CRIMIVEX TINYFISH",
    provider: "TinyFish",
    configured: Boolean(getApiKey()),
    capabilities: ["browser-automation", "run-status"],
    note: "API key remains server-side and is never returned."
  });
});

// Per-IP guardrail against accidental/public credit consumption; not a replacement for login authorization.
const runStarts = new Map<string, number[]>();
const startRunLimiter = (req: any, res: any, next: any) => {
  const now = Date.now();
  const key = String(req.ip || req.socket?.remoteAddress || "unknown");
  const recent = (runStarts.get(key) || []).filter((stamp) => now - stamp < 60 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ error: "This network has reached the hourly automation limit. Try again later." });
  recent.push(now);
  runStarts.set(key, recent);
  next();
};

tinyfishRouter.post("/runs", startRunLimiter, async (req, res) => {
  const apiKey = getApiKey();
  if (!apiKey) return res.status(503).json({
    error: "TinyFish is not configured. Add TINYFISH_API_KEY to server-side environment secrets."
  });

  const { url, goal, browser_profile, max_steps } = req.body ?? {};
  if (!validTarget(url)) return res.status(400).json({ error: "Provide a valid public HTTP(S) website URL." });
  if (typeof goal !== "string" || !goal.trim() || goal.length > 5000) {
    return res.status(400).json({ error: "Provide a task goal between 1 and 5000 characters." });
  }
  if (browser_profile !== undefined && !["lite", "stealth"].includes(browser_profile)) {
    return res.status(400).json({ error: "browser_profile must be lite or stealth." });
  }
  if (max_steps !== undefined && (!Number.isInteger(max_steps) || max_steps < 1 || max_steps > 150)) {
    return res.status(400).json({ error: "max_steps must be an integer from 1 to 150." });
  }

  try {
    const upstream = await fetch(`${API_BASE}/v1/automation/run-async`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
      body: JSON.stringify({
        url, goal: goal.trim(), browser_profile: browser_profile ?? "lite",
        api_integration: "crimivex-technology",
        agent_config: { mode: "default", cursor_style: "fish", max_steps: max_steps ?? 75 }
      })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(upstream.status).json({
      error: data?.error?.message ?? "TinyFish could not start this run.",
      code: data?.error?.code ?? "TINYFISH_REQUEST_FAILED"
    });
    return res.status(202).json({ run_id: data.run_id, status: "PENDING" });
  } catch (error) {
    console.error("[CRIMIVEX TINYFISH] start error:", error);
    return res.status(502).json({ error: "Unable to reach TinyFish. Please try again later." });
  }
});

tinyfishRouter.get("/runs/:id", async (req, res) => {
  const apiKey = getApiKey();
  if (!apiKey) return res.status(503).json({ error: "TinyFish is not configured." });
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(req.params.id)) {
    return res.status(400).json({ error: "Invalid run ID." });
  }
  try {
    const upstream = await fetch(`${API_BASE}/v1/runs/${encodeURIComponent(req.params.id)}?screenshots=none&html=none`, {
      headers: { "X-API-Key": apiKey }
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(upstream.status).json({
      error: data?.error?.message ?? "Unable to retrieve TinyFish run.",
      code: data?.error?.code ?? "TINYFISH_REQUEST_FAILED"
    });
    return res.json({
      run_id: data.run_id, status: data.status, goal: data.goal,
      created_at: data.created_at, finished_at: data.finished_at,
      num_of_steps: data.num_of_steps, result: data.result, error: data.error
    });
  } catch (error) {
    console.error("[CRIMIVEX TINYFISH] status error:", error);
    return res.status(502).json({ error: "Unable to reach TinyFish. Please try again later." });
  }
});

/**
 * Free, keyless inspection mode. This is a lightweight HTTP page check, not
 * a full browser session: it does not execute JavaScript or interact with forms.
 * Redirects are followed manually and each destination is revalidated.
 */
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

function isPublicAddress(address: string): boolean {
  if (isIP(address) === 4) {
    const p = address.split(".").map(Number);
    const [a,b] = p;
    return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) || (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19)) || (a === 198 && b === 51) ||
      (a === 203 && b === 0));
  }
  // Conservatively allow only globally routable IPv6 unicast space.
  const normalized = address.toLowerCase();
  return normalized.startsWith("2") || normalized.startsWith("3");
}

async function validatePublicUrl(raw: string): Promise<URL> {
  const url = new URL(raw);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Only public HTTP(S) URLs without embedded credentials are supported.");
  }
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) {
    throw new Error("Private and local network addresses are not allowed.");
  }
  if (isIP(host)) {
    if (!isPublicAddress(host)) throw new Error("Private and reserved IP addresses are not allowed.");
  } else {
    const records = await lookup(host, { all: true, verbatim: true });
    if (!records.length || records.some(record => !isPublicAddress(record.address))) {
      throw new Error("The website does not resolve exclusively to public IP addresses.");
    }
  }
  return url;
}

tinyfishRouter.post("/free-inspect", async (req, res) => {
  const rawUrl = req.body?.url;
  if (typeof rawUrl !== "string" || rawUrl.length > 2048) {
    return res.status(400).json({ error: "Provide a valid public website URL." });
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    let current = await validatePublicUrl(rawUrl);
    let upstream: Response | undefined;
    for (let hop = 0; hop <= 3; hop++) {
      upstream = await fetch(current, {
        method: "GET", redirect: "manual", signal: controller.signal,
        headers: { "User-Agent": "CRIMIVEX-Free-Page-Inspector/1.0", "Accept": "text/html,text/plain;q=0.9" }
      });
      if (![301,302,303,307,308].includes(upstream.status)) break;
      const location = upstream.headers.get("location");
      if (!location || hop === 3) throw new Error("The website redirected too many times.");
      current = await validatePublicUrl(new URL(location, current).toString());
    }
    if (!upstream) throw new Error("The website could not be reached.");
    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.includes("text/html") && !contentType.includes("text/plain")) {
      return res.status(415).json({ error: "Free inspection supports HTML and plain-text pages only." });
    }
    const reader = upstream.body?.getReader();
    let body = "";
    if (reader) {
      const decoder = new TextDecoder();
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > 1024 * 1024) { await reader.cancel(); break; }
        body += decoder.decode(value, { stream: true });
      }
      body += decoder.decode();
    }
    const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "";
    const textContent = body.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/\s+/g, " ").trim();
    const headings = [...body.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
      .slice(0, 12).map(match => match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
    return res.json({
      mode: "free-http-inspection", url: current.toString(), status: upstream.status,
      content_type: contentType, title, headings, text_excerpt: textContent.slice(0, 5000),
      note: "Free, keyless HTTP inspection. JavaScript is not executed; this is not a full browser automation run."
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The free inspection could not complete.";
    return res.status(400).json({ error: message });
  } finally {
    clearTimeout(timer);
  }
});
