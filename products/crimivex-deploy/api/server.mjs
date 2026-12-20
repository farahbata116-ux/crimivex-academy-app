import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { requirePrincipal } from './auth.mjs';
import { createProject, listProjects } from './store.mjs';
import { neon } from '@neondatabase/serverless';

const app = express();
const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb', strict: true }));

app.get('/livez', (_req, res) => res.status(200).json({ service: 'CRIMIVEX Deploy', status: 'alive' }));

app.get('/health', async (_req, res) => {
  const databaseUrl = process.env.CRIMIVEX_DEPLOY_DATABASE_URL;
  const authConfigured = Boolean(
    process.env.CRIMIVEX_AUTH_ISSUER &&
    process.env.CRIMIVEX_AUTH_AUDIENCE &&
    process.env.CRIMIVEX_AUTH_JWKS_URL
  );
  if (!databaseUrl || !authConfigured) {
    return res.status(503).json({
      service: 'CRIMIVEX Deploy API',
      status: 'setup_required',
      database: databaseUrl ? 'not_checked' : 'not_configured',
      authentication: authConfigured ? 'configured' : 'not_configured',
      hosting: 'not_enabled',
    });
  }
  try {
    const sql = neon(databaseUrl);
    await sql.query('SELECT 1 AS health_check');
    return res.status(200).json({
      service: 'CRIMIVEX Deploy API',
      status: 'ready',
      database: 'connected',
      authentication: 'configured',
      hosting: 'not_enabled',
    });
  } catch {
    return res.status(503).json({
      service: 'CRIMIVEX Deploy API',
      status: 'degraded',
      database: 'unavailable',
      authentication: 'configured',
      hosting: 'not_enabled',
    });
  }
});

app.use('/v1', requirePrincipal);

app.get('/v1/workspaces/:workspaceId/projects', async (req, res, next) => {
  try {
    const projects = await listProjects(req.principal.userId, req.params.workspaceId);
    res.json({ projects });
  } catch (error) { next(error); }
});

app.post('/v1/workspaces/:workspaceId/projects', async (req, res, next) => {
  try {
    const { name, repositoryUrl = null, provider = 'unconnected', branch = 'main', framework = 'auto' } = req.body || {};
    if (typeof name !== 'string' || !name.trim() || name.length > 100) {
      return res.status(400).json({ error: 'Project name is required and must be at most 100 characters.' });
    }
    if (!['unconnected', 'github', 'gitlab', 'bitbucket'].includes(provider)) {
      return res.status(400).json({ error: 'Unsupported repository provider.' });
    }
    if (repositoryUrl !== null && (typeof repositoryUrl !== 'string' ||
      !/^https:\/\/(github\.com|gitlab\.com|bitbucket\.org)\/[\w.-]+\/[\w.-]+\/?$/.test(repositoryUrl))) {
      return res.status(400).json({ error: 'Repository URL must be a supported public Git provider URL.' });
    }
    if (typeof branch !== 'string' || !/^[A-Za-z0-9._/-]{1,120}$/.test(branch)) {
      return res.status(400).json({ error: 'Invalid production branch name.' });
    }
    const project = await createProject(req.principal.userId, req.params.workspaceId, {
      name: name.trim(), repositoryUrl, provider, branch, framework: String(framework).slice(0, 60),
    });
    res.status(201).json({ project });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error('[CRIMIVEX Deploy API]', error.message);
  res.status(status).json({ error: status >= 500 ? 'CRIMIVEX Deploy service is not ready.' : error.message });
});

app.use(express.static(publicDir, { index: 'index.html', fallthrough: true, etag: true, maxAge: '5m' }));
app.get('*', (_req, res) => res.sendFile(path.join(publicDir, 'index.html')));

const port = Number(process.env.PORT || process.env.CRIMIVEX_DEPLOY_API_PORT || 4310);
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, '0.0.0.0', () => console.log(`CRIMIVEX Deploy listening on ${port}`));
}
export default app;
