# CRIMIVEX Academy — Learning & Delivery Standard

Version: 2.0  
Status: Engineering and academic quality baseline  
Brand: CRIMIVEX Academy — Learn. Investigate. Lead.

**Kenyan legal and publication control:** All courses, laboratory books and learning media that address Kenyan law or practice must also follow [CRIMIVEX_KENYA_LEGAL_AND_PUBLISHING_FRAMEWORK_2026.md](CRIMIVEX_KENYA_LEGAL_AND_PUBLISHING_FRAMEWORK_2026.md), including current statutory text, binding case law, rights safeguards, media provenance and publication sign-off.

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

## 12. International quality and scientific integrity
CRIMIVEX content must be internationally informed, locally relevant and transparent about its educational scope. Use recognised standards and authoritative guidance as references for curriculum design where applicable, without claiming that the Academy or its simulations are certified, accredited or compliant unless an independent competent body has formally assessed and confirmed that status.

Reference framework to consult and map by subject:
- ISO 21043 series: forensic sciences processes, including recognition, recording, collection, transport, storage, analysis and reporting, where the relevant published part applies.
- ISO/IEC 17025: principles of competence, impartiality, method control, equipment, records and quality assurance in testing/calibration laboratories. Teach as a quality-system reference, not as a claim that CRIMIVEX is an accredited testing laboratory.
- ISO 21001: educational organisations management-system principles, where relevant to learning design and quality management.
- National legislation and regulations applicable to evidence, privacy, data protection, health and safety, professional practice and criminal procedure in the jurisdiction being taught.
- Official forensic science bodies, national standards bodies, public scientific institutions, peer-reviewed journals and current academic textbooks.
- For digital evidence and measurement topics, consult authoritative technical publications from recognised standards and metrology institutions, with edition/version and access date recorded.

Every course or lab must maintain a source register: source title, issuing body/author, edition or version, publication date, stable URL/DOI, date accessed, relevant section, and the lesson or practical it supports. Instructors must distinguish mandatory legal requirements, voluntary standards, professional guidance and Academy teaching choices.

## 13. Beginner-first forensic laboratory design
No learner is assumed to have prior laboratory experience. Every lab starts with orientation before practical assessment. Teach vocabulary in plain language, then introduce specialist terminology. Explain why a procedure is performed, not only the steps.

Each laboratory must contain:
1. What the laboratory is, its scope, purpose and limits.
2. What kinds of evidence or materials are studied there.
3. Relevant scientific principles and terminology.
4. Apparatus and physical tools: clear photographs or 3D views, correct names, labelled parts, function, selection, safe handling, cleaning/storage where appropriate, limitations and common errors.
5. Personal protective equipment, hazards, contamination prevention and waste/safety rules appropriate to the educational simulation.
6. Measurement foundations: units, instrument resolution, calibration concepts, uncertainty, significant figures, scale, reference points, recording conventions and worked calculations where relevant.
7. A demonstration with narration, captions/transcript and a step-by-step procedure.
8. A guided practice activity with hints and immediate explanatory feedback.
9. An independent fictional case exercise and structured report.
10. A glossary, recap, knowledge check, rubric and debrief.

Apparatus teaching must be scientifically accurate. Do not use a generic stock image as proof of a particular instrument model or claim an instrument performs a function it does not perform. Identify whether a displayed instrument is an illustration, a generic example or a specified model. Where an actual procedure requires specialist supervision, state that clearly and keep the online activity conceptual or simulated.

## 14. Three mandatory practical exercises in every lab
Every one of the 12 laboratories must have at least three distinct, fully authored practical exercises. A title or multiple-choice quiz alone does not count as a practical.

### Practical 1 — Orientation and apparatus fundamentals
- Explain the task, learning outcomes, scientific background and safety requirements.
- Identify apparatus and label key components.
- Match each tool to its purpose and limitations.
- Demonstrate basic handling in a safe simulation.
- Complete a beginner worksheet and knowledge check.

### Practical 2 — Guided examination and measurement
- Provide a fictional evidence set and a worked demonstration.
- Guide the learner through a defined examination or analytical exercise.
- Require appropriate measurements, units, reference points and observations where relevant.
- Teach recording precision, uncertainty, quality checks and error recognition.
- Save a structured laboratory notebook entry and obtain formative feedback.

### Practical 3 — Independent casework and reporting
- Provide a new fictional case, exhibits, contextual information and task instructions.
- Require the learner to select appropriate methods and explain why.
- Require observations, measurements and calculations where relevant.
- Separate raw observations from interpretation, inference and conclusion.
- Require a structured report, limitations statement, ethical reflection and evidence record.
- Mark against a published rubric and provide a detailed debrief.

