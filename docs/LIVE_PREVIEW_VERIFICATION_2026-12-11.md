# CRIMIVEX Academy — Live Preview Verification Record

**Verification date:** 2026-12-11  
**Repository:** `farahbata116-ux/crimivex-academy-app`  
**Branch:** `audit/founder-access-publications`  
**Verified deployment:** `dpl_2g8erW2iffQRZGFi9AqSeYbUiRKD`  
**Deployment commit:** `702db36ddf7fc3868e21d46cd495eec90e2fbe2e`  
**Preview:** https://crimivex-academy-app-hsdq-9o9gtw6b4-farahbata116-3103s-projects.vercel.app  
**Release decision:** Preview verified for selected public checks only. Not production-approved.

## 1. Verified results

| Check | Result | Evidence |
|---|---|---|
| Vercel preview deployment | PASS | Vercel reports deployment state READY for the branch and commit above. |
| Public homepage loads | PASS | Live browser session loaded the homepage without a visible page error. |
| Main navigation | PASS (visibility only) | Public navigation displayed Academy home, training, founder, Books & Publications, admission/support, certificate verification, forensic lab, cases, AI, learner, instructor and admin areas. Visibility does not prove each protected action works. |
| Books & Publications page | PASS (display only) | Public view lists two entries: “JACAYLKII AAN MOODAY INUU WAARAYO” (Somali; published eBook listing) and “The Leadership Record — Ali Ibrahim Roba” (English; in development). |
| Basic health endpoint | PASS | `GET /api/health` returned `status: ok`, version `2.5.0`, runtime `vercel-functions`, and `databaseConfigured: true`. |
| Deep read-only database health | PASS | `GET /api/health?deep=1` returned `status: ok`, `database: connected`, `check: read_only_select_1`. This confirms connectivity for a read-only SELECT 1 only; it does not validate all schema, writes or transactions. |
| Unauthenticated admin role endpoint | PASS (denial) | `GET /api/admin/roles` returned HTTP 401 without an administrator session. |
| Unauthenticated learner profile endpoint | PASS (denial) | `GET /api/learner/me` returned HTTP 401 without a learner token. |
| Unauthenticated learner enrolments endpoint | PASS (denial) | `GET /api/learner/enrolments` returned HTTP 401 without a learner token. |

## 2. Defects and release blockers

### DEF-PUB-001 — Public pricing/campaign copy does not match the conservative release documentation
The live preview displays course prices (KSh 3,000) and the CRIMIDEC26 December campaign. The browser inspection also reported certificate cost copy (KSh 2,000). The quality review documentation says unset prices should display “Not published” and that unapproved course/certificate fee defaults were removed. Reconcile the deployed public copy against the current approved fee and campaign terms before release. Do not enable checkout or imply a guaranteed sponsorship award.

### DEF-PUB-002 — Publication catalogue is static, not editable
The current `src/components/PublicationsView.tsx` hardcodes two entries, uses generic placeholder artwork, and has no verified direct links for those records. The Stage 7E document correctly identifies the editable publication API/storage and Academy-unit linking as not yet implemented. Keep the current catalogue, but do not mark the CRIMIVEX Publisher integration complete.

### DEF-PUB-003 — Role assignment is not fully verified
The role endpoint requires an administrator session and restricts role names to the five supported roles. However, no authenticated role-by-role test has been performed. Verify the configured administrator identity, the five role boundaries, audit attribution and denial of privilege escalation using non-production test accounts before marking founder/role access complete.

### DEF-PUB-004 — Learner end-to-end flows not yet tested
Public unauthenticated requests are correctly denied, but valid learner sign-up, sign-in, sign-out, session restoration, JWT rejection, approved enrolment, progress persistence and cross-user isolation still require authenticated test accounts and browser/API evidence.

### DEF-PUB-005 — Assessment and credentials release gates remain
The PR #6 description records outstanding work to remove answer keys from the public curriculum bundle before high-stakes assessment use, implement secure enrolment, certificate issuance/revocation/verification, and complete payment-provider and sponsorship transaction testing. Keep high-stakes/proctored assessments, certificate issuance/public verification and real checkout disabled until these gates pass.

### DEF-PUB-006 — Privacy, accessibility and mobile acceptance incomplete
No complete evidence was collected for data retention/export/deletion, legal review, keyboard/accessibility, low-bandwidth use, or Android mobile acceptance. These remain release gates.

## 3. Scope limitations

- No login credentials or private test accounts were supplied or used.
- No form was submitted and no database records were changed.
- No production branch, production database, payment setting, certificate setting or secret was modified.
- Public page visibility is not proof that protected dashboard controls work.
- A successful health check is not proof that all database queries, migrations or write transactions pass.
- This verification does not constitute accreditation, scientific subject-matter approval, legal advice or security certification.

## 4. Required next actions

1. Reconcile public pricing and campaign wording with the approved current fee and sponsorship policy.
2. Complete authenticated role and learner end-to-end tests using isolated test accounts.
3. Implement and test secure role assignment and audited founder administration.
4. Implement persistent editable publication records, file storage and shared Academy-unit references.
5. Complete assessment answer-key protection, secure enrolment, certificate registry and payment/sponsorship test gates.
6. Complete privacy, accessibility, mobile and independent curriculum review.
7. Re-run CI and the preview checks on the resulting latest commit.
8. Keep PR #6 draft and production unchanged until all release gates are evidenced and approved.

**Status:** Selected preview and public security checks passed. Overall Academy completion: **NOT YET VERIFIED**.


## Remediation follow-up — 11 December 2026

**Remediation branch:** `fix/public-campaign-visibility-2026-12-11`

### Corrected in source
- Removed the CRIMIDEC26 campaign banner from the standard public homepage.
- Removed the standard-homepage promotional-code/referral panel.
- Kept the dedicated campaign landing route in `src/App.tsx`, which is selected only when the URL contains `?promo=CRIMIDEC26`.
- Preserved course fee display behavior: configured course fees remain visible; missing fee values display “Pricing not published”. No payment or sponsorship entitlement was changed.

### Endpoint discrepancy
- The checked preview returned 404 for `/api/credentials/status`.
- Inspection of the current PR #6 branch found no `api/credentials/status.ts`, no `api/credentials/verify.ts`, and no `CredentialSetupView.tsx`.
- Therefore this endpoint is not implemented in the current branch, rather than a verified failure inside an existing route. Do not add a public credential-status endpoint or expose secret configuration. A founder-only credentials page and verification contract require a separate reviewed implementation with authenticated access and non-secret status results.

### Retest required
- Vercel preview build for the remediation branch.
- Standard homepage must not show the CRIMIDEC26 campaign banner or referral panel.
- `/?promo=CRIMIDEC26` must continue to show the dedicated campaign landing page.
- Course cards must continue to show configured fees and “Pricing not published” when a fee is unset.
- Re-run TypeScript/build checks. No production branch, production database, payment configuration or certificate settings were changed.

**Status:** Source correction committed; deployment and browser retest pending.
