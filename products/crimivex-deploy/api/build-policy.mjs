const PROFILES = Object.freeze({
  "static-node": Object.freeze({ install: ["npm-ci", "pnpm-frozen", "yarn-immutable"], output: ["dist", "build", "public"], timeout: 600 }),
  "vite-node": Object.freeze({ install: ["npm-ci", "pnpm-frozen", "yarn-immutable"], output: ["dist"], timeout: 600 }),
  "nextjs-node": Object.freeze({ install: ["npm-ci", "pnpm-frozen", "yarn-immutable"], output: [".next"], timeout: 900 })
});

const SHA = /^[a-f0-9]{7,64}$/;
const REPOSITORY_ID = /^[A-Za-z0-9_.:-]{1,160}$/;

export function validateBuildJob(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Build job must be an object");
  }
  const allowed = new Set([
    "sourceProvider", "sourceRepositoryId", "sourceCommitSha",
    "buildProfile", "installProfile", "outputDirectory", "timeoutSeconds"
  ]);
  for (const key of Object.keys(input)) {
    if (!allowed.has(key)) throw new TypeError(`Unsupported build job field: ${key}`);
  }
  if (!["github", "gitlab", "bitbucket"].includes(input.sourceProvider)) {
    throw new TypeError("Unsupported source provider");
  }
  if (typeof input.sourceRepositoryId !== "string" || !REPOSITORY_ID.test(input.sourceRepositoryId)) {
    throw new TypeError("Invalid provider repository identifier");
  }
  if (typeof input.sourceCommitSha !== "string" || !SHA.test(input.sourceCommitSha)) {
    throw new TypeError("Invalid immutable commit SHA");
  }
  const profile = PROFILES[input.buildProfile];
  if (!profile) throw new TypeError("Unsupported build profile");
  if (!profile.install.includes(input.installProfile)) {
    throw new TypeError("Install profile is not permitted for this build profile");
  }
  if (!profile.output.includes(input.outputDirectory)) {
    throw new TypeError("Output directory is not permitted for this build profile");
  }
  const timeoutSeconds = input.timeoutSeconds ?? profile.timeout;
  if (!Number.isInteger(timeoutSeconds) || timeoutSeconds < 60 || timeoutSeconds > profile.timeout) {
    throw new TypeError("Build timeout exceeds the selected profile limit");
  }

  // Return a fresh allowlisted object; never pass caller-provided shell strings to a worker.
  return Object.freeze({
    sourceProvider: input.sourceProvider,
    sourceRepositoryId: input.sourceRepositoryId,
    sourceCommitSha: input.sourceCommitSha,
    buildProfile: input.buildProfile,
    installProfile: input.installProfile,
    outputDirectory: input.outputDirectory,
    timeoutSeconds
  });
}

export function workerIsolationRequirements() {
  return Object.freeze({
    execution: "disposable-ephemeral-container",
    user: "non-root",
    filesystem: "read-only-base-with-bounded-temporary-workspace",
    network: "deny-by-default-egress-allowlist",
    credentials: "short-lived-provider-token-scoped-to-one-repository-and-commit",
    secrets: "never-injected-during-dependency-install-or-untrusted-build-script",
    limits: Object.freeze({ cpu: "1-2 vCPU", memory: "2-4 GiB", disk: "10 GiB", processes: 128 }),
    forbidden: Object.freeze(["docker-socket", "host-network", "privileged-mode", "host-filesystem-mounts", "arbitrary-shell-command"])
  });
}
