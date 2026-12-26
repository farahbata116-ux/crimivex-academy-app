# CRIMIVEX Academy — Membership, Partnerships & Recognition Centre

Version 1.0 | 26 December 2026

## Purpose
Provide a trustworthy register for a person's external memberships and appointments and for CRIMIVEX Academy's institutional partnerships. This is separate from course enrolment, course certificates, academic qualifications and CRIMIVEX-issued learning awards.

## 1. Person affiliation record
Every record should capture:
- Organisation's exact legal/public name and type.
- Record category: membership, ambassador appointment, fellowship, award, professional affiliation, volunteer appointment or other.
- Exact title and grade/rank as issued (for example Member, Associate Member, Fellow, Senior Fellow, Student Member, Ambassador, Regional Ambassador, Chapter Lead, Board Member).
- Membership number / member ID only if the issuing organisation actually issued one.
- Issuer reference or certificate number, kept distinct from membership ID.
- Status: pending verification, approved, active, expired, suspended, revoked, declined or not issued.
- Start/effective date, expiry/end date, and separate issue date.
- Badge status and certificate status independently: not issued, pending, issued, verified, expired or revoked.
- Badge and certificate asset references; issuer's official verification page; evidence record.
- Verifier, verification date, privacy/visibility choice and audit history.

Do not infer a membership period from an approval email. Record only dates stated by the issuer. Do not invent member IDs, certificate numbers, badges, grades or expiry dates. “Approved Ambassador” is an appointment/recognition title; it is not automatically a membership grade or member ID.

## 2. Partnership register
Capture the organisation, exact partnership title, purpose/scope, parties, status, start/end dates, agreement/evidence, public announcement, permission to use the organisation name/logo, and permission to publish the scope.

Statuses:
- Proposed
- Under discussion
- Due diligence
- Agreement pending
- Active (signed/authorised evidence required)
- Paused
- Completed
- Terminated
- Declined

A meeting, email exchange, application, event attendance, informal conversation, shared group or personal membership does not establish a CRIMIVEX institutional partnership. Public partner logos/names require written permission.

## 3. Recognition levels and titles
Use the issuer's exact language. The platform may display categories but must not promote a title or change its meaning:
- Membership grades: Student Member, Associate, Member, Senior Member, Fellow, Honorary Fellow (only if issuer uses these).
- Appointments: Ambassador, Regional Ambassador, Chapter Representative, Committee Member, Adviser (only if formally appointed).
- Academic/research recognition: Fellowship, Research Fellow, Visiting Fellow, award or prize (only exact issuer award).
- Institutional relationships: Academic Partner, Research Partner, Training Collaboration, Memorandum of Understanding (only when documented).

These are not a universal hierarchy. An Ambassador title is not automatically a higher membership grade than Fellow or Member.

## 4. Verification and public badge rules
- Verify via the issuing organisation's official member portal, certificate verification page, official email/domain, signed letter or other authoritative issuer evidence.
- Store the evidence source, date checked, reviewer and outcome.
- Display an external credential badge only if the issuer issued it and its use is permitted.
- A CRIMIVEX profile badge may say “Issuer evidence reviewed” but must not imitate an issuer's official badge or imply endorsement.
- Public badge click-through should show issuer, exact title, status, dates (if public), verification date and issuer verification route; hide private evidence and personal identifiers unless the owner consents.
- Unknown IDs must return “No matching record”; expired/revoked records must not show as active.
- Never expose identity documents, private correspondence, personal phone/email or confidential agreement terms.

## 5. Separation of records
- External membership ID ≠ course enrolment ID.
- Membership certificate ≠ course completion certificate.
- Fellowship certificate ≠ professional licence or membership.
- Ambassador appointment ≠ membership ID or professional accreditation.
- CRIMIVEX Academy partnership ≠ founder's individual membership.
- Membership of an external organisation does not make that organisation a CRIMIVEX partner.

## 6. Current founder profile handling
The existing record states that AIITE Ambassador approval was received on 10 November 2026. It may be described as “AIITE Ambassador (approved)” while current and supported by issuer evidence. No AIITE membership badge, membership certificate or member ID is recorded as received. Do not manufacture these fields.
The founder's CentPol AI and Humanity Fellowship certificate is a separate fellowship completion record, not evidence of CentPol membership. No CentPol membership badge, membership certificate or member ID is recorded as received.

## 7. Governance
- Member records are private by default.
- Require explicit owner consent before public display.
- Restrict creation, verification, suspension and revocation to authorised administrators.
- Require two-person review for high-impact public partner/recognition claims where practicable.
- Keep immutable audit events for creation, verification, edits, publication and revocation.
- Provide correction, appeal and removal workflows.
- Apply data minimisation, retention limits and applicable data-protection requirements.

## 8. Database
Migration: `db/migrations/20261226_academy_membership_partnerships.sql`.
Tables:
- `academy_affiliation_records`
- `academy_partnership_records`

The migration establishes data storage only. User interface, admin API, public verification endpoint, badge rendering and end-to-end tests must be separately implemented and verified before describing the Centre as fully operational.
