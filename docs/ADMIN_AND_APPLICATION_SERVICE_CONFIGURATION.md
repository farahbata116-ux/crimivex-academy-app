# CRIMIVEX Academy — Admin and Application Service Configuration

**Status:** Operational configuration note; do not place secret values in this document or in source control.

## Required administrator settings

Configure these only in the hosting provider's encrypted environment-variable settings:
- `CRIMIVEX_ADMIN_EMAIL`: the single permitted administrator email.
- `CRIMIVEX_ADMIN_PASSWORD_HASH`: a bcrypt or scrypt password hash. Plaintext passwords and unsalted SHA-256 hashes are not supported.
- `CRIMIVEX_SESSION_SECRET`: a high-entropy secret of at least 32 characters. Do not reuse an application password.
- `DATABASE_URL`: the database connection used by the sponsorship application and review API.

Never paste these values into chat, source files, screenshots or issue comments.

## AI service gate

The shared Gemini client returns HTTP 503 unless `CRIMIVEX_AI_ENABLED=true` is explicitly configured and `GEMINI_API_KEY` is present. Keep AI disabled until request authentication or abuse controls, rate limiting, usage budgets and provider error handling are reviewed. Never expose the Gemini key in browser code.

## Sponsorship award gate

The administrator API rejects award creation unless `CRIMIVEX_SPONSORSHIP_AWARDS_ENABLED=true`. Keep this flag unset until a real funding commitment, eligibility rules, award terms and a documented approval process exist. The review interface keeps award actions disabled by default.

## Public application intake gate

The public form and API are intentionally paused. The API returns HTTP 503 unless `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true` is explicitly configured. Do not enable that flag until the full privacy notice, lawful basis, data retention schedule, data-subject request process, data controller details and processor disclosure have been approved and published.

## Founder review workflow

The admin tab renders `SponsorshipAdminView`:
1. The administrator signs in through `POST /api/admin/login`.
2. The API sets an HttpOnly, Secure, SameSite=Strict session cookie.
3. The view retrieves applications and sponsorship awards through `GET /api/admin/applications`.
4. Status updates and award-slot allocation use authenticated `PATCH /api/admin/applications`.
5. Logout clears the session cookie through `POST /api/admin/logout`.

The separate generic `AdminDashboardView` component is not the active application-review screen. Test the actual tab with configured credentials and a non-sensitive test application before production use.

## Security limitations

The code applies basic input validation, administrator session authentication and no-store response headers. Login throttling is in-memory and per warm serverless instance only; it is best-effort and does not replace platform-level rate limiting. AI routes remain disabled by default until access controls and usage budgets are approved. These controls do not replace independent security review, monitoring, least-privilege database permissions, backup/restore testing or a documented incident-response process.
