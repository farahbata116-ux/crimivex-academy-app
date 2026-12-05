# CRIMIVEX Academy — Product Guide Book

**Tagline:** Learn. Investigate. Lead.  
**Product:** CRIMIVEX Academy  
**Document type:** Product Guide Book — review draft  
**Status:** Draft for editorial and operational review  
**Branch:** `quality/forensic-lab-accuracy`

## 1. Product identity and scope

CRIMIVEX Academy is an independent, unregistered educational initiative in development focused on criminology, criminal justice, forensic science and cybersecurity learning. It is not an accredited institution, forensic laboratory or provider of government-accredited degrees or qualifications. Its simulations and case exercises are educational illustrations, not real forensic examinations or operational investigative services.

## 2. Current source catalogue

The inspected application source contains six course records:
- CRIM-101 — Introduction to Criminology and Criminal Justice
- CSI-101 — Crime Scene Investigation Fundamentals
- CYBER-301 — Cybersecurity Bootcamp
- CYBER-302 — Threat Intelligence & Cyber Reconnaissance
- FOR-401 — Digital Forensics & Incident Response
- CRIM-202 — Victimology & Support Systems

The review branch contains curriculum drafts for all six records: 50 modules, 51 lessons and 44 knowledge checks in total. CRIM-101 has 10 modules, 11 lessons and 4 knowledge checks; the five other courses have one knowledge check per module. This does not mean every course is approved, accredited, released or fully tested. The catalogue count must not be inflated to match a proposed thirteen-course target.

## 3. Learning pathways

### CRIM-101
Foundational criminology, criminal justice, legal frameworks, crime causation, measurement, victimology, evidence principles, penology and juvenile justice.

### CSI-101
Lawful authority, scene safety, contamination prevention, documentation, search planning, evidence handling, chain of custody and reporting limitations.

### CYBER-301
Defensive cybersecurity foundations, risk, networks, identity, endpoint hardening, monitoring, incident response, vulnerability management, cloud/mobile protection and governance.

### CYBER-302
Threat intelligence requirements, threat modelling, responsible OSINT, indicator interpretation, feed quality, analytic confidence, reporting and governance.

### FOR-401
Digital evidence authority, preservation, acquisition planning, file systems, operating-system artefacts, mobile and network evidence, validation, reporting and incident-response case synthesis.

### CRIM-202
Victimology, rights, trauma-informed communication, safeguarding, referral, accessibility, inclusion and recovery-oriented service evaluation.

## 4. Learning and assessment

Specialist course drafts currently use one structured lesson and one knowledge-check question per module. CRIM-101 has its existing 11 lessons and current quiz distribution. Knowledge checks are formative learning aids and do not alone establish professional competence. Assessment weighting, pass thresholds and practical assessment requirements require review against actual application logic before public claims are made.

## 5. Duration

Course duration metadata retains approximate self-paced estimates for CRIM-101 (approximately 6 hours), CSI-101 (approximately 4 hours) and CRIM-202 (approximately 3.5 hours), based on lesson-duration metadata. CYBER-301, CYBER-302 and FOR-401 are marked as workload not estimated because no structured practice-hour breakdown is present. Add activities and learner-tested duration estimates before assigning hours.

## 6. Safe and ethical use

Learners must:
- Work only within lawful authority, defined scope and their competence.
- Use synthetic datasets and designated training environments.
- Protect personal, confidential and sensitive information.
- Preserve original records and document methods, assumptions and deviations.
- Distinguish observations, interpretations and conclusions.
- State uncertainty and limitations; never claim unsupported forensic certainty.
- Avoid unauthorised scanning, account access, device examination or collection of private information.

## 7. API health endpoint

`GET /api/health` and `HEAD /api/health` confirm that the serverless health route responds. The response explicitly reports dependencies as not checked; it does not establish database, AI-provider, payment or other integration availability.

AI learning assistant limitations

AI outputs are generated educational text and may be inaccurate. Serverless routes exist for tutor responses, educational case analysis, fictional interview role-play and synthetic case generation, but requests are disabled by default until access controls, rate limits and usage budgets are approved. The assistant must not be treated as a human instructor, investigator, lawyer, forensic examiner or expert witness. The fictional interview role-play cannot assess truthfulness, deception, guilt, credibility, stress or micro-expressions. Case-analysis outputs are not forensic reports, legal advice or validated conclusions. Do not submit personal, confidential or real case evidence.

## 8. Forensic simulation disclaimer

Fingerprint, DNA, ballistics, cyber-signature and bloodstain exercises are simplified educational illustrations. Their outputs are not validated forensic conclusions, AFIS matches, DNA match statistics, firearm identifications, malware verdicts or determinations of event sequence. They must not be used in real investigations or legal proceedings.

## 9. Applications, privacy and account limitations

The sponsorship application endpoint is designed to store a submitted name, email, optional phone, selected assistance category, optional promotional code and consent in `public.sponsorship_applications`, with a related entry in `public.application_audit_log`, when the database is configured. Public intake is currently paused in both the form and API until the full privacy policy, retention schedule, data-subject rights process and controller/processor details are approved. The public API remains disabled unless the explicit environment flag CRIMIVEX_APPLICATION_INTAKE_ENABLED is set to true after approval. Sponsorship award creation is separately disabled until funding, eligibility rules and written award terms are confirmed. The form does not send National ID or upload supporting documents. The admin tab renders the dedicated SponsorshipAdminView, which calls the protected application-review API after administrator sign-in. The separate generic AdminDashboardView component is not the active review interface.

Learner profile, enrolment, progress and XP interactions are prototype/session-only unless a verified persistent service is implemented. The payment gateway and certificate registry are not connected. Certificate issuance and verification actions are disabled. Administrator authentication accepts bcrypt or scrypt password hashes only and requires a session secret of at least 32 characters.

## 10. Product readiness

A course is not release-ready solely because source content exists. Readiness requires:
1. Editorial and subject-matter review.
2. Verified references and jurisdictional accuracy.
3. Working learner navigation and assessment.
4. Correct progress and enrolment persistence.
5. Responsive mobile and desktop acceptance.
6. Security, privacy and access-control review.
7. Successful automated tests, TypeScript checks and production build.
8. Preview deployment review and release approval.

## 11. References

An initial authoritative reference register is maintained in `docs/ACADEMY_AUTHORITATIVE_REFERENCES.md`. It includes NIJ crime-scene guidance, NIST cybersecurity and incident-response publications, MITRE ATT&CK, SWGDE digital-evidence best practices and the UN victims' rights declaration. These sources are reference materials only; they do not endorse CRIMIVEX Academy. Kenya-specific legal authorities and expert review remain required.

## 12. Document control

This guide book describes the review-branch curriculum and known limits. Update it when the actual source, interface, assessment rules or product scope changes. Do not describe proposed features as delivered or untested work as verified.


## Current pricing and intake status

No course fee is currently published or approved in the prototype. Unset course prices display as “Not published”; there is no default KSh 3,000 fee. Registration, sponsorship application and financial-assistance intake are paused. No sponsorship award is being offered or awarded.
