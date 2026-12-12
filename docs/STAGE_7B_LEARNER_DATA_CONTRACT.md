# Stage 7B — Learner Accounts, Enrolment and Learning Records

Status: **PARTIAL — account UI, Neon JWT verification, learner profile APIs, learner-owned reads, idempotent progress writes and server-scored quiz-attempt APIs are implemented on the audit branch. End-to-end and deployment verification remain pending.**

## Verified preview database

- Neon Managed Auth is enabled on `preview/audit/founder-access-publications`.
- `neon_auth."user".id` is UUID and the read-only migration preflight passed on 7 December 2026.
- The six `academy_*` tables from migration 002 exist on that isolated branch.
- At the last read-only count, the preview branch had zero auth users, learner profiles, roles, enrolments, lesson-progress records and assessment attempts.
- Branch-scoped Vercel preview variables were added for this branch's Neon Auth URL and dedicated preview database connection. Production variables were not changed.

## Implemented on the audit branch

- `src/auth-client.ts` configures the `@neon/auth` browser client.
- `LearnerAccessModal.tsx` provides a phone-friendly email/password sign-up and sign-in experience, profile creation and sign-out.
- The Academy header no longer exposes the client-side role switcher. A visitor cannot grant themselves Instructor or Administrator by clicking a UI control.
- The browser obtains short-lived Neon Managed Auth JWTs using `authClient.token()`; the app refreshes the token before each protected learner API request.
- `api/_lib/learner-auth.ts` verifies EdDSA signatures against the branch JWKS and checks issuer, audience, UUID subject and banned-account status. The learner ID is taken only from the verified JWT `sub`.
- `POST/GET /api/learner/me` creates or reads only the signed-in learner's profile. The server assigns the `student` role only when no role row exists; it does not accept a caller-supplied role or user ID.
- `GET /api/learner/enrolments` lists only the authenticated learner's enrolments.
- `GET/PUT /api/learner/progress` reads or records only the authenticated learner's lesson progress. Course and lesson IDs are checked against the existing Academy curriculum. A completion requires an existing enrolled/completed enrolment and uses a unique-key insert so a repeated request cannot award duplicate XP.
- `GET/POST /api/learner/assessments/attempts` lists the learner's attempts or validates submitted quiz question IDs and answer indexes, calculates the score server-side, applies the 80% pass mark and stores the attempt. The UI supports multiple quiz questions.
- Guest quiz scores are labelled preview-only and are not stored as official attempts.
- The sponsorship application form is separate from learner account registration. It no longer collects a National ID field and submitting an aid application does not create a learner account.

## Implemented API routes

| Method | Route | Behaviour |
|---|---|---|
| POST | `/api/learner/me` | Creates/updates the authenticated learner profile; assigns student role only if no role row exists |
| GET | `/api/learner/me` | Reads only the authenticated learner's profile and role |
| GET | `/api/learner/enrolments` | Lists only the authenticated learner's enrolments |
| GET | `/api/learner/progress` | Lists only the authenticated learner's saved lesson progress |
| PUT | `/api/learner/progress` | Validates course/lesson and requires an existing approved enrolment before idempotent completion write |
| GET | `/api/learner/assessments/attempts` | Lists only the authenticated learner's assessment attempts |
| POST | `/api/learner/assessments/attempts` | Validates answers, calculates score server-side and stores the attempt |

All routes are registered in the shared Vercel/Express bridge.

## Important boundaries

- There is deliberately no paid-enrolment creation endpoint yet. Checkout is disabled and payment confirmation is not integrated. A learner cannot self-create a paid enrolment or unlock paid course access through these APIs.
- Progress writes require an existing enrolment. Until a verified payment or approved financial-aid enrolment workflow exists, learners cannot persist paid-course progress.
- The existing curriculum bundle still contains quiz answer keys. Server scoring rejects client-supplied scores and pass flags, but answer keys are not confidential while they remain in the public bundle. This assessment feature is not suitable for high-stakes or proctored examinations until answer keys are moved to a server-only source.
- The five-role schema exists, but server-side role enforcement across every existing instructor/admin endpoint and dashboard is not yet complete. The removed header switcher is a UI hardening step, not proof that all privileged routes are protected.
- The current founder signature/certificate frontend is not a cryptographic signature or issuer registry.
- Do not store national ID numbers unless a documented legal/operational need and secure handling policy are approved.

## Database syntax checks performed

On the isolated preview branch, read-only `EXPLAIN` checks successfully parsed:
- learner role/profile insert and profile upsert;
- learner profile read;
- enrolment read;
- lesson progress read and idempotent insert;
- assessment-attempt insert.

These checks do not create rows and do not replace API runtime or end-to-end tests.

## Required acceptance tests before release

- Unauthenticated calls to every learner endpoint return 401.
- Invalid, expired, wrong-issuer or wrong-audience JWTs are rejected.
- A banned identity is rejected.
- A learner cannot read or modify another learner's profile, enrolments, progress or attempts.
- Client-selected role values cannot grant instructor, examiner, lab technician or administrator access.
- Unknown course, lesson, quiz question and answer IDs are rejected.
- Repeated lesson completion does not duplicate progress or XP.
- Client-tampered scores and pass flags are ignored; the server calculates the score.
- Existing curriculum remains visible if the database is unavailable; a database error must not erase or silently replace course content.
- Sponsorship submission does not automatically create an account, enrol a learner, waive fees or issue a certificate.
- Sign-up, sign-in, sign-out, session restoration and token refresh work on a narrow Android viewport.
- Paid enrolment and financial-aid enrolment require verified server-side decisions.

## Remaining engineering steps

1. Complete the GitHub Actions TypeScript check and production build; resolve any errors.
2. After Vercel's daily deployment quota resets, deploy the latest audit branch to preview and run browser/API smoke tests.
3. Test sign-up, sign-in, sign-out, reload/session restoration and protected API requests using a disposable test account.
4. Implement the verified payment/financial-aid enrolment lifecycle before enabling paid progress.
5. Move assessment answer keys to server-only data before high-stakes use.
6. Enforce all five roles on every protected API and privileged dashboard.
7. Implement data export, account deletion/retention, monitoring and security regression tests.

## Release decision

**Do not claim production-ready learner registration, paid enrolment or fully operational saved learning progress yet.** The implementation is committed to the audit branch, but end-to-end authentication and runtime tests have not passed. Vercel currently reports its free daily deployment limit; GitHub Actions is being used for the code checks. Keep PR #6 draft and production unchanged until the checks and acceptance tests pass.
