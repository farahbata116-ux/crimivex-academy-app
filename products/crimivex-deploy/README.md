# CRIMIVEX Deploy

CRIMIVEX Deploy is the proposed application hosting and deployment control plane owned by CRIMIVEX Technology.

## Dashboard

This folder contains a responsive dashboard prototype with Projects, Deployments, Domains, Environment and Logs sections. Project registration currently stores data in browser localStorage only; it is not a shared production database. No credentials or secrets belong in the frontend.

## Server API

The isolated Node.js API in `api/` provides:
- JWT verification against a configured remote JWKS, issuer and audience.
- Fail-closed authentication until trusted identity settings are configured.
- Workspace membership and role checks on project list/create endpoints.
- Parameterized PostgreSQL queries through the Neon serverless driver.

Required server-only settings are `CRIMIVEX_DEPLOY_DATABASE_URL`, `CRIMIVEX_AUTH_ISSUER`, `CRIMIVEX_AUTH_AUDIENCE`, and `CRIMIVEX_AUTH_JWKS_URL`. The identity provider must issue UUID subject identifiers compatible with the current SQL schema. The API is project metadata control-plane software; it does not yet host customer websites or execute customer build commands.

## CRIMIVEX Server container

A non-root Docker image and Compose deployment template are provided:
- `Dockerfile`
- `compose.yaml`
- `.dockerignore`
- `.env.example`
- `SERVER-FOUNDATION.md`

Build from this folder on a Linux Docker host:

```sh
cp .env.example .env
# Securely edit .env on the server; never commit real credentials.
docker compose build
docker compose up -d
docker compose ps
```

The Compose template binds the API to host loopback only. Put a TLS reverse proxy or managed HTTPS ingress in front; do not expose port 4310 directly. A dedicated Deploy database and trusted identity provider are required. Never connect this service to Academy production data or reuse Academy production credentials.

## Build pipeline foundation

`database/002_build_pipeline.sql` defines build-job and private artifact metadata. `api/build-policy.mjs` and `api/worker-job.schema.json` define an allowlisted job protocol requiring immutable commit SHAs and supported build profiles; arbitrary shell commands are rejected. `api/WORKER_SECURITY.md` specifies the required disposable non-root sandbox, bounded resources, deny-by-default egress, scoped credentials and secret isolation.

No build worker fleet or artifact store is provisioned yet. No user-submitted build code executes in the API server.

## Database safety

SQL files in `database/` are design migrations only and have not been applied. Apply them only to a new, dedicated CRIMIVEX Deploy database after migration review and RLS tests. Never apply them to the Academy production database. Secret encryption keys must live in an external KMS/secret manager.

## Not yet operational

- Dedicated cloud VM/container host and HTTPS ingress.
- Dedicated Deploy database and identity provider configuration.
- GitHub App installation and webhook receiver.
- Isolated worker fleet, artifact object storage and customer website runtime.
- Domain/DNS automation, managed TLS, CDN, quotas and rollback.
- Production monitoring, backup and incident response.

Free-tier hosting has provider-specific limits and may sleep, pause or incur charges. Review pricing before provisioning. No paid resources are authorized by this repository change.

## Release boundary

This project remains separate from CRIMIVEX Academy. No Academy production code, database, user data, DNS or traffic is changed by these files. Do not claim that the hosting platform is live until end-to-end build, runtime, tenant-isolation, domain/TLS and rollback tests pass.
