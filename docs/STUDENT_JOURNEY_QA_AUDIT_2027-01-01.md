# CRIMIVEX Academy — Student Journey and Release Audit
**Audit date:** 1 January 2027  
**Environment:** Render production service connected to Neon project  
**Scope:** Course catalogue, course content, virtual labs, account/auth configuration, enrolment, progress, assessment, certificates, email and governance  
**Overall status:** Partially implemented. The latest application deployment is live, but the complete student journey has not passed browser-based end-to-end testing.

## Verified completed work
- Neon course catalogue contains 13 records; all 13 have `course_status = published`.
- The 12 newly published courses have `metadata.contentStatus = founder_approved`.
- The 12 new course records have structured learner modules and quiz questions connected in `src/data/academyData.ts` through `src/data/courseModules.ts`. The previous empty module arrays were the reason the enrolment API rejected those courses; this has been corrected.
- The public catalogue descriptions no longer describe the 12 courses as planned or in development.
- Neon contains 12 published virtual-lab catalogue records. The learner lab framework contains 12 lab sections, each with three practical activities, apparatus/tool lists, measurement concepts and environmental/context notes.
- Neon Auth is provisioned; email/password sign-up is enabled and the Render service has the expected database/auth URL variable names.
- Render build and deploy for commit `ef9571c817a1f476e6420960f5d224b8ef037957` succeeded; the service process logged that it started on port 10000.
- Student enrolment requests are designed to be pending until manual administrator review. The checkout page does not collect payment.
- Lesson progress has a server endpoint that requires an active student profile and active enrolment.
- Certificate verification has a public read-only endpoint. Certificate issuance remains locked.

## Student journey checks and gaps

| Stage | Verified state | Remaining issue |
|---|---|---|
| Public landing page and navigation | Render service is live | Rendered visual/browser inspection not completed |
| Student sign-up | Neon Auth email/password sign-up enabled | No browser test; zero Academy profiles currently exist |
| Profile activation | `/api/academy/me` creates the Academy profile after a qualifying authenticated session | API currently requires `emailVerified = true`, while Neon Auth configuration does not require or automatically send verification on sign-up; this configuration mismatch needs resolution |
| Course catalogue | 13/13 database records published; 12 new courses have module content connected | Browser visibility not tested |
| Enrolment request | API and manual-review workflow exist; new course module arrays are now non-empty | No student test account or test enrolment was created |
| Administrator approval | API requires an active administrator and a verification note | Not browser-tested |
| Lesson access and progress | Lesson content and progress API exist; progress requires active enrolment | No authenticated test; no progress rows exist |
| Assessments | Quiz questions are present in course lesson data | No assessment-submission route is registered in the Express server; assessment-attempt persistence and a course-level final assessment need implementation |
| Virtual labs | 12 published lab records and 12 learning-framework sections, each with three practicals | Authenticated submission not browser-tested |
| Certificates | Public verification endpoint exists | No certificate issuance endpoint/records; live issuance gate remains disabled |
| Email notifications | Email outbox/admin retry route exists | Route expects `RESEND_API_KEY` and `CRIMIVEX_EMAIL_FROM`; these variables are not configured on Render. Existing SMTP-named variables do not satisfy this handler |
| Governance | 8 gates exist | 0/8 enabled; AI tutoring, live payments, certificate issuance, staff invitations/recruitment, 80% threshold and curriculum alignment remain locked |

## Curriculum reconciliation
The current catalogue has 13 courses: CRIM-101 plus 12 additional courses. The previously specified separate Course 13, **Foundations of Forensic Ethics**, is not present as a distinct catalogue record. The `course_13_alignment` gate remains disabled. Resolve the intended 13-course structure before claiming full curriculum alignment.

## Browser test limitation
The requested public browser QA run did not start because the connected browser automation wallet reported an insufficient balance of -USD 0.25. No funds were added. No account, enrolment, payment, email or certificate test records were created. Therefore the public UI and authenticated workflows are marked **not tested**, not passed.

## Recommended next engineering actions
1. Resolve the email-verification/profile-creation mismatch without weakening Founder-account protection.
2. Implement and wire authenticated assessment-attempt recording, a course-level final assessment and the approved pass-threshold rule.
3. Reconcile the separate Foundations of Forensic Ethics course and curriculum gate.
4. Configure a supported transactional email provider using approved credentials; then test delivery to a controlled address.
5. Keep payment processing and certificate issuance disabled until their respective controls and approval gates are reviewed.
6. Run the signed-out public journey and authenticated student/admin journeys in a test account; record screenshots and results. Do not use a real payment or issue a live certificate during QA.

## Important institutional notice
Founder approval of course publication does not create TVETA, university or professional accreditation. Kenyan legal content requires current legal review; specialist scientific content requires appropriate subject-matter review. Virtual lab activities use synthetic educational material and are not operational forensic examinations or admissible evidence.
