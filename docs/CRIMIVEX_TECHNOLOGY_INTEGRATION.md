# CRIMIVEX Technology — Academy Integration Map

Status: **Architecture documented; existing GitHub/Vercel connection verified; external service integrations remain subject to environment and runtime checks.**

## Product ownership and boundaries

- Umbrella: **CRIMIVEX Technology**.
- Product: **CRIMIVEX Academy**.
- Source repository: `farahbata116-ux/crimivex-academy-app`.
- Vercel project: `crimivex-academy-app-hsdq`, linked to the same GitHub repository.
- Existing production website and the older `crimivex-academy-website-upgrade` site must not be deleted or silently replaced.
- CRIMIVEX Academy remains a distinct product. Do not merge it with ANZAL.

## Technology engines

### CRIMIBASE — data engine

Intended responsibilities:
- PostgreSQL data storage and migrations.
- Authentication identity integration.
- Learner profiles, role assignments, enrolments, progress and assessments.
- Evidence Ledger, certificates, sponsorship records and publication metadata.
- Object storage when a supported storage service is deliberately provisioned.

Current mapping:
- The Academy repository contains Neon Serverless PostgreSQL integration and additive SQL migrations.
- The Vercel project lists Neon integration environment entries.
- A branch-specific read-only health endpoint is being added to test actual connectivity.
- A listed environment variable is not proof of a successful connection. Do not claim production database readiness until the deep health check and persistence tests pass.
- Preview migrations must remain isolated from production until separately reviewed and approved.

### CRIMIFLARE — security and network engine

Intended responsibilities:
- Domain and DNS management.
- Routing, deployment protection and network controls.
- Security headers, rate limiting, bot protection and operational monitoring.

Current mapping:
- Vercel currently provides the Academy hosting and deployment layer.
- Existing server-side authentication, authorization and API rate-limit controls remain part of the Academy codebase.
- CRIMIFLARE is the CRIMIVEX Technology product identity for a future managed layer; it must not be described as a separately deployed DNS/WAF service until its own configuration and tests exist.

### CRIMIMAIL — communication engine

Intended responsibilities:
- Transactional email.
- Account and password-reset notifications.
- Sponsorship and learner notifications.
- Newsletter subscriptions with consent and unsubscribe controls.

Current mapping:
- No verified mail provider or transactional email delivery path is currently connected.
- The public newsletter form has been changed to a non-collecting status notice until a provider and consent workflow are implemented.
- Do not display "subscribed", "email sent", or "notification delivered" unless the provider confirms success.

## Shared Academy integration rules

1. Reuse the existing Academy repository and Vercel project; do not create duplicate Academy products.
2. Keep Academy records, authentication and publications scoped to the Academy product.
3. Use shared CRIMIVEX Technology services only through documented, authenticated interfaces.
4. Preserve the Academy's original logo and the approved five-colour palette.
5. Keep user books and research available in Academy learning units when also displayed in the public publications catalogue.
6. Do not invent service names, connected providers, user counts, integrations or successful transactions.
7. Use a free-first implementation where practical and keep interfaces usable on small Android screens.
8. Do not change production data, merge the protected branch or promote a deployment without founder approval.

## Release evidence still required

- Neon preview deep-health check and learner data persistence tests.
- Secure role assignment and enforcement tests for all five roles.
- Verified Vercel preview build and browser acceptance.
- Certificate registry, issuance and revocation tests.
- Payment provider and webhook verification before collection.
- Publication storage, versioning, multilingual export and Academy-unit linking.
- Mail provider delivery, bounce, unsubscribe and consent tests.
- CRIMIFLARE DNS/network/security configuration and independent checks before claiming it is operational.
