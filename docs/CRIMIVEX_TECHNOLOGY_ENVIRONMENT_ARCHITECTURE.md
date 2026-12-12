# CRIMIVEX Technology — Environment Architecture

**Owner:** CRIMIVEX Technology  
**Connected Academy repository:** `farahbata116-ux/crimivex-academy-app`  
**Current Vercel project:** `crimivex-academy-app-hsdq`  
**Architecture status:** Defined in source control; environment provisioning and end-to-end isolation are not yet complete.

## 1. Purpose

CRIMIVEX Technology is the control and engineering owner for the environments used by CRIMIVEX Academy and its supporting services. GitHub, Vercel and Neon remain infrastructure providers; they do not replace CRIMIVEX Technology ownership.

The environment model must prevent development and testing from changing real learner, assessment, certificate or sponsorship records.

## 2. Environment model

| Environment | Purpose | Code source | Data source | Release rule |
|---|---|---|---|---|
| Development | Feature work and local debugging | Developer feature branches | Local or disposable development database | Never use production credentials or real learner data |
| Quality Assurance (QA) | Automated and manual regression, role and security tests | QA integration branch | Dedicated disposable QA database | Resettable test records only |
| Preview / Staging | Release-candidate and user-acceptance testing | Reviewed release-candidate branch | Dedicated isolated Neon branch | Must pass release checklist before approval |
| Production | Public Academy service | Approved protected production branch | Production database only | Founder approval required; no automatic promotion from preview |
| Recovery | Restore validation and incident recovery | Versioned source and infrastructure configuration | Isolated restore target / verified backups | Never use as a general test environment |

These are five distinct logical environments. They are not five already-provisioned services. Each becomes operational only after its provider resources, credentials, access controls, deployment and acceptance tests are verified.

## 3. Provider responsibilities

### GitHub — source and change control
- Keep feature, QA, staging and protected production code paths separate.
- Require automated checks before promotion.
- Record commit SHA, review, test evidence and release approval.
- Never commit credentials, database URLs, tokens or private learner data.

### Vercel / CRIMIFLARE — deployment and runtime
- Use separate Preview configurations for Development/QA/Staging as supported by the project and team plan.
- Keep Production environment variables and deployments isolated from Preview.
- Apply the least privilege needed for deployment and runtime.
- Use health checks, deployment logs and rollback records.
- Do not claim a release is live merely because a deployment is READY; verify the exact commit and live routes.

### Neon / CRIMIBASE — database and identity
- Use separate Neon branches/databases for Development, QA, Staging and Production.
- Use a dedicated least-privilege database role per environment where supported.
- Production credentials must never be copied into Preview or local development.
- Apply migrations to disposable environments first; inspect the SQL and verify backup/restore before production changes.
- Test learner isolation, audit records and role permissions using synthetic accounts.

### CRIMIMAIL — communications
- Use test recipients and non-production sender configuration outside Production.
- Do not send real learner or sponsor messages from QA.
- Verify sender identity, delivery, retries and suppression handling before production activation.

## 4. Naming and branch convention

Recommended Git branches:
- `feature/<short-purpose>` — individual changes.
- `qa/<release-or-cycle>` — integrated QA candidate.
- `staging/<release>` — release candidate.
- `main` — protected production source.

The existing `integration/quality-review-on-backend` branch remains the current integration workstream. Do not rename, delete or merge it as part of this architecture document. Establish new branch names only when the related workflow and branch protections are configured.

Recommended provider labels:
- `crimivex-development`
- `crimivex-qa`
- `crimivex-staging`
- `crimivex-production`
- `crimivex-recovery`

## 5. Environment-variable contract

Store values only in the relevant provider's encrypted environment-variable store or approved secret manager. This document records names and scope, never values.

Known application configuration names requiring environment-specific review:
- `DATABASE_URL`
- `NEON_AUTH_BASE_URL`
- `VITE_NEON_AUTH_URL`
- `CRIMIVEX_ADMIN_EMAIL`
- `CRIMIVEX_ADMIN_PASSWORD_HASH`
- `CRIMIVEX_SESSION_SECRET`
- `GEMINI_API_KEY`
- `APP_URL`
- `CRIMIVEX_AI_ENABLED`
- `CRIMIVEX_APPLICATION_INTAKE_ENABLED`
- `CRIMIVEX_SPONSORSHIP_AWARDS_ENABLED`

Rules:
1. Server secrets must never use a `VITE_` prefix or be bundled into browser code.
2. Public client configuration (such as a public auth URL) must contain no secret.
3. Use different credentials and signing secrets for each environment.
4. Feature flags default to disabled until the relevant service and authorization tests pass.
5. Do not create placeholder credentials and do not mark a variable configured merely because its name exists.
6. Check environment target and Git branch association before every deployment.

## 6. Observed configuration at the time this document was added

