import assert from "node:assert/strict";
import * as bcrypt from "bcryptjs";
import { session, sign, verify } from "../api/_lib/admin";

async function main() {
  process.env.CRIMIVEX_ADMIN_EMAIL = "founder@example.test";
  process.env.CRIMIVEX_SESSION_SECRET = "crimivex-test-session-secret";
  process.env.CRIMIVEX_ADMIN_PASSWORD_HASH = bcrypt.hashSync("test-password", 4);

  assert.equal(await verify("founder@example.test", "test-password"), true);
  assert.equal(await verify("founder@example.test", "wrong-password"), false);
  assert.equal(await verify("other@example.test", "test-password"), false);

  const token = sign("founder@example.test");
  assert.equal(session(`crimivex_admin=${token}; Path=/; HttpOnly`)?.email, "founder@example.test");
  assert.equal(session([`crimivex_admin=${token}`])?.email, "founder@example.test");
  assert.equal(session(undefined), null);
  assert.equal(session("other_cookie=value"), null);
  process.stdout.write("Founder admin auth smoke test passed.\n");
}

main().catch((error) => {
  process.stderr.write(String(error) + "\n");
  process.exitCode = 1;
});
