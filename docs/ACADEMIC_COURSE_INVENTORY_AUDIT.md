# CRIMIVEX Academy — Academic Course Inventory Audit

**Audit baseline:** `main` at `c167918f8596fd3276daa28adc8f5e8fe35d2b42`  
**Review branch:** `quality/forensic-lab-accuracy`  
**Scope:** Six existing top-level records in `ACADEMY_COURSES`; this audit does not create or imply additional courses.

## Course inventory and branch progress

| Course ID | Course | Declared modules | Main baseline | Review branch |
|---|---|---:|---:|---:|
| CRIM-101 | Introduction to Criminology and Criminal Justice | 10 | 10 populated | Existing; approximately 6 hours recorded lesson workload |
| CSI-101 | Crime Scene Investigation Fundamentals | 8 | Empty | 8 modules / 8 lessons / 8 checks; approximately 4 hours |
| CYBER-301 | Cybersecurity Bootcamp | 10 | Empty | 10 modules / 10 lessons / 10 checks |
| CYBER-302 | Threat Intelligence & Cyber Reconnaissance | 8 | Empty | 8 modules / 8 lessons / 8 checks |
| FOR-401 | Digital Forensics & Incident Response | 8 | Empty | 8 modules / 8 lessons / 8 checks |
| CRIM-202 | Victimology & Support Systems | 6 | Empty | 6 modules / 6 lessons / 6 checks; approximately 3.5 hours |

**Verified catalogue count:** six course records, 50 modules, 51 lessons and 44 knowledge checks in the current review-branch source. CRIM-101 has 10 modules, 11 lessons and 4 knowledge checks; each of the five newly populated courses has one knowledge check per module. The earlier thirteen-course ambition remains an unverified target; no additional course titles have been invented to reach it.

## Separate video-library briefs

The separate video-library topic categories are production briefs, not additional course records or completed video assets. They must not be counted as delivered courses or published videos.

## Review-branch content delivered

### CSI-101 — Crime Scene Investigation Fundamentals
Eight modules cover lawful authority and ethics, safety, contamination prevention, documentation, search planning, evidence handling, chain of custody, and reporting limitations. Each module has one lesson and one knowledge check. The material is educational and does not authorise real-world scene work.

### CRIM-202 — Victimology & Support Systems
Six modules cover victimology foundations, rights and procedural fairness, trauma-informed communication, safeguarding and referral, accessibility, and recovery-oriented evaluation. The lessons avoid victim-blaming, unsupported credibility judgments and guarantees of legal outcomes.

### CYBER-301 — Cybersecurity Bootcamp
Ten modules cover defensive foundations, risk assessment, networking, identity and access, hardening, monitoring, incident response, vulnerability management, cloud/mobile protection and governance. Exercises are designed around synthetic scenarios and authorised environments; they do not instruct unauthorised access or exploitation.

### CYBER-302 — Threat Intelligence & Cyber Reconnaissance
Eight modules cover intelligence requirements, threat modelling, responsible public-source research, IOC interpretation, feed quality, analytic bias, reporting and programme governance. OSINT guidance emphasises lawful passive collection, privacy minimisation, provenance and corroboration.

### FOR-401 — Digital Forensics & Incident Response
Eight modules cover authority and ethics, preservation and acquisition planning, file systems and metadata, operating-system artefacts, mobile evidence, network evidence, validation and reporting, and an integrated case-file capstone. Hashes and artefacts are explained with their limitations; no training exercise is presented as a real forensic examination.

## Duration and instructional design note

The source retains approximate self-paced estimates for CRIM-101 (6 hours), CSI-101 (4 hours) and CRIM-202 (3.5 hours), based on their lesson-duration metadata. CYBER-301, CYBER-302 and FOR-401 have no defensible workload estimate yet; their hour values were removed and the catalogue labels now state that workload is not estimated. Add structured practice and learner-tested time estimates before assigning hours.

## Release and verification gates

- [ ] Editorial review by a qualified subject-matter reviewer.
- [x] Add an initial authoritative reference register covering all six courses and Kenyan data-protection sources.
- [ ] Verify lesson-level citations, jurisdiction and current source versions.
- [ ] Confirm course duration, assignments, assessment weighting and pass rules.
- [ ] Verify lesson navigation, quiz scoring, progress persistence and enrolment flow.
- [ ] Run TypeScript and production build checks.
- [ ] Run responsive browser acceptance tests on mobile and desktop.
- [ ] Review access control, data handling, privacy and certificate claims.
- [ ] Reconcile any claim of a thirteen-course catalogue against approved source records.
- [ ] Review the preview deployment before merge or release.

## Status

Content is committed to the review branch only. It is not merged into `main`, and no production release is claimed by this document.
