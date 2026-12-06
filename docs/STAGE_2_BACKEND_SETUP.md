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

- `DATABASE_URL`: pooled Postgres connection string.
- `CRIMIVEX_ADMIN_EMAIL`: authorized founder/admin email.
- `CRIMIVEX_ADMIN_PASSWORD_HASH`: bcrypt or supported scrypt hash (do not store a plaintext password).
- `CRIMIVEX_SESSION_SECRET`: long random secret used to sign administrator sessions.
- `GEMINI_API_KEY`: required only for Gemini-powered educational AI features.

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
