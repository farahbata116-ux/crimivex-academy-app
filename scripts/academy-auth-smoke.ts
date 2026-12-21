import assert from "node:assert/strict";
import { getAcademyAuthUser } from "../api/_lib/auth";

async function main() {
  process.env.NEON_AUTH_JWKS_URL = "https://invalid.example/.well-known/jwks.json";
  assert.equal(await getAcademyAuthUser({ headers: {} }), null);
  assert.equal(await getAcademyAuthUser({ headers: { authorization: "Basic not-a-token" } }), null);
  assert.equal(await getAcademyAuthUser({ headers: { authorization: "Bearer malformed-token" } }), null);
  process.stdout.write("Academy authentication smoke test passed.\n");
}

main().catch((error) => {
  process.stderr.write(String(error) + "\n");
  process.exitCode = 1;
});
