# CRIMIVEX Academy — Academic Course Inventory Audit

**Audit baseline:** `main` at `c167918f8596fd3276daa28adc8f5e8fe35d2b42`  
**Source:** `src/data/academyData.ts`  
**Audit status:** Source inventory completed; course content expansion is in progress  
**Scope:** Top-level records in `ACADEMY_COURSES`, not promotional topics or video-library briefs.

## Verified source inventory

The current source contains six top-level course records, not thirteen:

| Course ID | Course title | Declared modules | Modules currently populated |
|---|---|---:|---:|
| CRIM-101 | Introduction to Criminology and Criminal Justice | 10 | 10 |
| CSI-101 | Crime Scene Investigation Fundamentals | 8 | 0 |
| CYBER-301 | Cybersecurity Bootcamp | 10 | 0 |
| CYBER-302 | Threat Intelligence & Cyber Reconnaissance | 8 | 0 |
| FOR-401 | Digital Forensics & Incident Response | 8 | 0 |
| CRIM-202 | Victimology & Support Systems | Not yet reconciled | 0 |

**Important:** CRIM-101 has ten module records and eleven lesson records in the inspected source. The five remaining course records currently have empty `modules` arrays. A course title and declared module count do not mean the course content is available to learners.

## Separate video-library curriculum

The video library contains twelve topic categories and lesson-topic briefs, including forensic science, crime scene investigation, fingerprint examination, DNA and biological evidence, forensic chemistry, ballistics, questioned documents, digital forensics, trace evidence, criminal investigation, evidence management and practical simulations.

These are production briefs marked `Needs production`, not twelve additional course records and not completed videos. They must not be counted as delivered courses.

## Release requirements

- Populate each approved course with its declared modules and lessons.
- Verify learning objectives, reading content, quizzes, answer explanations and references.
- Review forensic and legal content for jurisdictional accuracy and scientific limitations.
- Confirm the course catalogue count against the approved Academy curriculum before claiming thirteen courses.
- Keep video production briefs separate from courses and from published video media.
- Test lesson navigation, quiz scoring, progress persistence and responsive layouts.
- Update the Product Guide Book only after the actual course content is reconciled.

## Immediate build order

1. Complete CSI-101 as the first additional populated course.
2. Complete CRIM-202 and reconcile its declared module count.
3. Complete FOR-401 with digital-evidence integrity and lawful procedure emphasis.
4. Complete CYBER-301 and CYBER-302 as distinct defensive learning tracks.
5. Reconcile and verify the final course catalogue against the approved 13-course target, without inventing unapproved course titles.


## Review-branch build progress

The review branch now contains an eight-module CSI-101 curriculum draft:

- 8 modules and 8 lessons.
- 8 knowledge-check questions with answer explanations.
- Topics include lawful authority and ethics, scene safety, scene security and contamination prevention, documentation, search planning, evidence handling, chain of custody, and reporting limitations.
- Content is educational and stresses lawful authority, safety, impartiality, documentation and the limits of forensic conclusions.

This is committed on `quality/forensic-lab-accuracy`; it is not yet part of `main` or the production release. The curriculum still requires editorial review, source/reference review, TypeScript/build checks, learner-flow testing and mobile acceptance testing.


### Additional curriculum build progress — CRIM-202

The review branch also now contains a six-module Victimology & Support Systems curriculum draft:

- 6 modules, 6 lessons and 6 knowledge checks.
- Topics include victimology foundations, rights and procedural fairness, trauma-informed communication, support and safeguarding referrals, accessibility and inclusion, and recovery-oriented service evaluation.
- The lessons avoid victim-blaming, unsupported credibility judgments, promises of legal outcomes and disclosure beyond professional or legal authority.

This work is also limited to the review branch. CRIM-202 remains empty on the audited `main` baseline until the draft is reviewed, tested and merged through the release process.
