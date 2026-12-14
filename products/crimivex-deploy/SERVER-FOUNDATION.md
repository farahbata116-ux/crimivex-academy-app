# CRIMIVEX Server — deployment foundation

This is the first containerized server component of CRIMIVEX Technology. It packages the CRIMIVEX Deploy control-plane API so it can run on a cloud VM or container host. It is not yet a complete Vercel-like hosting platform.

## What this server component does

- Runs the isolated CRIMIVEX Deploy Node.js API.
- Exposes a health endpoint and authenticated workspace project endpoints.
- Uses a dedicated PostgreSQL connection and trusted JWT/JWKS identity provider.
- Runs as a non-root user in a read-only container with dropped Linux capabilities and no-new-privileges.
- Binds to the host loopback interface in the Compose template so it is not directly exposed to the public internet.

## Required external services

1. A dedicated CRIMIVEX Deploy PostgreSQL database. Do not reuse the CRIMIVEX Academy production database or its preview branches.
2. A trusted identity provider that issues UUID subject identifiers compatible with the current SQL schema.
3. A TLS reverse proxy or managed HTTPS ingress in front of the loopback-bound API.
4. A cloud VM/container host with Docker Compose support.

The API intentionally fails closed until database and authentication settings are configured. A blank environment template is provided in `.env.example`. Never put actual credentials in GitHub, the frontend, or this example file.

## Build and run on a Linux cloud VM

From the `products/crimivex-deploy` directory:

```sh
cp .env.example .env
# Edit .env on the server using a secure method and set the required values.
docker compose build
docker compose up -d
docker compose ps
docker compose logs --tail=100 crimivex-deploy-api
```

Do not publish port 4310 directly. Configure the cloud host's HTTPS reverse proxy to forward to `127.0.0.1:4310`. Restrict SSH, enable host security updates, backups and monitoring, and protect the server's environment file.

## Current limits

This container is the control-plane API only. It does not yet provide:
- Website runtime hosting or static artifact delivery.
- A build worker fleet or safe build sandbox runtime.
- Git provider app/webhook integration.
- Private object storage, artifact retention or CDN.
- DNS automation, custom-domain verification or managed TLS issuance.
- Secret encryption KMS integration, audit review tooling or rollback orchestration.

The build queue schema and worker policy are foundations; no untrusted project code is executed by this API. The actual worker service must be separately isolated and provisioned before accepting user builds.

## No-cost-first note

The container image itself is software and does not provide compute. A cloud VM, persistent database, storage, bandwidth and domain may have free-tier limits or charges. Confirm the provider's current pricing and resource limits before provisioning. No paid resource is authorized by this repository change.
