# CRIMIVEX Technology ↔ Academy Integration Engineering Plan

**Status:** Phase 1 foundation — implementation branch  
**Academy repository:** `farahbata116-ux/crimivex-academy-app`  
**Production branch:** `main` (protected from direct integration edits)  
**Integration branch:** `engineering/crimivex-technology-integration-phase-1`

## Non-negotiable preservation rules

1. CRIMIVEX Academy remains the existing independent learning application. Do not replace, rebuild, rename, or duplicate it as part of integration.
2. Preserve existing course content, student records, assessments, certificates, forensic simulations, visual identity, and working routes.
3. No production data migration, destructive schema change, credential rotation, or production environment change without a tested rollback and explicit approval.
4. Never commit secrets. Only server-side environment variables may hold service credentials.
5. Do not send real confidential investigation, forensic, or personal data to external services. Use synthetic test records.
6. A configured environment variable is not proof that a service is connected. A service is marked healthy only after an authenticated end-to-end check.

## Target service boundaries

| Service | Responsibility | Integration contract |
|---|---|---|
| CRIMIHUB | Central entry point and service directory | Links to approved apps; SSO only after identity protocol and callback validation |
| CRIMICEL | API/integration orchestration | Versioned, authenticated service-to-service requests |
| CRIMIBASE | Neon Postgres, identity persistence, object storage references | Least-privilege database role; migrations; backups; audit trail |
| CRIMIFLARE | Edge security, DNS, rate limiting and request filtering | WAF/rate limits and verified origin configuration |
| CRIMIMAIL | Transactional email and delivery retry workflow | Server-side provider credentials, idempotency, delivery status and retry limits |
| CRIMIVEX Academy | Learning application and academic records | Remains authoritative for Academy-specific learning data unless an approved migration plan says otherwise |

## Six engineering phases

### Phase 1 — Baseline, source control and integration contract
- Record the existing production baseline and repository/branch.
- Create an isolated integration branch; do not write directly to `main`.
- Define service boundaries, environment variable names, health semantics, data ownership, security rules and rollback procedure.
- Add a configuration-readiness helper that reveals only whether a variable is present; never return secret values.
- Gate: baseline and integration contract reviewed; existing production remains unchanged.

### Phase 2 — CRIMIBASE foundation
- Verify the intended Neon project and branch with the owner.
- Confirm schema, connection method, backup/restore and least-privilege role.
- Add versioned, reversible migrations and connection health checks.
- Keep Academy records intact; do not merge unrelated Neon projects or archived branches.
- Gate: read-only connection check, migration dry-run, backup verification and rollback test pass.

### Phase 3 — CRIMIMAIL
- Define event contracts for registration, password reset, certificate issue and study-guide delivery.
- Add idempotency keys, bounded retries, dead-letter visibility and delivery audit records.
- Use test recipients and provider sandbox until verified.
- Gate: duplicate-event, provider-timeout, retry and suppression tests pass.

### Phase 4 — CRIMIFLARE and application security
- Inventory DNS and current Vercel origin before changing records.
- Configure TLS, security headers, bot/rate controls and API protections without blocking legitimate learners.
- Review session cookies, CSRF, CORS, input validation, logging and administrator access.
- Gate: security checks pass and rollback is documented.

### Phase 5 — CRIMIHUB and CRIMICEL
- Publish a service registry and health/status contract.
- Connect each service using explicit API contracts, service identity, timeouts and request IDs.
- Implement central login/SSO only after choosing and testing a supported identity protocol; do not share raw passwords or reuse Academy session cookies across apps.
- Gate: each service has authenticated contract tests and independent failure handling.

### Phase 6 — End-to-end verification and controlled release
- Test student, instructor, examiner, lab technician and administrator journeys.
- Test courses, assessments, certificate verification, records, email, AI endpoints, permissions, privacy and recovery.
- Run build/type/lint tests and deployment preview checks.
- Release through reviewed pull request and staged Vercel deployment; keep rollback to last known-good deployment.
- Gate: no critical/high unresolved findings, data backup confirmed, owner acceptance recorded.

## Proposed server-side configuration names

| Variable | Used by | Purpose |
|---|---|---|
| `CRIMIBASE_DATABASE_URL` | Academy server | Neon connection string |
| `CRIMIBASE_READONLY_DATABASE_URL` | Verification jobs | Optional read-only connection |
| `CRIMICEL_BASE_URL` | Academy server | Integration gateway URL |
| `CRIMICEL_SERVICE_TOKEN` | Academy server | Service-to-service credential |
| `CRIMIHUB_BASE_URL` | Academy frontend/server | Central portal URL |
| `CRIMIMAIL_API_URL` | Academy server | Transactional mail endpoint |
| `CRIMIMAIL_API_KEY` | Academy server | Mail provider/gateway credential |
| `CRIMIFLARE_SHARED_SECRET` | Edge/server integration | Signed origin assertion, only if required by selected design |

These are proposed names, not proof that the services exist or are configured. Do not add placeholder values to production. Keep existing `GEMINI_API_KEY` and Academy administrator secrets separate.

## Current verified baseline (18 December 2026)

- GitHub repository `farahbata116-ux/crimivex-academy-app` exists; default branch is `main`.
- Vercel has a linked Hobby project named `crimivex-academy-app-hsdq`.
- The Academy source includes an Express server, administrator session routes, AI endpoints, a TinyFish router, and a Neon serverless package dependency.
- Neon account lists three projects. One active project named `neon-coral-crystal` has a ready `main` branch and several preview branches. Two other listed projects have archived main branches.
- The actual Academy-to-Neon runtime connection, email delivery, edge protection, portal SSO and integration gateway are **not yet proven by this baseline**.
- The README describes Academy as an evolving independent educational prototype and states it is not TVETA-accredited or an operational forensic laboratory.

## Release and rollback rules

- No direct push to `main`; use pull requests.
- No automatic merge or production release solely because a preview build is green.
- Record the deployed commit and deployment URL for every release.
- If health checks, authentication, learner access or data integrity regress, roll back to the previous READY production deployment and investigate from logs.