The three practicals must increase in difficulty: identify and explain → perform with guidance → apply independently to a new scenario. All three are required learning components, even if a course allows remediation or reassessment.

## 15. Measurement, scene context and time
Teach measurement as a core forensic skill, not an optional extra. Relevant topics include:
- SI units and conversions: millimetres, centimetres, metres, grams, kilograms, litres, degrees Celsius and seconds/minutes/hours as appropriate.
- Length, height, depth, mass, volume, temperature, angles, scale and distance between documented reference points.
- Measuring tape, metric ruler, scale, callipers, balance, thermometer and other subject-appropriate tools; explain resolution and limitations.
- Scene sketching, coordinate/reference systems, baseline/triangulation or grid methods where appropriate to the lesson, with worked examples and clear limits.
- Date/time formats, time zones, timestamps, clock discrepancies and chronology.
- Day/night conditions, ambient/artificial lighting, shadows, weather, visibility, indoor/outdoor setting and their effect on observation, photography and interpretation.
- Recording who measured, what was measured, instrument used, units, reference point, date/time, result and any uncertainty or limitation.

Do not teach false precision. Do not imply that a measurement, time estimate or reconstruction is exact when the method cannot support that conclusion. Any scenario-specific values must be labelled fictional.

## 16. Postmortem and specialist subject boundaries
Forensic pathology learning must be developed with specialist review and age-appropriate, non-graphic educational materials. Beginners must learn postmortem terminology, anatomical orientation, external examination documentation, injury description and measurement, postmortem changes and their limitations, and the distinctions between cause, mechanism and manner of death. Teach the difference between antemortem, perimortem and postmortem findings carefully and explain that timing conclusions are method-dependent and often uncertain.

Use anatomical diagrams, models and fictional reports rather than real identifiable deceased-person imagery or graphic content. Do not simulate invasive procedures as if students are qualified to perform them. Make clear that real postmortem examinations are conducted only by appropriately qualified professionals under applicable law and institutional procedures.

Other specialist areas must also state their competence boundaries: simulated DNA interpretation is not DNA testing; simulated toxicology is not chemical analysis; digital forensic exercises do not authorise access to systems or data; ballistics learning must remain safe and non-operational; and online reconstruction cannot replace qualified scene examination.

## 17. Specialist review, quality assurance and recognition pathway
Build a documented, staged review process rather than relying on promotional claims:
- Establish a subject advisory panel with appropriately qualified and experienced reviewers across forensic science, criminology, forensic pathology, digital forensics/cybersecurity, engineering/metrology, investigations, security studies, legal/ethical practice and university teaching.
- Verify reviewer qualifications, relevant experience, declared conflicts of interest and permission to publish their names or affiliations.
- Assign a named academic/content owner and a separate technical reviewer to each specialist lab.
- Require peer review of learning outcomes, scientific accuracy, apparatus descriptions, safety, references, practical instructions, marking rubrics and case realism before publication.
- Maintain version history, review dates, corrections log, source register and scheduled content review.
- Pilot each lab with novice learners and subject specialists; record usability, learning outcomes, errors, accessibility and completion data.
- Use external independent review and publish a transparent response-to-review summary where permission allows.
- Pursue formal partnerships, endorsements, continuing professional development recognition or accreditation only through the relevant organisation's actual application and assessment process.

Recognition is earned through evidence: qualified contributors, rigorous sources, transparent limitations, independently reviewed content, measurable learning outcomes, reliable technology, learner feedback and documented quality improvement. Do not use university, professional-body, government or standards-body logos or imply endorsement without written permission.

## 18. Per-lab publication gate
A lab is not marked complete or published as a fully developed lab until it has:
- Beginner orientation and prerequisite explanation.
- Complete apparatus register with images, labels, functions, safety and limitations.
- Scientific principles and a reviewed reference list.
- Three complete practicals as defined in section 14.
- Measurement/time/environmental content where relevant.
- Fictional evidence files with provenance and simulation labels.
- Demonstration media, transcript/captions and accessible task sheets.
- Structured notebook and report templates.
- Rubric, pass/remediation rules, model answer and debrief.
- Subject specialist review and recorded approval.
- Functional mobile, accessibility, persistence and security tests.

A catalogue entry, attractive illustration or prototype interaction must never be represented as a completed practical laboratory.
