import { Course, CaseFile, CadetProfile, LiveWorkshop, CadetBadge } from '../types';

export const FARAH_INSTRUCTOR = {
  name: 'Farah Abdi Hassan',
  title: 'Founder & Instructor, CRIMIVEX Academy',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
  bio: 'Founder and Lead Academic Instructor at CRIMIVEX Academy. Specializes in criminology theory, physical evidence preservation, and modern criminal justice frameworks for professional development.'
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
    duration: '8–12 Weeks (10 Modules)',
    durationHours: 36,
    prerequisites: ['None – Open to all cadets, students & law enthusiasts'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 10,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Certified Criminology Foundation Scholar',
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    description: 'An authoritative introduction to criminology and criminal justice systems. Explore Classical and Positivist criminological theories, elements of crime, due process, physical evidence standards, text-based reading materials, assignments, and ethical law enforcement practices.',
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

Upon completing this evaluation and achieving a passing grade, your official CRIMIVEX Academy Certificate of Completion will be generated and logged in the public registry.

> *Signed: Farah Abdi Hassan, Founder & Lead Instructor, CRIMIVEX Academy*`,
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
    duration: '6 Weeks (8 Modules)',
    durationHours: 24,
    prerequisites: ['CRIM101 or basic interest in forensic science'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 8,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Certified Crime Scene Documentation Specialist',
    coverImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    description: 'Learn physical crime scene cordon establishment, latent fingerprint powder development, shoe print casting, and meticulous evidence packaging.',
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
    subtitle: 'Intensive hands-on training covering network security fundamentals, threat vectors, system hardening, and defense protocols.',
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
    badgeEarned: 'Certified Cybersecurity Practitioner',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    description: 'Comprehensive cybersecurity bootcamp focusing on defensive posture, vulnerability management, threat landscapes, and incident response fundamentals.',
    progressPercent: 0,
    isEnrolled: false,
    modules: []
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
    badgeEarned: 'Threat Intelligence Analyst',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    description: 'Master threat intelligence feeds, MITRE ATT&CK framework mapping, indicator of compromise (IOC) extraction, and threat actor profiling.',
    progressPercent: 0,
    isEnrolled: false,
    modules: []
  },
  {
    id: 'FOR-401',
    title: 'Digital Forensics & Incident Response',
    subtitle: 'Extract digital evidence from file systems, memory dumps, network packets, and mobile artifacts.',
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
    badgeEarned: 'Digital Forensics Examiner',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    description: 'Deep dive into digital evidence extraction, disk imaging analysis, timeline creation, and courtroom admissible forensic reporting.',
    progressPercent: 0,
    isEnrolled: false,
    modules: []
  },
  {
    id: 'CRIM-202',
    title: 'Victimology & Support Systems',
    subtitle: 'Study psychological impact of crime, victim rights, trauma-informed interviewing, and advocacy mechanisms.',
    category: 'Criminology & Criminal Justice',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '6 Weeks (6 Modules)',
    durationHours: 20,
    prerequisites: ['CRIM101'],
    courseFee: 3000,
    certificateFee: 2000,
    totalModules: 6,
    enrolledCount: 0,
    rating: 0,
    badgeEarned: 'Victim Advocacy Specialist',
    coverImage: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=800&q=80',
    description: 'Examine victim-offender dynamics, victim precipitation theory, legal protections, and victim assistance programs within legal systems.',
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
    title: 'Educational Case File: The Disguised Binary Incident',
    codename: 'SIMULATION-01',
    track: 'Cyber Forensics & OSINT',
    difficulty: 'Intermediate',
    status: 'Open Cold Case',
    summary: 'A company server recorded an anomaly where an image file uploaded to the public directory contained hidden binary headers. Cadets analyze magic bytes to determine file manipulation.',
    location: 'Educational Training Server Lab',
    timestamp: 'August 2026',
    victim: 'Training Server Database',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    suspects: [
      {
        id: 's1',
        name: 'Victor Kroll',
        role: 'Former Systems Administrator',
        age: 42,
        occupation: 'IT Specialist',
        alibi: 'Claims he was off duty during the upload log timestamp.',
        suspicionLevel: 'Prime Suspect',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
        notes: 'Had access credentials to server directory.',
        keyQuote: '"I was not logged into the administrator portal at 02:00 AM."'
      }
    ],
    evidence: [
      {
        id: 'EV-8821-A',
        name: 'File Header Sample (uploaded_image.png)',
        type: 'Hex Dump',
        description: 'File extension displays .png, but header magic bytes offset 0x00 reads 4D 5A (Windows Executable header MZ).',
        foundLocation: '/var/www/uploads/assets/',
        collectedBy: 'Forensic Lab Student',
        chainOfCustodyVerified: true,
      }
    ],
    forensicPuzzle: {
      question: 'Based on the hex dump of uploaded_image.png (magic bytes 4D 5A), what anomaly is present?',
      options: [
        'The file is an unaltered JPEG photo',
        'The magic bytes 4D 5A indicate it is an executable binary file disguised with a .png extension',
        'The file is an audio recording',
        'The file was created on a Linux server'
      ],
      correctIndex: 1,
      explanation: 'The header offset 0x00 displays "4D 5A" which corresponds to DOS/Windows Executable (MZ) format header. Renaming an executable payload to .png is a common evasion technique.'
    }
  }
];

export const CADET_BADGES: CadetBadge[] = [
  {
    id: 'badge-1',
    title: 'Criminology Foundation',
    category: 'Criminal Justice Fundamentals',
    earnedDate: '2026-08-02',
    icon: 'BookOpen',
    description: 'Enrolled in CRIM101 and completed Module 1 Legal Frameworks.',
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

export const UPCOMING_WORKSHOPS: LiveWorkshop[] = [
  {
    id: 'ws-101',
    title: 'CRIMIVEX Academic Orientation: Criminology Career Paths & Study Methods',
    speaker: 'Farah Abdi Hassan',
    speakerTitle: 'Founder & Instructor, CRIMIVEX Academy',
    date: 'Saturday, Aug 8',
    time: '14:00 EAT (60 mins)',
    status: 'LIVE NOW',
    attendees: 1,
    topic: 'An introduction to course expectations, financial aid fee waivers for disadvantaged students, and criminological research methods.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    zoomUrlPlaceholder: 'https://crimivex.academy/live/orientation'
  }
];
