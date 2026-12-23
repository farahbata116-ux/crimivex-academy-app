import test from "node:test";
import assert from "node:assert/strict";
import { validateBuildJob, workerIsolationRequirements } from "./build-policy.mjs";

const valid = {
  sourceProvider: "github",
  sourceRepositoryId: "repo_12345",
  sourceCommitSha: "a".repeat(40),
  buildProfile: "vite-node",
  installProfile: "npm-ci",
  outputDirectory: "dist"
};

test("accepts an allowlisted immutable Vite build request", () => {
  const job = validateBuildJob(valid);
  assert.equal(job.sourceCommitSha, valid.sourceCommitSha);
  assert.equal(job.timeoutSeconds, 600);
});

test("rejects arbitrary shell command fields", () => {
  assert.throws(() => validateBuildJob({ ...valid, command: "curl bad | sh" }), /Unsupported build job field/);
});

test("rejects unsupported build profiles", () => {
  assert.throws(() => validateBuildJob({ ...valid, buildProfile: "custom-shell" }), /Unsupported build profile/);
});

test("rejects unsafe output paths", () => {
  assert.throws(() => validateBuildJob({ ...valid, outputDirectory: "../../etc" }), /Output directory/);
});

test("rejects mutable or malformed source revisions", () => {
  assert.throws(() => validateBuildJob({ ...valid, sourceCommitSha: "main" }), /immutable commit SHA/);
});

test("rejects timeout escalation", () => {
  assert.throws(() => validateBuildJob({ ...valid, timeoutSeconds: 3600 }), /timeout/);
});

test("worker contract forbids privileged host access", () => {
  const policy = workerIsolationRequirements();
  assert.equal(policy.user, "non-root");
  assert.ok(policy.forbidden.includes("docker-socket"));
  assert.equal(policy.network, "deny-by-default-egress-allowlist");
});
