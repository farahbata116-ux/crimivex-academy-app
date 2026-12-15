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
