# CRIMIVEX Academy Creator, Publisher, Documents, Research & Projects Centre

Status: Product specification / implementation requirements. This document does not claim that every capability described below is already implemented or available.

## Purpose

Create one integrated academic production workspace for CRIMIVEX Academy. It serves students, instructors, researchers, authors, project teams and authorised administrators. It must preserve the Academy's independent educational identity and its official colours: blue #009EDB, gold #D4AF37, light grey #E5E7EB, yellow #FFD700, white #FFFFFF and text #222222. CRIMIVEX Technology remains the separate infrastructure identity.

The workspace brings together Image Creator, Publisher, PDF Studio, DOCX Studio, Research Centre, Project Centre and Description & Meaning. These are connected tools with shared workspaces and permissions, not disconnected demos.

## Core user promise

For every request, the system must first understand the user's intent and the requested deliverable. Where research is needed, it must research, verify and cite sources before presenting conclusions. It must explain the subject's meaning in clear language and produce the requested artifact when the necessary tools and source material are available. It must never claim to have searched, verified, generated, saved, exported or published something unless that action actually succeeded.

## 1. Image Creator

Capabilities:
- Generate original images from natural-language prompts and structured creative briefs.
- Create educational scientific illustrations, labelled diagrams, infographics, posters, social-media graphics, presentation visuals, book covers and project visuals.
- Support aspect ratios, style direction, colour palette, audience, intended use, text placement and accessibility descriptions.
- Allow iterative revision: explain what should change, preserve what should remain, and create a new version.
- Maintain asset records: title, creator, creation date, prompt/brief, version, intended use, source/reference assets, licence/rights status and approval status.
- Distinguish AI-generated conceptual illustrations from authentic forensic photographs, instrument photographs, measured data and evidential imagery.
- Never fabricate scientific instrument details, anatomical structures, labels, measurements, evidence photographs, institutional logos or documentary proof.
- Provide alt text and usage notes. Require human review for scientific accuracy before educational publication.

## 2. Publisher

Publisher remains the Academy's official publication channel. Support books, textbooks, lab books, practical guides, manuals, handbooks, workbooks, journals, newsletters, research reports and teaching packs.
- Manuscript workspace with books, parts, chapters, sections, notes and version history.
- Editorial workflow: draft, author review, subject-matter review, scientific/technical review, copy-edit, design/layout, proof, approval and release.
- Metadata: title, subtitle, author/editor/contributors, edition, date, language, abstract, keywords, audience, rights, references and version.
- Figure/table registers, captions, source and licence tracking, glossary, index and bibliography.
- Cover and interior design; accessible digital and print-ready layouts.
- Publication approval must be authorised. Drafts must never appear as published.
- No invented ISBN, DOI, peer review, accreditation, endorsement, publisher partnership or publication date.

## 3. PDF Studio

- Import and read PDFs; extract text with page references where technically possible.
- Create PDFs from approved manuscripts and DOCX documents.
- Merge, split, reorder, rotate and remove pages; add bookmarks, page numbers, headers, footers and table of contents.
- Annotate, highlight, comment and review; preserve originals and record revisions.
- Support OCR for scans when available, clearly flag uncertain OCR and retain page-level provenance.
- Check document accessibility, metadata, embedded fonts, links and export quality.
- Do not silently alter signed, evidential, official or source documents.

## 4. DOCX Studio

- Create, edit, import and export Microsoft Word-compatible DOCX documents.
- Support semantic heading styles, page layout, sections, headers/footers, page numbering, tables, captions, footnotes/endnotes, references, contents and appendices.
- Provide templates for research papers, proposals, reports, letters, policies, SOPs, course books, lab manuals and project documents.
- Support editorial comments and review status. Track changes only when the underlying document engine supports it.
- Preserve source documents and make versioned copies before major transformations.
- Validate layout and conversion before claiming the exported document is complete.

## 5. Research Centre

Research workflow:
1. Convert the user's request into a research question and scope.
2. Explain key terms, concepts, definitions and ambiguities.
3. Identify the required evidence type, geography, date range and disciplinary perspective.
4. Search relevant primary and authoritative sources first where possible: legislation, official statistics, peer-reviewed research, standards, institutional reports, datasets and original documents.
5. Use secondary sources for context and discovery, not as a substitute for primary evidence.
6. Compare sources, dates, methods, sample limitations, conflicts of interest and uncertainty.
7. Separate established facts, reported claims, interpretation, hypotheses and recommendations.
8. Produce a structured explanation, synthesis and references with working links and page/section details when available.
9. Identify research gaps, limitations and what cannot be concluded.
10. Save the research record and link it to any resulting document or project.

