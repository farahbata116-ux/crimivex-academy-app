import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { verify, sign, session } from '../api/_lib/admin';

const keys = ['CRIMIVEX_ADMIN_EMAIL', 'CRIMIVEX_ADMIN_PASSWORD_HASH', 'CRIMIVEX_SESSION_SECRET'] as const;
function restore(values: Record<string, string | undefined>) {
  for (const key of keys) {
    if (values[key] === undefined) delete process.env[key];
    else process.env[key] = values[key]!;
  }
}

test('administrator authentication rejects legacy fast SHA-256 password hashes', async () => {
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  const password = 'Example-Only-Not-A-Real-Credential';
  process.env.CRIMIVEX_ADMIN_EMAIL = 'admin@example.test';
  process.env.CRIMIVEX_ADMIN_PASSWORD_HASH = crypto.createHash('sha256').update(password).digest('hex');
  try {
    assert.equal(await verify('admin@example.test', password), false);
  } finally {
    restore(previous);
  }
});

test('administrator authentication accepts a configured bcrypt hash', async () => {
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  const password = 'Example-Only-Not-A-Real-Credential';
  process.env.CRIMIVEX_ADMIN_EMAIL = 'admin@example.test';
  process.env.CRIMIVEX_ADMIN_PASSWORD_HASH = await bcrypt.hash(password, 4);
  try {
    assert.equal(await verify('admin@example.test', password), true);
    assert.equal(await verify('other@example.test', password), false);
    assert.equal(await verify('admin@example.test', 'wrong-password'), false);
  } finally {
    restore(previous);
  }
});

test('administrator session signature is valid only with the configured secret and permitted email', () => {
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  process.env.CRIMIVEX_ADMIN_EMAIL = 'admin@example.test';
  process.env.CRIMIVEX_SESSION_SECRET = 'test-only-secret-with-at-least-32-characters';
  try {
    const token = sign('admin@example.test');
    assert.ok(session('crimivex_admin=' + token));
    process.env.CRIMIVEX_SESSION_SECRET = 'different-test-secret-with-at-least-32-characters';
    assert.equal(session('crimivex_admin=' + token), null);
  } finally {
    restore(previous);
  }
});
