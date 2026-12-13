# CRIMIVEX Academy — Netlify runtime

## Purpose

This adapter lets the existing CRIMIVEX Academy run on Netlify Server without
replacing the Academy, changing its course content, or creating a second
application. It reuses the existing Express API bridge and security middleware.

## Runtime wiring

- Frontend build: existing Vite production build in `dist/`.
- Backend: `netlify/server/index.ts`.
- API routing: existing `server/express-bridge.ts` and shared handlers.
- Defensive middleware: existing `lib/security-monitor.ts`.
- Configuration: `netlify.toml`, Node.js 24.
- Data: existing database integration and environment-variable contract;
  this adapter does not create a database or migrate production data.

Static files are served by the Netlify CDN first. Requests not satisfied by
static files reach the Express server. API handlers are registered before the
SPA fallback. Unknown API paths return JSON 404 responses rather than the
Academy HTML shell.

## Required setup by the account owner

1. Create or sign in to a Netlify account and authorize GitHub access.
2. Import `farahbata116-ux/crimivex-academy-app`.
3. Select this branch for the first isolated preview:
   `feature/crimivex-technology-netlify-runtime`.
4. Confirm the build command is `npm run build` and publish directory is
   `dist` (both are also declared in `netlify.toml`).
5. Configure only the required staging environment variables in Netlify's
   secret/environment settings. Never paste secrets into GitHub files, issues,
   pull requests or chat.
6. Deploy a Deploy Preview and verify login, role authorization, API routing,
   database connectivity, file handling and mobile rendering before any
   production cutover.

The required environment variables must be taken from the current
`.env.example` and the active deployment configuration. Do not copy production
secrets into a preview environment. Do not enable applicant intake, payments,
or production migrations as part of this hosting setup.

## Free-plan and Early Access caveats

Netlify Server is currently documented as Early Access. Free/Personal plans
are limited to one running server instance, and the server scales to zero when
idle. Free-plan credits have a hard monthly limit; exhausting credits can pause
projects. Server usage is metered, so "free" does not mean unlimited or
guaranteed zero-cost operation. The account owner must review current plan,
credit and usage terms before enabling the runtime.

## Release safeguards

- This adapter does not deploy itself and does not switch production traffic.
- A successful GitHub build is not proof of a live Netlify deployment.
- A preview must be created by an authorized Netlify account and tested.
- Production cutover requires a separate founder approval, backup and rollback
  plan, environment-variable review, database preflight and acceptance tests.
- Keep the existing Vercel project and production deployment unchanged until
  the Netlify preview has passed and the owner approves a migration.

## Official platform references

- Netlify Server setup: https://docs.netlify.com/build/server/get-started/
- Netlify Server configuration: https://docs.netlify.com/build/server/configuration/
- Netlify Server limits and Early Access: https://docs.netlify.com/build/server/
