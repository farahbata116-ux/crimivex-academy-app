# CRIMIVEX Academy Image Creator & Media Library

Status: implementation specification; not yet implemented or deployed.

## Purpose
Add a first-party Image Creator inside CRIMIVEX Academy. It must create, edit, upload, catalogue, preserve, retrieve and reuse visual assets in Academy courses, virtual laboratories, Publisher, research projects, events and official communications. It extends the existing Academy and Publisher; it must not replace or duplicate them.

## User experience
- New Academy navigation entry: Image Creator & Media Library.
- Prompt-based image generation with optional reference-image upload and edit instructions.
- Asset types: Academy identity concepts, book covers, diagrams, infographics, posters, course illustrations, lab apparatus illustrations, educational slides, social media graphics and presentation artwork.
- Controls: prompt, style direction, aspect ratio, output size, image count, negative constraints, accessibility alt text, title, description, category and project association.
- Preview before saving; allow regenerate, revise, download, rename, move, archive and delete subject to permissions.
- Upload existing PNG/JPEG/WebP files; preserve originals and record source/provenance.
- Reuse saved images in Publisher covers, courses, lessons, lab guides, event pages and publications through stable asset IDs, not expiring data URLs.
- Mobile-first responsive interface and accessible controls.

## CRIMIVEX brand guardrails
- Academy blue #009EDB; gold #D4AF37; light grey #E5E7EB; yellow #FFD700; white #FFFFFF; text #222222.
- Academy wordmark/tagline and approved logo assets must be used only from the verified brand asset register.
- Keep CRIMIVEX Academy and CRIMIVEX Technology visually distinct.
- Do not fabricate accreditation, partnerships, endorsements, official seals, registrations, credentials, forensic results or institutional affiliations.
- Do not use the registered-mark symbol or claim trademark registration unless verified.
- Never invent apparatus models, instrument controls, anatomical details, measurements, evidence labels or scientific results. Mark conceptual illustrations as illustrative and not authentic forensic evidence.
- Respect manufacturer labels, safety labels and third-party marks.

## Generation service
- Server-side only; never expose Gemini API keys in browser code.
- Use a supported Gemini image-generation model configured server-side, initially gemini-2.5-flash-image pending a live deployment test and account model availability.
- Use the existing @google/genai package and the established server-side Gemini key pattern.
- Validate prompt length, MIME type, image dimensions and upload size; rate-limit generation; return safe error messages.
- Keep text-only VERITAS model configuration separate from image-generation model configuration.
- Image generation must be disabled with a clear configuration notice until a server-side GEMINI_API_KEY is configured and tested.
- Generation/editing must follow safety policy and reject harmful, unlawful, privacy-invasive or deceptive requests.

## Storage and data model
- Do not use browser localStorage as the authoritative library.
- Store image binaries in durable object storage (preferred: S3-compatible storage such as Cloudflare R2 or an equivalent configured bucket); store metadata in Neon Postgres.
- Do not store long-lived image bytes as base64 in browser state or repository files.
- Store stable object key, MIME type, byte size, width, height, checksum, owner, title, description, prompt provenance, model, generation/edit source, rights declaration, visibility, category, project link, version, created/updated timestamps and moderation status.
- Stable authenticated API routes issue access-controlled reads/downloads. Private by default; public publication requires an explicit publishing action and rights review.
- Preserve original uploads and generated source versions. Edits create new versions rather than silently overwriting originals.
- Backups, retention, deletion and recovery policies must be documented and tested.

## Access and governance
- Students: create and manage their own private learning assets; no access to other users' private assets.
- Instructors/lab technicians: create teaching assets and manage assets in their authorised courses/labs.
- Examiners: access only assets explicitly attached to authorised assessment workflows.
- Administrators: manage the asset register, moderation, rights and public publishing.
- Server-side role checks on every read/write; never trust frontend role state.
- Audit creation, edits, downloads, sharing, publishing and deletion.
- Do not upload real case evidence, confidential records, victim data or sensitive personal data.
- User-supplied photographs require permission/consent; record source and rights.

## Integrations
- Publisher: insert approved image assets into book covers, front/back matter and manuscripts.
- Courses: lesson illustrations and downloadable learning media.
- Virtual laboratories: conceptual apparatus diagrams, labels and safety visuals, with scientific review.
- Research Centre: figures and charts with source and provenance metadata.
- Events: posters, presentation assets and approved speaker images.
- Marketing: approved public assets only, with claims review.

## Required environment configuration
- GEMINI_API_KEY (server-side secret; do not send through chat or commit to Git).
- S3-compatible object storage credentials and bucket configuration (for example S3_ENDPOINT, S3_REGION, S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, and public/private delivery configuration as appropriate).
- Database connection already used by the Academy.
- Configure secrets in the deployment provider's environment settings, never in Vite variables or client-side code.

## Delivery and acceptance tests
1. Generate a sample educational image using a real configured image model.
2. Save it; reload the page and sign in on another device to confirm durable retrieval.
3. Verify private access boundaries across two accounts and all Academy roles.
4. Upload, preview, download, rename, version and delete an image.
5. Confirm Publisher can insert a saved asset by stable ID.
6. Verify file-size/MIME validation, rate limits, harmful-request handling and audit records.
7. Verify no secrets appear in browser bundles, API responses, logs or Git history.
8. Test backup and restore.
9. Deploy and test the production URL; do not label the feature available before these tests pass.

## Known current prerequisites
The inspected Render environment currently exposes database and Neon Auth settings but did not list GEMINI_API_KEY or object-storage credentials. Therefore image generation and durable binary storage cannot honestly be marked operational until those secrets and services are configured and production-tested.