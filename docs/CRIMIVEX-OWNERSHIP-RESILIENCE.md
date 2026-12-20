# CRIMIVEX ownership and resilience standard

**Purpose:** Keep CRIMIVEX Academy operational while CRIMIVEX Technology builds an independent, portable delivery platform.

## Verified current position

- Academy source repository: `farahbata116-ux/crimivex-academy-app`.
- The repository is currently owned by a personal GitHub account and is public. It is not yet owned by a CRIMIVEX GitHub organization.
- Academy production is currently deployed through the Vercel project `crimivex-academy-app-hsdq` in a personal Vercel workspace.
- The latest inspected production deployment was READY on commit `aecbfc541bd85c2efc51785c038f296a167ede18`.
- Vercel preview deployments for the new Deploy branch returned `BUILD_FAILED: Resource provisioning failed`; GitHub Actions quality checks can still pass independently.
- CRIMIVEX Deploy is a control-plane and container foundation. It is not yet a live customer hosting platform.

## Ownership target

1. Establish a CRIMIVEX Technology GitHub organization under the founder's control.
2. Add at least two trusted organization owners where practical; protect recovery methods and enable strong account security.
3. Transfer the Academy repository only after the organization exists, the full repository backup is verified, and Vercel's Git integration has been checked for continuity.
4. Decide deliberately whether the source repository remains public or becomes private. Do not change visibility as a side effect of this engineering work.
5. Establish a CRIMIVEX-owned Vercel team/project only if the provider permits it and account ownership is verified. Until then, treat the existing Vercel workspace as an external hosting dependency, not as CRIMIVEX-owned infrastructure.

## Source-code resilience

- Keep `main` as the protected release baseline; develop in short-lived branches and review pull requests.
- Require passing Academy, Publisher and Deploy quality checks before merging.
- Maintain an encrypted repository mirror or Git bundle in a second provider/account. A second GitHub branch is not an independent backup.
- Store backup credentials only in a secret manager or repository secrets with least privilege; never commit tokens.
- Test restore by cloning the backup into a clean directory and comparing commit IDs and repository objects.
- Keep build artefacts separate from source code and retain immutable release commit IDs.

## Hosting resilience

- Keep the existing Academy production deployment unchanged until an alternate host passes acceptance.
- Use portable OCI/Docker packaging for CRIMIVEX-owned services; keep provider manifests separate from application code.
- Render free hosting is suitable for a demonstration and early integration only; it may sleep and is not a guaranteed always-on replacement.
- A second provider must have its own database connection, secrets, domain/TLS, health checks, logs, backups and rollback path.
- Never claim that CRIMIVEX Deploy hosts websites until a real isolated build worker, private artefact store, immutable deployment serving, domain/TLS automation and rollback are operational.
- Never route Academy production traffic to a new host until database parity, authentication, learner journeys and recovery have passed.

## Database and records protection

- Academy records remain under the Academy's authoritative database and migration process.
- CRIMIVEX Deploy must use a separate dedicated database and separate credentials.
- Never apply Deploy migrations to Academy production.
- Use non-owner runtime database roles without SUPERUSER or BYPASSRLS. Verify row-level security with the actual runtime role.
- Test backup restoration before migrations or cutovers. Do not treat archived Neon preview branches as the authoritative live database.
- Use synthetic records for acceptance tests; do not place real confidential forensic or learner information in external test services.

## Release and recovery order

1. Verify the existing production deployment and retain its rollback candidate.
2. Complete and merge the current-main Deploy foundation only after GitHub checks and security review pass.
3. Provision a dedicated Deploy database and trusted identity provider.
4. Deploy the container to an owner-authorized host, initially without customer build execution.
5. Verify liveness, database readiness, authentication, workspace isolation, audit logging and recovery.
6. Implement isolated build workers and private artefact storage.
7. Add domain/TLS, monitoring, backup, quotas and immutable rollback.
8. Test the complete pipeline using a non-sensitive sample repository.
9. Only then consider Academy or Publisher traffic migration, with an explicit rollback plan.

## Non-negotiable rule

A provider outage must not destroy source code, learner records, certificates or manuscripts. CRIMIVEX must be able to restore source from its independent backup, restore data from a tested database backup, and redeploy a verified release to a second compatible host.
