import { Router } from "express";
import * as http from "node:http";
import * as https from "node:https";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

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
 * Free, keyless inspection mode. Uses a pinned, prevalidated DNS address for
 * every request to prevent DNS-rebinding SSRF. This is HTTP inspection only.
 */
function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) {
    const p = address.split(".").map(Number);
    const [a,b,c] = p;
    return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && (b === 168 || b === 0 || (b === 88 && c === 99))) ||
      (a === 198 && (b === 18 || b === 19 || b === 51)) ||
      (a === 203 && b === 0));
  }
  if (family === 6) {
    const normalized = address.toLowerCase();
    return (normalized.startsWith("2") || normalized.startsWith("3")) &&
      !normalized.startsWith("2001:db8:") &&
      !normalized.startsWith("2001:0000:");
  }
  return false;
}

type ValidatedTarget = { url: URL; address: string; family: number };

async function validatePublicUrl(raw: string): Promise<ValidatedTarget> {
  const url = new URL(raw);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Only public HTTP(S) URLs without embedded credentials are supported.");
  }
  const expectedPort = url.protocol === "https:" ? "443" : "80";
  if (url.port && url.port !== expectedPort) {
    throw new Error("Only the standard port for the selected HTTP protocol is supported.");
  }
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || isIP(host)) {
    throw new Error("Private, local, and literal IP addresses are not allowed.");
  }
  const records = await lookup(host, { all: true, verbatim: true });
  if (!records.length || records.some(record => !isPublicAddress(record.address))) {
    throw new Error("The website does not resolve exclusively to public IP addresses.");
  }
  const selected = records.find(record => isPublicAddress(record.address));
  if (!selected) throw new Error("No safe public address was found.");
  return { url, address: selected.address, family: isIP(selected.address) };
}

function requestPinned(target: ValidatedTarget): Promise<{ status: number; contentType: string; location: string | null; body: string }> {
  return new Promise((resolve, reject) => {
    const { url, address, family } = target;
    const transport = url.protocol === "https:" ? https : http;
    const options: any = {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port || (url.protocol === "https:" ? 443 : 80),
      path: url.pathname + url.search,
      method: "GET",
      headers: {
        "User-Agent": "CRIMIVEX-Free-Page-Inspector/1.0",
        "Accept": "text/html,text/plain;q=0.9"
      },
      lookup: (_hostname: string, opts: any, callback: any) => {
        if (opts?.all) callback(null, [{ address, family }]);
        else callback(null, address, family);
      }
    };
    const req = transport.request(options, (res) => {
      const chunks: Buffer[] = [];
      let total = 0;
      res.on("data", (chunk: Buffer) => {
        total += chunk.length;
        if (total > 1024 * 1024) {
          req.destroy(new Error("The page exceeds the 1 MB inspection limit."));
          return;
        }
        chunks.push(chunk);
      });
      res.on("end", () => resolve({
        status: res.statusCode || 0,
        contentType: String(res.headers["content-type"] || ""),
        location: res.headers.location ? String(res.headers.location) : null,
        body: Buffer.concat(chunks).toString("utf8")
      }));
      res.on("error", reject);
    });
    req.setTimeout(8000, () => req.destroy(new Error("The website request timed out.")));
    req.on("error", reject);
    req.end();
  });
}

tinyfishRouter.post("/free-inspect", async (req, res) => {
  const rawUrl = req.body?.url;
  if (typeof rawUrl !== "string" || rawUrl.length > 2048) {
    return res.status(400).json({ error: "Provide a valid public website URL." });
  }
  try {
    let target = await validatePublicUrl(rawUrl);
    let response: Awaited<ReturnType<typeof requestPinned>> | undefined;
    for (let hop = 0; hop <= 3; hop++) {
      response = await requestPinned(target);
      if (![301, 302, 303, 307, 308].includes(response.status)) break;
      if (!response.location || hop === 3) throw new Error("The website redirected too many times.");
      target = await validatePublicUrl(new URL(response.location, target.url).toString());
    }
    if (!response) throw new Error("The website could not be reached.");
    if (!response.contentType.includes("text/html") && !response.contentType.includes("text/plain")) {
      return res.status(415).json({ error: "Free inspection supports HTML and plain-text pages only." });
    }
    const body = response.body;
    const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
      ?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "";
    const textContent = body.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/\s+/g, " ").trim();
    const headings = [...body.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
      .slice(0, 12).map(match => match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
    return res.json({
      mode: "free-http-inspection", url: target.url.toString(), status: response.status,
      content_type: response.contentType, title, headings, text_excerpt: textContent.slice(0, 5000),
      note: "Free, keyless HTTP inspection. JavaScript is not executed; this is not a full browser automation run."
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The free inspection could not complete.";
    return res.status(400).json({ error: message });
  }
});
