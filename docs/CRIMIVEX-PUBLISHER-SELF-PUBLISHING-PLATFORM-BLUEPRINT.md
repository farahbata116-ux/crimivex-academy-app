# CRIMIVEX Publisher — Self-Publishing Platform Blueprint

**Product:** CRIMIVEX Publisher  
**Owner:** CRIMIVEX Technology  
**Purpose:** A free-to-access, premium-quality self-publishing and publication-management platform for authors, educators, researchers, organisations and independent creators.

## 1. Product direction

Build a CRIMIVEX-owned self-publishing service inspired by the broad workflow of established self-publishing platforms. This is a product capability reference, not permission to copy another company's brand, interface, text, templates, code, pricing claims or proprietary assets.

CRIMIVEX Publisher must support the author journey from manuscript preparation through book production, proof review, publication, catalogue listing, sales/fulfilment integrations where available, and later revisions.

CRIMIVEX Publisher is a publishing technology service. It must not claim to be a traditional publishing house, printer, ISBN agency, retailer, distributor or logistics provider unless those services are actually contracted, implemented and verified.

## 2. User roles

- Author / Creator: creates projects, owns submitted work, manages metadata and approves proofs.
- Editor: reviews manuscripts, style, structure and references.
- Designer / Typesetter: prepares interior and cover files and records asset licences.
- Reviewer: records academic, technical, legal or subject review within their competence.
- Publisher Administrator: manages platform configuration, publication status, moderation and catalogue.
- Reader / Buyer: discovers and accesses publicly released works.
- Fulfilment / Distribution Partner: external integration role only when a real provider is connected.

Apply least-privilege access. Authors must retain ownership of their original content unless a separate written agreement says otherwise.

## 3. Publishing project workflow

1. Create a project and select a publication type.
2. Enter title, subtitle, author/contributor details, language, edition, description, keywords, categories and audience.
3. Import or write a manuscript; support DOCX, ODT, RTF, Markdown, TXT and PDF where technically supported.
4. Edit and structure content with headings, footnotes/endnotes, tables, figures, captions, references, page breaks and front/back matter.
5. Select output: digital PDF, EPUB, print-ready PDF, or more than one edition.
6. Select print specification where print output is enabled: trim size, page count, paper, ink, binding, cover finish, bleed and margins. Only show combinations the rendering/print pipeline can validate.
7. Design or upload front cover, spine and back cover. Calculate spine width only from verified page count, paper and printer specification.
8. Run preflight checks: fonts, embedded images, image resolution, page dimensions, bleed, margins, blank pages, links, accessibility, metadata and file integrity.
9. Complete editorial, factual, citation, copyright/licensing, privacy/consent and applicable legal checks.
10. Generate a proof; author/reviewer inspects and records approval or requests corrections.
11. Publish to the CRIMIVEX public catalogue, keep private, or make available to a controlled audience.
12. Enable sales, payment, print-on-demand or external distribution only after the relevant real service, contracts, pricing, taxes, payment and fulfilment workflows are integrated and tested.
13. Manage revisions, new editions, takedowns, corrections and version history.

## 4. Publication formats and categories

### Digital
- PDF books and documents.
- Reflowable EPUB 3 ebooks with navigation and metadata.
- Accessible digital reading editions where feasible.

### Print-ready
- Paperback and hardcover.
- Coil / spiral and saddle-stitched formats where supported by a confirmed printer.
- Booklets, manuals, workbooks, journals, magazines and calendars where supported.
- Print-ready interior and full-cover PDF export with validated specifications.

### Document and book categories
Textbooks, handbooks, field guides, literature and fiction, poetry, memoirs, biographies, research books, reports, academic papers, policy books, training manuals, workbooks, magazines, newsletters, official documents, memos, letters, proposals and institutional publications.

## 5. Required product areas

- Author dashboard and project library.
- New publication wizard and metadata manager.
- Manuscript editor / file importer.
- Book interior designer and reusable page templates.
- Cover designer with spine and barcode-safe zones.
- Image, figure, table and asset library with source and licence records.
- Citation and bibliography manager.
- Automated preflight and validation reports.
- Editorial review, comments and revision requests.
- Proof generation and author approval.
- ISBN and identifier records: accept only identifiers legitimately assigned to the author/publisher; never fabricate them. ISBN procurement/assignment must be explained and handled according to the applicable national ISBN agency rules.
- Public bookstore / catalogue with search, categories, author pages, previews and accessible metadata.
- Pricing and royalty calculator based on real production, platform, payment, tax and fulfilment costs; no invented prices or revenue shares.
- Sales orders, receipts, refunds and royalty statements only after payment integration is implemented.
- Print-on-demand and distribution integrations only through verified providers and documented agreements.
- Analytics, downloads, sales reports and privacy controls.
- Versioning, backup, export, correction and takedown tools.
- Support, publishing guides, templates and help centre.

