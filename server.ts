import express from 'express';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { registerApiBridge } from './server/express-bridge';
import { crimivexSecurityMonitor } from './lib/security-monitor';

dotenv.config();

const app = express();
app.disable('x-powered-by');
// Baseline defensive monitoring for the Express/AI Studio runtime.
// Vercel serverless routes still require edge firewall and per-handler controls.
app.use(crimivexSecurityMonitor);
app.use(express.json({ limit: '1mb' }));

// All API routes share the same validated serverless handlers in every runtime.
// In particular, AI enablement and application-intake feature gates cannot be
// bypassed by using the Express/AI Studio runtime instead of Vercel Functions.
registerApiBridge(app);

const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log('[CRIMIVEX Academy] Server active on port ' + PORT);
  });
}

startServer().catch((error) => {
  console.error('[CRIMIVEX Academy] Server startup failed:', error);
  process.exitCode = 1;
});
