# CRIMIVEX Academy — Stage 2 Backend Setup

This stage connects the existing Vercel/Express application paths without replacing the Academy UI.

## Implemented backend

- Express/AI Studio and Vercel share the same serverless handlers; business logic is not forked.
- Learner APIs authenticate short-lived Neon Managed Auth JWTs and persist profiles, approved enrolments, lesson progress and server-scored assessment attempts.
- The learner schema is additive and is recorded in `database/migrations/002_academy_identity_and_progress.sql`.
- The administrator API supports protected login/logout, application review and five-role management. Role assignment writes the role and audit event in one SQL statement.
- The AI tutor, fictional case analysis, fictional interview role-play and synthetic case generation routes share one server-side Gemini helper and are disabled unless `CRIMIVEX_AI_ENABLED=true`.
- Application intake and sponsorship awards each have independent server-side feature gates.
- Quiz answer keys are server-side; the learner-facing catalogue does not expose the server answer-key module.
- GitHub Actions runs TypeScript, automated regression tests and the production build.

## Environment variables

Set values only in the relevant provider's encrypted environment-variable store. Never commit real values.

| Variable | Purpose | Current preview status |
|---|---|---|
| `DATABASE_URL` | Isolated Neon database connection | Configured for audit preview branch |
| `NEON_AUTH_BASE_URL` | Server-side Neon Auth endpoint | Configured for audit preview branch |
| `VITE_NEON_AUTH_URL` | Public Neon Auth endpoint for the browser | Configured and aligned with the same Auth branch |
| `CRIMIVEX_ADMIN_EMAIL` | Authorized administrator email | Not configured |
| `CRIMIVEX_ADMIN_PASSWORD_HASH` | bcrypt/scrypt password hash only | Not configured |
| `CRIMIVEX_SESSION_SECRET` | Random secret of at least 32 characters | Not configured |
| `GEMINI_API_KEY` | Server-side Gemini provider key | Not configured |
| `CRIMIVEX_AI_ENABLED` | Explicit AI kill switch | Must remain false until provider and access controls are approved |
| `CRIMIVEX_APPLICATION_INTAKE_ENABLED` | Public application intake kill switch | Must remain false pending privacy approval |
| `CRIMIVEX_SPONSORSHIP_AWARDS_ENABLED` | Award issuance kill switch | Must remain false pending funding and award-term approval |

The public auth URL is not a secret. All database credentials, admin password hashes, session secrets and provider keys are secrets and must never use a `VITE_` prefix.

## Connected Neon resources

The connected Neon project has an isolated preview branch named `preview/crimivex-audit-branding-dec-2026`. The branch contains the Neon Auth schema, Academy identity, enrolment, progress, assessment, role-audit and sponsorship tables. Migration 002 was applied to this isolated branch only. No production/default branch migration was performed.

Neon Auth email/password sign-in is enabled and new sign-ups are disabled pending privacy approval. The React client is wired to `@neon/auth` through `src/auth-client.ts`. The preview's public and server-side Auth URLs are aligned to the live branch endpoint; the stable Vercel branch alias has been added to the Auth trusted-domain allowlist.

The preview database has been inspected read-only. Do not use production learner or sponsor data as test data. Use synthetic accounts and records only.

## Runtime routing

The shared Express bridge registers health, sponsorship, administrator, learner and AI handlers before the Vite/static fallback. Vercel consolidates administrator and AI routes behind dispatchers to remain within the Hobby function-count limit.

Key routes include:
- `GET /api/health` and `GET /api/health?deep=1`
- `POST /api/admin/login`, `POST /api/admin/logout`
- `GET/PATCH /api/admin/applications`
- `GET/PATCH /api/admin/roles`
- `GET/POST /api/learner/me`
- `GET /api/learner/enrolments`
- `GET/PUT /api/learner/progress`
- `GET/POST /api/learner/assessments/attempts`
- `POST /api/ai/tutor`, `/api/ai/analyze-case`, `/api/ai/interrogate-suspect`, `/api/ai/generate-case`

## Security boundaries

- The process-local AI and administrator login throttles are best-effort safeguards, not shared platform-level rate limiting.
- Client-selected roles are not proof of authority; privileged APIs must authorize server-side.
- The role-management endpoint is implemented, but positive-path authenticated role assignment, concurrent update and complete five-role dashboard/API enforcement still require end-to-end tests.
- Unknown certificate IDs must remain unverified. Certificate issuance, revocation and public verification remain gated.
- A payment reference typed by a learner is not proof of payment. No checkout or payment status may be activated without provider-side verification.
- Sponsorship approval is not funding. Intake and awards remain disabled until privacy approval, eligibility rules, funding and written terms exist.

## Verification update — 13 December 2026

- PR #8's reviewed academic-quality, privacy, bounded AI-route and regression-test changes were merged into PR #6's existing audit branch. PR #6 remains open and draft against `main`.
- GitHub Actions on the resulting merge commit passed TypeScript, automated regression tests and the production build.
- A Vercel Preview deployment for the merged commit reached READY. A second preview build was started after correcting the public Auth URL so the browser bundle can consume the corrected value; runtime acceptance must be recorded against that second deployment before sign-in is claimed verified.
- The current preview variable inventory contains the database and Neon Auth settings only. Administrator secrets and the Gemini provider key are absent; administrator sign-in and live VERITAS/Gemini calls are therefore not yet verified.
- Passing CI and a READY deployment do not prove authenticated user journeys, certificate issuance, payment verification, privacy/legal approval or production readiness.

**Release decision: NOT READY FOR PRODUCTION.** Keep `main` and the production database untouched until authenticated end-to-end tests, admin secret provisioning, live AI provider verification (if enabled), mobile acceptance, privacy/legal review and the release checklist are complete.
