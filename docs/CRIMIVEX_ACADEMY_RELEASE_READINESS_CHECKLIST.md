# CRIMIVEX Academy — Release Readiness Checklist

**Review branch:** `quality/forensic-lab-accuracy`  
**Base branch:** `main`  
**Status:** Preview candidate; not approved for production release.

## 1. Curriculum and learning content

- [x] Reconcile the source catalogue: six course records, not thirteen.
- [x] Source-level count: 50 modules, 51 lessons and 44 knowledge checks; no duplicate IDs detected.
- [x] Populate CSI-101: 8 modules / 8 lessons / 8 knowledge checks.
- [x] Populate CRIM-202: 6 modules / 6 lessons / 6 knowledge checks.
- [x] Populate CYBER-301: 10 modules / 10 lessons / 10 knowledge checks.
- [x] Populate CYBER-302: 8 modules / 8 lessons / 8 knowledge checks.
- [x] Populate FOR-401: 8 modules / 8 lessons / 8 knowledge checks.
- [x] Reconcile course duration metadata to conservative workload estimates.
- [x] Create an initial authoritative source register for all six courses.
- [ ] Subject-matter expert review, Kenya-specific legal references and lesson-level citation validation.
- [ ] Test every lesson, knowledge check, answer index and explanation in the browser.

## 2. Forensic and cyber accuracy

- [x] Remove unsupported fingerprint AFIS and match-probability claims.
- [x] Clarify DNA lanes are synthetic and do not establish match probability.
- [x] Clarify ballistics alignment is not firearm identification.
- [x] Clarify cyber file signatures do not establish malware or intent.
- [x] Correct bloodstain ellipse handling and remove unsupported velocity/direction claims.
- [x] Label cold-case content as fictional and training-only.
- [ ] Independent forensic subject-matter review of all five lab simulations.

## 3. Institutional and public-facing accuracy

- [x] State the Academy is independent, unregistered and in development.
- [x] State it is not accredited, not a forensic laboratory and does not award government-accredited degrees.
- [x] Remove fabricated learner testimonials, enrolment counts, satisfaction scores and scholarship totals.
- [x] Remove unverified workshop announcements and mark the workshop list empty.
- [x] Disable certificate issuance, printing, download, sharing and verification actions.
- [x] Remove unapproved course prices and legacy KSh 3,000 fallbacks; course fees display as not published.
- [x] Remove contradictory campaign-open messaging and disable registration, application and assistance intake CTAs.
- [x] Correct FAQ claims about registration, payment methods, certificate issuance, password reset, mobile apps and assessment policy.
- [x] Remove legacy instructor-created course and certificate fee defaults; unpublished prices display as not published.
- [x] Remove navigation badges that implied free support, live workshops or an active Gemini service.
- [x] Clarify progress, XP, admin and instructor interface actions are prototype/session-only where applicable.
- [ ] Approve and publish complete legal terms and privacy notice.

## 4. Privacy, identity and applications

- [x] Remove unnecessary National ID field from the application form.
- [x] Add explicit consent for the application data submitted to the API.
- [x] Document actual API fields and database tables in the draft data-handling notice.
- [x] Clarify the generic AdminDashboardView is not the active review interface; the dedicated SponsorshipAdminView calls the protected application-review API.
- [ ] Approve data controller details, lawful basis, retention, rights process, processor disclosure and security controls.
- [ ] Approve privacy requirements and explicitly decide whether public application intake may be re-enabled.
- [ ] Confirm a real funding source, eligibility rules and written award terms before enabling sponsorship awards.
- [x] Dedicated SponsorshipAdminView is connected to the protected application-review API.
- [ ] Test authenticated sign-in, list retrieval, status updates, audit entries and award-slot handling with configured credentials and non-sensitive test data.
- [x] Remove weak SHA-256 password-hash fallback; require bcrypt or scrypt and a session secret of at least 32 characters.
- [x] Add no-store response headers to application and admin endpoints.
- [ ] Security review of public submission endpoint, admin session and database permissions.

## 5. Application behaviour

- [x] Correct lesson progress to derive from completed lessons rather than a fixed 25% increment.
- [x] Prevent duplicate XP for already completed lessons in the current session.
- [x] Add a completion action for lessons without a quiz.
- [x] Clarify progress and profile changes are session-only.
- [ ] Verify learner progress persistence and account lifecycle before any production learner-data claims.
- [ ] Test mobile and desktop registration, enrolment, lesson, quiz and admin flows.

## 6. Engineering verification

