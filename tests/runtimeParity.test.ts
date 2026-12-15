import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { registerApiBridge } from '../server/express-bridge';
import adminRouter from '../api/admin-router';
import aiRouter from '../api/ai-router';
import learnerMe from '../api/learner/me';
import learnerEnrolments from '../api/learner/enrolments';
import learnerProgress from '../api/learner/progress';
import learnerAttempts from '../api/learner/assessments/attempts';
import { isPublicHttpUrl } from '../api/web-intelligence';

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
  const headerRules = Array.isArray(config.headers) ? config.headers : [];
  const globalHeaders = headerRules.find((item: any) => item.source === '/(.*)')?.headers || [];
  const apiHeaders = headerRules.find((item: any) => item.source === '/api/(.*)')?.headers || [];
  assert.ok(globalHeaders.some((item: any) => item.key === 'X-Content-Type-Options' && item.value === 'nosniff'));
  assert.ok(globalHeaders.some((item: any) => item.key === 'X-Frame-Options' && item.value === 'DENY'));
  assert.ok(globalHeaders.some((item: any) => item.key === 'Referrer-Policy'));
  assert.ok(apiHeaders.some((item: any) => item.key === 'Cache-Control' && item.value.includes('no-store')));
});


test('consolidated admin and AI dispatchers preserve endpoint method guards', async () => {
  const makeResponse = () => ({
    statusCode: 200,
    headers: {} as Record<string, string>,
    body: undefined as unknown,
    setHeader(name: string, value: string) { this.headers[name] = value; return this; },
    status(code: number) { this.statusCode = code; return this; },
    json(value: unknown) { this.body = value; return this; },
  });
  const adminRes = makeResponse();
  await adminRouter({ method: 'GET', query: { route: 'login' }, headers: {} }, adminRes);
  assert.equal(adminRes.statusCode, 405);
  assert.equal(adminRes.headers.Allow, 'POST');

  const aiRes = makeResponse();
  await aiRouter({ method: 'GET', query: { route: 'tutor' }, headers: {} }, aiRes);
  assert.equal(aiRes.statusCode, 405);
  assert.equal(aiRes.headers.Allow, 'POST');

  const unknownRes = makeResponse();
  await aiRouter({ method: 'POST', query: { route: 'unknown' } }, unknownRes);
  assert.equal(unknownRes.statusCode, 404);
});


test('learner account registration collects only minimum account details and does not grant financial aid', async () => {
  const source = await readFile(new URL('../src/components/LearnerAccessModal.tsx', import.meta.url), 'utf8');
  assert.ok(source.includes('authClient.signUp.email'));
  assert.ok(source.includes('authClient.signIn.email'));
  assert.ok(source.includes('name: name.trim()'));
  assert.ok(source.includes('email: normalizedEmail'));
  assert.ok(source.includes('privacyAccepted'));
  assert.doesNotMatch(source, /name=[\"'](?:nationalId|passportNumber|financialCategory)[\"']|Financial category|<select/i);
  assert.ok(source.includes('does not automatically enrol you in a paid course, approve financial assistance or issue a certificate'));
});


test('authenticated learner endpoints reject anonymous requests without caching responses', async () => {
  const handlers = [learnerMe, learnerEnrolments, learnerProgress, learnerAttempts];
  for (const handler of handlers) {
    const response: any = {
      statusCode: 200,
      headers: {} as Record<string, string>,
      body: undefined,
      setHeader(name: string, value: string) { this.headers[name] = value; return this; },
      status(code: number) { this.statusCode = code; return this; },
      json(value: unknown) { this.body = value; return this; },
    };
    await handler({ method: 'GET', headers: {} }, response);
    assert.equal(response.statusCode, 401);
    assert.match(response.headers['Cache-Control'] || '', /no-store/);
    assert.equal(response.headers['X-Content-Type-Options'], 'nosniff');
  }
});


test('TinyFish URL validation rejects local, private and IPv6 literal destinations', () => {
  for (const value of [
    'http://localhost',
    'http://service.local',
    'http://127.0.0.1',
    'http://2130706433',
    'http://10.0.0.8',
    'http://172.16.0.1',
    'http://192.168.1.1',
    'http://169.254.169.254',
    'http://[::1]',
    'http://[::ffff:127.0.0.1]',
    'file:///etc/passwd',
    'https://user:pass@example.com',
  ]) assert.equal(isPublicHttpUrl(value), false, value);
  assert.equal(isPublicHttpUrl('https://example.com/research'), true);
  assert.equal(isPublicHttpUrl('https://8.8.8.8/'), true);
});
