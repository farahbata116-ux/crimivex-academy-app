# CRIMIVEX Academy
## CYBER-301 — Cybersecurity Bootcamp
### Learner Handbook and Teaching Pack | Version 1.0
**Status:** Founder-approved for publication — 1 January 2027. Independent academic, technical and applicable legal review remains required.  
**Level:** Foundation | **Duration:** 8 weeks | **Guided learning:** 32 hours

## 1. Course overview
This course introduces cybersecurity principles for learners in criminology, forensic science and digital investigations. It focuses on defensive security, risk awareness, safe laboratory practice, incident reporting and responsible handling of information. All practicals use isolated, fictional or deliberately vulnerable training environments. Learners must not scan, access, disrupt or test systems without explicit written authorisation.

### Learning outcomes
Learners will be able to explain confidentiality, integrity and availability; identify common threat categories; describe authentication and access control; recognise social engineering; explain basic network and endpoint security; outline incident response; preserve relevant records at a high level; and communicate risk and limitations responsibly.

### Safety and legality
No unauthorised access, password guessing, phishing, malware deployment, exploitation, denial-of-service testing, credential collection or scanning of public systems is permitted. Use only Academy-provided sandbox environments or systems the learner owns and is explicitly authorised to test. Never upload real credentials, personal records or confidential organisational data.

## 2. Weekly teaching units

### Week 1 — Cybersecurity foundations
**Lesson 1.1: The CIA triad.** Confidentiality limits access to authorised parties; integrity protects accuracy and completeness; availability supports reliable access. Security controls often involve trade-offs among these goals.
**Lesson 1.2: Assets, threats, vulnerabilities and risk.** An asset has value; a threat may cause harm; a vulnerability is a weakness; risk combines likelihood and impact in a defined context.
**Lesson 1.3: Defence in depth.** Multiple independent controls reduce reliance on a single safeguard. Examples include access control, patching, backups, monitoring and staff awareness.
**Activity:** Build a fictional asset register for a small training organisation and rate three risks qualitatively.
**Check:** Define the CIA triad; distinguish threat from vulnerability; explain defence in depth.
**Tutor guide:** Confidentiality, integrity, availability; potential harmful actor/event versus weakness; layered controls.

### Week 2 — Identity, authentication and access control
**Lesson 2.1:** Identification states who a user claims to be; authentication verifies the claim; authorisation determines permitted actions; accountability records activity.
**Lesson 2.2:** Strong unique passwords, password managers and multi-factor authentication reduce account compromise risk. Never share one-time codes or approve unexpected prompts.
**Lesson 2.3:** Least privilege grants only the access needed. Role-based access control groups permissions by job function. Access should be reviewed and revoked when no longer needed.
**Activity:** Design a role-permission matrix for fictional student, tutor and administrator roles.
**Check:** Authentication versus authorisation; least privilege; purpose of MFA.
**Tutor guide:** Verify identity versus decide rights; minimum necessary permissions; additional authentication factor.

### Week 3 — Networks and secure communications
**Lesson 3.1:** A network connects devices and services. Understand endpoints, routers, switches, firewalls, DNS and common network boundaries at a conceptual level.
**Lesson 3.2:** Encryption protects information in transit or at rest when correctly implemented. HTTPS protects a connection to a server but does not prove that a website is honest or that its content is safe.
**Lesson 3.3:** Segmentation limits unnecessary communication between systems. Secure configuration reduces exposed services and default credentials.
**Activity:** Label a fictional network diagram and identify where access controls and monitoring could be placed.
**Check:** What does a firewall do? What does HTTPS not guarantee? Why segment networks?
**Tutor guide:** Enforce traffic rules; it does not guarantee legitimacy or content safety; limit lateral movement and exposure.

### Week 4 — Endpoint security and vulnerability management
**Lesson 4.1:** Endpoints include laptops, phones and servers. Controls include supported software, timely updates, endpoint protection, device encryption and screen locking.
**Lesson 4.2:** Vulnerability management includes asset discovery, prioritisation, authorised assessment, remediation and verification. Risk depends on exposure, exploitability, business impact and available mitigations.
**Lesson 4.3:** Secure configuration removes unnecessary accounts and services, changes default settings and maintains backups.
**Activity:** Review a fictional endpoint checklist and prioritise five remediation items with reasons. No scanning of real systems.
**Check:** Why patch? What is remediation? Why maintain an asset inventory?
**Tutor guide:** Reduce known weaknesses; fix or mitigate; cannot protect unknown or unmanaged assets effectively.

