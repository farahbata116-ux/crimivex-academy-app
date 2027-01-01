# CRIMIVEX Academy
## FOR-401 — Digital Forensics and Incident Response
### Learner Handbook and Teaching Pack | Version 1.0
**Status:** Founder-approved for publication — 1 January 2027. Independent academic, technical and applicable legal review remains required.  
**Level:** Intermediate | **Duration:** 8 weeks | **Guided learning:** 32 hours

## 1. Course overview
This course introduces digital evidence concepts, forensic readiness, preservation principles, acquisition concepts, file systems, metadata, hashing, analysis documentation and incident response. Practical work uses synthetic datasets and Academy-controlled images only. It does not authorise learners to access, seize, examine or alter real devices or accounts.

### Learning outcomes
Explain digital evidence and volatility; describe lawful authority and scope; outline preservation and acquisition principles; explain hashing and chain of custody; identify common artefacts at a conceptual level; distinguish observation from interpretation; describe incident response; and prepare a defensible simulated examination report.

### Safety and legality
Never examine another person's device, account, cloud storage or network without explicit lawful authority and scope. Do not bypass access controls, guess passwords, install monitoring tools, deploy malware or recover private data. Use supplied forensic images and synthetic records. Real examinations require trained practitioners, validated tools, approved procedures and legal oversight.

## 2. Weekly units

### Week 1 — Digital evidence foundations
Digital evidence is information of potential investigative value stored or transmitted in digital form. Sources may include computers, phones, removable media, cloud services, CCTV systems and network logs. Evidence can be volatile, duplicated, altered by routine use or dependent on provider retention.
**Activity:** Build a fictional source inventory and classify volatile versus persistent information at a high level.
**Check:** Define digital evidence; name four sources; why can evidence be volatile?
**Tutor guide:** Digital information relevant to an issue; any four; data can change or disappear.

### Week 2 — Authority, scope and forensic readiness
Before examination, identify the legal authority, purpose, scope, custodians, relevant time period, permitted data and restrictions. Forensic readiness includes policies, logging, retention, roles and escalation plans. Authority to examine one device does not automatically permit access to every linked account.
**Activity:** Review a fictional authorisation statement and list scope questions for a supervisor.
**Check:** Why define scope? Does device access automatically permit cloud access?
**Tutor guide:** Prevent overreach and protect rights; no.

### Week 3 — Preservation and acquisition concepts
Preservation aims to reduce avoidable change. Acquisition creates a forensic copy or captures data using a documented method appropriate to the source. Write blockers, validated tools and acquisition methods may be relevant in specialist practice. Learners must not connect or operate real evidence devices.
**Activity:** Complete a fictional acquisition planning worksheet using a supplied synthetic disk-image scenario.
**Check:** What is acquisition? Why document tool versions and settings?
**Tutor guide:** Controlled capture; reproducibility and assessment of limitations.

### Week 4 — Integrity, hashes and chain of custody
A cryptographic hash such as SHA-256 can help compare file or image contents. Matching digests support byte-for-byte identity at comparison time; they do not prove origin, authorship, lawful collection or truth. Chain-of-custody records track possession, handling, storage, access and transfer.
**Activity:** Given fictional hash values, identify matching and non-matching copies and state what can be concluded.
**Check:** What does a matching hash support? What does it not prove?
**Tutor guide:** Content identity at comparison; source, authorship or authenticity.

### Week 5 — File systems and common artefacts
File systems organise data and metadata. Potential artefacts may include timestamps, event logs, browser records, application data, deleted-file remnants and user-created documents. Artefacts require context; timestamps may reflect system settings, copying, synchronisation or clock errors.
**Activity:** Review a synthetic timeline and identify time-zone, clock and interpretation caveats.
**Check:** Why can timestamps mislead? Does a browser artefact prove a person viewed content?
**Tutor guide:** Clock/configuration and event semantics; no, attribution requires corroboration.

### Week 6 — Analysis, correlation and reporting
Analysis links artefacts to defined questions, tests alternative explanations and records methods. Correlation is not causation. User attribution requires care because accounts and devices may be shared, compromised or automated.
**Activity:** Create a timeline from a fictional event-log extract and separate direct records from inferences.
**Check:** What is correlation? Why avoid attributing activity to a person from one artefact?
**Tutor guide:** Association between variables/events; shared access and technical alternatives.

### Week 7 — Incident response and organisational resilience
A broad response lifecycle includes preparation, detection, analysis, containment, eradication, recovery and post-incident review. Evidence preservation and business recovery may create competing needs; authorised incident leaders coordinate decisions. Communications should be accurate and privacy-conscious.
**Activity:** Develop a tabletop response plan for a fictional ransomware alert without executing malware or interacting with real systems.
**Check:** Name response stages; who coordinates action? Why document decisions?
**Tutor guide:** Stages listed; authorised incident lead; accountability and learning.

### Week 8 — Integrated digital examination report
**Scenario:** A fictional academy workstation image contains a synthetic login log, a document timestamp and an alert record. The user account is shared by a small team.
Prepare a 1,000–1,300 word report: authority and scope assumptions; evidence inventory; integrity record; tool/method notes; timeline; artefact limitations; alternative explanations; privacy; findings; and outstanding questions. Do not identify a real user or claim intent.
**Final check:** Authority; preservation; hash limits; timestamp caveats; attribution; incident response.
**Tutor guide:** Reward precise, reproducible and cautious reporting.

## 3. Assessment
**Proposed 100 marks; 80% pass threshold subject to Founder approval.**
- Weekly checks 20
- Scope and preservation worksheet 15
- Hash/continuity exercise 15
- Synthetic timeline analysis 20
- Final report 30

## 4. Glossary
**Acquisition:** Controlled capture of digital data. **Artefact:** Data item that may inform an examination. **Forensic image:** Bit-level or logical copy created by a defined acquisition process. **Hash:** Digest used for integrity comparison. **Volatile data:** Information that may change or disappear quickly. **Chain of custody:** Record of possession and handling. **Incident response:** Coordinated process for managing security incidents.

## 5. Completion checklist
- [ ] Eight units and checks
- [ ] Scope/preservation worksheet
- [ ] Integrity and continuity exercise
- [ ] Timeline analysis
- [ ] Final examination report

## 6. References and review
Verify current digital-evidence standards and guidance from recognised forensic and cybersecurity bodies, tool documentation, peer-reviewed research and current Kenyan law on evidence, search, privacy and cybercrime. Record exact versions and dates. Obtain specialist digital-forensics and Kenyan legal review. Do not claim tool validation without evidence.

**Publication readiness:** Draft only; verified bibliography, practical sandbox validation, tutor review, assessment approval and Founder approval outstanding. Keep database status draft.