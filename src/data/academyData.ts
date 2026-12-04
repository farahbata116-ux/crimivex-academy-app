import { Course, CaseFile, CadetProfile, LiveWorkshop, CadetBadge } from '../types';

export const FARAH_INSTRUCTOR = {
  name: 'Farah Abdi Hassan',
  title: 'Founder & Curriculum Director, CRIMIVEX Academy',
  avatar: '',
  bio: 'Founder and Lead Academic Instructor at CRIMIVEX Academy. Develops independent educational materials in criminology, criminal justice, forensic science and cybersecurity, with emphasis on ethical learning and evidence limitations.'
};

export const INITIAL_CADET_PROFILE: CadetProfile = {
  // Neutral preview profile only. Real learner details are entered during registration.
  name: 'Guest Learner',
  badgeNumber: 'PREVIEW',
  email: '',
  nationalId: '',
  rank: 'Preview Profile',
  level: 1,
  xp: 0,
  nextRankXp: 1000,
  streakDays: 0,
  solvedCasesCount: 0,
  completedLessonsCount: 0,
  accuracyRate: 0,
  certificatesCount: 0,
  isRegistered: false,
  financialStatus: 'Standard Cadet',
  uploadedVerificationDocs: [],
  radarStats: {
    forensicScience: 0,
    cyberOsint: 0,
    legalKnowledge: 0,
    profiling: 0,
    evidenceHandling: 0,
  },
  recentActivity: [],
};

