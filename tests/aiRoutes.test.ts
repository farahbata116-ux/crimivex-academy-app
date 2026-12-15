import test from 'node:test';
import assert from 'node:assert/strict';
import analyzeCase from '../server/handlers/ai/analyze-case';
import generateCase from '../server/handlers/ai/generate-case';
import interrogate from '../server/handlers/ai/interrogate-suspect';
import tutor from '../server/handlers/ai/tutor';
import sponsorship from '../api/sponsorship';
import adminApplications from '../server/handlers/admin/applications';
import adminLogin from '../server/handlers/admin/login';

function mockResponse() {
  const response: any = {
    statusCode: 200,
    headers: {} as Record<string, string>,
    body: undefined,
    setHeader(name: string, value: string) { this.headers[name] = value; return this; },
    status(code: number) { this.statusCode = code; return this; },
    json(value: unknown) { this.body = value; return this; }
  };
  return response;
}

test('AI serverless routes reject unsupported methods and disable caching', async () => {
  const handlers = [analyzeCase, generateCase, interrogate, tutor];
  for (const handler of handlers) {
    const res = mockResponse();
    await handler({ method: 'GET', body: {} }, res);
    assert.equal(res.statusCode, 405);
    assert.equal(res.headers['Cache-Control'], 'no-store');
    assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
  }
});

test('AI serverless routes return 503 while the provider gate is off', async () => {
  const previous = process.env.CRIMIVEX_AI_ENABLED;
  delete process.env.CRIMIVEX_AI_ENABLED;
  try {
    const cases = [
      [analyzeCase, { caseTitle: 'Synthetic case', question: 'What are the limitations?' }],
      [generateCase, { track: 'Digital evidence', difficulty: 'Beginner' }],
      [interrogate, { cadetQuestion: 'What did you observe?' }],
      [tutor, { topic: 'Criminology', question: 'Define victimology.' }]
    ] as const;

    for (const [handler, body] of cases) {
      const res = mockResponse();
      await handler({ method: 'POST', body }, res);
      assert.equal(res.statusCode, 503);
      assert.match(String(res.body?.error || ''), /disabled|not configured/i);
      assert.equal(res.headers['Cache-Control'], 'no-store');
    }
  } finally {
    if (previous === undefined) delete process.env.CRIMIVEX_AI_ENABLED;
    else process.env.CRIMIVEX_AI_ENABLED = previous;
  }
});

test('AI serverless routes validate required learner input', async () => {
  const previous = process.env.CRIMIVEX_AI_ENABLED;
  delete process.env.CRIMIVEX_AI_ENABLED;
  try {
    const cases = [
      [analyzeCase, {}],
      [interrogate, {}],
      [tutor, {}]
    ] as const;
    for (const [handler, body] of cases) {
      const res = mockResponse();
      await handler({ method: 'POST', body }, res);
      assert.equal(res.statusCode, 400);
    }
  } finally {
    if (previous === undefined) delete process.env.CRIMIVEX_AI_ENABLED;
    else process.env.CRIMIVEX_AI_ENABLED = previous;
  }
});

test('public sponsorship intake remains paused even when a database URL is present', async () => {
  const previousFlag = process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
  const previousDatabase = process.env.DATABASE_URL;
  delete process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
  process.env.DATABASE_URL = 'postgresql://test-only.invalid/test';
  try {
    const res = mockResponse();
    await sponsorship({ method: 'POST', body: {} }, res);
    assert.equal(res.statusCode, 503);
    assert.match(String(res.body?.error || ''), /intake is paused/i);
    assert.equal(res.headers['Cache-Control'], 'no-store');
  } finally {
    if (previousFlag === undefined) delete process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
    else process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED = previousFlag;
    if (previousDatabase === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = previousDatabase;
  }
});

test('public sponsorship intake remains paused by default', async () => {
  const previous = process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
  delete process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
  try {
    const res = mockResponse();
    await sponsorship({ method: 'POST', body: {} }, res);
    assert.equal(res.statusCode, 503);
    assert.equal(res.headers['Cache-Control'], 'no-store');
  } finally {
    if (previous === undefined) delete process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED;
    else process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED = previous;
  }
});

test('sponsorship application records cannot be read without an administrator session', async () => {
  const res = mockResponse();
  await adminApplications({ method: 'GET', headers: {} }, res);
  assert.equal(res.statusCode, 401);
  assert.equal(res.headers['Cache-Control'], 'no-store');
});

test('administrator sign-in throttles repeated failed attempts per warm function instance', async () => {
  const previousEmail = process.env.CRIMIVEX_ADMIN_EMAIL;
  const previousHash = process.env.CRIMIVEX_ADMIN_PASSWORD_HASH;
  process.env.CRIMIVEX_ADMIN_EMAIL = '';
  process.env.CRIMIVEX_ADMIN_PASSWORD_HASH = '';
  try {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const res = mockResponse();
      await adminLogin({ method: 'POST', headers: { 'x-forwarded-for': '203.0.113.91' }, body: { email: 'wrong@example.test', password: 'incorrect' } }, res);
      assert.equal(res.statusCode, 401);
    }
    const limited = mockResponse();
    await adminLogin({ method: 'POST', headers: { 'x-forwarded-for': '203.0.113.91' }, body: { email: 'wrong@example.test', password: 'incorrect' } }, limited);
    assert.equal(limited.statusCode, 429);
    assert.ok(limited.headers['Retry-After']);
  } finally {
    if (previousEmail === undefined) delete process.env.CRIMIVEX_ADMIN_EMAIL;
    else process.env.CRIMIVEX_ADMIN_EMAIL = previousEmail;
    if (previousHash === undefined) delete process.env.CRIMIVEX_ADMIN_PASSWORD_HASH;
    else process.env.CRIMIVEX_ADMIN_PASSWORD_HASH = previousHash;
  }
});
