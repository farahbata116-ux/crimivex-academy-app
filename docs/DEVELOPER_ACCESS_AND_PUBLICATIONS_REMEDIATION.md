# CRIMIVEX Academy — Developer Access, Authorisation & Publications Remediation

**Project:** CRIMIVEX Academy  
**Founder:** Farah Abdi Hassan  
**Branch:** audit/founder-access-publications  
**Status:** Developer work order / audit specification — implementation not yet verified  
**Website:** https://crimivex-academy-website-upgrade.vercel.app/

## Objective

Inspect and correct unintended blocked access throughout the existing Academy, ensure founder and role permissions are correctly implemented, and place the founder's authored books in the correct publications area. Preserve the current application and its completed features. This is a remediation of the existing project, not a rebuild.

## 1. Full blocked-access investigation

Audit every route, page, dashboard, API endpoint, server middleware, authentication flow, database policy, and feature gate. Include (where present): courses, lessons, quizzes, forensic simulations, VERITAS AI, Evidence Ledger, student area, administration, certificate verification, and publications.

For every blocked/denied state:
- Record the exact route or action, user role, expected access, actual result, and reproducible steps.
- Identify the root cause (authentication, role mapping, middleware, missing session, API response, database/RLS policy, environment configuration, or UI-only condition).
- Correct unintended blocks at the source; do not merely hide the message or bypass the check.
- Keep intentional restrictions and protect private data, credentials, evidence records, and administrative actions.
- Do not grant all users administrator access or weaken authentication to make pages appear accessible.

## 2. Founder authority and role-based permissions

Verify the actual founder/admin identity and the application's role model. Ensure the founder's authorised administrative access is reliable and that every role has only its intended permissions. Where an approval/authority label is required and factually supported, display:

**Authorised by Farah Abdi Hassan — Founder, CRIMIVEX Academy.**

Do not hardcode a display label as proof of identity or fabricate approval/audit records. Founder authority must be enforced by authenticated server-side permissions, not by a client-side name or hidden URL.

Review account recovery, session expiry, redirects, denied-page handling, and permission error messages. Provide clear actionable messages instead of unexplained blocks.

## 3. Developer documentation and change control

Maintain a developer work log/checklist containing:
- Task ID and description
- Affected file/route/API/database policy
- Root cause and risk
- Proposed and completed correction
- Developer and date
- Test performed and evidence
- Status: Not started / In progress / Blocked / Passed
- Remaining defects and rollback notes

Do not place secrets, passwords, API keys, private user data, or production credentials in repository files. Use environment variables and documented secret-management procedures.

## 4. Books & Publications section

Inspect the current navigation and content model. Add or correct a clearly named **Books & Publications** section in the appropriate Academy area. Feature the founder's authored/published books using editable content records (database/CMS/configuration appropriate to the current architecture), not repeated source-code edits.

Each record should support:
- Exact title and subtitle
- Author (Farah Abdi Hassan, where accurate)
- Cover image
- Description
- Language
- Publication/imprint name
- Publication date/year, if confirmed
- Publication status (published, forthcoming, or in development)
- Verified external purchase/read link, if available

Distinguish books published independently by the author or another publisher from books formally published under a CRIMIVEX imprint. Do not relabel existing published books as CRIMIVEX-published unless that imprint is confirmed. Do not invent ISBNs, publication dates, links, publishers, or publication status. Preserve existing book metadata.

## 5. Non-destructive implementation rules

- Inspect the current architecture before editing.
- Back up or use a separate branch before significant changes.
- Do not delete, replace, or redesign completed features without explicit founder approval.
- Do not modify production database data or authentication settings without a reviewed migration/change plan.
- Keep changes small, traceable, and reversible.
- Do not commit secrets or personal records.
- Keep the existing CRIMIVEX Academy identity and disclaimer accurate.

## 6. Required verification

Test and document:
1. Public visitor access to public pages.
2. Sign-in, sign-out, session expiry, and recovery flows.
3. Each configured role against its intended permissions.
4. Founder/admin access to authorised controls.
5. Unauthorised access attempts remain denied.
6. All relevant page routes and API responses.
7. Database permissions/RLS policies, if used.
8. Mobile layout and navigation.
9. Books & Publications navigation, records, cover images, and outbound links.
10. Build, TypeScript/lint, and available automated tests.

Use test accounts and non-production data where possible. Never expose real credentials or personal evidence data in test output.

## 7. Deliverables

Provide a final report with:
- Audit scope and date
- List of all blocked-access findings and root causes
- Files/routes/policies changed
- Corrections implemented
- Role-by-role test matrix and evidence
- Security checks retained
- Publications added/updated and source of each metadata field
- Build/test results
- Outstanding defects
- Rollback instructions
- Deployment/preview URL and deployment status, if deployed

A task is **not complete** merely because code was changed. Mark it Passed only after the corresponding test evidence is recorded.

---

**Founder approval required before:** destructive changes, broad permission changes, production database migrations, removal of security controls, or changes that could expose private data.

**Important:** This file is the developer's implementation order. It does not itself change live access permissions or prove that any defect has been fixed.
