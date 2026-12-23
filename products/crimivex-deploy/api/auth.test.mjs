import test from 'node:test';
import assert from 'node:assert/strict';
import { isUuidSubject } from './auth.mjs';

test('accepts canonical UUID identity subjects', () => {
  assert.equal(isUuidSubject('8a7e6c10-5c3a-4e2f-9d8b-1234567890ab'), true);
});

test('rejects non-UUID identity subjects before database access', () => {
  for (const value of ['', '12345', 'admin', 'user@example.com', null, 42]) {
    assert.equal(isUuidSubject(value), false);
  }
});