## 6. CRIMIVEX Library

The Library must distinguish:
- My Drafts
- In Review
- Approved for Publication
- Published
- Archived / Superseded
- Templates and Resources
- Public Catalogue

Each project record should include unique project ID, title, author, type, format, status, version, created/updated dates, owner, access level, rights/permissions record, review history and final output file references.

Search and filter by title, author, publication type, subject, keyword, language, status, edition and publication date. Provide secure cloud storage, version history, restore, export and role-based sharing. Browser-only storage is not an acceptable final production library.

## 7. Quality, ethics and legal safeguards

- Originality and plagiarism screening must be described accurately; no automated tool can guarantee originality.
- Verify every factual claim and bibliographic reference.
- Keep copyright ownership and licences for text, photographs, diagrams, maps, fonts and other assets.
- Obtain written permission for identifiable people, private records, interviews and sensitive case material where required.
- Anonymise fictionalised or educational case studies and remove identifying metadata.
- Do not publish confidential, unlawfully obtained or non-consensual personal information.
- Clearly label AI-assisted material where appropriate; a human author remains responsible for accuracy, originality and rights.
- Provide accessible typography, contrast, navigation, alt text and document structure.
- Keep an auditable record of editorial and author approvals.
- Make corrections and takedown requests possible.
- No fabricated endorsements, reviews, ISBNs, DOI identifiers, accreditation, publisher partnerships or distribution claims.

## 8. CRIMIVEX brand requirements

Use CRIMIVEX Academy's approved palette for Academy educational publications: UN Blue #009EDB, Gold #D4AF37, Light Grey #E5E7EB, Yellow #FFD700 and White #FFFFFF. CRIMIVEX Publisher may use its approved product identity while remaining recognisably part of CRIMIVEX Technology. Never replace or redraw the official CRIMIVEX Technology logo without the supplied original asset and explicit authorisation.

Every exported publication must support a consistent imprint, copyright page, edition statement, author details, disclaimer where relevant, contents, references and back matter.

## 9. Delivery phases

### Phase A — Authoring foundation
Project types, metadata, manuscript editor/import, local draft library, templates, print/PDF proof and cover preview.

### Phase B — Professional production
DOCX/EPUB/PDF conversion, typesetting engine, image/asset manager, cover/spine calculator, typography controls, preflight checks and accessibility validation.

### Phase C — Secure publishing operations
Cloud library, authentication, roles, collaboration, editorial workflow, approval records, revision history, backups and public catalogue.

### Phase D — Commercial and physical fulfilment
Verified ISBN workflow, price calculator, payments, author statements, print-on-demand provider, order fulfilment, shipping, refunds and distribution partner integrations. This phase requires real providers, agreements, operational support and tested integrations.

## 10. Current implementation status (must be kept truthful)

- Current Publisher UI has a document-type selector and a browser-local draft library with save, search, open and delete.
- Existing manuscript editing and browser print-to-PDF proof are basic features, not professional typesetting.
- The browser-local library is not cloud storage, shared collaboration or backup.
- No verified print-on-demand printer, payment processor, ISBN agency integration, bookstore checkout, royalty system or global distribution partner is connected.
- No new production deployment is confirmed by this specification.
- Do not advertise unsupported capabilities as live.

## 11. Acceptance criteria

A release is not considered production-ready until:
- Supported imports and exports pass automated tests with sample files.
- PDF and EPUB outputs pass structural and visual validation.
- Print specifications and cover calculations are validated against a real print partner's current requirements.
- Cloud storage, permissions, backup and restore tests pass.
- Publishing, revision, takedown and correction workflows are tested.
- Security, privacy, accessibility and legal review is documented.
- Pricing, checkout, tax, refunds and royalty calculations reconcile against the connected provider.
- Public product pages accurately describe available formats, availability, shipping and distribution.

---
This blueprint defines the target product. It does not claim that future phases are already implemented.
