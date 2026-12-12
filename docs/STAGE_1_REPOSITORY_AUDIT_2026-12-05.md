# CRIMIVEX Academy — Stage 1 Repository Audit

**Audit date:** 5 December 2026  
**Repository:** `farahbata116-ux/crimivex-academy-app`  
**Inspected ref:** `main` at `c167918f8596fd3276daa28adc8f5e8fe35d2b42`  
**Working branch:** `audit/founder-access-publications`  
**Scope:** Static source inspection only. No production deployment, runtime, database, penetration, or mobile-device test was performed.

## Executive result

The current repository contains a substantial Academy user interface and several safety improvements, but it is **not yet production-ready**. Preserve the existing app. Do not rebuild it, replace its branding, or remove existing learning material.

The public certificate screen has been corrected so it does not falsely verify arbitrary IDs. Sponsorship applications have a server-side endpoint and a signed, HttpOnly administrator session implementation for the Vercel API environment. However, major persistence, runtime-routing, authentication, and AI safety gaps remain.

## Findings

| ID | Severity | Finding | Evidence / impact | Required action |
|---|---|---|---|---|
| ST1-01 | Critical | Runtime API mismatch | The React registration form posts to `/api/sponsorship`. That handler exists under `api/sponsorship.ts` for Vercel Functions, but the Express server in `server.ts` does not register that route. The AI Studio/Express runtime can therefore fail registration even though the Vercel function exists. | Choose and document one supported runtime path. For AI Studio/Express, implement a matching Express route that reuses validated service logic; for Vercel, verify the deployment actually routes to the function. Do not duplicate business logic. Test both intended environments. |
| ST1-02 | Critical | Learner and course state is browser-session state | `src/App.tsx` initializes learner, course, case, and progress state from local constants and React state. Registration updates local state; lesson completion/enrollment updates local state. No persistence API is called for those records. Refresh/device change can lose the apparent registration and progress. | Implement authenticated, database-backed learner profiles, enrolments, lesson progress, assessment attempts, and audit history. Use migrations and server-side ownership checks. Do not migrate or overwrite production records without backup and approval. |
| ST1-03 | Critical | Role selection is not authentication | `src/App.tsx` initializes `userRole` as `student` and passes `setUserRole` to the header. This is client-controlled UI state, not proof of Student/Instructor/Examiner/Lab Technician/Administrator identity. | Connect role display to authenticated server-issued sessions and database role assignments. Enforce every privileged action on the server. Never trust a client role, hidden route, or request header as authority. |
| ST1-04 | High | Admin auth is only partially connected | `api/_lib/admin.ts` signs/verifies an eight-hour HMAC session cookie and `api/admin/applications.ts` checks it. This is a useful server-side foundation for the Vercel API, but it does not establish that the wider Academy dashboards and other APIs use the same authenticated identity. | Map all admin-only UI actions to protected server endpoints. Verify founder identity from configured credentials and role records; add rate limiting, login throttling, secure secret setup, CSRF/origin protection where applicable, and session revocation/rotation. |
| ST1-05 | High | Sponsorship database prerequisites are missing from the inspected tree | `api/sponsorship.ts` and `api/admin/applications.ts` require `DATABASE_URL` and tables including `sponsorship_applications`, `sponsorship_awards`, and `application_audit_log`. No database migration/schema file was present in the inspected main-branch tree. | Add reviewed, versioned SQL migrations and a setup guide. Test against a disposable database first. Confirm the ten-award constraint is enforced atomically and cannot be exceeded under concurrent requests. |
| ST1-06 | High | AI endpoints lack visible request controls | The four Express AI endpoints in `server.ts` accept request bodies and call Gemini without visible authentication, rate limiting, request-size-specific validation, or per-field length limits. The global JSON limit is 10 MB. | Add schema validation, strict input limits, per-IP/user rate limits, safe error responses, timeouts, and abuse monitoring. Keep API keys server-side. |
| ST1-07 | High | Interrogation output presents invented deception metrics | The AI interrogation endpoint asks Gemini to return a deception score and micro-expression cue, and supplies a fallback score when parsing fails. These are not validated forensic findings and could mislead learners. | Remove numeric deception scoring and inferred micro-expression claims. Label roleplay as fictional simulation; teach that deception cannot be reliably determined from generated text or a single behavioural cue. |
| ST1-08 | High | Registration success is not the same as a persistent student account | The registration UI posts to the sponsorship application endpoint and then updates local React state. The server response is an application reference, not a user account, login credential, or durable student profile. | Separate student account creation/enrolment from sponsorship application submission. Display accurate status and do not claim durable account creation until persisted. |
| ST1-09 | High | Payment and paid enrollment are deliberately disabled | `EnrollmentCheckoutModal.tsx` explicitly says checkout/payment verification is not enabled. No payment integration endpoint is present in the inspected repository tree. | Keep payments disabled until a real provider, server-side price validation, verified callback/webhook, idempotency, receipts, and reconciliation are implemented and tested. Do not show payment instructions prematurely. |
| ST1-10 | Medium | Certificate registry is not operational | `VerifyCertificateView.tsx` now correctly says verification is unavailable and does not validate arbitrary IDs. This is a safe interim state, not a complete certificate service. | Retain this honest state until an authorized issuance registry, issuer permissions, unique records, revocation, audit trail, and verification endpoint are implemented. |
| ST1-11 | Medium | Course catalogue and academic completeness need reconciliation | `src/data/academyData.ts` contains course objects and at least one course with detailed modules, while other course objects show empty module arrays. The actual catalogue count and learning-unit completeness must be derived from the data, not marketing claims. | Generate a course/module/lesson inventory from the source. Reconcile the 12 pathways/12 labs versus earlier 13-course catalogue claim. Do not delete or rename content to force a count. |
| ST1-12 | Medium | Build checks are incomplete in repository scripts | `package.json` defines `build` and `lint` (TypeScript), but no automated test script or test suite was present in the inspected tree. This audit did not execute either command. | Add tests for auth, permissions, API validation, course progress persistence, certificate unknown-ID behavior, sponsorship cap, and payment-disabled behavior. Record actual build/test results in CI. |

