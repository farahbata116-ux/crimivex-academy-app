# Stage 7B — Learner Registration and Persistent Learning Data

Status: **PARTIAL — learner sign-up/sign-in UI, JWT verification, profile APIs, enrolment reads and idempotent progress writes are implemented on the audit branch. Runtime/build verification is pending.**

## Verified current behaviour on the audit branch

- `POST /api/sponsorship` creates a sponsorship application. It is not a learner-account endpoint.
- `RegistrationModal.tsx` sends the applicant's name, email, phone, financial category and consent to that sponsorship endpoint.
- The form also collects a national ID/student number, but the inspected request does not send it. Do not start storing national IDs as part of ordinary learner registration.
- After the sponsorship request succeeds, the modal calls `onRegister` and updates the UI profile. That callback is client-side; it is not proof that a learner account or profile has been durably created.
- Neon Managed Auth is enabled on the isolated `preview/audit/founder-access-publications` branch. Its `neon_auth."user".id` column was verified as UUID, and the read-only preflight passed on 7 December 2026.
- The six `academy_*` tables from migration 002 are present on that preview branch. Read-only inspection found zero auth users, profiles, roles, enrolments, lesson-progress records and assessment attempts at the time of inspection.
- Neon Auth email/password sign-up is enabled and `allow_sign_up` is true on that preview branch; email verification is currently not required. The React app still has no integrated Managed Auth client or verified server-side session middleware.
- Course and lesson content currently ships from the local TypeScript curriculum. Do not replace it with an empty database or remove existing course content.

## Required separation of workflows

1. **Learner account** — identity-provider sign-up/sign-in, verified server session, profile.
2. **Course enrolment** — a persistent record linked to the authenticated learner and an existing course ID.
3. **Learning progress** — server-validated course/lesson IDs, completion timestamps and idempotent writes.
4. **Assessment attempts** — server-side score calculation from trusted answer keys; never accept a client-supplied score or `passed` value as authoritative.
5. **Financial assistance** — remains a separate sponsorship application and review process. Applying is not registration approval, course enrolment, payment, or certificate issuance.

## Proposed API contract (do not expose as live until implemented)

| Method | Route | Purpose | Required server checks |
|---|---|---|---|
| POST | `/api/learner/profile` | Create/update profile | Valid provider session; profile fields validated; identity from session only |
| GET | `/api/learner/me` | Read own profile | Valid provider session; return only own record |
| GET | `/api/learner/enrolments` | List own enrolments | Valid provider session; user ID from session |
| POST | `/api/learner/enrolments` | Request/enrol in course | Valid session; course ID exists; payment/aid rules checked server-side |
| GET | `/api/learner/progress` | Read own progress | Valid session; user ID from session |
| PUT | `/api/learner/progress` | Mark lesson completion | Valid session; lesson belongs to course; idempotent unique key |
| POST | `/api/learner/assessments/attempts` | Submit answers | Valid session; assessment and answers validated; score calculated server-side |

No route may accept a caller-supplied `user_id`, `role`, `score_percent`, `passed`, `xp_awarded`, or payment-success flag as authorization or authoritative result.

## Data integrity requirements

- Use the authenticated provider subject as the only source of learner identity.
- Keep the existing course catalogue and stable course/lesson identifiers.
- Add foreign-key or validated references to the authoritative course catalogue where practical.
- Use unique constraints for one enrolment per learner/course and one completion per learner/course/lesson.
- Make completion writes idempotent; repeated requests must not duplicate XP or progress.
- Compute assessment scores on the server against trusted answer keys. Preserve submitted answers only where necessary and protect them from unauthorized access.
- Keep audit events for privileged changes and certificate-related events.
- Provide a data export and account-deletion/retention policy before public launch.
- Do not store national ID numbers unless a documented legal/operational need and secure handling policy are approved.

## Implemented API routes

| Method | Route | Current behaviour |
|---|---|---|
| POST | `/api/learner/me` | Creates/updates the signed-in learner's profile; role is server-assigned as student only if no role exists |
| GET | `/api/learner/me` | Reads only the signed-in learner's profile and role |
| GET | `/api/learner/enrolments` | Lists only the signed-in learner's enrolments |
| GET | `/api/learner/progress` | Lists only the signed-in learner's saved lesson progress |
| PUT | `/api/learner/progress` | Validates course/lesson, requires an existing approved enrolment and inserts completion idempotently |
| GET | `/api/learner/assessments/attempts` | Lists only the signed-in learner's attempts |
| POST | `/api/learner/assessments/attempts` | Validates quiz question IDs and answer indexes, calculates score server-side, applies the 80% pass mark and stores the attempt |

There is deliberately no public paid-enrolment creation route yet: checkout is disabled and payment confirmation is not integrated. Learners cannot self-create a paid enrolment or unlock paid course access through these endpoints. The current quiz answer keys are still present in the public curriculum bundle; server-side scoring rejects client-supplied scores but does not yet make the assessments suitable for high-stakes or proctored examination. Move answer keys to a server-only source before making assessment integrity claims.

## Acceptance tests before marking complete

- Unauthenticated requests to all learner endpoints return 401.
- A learner cannot read or modify another learner's profile, enrolments, progress or attempts.
- A client-selected role cannot grant instructor, examiner, lab technician or administrator access.
- Unknown course and lesson IDs are rejected.
- Repeated lesson completion does not duplicate progress or XP.
- Client-tampered scores and pass flags are ignored/rejected; server calculates the result.
- Existing curriculum remains visible when the database is unavailable; database failure must not erase or silently replace course content.
- Sponsorship application submission does not automatically create an account, enrol a learner, waive fees or issue a certificate.
- Mobile registration and recovery flows are tested on a narrow Android viewport.

## Immediate next engineering steps

1. Add the Managed Auth React client (`@neon/auth`) using the verified preview Auth URL and trusted origin; keep the URL configurable per environment.
2. Implement and test sign-up, sign-in, sign-out and session restoration in the existing Academy shell.
3. Implement server-side JWT verification against the preview branch JWKS and derive the learner ID from the verified token only.
4. Implement learner profile/enrolment/progress/assessment APIs using the existing preview schema and the contract above.
5. Connect the UI only after server endpoints and access-control tests pass.

## Release decision

**Do not claim production-ready learner registration or fully operational saved progress yet. The code is committed to the audit branch, but the current Vercel daily deployment quota prevented a new preview build, and GitHub Actions has not reported a run for the new workflow. Paid enrolment creation and assessment-attempt APIs are still outstanding.** Current client-side profile updates and sponsorship application storage are separate capabilities. Keep PR #6 in draft and production unchanged until the acceptance tests pass.
