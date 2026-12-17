# CRIMIVEX Academy — Phase 1 Preservation & Baseline Checkpoint
Date: 2026-12-17
Status: COMPLETED — inspection and preservation baseline only

## Preserved project
- Authoritative repository: farahbata116-ux/crimivex-academy-app
- Default branch: main
- A separate checkpoint branch was created: crimivex-phase1-preservation-2026-12-17
- No production files, student data, course records, database tables, or deployment settings were changed during this inspection.

## Existing platform components found
- React/Vite front end and Express server.
- Existing course, forensic lab, cold-case, AI tutor/case analysis, registration, certificate-verification, instructor/admin, publication and privacy views.
- Admin password verification and signed session helper exist.
- Sponsorship registration API exists as api/sponsorship.ts and writes to the connected database when invoked in a compatible runtime.

## Connected database identified
- Neon project: nameless-art-24568070 (neon-coral-crystal)
- Default branch: br-mute-bonus-bcs3hnig (main)
- Database: neondb
- Existing tables: neon_auth user/session/account/organization tables; public sponsorship_applications, sponsorship_awards and application_audit_log.
- Read-only baseline counts at inspection: 0 auth users, 0 auth sessions, 0 sponsorship applications, 0 sponsorship awards, 0 application audit log rows.
- No dedicated student, enrolment, lesson progress, assessment attempt, certificate registry or Evidence Ledger tables were present in the inspected default database schema.
- Other Neon projects found: mute-hall-25938027 and morning-credit-87227556; their main branches were archived. They were not modified.

## Verified gaps requiring later phases
- Current App.tsx stores learner profile, enrolment and lesson progress in React component state; that state is not permanent storage.
- Registration calls /api/sponsorship, but the custom Express server.ts inspected does not mount that API route. Runtime routing must be verified and unified before claiming registration works.
- Certificate verification UI explicitly reports that no operational certificate registry is connected.
- Main and inspected feature branches contain six top-level course objects in src/data/academyData.ts, not the requested thirteen.
- ForensicLabView currently exposes five primary lab modes (fingerprint, DNA, ballistics, hex dump and bloodstain), not twelve verified virtual labs.
- The inspected app UserRole type currently defines student, instructor and admin only; the five requested roles are not yet represented in that type.
- VERITAS AI endpoints are present in server.ts but rely on GEMINI_API_KEY; actual runtime availability and model compatibility are unverified.
- Evidence Ledger SHA-256 persistence and CRIMIMAIL delivery/retry were not found in the inspected database schema and require verification/implementation.
- Admin backup UI offers a client-side JSON export; a verified database backup/restore procedure is not yet established.

## Safety and acceptance rules
- Do not overwrite main or existing student records.
- Implement and test on the checkpoint branch first.
- Do not invent students, course completions, assessments, certificates, lab results, staff, partners or performance metrics.
- Use synthetic test records clearly labelled as tests, and remove only those test records after tests are complete.
- Never place real confidential investigation evidence into training simulations.
- Mark a phase complete only after its acceptance checks pass and its checkpoint is committed.
