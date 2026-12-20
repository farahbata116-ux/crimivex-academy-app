import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('./store.mjs', import.meta.url), 'utf8');

test('every data operation binds the verified user to transaction-local RLS context', () => {
  assert.equal((source.match(/sql\\.transaction\\(\\[/g) || []).length, 2);
  assert.equal((source.match(/set_config\\('request\\.jwt\\.claim\\.sub'/g) || []).length, 2);
  assert.ok(source.includes('const [, rows] = await sql.transaction'));
  assert.ok(source.includes(\"set_config('request.jwt.claim.sub', ${userId}, true)\"));
});

test('database operations remain parameterized and tenant scoped', () => {
  assert.ok(source.includes('WHERE p.workspace_id = ${workspaceId}::uuid'));
  assert.ok(source.includes('m.user_id = ${userId}::uuid'));
  assert.ok(source.includes(\"m.role IN ('owner', 'admin', 'developer')\"));
  assert.ok(source.includes('RETURNING id, name, repository_url'));
});
