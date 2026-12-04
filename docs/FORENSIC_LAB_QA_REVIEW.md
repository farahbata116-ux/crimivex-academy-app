# CRIMIVEX Academy — Forensic Laboratory Quality Review

**Product:** CRIMIVEX Academy  
**Review scope:** Existing five-tool virtual forensic laboratory  
**Branch:** `quality/forensic-lab-accuracy`  
**Status:** Source-level corrections committed; automated build and browser testing pending  
**Purpose:** Record accuracy issues found during source review and the corrections proposed for the next release.

## Scope and limitations

This review covers the current implementation in `src/components/ForensicLabView.tsx`. It does not certify the application, validate a real forensic method, or establish that the simulations are suitable for operational casework. All laboratory exercises are educational illustrations only.

## Findings and corrections on this branch

| Area | Source-level issue found | Correction on this branch | Remaining verification |
|---|---|---|---|
| Fingerprint | Preset scenario wording implied AFIS matching and match probability; marker placement was not compared with reference data | Labelled as a teaching example; removed match probability; clarified that markers are illustrative and not validated extraction | Check marker placement, selection, reset and responsive layout |
| DNA electrophoresis | Synthetic lane display presented a specific profile match and random-match probability without a validated statistical calculation | Described lanes as synthetic; removed match and probability conclusions | Test animation, voltage control, reset/re-run behaviour and small screens |
| Ballistics | Identical synthetic drawings and zero-degree rotation were presented as a confirmed firearm identification | Re-labelled as illustrative alignment; removed identification claim | Test rotation, zoom and reset; ensure no forensic identification is implied |
| Cyber file-signature exercise | Static presets claimed malware, valid-file safety and steganography detection from limited sample bytes/text | Reframed as synthetic signature examples; clarified that a header prefix does not establish malware, integrity, hidden content or safety | Test each preset and ensure labels remain explanatory rather than diagnostic |
| Bloodstain angle | Width was silently clamped to length, and angle thresholds were interpreted as velocity/impact classifications | Rejects width greater than length; identifies the result as an idealised geometric estimate; removes velocity/event-sequence inference | Test boundary values, valid dimensions, invalid dimensions and mobile controls |

## Manual acceptance checks still required

- [ ] Open the fingerprint tool, place markers, change teaching example, clear markers and verify no AFIS result is claimed.
- [ ] Run the DNA animation to completion, change voltage and run it again; confirm the output remains labelled synthetic.
- [ ] Rotate and zoom the ballistics illustration; confirm the reset is described as visual alignment only.
- [ ] Select each cyber preset; confirm the displayed result does not claim malware or steganography detection from the header alone.
- [ ] Test bloodstain dimensions where width is less than, equal to, and greater than length.
- [ ] Verify all five tools on a narrow mobile viewport and a desktop viewport.
- [ ] Run the repository TypeScript check and production build.
- [ ] Review the resulting preview deployment before any merge or release.

## Release gate

This branch is a draft proposal. It must not be treated as merged or released until the automated checks complete, manual acceptance checks are recorded, and the pull request is reviewed. The live `main` branch is not changed by this review.

## Next forensic-lab review scope

After this correction set passes validation, inspect the remaining lab interactions and any additional simulations reported in Academy planning records. Do not add or advertise extra simulations until their existence, scope and educational accuracy are confirmed.
