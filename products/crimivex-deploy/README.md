# CRIMIVEX Deploy

CRIMIVEX Deploy is the proposed application hosting and deployment control plane owned by CRIMIVEX Technology.

## Current milestone: control-panel foundation

This folder is an independent, static, phone-responsive dashboard prototype. Open `index.html` in a browser or serve this folder with any static web server.

Implemented:
- CRIMIVEX Technology workspace shell and product navigation.
- Responsive dashboard with Projects, Deployments, Domains, Environment and Logs sections.
- Project registration form with repository URL validation.
- Browser-local project registry using localStorage.
- Explicit status labels that distinguish registered projects from actual deployments.
- GitHub connection readiness panel describing required owner-authorised permissions.

Not implemented yet:
- GitHub App/OAuth installation and webhook receiver.
- Server-side project database, users, sessions, role permissions and audit events.
- Isolated build workers, job queue, build cache and artifact storage.
- Runtime hosting, CDN, DNS, custom domains and managed TLS.
- Secret vault, environment-variable injection, log streaming, usage metering and rollback engine.

The browser-local registry is a prototype only: data is local to one browser and is not shared, backed up or suitable for production. Never put credentials or secrets in this frontend.

## Backend API foundation

An isolated Node.js API starter is available in `api/`. It includes:
- JWT verification against a configured remote JWKS, with issuer and audience validation.
- Fail-closed behavior: protected routes return setup-required until all trusted identity settings exist.
- Authenticated project list/create endpoints with workspace membership and role checks.
- Parameterized Postgres queries through the Neon serverless driver.
- Product-local dependencies, so the Academy root package manifest is not coupled to this API.

Run it from this directory after installing the product-local dependencies:

```sh
cd api
npm install
npm start
```

Required server-side settings: `CRIMIVEX_DEPLOY_DATABASE_URL`, `CRIMIVEX_AUTH_ISSUER`, `CRIMIVEX_AUTH_AUDIENCE`, and `CRIMIVEX_AUTH_JWKS_URL`. Never expose these values to browser code or commit them. The configured identity provider must issue UUID subjects compatible with the current schema's `uuid` user columns. Authentication provider integration, database provisioning, live endpoint tests and deployment are still outstanding; without the settings, the API intentionally remains unavailable.

The API is a project-metadata control plane only. It does not execute user build commands, host websites, connect GitHub repositories or issue domains/TLS. Build execution must be implemented separately in isolated, disposable workers with resource and network restrictions.

## Build pipeline foundation

The build pipeline now has a separate schema extension at `database/002_build_pipeline.sql` for immutable build-job records and private artifact metadata. It also adds `api/build-policy.mjs`, which accepts only explicitly supported build profiles, provider repository IDs and immutable commit SHAs. Arbitrary shell commands and caller-defined fields are rejected.

Run the isolated policy tests from this folder:

```sh
cd api
npm test
npm run check
```

The worker security contract is documented in `api/WORKER_SECURITY.md`. It requires disposable non-root sandboxes, deny-by-default network egress, bounded CPU/memory/disk/time, short-lived repository-scoped credentials, no Docker socket or host mounts, no production secrets during dependency installation/build, and immutable private artifacts.

This is not a running worker fleet. The queue schema and validation contract are engineering foundations only; no worker fleet, container runtime, artifact bucket, GitHub App, domain router, TLS issuer or live hosting runtime is provisioned by this code.

## Control-plane database draft

A PostgreSQL schema draft is available at `database/001_control_plane.sql`. It defines workspaces, membership roles, projects, deployments, build logs, domains, encrypted environment-secret envelopes and audit events, with workspace-level row security policies. Viewer members are read-only; developer, admin and owner roles receive controlled write access, while secret records are restricted to editor roles.

These SQL files are engineering artifacts only. They have **not** been applied to any database. Before applying them, create a dedicated CRIMIVEX Deploy database/branch, review the identity-claim contract with the selected authentication provider, test migrations and RLS as non-owner roles, and configure external key management for secret encryption. Do not apply them to the Academy production database. The API must never expose secret ciphertext or plaintext to browser clients.

## Architecture direction

Keep the control plane separate from the Academy product. Integrate Academy as one managed project through a narrowly scoped Git provider connection. CRIMIBASE can provide persistent metadata and object storage; CRIMIFLARE can later provide DNS/network controls; CRIMIMAIL can deliver deployment notifications.

Use replaceable infrastructure adapters during the early stages. Do not represent third-party hosting as CRIMIVEX-owned infrastructure. A self-operated build and runtime platform requires isolated workers, sandboxing, resource quotas, network egress controls, secret isolation, monitoring and incident response.

## Release safety

- This product prototype does not deploy applications.
- No production Academy source, data, database or traffic is modified.
- No GitHub credentials, provider tokens or cloud secrets belong in this repository.
- Live hosting claims require successful build, runtime, domain/TLS, isolation and rollback tests.
- Free infrastructure has provider quotas and may sleep, pause or incur usage limits.
