# CRIMIVEX Web Intelligence — TinyFish integration

## Purpose
CRIMIVEX Web Intelligence is the CRIMIVEX Technology interface for read-only public-web research and page extraction powered by TinyFish. The TinyFish service remains a third-party provider; CRIMIVEX owns its interface and application workflow, not the provider's underlying technology.

## Implemented operations
- `POST /api/web-intelligence` with `{ "mode": "search", "query": "..." }`
- `POST /api/web-intelligence` with `{ "mode": "fetch", "urls": ["https://public.example/page"] }`
- Developer Portal console for authorised administrators.

## Required server environment
Configure these values in the Vercel project (Preview first, then Production after acceptance):
- `TINYFISH_API_KEY`: API key created in the TinyFish dashboard. Server-only; never use a `VITE_` prefix and never commit it.
- `NEON_AUTH_BASE_URL`: existing Neon Auth issuer/base URL.
- `DATABASE_URL`: existing Neon connection string.
- `NEON_AUTH_JWKS_URL`: optional explicit JWKS URL; otherwise derived from the auth base URL.

The API verifies the Neon Auth bearer token and checks `public.academy_user_roles` for `administrator` or `admin`. Learner and guest accounts are denied.

## Security and evidence boundaries
- Search and Fetch only; this first release does not expose browser automation, monitoring, datasets, or saved browser profiles.
- Page extraction accepts up to five public HTTP(S) URLs and rejects localhost/private-network literals.
- No password collection, sign-in automation, form submission, CAPTCHA handling, access-control bypass, or private-data harvesting.
- Provider results are leads for research. They are not automatically authenticated, preserved, or admissible forensic evidence.
- Preserve source URL, retrieval date/time, original file where lawfully obtained, cryptographic hash, acquisition method, and chain-of-custody records separately before treating material as evidence.
- Respect site terms, copyright, privacy law, and authorisation boundaries.

## Provider documentation
- https://docs.tinyfish.ai/
- https://agent.tinyfish.ai/

## Release checklist
1. Add `TINYFISH_API_KEY` to Vercel Preview environment variables.
2. Confirm Preview has the existing Neon Auth and database variables.
3. Deploy the feature branch and run a successful administrator search and public-page fetch.
4. Confirm a learner token receives HTTP 403 and a guest receives HTTP 401.
5. Confirm no provider key is present in browser bundles, API responses, logs, or Git history.
6. Only then merge and repeat checks in Production.
