# CRIMIVEX Academy — Academic Content Inventory

Inventory generated from the Academy course data on the development branch.

## Existing catalogue

| Course ID | Course | Declared modules | Modules now populated | Lessons now populated |
|---|---|---:|---:|---:|
| CRIM-101 | Introduction to Criminology and Criminal Justice | 10 | 10 existing | 11 existing |
| CSI-101 | Crime Scene Investigation Fundamentals | 8 | 8 | 8 |
| CYBER-301 | Cybersecurity Bootcamp | 10 | 10 | 10 |
| CYBER-302 | Threat Intelligence & Cyber Reconnaissance | 8 | 8 | 8 |
| FOR-401 | Digital Forensics & Incident Response | 8 | 8 | 8 |
| CRIM-202 | Victimology & Support Systems | 6 | 6 | 6 |
| **Total** | **6 catalogue courses** | **50** | **50** | **51** |

## What changed

Five courses that previously had empty `modules: []` arrays now receive authored module and lesson content through `src/data/additionalCurricula.ts`. Each added module contains:
- A module description and learning outcome.
- One structured lesson with key concepts.
- A fictional classroom application exercise.
- Evidence, ethics and limitations reminders.
- One formative multiple-choice review question.

The original CRIM-101 course content is retained and not overwritten.

## Important academic status

This is a content-completeness improvement, not an external academic accreditation or independent curriculum validation. The five newly populated pathways currently have one core lesson per module. Further work should add additional lessons, readings, worked examples, assignments, practical rubrics, references and reviewed assessments to reach full course depth.

The catalogue currently contains six course objects. Do not advertise twelve pathways or thirteen courses as operational until those additional courses are present in source and their learning units are reviewed.

All forensic and cybersecurity exercises must remain educational and fictional. They are not actual examinations, investigations, professional authorizations or legal advice.
