import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { registerApiBridge } from '../server/express-bridge';

test('Express runtime routes all AI requests through the shared gated handlers', () => {
  const routes = new Set<string>();
  const app: any = {
    get(path: string) { routes.add('GET ' + path); },
    head(path: string) { routes.add('HEAD ' + path); },
    post(path: string) { routes.add('POST ' + path); },
    patch(path: string) { routes.add('PATCH ' + path); },
    put(path: string) { routes.add('PUT ' + path); },
    use(path: string) { routes.add('USE ' + path); },
  };
  registerApiBridge(app);
  for (const path of [
    '/api/ai/analyze-case',
    '/api/ai/generate-case',
    '/api/ai/interrogate-suspect',
    '/api/ai/tutor',
  ]) assert.ok(routes.has('POST ' + path), 'Missing shared Express route: ' + path);
});

test('Express entry point contains no duplicate direct Gemini handlers', async () => {
  const source = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /GoogleGenAI|GEMINI_API_KEY|app\.post\(['"]\/api\/ai\//);
  assert.match(source, /registerApiBridge\(app\)/);
});

test('shared Express bridge applies AI request validation and rate limiting before route dispatch', async () => {
  const source = await readFile(new URL('../server/express-bridge.ts', import.meta.url), 'utf8');
  assert.match(source, /app\.use\(['"]\/api\/ai['"]/);
  assert.match(source, /AI request limit reached/);
  assert.match(source, /An input field exceeds the 12,000-character limit/);
});


test('Vercel consolidates admin and AI endpoints to stay within Hobby function limits', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const rewrites = Array.isArray(config.rewrites) ? config.rewrites : [];
  assert.ok(rewrites.some((item: any) => item.source === '/api/admin/:route*' && item.destination === '/api/admin-router?route=:route*'));
  assert.ok(rewrites.some((item: any) => item.source === '/api/ai/:route*' && item.destination === '/api/ai-router?route=:route*'));
});
