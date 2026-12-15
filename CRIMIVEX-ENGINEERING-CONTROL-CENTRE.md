# CRIMIVEX Technology — Engineering Control Centre

**Document status:** Initial control register  
**Repository:** `farahbata116-ux/crimivex-academy-app`  
**Working branch:** `integration/quality-review-on-backend`  
**Control principle:** Identify → Assign → Solve → Test → Verify → Close

## 1. Purpose and authority

This register assigns every currently identified engineering workstream to a CRIMIVEX Technology component. It is the working control document for resolving defects, missing configuration, integration work and release gates.

This document does not claim that CRIMIBASE, CRIMIFLARE or CRIMIMAIL are already deployed as independent production services. They are the designated engineering components and ownership boundaries. Implementation evidence must be attached before any item is marked resolved.

## 2. Non-negotiable engineering safeguards

- Preserve the existing CRIMIVEX Academy; do not rebuild or duplicate it.
- Preserve existing courses, learner records, dashboards, assessments, certificates and integrations.
- Work on the isolated integration branch until reconciliation and release gates pass.
- Do not merge to `main`, run production migrations, activate payments or deploy production without explicit release approval.
- Never invent credentials, environment configuration, test results, users, certificates, partnerships or deployments.
- Do not close a task because code was written. Close it only when its acceptance criteria pass and evidence is recorded.
- Keep secrets out of source control, logs and this register.

## 3. Status definitions

| Status | Meaning | Required next action |
|---|---|---|
| PROBLEM | A reproducible defect or unsafe implementation exists | Record reproduction, root cause, fix and regression test |
| PENDING | A specific dependency, decision, credential or external configuration is missing | Name the exact dependency, owner and safe workaround |
| QUEUED | Work is understood but awaits a named prerequisite or priority slot | Record prerequisite and execution order |
| IN PROGRESS | A change is actively being implemented | Record branch, commit and test plan |
| VERIFY | Implementation exists; acceptance evidence is incomplete | Run the specified test and attach its result |
| RESOLVED | Acceptance criteria passed with evidence | Record evidence link and closure date |
| BLOCKED EXTERNAL | Only an external account owner/provider can perform the next step | State exact action required; do not disguise as an engineering defect |

No task may remain in PROBLEM, PENDING or QUEUED without a root cause/dependency, responsible component, solution and next action.

## 4. Current evidence baseline

Last recorded GitHub state checked for this register:

