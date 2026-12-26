# Student Registration & Application Support Desk

## Phase 1
- Public intake for applicants who cannot complete registration or submit an application.
- Signed-in students can submit and view their own support tickets.
- Ticket references and one-time-displayed random access codes for pre-registration reports; only a SHA-256 hash is stored.
- Admin/instructor inbox, message history, official replies and statuses.
- Categories cover registration, application submission, sign-in, enrolment, financial aid, payment, certificates and technical errors.
- All submissions are persisted in Neon; no fake success response.

## Safeguards
- No passwords, OTPs, recovery codes, identity-document numbers, payment card data or confidential case evidence in tickets.
- Access code is not recoverable; applicant must retain it.
- Staff access is role-checked against active Academy profiles.
- Student ticket visibility is scoped to the authenticated account; anonymous reports require both reference and access code.
- Email notifications, file uploads, SLA automation, spam controls and direct diagnostics are not part of this phase and must not be represented as live.
