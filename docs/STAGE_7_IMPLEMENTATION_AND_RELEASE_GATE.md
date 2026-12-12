# CRIMIVEX Academy — Stage 7 Implementation & Release Gate

**Project:** CRIMIVEX Academy  
**Founder:** Farah Abdi Hassan  
**Target branch:** `audit/founder-access-publications`  
**Status:** Engineering work order; no production changes authorized by this document.

## Non-negotiable preservation rules

- Continue the existing Academy; do not rebuild, replace, or duplicate it.
- Preserve the current Academy logo, visual identity, course content, labs, dashboards, registration, sponsorship campaign, certificates, and integrations.
- Keep the Academy independent. Do not claim accreditation, government status, forensic-laboratory status, or institutional affiliation without documentary evidence.
- Preserve the approved palette: UN Blue `#009EDB`, Gold `#D4AF37`, Light Grey `#E5E7EB`, Yellow `#FFD700`, White `#FFFFFF`.
- Do not claim a feature is complete until a reproducible test has passed.
- Never commit credentials, personal records, evidence files, or production data.

## Stage 7A — Learner identity and authorization

### Required architecture

Use one supported authentication provider configured for this project. Before applying any SQL that references `neon_auth."user"`, verify that Neon Auth is enabled on the exact database branch and that the expected schema and user identifier type exist. If it is not enabled, stop and revise the migration for the selected provider; do not create a fake `neon_auth` schema to make the migration pass.

Implement server-side identity resolution from a validated provider session. The client may display a role but must never be the source of authority. Reject missing, expired, malformed, and revoked sessions.

Roles:
- `student`
- `instructor`
- `examiner`
- `lab_technician`
- `administrator`

Permission baseline:
- Student: own profile, own enrolments, own progress, own assessment submissions.
- Instructor: assigned teaching content and learner progress only for assigned courses; no role assignment or certificate approval by default.
- Examiner: authorized assessment review and certificate eligibility checks; no unrestricted account administration.
- Lab Technician: assigned lab operations and authorized lab records; no learner account or payment administration.
- Administrator: administrative functions explicitly assigned by the owner; sensitive actions audited.

Role changes must be server-authorized, reasoned, audited, and unavailable to ordinary users. Founder identity must be established through the authenticated administrator account and server-side policy, never a client-side name, URL, or request header.

### Acceptance tests

1. Anonymous requests cannot read protected learner or administrator data.
2. A student cannot read or update another student's profile, progress, or submissions.
3. A student cannot assign roles, approve aid, issue certificates, or confirm payments.
4. Each non-admin role is denied actions outside its explicit permission set.
5. Administrator actions require a valid authenticated session and produce audit records.
6. Expired and invalid sessions are rejected.
7. Sign-out invalidates the browser session.
8. No test depends on `x-user-role`, local React state, or a hidden client-side control.

## Stage 7B — Persistent learning records

Implement authenticated APIs and database access for:
- Profile creation and updates.
- Course enrolment and eligibility.
- Lesson completion and progress.
- Assessment attempts and scores.
- Course completion and achievement history.

Every query must be scoped to the authenticated user or a server-verified role permission. Use transactions for multi-table writes. Validate course, lesson, and assessment identifiers against the authoritative curriculum catalogue. Prevent duplicate completion awards and replayed submissions. Do not trust client-supplied XP, pass status, prices, or completion percentages.

The existing local/demo state must not be represented as durable progress. Clearly distinguish demo data from saved account data until persistence is verified.

## Stage 7C — Certificate registry

Implement a server-controlled certificate lifecycle:
- Unique certificate reference and immutable issuance record.
- Issuer identity and authorization evidence.
- Learner identity, course, issue date, and completion criteria.
- Verification endpoint that returns only the minimum public fields.
- Revocation/suspension state and reason, with an audit trail.
- Protection against duplicate issuance and identifier guessing.

Unknown, malformed, revoked, or unissued references must never be reported as valid. Do not claim cryptographic signatures or tamper-proof signing unless asymmetric signing and public-key verification are actually implemented and tested.

## Stage 7D — Payments and financial assistance

A payment is confirmed only by a verified server-to-server provider callback or authenticated provider API lookup. Never unlock paid learning because a browser reports success, a reference was typed, or a screenshot was uploaded. Verify callback signatures, amount, currency, order reference, status, replay protection, and idempotency.

For financial assistance:
- Submission means pending review, not approval.
- Supporting documents remain private and access-controlled.
- Approval requires an authorized reviewer and an audit record.
- The campaign's ten award places must be allocated transactionally to avoid duplicate or excess awards.
- Keep the three earlier Moodle learners separate from the ten campaign awards, as previously specified.

Do not enable live collection until the provider, test credentials, callback route, refund/failed-payment handling, and reconciliation tests are complete.

## Stage 7E — Books & Publications

Move the current hardcoded catalogue into editable records without removing learning resources from their Academy units. A work may be linked from both its learning unit and the public Books & Publications area; these are two access points to the same work, not duplicate or destructive moves.

Each record supports:
- Exact title and subtitle.
- Author and contributor roles.
- Language (English, Somali, Arabic, and future additions).
- Description, cover, accessible file/read link, and publication status.
- Publisher/imprint and date only when confirmed.
- Copyright/licensing information and version history.

Distinguish published works, forthcoming works, research drafts, and Academy learning materials. Do not invent ISBNs, publication dates, publishers, links, or rights. Do not label a work CRIMIVEX-published until that imprint is actually used for the publication. Preserve the author's original files and source material.

## Stage 7F — Security, quality and release verification

Run and retain evidence for:
- Dependency and secret scanning.
- TypeScript/build/lint and automated tests.
- Authentication and role authorization tests.
- API input validation, rate limits, CSRF protections where cookie sessions are used, secure cookie settings, and safe error handling.
- Database migration on a disposable branch and backup/restore rehearsal.
- Concurrent sponsorship award test.
- Payment callback signature and replay tests (test environment only).
- Certificate issue, verify, revoke, and unknown-reference tests.
- Mobile layout and accessibility review.
- Privacy review for uploaded documents, learner records, and evidence-related content.

Do not use real learner data in automated tests. Do not expose private records or sensitive evidence in logs.

## Release checklist

| Workstream | Status before evidence |
|---|---|
| Authentication provider/schema verified | Blocked |
| Server-side five-role authorization | Not verified |
| Persistent learner profiles | Not verified |
| Enrolment and progress APIs | Not verified |
| Assessment persistence | Not verified |
| Certificate issuance and revocation | Not verified |
| Payment provider and callbacks | Not configured |
| Financial aid review and transactional awards | Not production-verified |
| Editable Books & Publications records | Initial static view only |
| Mobile and accessibility tests | Not verified |
| Production backup and rollback plan | Not verified |

## Deployment gate

Keep the pull request in draft until all release blockers have implementation and test evidence. Do not merge to `main`, run production migrations, activate payment collection, or announce operational readiness based only on a successful frontend build or preview deployment.

A preview URL is not proof of production readiness. A green CI run is not proof that external credentials, database policies, payment callbacks, or live authentication work.

## Required completion report

For each workstream, record the changed files, migration IDs, configuration names (never secret values), test command, test result, evidence link, outstanding risk, and rollback method. Mark an item **Passed** only after the test has actually run and passed.