- [x] Add a GitHub Actions workflow for automated tests, TypeScript and production-build checks.
- [x] Add Vercel-compatible serverless AI routes for tutor, case analysis, fictional interview role-play and synthetic case generation.
- [x] Keep the Gemini API key server-side through a shared client helper.
- [x] Disable AI requests by default unless CRIMIVEX_AI_ENABLED=true is explicitly configured.
- [x] Remove AI deception scoring, stress scoring, micro-expression claims and human-instructor impersonation.
- [x] Add automated catalogue, quiz-answer, unique-ID, lesson-progress, AI-route safety, paused sponsorship intake and protected admin-read tests.
- [x] Vercel production build command completed on the earlier preview commit.
- [x] Latest GitHub Actions run #431 passed all 14 automated tests, `npm ci`, `npm audit --audit-level=high` (0 vulnerabilities), `tsc --noEmit`, the Vite production client build and the Express server bundle on commit `9be2b580897c49b415af6763fd3d59a37d84ac5c`.
- [ ] Latest Vercel preview build must complete successfully after the latest UI and privacy changes. Vercel's deployment API currently refuses new builds with HTTP 402 (`api-deployments-free-per-day`, retry after 24 hours).
- [x] Identified the last READY preview as stale: it was built from commit `1191a7fa73290da16a54158e9cd25354151cb82e`, not the current PR head. Its page still displayed the older KSh 3,000 fee and campaign language; it is not accepted as current-version browser evidence.
- [ ] Review deployment logs and runtime errors for the current PR head after a fresh preview becomes available.
- [x] Split major Academy sections into lazy-loaded chunks; latest entry chunk is 426.66 kB (120.26 kB gzip) in the passing CI build.
- [ ] Review the remaining dependency-level `punycode` deprecation warning (the security audit found 0 vulnerabilities at high severity).
- [x] Commit `package-lock.json`; CI uses `npm ci` whenever the lockfile is present.
- [ ] Confirm no secrets or private environment values are exposed.
- [ ] Perform responsive browser acceptance on a small Android viewport and desktop against the current PR head, not the stale preview.
- [ ] Approve AI access controls, rate limits and usage budgets before enabling CRIMIVEX_AI_ENABLED.
- [ ] Test all AI routes with the configured provider key and confirm safe 503/502 handling.
- [x] Add a best-effort per-instance administrator login throttle and test repeated failed attempts.
- [ ] Configure platform-level administrator and AI API rate limiting before production release.
- [x] Add and unit-test a read-only `/api/health` endpoint; its response explicitly does not claim external dependency health.
- [ ] Verify admin and sponsorship API routes, authentication and database persistence with non-sensitive test data.
- [ ] Confirm `/api/health` returns HTTP 200 on the latest Vercel preview after the route was added; the previous preview returned 404 before the fix.

## 7. Documentation

- [x] Academic course inventory audit updated.
- [x] Forensic lab QA review updated.
- [x] CRIMIVEX Academy Product Guide Book draft created.
- [x] Draft data-handling notice created.
- [x] This release checklist records status and evidence.

## Release decision

**Not production-ready yet.** The review branch is a preview candidate only. Production release requires the outstanding legal/privacy, authenticated application-review, TypeScript, latest deployment, runtime, subject-matter and browser acceptance gates to pass. The PR must remain unmerged until these are resolved.


## 8. Current integration-branch release status (12 December 2026)

This addendum supersedes stale branch/run references above where they conflict. The current working branch is `integration/quality-review-on-backend`, and PR #8 targets `audit/founder-access-publications`. The protected `main` branch remains unchanged. The PR remains a draft and is not approved for merge or production release.

- [x] Add a navigable Developer & Engineering Centre page documenting CRIMIVEX Technology component boundaries, engineering lifecycle and developer security rules.
- [x] Replace simulated Security & Backup controls with a transparent Security, Privacy & Data Protection page that distinguishes policy requirements from deployed controls.
- [x] Remove the insecure fast SHA-256 administrator password verification fallback; administrator password verification now accepts bcrypt or the supported scrypt formats only.
- [x] Add regression tests for SHA-256 rejection, bcrypt verification and administrator session signature validation.
- [ ] Run and inspect a fresh CI result on the latest integration branch head after these authentication changes.
- [ ] Replace the per-instance administrator login throttle with trusted platform-level or shared-store rate limiting before production.
- [ ] Verify admin sign-in, logout, application review and database persistence against an isolated staging database with configured secrets.
- [ ] Complete the privacy notice: confirm controller details, lawful basis, retention, rights process, processor/subprocessor and transfer disclosures, contact route and incident procedure; obtain appropriate Kenyan privacy/legal review.
- [ ] Implement and test real privacy request handling (access, correction, export and deletion) and persistent optional-consent records before claiming those capabilities.
- [ ] Verify actual backup encryption, backup retention, restore drills, monitoring and incident response; the UI does not implement these services.
- [ ] Complete independent forensic subject-matter review and lesson-level source validation.
- [ ] Complete authenticated browser acceptance on mobile and desktop using the latest staging build.
- [ ] Verify live deployment, health endpoint, runtime logs, environment configuration and rollback on the latest release candidate.

