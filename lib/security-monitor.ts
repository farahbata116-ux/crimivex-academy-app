import type { NextFunction, Request, Response } from 'express';
import { createHash, createHmac } from 'node:crypto';

type WindowEntry = { count: number; resetAt: number };
const windows = new Map<string, WindowEntry>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 90;
const MAX_API_REQUESTS = 45;
const MAX_TRACKED_KEYS = 20_000;

function fingerprint(value: string): string {
  const secret = process.env.CRIMIVEX_SECURITY_HASH_KEY;
  return secret ? createHmac('sha256', secret).update(value).digest('hex').slice(0, 24)
    : createHash('sha256').update(value).digest('hex').slice(0, 24);
}

function report(event: string, req: Request, detail: string): void {
  const record = {
    service: 'crimivex-academy-security', event, detail,
    route: req.path.slice(0, 180), method: req.method,
    source: fingerprint(req.ip || 'unknown'), at: new Date().toISOString(),
  };
  // Never log bodies, cookies, authorization headers, raw IP addresses or identity data.
  console.warn('[CRIMIVEX_SECURITY_ALERT]', JSON.stringify(record));
  const webhook = process.env.CRIMIVEX_SECURITY_ALERT_WEBHOOK;
  if (webhook) {
    void fetch(webhook, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify(record), signal: AbortSignal.timeout(3_000) })
      .catch(() => console.error('[CRIMIVEX_SECURITY_ALERT] webhook_delivery_failed'));
  }
}

function suspiciousRequest(req: Request): string | null {
  let candidate = req.path.toLowerCase();
  try { candidate = decodeURIComponent(candidate); } catch { return 'malformed_url_probe'; }
  const patterns: Array<[RegExp, string]> = [
    [/\.\.(?:\/|\\)/, 'path_traversal_probe'],
    [/(?:\/\.env|\/\.git|wp-admin|phpmyadmin|vendor\/phpunit)/, 'sensitive_path_probe'],
    [/(?:union(?:%20|\s)+select|information_schema|sleep\s*\()/, 'sql_injection_probe'],
    [/(?:<script|javascript:|onerror\s*=)/, 'script_injection_probe'],
    [/(?:\.\/(?:etc\/passwd|proc\/self)|cmd\.exe|powershell)/, 'command_or_file_probe'],
  ];
  for (const [pattern, event] of patterns) if (pattern.test(candidate)) return event;
  const agent = (req.get('user-agent') || '').toLowerCase();
  if (/(sqlmap|nikto|masscan|nmap|acunetix|nessus)/.test(agent)) return 'known_scanner_user_agent';
  return null;
}

export function crimivexSecurityMonitor(req: Request, res: Response, next: NextFunction): void {
  const suspicious = suspiciousRequest(req);
  if (suspicious) {
    report(suspicious, req, 'Request matched a suspicious probe signature');
    res.setHeader('Cache-Control', 'no-store');
    res.status(403).json({ error: 'Request blocked by CRIMIVEX security controls.' });
    return;
  }
  const now = Date.now();
  const api = req.path.startsWith('/api/');
  const bucketKey = fingerprint(req.ip || 'unknown') + ':' + (api ? 'api' : 'web');
  let entry = windows.get(bucketKey);
  if (!entry || entry.resetAt <= now) { entry = { count: 0, resetAt: now + WINDOW_MS }; windows.set(bucketKey, entry); }
  entry.count += 1;
  if (windows.size > MAX_TRACKED_KEYS) {
    for (const [storedKey, stored] of windows) if (stored.resetAt <= now) windows.delete(storedKey);
    if (windows.size > MAX_TRACKED_KEYS) windows.clear();
  }
  const limit = api ? MAX_API_REQUESTS : MAX_REQUESTS;
  if (entry.count > limit) {
    report('request_rate_limit', req, 'Exceeded ' + limit + ' requests per minute');
    res.setHeader('Retry-After', '60');
    res.setHeader('Cache-Control', 'no-store');
    res.status(429).json({ error: 'Too many requests. Please wait and try again.' });
    return;
  }
  next();
}
