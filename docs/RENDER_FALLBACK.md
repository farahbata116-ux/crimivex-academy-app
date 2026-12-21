# CRIMIVEX Academy — Render fallback

This repository includes an optional Render Blueprint in `render.yaml`. It is a fallback hosting path for the existing Express server, not a replacement for the current Vercel production project.

## Deployment

1. Sign in to Render and choose **New → Blueprint**.
2. Connect the existing GitHub repository `farahbata116-ux/crimivex-academy-app`.
3. Select the production branch `main` and allow Render to read `render.yaml`.
4. Before the first deploy, configure the required environment values in Render's dashboard:
   - `DATABASE_URL`
   - `SESSION_SECRET` (VERITAS AI rate-limit signing)
   - `CRIMIVEX_SESSION_SECRET` (administrator session-cookie signing)
   - `GEMINI_API_KEY`
   - `NEON_AUTH_JWKS_URL`
   - `VITE_NEON_AUTH_URL`
   - `CRIMIVEX_ADMIN_EMAIL`
   - `CRIMIVEX_ADMIN_PASSWORD_HASH`
5. Deploy and confirm the service health check at `/api/health`.

Never put environment values or password hashes in GitHub, source files, chat messages or the Blueprint.

## Limits and status

The Blueprint selects Render's free web-service plan. Free hosting has usage limits and may spin down after inactivity; cold starts are expected. It is **not** an unlimited or guaranteed-uptime hosting tier.

The service uses the same `server.ts` handlers as the Vercel deployment, including Academy account/role APIs, sponsorship administration, health and AI routes. A Render deployment is not created by merging this file; the owner must connect the Render account and provide the environment values in the dashboard.