- Integration branch: `integration/quality-review-on-backend`
- Branch head: `61766e9915cf2058a690fd214f12f4cf166e1561`
- Pull request: #8, open and draft, targeting `audit/founder-access-publications`
- Recorded Actions run: [48913233592](https://github.com/farahbata116-ux/crimivex-academy-app/actions/runs/48913233592), conclusion `success`
- Reported checks in that run: `npm ci`, TypeScript check, 14 automated tests and Vite production build.
- `main` was not changed by the documented integration work.
- The CI result proves the configured automated checks passed; it does not prove complete live user journeys, external database configuration or production readiness.

## 5. Engineering resolution register

| ID | Work item / observed gap | Owner component | Status | Engineering solution | Acceptance evidence required |
|---|---|---|---|---|---|
| CVX-ENG-001 | PR #4/#6/#8 overlapping changes are not fully reconciled | Technology Engineering | VERIFY | Compare each overlapping file against both source branches; select a single intended implementation; preserve unique functionality; document every hold/rejection | File-by-file reconciliation matrix, reviewed diff, CI green |
| CVX-DATA-001 | Live database connection, schema and environment configuration not verified | CRIMIBASE | PENDING | Inventory required schema and variables; create isolated staging branch/database; validate connection without exposing secrets; run additive migrations only after preflight and backup | Successful staging connection, migration/preflight output, backup and restore evidence |
| CVX-IAM-001 | Five-role permissions and learner data isolation not proven end-to-end | CRIMIBASE + CRIMIFLARE | VERIFY | Define server-side permission matrix for Student, Instructor, Examiner, Lab Technician and Administrator; enforce ownership checks on every protected API | Positive and negative API tests for every role; cross-student access denied |
| CVX-LEARN-001 | Full student journey not proven | CRIMIVEX Academy | VERIFY | Test registration, authentication, enrolment, lesson completion, quiz attempt, 80% pass rule and progress persistence | Browser/API journey tests with test accounts and persisted staging records |
| CVX-CERT-001 | Certificate issue, verification and revocation lifecycle not proven | CRIMIVEX Academy + CRIMIBASE | VERIFY | Implement/verify unique certificate identifiers, authorized issuance, public verification with minimal disclosure, revocation and immutable audit history | Issue → verify → revoke → verify-revoked tests; historical record preserved |
| CVX-SPON-001 | Sponsorship and payment/approval transactions not proven | CRIMIVEX Academy + CRIMIBASE | VERIFY | Validate application states, role permissions, idempotency, transaction consistency and rollback; keep payment activation disabled until provider configuration and tests pass | Duplicate-submit, unauthorized approval, failure and rollback tests |
| CVX-SEC-001 | Admin login protections require deeper review; in-memory rate limit is not distributed | CRIMIFLARE | PROBLEM | Verify signing/verification helper and cookie lifecycle; replace instance-local throttling with a shared store or trusted platform rate limiter; do not trust arbitrary forwarded-IP headers | Auth/session tests, multi-instance rate-limit test, cookie/security-header checks |
| CVX-MAIL-001 | End-to-end email delivery is not evidenced | CRIMIMAIL | PENDING | Select/configure a provider only when account access and credentials are available; implement verified sender, templates, retries and delivery/error logging without logging secrets | Staging verification, password reset and notification delivery evidence |
| CVX-PUB-001 | Publisher operational workflows not proven | CRIMIVEX Publisher | QUEUED | Specify content model, roles, draft/review/approve/publish lifecycle, versioning, storage and multilingual metadata; integrate without replacing Academy content | Author/reviewer/admin workflow tests; document version and access checks |
| CVX-AI-001 | VERITAS AI live backend and authorization require verification | VERITAS AI | VERIFY | Verify server-side provider configuration, bounded educational routes, input/output handling, authorization, rate limits and unavailable-provider behavior | Staging API tests; unauthorized request denied; no secret exposed to browser |
| CVX-EVD-001 | Evidence Ledger integrity and access workflows require verification | Evidence Ledger + CRIMIBASE | VERIFY | Define record schema, cryptographic hash generation/verification, append-only audit events, access controls and retention; clearly distinguish integrity checks from proof of authenticity | Tamper-detection tests, audit trail tests, role-based access tests |
| CVX-OPS-001 | Staging deployment, secrets, monitoring and rollback not verified | Technology Operations + CRIMIFLARE | PENDING | Identify actual hosting project and owner access; configure staging-only environment variables; deploy preview; exercise health checks, logs, backup and rollback | Preview URL, successful health check, redacted configuration checklist, rollback test |
| CVX-QA-001 | Current automated CI is green, but broader coverage is limited | Technology Engineering | IN PROGRESS | Expand tests to authorization, learner journeys, certificates, sponsorship, AI and evidence workflows; add accessibility/mobile checks | CI report with named test suites and results; no unresolved critical/high defects |
| CVX-DEV-001 | Developer portal was not present as a navigable Academy page | Technology Engineering + CRIMIVEX Technology | VERIFY | Add a Developer navigation route documenting the component architecture, engineering lifecycle, safe developer rules and repository documentation without exposing secrets or private records | TypeScript, regression and production build pass; page route visible and links reviewed |
| CVX-PRIV-001 | Previous Security & Backup screen contained local simulations and unsupported claims about hashing, encryption, backups, uptime, consent persistence and live monitoring | CRIMIFLARE + CRIMIBASE + Academy | VERIFY | Replace simulated controls and unverified claims with transparent security/privacy disclosures; define role enforcement, defensive cyber scope, lawful investigation rules, data minimisation, consent, user rights, retention and backup evidence requirements | Review UI and content; test build; separately verify actual backend controls before claiming operational compliance |

## 6. Execution order and dependencies

1. **CVX-ENG-001:** Complete branch and file reconciliation first. Do not merge.
2. **CVX-SEC-001 and CVX-DATA-001:** Review authentication and establish isolated staging database/configuration.
3. **CVX-IAM-001:** Prove the five-role permission matrix and student data separation.
4. **CVX-LEARN-001, CVX-CERT-001 and CVX-SPON-001:** Verify core Academy journeys.
5. **CVX-AI-001 and CVX-EVD-001:** Verify AI and evidence services against the secured identity/data foundation.
6. **CVX-MAIL-001 and CVX-PUB-001:** Complete external communications and publishing workflows.
7. **CVX-QA-001 and CVX-OPS-001:** Complete regression, mobile/accessibility, staging and rollback evidence.
8. Submit a release report for founder approval. Production release is a separate approval gate.

## 7. Required task update format

Every implementation update must use this structure:

- **ID:**
- **Component owner:**
- **Previous status:**
- **Root cause / dependency:**
- **Change made:**
- **Files / infrastructure affected:**
- **Commit / PR:**
- **Tests executed:**
- **Evidence link:**
- **Acceptance result:**
- **New status:**
- **Next action (if not resolved):**

## 8. Release gate

Release is not approved until:
- PR overlaps are reconciled and reviewed.
- All critical/high security defects are resolved.
- Five-role authorization and student data isolation pass.
- Student, certificate and sponsorship journeys pass in staging.
- Database migrations are reviewed, additive and backed up.
- AI and Evidence Ledger controls pass.
- Mobile/accessibility and operational checks pass.
- Monitoring, backup and rollback are demonstrated.
- Founder explicitly approves production release.

**Operating principle: CRIMIVEX Technology owns the resolution process; evidence owns the completion claim.**


## 9. Developer portal and security/privacy correction

The integration branch now includes a navigable Developer page and a rewritten Security & Privacy page. The Developer page documents the CRIMIVEX component boundaries, developer security rules and release lifecycle. The Security & Privacy page explicitly distinguishes required controls from verified live capabilities and removes local-demo actions and unsupported operational claims (including claims of SHA-256 password storage, automatic backups, AES-256 backup encryption, a 15-minute recovery target, real-time audit collection, measured uptime and concurrent-user capacity).

The revised policy direction includes the user's requested defensive capabilities (malware prevention/quarantine, anti-tracking awareness, endpoint and network defence, monitoring and incident response) and authorised digital investigation only. No covert access to another person's device, account, communications or network is permitted. Evidence records must document authority, scope, investigator, timestamps, hashes, methods, findings and review. A cryptographic hash is an integrity check, not proof of authenticity.

Privacy requirements include purpose limitation, data minimisation, sensitive-document restrictions, separate optional consent, access/correction/export/deletion request handling, retention rules, processor/recipient transparency and incident handling. The public notice must not claim encryption, external sharing, payment validation or legal approval until verified. Final legal notice requires review against applicable Kenyan data-protection requirements.

The Developer and Security & Privacy UI changes passed the recorded CI run for commit `d6e62ce8172b48484db244bd375d6fc2821984f1` (TypeScript, tests and production build). The subsequent workflow-trigger edit is commit-specific and still requires its own CI evidence. No production security certification, live backup, live audit service, antivirus installation or privacy-rights backend is claimed by this UI work.


## 10. Vercel Hobby function-count remediation

The prior preview failed because 14 serverless API entrypoints exceeded the Hobby limit of 12. The code now consolidates administrator and AI endpoints into two dispatcher functions, leaving 8 deployable API functions. Individual handler logic is retained in `server/handlers` and shared with the Express runtime. Vercel rewrites preserve the existing public API paths. Regression tests cover dispatch and method guards.

## 11. Isolated Neon preview migration evidence

Migration 002 preflight passed against the Neon branch `preview/crimivex-audit-branding-dec-2026`. The additive learner identity/progress schema was applied only to that isolated preview branch. Verified tables: `academy_user_roles`, `academy_profiles`, `academy_enrolments`, `academy_lesson_progress`, `academy_assessment_attempts`, and `academy_role_audit`. The protected/default production branch was not migrated.

## 12. Latest verification and deployment findings

- Integration head `3724f36ee17c8d1933c4cba2fc530c226c0794b9` passed GitHub Actions TypeScript, automated regression tests and production build checks.
- Current API function entrypoints: 8; Vercel Hobby limit: 12. Admin and AI route consolidation is committed and tested.
- Neon preview branch `preview/crimivex-audit-branding-dec-2026`: migration 002 is applied and six new learner tables are verified. Neon Auth new sign-ups are disabled pending privacy approval; sign-in remains enabled.
- The first Vercel deployment attempt was against the earlier 14-function commit and failed the Hobby plan function-count limit. The retry after consolidation was rejected by Vercel's 100-deployments-per-day API quota (HTTP 402; retry after 24 hours). The plan was not upgraded.
- The production alias still points at the older `main` deployment, commit `c167918f8596fd3276daa28adc8f5e8fe35d2b42`. It serves the starter HTML title and has no `/api/health` function. This is not the integration release candidate.
- No merge to main, production migration or production deployment has occurred.


## 13. CRIMIVEX Technology environment ownership

The environment architecture is now recorded in [docs/CRIMIVEX_TECHNOLOGY_ENVIRONMENT_ARCHITECTURE.md](docs/CRIMIVEX_TECHNOLOGY_ENVIRONMENT_ARCHITECTURE.md). CRIMIVEX Technology is the owner of the environment model and operating controls; GitHub, Vercel and Neon remain the connected infrastructure providers.

The five logical environments are Development, QA, Preview/Staging, Production and Recovery. This is an approved architecture definition, not a claim that all five environments have been provisioned.

### Live configuration findings to resolve

- The Vercel project `crimivex-academy-app-hsdq` reports `live: false`.
- The latest observed READY deployment points to commit `66ee4fc525f2172fc71688ab6adb6cf5a6f37523`; the health-check correction commit `9b1a823f97b708f0084fd70d850f725209251dfa` is newer and is not yet evidenced as deployed.
- Preview database variables were found associated with `crimivex-audit-branding-dec-2026`, not the active `integration/quality-review-on-backend` branch. The branch-filtered environment query for the integration branch returned no variables.
- The isolated Neon preview branch has migration 002 applied. The inspected `crimivex_app` role has 11 DELETE grants across Academy and sponsorship tables; do not revoke permissions blindly. Map application SQL operations first, then create/test a least-privilege role on the isolated preview branch.
- The last observed Vercel deployment API quota rejection prevents relying on manual deployment creation until quota availability is rechecked.

### Next execution order

1. Reconcile the Vercel Preview variable-to-branch mapping without decrypting or exposing any secret.
2. Confirm the intended Neon branch and database role for integration/QA; test a least-privilege role on isolated preview only.
3. Deploy the current integration head through the connected GitHub-to-Vercel workflow when quota permits; verify the exact commit and both `/api/health` and `/api/health?deep=1`.
4. Provision and accept Development, QA and Staging separately; preserve Production and Recovery as protected until their controls and restore tests are evidenced.
5. Update this register only with commit-linked and provider-backed evidence. No production release is authorized by this documentation change.


## 14. Staging environment provisioning — 12 December 2026

- **Component owner:** CRIMIBASE + CRIMIFLARE
- **Previous status:** CVX-DATA-001 PENDING; CVX-OPS-001 PENDING
- **Root cause / dependency:** Vercel Preview environment variables were attached to a different Git branch; the integration branch had no matching DB/Auth variables.
- **Change made:** Added branch-scoped Preview `DATABASE_URL` (encrypted), `NEON_AUTH_BASE_URL` and `VITE_NEON_AUTH_URL` for `integration/quality-review-on-backend`. The DB points to the isolated Neon preview branch `preview/crimivex-audit-branding-dec-2026`. Created `crimivex_stage_app` with read/write access limited to `public`; verified a read-only SQL connection and access to learner identity/progress tables, with no `neon_auth` schema access.
- **Files / infrastructure affected:** Vercel Preview env configuration; Neon preview branch role; environment architecture document.
- **Commit / PR:** Documentation updates follow this entry; PR #8 remains unmerged.
- **Tests executed:** Neon connection identity/schema visibility check; Vercel branch-scoped variable inventory; GitHub Actions on `cab2053e142d664bb415de6eacedbcaa47488df4` passed.
- **Evidence link:** [Environment architecture](docs/CRIMIVEX_TECHNOLOGY_ENVIRONMENT_ARCHITECTURE.md); [GitHub commit](https://github.com/farahbata116-ux/crimivex-academy-app/commit/cab2053e142d664bb415de6eacedbcaa47488df4).
- **Acceptance result:** Configuration and database connectivity passed. Live application health did not pass: the available READY deployment is from older commit `66ee4fc525f2172fc71688ab6adb6cf5a6f37523` and returns HTTP 500 `FUNCTION_INVOCATION_FAILED` on both health routes.
- **New status:** CVX-DATA-001 — VERIFY (staging connection configured; runtime/migration acceptance incomplete). CVX-OPS-001 — IN PROGRESS (branch config connected; deployment and health check blocked).
- **Next action:** Deploy the current integration commit after Vercel deployment quota permits; verify health routes against that exact commit. Create Development and QA only from a sanitised synthetic-data baseline.

Production variables, production database and `main` were not changed.