export const ACADEMY_COURSES: Course[] = [
  {
    id: 'CRIM-101',
    title: 'CRIM101: Introduction to Criminology and Criminal Justice',
    subtitle: 'Foundational study of crime causation, criminal behavior, policing, legal procedure, and restorative justice.',
    category: 'Criminology & Criminal Justice',
    level: 'Cadet Fundamentals',
    instructor: FARAH_INSTRUCTOR,
    duration: 'Self-paced (approximately 6 hours)',
    durationHours: 6,
    prerequisites: ['None – Open to all cadets, students & law enthusiasts'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 10,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Criminology Foundations Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    description: 'An introductory learning course on criminology and criminal justice systems. Explore Classical and Positivist criminological theories, elements of crime, due process, physical evidence standards, text-based reading materials, assignments, and ethical law enforcement practices.',
    progressPercent: 0,
    isEnrolled: false,
    enrollmentType: 'paid',
    modules: [
      {
        id: 'mod-101-1',
        title: 'Module 1: Foundations of Criminology & Legal Frameworks',
        description: 'Define crime, deviance, and the structural pillars of modern criminal justice systems.',
        lessons: [
          {
            id: 'les-101-1',
            title: '1.1 What is Criminology & The Criminal Justice System',
            duration: '25 mins read',
            type: 'lecture',
            description: 'Understanding crime as a social and legal phenomenon, criminal law elements, and state prosecution.',
            keyConcepts: ['Actus Reus', 'Mens Rea', 'Deviance vs. Crime', 'Due Process'],
            contentMarkdown: `### 1. Defining Criminology & Lawful Systems
Criminology is the scientific study of the nature, extent, management, causes, control, consequences, and prevention of criminal behavior, both on the individual and social levels.

#### Core Elements of Crime in Criminal Law:
1. **Actus Reus**: The physical wrongful act or unlawful omission.
2. **Mens Rea**: The culpable mental state (intent, knowledge, recklessness, or criminal negligence).
3. **Concurrence**: The act and the intent must occur together.
4. **Harm & Causation**: The conduct must cause demonstrable harm prohibited by law.

> *Legal Notice: CRIMIVEX Academy provides strictly lawful educational training to assist academic understanding and ethical public service.*`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-1',
                question: 'Which legal term defines the physical wrongful act required to establish criminal liability?',
                options: [
                  'Mens Rea',
                  'Actus Reus',
                  'Habeas Corpus',
                  'Stare Decisis'
                ],
                correctAnswer: 1,
                explanation: 'Actus Reus is the physical unlawful act or omission required by law for a crime.'
              }
            ]
          },
          {
            id: 'les-101-2',
            title: '1.2 Classical vs. Positivist Theories of Crime Causation',
            duration: '30 mins read',
            type: 'lecture',
            description: 'Compare Cesare Beccaria\'s rational choice model with Cesare Lombroso\'s biological determinism.',
            keyConcepts: ['Rational Choice Theory', 'Deterrence', 'Biological Positivism', 'Hedonistic Calculus'],
            contentMarkdown: `### Classical Criminology & Rational Choice
Classical criminology, pioneered by Cesare Beccaria and Jeremy Bentham, asserts that human beings possess free will and make rational decisions based on hedonistic calculus (weighing pleasure vs. pain).

#### Pillars of Effective Deterrence:
- **Certainty**: The likelihood of being apprehended.
- **Swiftness (Celerity)**: The speed with which punishment follows the act.
- **Severity**: The proportionality of the penalty to fit the crime.`,
            isCompleted: false,
          }
        ]
      },
      {
        id: 'mod-101-2',
        title: 'Module 2: Police Operations, Evidence & Constitutional Protections',
        description: 'Lawful search protocols, chain of custody, and suspect rights during police interrogation.',
        lessons: [
          {
            id: 'les-101-3',
            title: '2.1 Lawful Search, Seizure & Chain of Custody',
            duration: '35 mins read',
            type: 'case_analysis',
            description: 'Preserving physical and digital evidence integrity for court admissibility.',
            keyConcepts: ['Chain of Custody', 'Plain View Doctrine', 'Exclusionary Rule'],
            contentMarkdown: `### Evidence Chain of Custody Protocol
Every transfer of physical evidence must be meticulously documented from the moment of collection at the crime scene until final judicial presentation.

#### Required Log Details:
1. Item Description & Unique Identification Tag
2. Time, Date, and Precise Location of Collection
3. Full Name and Rank of Evidence Specialist
4. Purpose of Transfer & Destination Laboratory`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-2',
                question: 'What is the primary consequence if an unbroken chain of custody cannot be proven in court?',
                options: [
                  'The judge doubles the fine',
                  'The evidence may be ruled inadmissible due to potential tampering or contamination',
                  'The suspect is automatically acquitted of all charges',
                  'The evidence is transferred to federal jurisdiction'
                ],
                correctAnswer: 1,
                explanation: 'A broken chain of custody creates reasonable doubt regarding tampering, rendering evidence inadmissible.'
              }
            ]
          }
        ]
      },
      {
        id: 'mod-101-3',
        title: 'Module 3: Criminological Theories of Crime Causation',
        description: 'Analyze Strain Theory, Social Learning Theory, and Social Control Theory.',
        lessons: [
          {
            id: 'les-101-4',
            title: '3.1 Strain Theory & Anomie (Robert Agnew)',
            duration: '30 mins read',
            type: 'lecture',
            description: 'Understanding how structural societal pressure and personal strain produce criminal adaptations.',
            keyConcepts: ['General Strain Theory', 'Anomie', 'Conformity vs. Innovation', 'Social Pressure'],
            contentMarkdown: `### General Strain Theory
Robert Agnew expanded Merton's classic Anomie theory to explain how individual emotional strains lead to crime.

#### Primary Types of Strain:
1. Failure to achieve positively valued goals.
2. Removal of positively valued stimuli (e.g., loss of job or relative).
3. Presentation of noxious or negative stimuli (e.g., abuse or discrimination).`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-3',
                question: 'According to Robert Agnew’s Strain Theory, which adaptation involves accepting cultural goals while using illegal means to achieve them?',
                options: ['Conformity', 'Innovation', 'Ritualism', 'Retreatism'],
                correctAnswer: 1,
                explanation: 'Innovators accept societal goals (e.g. wealth) but adopt illegal means when legitimate avenues are blocked.'
              }
            ]
          }
        ]
      },
      {
        id: 'mod-101-4',
        title: 'Module 4: Crime Measurement, Victimology & Violent Crime Analysis',
        description: 'Explore national crime reporting standards, UCR/NIBRS data, and victim assistance systems.',
        lessons: [
          {
            id: 'les-101-5',
            title: '4.1 Crime Data Measurement & Victim Dynamics',
            duration: '25 mins read',
            type: 'lecture',
            description: 'Statistical measurement of crime rates, dark figure of crime, and victim advocacy.',
            keyConcepts: ['Dark Figure of Crime', 'UCR', 'NIBRS', 'Victimology'],
            contentMarkdown: `### The Dark Figure of Crime & Measurement
The "Dark Figure of Crime" refers to unreported or undiscovered crimes that never appear in official police statistics.

#### Key Data Collection Tools:
- **Uniform Crime Reporting (UCR)**: Standardized police report data.
- **National Incident-Based Reporting System (NIBRS)**: Granular incident-level detail.
- **National Crime Victimization Survey (NCVS)**: Self-reported survey data from households.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-5',
        title: 'Module 5: White-Collar, Cyber & Financial Crime Investigation',
        description: 'Examine corporate fraud, money laundering, ransomware vectors, and insider threats.',
        lessons: [
          {
            id: 'les-101-6',
            title: '5.1 Corporate Fraud & Money Laundering Principles',
            duration: '35 mins read',
            type: 'case_analysis',
            description: 'Understanding the fraud triangle, shell companies, and illicit financial tracking.',
            keyConcepts: ['Fraud Triangle', 'Placement, Layering, Integration', 'Embezzlement'],
            contentMarkdown: `### The Fraud Triangle & Financial Forensics
Sutherland coined "White-Collar Crime" to describe non-violent crimes committed by business professionals for financial gain.

#### The 3 Elements of the Fraud Triangle:
1. **Pressure / Incentive**: Financial hardship or greed.
2. **Opportunity**: Weak internal auditing controls.
3. **Rationalization**: Justifying the theft internally.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-6',
        title: 'Module 6: Criminal Law, Evidence Rules & Judicial Proceedings',
        description: 'Courtroom proceedings, burden of proof beyond reasonable doubt, and trial procedure.',
        lessons: [
          {
            id: 'les-101-7',
            title: '6.1 Substantive Law & Trial Standards',
            duration: '30 mins read',
            type: 'lecture',
            description: 'Distinguishing criminal court standards from civil preponderance of evidence.',
            keyConcepts: ['Beyond Reasonable Doubt', 'Hearsay Exceptions', 'Expert Witness'],
            contentMarkdown: `### Burden of Proof: Beyond Reasonable Doubt
In criminal law, the prosecution bears the high burden of proving guilt *beyond a reasonable doubt*.

#### Evidentiary Rules:
- **Direct Evidence**: Proves a fact directly without inference (e.g., eyewitness testimony or video footage).
- **Circumstantial Evidence**: Requires logical inferences to connect evidence to a conclusion.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-7',
        title: 'Module 7: Forensic Science Fundamentals & Physical Trace Analysis',
        description: 'Physical evidence recovery, fingerprint patterns, DNA electrophoresis, and Locard\'s principle.',
        lessons: [
          {
            id: 'les-101-8',
            title: '7.1 Physical Trace Evidence & Fingerprint Classifications',
            duration: '40 mins read',
            type: 'lab_sim',
            description: 'Analyzing loops, whorls, arches, latent powder development, and DNA STR profiles.',
            keyConcepts: ['Locard\'s Exchange Principle', 'Latent Prints', 'DNA STR Profiling'],
            contentMarkdown: `### Locard's Exchange Principle
"Every contact leaves a trace." Whenever two objects come into contact, there is an exchange of physical materials.

#### Primary Fingerprint Pattern Types:
1. **Loops** (60–65% of population): Ulnar and Radial.
2. **Whorls** (30–35% of population): Plain, Accidental, Central Pocket.
3. **Arches** (5% of population): Plain and Tented.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-8',
        title: 'Module 8: Correctional Systems, Rehabilitation & Penology',
        description: 'Incarceration models, deterrence, probation, parole, and community restorative justice.',
        lessons: [
          {
            id: 'les-101-9',
            title: '8.1 Theories of Punishment & Community Supervision',
            duration: '25 mins read',
            type: 'lecture',
            description: 'Comparing retributive justice, deterrence, rehabilitation, and restorative justice models.',
            keyConcepts: ['Retribution', 'Rehabilitation', 'Restorative Justice', 'Recidivism Reduction'],
            contentMarkdown: `### Penology & Restorative Justice
Modern penology seeks to balance societal safety, punishment, and offender rehabilitation.

#### Pillars of Restorative Justice:
- Repairing harm done to victims and community.
- Offender accountability and community reintegration.
- Reducing long-term recidivism through vocational and psychological support.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-9',
        title: 'Module 9: Juvenile Justice & Delinquency Prevention',
        description: 'Juvenile court jurisdiction, status offenses, and early childhood intervention programs.',
        lessons: [
          {
            id: 'les-101-10',
            title: '9.1 Juvenile Delinquency & Status Offenses',
            duration: '25 mins read',
            type: 'lecture',
            description: 'Understanding *parens patriae*, juvenile diversion programs, and rehabilitation emphasis.',
            keyConcepts: ['Parens Patriae', 'Status Offense', 'Juvenile Diversion'],
            contentMarkdown: `### The Doctrine of Parens Patriae
The state acts as a guardian or parent for juveniles who are neglected or delinquent, prioritizing guidance and rehabilitation over retributive punishment.

#### Key Concepts:
- **Status Offenses**: Actions prohibited only due to minor age status (e.g., truancy, curfew violation).
- **Diversion Programs**: Community service and counseling in lieu of formal juvenile detention.`,
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-101-10',
        title: 'Module 10: Comprehensive Capstone & Final Academy Evaluation',
        description: 'Master comprehensive examination and practical case synthesis for CRIM101 graduation.',
        lessons: [
          {
            id: 'les-101-11',
            title: '10.1 CRIM101 Final Capstone Assessment Exam',
            duration: '45 mins evaluation',
            type: 'quiz',
            description: 'Final academic evaluation covering all 10 modules. Required score of 70%+ for official CRIMIVEX Academy Certificate eligibility.',
            keyConcepts: ['Master Synthesis', 'Legal Principles', 'Forensic Analysis', 'Certificate Milestone'],
            contentMarkdown: `### CRIM101 Master Capstone Exam
Congratulations on reaching the final module of CRIM101 – Introduction to Criminology and Criminal Justice!

Any completion record or certificate feature remains subject to future implementation and registry controls. This prototype does not issue or verify accredited qualifications.

> *Signed: Farah Abdi Hassan, Founder & Curriculum Director, CRIMIVEX Academy*`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-final',
                question: 'Which principle states that every physical contact at a crime scene leaves a trace exchange?',
                options: [
                  'Locard\'s Exchange Principle',
                  'Beccaria\'s Hedonistic Calculus',
                  'Agnew\'s Strain Principle',
                  'Merton\'s Anomie Rule'
                ],
                correctAnswer: 0,
                explanation: 'Locard\'s Exchange Principle forms the fundamental basis of physical trace forensic science.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'CSI-101',
    title: 'Crime Scene Investigation Fundamentals',
    subtitle: 'Master Locard\'s Exchange Principle, physical trace recovery, latent fingerprints, and evidence documentation.',
    category: 'Crime Scene Investigation (CSI)',
    level: 'Cadet Fundamentals',
    instructor: FARAH_INSTRUCTOR,
    duration: 'Self-paced (approximately 4 hours)',
    durationHours: 4,
    prerequisites: ['CRIM101 or basic interest in forensic science'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 8,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Crime Scene Documentation Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    description: 'Study lawful scene management, safety, documentation, search planning, evidence handling, chain of custody and impartial reporting. This course is educational and does not qualify learners to conduct operational scene examinations.',
    progressPercent: 0,
    isEnrolled: false,
    modules: [
  {
    "id": "csi-mod-1",
    "title": "Module 1: Foundations, Ethics and Legal Authority",
    "description": "Understand the purpose, limits and lawful foundations of a crime scene investigation.",
    "lessons": [
      {
        "id": "csi-les-1",
        "title": "1.1 The Role and Responsibilities of a Crime Scene Investigator",
        "duration": "25 mins read",
        "type": "lecture",
        "description": "Distinguish scene examination from deciding guilt, and identify ethical and legal responsibilities.",
        "keyConcepts": [
          "Objectivity",
          "Legal authority",
          "Impartiality",
          "Scope of examination",
          "Competence"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain the purpose of a crime scene examination.\n- Distinguish factual observations from interpretations and opinions.\n- Explain why investigators must work within lawful authority, training and assigned roles.\n\n## Core lesson\nA crime scene investigator documents, identifies, collects and preserves potentially relevant material in accordance with applicable law, policy and validated procedures. The investigator does not decide guilt. Findings must be impartial, reproducible where possible, and reported with their limitations.\n\nThe scope of an examination must be authorised. Investigators should not exceed the authority granted by law, warrant, consent or applicable procedure. Where authority or safety is unclear, pause and seek direction from the responsible supervisor.\n\n## Ethical practice\n- Maintain objectivity and record observations accurately.\n- Do not alter, exaggerate, conceal or selectively report findings.\n- Separate direct observations, measurements, inferences and limitations.\n- Protect confidential information and respect affected persons.\n- Refer work outside your competence to qualified personnel.\n\n## Training scenario\nA trainee notices an item that appears relevant but lies outside the authorised examination area. The correct response is to document the issue and notify the responsible officer, not independently expand the search.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-1",
            "question": "What is the primary responsibility of a crime scene investigator?",
            "options": [
              "Determine the suspect's guilt",
              "Document and preserve potentially relevant material impartially within lawful authority",
              "Guarantee that every item will be admitted in court",
              "Conduct searches beyond the authorised area"
            ],
            "correctAnswer": 1,
            "explanation": "The investigator documents and preserves material impartially and within the authority and procedures that apply."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-2",
    "title": "Module 2: Scene Safety and Initial Assessment",
    "description": "Recognise hazards, establish priorities and coordinate a safe initial response.",
    "lessons": [
      {
        "id": "csi-les-2",
        "title": "2.1 Safety, Scene Assessment and First Response",
        "duration": "25 mins read",
        "type": "lecture",
        "description": "Apply a safety-first approach before scene documentation or evidence activity.",
        "keyConcepts": [
          "Dynamic risk assessment",
          "Emergency response",
          "Scene boundaries",
          "PPE",
          "Incident briefing"
        ],
        "contentMarkdown": "## Learning objectives\n- Identify why life safety takes priority over evidence recovery.\n- Describe a basic hazard assessment.\n- Explain the purpose of controlled scene boundaries and briefings.\n\n## Core lesson\nThe first priority at any incident is the safety and preservation of life. Emergency medical care, fire response and control of immediate hazards take precedence over evidence collection. Investigators should not enter an unsafe environment merely to preserve evidence.\n\nA scene assessment considers visible hazards, environmental conditions, biological or chemical risks, structural instability, traffic, electricity and other site-specific dangers. Follow agency safety procedures and use appropriate protective equipment. If a hazard is unknown or beyond training, withdraw and request specialist assistance.\n\nScene boundaries should be practical, documented and controlled by the responsible authority. Access should be limited to authorised personnel and recorded according to local procedure.\n\n## Training scenario\nA scene contains an injured person and an uncertain chemical odour. The appropriate priority is emergency response and specialist hazard assessment, not immediate evidence collection.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-2",
            "question": "What takes priority when an investigator arrives at a scene where a person may be injured?",
            "options": [
              "Photographing every item",
              "Collecting trace evidence",
              "Preserving life and arranging appropriate emergency response",
              "Interviewing all witnesses"
            ],
            "correctAnswer": 2,
            "explanation": "Life safety and emergency care take priority over evidence activity."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-3",
    "title": "Module 3: Scene Security and Contamination Prevention",
    "description": "Understand access control, contamination risks and protective measures.",
    "lessons": [
      {
        "id": "csi-les-3",
        "title": "3.1 Scene Preservation and Contamination Control",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Explain how avoidable movement and contact can compromise material and context.",
        "keyConcepts": [
          "Scene log",
          "Contamination",
          "Cross-transfer",
          "Protective equipment",
          "Controlled access"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain how contamination and unnecessary movement can affect evidence.\n- Describe the purpose of an access log.\n- Identify basic contamination-control principles.\n\n## Core lesson\nA scene can be changed by weather, people, emergency activity and investigator movement. Record relevant changes and actions. Limit access to authorised personnel, maintain an entry and exit record where required, and establish clear movement routes in accordance with scene-specific procedures.\n\nUse suitable protective equipment and change gloves between items or tasks when required by validated protocols. Avoid placing equipment on potential evidence surfaces. Separate items to prevent cross-transfer, and use clean tools or validated decontamination procedures as appropriate.\n\nContamination prevention is not a guarantee that contamination cannot occur. Potential contamination events must be documented honestly and assessed by qualified personnel.\n\n## Training scenario\nA responder crosses a marked area before the scene log is started. Record the known movement, identify the person if possible, and notify the scene lead. Do not erase or conceal the event.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-3",
            "question": "Why should scene access be controlled and documented?",
            "options": [
              "To prevent all future challenges to evidence",
              "To record who entered and help assess possible disturbance or contamination",
              "To allow investigators to exclude inconvenient observations",
              "To replace the chain-of-custody record"
            ],
            "correctAnswer": 1,
            "explanation": "Access records help reconstruct scene activity and assess possible disturbance or contamination; they do not guarantee integrity."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-4",
    "title": "Module 4: Scene Documentation and Photography",
    "description": "Create accurate contemporaneous records of the scene and its condition.",
    "lessons": [
      {
        "id": "csi-les-4",
        "title": "4.1 Notes, Photography, Sketches and Measurements",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Understand complementary forms of scene documentation and their limitations.",
        "keyConcepts": [
          "Contemporaneous notes",
          "Overall photographs",
          "Mid-range photographs",
          "Close-up photographs",
          "Scale",
          "Sketch legend"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain why documentation should begin as early as practicable.\n- Distinguish overall, mid-range and close-up photographs.\n- Identify essential elements of a scene sketch and field notes.\n\n## Core lesson\nDocumentation should preserve the scene as observed, including relevant conditions, dates, times, personnel, actions and changes. Notes should be factual, legible, contemporaneous where practicable, and corrected transparently under applicable policy.\n\nPhotographs commonly include overall views to show context, mid-range views to show relationships, and close-up views to show detail. Where appropriate, capture close-up images with and without a scale, keeping the scale in the same plane as the feature being recorded. Follow local photography protocols and preserve original image files and metadata.\n\nA sketch supplements photographs. It should identify the location, orientation, relevant measurements, symbols, legend, author and date. A sketch is not a substitute for accurate measurements or photographs.\n\n## Training scenario\nA close-up photograph shows an object but not its location. Add contextual views and a measured sketch rather than relying on the close-up alone.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-4",
            "question": "What is the purpose of an overall scene photograph?",
            "options": [
              "Show the broad context and spatial layout",
              "Replace all measurements",
              "Prove who committed the offence",
              "Show microscopic detail"
            ],
            "correctAnswer": 0,
            "explanation": "Overall photographs document broad scene context and layout; mid-range and close-up views provide additional detail."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-5",
    "title": "Module 5: Search Planning and Evidence Recognition",
    "description": "Plan systematic searches and recognise potential evidence without over-interpreting it.",
    "lessons": [
      {
        "id": "csi-les-5",
        "title": "5.1 Search Strategies and Evidence Recognition",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Compare common search patterns and explain why search choice depends on scene conditions.",
        "keyConcepts": [
          "Search plan",
          "Grid search",
          "Line search",
          "Spiral search",
          "Zone search",
          "Context"
        ],
        "contentMarkdown": "## Learning objectives\n- Describe common systematic search patterns.\n- Explain how scene size, terrain, staffing and purpose influence search planning.\n- Distinguish a potential evidential item from a confirmed forensic finding.\n\n## Core lesson\nSearch strategies may include line or strip, grid, zone or quadrant, and spiral patterns. No single pattern is suitable for every scene. The scene lead selects and documents a method appropriate to the environment, available personnel, safety and search objective.\n\nSearchers should communicate coverage, avoid unnecessary movement, and record areas that could not be examined. An object is only a potential item of interest until its relevance and characteristics are assessed. Avoid assumptions based solely on appearance or location.\n\n## Training scenario\nA large multi-room training scene has separate teams. A zone plan assigns each team a defined area and requires a handover of searched and unsearched locations.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-5",
            "question": "Which factor should guide selection of a scene search pattern?",
            "options": [
              "The pattern that looks most impressive",
              "Scene layout, terrain, safety, resources and search objective",
              "The assumption that evidence is evenly distributed",
              "The desire to finish without documentation"
            ],
            "correctAnswer": 1,
            "explanation": "Search planning should reflect the actual scene, safety, available resources and the purpose of the search."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-6",
    "title": "Module 6: Evidence Recognition, Collection and Packaging Principles",
    "description": "Understand documentation, separation and preservation principles for different evidence types.",
    "lessons": [
      {
        "id": "csi-les-6",
        "title": "6.1 Evidence Handling and Packaging Fundamentals",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Apply general evidence-handling principles and recognise when specialist procedures are required.",
        "keyConcepts": [
          "Unique item identifier",
          "Separate packaging",
          "Packaging integrity",
          "Biological evidence",
          "Trace evidence",
          "Digital evidence"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain why items are documented before collection where practicable.\n- Describe the need to package items separately when appropriate.\n- Recognise that packaging requirements depend on evidence type and validated procedures.\n\n## Core lesson\nBefore collection, record an item's location, condition and relationship to the scene. Assign a unique identifier and document the collector, date, time and method according to applicable policy. Use suitable tools and packaging selected for the evidence type and any laboratory requirements.\n\nItems should generally be packaged separately where cross-transfer is possible. Biological materials may require specific drying, temperature, moisture-control and packaging procedures determined by validated protocols and qualified personnel. Digital devices require specialist handling to preserve data and avoid unintended changes. Do not apply one generic packaging method to every evidence type.\n\nSeal and label packages using the approved process. Any opening, resealing, transfer or change in condition must be documented.\n\n## Training scenario\nTwo items with possible trace material are placed together in one container. Identify the cross-transfer risk and explain why separate packaging may be required under the applicable procedure.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-6",
            "question": "Why may two evidential items need separate packaging?",
            "options": [
              "To make the evidence bags look uniform",
              "To reduce the risk of cross-transfer and preserve item identity",
              "To avoid assigning item numbers",
              "To remove the need for sealing"
            ],
            "correctAnswer": 1,
            "explanation": "Separate packaging can reduce cross-transfer and helps preserve the identity and integrity of each item."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-7",
    "title": "Module 7: Chain of Custody and Evidence Continuity",
    "description": "Record possession, transfer, storage and access throughout the evidence lifecycle.",
    "lessons": [
      {
        "id": "csi-les-7",
        "title": "7.1 Chain-of-Custody Records and Continuity",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Identify the information required to account for evidence handling and transfers.",
        "keyConcepts": [
          "Item identity",
          "Custody transfer",
          "Date and time",
          "Purpose of transfer",
          "Secure storage",
          "Discrepancy reporting"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain the purpose of a chain-of-custody record.\n- Identify core information for each transfer.\n- Describe how to respond to a discrepancy without altering the record.\n\n## Core lesson\nA chain-of-custody record documents the identity and handling history of an item. Depending on local policy, it records the item identifier, description, person releasing it, person receiving it, date and time, purpose, location and relevant seal condition. Secure storage and access controls support continuity.\n\nA complete record does not by itself prove that an item was correctly collected or analysed. It allows reviewers to assess handling history alongside other documentation. Missing, inconsistent or mistaken entries must be reported and corrected transparently under policy; never backdate, fabricate or conceal a transfer.\n\n## Training scenario\nA transfer record is missing the receiving person's signature. Preserve the original record, report the omission, and follow the authorised correction procedure.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-7",
            "question": "What should an investigator do when a custody record contains an omission?",
            "options": [
              "Fill it in later as if it was completed at the time",
              "Destroy the record and create a clean one",
              "Report it and follow the authorised transparent correction process",
              "Ignore it if the item appears sealed"
            ],
            "correctAnswer": 2,
            "explanation": "Record discrepancies must be disclosed and corrected transparently under the applicable procedure."
          }
        ]
      }
    ]
  },
  {
    "id": "csi-mod-8",
    "title": "Module 8: Reporting, Review and Courtroom Readiness",
    "description": "Prepare clear, balanced reports and understand the limits of forensic conclusions.",
    "lessons": [
      {
        "id": "csi-les-8",
        "title": "8.1 Forensic Reporting, Limitations and Professional Testimony",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Communicate methods, observations, results, limitations and uncertainty accurately.",
        "keyConcepts": [
          "Objective reporting",
          "Method description",
          "Limitations",
          "Uncertainty",
          "Disclosure",
          "Expert competence"
        ],
        "contentMarkdown": "## Learning objectives\n- Structure a clear and impartial scene report.\n- Distinguish observations, results, interpretations and conclusions.\n- Explain why limitations and uncertainty must be disclosed.\n\n## Core lesson\nA report should identify the assignment and authority, personnel, scene conditions, methods used, items documented or collected, relevant observations, transfers, deviations and limitations. It should be clear enough for another qualified person to understand what was done and what was not done.\n\nDo not claim that a method proves more than its scientific basis supports. Distinguish an observation from an inference and identify alternative explanations where relevant. Disclose limitations, inconclusive findings, contamination concerns and procedural deviations. Testimony must remain within the witness's actual training, experience and assigned role.\n\n## Training scenario\nA trainee is asked whether a scene photograph proves who handled an object. The appropriate response is that the photograph documents appearance and location at a point in time; it does not independently identify the person who handled the object.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "csi-q-8",
            "question": "What should a responsible forensic report do when a result is limited or inconclusive?",
            "options": [
              "Omit the result",
              "Convert the result into a definitive conclusion",
              "Disclose the limitation and explain what can and cannot be concluded",
              "Use stronger language to avoid uncertainty"
            ],
            "correctAnswer": 2,
            "explanation": "Transparent reporting includes limitations and avoids conclusions that exceed the available scientific support."
          }
        ]
      }
    ]
  }
]
  },
  {
    id: 'CYBER-301',
    title: 'Cybersecurity Bootcamp',
    subtitle: 'Structured defensive learning covering network security, risk, identity, system hardening, monitoring and incident response through synthetic scenarios.',
    category: 'Cybersecurity Education',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '10 Weeks (10 Modules)',
    durationHours: 40,
    prerequisites: ['Basic IT literacy & CRIM101'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 10,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Cybersecurity Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    description: 'Comprehensive cybersecurity bootcamp focusing on defensive posture, vulnerability management, threat landscapes, and incident response fundamentals.',
    progressPercent: 0,
    isEnrolled: false,
    modules: [
  {
    "id": "cyber-301-mod-1",
    "title": "Module 1: Cybersecurity Foundations, Ethics and Scope",
    "description": "Establish defensive security principles, lawful authority and professional boundaries.",
    "lessons": [
      {
        "id": "cyber301-les-1",
        "title": "1.1 Cybersecurity Foundations and Professional Responsibility",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Define cybersecurity and the responsibilities of defensive practitioners.",
        "keyConcepts": [
          "confidentiality",
          "integrity",
          "availability",
          "lawful scope",
          "professional ethics"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain confidentiality.\n- Explain integrity.\n- Explain availability.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nCybersecurity protects information, systems and services against accidental and deliberate compromise. The confidentiality, integrity and availability model helps organise security objectives: restrict information to authorised parties, preserve accuracy and completeness, and maintain dependable access. Security work must be authorised, proportionate, documented and limited to the agreed scope. A learner must not probe a live network, test an account, collect personal data or alter a system merely because a tool makes it possible.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA trainee notices a public-facing organisation website and proposes testing its login page. The correct first step is to obtain written authorisation, confirm ownership and scope, and use an approved lab if permission is absent.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-1",
            "question": "What is the essential prerequisite for testing a real system?",
            "options": [
              "A powerful tool",
              "Written authorisation and a defined scope",
              "A public IP address",
              "A personal curiosity"
            ],
            "correctAnswer": 1,
            "explanation": "Security testing requires explicit authority, a defined scope and agreed safeguards."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-2",
    "title": "Module 2: Assets, Threats, Vulnerabilities and Risk",
    "description": "Build a defensible risk picture before selecting controls.",
    "lessons": [
      {
        "id": "cyber301-les-2",
        "title": "2.1 Asset and Risk Assessment",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Identify assets, threats, vulnerabilities, impacts and risk treatment options.",
        "keyConcepts": [
          "asset inventory",
          "threat",
          "vulnerability",
          "likelihood",
          "impact"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain asset inventory.\n- Explain threat.\n- Explain vulnerability.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nAn asset is something of value that requires protection, including data, devices, applications, people and services. A threat is a potential cause of harm; a vulnerability is a weakness that could be exploited or triggered; risk combines likelihood and impact in a defined context. Risk ratings are decision aids, not precise predictions. Record assumptions, existing controls, owners and review dates. Prioritise treatment according to business impact, exposure, legal duties and available resources.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA small clinic lists its appointment system, staff laptops and patient records. The team maps business impact, existing safeguards and plausible threats before deciding which remediation deserves priority.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-2",
            "question": "Which statement correctly distinguishes a threat from a vulnerability?",
            "options": [
              "A threat is a weakness; a vulnerability is a potential cause of harm",
              "A threat is a potential cause of harm; a vulnerability is a weakness",
              "They are identical terms",
              "Neither affects risk"
            ],
            "correctAnswer": 1,
            "explanation": "Threats can cause harm; vulnerabilities are weaknesses that may make harm more likely."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-3",
    "title": "Module 3: Networking and Secure Communications",
    "description": "Understand network components and the purpose of secure protocols.",
    "lessons": [
      {
        "id": "cyber301-les-3",
        "title": "3.1 Network Security Fundamentals",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Explain common network components, segmentation and secure communication principles.",
        "keyConcepts": [
          "IP addressing",
          "DNS",
          "firewalls",
          "network segmentation",
          "TLS"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain ip addressing.\n- Explain dns.\n- Explain firewalls.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nNetworks move data between endpoints through wired and wireless links, switches, routers, name services and security controls. DNS resolves names to network destinations; firewalls enforce traffic policies; segmentation limits unnecessary communication between systems. Encryption in transit, commonly through correctly configured TLS, helps protect confidentiality and integrity between endpoints but does not prove that an endpoint is trustworthy. Document approved network diagrams and change controls. Use isolated classroom diagrams and simulations rather than scanning external networks.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA training organisation separates its public website, staff devices and sensitive records into distinct network zones. Learners explain which business flows are necessary and which should be restricted.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-3",
            "question": "What is a primary benefit of network segmentation?",
            "options": [
              "It guarantees no breach can occur",
              "It limits unnecessary communication and can contain impact",
              "It replaces identity controls",
              "It removes the need for backups"
            ],
            "correctAnswer": 1,
            "explanation": "Segmentation reduces unnecessary connectivity and may limit lateral spread, but is not a complete security solution."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-4",
    "title": "Module 4: Identity, Authentication and Access Control",
    "description": "Apply least privilege and strong identity governance.",
    "lessons": [
      {
        "id": "cyber301-les-4",
        "title": "4.1 Identity and Access Management",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Distinguish identification, authentication and authorisation.",
        "keyConcepts": [
          "identity",
          "authentication",
          "authorisation",
          "least privilege",
          "multifactor authentication"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain identity.\n- Explain authentication.\n- Explain authorisation.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nIdentification states who or what is requesting access; authentication verifies the claimed identity; authorisation determines permitted actions. Least privilege grants only the access needed for a role and task. Multifactor authentication combines distinct factor types and can reduce account-takeover risk. Access should be reviewed, promptly adjusted when roles change, and removed when no longer required. Shared accounts weaken accountability and should be avoided where practical. Recovery processes must be protected as carefully as normal sign-in.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nAn employee moves from finance to general administration. The access review identifies permissions that are no longer necessary and records approval for their removal.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-4",
            "question": "Which control best reflects least privilege?",
            "options": [
              "Give every employee administrator access",
              "Grant only the access needed for assigned duties",
              "Never review access",
              "Use one shared password"
            ],
            "correctAnswer": 1,
            "explanation": "Least privilege limits access to what a person needs for an authorised role."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-5",
    "title": "Module 5: Endpoint and Application Hardening",
    "description": "Reduce attack surface through controlled configuration and maintenance.",
    "lessons": [
      {
        "id": "cyber301-les-5",
        "title": "5.1 Secure Configuration and Patch Management",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Describe defensive endpoint, operating-system and application controls.",
        "keyConcepts": [
          "secure baseline",
          "patch management",
          "endpoint protection",
          "configuration management",
          "backup"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain secure baseline.\n- Explain patch management.\n- Explain endpoint protection.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nHardening reduces unnecessary services, default credentials, excess permissions and insecure configurations. A secure baseline should be documented, tested and maintained. Patch management includes asset visibility, prioritisation, compatibility checks, deployment, verification and exception handling. Endpoint protection, disk encryption, screen locking and reliable backups provide complementary safeguards. No single product guarantees safety. Changes should be tested and reversible, with owners and maintenance windows recorded.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA small business discovers several laptops are missing security updates. The team inventories devices, assesses urgency, tests updates on a representative device and records deployment evidence.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-5",
            "question": "What is a sound patch-management practice?",
            "options": [
              "Install every update without testing or records",
              "Prioritise, test, deploy and verify updates with documented exceptions",
              "Disable updates permanently",
              "Assume all devices are current"
            ],
            "correctAnswer": 1,
            "explanation": "A managed process balances urgency, compatibility, deployment evidence and verification."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-6",
    "title": "Module 6: Security Monitoring, Logging and Alert Triage",
    "description": "Use logs and alerts carefully to support defensive decisions.",
    "lessons": [
      {
        "id": "cyber301-les-6",
        "title": "6.1 Monitoring and Security Event Analysis",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Explain logging, alert triage and the difference between an event and an incident.",
        "keyConcepts": [
          "event logs",
          "time synchronisation",
          "alert triage",
          "false positives",
          "retention"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain event logs.\n- Explain time synchronisation.\n- Explain alert triage.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nLogs provide records of system and user activity, but their value depends on completeness, time accuracy, access controls, retention and review. An alert is a signal requiring assessment; it is not proof of malicious activity. Triage considers source reliability, context, asset criticality, corroborating evidence and potential impact. Preserve original records, document queries and time zones, and restrict access to sensitive log data. Avoid collecting more personal information than the legitimate security purpose requires.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA monitoring dashboard flags repeated failed logins. Learners check the synthetic timeline, identify missing context and propose proportionate next steps without labelling the account compromised prematurely.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-6",
            "question": "An alert should initially be treated as:",
            "options": [
              "Proof of a crime",
              "A signal that requires contextual assessment",
              "A reason to delete logs",
              "A confirmed attribution"
            ],
            "correctAnswer": 1,
            "explanation": "Alerts require corroboration and context before conclusions are drawn."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-7",
    "title": "Module 7: Incident Response and Evidence Preservation",
    "description": "Prepare an orderly, documented response to security incidents.",
    "lessons": [
      {
        "id": "cyber301-les-7",
        "title": "7.1 Incident Response Lifecycle",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Describe preparation, detection, analysis, containment, recovery and lessons learned.",
        "keyConcepts": [
          "incident plan",
          "containment",
          "eradication",
          "recovery",
          "evidence preservation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain incident plan.\n- Explain containment.\n- Explain eradication.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nIncident response is a coordinated process. Preparation establishes roles, contacts, backups and decision authority. Detection and analysis assess scope and impact. Containment limits further harm while considering service continuity and evidence preservation. Eradication addresses the cause; recovery restores services with validation and monitoring; post-incident review records lessons and corrective actions. Decisions must be documented, communications controlled and legal or regulatory reporting obligations assessed by authorised personnel.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA training organisation suspects a compromised staff mailbox. Learners outline who should lead, what information should be preserved, how to reduce risk and how to communicate without making unsupported attribution claims.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-7",
            "question": "Which response principle is most appropriate during containment?",
            "options": [
              "Delete all records immediately",
              "Balance harm reduction with preservation, authority and documented decisions",
              "Publicly identify an attacker based on one alert",
              "Allow everyone to investigate independently"
            ],
            "correctAnswer": 1,
            "explanation": "Containment should be controlled, proportionate, documented and mindful of evidence and service impact."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-8",
    "title": "Module 8: Vulnerability Management and Remediation",
    "description": "Manage weaknesses through prioritised, verified remediation.",
    "lessons": [
      {
        "id": "cyber301-les-8",
        "title": "8.1 Vulnerability Management Lifecycle",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Explain asset discovery, assessment, prioritisation, remediation and verification.",
        "keyConcepts": [
          "asset coverage",
          "severity",
          "exposure",
          "remediation",
          "verification"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain asset coverage.\n- Explain severity.\n- Explain exposure.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nVulnerability management begins with knowing what assets exist and who owns them. Findings should be validated to reduce false positives, prioritised using severity, exposure, exploitability information and business context, then assigned to an owner with a target date. Remediation may involve patching, configuration changes, compensating controls or retirement. Verification confirms whether the weakness is addressed; closure should include evidence and any accepted residual risk. Scanning must remain within explicit authorisation.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA synthetic assessment report lists a critical weakness on an internet-facing training server and a low-risk issue on an isolated lab workstation. Learners justify a remediation order and verification plan.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-8",
            "question": "What should happen before a vulnerability finding is closed?",
            "options": [
              "Assume the patch worked",
              "Verify remediation and record evidence or residual risk",
              "Delete the ticket",
              "Ignore asset ownership"
            ],
            "correctAnswer": 1,
            "explanation": "Closure requires evidence that the issue was addressed or a formally accepted residual risk was recorded."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-9",
    "title": "Module 9: Cloud, Mobile and Data Protection",
    "description": "Apply shared-responsibility thinking to modern environments.",
    "lessons": [
      {
        "id": "cyber301-les-9",
        "title": "9.1 Cloud and Mobile Security Fundamentals",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Identify common safeguards for cloud services, mobile devices and sensitive data.",
        "keyConcepts": [
          "shared responsibility",
          "data classification",
          "encryption",
          "mobile device management",
          "backup and recovery"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain shared responsibility.\n- Explain data classification.\n- Explain encryption.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nCloud security responsibilities are divided between the provider and customer according to the service model and contract. Customers remain responsible for choices such as identity settings, data access, configuration and appropriate governance. Data classification guides handling, retention and access. Mobile safeguards can include supported updates, device encryption, screen locks, approved applications and remote management under lawful policy. Backups should be protected and restoration tested. Review privacy, cross-border transfer and retention obligations relevant to the jurisdiction.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA team adopts a cloud document service. Learners map provider and customer responsibilities, restrict sharing, classify example records and define a tested recovery approach.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-9",
            "question": "Who is responsible for customer identity and access configuration in most cloud service models?",
            "options": [
              "Always only the provider",
              "The customer, within the shared-responsibility model",
              "No one",
              "The internet service provider"
            ],
            "correctAnswer": 1,
            "explanation": "Customers generally retain responsibility for their identities, access policies and data governance."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-301-mod-10",
    "title": "Module 10: Security Governance, Awareness and Capstone",
    "description": "Translate defensive principles into a practical improvement plan.",
    "lessons": [
      {
        "id": "cyber301-les-10",
        "title": "10.1 Defensive Security Capstone",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Synthesize risk, controls, monitoring, response and governance into a proportionate plan.",
        "keyConcepts": [
          "security policy",
          "risk ownership",
          "awareness",
          "continuous improvement",
          "capstone"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain security policy.\n- Explain risk ownership.\n- Explain awareness.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nEffective security is an ongoing organisational practice, not a one-time product purchase. Governance defines accountability, acceptable use, risk acceptance, incident escalation, supplier oversight and review cycles. Awareness should be practical, accessible and reinforced without blaming individuals. Metrics should measure meaningful outcomes, such as remediation time, backup restoration success and access-review completion, rather than vanity counts. A defensible plan identifies owners, costs, dependencies, limitations and a review date.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA fictional community organisation asks for a 90-day defensive improvement plan. Learners produce a prioritised roadmap covering identity, endpoints, backups, monitoring, incident response and staff awareness.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber301-q-10",
            "question": "What makes a security improvement plan actionable?",
            "options": [
              "A list of tools with no owners",
              "Priorities, accountable owners, timelines, evidence and review",
              "An unsupported promise of zero risk",
              "A plan that never changes"
            ],
            "correctAnswer": 1,
            "explanation": "Actionable plans define ownership, timing, evidence, realistic outcomes and review."
          }
        ]
      }
    ]
  }
]
  },
  {
    id: 'CYBER-302',
    title: 'Threat Intelligence & Cyber Reconnaissance',
    subtitle: 'Analyze adversary tactics, techniques, and procedures (TTPs), threat modeling, and open-source intelligence.',
    category: 'Cybersecurity Education',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules)',
    durationHours: 32,
    prerequisites: ['Cybersecurity Bootcamp or equivalent'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 8,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Threat Intelligence Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    description: 'Study threat intelligence requirements, responsible public-source research, indicator context, defensive behaviour mapping, analytic confidence and reporting.',
    progressPercent: 0,
    isEnrolled: false,
    modules: [
  {
    "id": "cyber-302-mod-1",
    "title": "Module 1: Threat Intelligence Foundations and Ethics",
    "description": "Define intelligence requirements and the limits of attribution.",
    "lessons": [
      {
        "id": "cyber302-les-1",
        "title": "1.1 Threat Intelligence Concepts",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Distinguish data, information, intelligence and analytic judgement.",
        "keyConcepts": [
          "intelligence requirements",
          "strategic intelligence",
          "operational intelligence",
          "tactical intelligence",
          "analytic confidence"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain intelligence requirements.\n- Explain strategic intelligence.\n- Explain operational intelligence.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nThreat intelligence is analysed information that helps a defined decision-maker understand threats and choose proportionate action. Raw indicators are not intelligence by themselves. Requirements should identify the decision, audience, scope, timeframe and permitted sources. Strategic analysis considers broad trends; operational analysis supports planning; tactical analysis describes observed behaviours and technical patterns. Confidence must be stated separately from impact, and attribution should be cautious, evidence-led and revisable.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA security manager asks whether a news report means the organisation is being targeted. Learners identify what is known, what is unknown and what collection would be proportionate.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-1",
            "question": "What turns raw threat data into useful intelligence?",
            "options": [
              "More volume alone",
              "Analysis tied to a defined decision requirement",
              "A confident-sounding attribution",
              "An unverified social post"
            ],
            "correctAnswer": 1,
            "explanation": "Intelligence requires analysis in context against a defined requirement."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-2",
    "title": "Module 2: Threat Modelling and Adversary Behaviour",
    "description": "Model risks without assuming every observed behaviour is malicious.",
    "lessons": [
      {
        "id": "cyber302-les-2",
        "title": "2.1 Threat Modelling and TTP Analysis",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Use assets, trust boundaries, attack surfaces and observed behaviours to structure analysis.",
        "keyConcepts": [
          "threat modelling",
          "trust boundary",
          "attack surface",
          "TTP",
          "defensive mapping"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain threat modelling.\n- Explain trust boundary.\n- Explain attack surface.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nThreat modelling identifies what must be protected, likely misuse or failure paths, trust boundaries and controls. Adversary tactics describe goals; techniques describe general ways goals may be achieved; procedures are observed implementations. Framework mappings are taxonomies, not proof that a specific actor conducted an event. Use them to organise defensive coverage, identify gaps and communicate consistently. Record the source and confidence for each mapping.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA tabletop exercise describes suspicious use of a legitimate remote administration tool. Learners map the behaviour to a broad technique category while noting that the tool itself is not proof of malicious intent.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-2",
            "question": "Does a technique mapping alone identify the responsible threat actor?",
            "options": [
              "Yes, conclusively",
              "No; it organises behaviour and requires independent evidence",
              "Only if the tool is popular",
              "It proves criminal intent"
            ],
            "correctAnswer": 1,
            "explanation": "A framework mapping is descriptive and does not independently establish attribution."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-3",
    "title": "Module 3: Open-Source Intelligence Collection and Verification",
    "description": "Conduct ethical, passive research using public information.",
    "lessons": [
      {
        "id": "cyber302-les-3",
        "title": "3.1 Responsible OSINT Methods",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Plan lawful public-source research and verify information before reporting.",
        "keyConcepts": [
          "collection plan",
          "source provenance",
          "corroboration",
          "recency",
          "privacy minimisation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain collection plan.\n- Explain source provenance.\n- Explain corroboration.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nOSINT uses information lawfully available from public sources. A responsible plan defines a legitimate purpose, scope, source types, collection period, privacy limits and retention. Preserve source provenance, access date and relevant context. Corroborate important claims with independent sources and distinguish primary records from commentary. Public availability does not remove privacy, safety, copyright or platform terms. Do not bypass access controls, impersonate people, target private individuals or collect sensitive data without a lawful basis.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA researcher reviews public advisories about a software vulnerability. Learners record original sources, publication dates, independent corroboration and unresolved uncertainty without investigating private accounts.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-3",
            "question": "What is a sound OSINT verification practice?",
            "options": [
              "Treat the first search result as fact",
              "Record provenance and corroborate material claims",
              "Bypass a login wall",
              "Publish personal details because they are public"
            ],
            "correctAnswer": 1,
            "explanation": "Source provenance and corroboration improve reliability and accountability."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-4",
    "title": "Module 4: Indicators of Compromise and Context",
    "description": "Interpret indicators without treating them as standalone proof.",
    "lessons": [
      {
        "id": "cyber302-les-4",
        "title": "4.1 IOC Handling and Enrichment",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Explain common indicators and their limitations.",
        "keyConcepts": [
          "IP address",
          "domain",
          "file hash",
          "URL",
          "context and false positives"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain ip address.\n- Explain domain.\n- Explain file hash.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nIndicators of compromise may include file hashes, domains, IP addresses, URLs, registry artefacts or behavioural patterns. Indicators have lifecycles and context: infrastructure can be shared, reassigned, compromised or benign. A match is a lead, not proof of infection or attribution. Record where an indicator came from, when it was observed, confidence, context, expiry or review date, and actions taken. Do not visit suspicious links or execute unknown files outside a controlled, authorised environment.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA training feed lists a domain previously associated with malicious activity. Learners assess date, source reliability, infrastructure changes and whether the indicator is relevant to their own environment.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-4",
            "question": "What does a match to a single IOC establish?",
            "options": [
              "Certain attribution",
              "A lead requiring context and corroboration",
              "That every device is infected",
              "That a person committed an offence"
            ],
            "correctAnswer": 1,
            "explanation": "An IOC match is a signal; context and corroboration are necessary."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-5",
    "title": "Module 5: Threat Feeds, Sharing and Intelligence Quality",
    "description": "Evaluate feeds and communicate intelligence responsibly.",
    "lessons": [
      {
        "id": "cyber302-les-5",
        "title": "5.1 Threat Feed Evaluation",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Assess relevance, timeliness, accuracy and handling restrictions.",
        "keyConcepts": [
          "feed provenance",
          "timeliness",
          "false positives",
          "sharing restrictions",
          "confidence rating"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain feed provenance.\n- Explain timeliness.\n- Explain false positives.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nThreat feeds vary in collection methods, coverage, update frequency, transparency and reliability. Evaluate whether a feed fits the organisation's technology and threat model. Track false positives, stale indicators and duplicate entries. Respect licensing, handling markings and sharing restrictions. Intelligence products should state key judgements, evidence, confidence, alternative explanations and recommended defensive actions. Avoid forwarding raw feeds without analysis or context.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA team receives three feeds with conflicting domain reputations. Learners compare provenance, age, corroboration and relevance before deciding whether to block, monitor or seek more information.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-5",
            "question": "Which quality factor is essential when assessing a threat feed?",
            "options": [
              "How dramatic its labels sound",
              "Provenance, timeliness, accuracy and relevance",
              "Number of emojis",
              "Whether it confirms an existing belief"
            ],
            "correctAnswer": 1,
            "explanation": "Feed quality depends on evidence, recency, accuracy and fit to the use case."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-6",
    "title": "Module 6: Analytic Techniques, Bias and Confidence",
    "description": "Produce balanced assessments that separate evidence from judgement.",
    "lessons": [
      {
        "id": "cyber302-les-6",
        "title": "6.1 Structured Threat Analysis",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Use competing hypotheses, confidence language and explicit assumptions.",
        "keyConcepts": [
          "competing hypotheses",
          "confirmation bias",
          "confidence",
          "alternative explanation",
          "analytic judgement"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain competing hypotheses.\n- Explain confirmation bias.\n- Explain confidence.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nAnalysis can be distorted by confirmation bias, availability bias, anchoring and groupthink. Structured methods help analysts test competing explanations, identify evidence gaps and state what would change their judgement. Confidence describes the strength of the analytic basis, not the severity of a threat. Use calibrated language and explain source reliability, corroboration and uncertainty. Acknowledge dissent and revise assessments when new evidence arrives.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nTwo explanations fit a synthetic login anomaly: user error or automated abuse. Learners identify evidence supporting and weakening each explanation before making a qualified assessment.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-6",
            "question": "Why should analysts consider alternative hypotheses?",
            "options": [
              "To delay every decision",
              "To test assumptions and reduce confirmation bias",
              "To guarantee certainty",
              "To make reports longer"
            ],
            "correctAnswer": 1,
            "explanation": "Alternative hypotheses expose assumptions and help prevent premature conclusions."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-7",
    "title": "Module 7: Defensive Intelligence Dissemination and Action",
    "description": "Turn analysis into proportionate decisions and measurable controls.",
    "lessons": [
      {
        "id": "cyber302-les-7",
        "title": "7.1 Intelligence Reporting and Operational Handover",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Prepare concise reports for technical and non-technical audiences.",
        "keyConcepts": [
          "executive summary",
          "technical detail",
          "confidence",
          "recommended action",
          "feedback loop"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain executive summary.\n- Explain technical detail.\n- Explain confidence.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nAn intelligence report should answer the decision-maker's question, summarise key judgements, describe supporting evidence, explain confidence and uncertainty, and recommend proportionate actions. Technical detail belongs in supporting material where needed. Dissemination must follow need-to-know and data-handling rules. Feedback from recipients helps refine future requirements. Track whether recommendations were adopted and whether they reduced risk, rather than assuming that publication itself creates security.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA short advisory must brief executives and system administrators about a newly reported weakness. Learners produce separate summaries with consistent evidence and appropriate detail.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-7",
            "question": "What should a useful intelligence report include?",
            "options": [
              "Only raw indicators",
              "Key judgements, evidence, confidence, limitations and recommended actions",
              "Unqualified actor attribution",
              "Sensitive personal data unrelated to the decision"
            ],
            "correctAnswer": 1,
            "explanation": "Reports should support decisions through evidence, confidence, limitations and practical actions."
          }
        ]
      }
    ]
  },
  {
    "id": "cyber-302-mod-8",
    "title": "Module 8: Threat Intelligence Capstone and Governance",
    "description": "Build a repeatable, privacy-conscious intelligence cycle.",
    "lessons": [
      {
        "id": "cyber302-les-8",
        "title": "8.1 Threat Intelligence Programme Capstone",
        "duration": "4 hours guided study and applied practice",
        "type": "lecture",
        "description": "Design requirements, collection, analysis, dissemination and review.",
        "keyConcepts": [
          "intelligence cycle",
          "governance",
          "privacy",
          "retention",
          "programme evaluation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain intelligence cycle.\n- Explain governance.\n- Explain privacy.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nA sustainable intelligence function links requirements, collection, processing, analysis, dissemination and feedback. Governance defines authorised sources, permitted collection, privacy safeguards, retention, access, quality review and escalation. Measure usefulness through decision impact, timeliness, accuracy and feedback. Avoid measuring success by volume of feeds or reports. The programme must remain proportionate to the organisation's resources and legal responsibilities.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA fictional public-interest organisation requests a quarterly intelligence plan. Learners define two decision requirements, approved public sources, quality checks, reporting format, retention and review metrics.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "cyber302-q-8",
            "question": "Which is the best measure of intelligence programme value?",
            "options": [
              "Number of feeds subscribed to",
              "Whether intelligence improves defined decisions and defensive outcomes",
              "Number of alerts forwarded",
              "How many actor names appear"
            ],
            "correctAnswer": 1,
            "explanation": "Programme value is measured by decision usefulness and defensible outcomes."
          }
        ]
      }
    ]
  }
]
  },
  {
    id: 'FOR-401',
    title: 'Digital Forensics & Incident Response',
    subtitle: 'Study digital evidence authority, preservation, acquisition planning, operating-system and mobile artefacts, network records, validation and reporting limitations.',
    category: 'Cyber Forensics & OSINT',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules)',
    durationHours: 30,
    prerequisites: ['Cybersecurity Bootcamp & CRIM101'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 8,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Digital Forensics Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    description: 'An educational introduction to digital-evidence preservation, file-system and metadata concepts, timeline interpretation, network and mobile artefacts, validation and transparent reporting. No real device examination or legal admissibility determination is performed.',
    progressPercent: 0,
    isEnrolled: false,
    modules: [
  {
    "id": "for-401-mod-1",
    "title": "Module 1: Digital Forensics Foundations, Authority and Ethics",
    "description": "Establish the forensic process and legal boundaries.",
    "lessons": [
      {
        "id": "for401-les-1",
        "title": "1.1 Digital Evidence and Forensic Principles",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Explain digital evidence, authority, integrity and impartiality.",
        "keyConcepts": [
          "digital evidence",
          "legal authority",
          "integrity",
          "repeatability",
          "limitations"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain digital evidence.\n- Explain legal authority.\n- Explain integrity.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nDigital forensics is the disciplined identification, preservation, acquisition, examination, analysis and reporting of digital material. Work must be authorised and proportionate, with a documented question and scope. Examiners preserve original material, use validated methods and maintain records sufficient for independent review. A forensic tool's output is not automatically correct. Examiners must disclose limitations, deviations and uncertainty and avoid conclusions outside their competence.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA training brief requests examination of a donated practice image. Learners define authority, scope, questions, evidence handling and reporting boundaries before analysis.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-1",
            "question": "What is required before examining a real device or account?",
            "options": [
              "Curiosity and a suitable tool",
              "Lawful authority, defined scope and appropriate safeguards",
              "A public internet connection",
              "A guess about its owner"
            ],
            "correctAnswer": 1,
            "explanation": "Digital examination requires lawful authority and a clearly defined scope."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-2",
    "title": "Module 2: Evidence Preservation and Acquisition Planning",
    "description": "Plan safe handling and defensible acquisition.",
    "lessons": [
      {
        "id": "for401-les-2",
        "title": "2.1 Preservation and Acquisition Strategy",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Describe preservation priorities and acquisition documentation.",
        "keyConcepts": [
          "volatile data",
          "write protection",
          "acquisition plan",
          "hash verification",
          "chain of custody"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain volatile data.\n- Explain write protection.\n- Explain acquisition plan.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nPreservation planning considers device state, volatility, encryption, remote access, business impact and legal authority. Acquisition methods depend on the device, operating system, storage and approved procedures. Where appropriate, use validated write-protection and acquisition tools. Record examiner, date, time, device identifiers, tool versions, settings, errors and deviations. Cryptographic hashes can help compare bitstreams or files, but a matching hash alone does not prove lawful collection, completeness or correct interpretation.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA simulated workstation image is supplied with acquisition notes and two hash values. Learners check whether the values agree and list what the hashes do and do not establish.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-2",
            "question": "What does a matching cryptographic hash support?",
            "options": [
              "Proof of who used the device",
              "Evidence that compared data are consistent with the same hash value",
              "Proof that collection was lawful",
              "Proof that every relevant artefact was found"
            ],
            "correctAnswer": 1,
            "explanation": "A matching hash supports data-integrity comparison, not identity, legality or completeness."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-3",
    "title": "Module 3: File Systems, Metadata and Timeline Concepts",
    "description": "Interpret file-system artefacts with appropriate caution.",
    "lessons": [
      {
        "id": "for401-les-3",
        "title": "3.1 File Systems and Metadata",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Explain common file-system structures, timestamps and metadata limitations.",
        "keyConcepts": [
          "file system",
          "metadata",
          "timestamps",
          "time zones",
          "timeline correlation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain file system.\n- Explain metadata.\n- Explain timestamps.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nFile systems organise files, directories, metadata and allocation information. Common timestamp fields can represent creation, modification, access or metadata changes, but semantics vary by platform and file system. Clock settings, time zones, daylight saving changes, copying, synchronisation and application behaviour can affect interpretation. A timeline combines artefacts but does not independently prove a person's actions or intent. Record source, timestamp field, normalisation method and uncertainty.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA practice image contains several timestamps in different time zones. Learners normalise them transparently and identify which events cannot be ordered with confidence.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-3",
            "question": "Why must timestamp interpretation be cautious?",
            "options": [
              "All systems use one universal clock",
              "Fields and clocks vary and may be altered by system or application behaviour",
              "Timestamps prove user identity",
              "Time zones never matter"
            ],
            "correctAnswer": 1,
            "explanation": "Timestamp fields have different meanings and can be affected by clock, zone and application behaviour."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-4",
    "title": "Module 4: Operating System and User Activity Artefacts",
    "description": "Assess common artefacts without overstating attribution.",
    "lessons": [
      {
        "id": "for401-les-4",
        "title": "4.1 Operating System Artefact Examination",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Identify categories of operating-system and application artefacts.",
        "keyConcepts": [
          "event logs",
          "user profiles",
          "recent activity",
          "application artefacts",
          "correlation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain event logs.\n- Explain user profiles.\n- Explain recent activity.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nOperating systems and applications may retain logs, configuration data, recent-file records, browser artefacts and account activity. Artefacts can be incomplete, rotated, synchronised, shared or generated automatically. Their presence does not always establish who was physically using a device. Correlate independent sources, account for system behaviour and preserve original context. Use supplied images and synthetic artefacts for training; do not access another person's data without authority.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA synthetic event log shows a successful sign-in while a shared workstation was in use. Learners identify what the log establishes and what additional evidence would be needed to attribute activity.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-4",
            "question": "Does a successful account logon by itself prove which person operated the device?",
            "options": [
              "Yes, always",
              "No; account use and human identity require additional context",
              "It proves criminal intent",
              "It proves the device was physically present"
            ],
            "correctAnswer": 1,
            "explanation": "Account events must be interpreted alongside access controls, context and independent evidence."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-5",
    "title": "Module 5: Mobile Device and Application Evidence",
    "description": "Understand mobile artefacts, privacy and acquisition constraints.",
    "lessons": [
      {
        "id": "for401-les-5",
        "title": "5.1 Mobile Forensics Fundamentals",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Describe mobile evidence sources and the limits of access and interpretation.",
        "keyConcepts": [
          "mobile operating systems",
          "application data",
          "cloud synchronisation",
          "device state",
          "privacy"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain mobile operating systems.\n- Explain application data.\n- Explain cloud synchronisation.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nMobile devices may contain call records, messages, application databases, media, location-related data and cloud-synchronised content. Availability depends on device state, encryption, operating-system version, application design, retention and lawful access. Notifications or cached items may be partial. Location artefacts require careful assessment of source, accuracy and context. Mobile examination can expose highly sensitive information; minimise collection to authorised questions and protect unrelated data.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA training scenario provides an anonymised mobile extraction report with conflicting timestamps. Learners document source limitations and avoid treating a location point as proof of a person's presence.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-5",
            "question": "Which principle is especially important in mobile forensics?",
            "options": [
              "Collect every available personal item",
              "Minimise examination to the lawful scope and protect unrelated private data",
              "Assume cloud data are always complete",
              "Treat a location point as exact proof"
            ],
            "correctAnswer": 1,
            "explanation": "Mobile evidence is sensitive and should be examined only within lawful scope with privacy safeguards."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-6",
    "title": "Module 6: Network Evidence and Incident Artefacts",
    "description": "Interpret network records with context and provenance.",
    "lessons": [
      {
        "id": "for401-les-6",
        "title": "6.1 Network Forensic Concepts",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Explain packet, flow, DNS and proxy evidence and their limitations.",
        "keyConcepts": [
          "packet capture",
          "network flow",
          "DNS records",
          "proxy logs",
          "time correlation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain packet capture.\n- Explain network flow.\n- Explain dns records.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nNetwork evidence may include packet captures, flow records, DNS logs, proxy records, firewall events and service telemetry. Each source has different coverage, retention and visibility. Encryption limits payload visibility; NAT, shared infrastructure and dynamic addressing complicate attribution. Preserve source metadata, collection method, clock context and filtering parameters. A network address or connection record does not by itself identify a human user or prove intent.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA synthetic incident timeline combines a DNS query, proxy record and endpoint alert. Learners correlate times and explain what remains uncertain.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-6",
            "question": "What can a network connection record alone reliably establish?",
            "options": [
              "The identity and intent of a human user",
              "That a recorded network event occurred as represented by that source, subject to its limitations",
              "That malware executed",
              "That a named person committed an offence"
            ],
            "correctAnswer": 1,
            "explanation": "Network records describe observed events, not definitive human identity or intent."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-7",
    "title": "Module 7: Forensic Analysis, Validation and Reporting",
    "description": "Make findings reproducible and appropriately qualified.",
    "lessons": [
      {
        "id": "for401-les-7",
        "title": "7.1 Analysis, Quality Assurance and Expert Reporting",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Describe validation, peer review and transparent forensic reporting.",
        "keyConcepts": [
          "validated methods",
          "tool testing",
          "peer review",
          "reproducibility",
          "limitations"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain validated methods.\n- Explain tool testing.\n- Explain peer review.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nExamination methods and tools should be fit for purpose and validated or verified under an appropriate quality framework. Record versions, settings, operator actions, error messages and deviations. Peer review can identify overlooked assumptions but does not guarantee correctness. Reports should state the question, authority, items, methods, results, interpretation, limitations and conclusions. Distinguish observed facts from inferences and do not claim more than the data support.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA draft report says a file was 'definitely created by the suspect'. Learners revise it to separate file metadata observations from unsupported claims about authorship or identity.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-7",
            "question": "What should a forensic report do with uncertainty?",
            "options": [
              "Hide it to sound decisive",
              "State it clearly and explain its effect on interpretation",
              "Convert it into certainty",
              "Omit inconvenient artefacts"
            ],
            "correctAnswer": 1,
            "explanation": "Transparent reporting explains uncertainty and its implications."
          }
        ]
      }
    ]
  },
  {
    "id": "for-401-mod-8",
    "title": "Module 8: Incident Response, Disclosure and Capstone",
    "description": "Integrate preservation, analysis and communication into a defensible case file.",
    "lessons": [
      {
        "id": "for401-les-8",
        "title": "8.1 Digital Forensics and Incident Response Capstone",
        "duration": "3 hours 45 minutes guided study and applied practice",
        "type": "lecture",
        "description": "Prepare an end-to-end, scoped and documented training examination.",
        "keyConcepts": [
          "incident coordination",
          "evidence register",
          "disclosure",
          "case chronology",
          "capstone"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain incident coordination.\n- Explain evidence register.\n- Explain disclosure.\n- Apply the topic within a documented, authorised training environment.\n- Record assumptions, limitations and decisions transparently.\n\n## Core lesson\nA defensible digital case file links authority, scope, evidence identifiers, custody records, acquisition details, examination notes, tool outputs, hashes, analysis, peer review, reporting and disclosure. Incident response and forensic examination have related but distinct objectives: response limits harm; forensic work answers defined questions while preserving integrity. Document urgent actions, competing priorities, missing data and unresolved issues. Protect personal information and follow applicable disclosure obligations.\n\n## Guided practical activity\nComplete a four-part learning block: (1) read and annotate the scenario; (2) complete the supplied worksheet or configuration review using only the provided training data; (3) record observations separately from interpretations; and (4) write a short reflection identifying limitations, risks and next steps. Do not test systems, people, accounts or devices without explicit written authority and a defined scope.\n\n## Training scenario\nA fictional organisation reports a suspected data disclosure. Learners produce a scoped plan, evidence register, acquisition checklist, chronology, findings summary and limitations statement using only provided synthetic records.\n\n## Expected submission\nA concise worksheet containing the objective, authorised scope, observations, decisions, evidence or references used, unresolved questions and limitations. Use synthetic or public training material only; do not include personal or confidential data.\n\n## Knowledge check\n",
        "isCompleted": false,
        "quiz": [
          {
            "id": "for401-q-8",
            "question": "What is the strongest capstone practice?",
            "options": [
              "Make a definitive accusation from one artefact",
              "Link authority, preservation, methods, findings and limitations in a traceable case file",
              "Delete contradictory records",
              "Skip disclosure review"
            ],
            "correctAnswer": 1,
            "explanation": "A traceable case file links each conclusion to authorised evidence and transparent methods and limitations."
          }
        ]
      }
    ]
  }
]
  },
  {
    id: 'CRIM-202',
    title: 'Victimology & Support Systems',
    subtitle: 'Study psychological impact of crime, victim rights, trauma-informed interviewing, and advocacy mechanisms.',
    category: 'Criminology & Criminal Justice',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: 'Self-paced (approximately 3.5 hours)',
    durationHours: 3.5,
    prerequisites: ['CRIM101'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 6,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Victimology Learning Milestone (Non-accredited)',
    coverImage: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=800&q=80',
    description: 'Study victimology foundations, rights and procedural fairness, trauma-informed communication, safeguarding, accessibility and support-service evaluation.',
    progressPercent: 0,
    isEnrolled: false,
    modules: [
  {
    "id": "vict-mod-1",
    "title": "Module 1: Foundations of Victimology",
    "description": "Examine victimology as an evidence-informed field while avoiding stereotypes and victim-blaming.",
    "lessons": [
      {
        "id": "vict-les-1",
        "title": "1.1 Victimology, Impact and Ethical Principles",
        "duration": "30 mins read",
        "type": "lecture",
        "description": "Define victimology and distinguish evidence-based analysis from assumptions about victims.",
        "keyConcepts": [
          "Victimology",
          "Victimisation",
          "Primary and secondary victimisation",
          "Dignity",
          "Non-discrimination"
        ],
        "contentMarkdown": "## Learning objectives\n- Define victimology and describe its scope.\n- Distinguish primary from secondary victimisation.\n- Explain why victim-blaming and stereotypes undermine ethical practice.\n\n## Core lesson\nVictimology examines patterns, contexts and consequences of victimisation, the needs and rights of people affected by crime, and the responses of institutions and communities. It considers social, economic, psychological and legal dimensions without assuming that a person's behaviour caused an offence.\n\nPrimary victimisation refers to harm associated with the offence itself. Secondary victimisation can arise from harmful or insensitive responses by institutions, service providers, media or other people. Examples may include disbelief, unnecessary repetition of traumatic accounts, discriminatory treatment or unjustified disclosure of private information.\n\nEthical practice recognises each person's dignity, autonomy, privacy and individual circumstances. Avoid labels that reduce a person to their victim status. Do not infer credibility, responsibility or risk from identity, clothing, relationships or lifestyle.\n\n## Training scenario\nA case discussion begins to speculate that a complainant caused the incident by being in a particular place. Redirect the discussion to verified facts, context and the conduct under investigation without assigning blame.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-1",
            "question": "What is an example of secondary victimisation?",
            "options": [
              "The original offence",
              "A harmful or insensitive institutional response that adds further harm",
              "A neutral record of an interview",
              "A person's decision to seek support"
            ],
            "correctAnswer": 1,
            "explanation": "Secondary victimisation can result from harmful responses after the original offence, including insensitive or discriminatory treatment."
          }
        ]
      }
    ]
  },
  {
    "id": "vict-mod-2",
    "title": "Module 2: Victims' Rights and Access to Justice",
    "description": "Understand rights-based principles and the importance of accessible, fair and respectful processes.",
    "lessons": [
      {
        "id": "vict-les-2",
        "title": "2.1 Rights, Information and Procedural Fairness",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Explore dignity, information, participation, privacy and access to support, subject to applicable law.",
        "keyConcepts": [
          "Dignity and respect",
          "Information rights",
          "Participation",
          "Privacy",
          "Equality before the law",
          "Access to support"
        ],
        "contentMarkdown": "## Learning objectives\n- Identify common rights-based principles relevant to people affected by crime.\n- Explain why accurate information and accessible services matter.\n- Recognise that specific legal rights vary by jurisdiction.\n\n## Core lesson\nRights-based responses commonly emphasise dignity, respect, non-discrimination, safety, privacy, access to information, appropriate participation in proceedings and referral to available support. The precise rights, procedures and remedies depend on the law of the jurisdiction and the person's circumstances.\n\nPeople should receive clear information about available processes, realistic choices and the limits of confidentiality. Information should be communicated in accessible language and, where available, appropriate interpretation or disability accommodations should be considered.\n\nA victim-support worker or investigator should not promise a particular prosecution outcome, compensation award or protection measure. Explain the process accurately and refer legal questions to qualified legal practitioners or authorised services.\n\n## Training scenario\nA person asks whether reporting guarantees an arrest. Explain that reporting enables an authorised process but does not guarantee a particular investigative or court outcome.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-2",
            "question": "How should a practitioner respond when asked whether reporting guarantees a prosecution?",
            "options": [
              "Promise that prosecution will occur",
              "Avoid answering and end the discussion",
              "Explain the process accurately and avoid promising an outcome",
              "Tell the person to publish the allegation online"
            ],
            "correctAnswer": 2,
            "explanation": "Practitioners should provide accurate information and never guarantee investigative or judicial outcomes."
          }
        ]
      }
    ]
  },
  {
    "id": "vict-mod-3",
    "title": "Module 3: Trauma-Informed Communication",
    "description": "Apply respectful communication that supports choice, safety and control.",
    "lessons": [
      {
        "id": "vict-les-3",
        "title": "3.1 Trauma-Informed Interviewing and Communication",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Understand supportive communication, informed choice and the limits of non-specialist roles.",
        "keyConcepts": [
          "Safety",
          "Trustworthiness",
          "Choice",
          "Collaboration",
          "Empowerment",
          "Cultural humility"
        ],
        "contentMarkdown": "## Learning objectives\n- Describe core trauma-informed principles.\n- Identify communication practices that may reduce avoidable distress.\n- Explain why interviewers should avoid leading, coercive or repetitive questioning.\n\n## Core lesson\nTrauma-informed practice recognises that trauma may affect memory, emotion, attention and a person's sense of safety, but responses vary. There is no single behaviour that proves whether a person has or has not experienced trauma or whether an account is true.\n\nSupportive communication includes explaining one's role, describing what will happen next, seeking informed agreement where required, offering appropriate breaks, using open and non-leading questions, listening without judgement and avoiding unnecessary repetition. Do not pressure a person to disclose details beyond the purpose and authority of the interaction.\n\nTrauma-informed practice does not mean abandoning fair investigative procedures. Record statements accurately, distinguish the person's words from the practitioner's interpretation, and refer clinical needs to qualified professionals.\n\n## Training scenario\nA person pauses during an interview. Offer a break and explain available options without pressuring them to continue or interpreting the pause as evidence of deception.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-3",
            "question": "Which response best reflects trauma-informed communication?",
            "options": [
              "Demand immediate detailed disclosure",
              "Use leading questions to fill gaps",
              "Explain choices, listen respectfully and offer a break when appropriate",
              "Treat one emotional reaction as proof of truth or deception"
            ],
            "correctAnswer": 2,
            "explanation": "Trauma-informed communication prioritises safety, choice, respect and non-leading engagement."
          }
        ]
      }
    ]
  },
  {
    "id": "vict-mod-4",
    "title": "Module 4: Victim Support, Referral and Safeguarding",
    "description": "Recognise support needs and understand referral, safeguarding and professional boundaries.",
    "lessons": [
      {
        "id": "vict-les-4",
        "title": "4.1 Support Needs, Referral Pathways and Safeguarding",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Identify when specialist health, psychosocial, legal or protection services may be needed.",
        "keyConcepts": [
          "Needs assessment",
          "Referral",
          "Safeguarding",
          "Informed consent",
          "Confidentiality limits",
          "Professional boundaries"
        ],
        "contentMarkdown": "## Learning objectives\n- Identify common categories of support that may be relevant after victimisation.\n- Explain the purpose of referral and safeguarding procedures.\n- Recognise the limits of confidentiality and non-specialist roles.\n\n## Core lesson\nSupport needs are individual and may include urgent medical care, psychosocial support, safe accommodation, legal information, interpretation, disability support, child protection or practical assistance. Ask what support the person wants where it is safe and appropriate to do so. Do not assume that every person needs the same service.\n\nReferrals should use authorised and reputable services. Explain what information may be shared, why it is needed and any legal or safeguarding limits. Follow mandatory reporting and child-protection requirements applicable to the jurisdiction. Do not investigate safeguarding concerns beyond your role; escalate them through the proper channel.\n\nMaintain professional boundaries. Do not offer personal guarantees, collect unnecessary sensitive information, or promise absolute confidentiality when law or immediate safety duties may require disclosure.\n\n## Training scenario\nA young person discloses a concern that may trigger child-protection duties. Follow the designated safeguarding procedure and refer to the authorised safeguarding lead rather than conducting an independent informal investigation.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-4",
            "question": "What is the appropriate response when a disclosure raises a child-safeguarding concern?",
            "options": [
              "Keep it secret in all circumstances",
              "Conduct an independent interrogation",
              "Follow the applicable safeguarding procedure and notify the authorised lead",
              "Share the details publicly to obtain advice"
            ],
            "correctAnswer": 2,
            "explanation": "Safeguarding concerns must be handled through the authorised procedures and legal duties that apply."
          }
        ]
      }
    ]
  },
  {
    "id": "vict-mod-5",
    "title": "Module 5: Vulnerability, Diversity and Special Considerations",
    "description": "Consider individual circumstances without stereotyping or making unsupported assumptions.",
    "lessons": [
      {
        "id": "vict-les-5",
        "title": "5.1 Accessibility, Inclusion and Individualised Support",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Recognise barriers to access and adapt communication within lawful and professional limits.",
        "keyConcepts": [
          "Accessibility",
          "Disability inclusion",
          "Age-appropriate practice",
          "Language access",
          "Cultural humility",
          "Intersectionality"
        ],
        "contentMarkdown": "## Learning objectives\n- Identify barriers that may prevent people from accessing support.\n- Explain the value of individualised accommodations.\n- Distinguish cultural awareness from stereotyping.\n\n## Core lesson\nBarriers may relate to language, disability, age, transport, cost, stigma, immigration concerns, digital access or distrust of institutions. Ask about communication and access needs respectfully rather than guessing. Use qualified interpreters where available; do not rely on children, alleged perpetrators or unqualified bystanders to interpret sensitive information.\n\nChildren and adults with specific support needs may require procedures adapted to their age, communication and legal status. Follow specialist safeguarding and interview protocols. Cultural humility means remaining open to the person's own explanation and avoiding assumptions based on group membership.\n\n## Training scenario\nA person has limited proficiency in the interview language. Arrange an appropriate interpreter according to policy and explain confidentiality and the interpreter's role.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-5",
            "question": "What is the best way to identify a person's communication accommodation needs?",
            "options": [
              "Assume based on appearance",
              "Ask respectfully and arrange appropriate support under policy",
              "Ask a family member to interpret every sensitive detail",
              "Avoid communicating with the person"
            ],
            "correctAnswer": 1,
            "explanation": "Needs should be identified respectfully and addressed through appropriate, authorised accommodations."
          }
        ]
      }
    ]
  },
  {
    "id": "vict-mod-6",
    "title": "Module 6: Recovery, Institutional Response and Evaluation",
    "description": "Examine recovery-oriented support and assess whether services are accessible and accountable.",
    "lessons": [
      {
        "id": "vict-les-6",
        "title": "6.1 Recovery, Community Support and Service Evaluation",
        "duration": "35 mins read",
        "type": "lecture",
        "description": "Understand that recovery is individual and evaluate support services using ethical indicators.",
        "keyConcepts": [
          "Recovery-oriented practice",
          "Social support",
          "Service coordination",
          "Feedback",
          "Confidentiality",
          "Outcome evaluation"
        ],
        "contentMarkdown": "## Learning objectives\n- Explain why recovery pathways differ between individuals.\n- Identify features of coordinated and respectful support.\n- Describe ethical ways to evaluate victim-support services.\n\n## Core lesson\nRecovery is not linear and cannot be prescribed as a fixed timetable. People may benefit from different combinations of health, psychosocial, legal, family, community and practical support. Respect autonomy and do not define success solely by whether a person participates in a criminal justice process.\n\nService evaluation may consider accessibility, timeliness, respectful treatment, referral completion, safety planning where appropriate, user feedback and whether confidentiality is protected. Collect only information necessary for a legitimate purpose, explain how it will be used, and report findings in a way that protects identities.\n\nInstitutional accountability includes responding to complaints, learning from service gaps, protecting staff and service users, and improving referral coordination without overstating outcomes.\n\n## Training scenario\nA service reports a high number of referrals but has no information about whether people could access the referred services. Identify this as a limitation and recommend privacy-preserving follow-up measures.\n\n## Knowledge check\n",
        "quiz": [
          {
            "id": "vict-q-6",
            "question": "Which is an ethical approach to evaluating victim-support services?",
            "options": [
              "Publish identifiable case details",
              "Measure service accessibility and user feedback while protecting privacy",
              "Treat prosecution as the only successful outcome",
              "Assume all clients recover on the same timetable"
            ],
            "correctAnswer": 1,
            "explanation": "Evaluation should examine service quality and access while protecting confidentiality and recognising diverse outcomes."
          }
        ]
      }
    ]
  }
]
  }
];

export const COLD_CASES: CaseFile[] = [
  {
    id: 'CASE-8821',
    title: 'Fictional Educational Case File: File-Header Anomaly',
    codename: 'SIMULATION-01',
    track: 'Cyber Forensics & OSINT',
    difficulty: 'Intermediate',
    status: 'Open Cold Case',
    summary: 'A synthetic training dataset contains a file whose extension and header bytes appear inconsistent. Learners describe the observation and identify what additional validation would be required; the exercise does not establish malware or intent.',
    location: 'Educational Training Server Lab',
    timestamp: 'August 2026',
    victim: 'Training Server Database',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    suspects: [
      {
        id: 's1',
        name: 'Fictional Account Holder A',
        role: 'Fictional test account',
        age: 42,
        occupation: 'IT Specialist',
        alibi: 'Synthetic profile detail only; no real person or alibi is represented.',
        suspicionLevel: 'Unverified Lead',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
        notes: 'The scenario provides no verified attribution evidence.',
        keyQuote: '"I was not logged into the administrator portal at 02:00 AM."'
      }
    ],
    evidence: [
      {
        id: 'EV-8821-A',
        name: 'File Header Sample (uploaded_image.png)',
        type: 'Hex Dump',
        description: 'Synthetic sample: filename extension is .png while the first bytes are 4D 5A. This is an observation requiring validation; it does not establish malware, execution or intent.',
        foundLocation: '/var/www/uploads/assets/',
        collectedBy: 'Synthetic training dataset',
        chainOfCustodyVerified: false,
      }
    ],
    forensicPuzzle: {
      question: 'Based on the hex dump of uploaded_image.png (magic bytes 4D 5A), what anomaly is present?',
      options: [
        'The file is an unaltered JPEG photo',
        'The first bytes resemble an MZ header despite the .png extension; file type and intent require further validation',
        'The file is an audio recording',
        'The file was created on a Linux server'
      ],
      correctIndex: 1,
      explanation: 'The bytes 4D 5A are associated with an MZ/DOS executable header. A short signature is only an initial clue: validate the full file structure and context. It does not prove that the file is malicious, executed or deliberately disguised.'
    }
  }
];

export const CADET_BADGES: CadetBadge[] = [
  {
    id: 'badge-1',
    title: 'Criminology Foundation',
    category: 'Criminal Justice Fundamentals',
    earnedDate: undefined,
    icon: 'BookOpen',
    description: 'Example badge definition only; learner achievement data is not connected.',
    unlocked: false,
  },
  {
    id: 'badge-2',
    title: 'Evidence Integrity Scholar',
    category: 'Forensic Procedures',
    earnedDate: undefined,
    icon: 'ShieldCheck',
    description: 'Score 100% on evidence chain of custody examination.',
    unlocked: false,
  },
  {
    id: 'badge-3',
    title: 'Lawful Investigator',
    category: 'Legal Studies',
    earnedDate: undefined,
    icon: 'Award',
    description: 'Complete CRIM101 with all module quizzes passed.',
    unlocked: false,
  }
];

export const UPCOMING_WORKSHOPS: LiveWorkshop[] = [];
