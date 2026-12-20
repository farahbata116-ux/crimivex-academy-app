import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const homepage = await readFile(new URL('../src/components/PublicHomepageView.tsx', import.meta.url), 'utf8');
const security = await readFile(new URL('../src/components/SecurityPrivacyView.tsx', import.meta.url), 'utf8');

test('homepage does not claim an active public certificate verification ledger', () => {
  assert.doesNotMatch(homepage, /Public QR verification ledger preventing transcript fraud/i);
  assert.doesNotMatch(homepage, /cryptographic hashes for instant employer verification/i);
  assert.match(homepage, /Public certificate verification is not yet connected/i);
});

test('security preview does not claim unsupported active controls', () => {
  assert.doesNotMatch(security, /BACKUP ENGINE: ACTIVE/i);
  assert.doesNotMatch(security, /hashed SHA-256 storage/i);
  assert.doesNotMatch(security, /10,000\+/);
  assert.match(security, /No password-reset email was sent/i);
  assert.match(security, /not saved or transmitted/i);
});
