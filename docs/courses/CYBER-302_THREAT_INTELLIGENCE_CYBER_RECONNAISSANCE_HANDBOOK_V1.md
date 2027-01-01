# CRIMIVEX Academy
## CYBER-302 — Threat Intelligence and Cyber Reconnaissance
### Learner Handbook and Teaching Pack | Version 1.0
**Status:** Founder-approved for publication — 1 January 2027. Independent academic, technical and applicable legal review remains required.  
**Level:** Intermediate | **Duration:** 8 weeks | **Guided learning:** 32 hours

## 1. Course overview
This course introduces threat intelligence as a disciplined process for collecting, evaluating and communicating information about cyber threats. It distinguishes strategic, operational, tactical and technical intelligence; covers the intelligence cycle, source evaluation, indicators, threat actor claims, reporting and defensive use. Reconnaissance activities are restricted to public, passive, non-intrusive research or Academy-controlled simulations.

### Learning outcomes
Learners will be able to describe the intelligence cycle; define intelligence requirements; evaluate source credibility and confidence; distinguish indicators from attribution; explain common threat categories; analyse synthetic threat reports; and produce a defensive intelligence brief with caveats.

### Safety boundary
No scanning, probing, enumeration, account discovery, credential testing, exploitation, social engineering or contact with suspected threat actors. Do not investigate private individuals or collect sensitive personal data. Use fictional datasets, public authoritative reports and approved lab assets only.

## 2. Weekly units

### Week 1 — Intelligence foundations
Strategic intelligence informs long-term decisions; operational intelligence supports planning against campaigns; tactical intelligence describes adversary behaviours and methods; technical intelligence may include machine-readable indicators. Intelligence is assessed information, not an unfiltered collection of facts.
**Activity:** Classify ten fictional information snippets by intelligence level.
**Check:** Define intelligence; distinguish data from intelligence; give one use for strategic intelligence.
**Tutor guide:** Evaluated information in context; raw facts versus analysed meaning; risk and resource planning.

### Week 2 — Requirements and the intelligence cycle
The cycle commonly includes direction, collection, processing, analysis, dissemination and feedback. It is iterative, not strictly linear. A good requirement is specific, answerable and tied to a decision.
**Activity:** Write three intelligence requirements for a fictional academy concerned about account takeover.
**Check:** Why define requirements? Name cycle stages; why feedback?
**Tutor guide:** Focus collection; stages; refine usefulness and gaps.

### Week 3 — Sources, credibility and confidence
Sources include official advisories, vendor reports, academic research, incident disclosures and public technical repositories. Evaluate provenance, expertise, recency, corroboration, incentives and methodology. Separate source reliability from information credibility. Confidence statements should reflect evidence quality and gaps.
**Activity:** Compare three fictional reports with conflicting claims and prepare a source-evaluation table.
**Check:** Name four source-evaluation factors; does repetition equal corroboration? What is confidence?
**Tutor guide:** Provenance etc.; no; analyst's assessed certainty based on evidence.

### Week 4 — Threat landscape and adversary behaviour
Threat categories may include financially motivated crime, espionage, disruption, insider risk and opportunistic abuse. Frameworks such as MITRE ATT&CK describe observed tactics and techniques; they are not a checklist proving an actor's identity. Map only behaviours supported by evidence.
**Activity:** Map a fictional incident narrative to broad defensive behaviours without naming a real actor.
**Check:** What does a behaviour framework provide? Does a technique identify a specific actor? Why avoid unsupported attribution?
**Tutor guide:** Common vocabulary; no; indicators and techniques are shared or imitated.

### Week 5 — Indicators and technical context
Indicators may include domains, IP addresses, file hashes, email artefacts or behavioural patterns. Indicators can be stale, shared, spoofed or benign in some contexts. Record source, first/last observed dates where known, confidence, context and expiry/review conditions. Never publish an indicator as malicious without support.
**Activity:** Assess a synthetic indicator list and assign confidence and handling notes.
**Check:** Why can an IP address be misleading? What context belongs with an indicator? Why review expiry?
**Tutor guide:** Shared infrastructure, dynamic allocation, proxies; provenance, dates, context, confidence; indicators lose relevance.

### Week 6 — Passive research and ethical reconnaissance
Passive research uses information already publicly available without interacting with target systems. Even public data may be personal, sensitive or subject to terms and law. Define scope, purpose, minimisation, retention and stop conditions. Do not infer vulnerability from an exposed banner or publish target details.
**Activity:** Review a fictional public advisory and extract only defensive facts relevant to a fictional organisation.
**Check:** Passive versus active reconnaissance; why minimise data? What requires authorisation?
**Tutor guide:** No direct probing versus interaction; privacy and proportionality; all testing or access beyond approved scope.

### Week 7 — Analysis, competing hypotheses and attribution
Analysts should distinguish observed facts, source claims, inference and assessment. Consider alternative explanations, deception, incomplete visibility and false positives. Attribution requires multiple independent lines of evidence and should be expressed with calibrated confidence. Avoid naming individuals or groups based on superficial similarity.
**Activity:** Produce a competing-hypotheses matrix for a fictional service outage and suspicious login pattern.
**Check:** Why use alternatives? What is false positive? What supports attribution?
**Tutor guide:** Reduce confirmation bias; benign event flagged as suspicious; corroborated independent evidence and transparent caveats.

### Week 8 — Intelligence brief and dissemination
A useful brief states the requirement, key judgement, evidence, confidence, implications, recommended defensive action, limitations and review date. Tailor detail to the audience and protect sensitive information.
**Capstone:** Prepare a 1,000-word threat intelligence brief from a synthetic packet. Include an executive judgement, source table, timeline, indicator caveats, alternative explanations, defensive recommendations and confidence statement.
**Final check:** Intelligence cycle; source evaluation; indicator limitations; behaviour mapping; attribution caution.
**Tutor guide:** Assess clarity, provenance, calibration, privacy and defensive relevance.

## 3. Assessment
**Proposed 100 marks; pass threshold 80%, subject to approval.**
- Weekly checks 20
- Intelligence requirement set 10
- Source-evaluation matrix 15
- Synthetic indicator assessment 15
- Capstone intelligence brief 40

## 4. Glossary
**Attribution:** Assessment of responsibility for an activity. **Confidence:** Calibrated expression of certainty. **Indicator:** Observable artefact or pattern relevant to detection. **Intelligence requirement:** Defined question supporting a decision. **False positive:** Benign activity incorrectly flagged. **OSINT:** Intelligence derived from publicly available information. **Provenance:** Origin and history of information. **TTP:** Tactics, techniques and procedures.

## 5. Completion checklist
- [ ] Eight units and checks
- [ ] Intelligence requirements
- [ ] Source-evaluation matrix
- [ ] Indicator assessment
- [ ] Capstone brief

## 6. References and review
Verify current official advisories, recognised threat-intelligence standards and frameworks, peer-reviewed research, and Kenyan privacy/cybercrime legal sources. Confirm framework version and source dates. Obtain cybersecurity and Kenyan legal review. Do not imply endorsement by any framework owner or government body.

**Publication readiness:** Draft only; bibliography, tutor review, assessment approval and Founder approval outstanding. Keep database status draft.