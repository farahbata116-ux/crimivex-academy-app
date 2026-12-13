# CRIMIVEX Academy — Secure Community Applications

## Public application
- Public form: `/apply.html`; API: `POST /api/admissions`.
- Categories: Student, Administration, Volunteer, Guest/Speaker, and Well-wisher/Supporter.
- Every category must supply full name, email, country, international-format phone, identity document type, issuing country and ID/passport number. Identity numbers are encrypted with AES-256-GCM before database storage.
- Student applicants additionally provide gender, age (16–100), education level and optional course interest. Applicants under 16 require a separately designed guardian-assisted route; it is not currently available.
- Applications receive a unique category-coded reference. Receipt is not a job offer, staff appointment, formal admission, partnership, grant approval, course access, payment confirmation or certificate.
- Administrator email notifications include name, email, country, phone and document type/issuing country, but never the identity document number. The number remains encrypted in the database and there is no public read endpoint.
- The admin email destination is `farahbata116@gmail.com`.

## Database
- Migrations: `004_academy_admissions.sql`, `005_community_applications.sql`, and `006_common_identity_contact.sql`.
- Migration 006 adds country, phone, document type and issuing country. A NOT VALID database check preserves legacy rows while enforcing complete identity/contact fields for new or updated records.
- Notification type constraint permits applicant confirmation and administrator alert events.

## Required server-side environment
- `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true` — keep false until the preview workflow is fully tested.
- `CRIMIVEX_PII_ENCRYPTION_KEY` — exactly 64 hexadecimal characters (32 random bytes).
- `RESEND_API_KEY` and `CRIMIVEX_FROM_EMAIL` — verified transactional email provider settings.
- `DATABASE_URL` — Neon preview branch connection string.

Do not commit secrets or send them in chat. Passwords must be handled only by Neon Auth; administrators must never view or receive plaintext passwords.

## Before collecting real identity data
1. Complete the Neon Auth signup/sign-in integration, verified email and server-side route authorization.
2. Build applicant self-service status and a protected admin application register; mask identity numbers and audit any authorised reveal.
3. Configure email delivery and verify applicant/admin messages with synthetic data.
4. Complete anti-spam controls, retention/deletion handling, data-subject rights process and Kenyan data-protection review.
5. Keep intake disabled until all checks pass. Never use real identity documents for preview testing.
