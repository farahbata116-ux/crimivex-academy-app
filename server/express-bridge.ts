import type { Express, Request, Response, NextFunction } from 'express';
import sponsorshipHandler from '../api/sponsorship';
import adminLoginHandler from './handlers/admin/login';
import adminLogoutHandler from './handlers/admin/logout';
import adminApplicationsHandler from './handlers/admin/applications';
import adminRolesHandler from './handlers/admin/roles';
import healthHandler from '../api/health';
import learnerMeHandler from '../api/learner/me';
import learnerEnrolmentsHandler from '../api/learner/enrolments';
import learnerProgressHandler from '../api/learner/progress';
import learnerAssessmentsHandler from '../api/learner/assessments/attempts';
import aiAnalyzeCaseHandler from './handlers/ai/analyze-case';
import aiGenerateCaseHandler from './handlers/ai/generate-case';
import aiInterrogateHandler from './handlers/ai/interrogate-suspect';
import aiTutorHandler from './handlers/ai/tutor';

type Handler = (req: any, res: any) => unknown;

// Share the same handlers between Vercel Functions and the Express/AI Studio runtime.
// This avoids separate implementations with different validation or authorization.
export function registerApiBridge(app: Express) {
  app.get('/api/health', healthHandler as Handler);
  app.head('/api/health', healthHandler as Handler);
  app.post('/api/sponsorship', sponsorshipHandler as Handler);

  // Slow down repeated administrator password guesses in this process.
  const loginAttempts = new Map<string, { count: number; resetAt: number }>();
  app.use('/api/admin/login', (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const current = loginAttempts.get(key);
    if (!current || current.resetAt <= now) {
      loginAttempts.set(key, { count: 1, resetAt: now + 5 * 60_000 });
    } else if (current.count >= 8) {
      res.setHeader('Retry-After', String(Math.ceil((current.resetAt - now) / 1000)));
      return res.status(429).json({ error: 'Too many sign-in attempts. Try again later.' });
    } else {
      current.count += 1;
    }
    next();
  });
  app.post('/api/admin/login', adminLoginHandler as Handler);
  app.post('/api/admin/logout', adminLogoutHandler as Handler);
  app.get('/api/admin/applications', adminApplicationsHandler as Handler);
  app.patch('/api/admin/applications', adminApplicationsHandler as Handler);
  app.get('/api/admin/roles', adminRolesHandler as Handler);
  app.patch('/api/admin/roles', adminRolesHandler as Handler);

  // Route AI Studio and Express traffic through the same gated, validated handlers as Vercel.
  app.post('/api/ai/analyze-case', aiAnalyzeCaseHandler as Handler);
  app.post('/api/ai/generate-case', aiGenerateCaseHandler as Handler);
  app.post('/api/ai/interrogate-suspect', aiInterrogateHandler as Handler);
  app.post('/api/ai/tutor', aiTutorHandler as Handler);

  // Learner APIs authenticate every request using a short-lived Neon Managed Auth JWT.
  app.get('/api/learner/me', learnerMeHandler as Handler);
  app.post('/api/learner/me', learnerMeHandler as Handler);
  app.get('/api/learner/enrolments', learnerEnrolmentsHandler as Handler);
  app.get('/api/learner/progress', learnerProgressHandler as Handler);
  app.put('/api/learner/progress', learnerProgressHandler as Handler);
  app.get('/api/learner/assessments/attempts', learnerAssessmentsHandler as Handler);
  app.post('/api/learner/assessments/attempts', learnerAssessmentsHandler as Handler);

  // Best-effort process-local protection for the AI endpoints. Production deployments
  // should additionally use an edge/WAF or shared rate limiter across instances.
  const buckets = new Map<string, { count: number; resetAt: number }>();
  app.use('/api/ai', (req: Request, res: Response, next: NextFunction) => {
    if (!req.is('application/json') || !req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ error: 'A JSON object is required.' });
    }
    for (const value of Object.values(req.body as Record<string, unknown>)) {
      if (typeof value === 'string' && value.length > 12000) {
        return res.status(413).json({ error: 'An input field exceeds the 12,000-character limit.' });
      }
      if (Array.isArray(value) && value.length > 50) {
        return res.status(413).json({ error: 'An input list exceeds the 50-item limit.' });
      }
    }
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const current = buckets.get(key);
    if (!current || current.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + 60_000 });
    } else if (current.count >= 20) {
      res.setHeader('Retry-After', String(Math.ceil((current.resetAt - now) / 1000)));
      return res.status(429).json({ error: 'AI request limit reached. Please try again shortly.' });
    } else {
      current.count += 1;
    }
    // Periodically prune expired entries to keep the map bounded.
    if (buckets.size > 5000) {
      for (const [ip, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(ip);
    }
    next();
  });
}