**Current release decision remains: NOT PRODUCTION-READY.** Passing CI verifies the configured automated checks only. It does not establish operational hosting, configured credentials, privacy-law compliance, external provider delivery, production backups or end-to-end live user journeys.


### Additional cross-runtime security fixes

- [x] Enforce `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true` in the sponsorship API itself, before database access; a configured database can no longer accidentally enable public intake.
- [x] Ignore client-supplied supporting-document metadata in the application insert; the current application flow does not accept supporting files.
- [x] Remove duplicate direct-Gemini endpoints from the Express/AI Studio server entry point.
- [x] Route Express AI requests through the same shared handlers as Vercel, preserving the explicit AI feature gate and input validation.
- [x] Add regression tests for intake kill-switch behavior and Express/serverless route parity.
- [ ] Verify the full application against a configured staging database and auth provider; code-level tests do not prove remote service configuration.


### Vercel Hobby function-cap remediation and isolated schema verification

- [x] Consolidate four administrator endpoints behind `api/admin-router.ts` and four AI endpoints behind `api/ai-router.ts`; shared handlers now live under `server/handlers` and remain reused by the Express/AI Studio bridge.
- [x] Add Vercel rewrites for `/api/admin/:route*` and `/api/ai/:route*` to their consolidated functions.
- [x] Reduce deployable API function entrypoints from 14 to 8, within the Vercel Hobby limit of 12.
- [x] Add regression tests for rewrite configuration, dispatcher method guards and Express shared-handler routing.
- [x] Run migration 002 preflight on the isolated Neon preview branch; Neon Auth user table and UUID identity passed.
- [x] Apply additive migration 002 only to the isolated Neon preview branch and verify all six new Academy identity/progress tables and key constraints. No production/default branch migration was run.
- [ ] Re-run CI on the latest consolidation commit and obtain a new READY Vercel preview.
- [ ] Configure branch-scoped preview database/auth environment values through the approved secret-management workflow; do not copy privileged secrets into chat or source control.
- [ ] Complete live sign-in and learner API tests using the configured preview environment.

The prior Vercel preview failed with `exceeded_serverless_functions_per_deployment`: the Hobby plan permits at most 12 functions, while the pre-consolidation code exposed 14. The source consolidation addresses this exact limit; the next deployment must confirm it.


### Latest CI, Neon Auth and deployment gate update

- [x] Latest integration head `3724f36ee17c8d1933c4cba2fc530c226c0794b9` passed both GitHub Actions workflow runs (TypeScript, automated regression tests and production build).
- [x] Vercel function consolidation leaves 8 API entrypoints, below the Hobby limit of 12; this is verified from the current source tree.
- [x] On the isolated Neon preview branch only, disabled new email/password sign-ups pending privacy approval and set the Auth application name to CRIMIVEX Academy. Existing sign-in remains enabled.
- [ ] A new Vercel preview build is still required to verify the consolidated functions. The first attempt used the pre-consolidation 14-function commit and failed at the Hobby 12-function cap. A retry was blocked by Vercel API deployment quota (HTTP 402; retry after 24 hours). No billing or plan change was made.
- [ ] The currently assigned production alias still serves the protected `main` deployment at commit `c167918f8596fd3276daa28adc8f5e8fe35d2b42`, whose HTML title is still the starter title and whose `/api/health` route returns 404 because those newer API routes are not on main. The integration branch has the CRIMIVEX title and health route, but is not yet released to production.
- [ ] After the Vercel quota resets, deploy the latest integration head, test `/api/health?deep=1`, sign-in and learner endpoints, then complete review/merge approval before any production promotion.


### Learner registration privacy gate

- [x] The preview Neon Auth branch rejects new sign-ups while keeping existing sign-in enabled.
- [x] The learner access UI now offers sign-in only, explains that new registration is paused, and no longer collects financial-assistance categories during account setup.
- [x] Add a regression test preventing the learner modal from calling sign-up or collecting financial-status categories while intake is paused.
- [ ] Re-enable account creation only after the full privacy notice, email verification/delivery, data retention, and user-rights workflow are approved and tested.
