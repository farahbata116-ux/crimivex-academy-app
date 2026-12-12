# CRIMIVEX Academy — Stage 2 Backend Setup

This stage connects the existing Vercel/Express application paths without replacing the Academy UI.

## Changes in this stage

- Express/AI Studio now has a shared API bridge for the existing sponsorship and administrator handlers.
- The same handlers remain usable as Vercel Functions; business logic is not forked.
- AI request bodies receive basic shape/size checks and a process-local limit of 20 requests per minute per IP.
- A reviewed, versioned sponsorship schema is provided in `database/migrations/001_sponsorship.sql`.
- The sponsorship award table enforces ten numbered slots and one award per application at the database level.

## Required server environment

Set these values in the hosting provider's secret manager, never in source control:

- `DATABASE_URL`: already configured through the Vercel/Neon integration; keep it encrypted and do not copy it into source control.
- `CRIMIVEX_ADMIN_EMAIL`: authorized founder/admin email.
- `CRIMIVEX_ADMIN_PASSWORD_HASH`: currently needs a supported password hash (never store a plaintext password).
- `CRIMIVEX_SESSION_SECRET`: currently needs a securely generated value before the legacy HMAC administrator login can be used.
- `GEMINI_API_KEY`: required only for Gemini-powered educational AI features.

## Connected Neon resources

The Vercel project already has a Neon Marketplace database integration. The connected Neon project has a production `main` branch and an isolated `preview/audit/founder-access-publications` branch. Neon Managed Auth is enabled on both branches with email/password sign-up configured. The Vercel project already has an encrypted `DATABASE_URL`; do not replace it with a new database URL.

The preview/audit branch already contained the sponsorship tables and ten numbered award slots. A read-only inspection confirmed those tables were empty and the award slot constraint was present. The new learner schema in `database/migrations/002_academy_identity_and_progress.sql` has now been applied to the preview/audit branch only.

The production `main` database has not received migration 002. Keep that separation until the application code and migrations are reviewed and the pull request is approved.

Neon Auth is provisioned, but the Academy React application has not yet been wired to the `@neon/auth` client. Do not treat the existence of the `neon_auth` schema as proof that student sign-in, session restoration, or role authorization is complete.

## Database procedure

1. Create a database branch or disposable database for testing.
2. Verify a backup exists before any production migration.
3. Apply `database/migrations/001_sponsorship.sql` once.
4. Test application submission, administrator login, application review, and concurrent award attempts.
5. Only then configure the production `DATABASE_URL`.

The migration is additive and uses `IF NOT EXISTS`, but it is not a substitute for a backup and review. Existing schemas must be compared before applying.

## Runtime routing

The Express server imports `registerApiBridge` before the AI routes and before the Vite/static fallback. This supports:
- `POST /api/sponsorship`
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/applications`
- `PATCH /api/admin/applications`

Vercel continues to expose the corresponding files under `api/`.

## Security limits

The in-memory AI limiter is only a single-process safeguard. It resets when the process restarts and is not shared across serverless instances. Use a shared edge/WAF or shared rate-limit service before public production exposure. Do not regard it as a full DDoS or abuse-control solution.

## Still outstanding

This stage does not implement learner accounts, course-progress persistence, a complete five-role identity provider, certificate issuance, payment verification, or production database credentials. Those require separate reviewed work and live environment verification. Unknown certificate IDs must continue to remain unverified.
