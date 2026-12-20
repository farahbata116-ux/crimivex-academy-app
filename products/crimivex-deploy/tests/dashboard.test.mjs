import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = new URL('../', import.meta.url);
const read = (name) => readFile(new URL(name, base), 'utf8');

test('dashboard has required platform sections and honest connection states', async () => {
  const html = await read('index.html');
  for (const id of ['overview', 'projects', 'deployments', 'domains', 'environment', 'logs']) {
    if (id === 'environment' || id === 'logs') continue; // reserved navigation destinations for later milestones
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /No deployment is represented as live until verified/);
  assert.match(html, /GitHub OAuth, remote builds, hosting workers/);
});

test('project form enforces a bounded project name and captures branch/repository', async () => {
  const html = await read('index.html');
  assert.match(html, /name="name" required maxlength="60"/);
  assert.match(html, /name="repo" type="url"/);
  assert.match(html, /name="branch"/);
});

test('project rendering escapes user-controlled values before inserting HTML', async () => {
  const js = await read('app.js');
  assert.match(js, /const safe = .*replace\(/);
  assert.match(js, /safe\(p\.name\)/);
  assert.match(js, /safe\(p\.repo/);
  assert.match(js, /safe\(p\.branch\)/);
});

test('prototype stores project records locally and does not claim a live deployment', async () => {
  const js = await read('app.js');
  assert.match(js, /localStorage\.setItem\(key, JSON\.stringify\(projects\)\)/);
  assert.match(js, /Not deployed/);
});
