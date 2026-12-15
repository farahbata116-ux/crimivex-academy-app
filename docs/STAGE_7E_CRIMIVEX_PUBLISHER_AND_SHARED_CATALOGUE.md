# Stage 7E — CRIMIVEX Publisher and Shared Publications Catalogue

Status: **PARTIAL — the Academy has a static catalogue view; an editable publication service, asset storage and Academy-unit linking are not yet implemented.**

## Verified current behaviour

- `src/components/PublicationsView.tsx` contains two hardcoded entries: `JACAYLKII AAN MOODAY INUU WAARAYO` (Somali, shown as a published eBook with Lulu listing) and `The Leadership Record — Ali Ibrahim Roba` (English, in development).
- The view currently uses placeholder book artwork and has no direct purchase/download URLs for these entries.
- The old text "FAH Publishing branding planned" was replaced with "CRIMIVEX Publisher imprint not yet assigned". This is a catalogue wording correction only; it does not claim that the Publisher product is deployed.
- No persistent publication API, authoring workflow, file asset storage, print-on-demand integration or bilingual/Arabic publication workflow was confirmed.
- The existing Academy publication view must remain and should become a reader/catalogue surface for the shared publication records.

## Product identity and publishing rules

- Product name: **CRIMIVEX Publisher**.
- Publishing identity: **CRIMIVEX Technology Publishing**.
- Preserve the existing CRIMIVEX Technology Hub logo and Academy logo unchanged. Apply the correct existing logo assets; do not redraw or substitute them.
- Use the approved Academy palette where the publication is an Academy-branded learning resource: UN Blue `#009EDB`, Gold `#D4AF37`, Light Grey `#E5E7EB`, Yellow `#FFD700`, White `#FFFFFF`.
- Support English, Somali and Arabic, including proper Arabic right-to-left layout and Unicode-safe export.
- Never overwrite an author's original manuscript when editing, translating, typesetting or preparing a print edition. Maintain versions and explicit approval before publication.
- Never invent ISBNs, publication dates, publisher/imprint assignments, rights ownership, external listings or print availability.

## Shared publication record

Each publication should have a persistent record containing:
- stable publication ID and canonical title;
- author/editor/translator/contributor credits with explicit roles;
- language(s), script and direction (LTR/RTL);
- abstract/description, subject tags and publication type;
- status: draft, editing, review, approved, published, withdrawn;
- version number, revision history and approval record;
- cover/interior asset references, format and accessibility metadata;
- copyright/rights statement supplied or approved by the rights holder;
- publisher/imprint (nullable until confirmed);
- ISBN/DOI/external listing (nullable until verified);
- public publication URL and download permissions;
- Academy learning-unit references that point to the same publication ID.

## Keep one work available in both places

A publication referenced by an Academy course unit must remain available in that learning unit when it is also displayed in the public Publisher catalogue. Use one canonical publication record and reference it from both surfaces; do not duplicate, move or delete the learning resource. Access controls can differ by edition or file, but the work's record and provenance should remain linked.

## Authoring workflow

1. Create a draft and preserve the original manuscript.
2. Edit with tracked versions and author approval.
3. Translate with separate language editions; preserve Somali spelling/diacritics and Arabic RTL structure.
4. Design cover and interior using approved assets and brand rules.
5. Add title page, copyright page, contents, author/contributor credits and other front matter.
6. Run language, layout, accessibility and metadata checks.
7. Obtain explicit author approval for the final proof.
8. Export appropriate digital/print-ready files only after validation.
9. Publish with accurate status and verified distribution links.
10. Keep the source manuscript, approved final master and published edition separately versioned.

## Acceptance tests

- English, Somali and Arabic text survive save/export without character loss or reversed punctuation.
- Arabic reading surfaces render RTL correctly; mixed-language pages remain usable.
- The same publication can appear in a course unit and public catalogue without duplicate records.
- Editing a new version does not silently alter a previously published edition.
- Drafts are private until approved; withdrawn works are not presented as currently published.
- Unknown ISBN, publication date, rights, imprint and distribution details remain blank/clearly unconfirmed.
- Users can identify author, translator, editor, edition and publication status.
- Existing Academy learning resources remain accessible under their original course/unit placements.
- Existing logos are reused unchanged; the palette is not replaced.
- Small-screen authoring and reading layouts are tested.

## Release decision

Keep the current static Academy catalogue intact. Do not advertise CRIMIVEX Publisher as a live publishing or printing service until authoring, storage, access controls, export and multilingual tests pass. Keep PR #6 draft and production unchanged.