- The Vercel project `crimivex-academy-app-hsdq` is connected to the Academy repository.
- The Vercel project reports `live: false`; the latest observed deployment is READY but has no Production target.
- The latest observed READY deployment is commit `66ee4fc525f2172fc71688ab6adb6cf5a6f37523`, not the later health-check correction commit `9b1a823f97b708f0084fd70d850f725209251dfa`.
- A Preview database configuration was found associated with Git branch `crimivex-audit-branding-dec-2026`; it did not match the active integration branch `integration/quality-review-on-backend`.
- An earlier branch-specific Vercel environment query for `integration/quality-review-on-backend` returned no matching variables.
- The isolated Neon preview branch exists and migration 002 was applied there. This does not prove that every application environment is provisioned.
- The application database role inspected on the preview branch has broad table privileges, including DELETE on Academy and sponsorship tables. Least-privilege review is required before using this role for a shared or production environment.
- A successful GitHub CI run exists for commit `9b1a823f97b708f0084fd70d850f725209251dfa`; that is source validation, not live deployment validation.
- A Vercel deployment API quota response previously prevented a new deployment. Do not repeatedly retry deployment creation while quota-limited.

These observations are point-in-time evidence, not a claim that configuration remains unchanged. Re-check provider state before each environment change.

## 7. Provisioning sequence

1. Confirm the current Git branch, head SHA, PR base and protected production branch.
2. Inventory existing Vercel project settings and variable names without decrypting or printing values.
3. Inventory Neon projects, branches, database roles and grants without modifying production.
4. Map each environment to exactly one code source, Vercel target and isolated database.
5. Create missing non-production resources only after checking existing resources to avoid duplicates.
6. Add environment-specific credentials using secure provider configuration; never write secrets to Git.
7. Verify the application reads the correct database and auth endpoints in each environment.
8. Run health checks, authorization tests, learner-isolation tests and the regression suite.
9. Test backup restoration to an isolated recovery target.
10. Record evidence and obtain explicit founder approval before production deployment or migration.

## 8. Environment acceptance checklist

An environment is **Operational** only when all applicable checks pass:

- [ ] Correct source branch and immutable commit recorded.
- [ ] Correct Vercel project, deployment target and domain verified.
- [ ] Required variable names and targets verified; secret values never exposed.
- [ ] Database endpoint maps to the intended isolated Neon branch.
- [ ] Database role has only required privileges.
- [ ] Authentication and role authorization pass.
- [ ] Synthetic learner data cannot be read or changed across accounts.
- [ ] Health endpoint and deep database check pass.
- [ ] Logs contain no credentials or sensitive learner information.
- [ ] Backup and restore procedure is tested for environments requiring persistence.
- [ ] Rollback/recovery owner and procedure are documented.

## 9. Current implementation status

| Environment | Current evidence | Status |
|---|---|---|
| Development | No independently verified provider mapping recorded | Not provisioned/verified |
| QA | No dedicated QA deployment and database mapping verified | Not provisioned/verified |
| Preview / Staging | Vercel Preview variables are mapped to the integration branch and isolated Neon staging branch; deployment health still fails on the older deployed commit | Configuration provisioned; runtime not accepted |
| Production | Protected release path not approved; Vercel project reports live=false | Not released |
| Recovery | No tested restore target or restore evidence recorded | Not provisioned/verified |

## 10. Change and release authority

This architecture document does not authorize production changes. Do not merge to `main`, run production migrations, rotate production credentials, activate real email/payment workflows or promote a production deployment without explicit founder approval.

**Operating rule:** CRIMIVEX Technology owns environment design and controls. Provider evidence and passing acceptance tests determine whether an environment is operational.


## 11. Provisioning update — 12 December 2026

- Configured branch-scoped Vercel Preview variables for `integration/quality-review-on-backend`: encrypted `DATABASE_URL`, `NEON_AUTH_BASE_URL` and public `VITE_NEON_AUTH_URL`.
- The database endpoint uses the isolated Neon branch `preview/crimivex-audit-branding-dec-2026`, not the Neon default branch.
- Created the dedicated database role `crimivex_stage_app`, limited to the `public` schema with read/write access. A read-only connection check confirmed it can see the learner identity/progress tables and cannot use the `neon_auth` schema directly.
- Neon Auth email/password sign-in is enabled; public sign-up remains disabled. No test user was created.
- GitHub Actions for documentation commit `cab2053e142d664bb415de6eacedbcaa47488df4` completed successfully.
- The existing Vercel READY deployment still returns HTTP 500 `FUNCTION_INVOCATION_FAILED` on `/api/health` and `/api/health?deep=1`. It is not the current integration commit, so this is not evidence that the new branch configuration has been deployed or tested.
- Development and QA remain unprovisioned. Separate Neon branches must not be cloned from a database containing personal or learner data until a synthetic-data baseline or sanitisation procedure is in place.

**Status:** Staging configuration connected; application runtime and deployment acceptance not yet passed. Production remains untouched.
