# CRIMIVEX Academy — Registration and Learning Implementation Plan

Status: implementation specification; not a claim that these features are already implemented.
Target: the existing CRIMIVEX Academy application and its existing Neon database. Do not create a replacement platform, duplicate database, or modify either legacy demo.

## Non-negotiable product boundaries

- CRIMIVEX registration, authentication, course enrolment, learning records and certificates belong to CRIMIVEX.
- UNODC registration, authentication, course records and certificates remain on UNODC's own platform. No shared login, data import, implied partnership, or CRIMIVEX-issued UNODC credential.
- Preserve the three CRIMIVEX admission pathways: Standard Registration; Financial Aid / Sponsorship; Disability Support.
- All pathways use one CRIMIVEX identity and one academic record, but distinct application, eligibility, funding and approval rules.
- Academic access and assessment standards are equivalent across pathways. Approved funding changes fees, not learning outcomes or grading.
- Preserve the existing project, production database and brand assets. Do not replace, reset, seed destructive data into, or fork the production database.
- Independent educational initiative. Do not imply accreditation, government status, university status, or external affiliation.

## Official identity and visual language

Use the current CRIMIVEX Academy identity consistently:
- Primary blue: #009EDB
- Gold: #D4AF37
- Light grey: #E5E7EB
- Yellow: #FFD700
- White: #FFFFFF
- Main text: #222222
- Tagline: Learn. Investigate. Lead.

Use blue for navigation, course titles and primary actions; gold for key concepts, definitions and academic callouts; grey for neutral panels and supporting information; yellow for cautions, safety notices and reminders. Maintain readable contrast, keyboard focus, responsive layouts and accessible labels. Do not introduce a competing palette or use another institution's logo, name, or interface assets.

## Implementation order

### Phase 1 — Repository and production audit
1. Inventory existing registration, Neon Auth, profiles, admission/sponsorship APIs, payment references, course catalogue, lesson content, assessments, roles, certificates and admin workflows.
2. Identify existing tables and migration history before designing schema changes.
3. Record which functions are live, preview-only, incomplete or untested.
4. Protect existing student, application, certificate and evidence records. Back up before any schema migration.
5. Do not expose secrets or copy real applicant documents into development fixtures.

### Phase 2 — Three-pathway registration and account lifecycle
All applicants create or sign in to a CRIMIVEX platform account. A pathway application is attached to that account and has a traceable reference.

**Pathway A — Standard Registration**
1. Create account / verify email / sign in.
2. Select course and review the current approved fee schedule before payment.
3. Generate a unique payment reference; accept only verified payment confirmation from a configured provider or authorised admin reconciliation.
4. Issue receipt and activate enrolment only after confirmed payment.
5. Keep tuition and certificate charges separately itemised. Never infer a fee amount from old drafts; use the approved live fee schedule.

**Pathway B — Financial Aid / Sponsorship**
1. Create account / verify email / sign in.
2. Complete a private needs-assessment form and select course(s).
3. Upload supporting letter/document through authenticated, private storage.
4. Accept only the configured categories of supporting authority; allow admin to verify authenticity without exposing documents publicly.
5. Track submitted, under_review, more_information_required, approved, declined, waitlisted and enrolled states.
6. Founder/authorised administrator records decision, reason, date and scope (full or partial support).
7. Enrol only after approval and any remaining payment conditions are satisfied.
8. Keep CRIMIDEC26 as a separately controlled sponsorship campaign with a hard maximum of 10 awards, unique award records and audit history. Campaign code entry is not approval.

**Pathway C — Disability Support**
1. Create account / verify email / sign in.
2. Complete a confidential support request, collecting only information necessary to assess eligibility and arrange accommodation.
3. Provide accessible document submission if supporting evidence is required by the approved policy.
4. Authorised staff review the request with restricted access and record the decision.
5. Approved students receive tuition-free study and free certification under the stated policy.
6. Offer reasonable learning accommodations and accessible content without lowering academic learning outcomes or assessment standards.

**Shared account and privacy rules**
- One unique CRIMIVEX account, student profile and permanent academic history across courses.
- A student's pathway and supporting documents are private; instructors/examiners see only information needed for their duties.
- Staff roles are assigned by authorised administrators, never self-selected at sign-up.
- Role model: student, instructor, examiner, lab_technician, administrator; Founder/Chief Administrator has controlled top-level authority.
- Add audit events for application submission, document access, decisions, payment confirmation, enrolment, grading changes and certificate issuance/revocation.
- Students can view application status, course enrolments, payment receipts where relevant, progress, grades and certificates.
- Do not mark a learner enrolled or funded merely because a form was submitted.

### Phase 3 — Course and learning-content architecture
Use a consistent hierarchy:
**Course → Units → Modules → Lessons → Learning activities and resources.**

Each course should include:
- Course overview, level, prerequisites, estimated study time and course outcomes.
- Unit-level outcomes and an ordered module map.
- Modules with lesson sequences, practical activities and knowledge checks.
- Individual lessons with title, objectives, estimated time, substantive teaching text, key terms, examples, summary and further reading.
- Research and reference list, with citations attached to factual claims and a bibliography at lesson/course level.
- Accessible media: captioned demonstration videos, transcripts, alt-text images, diagrams, downloadable readings and source attribution/licensing.
- Lesson completion and progress records stored against the authenticated learner's enrolment.
- Version history and academic review status for published content.

