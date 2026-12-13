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

## Control-plane database draft

A PostgreSQL schema draft is available at `database/001_control_plane.sql`. It defines workspaces, membership roles, projects, deployments, build logs, domains, encrypted environment-secret envelopes and audit events, with workspace-level row security policies. Viewer members are read-only; developer, admin and owner roles receive controlled write access, while secret records are restricted to editor roles.

This SQL is an engineering artifact only. It has **not** been applied to any database. Before applying it, create a dedicated CRIMIVEX Deploy database/branch, review the identity-claim contract with the selected authentication provider, test migrations and RLS as non-owner roles, and configure external key management for secret encryption. Do not apply it to the Academy production database. The API must never expose secret ciphertext or plaintext to browser clients.

## Architecture direction

Keep the control plane separate from the Academy product. Integrate Academy as one managed project through a narrowly scoped Git provider connection. CRIMIBASE can provide persistent metadata and object storage; CRIMIFLARE can later provide DNS/network controls; CRIMIMAIL can deliver deployment notifications.

Use replaceable infrastructure adapters during the early stages. Do not represent third-party hosting as CRIMIVEX-owned infrastructure. A self-operated build and runtime platform requires isolated workers, sandboxing, resource quotas, network egress controls, secret isolation, monitoring and incident response.

## Release safety

- This product prototype does not deploy applications.
- No production Academy source, data, database or traffic is modified.
- No GitHub credentials, provider tokens or cloud secrets belong in this repository.
- Live hosting claims require successful build, runtime, domain/TLS, isolation and rollback tests.
- Free infrastructure has provider quotas and may sleep, pause or incur usage limits.
