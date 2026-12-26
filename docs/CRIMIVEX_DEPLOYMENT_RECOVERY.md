# CRIMIVEX Technology Deployment & Recovery

This is the project-owned operational runbook for the existing CRIMIVEX Academy application. It supplements Render, GitHub and Neon; it does not replace those providers.

## Components

- **CRIMIDEV** — repeatable build and configuration diagnostics.
- **CRIMIFLARE** — edge security, DNS/TLS and rate-limit policy; security changes remain separate from deployment recovery.
- **CRIMIFIX** — reviewed, reversible fixes. No automatic destructive changes.
- **CRIMIWATCH** — HTTP and read-only database health probes.
- **CRIMIBACKUP** — backup/restore procedures and recovery checkpoints.
- **CRIMICONTROL** — Founder-facing operational status and approval record.

## Health endpoint

The Express server and Vercel serverless route now share `api/health.ts`.

- `GET /api/health`: confirms the application process responds and reports whether `DATABASE_URL` is configured.
- `GET /api/health?deep=1`: performs only `SELECT 1` against Neon. It does not read or modify Academy records.
- A failed deep check returns HTTP 503 with a generic status. Credentials and connection strings are never returned.

Configure Render's health check path as `/api/health`. The platform check intentionally stays lightweight; use CRIMIWATCH for the deeper database check.

## CRIMIWATCH scheduled probe

Run locally:

```sh
CRIMIVEX_HEALTHCHECK_URL=https://YOUR-SERVICE.onrender.com node scripts/crimiwatch-healthcheck.mjs
```

The GitHub Actions workflow `.github/workflows/crimiwatch.yml` runs every 30 minutes and can also be started manually. It uses the repository Actions secret `CRIMIVEX_HEALTHCHECK_URL` when supplied; otherwise it checks the existing production origin `https://crimivex-academy.onrender.com`. The probe performs GET requests only.

## Render configuration review

The repository contains both a Dockerfile and a Render Blueprint. The actual Render service runtime setting determines which build path is used:

- If the service is configured as **Docker**, Render builds the Dockerfile.
- If configured as **Node**, Render uses the Blueprint's Node build and start commands.

Do not change runtime, region, service identity, environment variables or database configuration based only on repository files. Confirm the existing service settings and deploy logs first.

## Safe recovery sequence

1. Capture the failing deploy ID and relevant build/runtime log excerpt.
2. Classify the failure: build, container startup/port binding, health check, environment, database, or application runtime.
3. Reproduce the failure in a branch or preview environment.
4. Make the smallest code/configuration change and run build plus health checks.
5. Review the diff and deploy to the existing service only after validation.
6. Verify `/api/health` and `/api/health?deep=1`.
7. Record the deploy ID, commit SHA, checks and rollback point.

## Safety rules

- Never print, commit or expose secrets, connection strings, session keys or API tokens.
- Never delete or recreate the production Neon project, default branch, Render service or Git history as a troubleshooting shortcut.
- Never run migrations or write queries as part of a health check.
- Never automatically change environment variables, deploy, restart, roll back, or mutate production data.
- Keep recovery changes in a dedicated branch and review them before merging.
