import express from 'express';
import path from 'node:path';
import dotenv from 'dotenv';
import { registerApiBridge } from '../../server/express-bridge';
import { crimivexSecurityMonitor } from '../../lib/security-monitor';

// Netlify injects secrets as environment variables. dotenv is retained only
// for local development; no secret values are committed to this repository.
dotenv.config();

const app = express();
app.disable('x-powered-by');
app.use(crimivexSecurityMonitor);
app.use(express.json({ limit: '1mb' }));

// Keep the same API handlers, feature gates and authorization behavior used
// by the existing Express/AI Studio runtime.
registerApiBridge(app);

const distPath = path.join(process.cwd(), 'dist');
app.use(express.static(distPath, { index: false }));

// Do not turn unknown API requests into HTML responses.
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

// Client-side routes fall back to the existing Vite-built Academy shell.
app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Netlify Server supplies PORT and manages the server lifecycle.
const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => {
  console.log('[CRIMIVEX Academy] Netlify Server runtime listening.');
});
