import type { Module } from '../types';

type Unit = {
  title: string;
  summary: string;
  lesson: string;
  concepts: string[];
  practice: string;
};

const curricula: Record<string, Unit[]> = {
  'CSI-101': [
    { title: 'Scene Safety, Legal Authority and Initial Assessment', summary: 'Establish a safe, lawful and proportionate response before evidence work begins. Consider hazards, emergency needs, scene boundaries and the legal basis for access.', lesson: 'Initial scene assessment and authority', concepts: ['scene safety', 'lawful authority', 'risk assessment', 'scene log'], practice: 'In a fictional scene exercise, record immediate hazards, emergency priorities, the authority for entry and the rationale for the initial perimeter.' },
    { title: 'Scene Preservation and Contamination Prevention', summary: 'Explain how unnecessary movement, environmental exposure and cross-contamination can compromise evidence.', lesson: 'Preserving scene integrity', concepts: ['contamination', 'control samples', 'protective equipment', 'entry log'], practice: 'Prepare a scene-entry plan that limits access, documents each entrant and separates clean and potentially contaminated areas.' },
    { title: 'Photography, Video and Scene Documentation', summary: 'Use a planned sequence of overall, mid-range and close-up photographs, with scales where appropriate and reliable image records.', lesson: 'Visual documentation principles', concepts: ['overall photographs', 'mid-range photographs', 'close-up photographs', 'photo log'], practice: 'Design a photo log for a fictional room, identifying views, orientation, scale requirements and the link between each image and the scene sketch.' },
    { title: 'Scene Sketching, Measurements and Mapping', summary: 'Create clear, reproducible scene diagrams using a stated reference point, measurement method, orientation and legend.', lesson: 'Accurate scene mapping', concepts: ['baseline method', 'triangulation', 'scale', 'north arrow'], practice: 'Draft a measurement plan for three fixed objects and explain how another examiner could reproduce their locations.' },
    { title: 'Recognition and Prioritisation of Physical Evidence', summary: 'Recognise potential biological, trace, impression, firearm-related and documentary evidence without assuming that an item proves a particular event.', lesson: 'Evidence recognition and prioritisation', concepts: ['probative value', 'transient evidence', 'trace evidence', 'context'], practice: 'Rank fictional evidence items by fragility, contamination risk and urgency, explaining the basis for each priority.' },
    { title: 'Evidence Collection, Packaging and Labelling', summary: 'Select packaging based on evidence type, prevent cross-transfer, and apply unique identifiers and complete collection records.', lesson: 'Collection and packaging fundamentals', concepts: ['separate packaging', 'tamper-evident seals', 'unique identifier', 'collection record'], practice: 'Create a packaging and label checklist for separate dry, biological, trace and digital evidence items.' },
    { title: 'Chain of Custody and Evidence Transfers', summary: 'Maintain a chronological record of collection, sealing, storage, access and transfer so the history of an exhibit can be reviewed.', lesson: 'Continuity and transfer records', concepts: ['custody log', 'seal integrity', 'transfer purpose', 'audit trail'], practice: 'Complete a fictional chain-of-custody timeline and identify missing signatures, unexplained gaps or inconsistent exhibit identifiers.' },
    { title: 'Scene Release, Reporting and Courtroom Preparation', summary: 'Document the final scene condition, outstanding actions, exhibit reconciliation and limitations before a scene is released.', lesson: 'Scene closure and reporting', concepts: ['scene release', 'exhibit reconciliation', 'technical report', 'limitations'], practice: 'Write a concise scene closure note separating observations, actions, outstanding work and conclusions that cannot yet be drawn.' }
  ],
  'CYBER-301': [
    { title: 'Cybersecurity Foundations and Risk Language', summary: 'Understand assets, threats, vulnerabilities, likelihood, impact and risk treatment using a consistent vocabulary.', lesson: 'Security concepts and risk assessment', concepts: ['asset', 'threat', 'vulnerability', 'risk'], practice: 'Build a small fictional asset register and explain the threat, vulnerability and potential impact for each asset.' },
    { title: 'Networking, Protocols and Trust Boundaries', summary: 'Explain basic network layers, addressing, common protocols and the security significance of trust boundaries.', lesson: 'Network architecture basics', concepts: ['TCP/IP', 'DNS', 'HTTP(S)', 'segmentation'], practice: 'Map a fictional office network and mark public-facing services, internal systems and boundaries requiring access control.' },
    { title: 'Identity, Authentication and Access Control', summary: 'Compare authentication factors, authorization models, least privilege and account lifecycle controls.', lesson: 'Identity and access management', concepts: ['MFA', 'RBAC', 'least privilege', 'account lifecycle'], practice: 'Design role-based permissions for a small fictional organization and remove permissions that exceed each role’s duties.' },
    { title: 'Endpoint and Operating System Security', summary: 'Describe secure configuration, patch management, endpoint protection and the value of reliable system inventories.', lesson: 'Endpoint hardening', concepts: ['secure baseline', 'patching', 'EDR', 'asset inventory'], practice: 'Create a non-invasive endpoint hardening checklist for a training workstation, including verification evidence.' },
    { title: 'Web Application Security Principles', summary: 'Recognise common web application risk classes and understand validation, output encoding, secure sessions and access checks.', lesson: 'Secure web application design', concepts: ['input validation', 'output encoding', 'session security', 'authorization'], practice: 'Review a fictional web form design and identify where server-side validation and authorization checks are required.' },
    { title: 'Cryptography, Hashing and Key Management', summary: 'Distinguish encryption, hashing and digital signatures, and explain why key handling matters to confidentiality and integrity.', lesson: 'Cryptographic building blocks', concepts: ['SHA-256', 'encryption', 'digital signatures', 'key rotation'], practice: 'Choose an appropriate cryptographic control for three fictional data-protection requirements and justify each choice.' },
    { title: 'Security Monitoring and Log Fundamentals', summary: 'Explain event sources, timestamps, normalization, alert context and the limitations of incomplete logs.', lesson: 'Security event monitoring', concepts: ['log source', 'time synchronization', 'SIEM', 'false positive'], practice: 'Create a timeline from fictional authentication events and list the missing context needed before escalation.' },
    { title: 'Incident Response Lifecycle', summary: 'Apply preparation, detection, analysis, containment, eradication, recovery and lessons learned at a governance level.', lesson: 'Coordinated incident response', concepts: ['incident triage', 'containment', 'recovery', 'lessons learned'], practice: 'Draft an incident communication and decision log for a fictional service outage without altering evidence.' },
    { title: 'Cloud and Data Protection Basics', summary: 'Understand shared responsibility, data classification, storage permissions, backups and secure configuration in cloud services.', lesson: 'Cloud security and data governance', concepts: ['shared responsibility', 'IAM', 'encryption at rest', 'backup'], practice: 'Assess a fictional cloud storage configuration for excessive access and propose least-privilege corrections.' },
    { title: 'Security Governance, Ethics and Capstone Review', summary: 'Connect policy, risk ownership, privacy, professional ethics and measurable improvement into a defensible security programme.', lesson: 'Governance and professional practice', concepts: ['security policy', 'privacy', 'risk owner', 'continuous improvement'], practice: 'Prepare a short security improvement plan that identifies an owner, evidence of completion and a review date for each action.' }
  ],
  'CYBER-302': [
    { title: 'Threat Intelligence Concepts and Requirements', summary: 'Define intelligence requirements, intended audiences, decision context and the difference between raw data and assessed intelligence.', lesson: 'Intelligence requirements', concepts: ['PIR', 'intelligence cycle', 'context', 'confidence'], practice: 'Write three prioritized intelligence requirements for a fictional organization and state what decisions each will support.' },
    { title: 'Source Evaluation and Reliability', summary: 'Assess source reliability, information credibility, corroboration, provenance and collection limitations.', lesson: 'Evaluating information sources', concepts: ['source reliability', 'corroboration', 'provenance', 'confidence level'], practice: 'Compare three fictional reports and document which claims are corroborated, disputed or unverified.' },
    { title: 'Open-Source Research Ethics and Law', summary: 'Apply lawful, proportionate and privacy-aware methods when researching publicly available information.', lesson: 'Responsible open-source research', concepts: ['lawful purpose', 'data minimisation', 'privacy', 'documentation'], practice: 'Review a fictional research plan and remove collection steps that are unnecessary, intrusive or outside the stated purpose.' },
    { title: 'Research Planning and Search Strategy', summary: 'Translate a research question into structured search terms, inclusion criteria, exclusions and a reproducible research log.', lesson: 'Structured research workflow', concepts: ['search operators', 'scope', 'reproducibility', 'research log'], practice: 'Create a search plan for a fictional public-interest question and record the date, query, source and relevance of each result.' },
    { title: 'Geospatial and Temporal Context', summary: 'Understand how location, time zones, timestamps, map scale and uncertainty affect interpretation of open information.', lesson: 'Geospatial and timeline context', concepts: ['geolocation uncertainty', 'time zone', 'metadata', 'corroboration'], practice: 'Build a fictional event timeline and annotate uncertain timestamps, source time zones and location precision.' },
    { title: 'Digital Footprints and Metadata Limitations', summary: 'Explain common metadata fields and why metadata may be missing, altered, misattributed or insufficient to identify a person.', lesson: 'Digital trace interpretation', concepts: ['metadata', 'attribution', 'integrity', 'limitations'], practice: 'Write a limitations note for a fictional image metadata record and list independent corroboration needed before attribution.' },
    { title: 'Threat Actor Taxonomy and Behavioural Claims', summary: 'Use cautious, evidence-led terminology for capabilities, objectives and observed behaviours without overclaiming identity or motive.', lesson: 'Threat classification and confidence', concepts: ['TTPs', 'attribution', 'confidence', 'alternative hypotheses'], practice: 'Classify a fictional set of observed events and distinguish behavioural similarity from proof of actor identity.' },
    { title: 'Intelligence Assessment and Communication', summary: 'Communicate key judgments, supporting evidence, assumptions, alternative explanations and confidence in a concise report.', lesson: 'Writing defensible intelligence products', concepts: ['key judgment', 'analytic confidence', 'assumption', 'alternative hypothesis'], practice: 'Produce a one-page fictional intelligence note that separates sourced facts from assessment and identifies collection gaps.' }
  ],
  'FOR-401': [
    { title: 'Digital Forensics Principles and Legal Readiness', summary: 'Explain authority, scope, proportionality, preservation, documentation and the distinction between an educational exercise and an actual examination.', lesson: 'Foundations of digital evidence handling', concepts: ['authority', 'scope', 'preservation', 'repeatability'], practice: 'Prepare a fictional examination plan that states authority, scope, device identifiers and required approvals before any access.' },
    { title: 'Evidence Acquisition and Write Protection', summary: 'Understand forensic acquisition concepts, write protection, bit-stream images, verification and the importance of preserving originals.', lesson: 'Forensic acquisition concepts', concepts: ['write blocker', 'forensic image', 'hash verification', 'original media'], practice: 'Explain how an examiner would document a simulated acquisition, including tool version, settings, timestamps and verification results.' },
    { title: 'Hashing, Integrity and Verification Records', summary: 'Use cryptographic hashes as integrity checks while recognizing that a matching hash alone does not prove origin, authorship or truth.', lesson: 'Integrity verification', concepts: ['SHA-256', 'hash manifest', 'verification', 'provenance'], practice: 'Create a fictional hash manifest and describe what a matching value supports and what it cannot establish.' },
    { title: 'File Systems, Artifacts and Metadata', summary: 'Introduce file-system structures, timestamps, metadata and the risk of interpreting artifacts without system context.', lesson: 'Interpreting digital artifacts', concepts: ['file system', 'timestamps', 'metadata', 'system context'], practice: 'Review a fictional artifact list and identify timezone, clock drift and application-context questions before interpretation.' },
    { title: 'Timeline Reconstruction and Correlation', summary: 'Correlate multiple event sources, normalize timestamps and preserve uncertainty when constructing a digital timeline.', lesson: 'Building a defensible timeline', concepts: ['time normalization', 'event correlation', 'clock drift', 'uncertainty'], practice: 'Build a timeline from fictional log entries and flag conflicts, missing periods and assumptions.' },
    { title: 'Mobile and Cloud Evidence Considerations', summary: 'Discuss consent and legal authority, provider records, device state, synchronization and the limits of partial cloud or mobile data.', lesson: 'Mobile and cloud evidence', concepts: ['consent', 'provider records', 'synchronization', 'data minimisation'], practice: 'Draft a scope checklist for a fictional mobile/cloud request that limits collection to authorized and relevant material.' },
    { title: 'Incident Response and Forensic Coordination', summary: 'Coordinate containment, business continuity, preservation and communication so response actions do not unnecessarily destroy evidence.', lesson: 'Forensics during incident response', concepts: ['containment', 'volatile data', 'business continuity', 'decision log'], practice: 'Prepare a decision record for a fictional incident showing the reason, authority and evidence impact of each response action.' },
    { title: 'Forensic Reporting, Reproducibility and Testimony', summary: 'Write transparent reports that identify methods, tools, findings, limitations and alternative explanations in language suitable for review.', lesson: 'Reporting and expert communication', concepts: ['methodology', 'reproducibility', 'limitations', 'peer review'], practice: 'Write a short fictional findings section with separate observations, interpretations, limitations and recommendations for further work.' }
  ],
  'CRIM-202': [
    { title: 'Victimology Foundations and Victim Rights', summary: 'Examine victimology as a field of study and compare legal, social and service-based approaches to victim rights and support.', lesson: 'Victimology and rights frameworks', concepts: ['victimology', 'rights', 'access to justice', 'support services'], practice: 'Map the support needs of a fictional victim while avoiding assumptions about credibility, behaviour or responsibility.' },
    { title: 'Trauma-Informed and Respectful Communication', summary: 'Apply safety, choice, trust, collaboration and empowerment when communicating with people affected by crime.', lesson: 'Trauma-informed practice', concepts: ['safety', 'choice', 'trust', 'empowerment'], practice: 'Rewrite a fictional interview opening to remove blame, explain choices and use clear, respectful language.' },
    { title: 'Victim Support Referral and Case Coordination', summary: 'Understand referral pathways, informed consent, confidentiality boundaries and coordination among support services.', lesson: 'Referral and service coordination', concepts: ['informed consent', 'referral', 'confidentiality', 'continuity of care'], practice: 'Prepare a fictional referral checklist that records consent, urgency, service options and follow-up responsibility.' },
    { title: 'Vulnerability, Inclusion and Safeguarding', summary: 'Recognize barriers that may affect access to services and apply safeguarding principles without stereotyping or excluding individuals.', lesson: 'Inclusive victim support', concepts: ['accessibility', 'safeguarding', 'reasonable accommodation', 'non-discrimination'], practice: 'Adapt a fictional support plan for language, disability, age or access needs based on the person’s stated preferences.' },
    { title: 'Restorative Justice and Victim Participation', summary: 'Explore restorative approaches, voluntary participation, informed choice, power imbalance and safeguards against coercion.', lesson: 'Restorative justice perspectives', concepts: ['voluntariness', 'accountability', 'reparation', 'safeguards'], practice: 'Assess whether a fictional restorative process has adequate consent, safety and independent support safeguards.' },
    { title: 'Victim Impact, Recovery and Programme Evaluation', summary: 'Understand short- and long-term impacts of victimization and evaluate services using respectful, privacy-aware outcome measures.', lesson: 'Recovery support and evaluation', concepts: ['impact assessment', 'recovery', 'service outcomes', 'privacy'], practice: 'Design a simple, voluntary feedback tool that measures service accessibility and usefulness without collecting unnecessary sensitive data.' }
  ]
};