A lesson must be substantive and teach the subject; avoid placeholder paragraphs or merely listing topics. Clearly label simulated scenarios, synthetic datasets and illustrative images. Do not present training simulations as real investigations or real evidence.

### Phase 4 — Practical videos, images and virtual laboratories
- Provide an approved media library with title, description, creator/source, licence or permission, date, captions/transcript, accessibility text and course/lesson association.
- Use original CRIMIVEX demonstrations or properly licensed/publicly reusable media. Never hotlink copyrighted course videos or copy third-party lesson material without permission.
- Practical videos should explain purpose, equipment at a safe educational level, method, observation, limitations, documentation and interpretation.
- Use diagrams, annotated photographs, flowcharts and evidence-handling illustrations with captions and alt text.
- Virtual labs must use synthetic evidence and fictional case data. Prominently warn learners not to upload real confidential case evidence, personal data or restricted records.
- Include lab objectives, procedure, observation sheet, analysis questions, safety/ethics note and debrief.
- Provide captions, transcripts, keyboard access and reduced-motion support.

### Phase 5 — Quizzes, assignments, examinations and grading
- Lesson knowledge checks, module quizzes, unit assessments, practical assignments, case-study reports and final examinations.
- Question bank with answer rationale, difficulty, learning outcome mapping and versioning.
- Secure assessment attempts, submission timestamps, marking rubrics, feedback and examiner identity.
- Apply the approved 80% pass threshold consistently where specified; show score, maximum score, result and resit policy.
- Do not expose answer keys before submission or allow client-side self-awarding of marks.
- Practical and written work should be graded against published rubrics and retain an auditable record of changes.

### Phase 6 — Academic records and certificates
- Maintain a learner transcript: course, enrolment dates, units/modules/lessons completed, assessments, marks, feedback, practical lab completion and outcomes.
- Certificate eligibility is derived from approved course rules, not a client-side button.
- Issue unique CRV certificate identifiers, PDF certificates, issue date, course title, learner name, authorised signatory and public verification record.
- Public verification reveals only the minimum data necessary to validate a certificate. Provide revocation status and audit history.
- No certificate is issued solely because an application was approved or a learner registered.

### Phase 7 — Academic administration and quality assurance
- Role-based dashboards for students, instructors, examiners, lab technicians and administrators.
- Course authoring workflow: draft → academic review → approved → published → archived.
- Moderation, version control, rubric management, application queues, restricted document access, enrolment reconciliation and certificate controls.
- Audit log for all privileged changes.
- Student support, accessible grievance/reconsideration route, data correction and account recovery.
- Privacy notices, retention rules, consent records, backups and restore tests.

### Phase 8 — Research, references and academic quality
Use a rigorous, transparent research standard:
- Prioritise primary legislation, official institutional publications, peer-reviewed research, recognised standards, original datasets and reputable scholarly books.
- For Kenya-specific material, identify jurisdiction, applicable law and effective date; distinguish law from policy, guidance and commentary.
- For international comparisons, identify the jurisdiction and avoid presenting one country's rules as universal.
- Cite factual claims in the lesson body and provide a complete reference list with author/institution, title, date, publisher and stable URL/DOI where available.
- Include source type, publication date, access/review date for web material, and a note when a source is outdated, contested or limited.
- Distinguish established findings, disputed interpretations, hypotheses and CRIMIVEX teaching commentary.
- Do not invent references, quotations, statistics, case citations or DOIs. Verify each source before publication.
- Include further reading, glossary, learning outcomes, instructor notes and suggested independent research questions.
- Review for accuracy, bias, cultural context, privacy, human rights, ethics and safe forensic practice.

### Phase 9 — Brand, accessibility, security and release testing
Test each complete pathway from a new account through its correct approval/payment state to course access and certificate eligibility. Test mobile and desktop, keyboard and screen-reader navigation, contrast, form validation, access controls, file privacy, rate limits, backups, recovery and certificate verification. Release only after tests pass and migrations are reviewed and backed up.

## Acceptance tests (minimum)
1. Standard applicant cannot access paid course content until payment is verified.
2. Financial-aid applicant receives a reference and can track status; submission alone grants no waiver or enrolment.
3. Financial-aid approval records scope and authorised decision-maker; only approved support is applied.
4. Disability-support request is confidential; approved student receives the published free-study/free-certification benefit.
5. All three pathways resolve to the same CRIMIVEX account and transcript.
6. Pathway information is not disclosed to peers or staff without a legitimate need.
7. Course hierarchy supports course, units, modules, lessons, videos, images, readings, practical labs and references.
8. Progress persists across sessions and devices.
9. Quizzes, assignments and exams are stored and graded server-side with an audit trail.
10. 80% pass rules are applied consistently where configured.
11. Certificate issuance checks completion and assessment requirements; public verification works without exposing private student data.
12. UNODC accounts, registrations, records and certificates remain entirely separate.
13. Existing production data and legacy demos remain untouched.

## Release discipline
Implement in small reviewed changes on a feature branch. Run type checks, tests, build and migration review. Do not merge to the production branch, apply database migrations to production, alter production secrets, or trigger a production release until the changes and any data/schema impact have been reviewed.