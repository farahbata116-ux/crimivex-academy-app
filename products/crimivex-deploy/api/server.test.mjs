import test from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
delete process.env.CRIMIVEX_DEPLOY_DATABASE_URL;
delete process.env.CRIMIVEX_AUTH_ISSUER;
delete process.env.CRIMIVEX_AUTH_AUDIENCE;
delete process.env.CRIMIVEX_AUTH_JWKS_URL;

const { default: app } = await import('./server.mjs');
const server = app.listen(0);
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;

test('liveness remains available without optional control-plane services', async () => {
  const response = await fetch(`${baseUrl}/livez`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { service: 'CRIMIVEX Deploy', status: 'alive' });
});

test('readiness fails closed when database and trusted identity are not configured', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.status, 'setup_required');
  assert.equal(body.database, 'not_configured');
  assert.equal(body.authentication, 'not_configured');
  assert.equal(body.hosting, 'not_enabled');
});

test('project APIs remain unavailable until identity is configured', async () => {
  const response = await fetch(`${baseUrl}/v1/workspaces/00000000-0000-4000-8000-000000000001/projects`);
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /not configured/i);
});

test.after(async () => {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
});
