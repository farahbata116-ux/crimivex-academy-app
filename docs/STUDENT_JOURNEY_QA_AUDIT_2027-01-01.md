# CRIMIVEX Academy — Student Journey and Release Audit
**Updated:** 1 January 2027, after assessment and Founder certificate-review deployment  
**Production:** https://crimivex-academy.onrender.com  
**Repository:** https://github.com/farahbata116-ux/crimivex-academy-app  
**Live commit verified in this work:** `18b7a315eb55b894a433dd4d3eff71bc6c1dc6fa`

## Executive status

The production service is deployed and the Neon database health check is connected. Assessment scoring and a Founder-only certificate review/issuance endpoint are now implemented. This is **not yet a full operational launch**: no authenticated student has completed the end-to-end journey, no assessment attempts or certificates exist, and all eight governance gates remain locked.

## Current verified catalogue state

A read-only query of the production Neon branch confirmed:

- **13 course catalogue records exist: 12 are published and ETH-101 is staged as draft.**
- CRIM-101 is marked published; 11 other specialist course records carry `metadata.contentStatus = founder_approved`.
- Course 13 is now mapped to ETH-101 — Foundations of Forensic Ethics. Its eight-module curriculum and handbook are in the repository; the production catalogue row is draft with `contentStatus = staged_review` until the Founder completes the `course_13_alignment` gate.
- **12/12 virtual-lab catalogue records are published.**
- The learner-facing lab framework defines 12 departments, each with three progressive fictional practicals, apparatus/tool lists, measurement concepts and environmental/context notes.
- A 12-lab text apparatus catalogue now documents generic equipment purpose, parts, principles, measurements and limitations. It is not a visual library; original/licensed apparatus images, labelled diagrams, captions and specialist review remain outstanding.
- The 12-course module framework uses a shared lesson builder. This provides structured module lessons and knowledge checks, but it does not prove that every course has a fully bespoke handbook, reviewed references, complete diagrams, recorded instructor media or specialist sign-off.
- The app includes 12 interactive simulation stations. Stations supplement rather than replace the three-practical lab learning framework.

### Curriculum reconciliation still required

The current 13-course catalogue is:

1. CRIM-101 — Introduction to Criminology and Criminal Justice
2. CRIM-202 — Victimology & Support Systems
3. CRIM-203 — Criminal Law, Evidence and Courtroom Practice
4. CSI-101 — Crime Scene Investigation Fundamentals
5. CSI-202 — Forensic Photography and Scene Documentation
6. CYBER-301 — Cybersecurity Bootcamp
7. CYBER-302 — Threat Intelligence & Cyber Reconnaissance
8. FIN-401 — Financial Crime, Fraud and Anti-Money Laundering
9. FOR-401 — Digital Forensics & Incident Response
10. FOR-402 — Forensic Biology, DNA and Serology
11. FOR-403 — Forensic Chemistry and Toxicology
12. OSINT-401 — Open-Source Intelligence and Digital Investigations
13. ETH-101 — Foundations of Forensic Ethics

Five standalone handbook files are present for the Courses 07–11 sequence (CYBER-302, FIN-401, FOR-401, FOR-402 and FOR-403), in addition to their structured module/knowledge-check content. Their existence does not constitute independent scientific, legal or academic sign-off; verify source currency, assessment mapping, accessibility and alignment before opening the relevant gate.\n\nThe Course 13 mapping is now reconciled: the unused, un-enrolled PSY-301 catalogue slot was safely remapped to ETH-101 — Foundations of Forensic Ethics. No PSY-301 enrolments or assessment attempts existed at the time of the change. ETH-101 remains draft and not enrolable until the `course_13_alignment` gate is approved.

## Student journey and feature status

| Area | Current verified state | Still required |
|---|---|---|
| Public site and deployment | Render deployment is live; deep health returned database connected | Repeat full browser visual and mobile acceptance after final changes |
| Registration/profile | Neon Auth and profile endpoint exist; profile creation requires verified email | Test actual sign-up and resolve any verification-email configuration mismatch |
| Course catalogue | 13 published catalogue records | Review course-by-course lesson depth, references, handbooks and assessment quality |
| Enrolment | Pending request and administrator review APIs exist | Test with a real authorised student and administrator account |
| Lesson progress | Authenticated server endpoint exists and checks active enrolment | Verify persistent progress through a real learner session |
| Assessments | Server-side assessment endpoint and Founder-configured assessment panel are deployed; pass threshold is 80% in the assessment workflow | Real learner submission and persistence test; formal pass-threshold gate remains locked |
| Virtual labs | 12 published catalogue records; 12 lab framework sections with three practicals each | Specialist review, real media assets, captions/transcripts, learner submission persistence and authenticated testing |
| Certificates | Founder-only review endpoint, eligibility checks, unique CRV reference, registry insertion and audit logging deployed | Real eligible learner test; issuance gate remains locked; no records exist |
| Email | Persistent outbox and bounded retry workflow exist | Configure approved provider credentials and verified sender; test delivery to a controlled address |
| VERITAS AI | Server-side route exists and student access is gated | Complete provider credential, safety and output review before Founder release |
| Payments | Live payment gate exists | Keep disabled until a payment provider and compliant reconciliation process are deliberately selected |
| Human staff | Role and invitation controls exist | Recruit and verify real people; do not present virtual tutor personas as employees |
| Governance | Eight Founder-only gates exist | All 8 are currently disabled; record evidence-based approvals before enabling relevant functions |

## Production database snapshot

Read-only counts at the time of this update:

- Course catalogue: 13 records (12 published; ETH-101 draft).
- Virtual lab catalogue: 12 published records.
- Assessment attempts: 0.
- Certificate registry: 0.
- Governance gates: 8; enabled: 0.
- No real learner completion or award should be inferred from an empty activity register.

The zero counts are not defects to be hidden. Do not fabricate learner, attempt, certificate, payment or support records.

## Release gates (all currently locked)

1. Wave 1 human staff recruitment.
2. Non-administrator staff invitations.
3. Student VERITAS AI tutoring.
4. Live certificate issuance.
5. Live payment processing.
6. Formal approval of the 80% assessment pass threshold.
7. Course 13 curriculum alignment.
8. Courses 07–11 curriculum alignment.

## Priority completion sequence

1. Complete Founder review of the reconciled ETH-101 Course 13 curriculum and the Courses 07–11 alignment gate; ETH-101 is staged as draft.
2. Review each course for bespoke learning outcomes, substantive lessons, current references, accessible learner materials, formative work, final assessment, answer keys and rubrics.
3. Complete the 12 lab media and apparatus library: technically verified diagrams/images, labelled parts, captions/transcripts and specialist review.
4. Resolve and test verified-email sign-up/profile creation without weakening Founder-account protection.
5. Run a controlled student/admin acceptance test covering registration, enrolment, approval, lesson progress, assessment and certificate eligibility.
6. Configure and test transactional email only after a verified sender and approved credentials are available.
7. Complete human recruitment and AI safety review; keep student AI locked until then.
8. Review evidence for each governance gate and enable only those the Founder expressly approves.
9. Repeat production build, regression, security, mobile and end-to-end checks; publish a dated acceptance report.

## Institutional and evidence safeguards

- No accreditation, university degree, government recognition or UNODC/INTERPOL affiliation is implied.
- All laboratory practicals use fictional/synthetic materials and are not real forensic examinations or admissible evidence.
- Legal and specialist scientific material requires competent external review before it is represented as professionally authoritative.
- Do not claim full launch readiness until authenticated end-to-end tests and the relevant academic/governance reviews pass.
