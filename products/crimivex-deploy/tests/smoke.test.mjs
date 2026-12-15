import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (name) => readFile(new URL(name, root), 'utf8');

test('dashboard exposes the core deployment areas', async () => {
  const html = await read('index.html');
  for (const id of ['overview', 'projects', 'deployments', 'domains', 'environment', 'logs']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test('project registration has bounded required inputs', async () => {
  const html = await read('index.html');
  assert.match(html, /name="name" required maxlength="60"/);
  assert.match(html, /name="branch"[^>]*maxlength="80"/);
  assert.match(html, /name="repo" type="url"/);
});

test('project rendering escapes user-controlled text', async () => {
  const js = await read('app.js');
  assert.match(js, /const safe = \(value\) => String\(value \?\? ''\)\.replace/);
  assert.match(js, /safe\(p\.name\)/);
  assert.match(js, /safe\(p\.repo/);
  assert.match(js, /safe\(p\.branch\)/);
  assert.match(js, /safe\(p\.framework\)/);
});

test('prototype labels local persistence and does not claim live deployment', async () => {
  const html = await read('index.html');
  const js = await read('app.js');
  const docs = await read('README.md');
  assert.match(js, /localStorage/);
  assert.match(html, /Deployment engine not connected/);
  assert.match(html, /does not connect a repository or deploy code/);
  assert.match(docs, /browser localStorage only/);\n  assert.match(docs, /not yet operational/);\n  assert.match(docs, /Never apply them to the Academy production database/);
});

test('frontend contains no embedded credentials or provider tokens', async () => {
  const js = await read('app.js');
  const html = await read('index.html');
  const suspicious = /(gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----)/;
  assert.doesNotMatch(js, suspicious);
  assert.doesNotMatch(html, suspicious);
});

test('database draft defines tenant boundaries and encrypted secret storage', async () => {
  const sql = await read('database/001_control_plane.sql');
  for (const table of ['workspaces', 'workspace_members', 'projects', 'deployments', 'build_logs', 'domains', 'environment_secrets', 'audit_events']) {
    assert.ok(sql.includes('CREATE TABLE IF NOT EXISTS crimivex_deploy.' + table));
  }
  assert.match(sql, /ENABLE ROW LEVEL SECURITY/);
  assert.match(sql, /is_workspace_member/);
  assert.match(sql, /is_workspace_editor/);
  assert.match(sql, /secrets_workspace_read ON crimivex_deploy.environment_secrets/);
  assert.ok(sql.includes('AS $function$'));
  assert.match(sql, /ciphertext bytea NOT NULL/);
  assert.match(sql, /Never run this against the CRIMIVEX Academy production database/);
  assert.doesNotMatch(sql, /CREATE ROLE|ALTER ROLE|DROP DATABASE|TRUNCATE /i);
});

test('backend API fails closed without trusted identity configuration', async () => {
  const auth = await read('api/auth.mjs');
  const server = await read('api/server.mjs');
  assert.match(auth, /CRIMIVEX_AUTH_ISSUER/);
  assert.match(auth, /CRIMIVEX_AUTH_AUDIENCE/);
  assert.match(auth, /CRIMIVEX_AUTH_JWKS_URL/);
  assert.match(auth, /jwtVerify/);
  assert.match(auth, /algorithms: \['RS256', 'ES256', 'EdDSA'\]/);
  assert.match(server, /app\.use\('\/v1', requirePrincipal\)/);
  assert.match(auth, /Authentication provider is not configured/);
  assert.doesNotMatch(auth, /x-user-id|x-user-role|x-forwarded-user/i);
});

test('backend uses parameterised SQL and tenant-scoped membership checks', async () => {
  const store = await read('api/store.mjs');
  assert.match(store, /@neondatabase\/serverless/);
  assert.match(store, /workspace_members/);
  assert.match(store, /role IN \('owner', 'admin', 'developer'\)/);
  assert.match(store, /\$\{workspaceId\}/);
  assert.match(store, /\$\{userId\}/);
  assert.doesNotMatch(store, /\$\{input\.name\}.*\+|SELECT .*\+ input/i);
});

test('API runtime dependencies are isolated inside the product', async () => {
  const manifest = JSON.parse(await read('api/package.json'));
  assert.equal(manifest.private, true);
  assert.ok(manifest.dependencies.jose);
  assert.ok(manifest.dependencies.express);
  assert.ok(manifest.dependencies['@neondatabase/serverless']);
});