## Confirmed positive controls

- `VerifyCertificateView.tsx` no longer marks unknown certificate IDs as valid. It clearly states that the registry is not connected.
- `api/_lib/admin.ts` uses HMAC-signed, expiring sessions and timing-safe signature comparison; the admin cookie is HttpOnly, Secure, and SameSite=Strict in the login handler.
- `api/admin/applications.ts` requires the signed admin session before exposing or changing sponsorship applications.
- `api/sponsorship.ts` validates basic fields, requires applicant consent, parameterizes SQL, and states that a promo code is not approval.
- `EnrollmentCheckoutModal.tsx` clearly discloses that payment and checkout are not enabled.
- The project README accurately describes the Academy as an independent educational initiative and disclaims accreditation, operational laboratory, and law-enforcement status.

## Repair order

1. **ST1-01 runtime routing:** make registration and admin APIs work in the actual selected hosting runtime.
2. **ST1-02/ST1-03 identity and persistence:** implement database-backed accounts, role assignments, enrolments, and progress; enforce permissions server-side.
3. **ST1-04/ST1-05 admin and sponsorship:** connect admin identity consistently and add reviewed schema migrations.
4. **ST1-06/ST1-07 AI safety:** validate, limit, rate-limit, and correct forensic simulation claims.
5. **ST1-08/ST1-10 registration and credentials:** separate learner account, sponsorship request, and genuine certificate issuance.
6. **ST1-09 payments:** only implement after provider credentials and callback testing are available.
7. **ST1-11/ST1-12 academic inventory and QA:** create content inventory, regression tests, build evidence, and mobile checks.

## Preservation and release rules

- Work on this audit branch or a dedicated feature branch; do not commit unreviewed changes directly to `main`.
- Keep existing CRIMIVEX Academy logo, approved palette, courses, simulations, research, and learning content.
- Do not expose or request secrets in source files. Configure secrets through the host's secret manager.
- Do not claim a feature is complete because a page or button exists.
- Do not mark any item Passed without reproducible test evidence.
- Before any production database migration, create and verify a backup and obtain founder approval.
- Keep the Academy's independent-initiative and non-accreditation disclaimers accurate.

## Test evidence status

No runtime build, test suite, database connection, role-by-role test, mobile test, penetration test, or deployment verification was performed during this static audit. Those items remain **Not tested**, not Passed.
