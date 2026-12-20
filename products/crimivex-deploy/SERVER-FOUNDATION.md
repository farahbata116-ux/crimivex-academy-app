# CRIMIVEX Server — deployment foundation

This is the first containerized server component of CRIMIVEX Technology. It packages the CRIMIVEX Deploy dashboard and control-plane API for a cloud container host. It is not yet a complete Vercel-like hosting platform.

## Deployable milestone

- Public dashboard prototype served by the same container.
- API liveness endpoint at `/livez` and readiness endpoint at `/health`.
- Protected project API routes remain fail-closed until trusted authentication and a dedicated database are configured.
- Non-root Docker image, read-only root filesystem, dropped Linux capabilities and no-new-privileges.
- Render Blueprint at `render.yaml` selects a free web-service plan, Frankfurt region, Dockerfile build and liveness health check. Auto-deploy is disabled to avoid accidental releases.

## Render setup

1. Sign in to Render and choose **New → Blueprint**.
2. Connect the GitHub repository `farahbata116-ux/crimivex-academy-app`.
3. Set the Blueprint path to `products/crimivex-deploy/render.yaml`.
4. Review the service name `crimivex-server`, Docker context and free plan.
5. Create the service only after Render displays the free plan and no paid resources.
6. After creation, inspect deployment logs and test `/livez` and `/health`.

The free web-service tier can spin down after inactivity and wake on the next request; it is not guaranteed always-on production hosting. Local filesystem changes are not persistent storage. Confirm current provider terms and usage limits before creation.

## Required before enabling authenticated users

1. Provision a dedicated CRIMIVEX Deploy PostgreSQL database. Never use the CRIMIVEX Academy production database or its preview branches. The runtime database role must be a dedicated least-privilege role that does not own the protected tables and does not have SUPERUSER or BYPASSRLS; otherwise PostgreSQL row-level security can be bypassed.
2. Configure a trusted identity provider that issues UUID subject identifiers compatible with the current schema, or revise the schema to the provider's actual user-ID type.
3. Set server-only variables `CRIMIVEX_DEPLOY_DATABASE_URL`, `CRIMIVEX_AUTH_ISSUER`, `CRIMIVEX_AUTH_AUDIENCE`, and `CRIMIVEX_AUTH_JWKS_URL` in the hosting provider's secret settings.
4. Apply SQL migrations only to the dedicated Deploy database after review and RLS testing. The API sets the verified UUID subject as a transaction-local request.jwt.claim.sub before each tenant query; test that context with the actual non-owner runtime role before enabling users.
5. Add backups, monitoring and an HTTPS/domain verification runbook.

## Current limits

This is a dashboard plus project-metadata API, not yet a website hosting platform. It does not yet provide GitHub App/webhook integration, isolated build workers, customer artifact storage/delivery, DNS automation, managed TLS issuance, KMS-backed secret encryption, log streaming, usage quotas or rollback orchestration. No untrusted customer build commands are executed by the API.

## Security and Academy separation

- SQL files are design migrations only and have not been applied.
- Never point this service at the Academy production database.
- No Academy production code, user data, DNS or traffic is changed by this project.
- Never commit real secrets or expose them in browser code.
- The server must not claim to host customer projects until isolated build workers and runtime serving are implemented and tested.

## No-cost-first note

The Render free service is suitable for a demo and early integration tests, not uninterrupted production. Paid compute, persistent storage, database retention and bandwidth may incur charges. No paid resource is authorized by this repository change.