function buildModules(courseId: string, units: Unit[]): Module[] {
  return units.map((unit, index) => {
    const moduleNumber = String(index + 1).padStart(2, '0');
    const moduleId = `${courseId.toLowerCase()}-mod-${moduleNumber}`;
    const lessonId = `${courseId.toLowerCase()}-lesson-${moduleNumber}`;
    return {
      id: moduleId,
      title: `Module ${index + 1}: ${unit.title}`,
      description: unit.summary,
      lessons: [{
        id: lessonId,
        title: unit.lesson,
        duration: '30 mins',
        type: 'lecture',
        description: unit.summary,
        keyConcepts: unit.concepts,
        contentMarkdown: `### ${unit.lesson}\n\n${unit.summary}\n\n#### Learning application\n${unit.practice}\n\n#### Evidence and ethics check\nRecord the source of each observation, distinguish fact from interpretation, preserve relevant context and state limitations. Use fictional classroom material only; this lesson does not authorize real-world examination or collection.\n\n#### Review\nExplain the core concept in your own words, identify one limitation and describe how you would document your reasoning.`,
        isCompleted: false,
        quiz: [{
          id: `${courseId.toLowerCase()}-quiz-${moduleNumber}`,
          question: `Which approach best supports the learning objective in “${unit.title}”?`,
          options: [
            unit.practice,
            'Rely on an assumption without recording its source.',
            'Alter the original record to make the conclusion easier.',
            'Treat an AI-generated statement as independently verified evidence.'
          ],
          correctAnswer: 0,
          explanation: unit.practice
        }]
      }]
    };
  });
}

export const ADDITIONAL_COURSE_CURRICULA: Record<string, Module[]> = {};
Object.entries(curricula).forEach(([courseId, units]) => {
  ADDITIONAL_COURSE_CURRICULA[courseId] = buildModules(courseId, units);
});
