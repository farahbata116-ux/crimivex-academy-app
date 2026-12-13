# CRIMIVEX Academy — Secure Student Admissions

## Public application
- Public form: `/apply.html`
- API: `POST /api/admissions`
- Required fields: full name, ID number, gender, age, education level and email; course interest is optional.
- Education options: O Level, Certificate, Undergraduate, Pre-graduate, Graduate, Postgraduate and Other.
- Applicants must be 16 or older. A guardian-assisted process for younger applicants is not implemented.
- Submission creates a receipt record with a unique `CRV-APP-XXXXXXXXXX` reference. It does not itself grant course admission, course access, payment confirmation or a certificate.
- On successful configuration, two transactional emails are sent: student receipt and administrator alert to `farahbata116@gmail.com`.
- ID number is encrypted using AES-256-GCM before database storage and is never included in email.

## Database
Migration: `database/migrations/004_academy_admissions.sql`.
Apply to the isolated preview branch first. It creates admissions and notification tables only; it does not alter existing Academy tables.
The ID number is stored as ciphertext, IV and authentication tag. Keep the encryption key in the Vercel encrypted secret store. Loss of this key makes existing ID numbers unrecoverable; rotate only with a planned re-encryption procedure.

## Required server-side environment
- `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true` — public admissions feature gate.
- `CRIMIVEX_PII_ENCRYPTION_KEY` — exactly 64 hexadecimal characters (32 random bytes).
- `RESEND_API_KEY` — Resend transactional email API key.
- `CRIMIVEX_FROM_EMAIL` — verified sender address on a domain configured with Resend.
- `DATABASE_URL` — Neon branch database URL.

The handler fails closed if the feature flag, database, encryption key or email configuration is absent. Email provider failures are recorded as failed notification rows; a saved application is not falsely reported as emailed.

## Outstanding before public launch
1. Supply and verify the Resend API key and sender address. Do not put either in source control or browser variables.
2. Add the Vercel secrets for the intended preview branch and keep the feature flag false until the sender is verified.
3. Deploy the branch and test one synthetic application; confirm both emails arrive and the ID number is not present in notification content or application logs.
4. Add an authenticated administrator admissions view with role-based access and an audit trail before exposing ID-number decryption to staff. No public read endpoint exists.
5. Complete privacy notice, lawful basis, retention/deletion policy, access controls and applicable Kenyan data-protection review before collecting real ID numbers.
6. Add verified student account activation through Neon Auth as a separate step. This intake endpoint records an application; it does not create a password or authenticate a student.

Do not send real student identity information during testing.
