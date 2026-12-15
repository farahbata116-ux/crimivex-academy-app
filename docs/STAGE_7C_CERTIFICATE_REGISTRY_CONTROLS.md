# Stage 7C — Certificate Registry and Issuance Controls

Status: **BLOCKED — public verification is honestly disabled; no authoritative issuer registry has been implemented.**

## Verified current behaviour

- `VerifyCertificateView.tsx` clearly states that the registry is not connected and does not label entered references valid or invalid. Preserve this safe behaviour.
- `CertificateRecord` in `src/types.ts` is a frontend data shape, not a database registry.
- `CertificateModal.tsx` renders and exports certificate details supplied to it by the caller. Its downloadable JSON is a copy of those fields, not a signed credential.
- The current `verificationHash` field must not be described as a digital signature or proof of issuer authenticity.
- No verified server-side certificate issuance, revocation, issuer authorization, or persistent certificate registry was confirmed in the inspected files.

## Required lifecycle

1. **Eligibility:** server checks the authenticated learner, completed course requirements, assessment outcomes, fee/waiver confirmation and any required human approval.
2. **Issuance:** authorized issuer action creates one immutable certificate record with a unique ID, exact learner/course snapshot, issue timestamp, issuer identity and status.
3. **Public verification:** server looks up the exact ID and returns only safe public fields. Unknown IDs return `not_found`; revoked records return `revoked`; registry outage returns `unavailable`. Never infer validity from ID format.
4. **Revocation/correction:** authorized administrator action records reason, actor and timestamp in an append-only audit trail. Preserve the original issuance event; do not silently overwrite.
5. **Export:** PDF/JSON copies must carry the same registry ID and verification URL. Export is not itself a signed credential unless a real signing and public-key verification system is separately implemented.

## Proposed persistent record

Minimum fields:
- UUID primary key
- unique certificate reference (display pattern may be `CRV-2026-XXXX`, but uniqueness must be enforced by the database)
- learner identity reference from the verified identity provider
- learner display-name snapshot
- course ID, title and course-code snapshot
- issue timestamp (UTC)
- issuer identity reference and issuer display-name snapshot
- completion/assessment evidence references
- status: `issued` or `revoked`
- revocation timestamp, actor and reason (nullable until revoked)
- created-at timestamp

Keep a separate append-only certificate audit table for issuance, revocation and correction events. Do not expose private email, phone, national ID, assessment answers or internal notes through the public verification endpoint.

## Authorization requirements

- Student: may view/download only their own issued certificate.
- Instructor: may recommend eligibility only if explicitly authorized; cannot self-issue by changing a client role.
- Examiner: may record assessment outcomes only within assigned scope.
- Lab Technician: no certificate issuance permission by default.
- Administrator/issuer: server-verified role and explicit issuance permission; all actions audited.
- Public: read-only verification of a known reference; no record enumeration or learner search.

Roles must come from a verified server-side identity/session and trusted role store. Existing frontend `UserRole` type currently lists `student | instructor | admin`, while other project documentation describes five roles; reconcile this only alongside secure authorization, not by adding client-side role options.

## Acceptance tests

- Unknown, malformed, unissued and revoked references never return `valid`.
- Public lookup does not reveal personal data or permit bulk enumeration.
- Learners cannot fetch another learner's certificate by changing an ID.
- Client-side role state cannot issue, revoke or alter certificates.
- Repeated issuance requests cannot create duplicate certificates for one completion event.
- An issuer action records actor, timestamp and evidence references.
- Revocation is auditable and immediately reflected in public verification.
- A registry outage returns an unavailable state, never a success fallback.
- The displayed founder signature is not represented as cryptographic signing.
- Certificate wording clearly identifies CRIMIVEX Academy as an independent educational initiative and does not imply an accredited degree.

## Release decision

Keep the current verifier's non-verification message until a real registry is connected and tested. Do not advertise issued certificates as independently verifiable, cryptographically signed or accredited before those controls exist. Keep PR #6 draft and production unchanged.
