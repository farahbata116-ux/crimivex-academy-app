# CRIMIVEX Deploy — Build worker security contract

This document is the required security boundary for a future worker implementation. The current API does not execute builds.

## Trusted control plane

The API authenticates users, verifies workspace membership, validates a build request against `build-policy.mjs`, and records a job. It must not run package-manager commands, unpack untrusted archives, or mount repositories into its own process/container.

## Worker lifecycle

1. A dedicated worker service claims one queued job using a short database lease and a privileged service identity unavailable to browsers.
2. The worker verifies the provider repository ID and immutable commit SHA against an owner-installed Git provider application.
3. It creates a fresh disposable sandbox for that one job.
4. It fetches only the requested commit using a short-lived, repository-scoped token.
5. It runs only a versioned build profile. User-provided shell commands and arbitrary Dockerfiles are not accepted in the first release.
6. Dependency installation and build scripts run without production environment secrets. Dependency downloads use a controlled egress proxy/allowlist.
7. The worker enforces CPU, memory, disk, process-count and wall-clock limits; the container runs non-root with no privileged mode, host network, Docker socket or host filesystem mounts.
8. The worker scans and validates output paths, file count and total size before uploading to a private artifact bucket.
9. It writes structured logs with secrets redacted, finalizes the job and destroys the sandbox and temporary credentials.
10. A separate serving layer publishes only a successful immutable artifact. Promotion to production requires an explicit authorized action and audit event.

## Non-negotiable controls

- No untrusted build code executes in the API server.
- No production secrets are exposed to install/build scripts.
- No tenant can read another tenant's logs, artifacts, deployments or environment variables.
- Never trust a branch name as an immutable build input; pin the commit SHA.
- Never expose object-store credentials or permanent Git provider tokens to browser clients.
- Job retries are bounded and idempotent. Expired leases are recoverable.
- Build artifacts are private until deployment publication succeeds.
- Production deployments have rollback to a previously verified immutable artifact.

## Not yet operational

The queue schema and request-validation contract are engineering foundations only. No worker fleet, container runtime, artifact bucket, GitHub App, domain router, TLS issuer or live hosting runtime is provisioned by this code. Do not display a deployment as live until the complete pipeline passes integration tests.