Citation requirements:
- Every material factual claim derived from external sources must be cited.
- Never invent authors, titles, publication dates, quotations, page numbers, DOIs or URLs.
- Verify that cited sources exist and support the claim.
- Use the requested citation style where specified; otherwise use a consistent academic style and state which one.
- For current or changing topics, check publication dates and clearly state the date of research.
- Respect copyright; summarise and paraphrase rather than reproduce protected works.

## 6. Description & Meaning

Every relevant response should explain, at the appropriate level:
- What it is (definition).
- What the term or request means in plain language.
- Why it matters and its purpose.
- How it works or is applied.
- Main parts, types, stages or classifications.
- A relevant example or analogy.
- Related terms and distinctions from commonly confused concepts.
- Limitations, risks, ethical issues and scientific uncertainty.
- References or further reading where research is involved.

Support Beginner, Intermediate and Advanced explanations. Allow the user to request a short definition, detailed lesson, technical explanation or research-level discussion. Avoid circular definitions and unexplained jargon.

## 7. Project Centre

- Create project briefs, concept notes, proposals, charters, implementation plans and close-out reports.
- Define purpose, rationale, scope, beneficiaries, objectives, outcomes, outputs, activities and success measures.
- Build tasks, owners, dependencies, milestones, timelines and status tracking.
- Record budget assumptions, funding sources, procurement needs and financial variance; never invent confirmed funding.
- Maintain risk, issue, decision, change and stakeholder registers.
- Store deliverables, meeting notes, approvals, evidence and version history.
- Generate progress reports, dashboards, lessons learned and final evaluations.
- Distinguish proposed, approved, funded, active, paused and completed projects.

## 8. Shared workspace and workflow

A user should be able to move from research to an image, report, DOCX, PDF, book chapter or project deliverable without re-entering the same context. Shared metadata should include owner, collaborators, role permissions, title, description, subject, tags, source links, version, status, dates and audit events.

Suggested workflow: Request → Understand → Research (if needed) → Explain → Draft/Create → Review → Revise → Export → Submit for approval → Publish (authorised roles only).

## 9. Roles and safeguards

- Student: create personal learning work and drafts; submit work; no authority to publish official Academy material.
- Instructor: prepare teaching materials and review student learning artifacts within assigned courses.
- Researcher/author: manage research and manuscripts they own or are authorised to access.
- Editor/reviewer: comment and approve only within assigned editorial permissions.
- Administrator/publisher: manage publication workflow and authorised releases.
- Enforce permissions on the server, not only in the interface.
- Keep private drafts private by default. Obtain consent before public display or collaboration.
- Protect personal, confidential, case-related and sensitive information. Do not enter real confidential case data into AI prompts.
- Maintain backups, audit trails, version history, retention and recovery procedures.

## 10. Quality and truthfulness gates

Before a research output is marked ready: source verification, citation check, factual consistency, scope/limitations, originality and ethics review.
Before an image is marked ready for teaching: label verification, scientific review, provenance and rights check, alt text and accessibility review.
Before a document is exported: content and layout checks, references, page numbering, metadata and file integrity.
Before publication: authorised editorial and subject-matter approval, rights clearance, final proof, metadata and release record.

Use truthful status labels: Planned, In development, Draft, Researching, Awaiting review, Reviewed, Approved, Exported, Published, Failed or Unavailable. Do not label a feature complete merely because a button or screen exists.

## 11. Technical implementation sequence

Phase A — Workspace foundation: navigation, authentication, roles, project/document records, secure storage, versioning and audit events.
Phase B — Research engine: source discovery, retrieval, citations, source records, verification and transparent limitations.
Phase C — Document production: DOCX generation/editing and PDF import/export/management with file validation.
Phase D — Image Creator: image generation, revisions, asset library, provenance and review.
Phase E — Publisher integration: manuscript structure, editorial workflow, figure register, publication approvals and export.
Phase F — Project Centre: plans, tasks, milestones, budgets, risks, deliverables and reports.
Phase G — Quality assurance: role tests, security/privacy checks, accessibility, backup/restore, export tests and end-to-end user journeys.

## 12. Acceptance tests

- A user asks for a researched explanation: the system defines scope, researches sources, explains terms, cites evidence and states limitations.
- A user asks for a current subject: sources are date-checked and the research date is disclosed.
- A user asks for a diagram: an original image is generated where image generation is available; scientific labels are reviewed before publication.
- A user asks for a DOCX or PDF: a real file is created, validated and made available; no fictitious download link is shown.
- A user edits a document: the original is preserved and a new version is recorded.
- A user asks to publish: the system checks rights and approval permissions; unauthorised users can submit but cannot release.
- A user asks for a project plan: objectives, tasks, milestones, risks, resources, deliverables and assumptions are explicit.
- A source cannot be verified: the system says so and does not invent a citation.
- An export or generation fails: the system reports failure and does not claim success.
