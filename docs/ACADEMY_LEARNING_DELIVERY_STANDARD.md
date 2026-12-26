# CRIMIVEX Academy — Learning & Delivery Standard

Version: 1.0  
Status: Engineering baseline  
Brand: CRIMIVEX Academy — Learn. Investigate. Lead.

## 1. Three permanent learning pathways

### Pathway 1 — Foundational Learning
A structured academic route from introductory concepts to applied understanding. Each course contains:
- Course overview, audience, prerequisites, estimated workload and measurable learning outcomes.
- Modules, units and sequenced lessons.
- Lesson text with explanations, definitions, diagrams/images, examples and recap.
- Key-concept glossary, downloadable reading materials and knowledge checks.
- Curated references and further reading with author/organisation, title, publication date, URL/DOI where available, and access date.
- Progress tracking at lesson, unit, module and course level.

### Pathway 2 — Practical Forensic Training
A supervised-style learning route delivered entirely through fictional, safe simulations:
- Demonstration videos and illustrated procedures linked to lesson outcomes.
- Virtual laboratory activities, including the existing 12-lab catalogue.
- Fictional case files, scene diagrams, evidence inventories and mock documentation.
- Learner task sheets, observation notes, evidence-handling decisions and structured outputs.
- Safety, legality, ethics, contamination prevention and limitations prominently explained.
- Debrief, model answer and rubric after submission.
- No real human biological samples, live crime-scene materials, confidential case data or operational law-enforcement instructions.

### Pathway 3 — Professional & Research Development
A route for analytical writing and independent learning:
- Case analysis, critical thinking and evidence evaluation.
- Research questions, literature review, methodology, ethics and citation practice.
- Written assignments, project briefs, presentations and reflective practice.
- Rubric-based instructor/examiner feedback and revision opportunities.
- Final course assessment and certificate eligibility checks.

## 2. Course catalogue and enrolment
The catalogue must support search, topic/category filters, language labels, difficulty, estimated duration and access type. Every course is explicitly marked open access or restricted access. Restricted courses show eligibility criteria and a request-access workflow; a request is not an approval. Learners can view course outline and outcomes before enrolment.

## 3. Account and learner journey
The target journey is: public course discovery → account registration → email verification → profile completion → course enrolment/request → learning dashboard → lessons and activities → quizzes/assignments → final assessment → verified completion → certificate and verification page.
Registration collects only necessary information. Learners can see their enrolments, progress, feedback, achievements and downloadable resources. Authentication and role checks are server-side.

## 4. Lesson template
Every lesson should use this order where relevant:
1. Lesson title, module/unit position and estimated time.
2. Learning outcomes.
3. Introduction and relevance to practice.
4. Core explanation in well-developed sections.
5. Key terms and gold-highlighted definitions.
6. Figures, diagrams, photographs or video with captions, source and accessibility text.
7. Worked example or fictional case vignette.
8. Guided learning activity.
9. Knowledge check with explanations for correct and incorrect answers.
10. Summary and reflection question.
11. References and further reading.

A lesson must be substantively complete; headings or placeholder paragraphs do not count as lesson content.

## 5. Assessment standard
- Formative checks appear during learning and give immediate explanatory feedback.
- Module quizzes and assignments map to stated learning outcomes.
- Practical rubrics define observable criteria and performance levels.
- Final assessment uses the published course pass threshold (80% where configured).
- Attempts, marks, feedback and completion state are stored persistently and associated with the authenticated learner.
- Certificate issuance is server-authoritative and requires all configured completion conditions.

## 6. Media and offline readiness
- Every media asset has a title, caption, source/licence, alt text and associated lesson/lab.
- Videos have transcripts or captions; images are compressed and responsive.
- Provide downloadable, accessible lesson packs where permitted.
- Design a future offline-sync capability with explicit conflict handling and secure re-authentication; do not label the app offline-capable until tested.

## 7. Research and reference integrity
Use primary legislation, official institutional publications, peer-reviewed research and reputable academic books where appropriate. Separate established facts, interpretation and simulation assumptions. Never invent citations, DOIs, statistics, institutional endorsements or course accreditation. Record source metadata and review dates; flag links requiring verification.

## 8. Staff workflows
- Instructor: create/edit course content, review learner work and provide feedback.
- Examiner: assess designated work and record rubric-based results.
- Lab technician: maintain lab content, media and simulation readiness.
- Administrator: manage accounts, roles, access rules, catalogue, audit records and certificate controls.
All permissions must be enforced in API/database operations, not only the user interface.

## 9. Mobile-first and accessibility
Support small Android screens, low-bandwidth layouts, keyboard navigation, visible focus, semantic headings, readable contrast, captions, alt text and clear progress indicators. Keep lesson navigation predictable and allow learners to resume where they stopped.

## 10. Production acceptance checklist
- Existing production routes and project identity are preserved.
- Brand palette is consistently applied: #009EDB, #D4AF37, #E5E7EB, #FFD700, #FFFFFF, #222222.
- Registration, verification, enrolment, restricted-access request and role permissions are tested end-to-end.
- All 13 courses have complete module/unit/lesson outlines and substantive lesson content.
- All 12 virtual labs have objectives, fictional materials, task instructions, expected outputs, rubrics and debriefs.
- Quizzes, assignments, progress, feedback and 80% pass rule work persistently.
- Certificate issuance and public verification are tested against server records.
- Media, captions, downloads and mobile layouts are tested.
- Database migrations are reviewed and backed up before production application.
- Health checks, logs, error handling, privacy controls and recovery procedures are verified.

## 11. Public transparency
CRIMIVEX Academy is an independent educational initiative. It is not an accredited university, government forensic laboratory or law-enforcement agency, and it does not award academic degrees. Practical case files and laboratory exercises are fictional educational simulations.
