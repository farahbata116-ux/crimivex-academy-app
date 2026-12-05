# CRIMIVEX Academy

**Learn. Investigate. Lead.**

CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is developing self-paced learning materials in criminology, criminal justice, forensic science and cybersecurity.

## Current source catalogue

The application source currently contains six course records:

- CRIM-101 — Introduction to Criminology and Criminal Justice
- CSI-101 — Crime Scene Investigation Fundamentals
- CYBER-301 — Cybersecurity Bootcamp
- CYBER-302 — Threat Intelligence & Cyber Reconnaissance
- FOR-401 — Digital Forensics & Incident Response
- CRIM-202 — Victimology & Support Systems

Course content and assessment logic are still under editorial and subject-matter review. The source catalogue contains six course records; no thirteen-course total is claimed.

## Prototype capabilities

- Educational forensic simulations for selected fingerprint, DNA, ballistics, cyber-signature and bloodstain concepts.
- Fictional, synthetic case-study exercises.
- Course lesson and knowledge-check interfaces.
- Session-only learner progress and learning points.
- Read-only `/api/health` endpoint reports route availability without claiming dependency checks.
- Serverless AI learning routes for tutor responses, educational case analysis, fictional interview role-play and synthetic case generation; provider access depends on the server-side Gemini API key and still requires live runtime testing.
- Protected sponsorship-application review interface; public application intake is currently paused.

## Important limitations

- This is a prototype; learner progress and XP are not persisted to a permanent learner account.
- Payment processing is not connected.
- Certificate issuance, printing, download, sharing and verification are disabled; no operational credential registry is connected.
- Sponsorship application intake is paused in the UI and API pending approval and publication of a complete privacy notice and retention policy.
- The generic admin and instructor screens contain prototype-only controls; do not treat local interface changes as production records.
- Forensic simulations use simplified or synthetic teaching data and do not produce validated forensic conclusions.

## Legal and educational notice

CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is **not accredited**, **not a forensic laboratory**, and does **not award government-accredited degrees or qualifications**. It is not a law-enforcement agency. Its lessons and simulations are educational only and are not a substitute for professional training, legal authority, laboratory procedures or expert supervision.

## Website

[CRIMIVEX Academy preview](https://crimivex-academy-website-upgrade.vercel.app/)

## Project documentation

- [CRIMIVEX Academy Product Guide Book](docs/CRIMIVEX_ACADEMY_PRODUCT_GUIDE_BOOK.md)
- [Academic Course Inventory Audit](docs/ACADEMIC_COURSE_INVENTORY_AUDIT.md)
- [Forensic Lab QA Review](docs/FORENSIC_LAB_QA_REVIEW.md)
- [Authoritative Reference Register](docs/ACADEMY_AUTHORITATIVE_REFERENCES.md)
- [Privacy and Data Handling Notice Draft](docs/PRIVACY_AND_DATA_HANDLING_NOTICE_DRAFT.md)
- [Admin and Application Service Configuration](docs/ADMIN_AND_APPLICATION_SERVICE_CONFIGURATION.md)
- [Release Readiness Checklist](docs/CRIMIVEX_ACADEMY_RELEASE_READINESS_CHECKLIST.md)

## Local quality commands

- `npm ci` — install the exact dependency tree recorded in the committed lockfile.
- `npm test` — catalogue, quiz-index, unique-ID, lesson-progress, AI-route safety, paused sponsorship intake, protected admin reads and login-throttle tests.
- `npm run lint` — TypeScript check.
- `npm run build` — Vite client build and server bundle.

## Development status

All current work is on the `quality/forensic-lab-accuracy` review branch and is not merged into `main`. The branch must pass TypeScript, production build, deployment, privacy, security, subject-matter and browser acceptance checks before any production release is considered.

**Founder & Curriculum Director:** Farah Abdi Hassan
