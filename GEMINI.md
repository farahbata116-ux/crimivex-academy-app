# CRIMIVEX Academy — Authoritative Project Instructions

These instructions are authoritative for all AI-assisted development in this repository. Preserve the existing application; never create a replacement project or duplicate the Academy.

## Identity and status
- Product: CRIMIVEX Academy.
- Tagline: Learn. Investigate. Lead.
- Scope: independent forensic science, criminology and criminal investigation education.
- Founder: Farah Abdi Hassan.
- Describe the Academy accurately as an independent initiative in development. Do not claim accreditation, government recognition, a functioning forensic laboratory, UN affiliation, verified partnerships, staff, learners, results or completed activities unless the repository contains verifiable evidence.
- CRIMIVEX Technology is the technology umbrella. Do not merge its identity with the Academy or rename the Academy.

## Approved Academy visual system — use these exact colours
- UN Blue: #009EDB — primary brand, headings, navigation, links and active states.
- Gold: #D4AF37 — definitions, key concepts and academic highlights.
- Light Grey: #E5E7EB — panels, dividers and neutral surfaces.
- Yellow: #FFD700 — warnings, reminders and important notices.
- White: #FFFFFF — primary light backgrounds and readable text surfaces.
Do not invent a replacement palette. Do not use the former cyan/crimson/obsidian palette as the Academy brand. Keep sufficient contrast and accessible focus states. Use a consistent Academy logo asset where one exists; do not invent a different logo on individual pages.

## Application boundaries
- Continue from the existing source tree, routes, components, data and integrations.
- Preserve registration, student learning dashboard, instructor tools, administration, courses, forensic simulations, AI learning tools, evidence ledger, certificates, verification, sponsorship and existing integrations.
- Do not create fake users, fake course completions, fake certificate records, fake reviews or fake institutional partnerships.
- Do not claim that a button, API, database, upload, payment, email or integration works unless it has been tested end-to-end.
- Frontend role selectors are not authentication. Enforce privileged roles server-side.
- Typed payment references are not payment verification. Financial aid requests remain pending until an authorized human reviews them.
- Unknown certificate IDs must never verify as valid. Certificate issuance and revocation require genuine server-side records.
- Keep all learner results and course learning access free where the current project requirements specify free access; do not insert new payment gates.

## Required course learning experience
Build on the existing Course, Module, Lesson and QuizQuestion models. A learner should progress through a clear sequence:
1. Course overview, prerequisites, learning outcomes and estimated workload.
2. Numbered modules with ordered topics and completion indicators.
3. Tutor video lesson with title, presenter, duration, captions/transcript and a clear unavailable state when no real video asset exists. Never label a placeholder as a recorded tutor video.
4. Detailed study notes with definitions, explanations, examples, diagrams/illustrations where available and key takeaways.
5. Credible academic/legal/scientific references with author or issuing body, title, date and a working source URL where available. Do not fabricate citations.
6. Ethical practical exercise or fictional case study, clearly labelled as a simulation.
7. Knowledge-check quiz with feedback and explanations.
8. Module assessment and a final examination with transparent scoring and the configured pass threshold.
9. Results, feedback, progress and retake rules.
10. Certificate eligibility only after genuine completion and authorized issuance.

Course notes must be substantive teaching material, not short marketing summaries. Use consistent lesson structure: learning outcomes, key terms, core teaching, worked example or case, ethical/legal cautions, summary, references and knowledge check. Distinguish established scientific methods from disputed, emerging or illustrative techniques.

## Video and media integrity
- Use actual, licensed or user-provided media only.
- If a tutor recording does not exist, show “Video production pending” and provide the lesson notes/transcript; never fabricate a presenter or claim a video is playable.
- Uploaded videos must be validated and safely handled. Captions/transcripts should be supported where available.
- Images must be relevant, appropriately licensed and captioned; identify fictional/simulated imagery.

## Quality and release discipline
- Inspect files before editing; make focused changes and preserve existing behaviour.
- Run the repository's available type-check, build and tests after code changes.
- Report exact tests run and their results. Clearly list anything not tested or dependent on external credentials.
- Never announce production release solely because source files were edited.
- Keep the public declaration: independent educational initiative; not accredited; not a forensic laboratory; educational simulations are not actual forensic examinations or official investigations.