### Week 5 — Social engineering and user awareness
**Lesson 5.1:** Social engineering manipulates people into disclosing information or taking unsafe actions. Common forms include phishing, impersonation, baiting and fraudulent support requests.
**Lesson 5.2:** Warning signs include unexpected urgency, mismatched domains, unusual payment instructions, suspicious attachments and requests for secrets.
**Lesson 5.3:** Verify requests through a known independent channel. Report suspicious messages using the organisation's approved process; do not forward malicious attachments unnecessarily.
**Activity:** Annotate a synthetic phishing email and identify warning signs. Do not send simulated phishing to real people.
**Check:** Name three warning signs; why verify independently; what should a recipient do?
**Tutor guide:** Any three indicators; attacker may control the original channel; report and avoid interaction.

### Week 6 — Security monitoring and incident response
**Lesson 6.1:** Logs may record authentication, system events, network activity and administrative changes. Logs have limitations: missing events, clock differences, retention gaps and incorrect configuration.
**Lesson 6.2:** A high-level incident lifecycle includes preparation, detection, analysis, containment, eradication, recovery and lessons learned. Exact steps depend on the incident and response authority.
**Lesson 6.3:** Preserve records under approved policy. Do not power down, delete files or alter a device unless authorised response procedures require it. Escalate promptly.
**Activity:** Create a timeline from a fictional set of security alerts and distinguish confirmed facts from hypotheses.
**Check:** Why preserve logs? Name incident lifecycle stages; why record uncertainty?
**Tutor guide:** Support reconstruction and response; stages listed above; avoid premature attribution.

### Week 7 — Data protection, backups and business continuity
**Lesson 7.1:** Classify information according to sensitivity and apply minimum access. Collect and retain only what is needed for a legitimate purpose.
**Lesson 7.2:** Backups should be protected from unauthorised access and destructive changes. Restoration should be tested; an untested backup may not be usable.
**Lesson 7.3:** Business continuity considers essential services, dependencies, recovery priorities and communications.
**Activity:** Draft a simple recovery-priority table for a fictional online academy.
**Check:** Why classify data? Why test restoration? What is recovery priority?
**Tutor guide:** Apply appropriate safeguards; verify backups work; restore critical functions first according to approved plan.

### Week 8 — Integrated defensive security exercise
**Scenario:** A fictional training portal reports unusual login attempts, a staff mailbox receives a suspicious attachment and a student reports account lockout.
Prepare a 900–1,200 word defensive incident report covering: affected assets; confirmed facts and unknowns; initial risk; containment options for authorised responders; logs to preserve; communications; recovery considerations; privacy; and lessons learned. Do not attempt to access or investigate any real account.
**Final check:** CIA triad; least privilege; social engineering; log limitations; incident response; backup testing.
**Tutor guide:** Assess accuracy, safety, evidence-based reasoning and clarity.

## 3. Assessment plan
**Proposed 100 marks; proposed pass threshold 80%, subject to Founder approval.**
- Weekly knowledge checks: 20
- Asset and risk register: 15
- Role-permission matrix and network diagram: 15
- Phishing-awareness analysis: 10
- Defensive incident report: 40

Marking rewards safe, authorised, defensive reasoning. Unsafe or unauthorised testing is a serious competency concern and requires corrective learning.

## 4. Glossary
**Asset:** Item or information requiring protection. **Authentication:** Verification of identity claim. **Authorisation:** Permission to perform an action. **CIA triad:** Confidentiality, integrity and availability. **Firewall:** Control that filters network traffic. **Incident:** Event that threatens or affects security. **Least privilege:** Minimum access required. **MFA:** Multi-factor authentication. **Phishing:** Deceptive attempt to obtain information or induce action. **Vulnerability:** Weakness that may be exploited.

## 5. Completion checklist
- [ ] Eight weekly units and checks
- [ ] Asset/risk register
- [ ] Access matrix and network diagram
- [ ] Phishing-awareness analysis
- [ ] Final incident report
- [ ] Feedback and reassessment if required

## 6. References and review
Before publication, verify current sources from recognised cybersecurity standards bodies, national cyber incident response authorities, official Kenyan data-protection and cybercrime legislation, and reputable security guidance. Record exact titles, versions, dates and stable URLs. Obtain Kenyan legal and cybersecurity subject-matter review. Do not imply affiliation or endorsement by any authority.

**Publication readiness:** Founder approval granted for publication. Independent specialist review, verified bibliography, technical validation and applicable legal review remain required before the Academy makes claims of professional accreditation or legal authority. Verified bibliography, tutor review, assessment approval and Founder publication approval remain outstanding. Keep database status as draft.