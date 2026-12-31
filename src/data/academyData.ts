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
            duration: '60–75 mins guided study',
            type: 'lecture',
            description: 'Understanding crime as a social and legal phenomenon, criminal law elements, and state prosecution.',
            keyConcepts: ['Actus Reus', 'Mens Rea', 'Deviance vs. Crime', 'Due Process'],
            contentMarkdown: `# Unit 1.1 — Criminology, Crime and the Criminal Justice System

## Unit purpose
This lesson introduces criminology as an evidence-informed, interdisciplinary field. It distinguishes explanations of crime from legal decisions about individual responsibility and provides a foundation for studying criminal justice in Kenya and comparatively.

## Learning outcomes
By the end, learners should be able to:
1. Define criminology and distinguish it from criminal law, criminalistics and criminal justice.
2. Explain how crime is both a legal category and a social phenomenon.
3. Outline the principal stages and institutions in a criminal justice process.
4. Distinguish an allegation, suspect, charge, evidence and judicial finding.
5. Explain actus reus, mens rea and why offence-specific law must be consulted.
6. Apply legality, fairness, presumption of innocence and evidence-led reasoning to a fictional case.

## 1. Defining criminology
Criminology is the systematic study of crime, offending, victimisation, social responses to crime and prevention. It draws on sociology, psychology, law, economics, statistics, public health and political science. It examines patterns and contexts at individual, community and societal levels.

Criminologists ask: What kinds of harm are recorded? Who experiences victimisation? What individual and structural factors may be associated with offending? How do institutions respond? Which prevention measures reduce harm, and how can their effects be evaluated?

Criminology does not determine whether a particular person is guilty. A population-level pattern cannot prove an individual's conduct. Responsible analysis avoids stereotypes, unsupported causal claims and the assumption that one theory explains every offence.

## 2. Four related fields
**Criminal law** defines offences, defences, procedures and sanctions. It asks whether the legal requirements of a specific offence are established under the applicable law.

**Criminalistics and forensic science** apply scientific methods to recognise, recover, examine and interpret physical, biological, chemical and digital traces. Results must be evaluated within the method's limitations and the circumstances of the case.

**Criminal justice** studies the institutions and policies through which society responds to crime: policing, prosecution, courts, corrections and victim-support services.

**Criminal investigation** is the lawful and structured gathering and testing of information about an incident. A sound investigation considers competing explanations, documents decisions and preserves material that may support or weaken an allegation.

These fields overlap but are not interchangeable. A forensic examiner may report findings about a trace; investigators assess those findings with other information; prosecutors make decisions within their authority; and a court determines legal issues under applicable rules.

## 3. Crime, law and social norms
Crime is not simply behaviour that a community dislikes. In a rule-of-law system, criminal liability must have a basis in law. Some conduct may be harmful or socially disapproved without being criminal. Definitions also change across time and jurisdictions.

The **principle of legality** means that offences and penalties must be grounded in law. Investigators must identify the actual legal provision relevant to an allegation rather than inventing offence labels or treating moral judgement as legal proof. Comparative study must ask which jurisdiction's law applies and when it was in force.

## 4. Basic concepts of criminal responsibility
Many offences require proof of a prohibited act or omission and a specified mental element. The precise requirements depend on the wording of the offence and its governing law.

- **Actus reus:** the external element of an offence; it may involve conduct, circumstances, a result or a legally significant omission.
- **Mens rea:** the fault element required by the offence, such as intention, knowledge, recklessness or negligence. Not every offence uses the same mental element.
- **Causation:** where a prohibited result is required, the legally necessary connection between conduct and result may need to be proved.
- **Concurrence:** where required, the relevant fault element must coincide with the prohibited conduct or circumstances.
- **Defences:** recognised legal rules may affect liability; their requirements are offence- and jurisdiction-specific.

Do not apply a single formula to every offence. Statutory wording, judicial interpretation and available defences matter. This lesson is educational, not legal advice.

## 5. A simplified criminal justice pathway
1. **Report or discovery:** an incident is reported or identified. An initial account is information to assess, not automatically an established fact.
2. **Initial response:** safety, urgent medical needs, scene preservation and lawful authority are considered.
3. **Investigation:** relevant lines of inquiry are identified; observations, interviews and recovered material are documented lawfully.
4. **Evidence assessment:** relevance, reliability, continuity, contamination risks, alternative explanations and limitations are examined.
5. **Prosecutorial decision:** the authorised institution applies the relevant evidential and public-interest tests.
6. **Court process:** parties present their cases under procedural and evidential rules. The accused is entitled to a fair process and is presumed innocent unless guilt is proved according to law.
7. **Outcome and review:** a court may acquit, convict or make another lawful order; appeal or review may be available.
8. **Post-court response:** lawful outcomes may include custody, community sanctions, rehabilitation, restitution or restorative processes, subject to safeguards.

Actual procedures vary. This pathway is a learning map, not a substitute for current legislation or court rules.

## 6. Kenyan constitutional context
The Constitution of Kenya, 2010 provides the foundational framework for public power, rights and justice. Relevant provisions include equality before the law (Article 27), human dignity (Article 28), privacy (Article 31), access to justice (Article 48), rights of arrested persons (Article 49) and fair-hearing rights (Article 50). Article 50 includes the presumption of innocence and the right to be informed of the charge.

Investigative powers operate within constitutional and statutory limits. Suspicion is not a finding of guilt. Investigators must act lawfully, proportionately and accountably, and must avoid coercion, discrimination, unlawful disclosure and the destruction or suppression of relevant material.

For Kenyan legal research, consult current official consolidated versions and amendments of the Constitution, Penal Code (Cap. 63), Criminal Procedure Code (Cap. 75) and National Police Service Act, 2011. Verify the current text before citing a section; this lesson does not provide a complete statement of Kenyan law.

## 7. Five distinctions every learner must remember
- **Information/intelligence:** may generate a lead; it is not automatically admissible evidence.
- **Allegation:** an assertion that an event occurred; it must be assessed fairly.
- **Suspect:** a person being investigated; the term does not mean guilty.
- **Charge:** a formal accusation through legal process; it is not proof.
- **Judicial finding:** a court's determination after applying the relevant law and standard of proof.

A fair investigation records both inculpatory information (which may support an allegation) and exculpatory information (which may weaken it or support another explanation).

## 8. Fictional applied case
**Scenario:** A shop reports a phone missing after a busy afternoon. A worker recalls seeing a customer near the counter. A camera recording is partly obstructed. A similar-looking phone is later found in a shared staff area.

**Separate known facts from assumptions.** Known at this stage: a phone was reported missing; a witness recalls a customer; a recording exists but is obstructed; a similar-looking phone was found in a shared area. Not established: who took the phone, whether the recovered device is the missing phone, when it was moved, or whether any named person committed an offence.

**Lawful lines of inquiry:** verify ownership and identifying features; preserve the original recording and document its source and handling; obtain accounts independently; establish who could access the shared area; consider innocent explanations; record decisions and preserve relevant material.

**Ethical safeguard:** do not publicly identify a suspect, pressure a witness to adopt a theory, or treat resemblance as proof. This is a fictional teaching scenario, not a real case.

## 9. Common reasoning errors
1. **Confirmation bias:** looking only for information supporting the first theory. Test alternative hypotheses.
2. **Stereotyping:** treating identity, poverty, occupation or neighbourhood as proof. Assess case-specific evidence.
3. **Presumption of guilt:** describing a suspect as an offender before a lawful finding. Use neutral language.
4. **Correlation/causation error:** an association between variables does not prove that one caused the other.
5. **Overstatement:** a forensic observation cannot support a conclusion beyond the method's validated capability.
6. **Ignoring missing data:** recorded crime is not all crime; reporting and recording practices affect statistics.

## 10. Key terms
**Criminology:** systematic study of crime, offending, victimisation and social responses.  
**Deviance:** departure from social norms; not necessarily criminal.  
**Criminalisation:** defining conduct as a criminal offence through law.  
**Due process:** lawful and fair procedures constraining state power.  
**Victimisation:** experience and consequences of harm associated with crime.  
**Recidivism:** reoffending, measured using a clearly specified definition and period.  
**Exculpatory material:** information that may weaken an allegation or support an alternative account.

## 11. Knowledge check with explanations
**1. Which best describes criminology?**  
A. Study of fingerprints only · B. Systematic study of crime, victimisation and social responses · C. Deciding guilt before trial · D. Same as criminal law  
**Answer: B.** Criminology is interdisciplinary and broader than legal rules or forensic techniques.

**2. A person formally charged with an offence is best described as:**  
A. Convicted · B. Guilty · C. Accused · D. Sentenced  
**Answer: C.** A charge is an accusation, not a judicial finding.

**3. A statistical association proves that one factor caused every offence in the dataset.**  
A. True · B. False  
**Answer: B.** Association alone does not establish causation or individual responsibility.

**4. Why record information that weakens an initial theory?**  
A. It is irrelevant · B. It supports objective inquiry and fairness · C. It automatically ends the investigation · D. It replaces evidence  
**Answer: B.** Competing explanations must be tested rather than ignored.

## 12. Further reading and primary references
- Beccaria, C. (1764). *On Crimes and Punishments*. Consult a reputable scholarly edition and translation.
- United Nations (1948). *Universal Declaration of Human Rights*, Articles 7, 10 and 11.
- Republic of Kenya (2010). *Constitution of Kenya*, especially Articles 27–31 and 48–50.
- Republic of Kenya. *Penal Code*, Cap. 63, current revised edition and amendments.
- Republic of Kenya. *Criminal Procedure Code*, Cap. 75, current revised edition and amendments.
- Republic of Kenya (2011). *National Police Service Act*, current revised edition and amendments.
- Siegel, L. J. *Criminology: The Core*. Consult a recognised library or publisher catalogue for the edition used.

**Study task:** In 300–500 words, explain the difference between criminological explanation and proof of individual criminal responsibility. Use the fictional shop scenario, identify two competing hypotheses and explain how fairness should guide evidence collection.

**Academic note:** This is an introductory educational resource, not legal advice. Verify current law using authoritative sources. The case is fictional. `,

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
            duration: '60 mins guided study',
            type: 'lecture',
            description: 'Compare Cesare Beccaria\'s rational choice model with Cesare Lombroso\'s biological determinism.',
            keyConcepts: ['Rational Choice Theory', 'Deterrence', 'Biological Positivism', 'Hedonistic Calculus'],
            contentMarkdown: `# Unit 1.2 — Classical, Positivist and Contemporary Explanations of Crime

## Learning outcomes
After this lesson, learners should be able to compare classical and positivist traditions, explain deterrence and rational choice, identify limitations in early theories, and distinguish a theory from evidence about an individual case.

## 1. Why criminological theories matter
A theory is an organised explanation that connects concepts and proposes relationships that can be examined. Criminological theories help researchers frame questions about offending, victimisation and social control. They do not automatically predict an individual's behaviour and should not be used as shortcuts for profiling or assigning guilt.

A useful theory should be clearly defined, logically consistent, open to empirical testing, attentive to alternative explanations and limited to the conditions its evidence supports. Researchers should ask who was studied, how concepts were measured, whether the sample was representative and whether findings have been replicated.

## 2. The classical school
The classical tradition developed during the Enlightenment. Thinkers including Cesare Beccaria and Jeremy Bentham challenged arbitrary punishment and argued for clear laws, proportionate penalties and predictable justice.

Classical accounts commonly emphasise human agency and the idea that people consider possible benefits and costs when making decisions. Beccaria argued that punishment should be lawful, proportionate and designed to prevent harm rather than express cruelty. His work is historically important to debates about legality, due process and limits on state power.

### Deterrence
Deterrence theory proposes that the threat or experience of sanctions may influence decisions. Three commonly discussed dimensions are:
- **Certainty:** perceived likelihood that prohibited conduct will be detected and sanctioned.
- **Celerity:** perceived speed of the response.
- **Severity:** perceived magnitude of the sanction.

These dimensions are not interchangeable. Increasing severity alone does not guarantee prevention. The effect of sanctions can vary by offence, social context, perceived legitimacy, impulsivity, substance use, opportunity and an individual's knowledge of the law. Deterrence is a hypothesis to evaluate, not a universal law of behaviour.

### Rational choice
Rational choice approaches examine how a person may perceive opportunities, risks and rewards in a particular situation. Decisions may be bounded by incomplete information, emotion, habit, pressure, limited time and cognitive bias. Therefore, “rational” does not mean perfectly informed or morally justified.

Situational crime prevention applies this perspective by changing environments and opportunities—for example, improving access control, guardianship, lighting, asset marking or reporting systems. Prevention measures must remain lawful, proportionate and respectful of privacy and equality.

## 3. The positivist tradition
Positivist criminology developed with an emphasis on observation, measurement and empirical explanation. Rather than relying only on abstract assumptions about free choice, positivist approaches investigate factors associated with behaviour.

Different strands have examined:
- **Biological factors:** health, neurodevelopment and other biological correlates. Findings must not be turned into biological determinism or claims that a physical feature identifies a criminal.
- **Psychological factors:** cognition, learning, trauma, personality and decision-making. No single psychological characteristic establishes criminality.
- **Social factors:** family relationships, peer networks, education, employment, inequality, neighbourhood conditions and institutional responses.

Early biological theories, including Cesare Lombroso's work, proposed now-discredited claims that offenders could be identified through inherited physical characteristics. Such claims are not a valid basis for modern forensic assessment, policing or profiling. Contemporary research requires rigorous methods, representative samples, ethical safeguards and careful separation of correlation from causation.

## 4. Comparing the traditions
**Classical approaches:** Emphasise agency, choice, legality and proportionate response. They ask how perceived costs, benefits and sanctions may influence decisions. A limitation is that people do not always make fully informed calculations.

**Positivist approaches:** Emphasise empirical study of factors associated with behaviour. They ask which measured individual or social factors may be relevant. A limitation is the risk of confusing correlation with cause or falling into determinism and stigma.

**Policy implications:** Classical perspectives inform debates about fair laws, proportionate sanctions and opportunity reduction. Positivist perspectives inform evidence-based prevention, treatment and social interventions.

Neither tradition should be treated as a complete explanation. Modern criminology often combines individual, situational and structural perspectives.

## 5. Contemporary perspectives
**Social learning approaches** examine how behaviour may be learned through observation, interaction, reinforcement and definitions favourable or unfavourable to offending.

**Strain approaches** examine how pressures, blocked opportunities, loss or adverse experiences may contribute to negative emotions and coping responses. Strain does not make offending inevitable; people respond in different ways and many respond lawfully.

**Social control approaches** ask how bonds to family, school, work and community, and commitments to conventional activities, may influence behaviour.

**Routine activity theory** examines the convergence of a motivated offender, a suitable target and the absence of capable guardianship in a particular time and place. It is a framework for analysing opportunity, not a method for labelling people.

**Labelling perspectives** examine how social reaction and official labels can affect identity, opportunity and future interactions with institutions. Labelling theory does not mean that every allegation is false or that accountability is unnecessary.

## 6. Evaluating theory responsibly
When reading a study, ask:
1. What is the exact research question and how are key terms defined?
2. Is the study descriptive, correlational, experimental or qualitative?
3. Who was included and excluded from the sample?
4. Could measurement, reporting or selection bias affect the results?
5. Are alternative explanations considered?
6. Do the authors distinguish association from causation?
7. Can the findings be generalised to another population or jurisdiction?
8. Are ethical risks, privacy and participant protections addressed?

A theory should be revised when reliable evidence challenges it. Avoid selecting only studies that support a preferred conclusion.

## 7. Applied comparison — fictional scenarios
**Scenario A:** A person reports that a visible security measure and consistent staff presence changed their perception of the risk of shop theft. A situational or deterrence perspective may help frame a research question about perceived certainty and opportunity.

**Scenario B:** A youth support programme reports that participants facing school exclusion and unstable housing need additional support. Strain and social control perspectives may help frame questions about social conditions and protective relationships.

Neither scenario proves why a particular individual committed an offence. A responsible researcher would define the outcome, gather appropriate data, protect participants and consider alternative explanations.

## 8. Ethics and human rights
Theories must never be used to justify discrimination, collective suspicion, coercive treatment or the assumption that poverty, disability, trauma, age, ethnicity or neighbourhood predicts guilt. Research involving people requires lawful authority, informed consent where applicable, confidentiality, data minimisation and safeguards for vulnerable participants. Investigative decisions must be based on relevant, reliable and lawfully obtained case information.

## 9. Knowledge check
**1. Which principle is most closely associated with Beccaria's classical reform arguments?**  
A. Arbitrary punishment · B. Clear laws and proportionate penalties · C. Biological determinism · D. Guilt by association  
**Answer: B.** Beccaria argued for lawful, proportionate and less arbitrary justice.

**2. Which deterrence dimension concerns the perceived likelihood of detection and sanction?**  
A. Certainty · B. Celerity · C. Severity · D. Labelling  
**Answer: A.** Certainty concerns the perceived probability of a response.

**3. A correlation between a biological measure and an outcome proves that the measure causes offending.**  
A. True · B. False  
**Answer: B.** Correlation alone cannot establish causation or individual guilt.

**4. Routine activity theory primarily focuses on:**  
A. Genetic destiny · B. Opportunity and guardianship · C. Court sentencing only · D. Fingerprint classification  
**Answer: B.** It examines how target suitability and guardianship relate to opportunities for crime.

**5. Which statement best describes a responsible use of criminological theory?**  
A. Use a theory to decide a named person's guilt · B. Test explanations against evidence and alternatives · C. Treat every association as causal · D. Ignore research limitations  
**Answer: B.** Theories guide questions; they do not replace evidence or legal decision-making.

## 10. Further reading
- Beccaria, C. (1764). *On Crimes and Punishments*. Use a reputable scholarly translation.
- Bentham, J. (1789). *An Introduction to the Principles of Morals and Legislation*.
- Cohen, L. E., & Felson, M. (1979). “Social Change and Crime Rate Trends: A Routine Activity Approach.” *American Sociological Review*, 44(4), 588–608.
- Akers, R. L., & Sellers, C. S. *Criminological Theories: Introduction, Evaluation, and Application*. Consult the edition available through a recognised library.
- Read contemporary peer-reviewed reviews alongside historical texts; distinguish historical influence from current scientific validity.

**Study task:** Write a 400–600 word comparison of classical and positivist approaches. Include one strength, one limitation and one ethical risk for each. Do not use either theory to infer the guilt of a real person. `,

            isCompleted: false,
          },
          {
            id: 'les-101-12',
            title: '1.3 Crime, Deviance, Harm and Social Norms',
            duration: '50 mins guided study',
            type: 'lecture',
            description: 'Distinguish criminal conduct from social deviance and examine how law, culture, power and harm shape definitions.',
            keyConcepts: ['Deviance', 'Criminalisation', 'Social Norms', 'Moral Regulation'],
            contentMarkdown: `# Unit 1.3 — Crime, Deviance, Harm and Social Norms

## Learning outcomes
Explain the difference between crime and deviance; identify formal and informal social control; discuss how criminalisation changes across time and place; and evaluate claims about harm without confusing moral disapproval with criminal liability.

## 1. Crime and deviance are not identical
**Crime** is conduct or an omission defined as an offence by applicable law. **Deviance** is behaviour that departs from the norms or expectations of a particular social group. Some conduct is both criminal and socially disapproved; some is deviant but lawful; and some offences may be committed without attracting strong social disapproval.

Norms vary between communities and change over time. A researcher must therefore identify whose norm is being described, in what setting, and at what historical moment. Describing behaviour as unusual does not establish that it is harmful or criminal.

## 2. Formal and informal social control
**Formal social control** includes laws, regulations and actions by institutions with legal authority, such as courts and law-enforcement agencies. Formal powers must have a lawful basis and remain subject to constitutional safeguards.

**Informal social control** includes family expectations, community practices, peer influence, education and workplace rules. Informal responses can encourage cooperation and prevent harm, but can also reproduce stigma, exclusion or discriminatory pressure.

## 3. Criminalisation and decriminalisation
Criminalisation is the legal process by which conduct becomes an offence. It may reflect public safety concerns, protection of rights, political priorities, economic interests or prevailing social values. Decriminalisation removes criminal penalties for specified conduct, though other regulatory or civil rules may remain.

Comparative criminology asks:
- What law applied at the relevant time and place?
- What harm or public interest was the law intended to address?
- Whose experiences were considered in making the law?
- Is enforcement applied consistently and without discrimination?
- What evidence exists about the law's outcomes and unintended effects?

Do not assume that a law is effective merely because it exists. Evaluate its purpose, implementation, proportionality and impact.

## 4. Harm, morality and legal responsibility
Harm is an important concept in debates about criminalisation, but harm alone does not automatically establish a criminal offence. Legal responsibility requires the elements of an applicable offence and consideration of any relevant defence. Equally, conduct may be criminal even where the harm is indirect or difficult to observe.

A balanced analysis distinguishes:
1. **Moral judgement:** whether conduct is considered right or wrong by a person or community.
2. **Social response:** how groups react, including approval, criticism, exclusion or support.
3. **Legal classification:** whether the conduct falls within a valid legal offence.
4. **Empirical impact:** what reliable evidence shows about actual harms and outcomes.

## 5. Power, inequality and enforcement
Criminologists examine whether laws and enforcement practices affect groups differently. Differences in recorded arrests or convictions may reflect multiple factors, including exposure to policing, reporting patterns, access to legal assistance, socioeconomic conditions and institutional practices. A disparity should be investigated carefully; it does not, by itself, prove either discriminatory intent or equal treatment.

Use disaggregated data responsibly, protect privacy, explain missing data and avoid presenting group-level statistics as evidence against an individual.

## 6. Applied exercise — fictional policy review
A town introduces a rule prohibiting street vending in a designated public area. Some residents support it because of pedestrian access; vendors argue that enforcement threatens their livelihoods. The rule is later amended.

Learner tasks:
- Identify the formal rule and the informal community norms involved.
- Separate claims about inconvenience, economic impact and legal status.
- Identify whose views and data would be needed for a fair evaluation.
- Consider less restrictive alternatives and safeguards against selective enforcement.

This exercise does not determine the legality of any real local rule.

## 7. Knowledge check
**1. Which statement is correct?**  
A. All deviance is criminal · B. Crime is defined by applicable law; deviance concerns social norms · C. Moral disapproval proves guilt · D. Social norms never change  
**Answer: B.** The concepts overlap but are not identical.

**2. A change that removes criminal penalties for specified conduct is commonly called:**  
A. Criminalisation · B. Decriminalisation · C. Sentencing · D. Victimisation  
**Answer: B.** Other regulatory rules may still apply.

**3. A difference in recorded arrest rates automatically proves the cause of that difference.**  
A. True · B. False  
**Answer: B.** Data require context, careful measurement and consideration of alternative explanations.

## Further reading
- Republic of Kenya (2010). *Constitution of Kenya*, especially equality, dignity, privacy and fair-hearing protections.
- United Nations (1948). *Universal Declaration of Human Rights*.
- Becker, H. S. (1963). *Outsiders: Studies in the Sociology of Deviance*. Consult a scholarly edition.
- Garland, D. (1990). *Punishment and Modern Society: A Study in Social Theory*.

**Study task:** In 300–400 words, explain why an act can be socially disapproved but lawful. Include one example that does not identify or stigmatise a real person.`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-13-1',
                question: 'Which statement best distinguishes crime from deviance?',
                options: ['All deviance is criminal', 'Crime is defined by law while deviance concerns social norms', 'Moral disapproval proves criminal guilt', 'Social norms never change'],
                correctAnswer: 1,
                explanation: 'Crime is a legal category; deviance is a departure from social norms. The categories can overlap but are not identical.'
              }
            ]
          },
          {
            id: 'les-101-13',
            title: '1.4 Criminal Justice Institutions, Roles and Accountability',
            duration: '55 mins guided study',
            type: 'lecture',
            description: 'Examine the distinct responsibilities of police, prosecution, courts, corrections and victim-support services.',
            keyConcepts: ['Separation of Powers', 'Institutional Accountability', 'Oversight', 'Victim Support'],
            contentMarkdown: `# Unit 1.4 — Criminal Justice Institutions, Roles and Accountability

## Learning outcomes
Identify the principal criminal justice institutions; distinguish investigative, prosecutorial and judicial functions; explain accountability and oversight; and describe why cooperation must not erase institutional independence.

## 1. Why institutions have distinct roles
A criminal justice system distributes responsibilities among institutions so that no single actor should investigate, decide whether to prosecute and determine guilt without appropriate checks. Institutional design varies by country, but role clarity, lawful authority, transparency and review are essential principles.

## 2. Police and investigative agencies
Investigators receive reports, respond to incidents, preserve scenes, gather information and test reasonable lines of inquiry within their legal powers. Their work should be documented and reviewable. Investigators should preserve relevant material, including information that may undermine an initial theory, and avoid coercion, discrimination or premature public claims.

An investigator does not decide guilt. A suspect's rights remain protected during investigation, and investigative powers must be exercised under the Constitution and applicable statutes.

## 3. Prosecutorial authority
Prosecutors assess whether a case should proceed under the legal and policy standards applicable in their jurisdiction. They review evidence, consider disclosure obligations and present the case in court where authorised. Prosecutorial independence and accountability are important safeguards against improper influence.

A decision to charge is not a finding of guilt. The prosecution must prove the case to the applicable criminal standard, subject to the law and fair-trial protections.

## 4. Courts and judicial independence
Courts resolve legal disputes, supervise lawful procedure and determine cases based on the evidence and law presented. Judicial independence protects decision-making from improper pressure. The accused is entitled to a fair hearing, and victims and witnesses should be treated with dignity and respect.

The court—not social media, an investigator, a news report or a training simulation—makes the judicial determination.

## 5. Corrections, rehabilitation and community services
Correctional institutions implement lawful custodial sentences and support safety, rehabilitation and reintegration. Community-based services may supervise non-custodial orders and connect people to education, treatment, skills development and other support. Victim-support services may provide information, safety planning, referrals and assistance, according to their mandate.

Rehabilitation and accountability are not mutually exclusive. Programmes should be evaluated for effectiveness, fairness, safety and respect for human rights.

## 6. Oversight and accountability
Accountability mechanisms may include internal professional standards, independent oversight bodies, courts, legislative scrutiny, complaints systems, audits and public reporting. The exact bodies and powers depend on national law.

Effective accountability requires accessible complaint routes, protection against retaliation, impartial review, reasoned decisions and appropriate remedies. Transparency must be balanced with privacy, confidentiality, witness safety and fair-trial rights.

## 7. Kenya: constitutional reference points
The Constitution of Kenya, 2010 establishes the constitutional framework for the National Police Service, the Office of the Director of Public Prosecutions and the Judiciary. Relevant provisions include Articles 157 (Director of Public Prosecutions), 159 (Judicial Authority), 243–247 (National Police Service) and the Bill of Rights. Learners should consult the current official text and relevant legislation rather than relying on a summary.

This overview is not a complete description of institutional mandates or current procedure. Verify the applicable statutes, regulations and case law.

## 8. Applied workflow — fictional case
A person reports a suspected burglary. Police record the report and investigate; a prosecutor independently reviews the file; the court hears admissible evidence and determines the case; any lawful sentence is administered by the relevant correctional authority. Victim-support services may assist the complainant throughout.

At each stage, ask: Who has legal authority? What decision is being made? What information is required? How can the decision be reviewed? Which rights and confidentiality duties apply?

## 9. Knowledge check
**1. Which institution determines guilt after a fair trial?**  
A. The investigator · B. The media · C. The court · D. The witness  
**Answer: C.** Courts determine legal issues and guilt under the applicable law.

**2. A prosecutorial decision to charge means the accused is guilty.**  
A. True · B. False  
**Answer: B.** A charge is an allegation; guilt must be established in court.

**3. Why are institutional checks important?**  
A. To remove all oversight · B. To prevent unchecked power and enable accountability · C. To guarantee conviction · D. To replace legal rights  
**Answer: B.** Role separation and review help protect legality and fairness.

## Further reading
- Republic of Kenya (2010). *Constitution of Kenya*, Articles 157, 159 and 243–247, together with relevant Bill of Rights provisions.
- Republic of Kenya. *National Police Service Act, 2011*, current revised text.
- Republic of Kenya. *Office of the Director of Public Prosecutions Act, 2013*, current revised text.
- United Nations (1985). *Basic Principles on the Independence of the Judiciary*.

**Study task:** Draw a simple flow diagram showing the separate roles of police, prosecution, court, corrections and victim-support services. Add one accountability safeguard at each stage.`,
            isCompleted: false,
            quiz: [
              {
                id: 'q101-14-1',
                question: 'Which institution determines guilt after a fair trial?',
                options: ['The investigator', 'The media', 'The court', 'The witness'],
                correctAnswer: 2,
                explanation: 'The court determines guilt by applying the relevant law and standard of proof.'
              }
            ]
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
    modules: []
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
    modules: []
  },
  {
    id: 'CRIM-203',
    title: 'Criminal Law, Evidence and Courtroom Practice',
    subtitle: 'Study offence elements, evidential reasoning, criminal procedure and fair trial practice.',
    category: 'Criminal Law & Legal Ethics',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Criminal Law and Evidence Scholar',
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on criminal law foundations, evidence principles, procedural safeguards, courtroom roles and reasoned legal analysis. Content remains in development pending research and editorial review.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'CSI-202',
    title: 'Forensic Photography and Scene Documentation',
    subtitle: 'Develop disciplined scene imaging, mapping, note-taking and documentation practices.',
    category: 'Crime Scene Investigation (CSI)',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '6 Weeks (6 Modules Planned)',
    durationHours: 24,
    prerequisites: ['CSI-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 6, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Scene Documentation Scholar',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on photographic sequences, scale, orientation, scene mapping, image integrity and documentation quality. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FOR-402',
    title: 'Forensic Biology, DNA and Serology',
    subtitle: 'Understand biological evidence, laboratory workflows, interpretation limits and reporting.',
    category: 'Forensic Chemistry & DNA',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CSI-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Biology Scholar',
    coverImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on biological trace recognition, DNA concepts, serology, quality assurance, contamination prevention and cautious interpretation. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FOR-403',
    title: 'Forensic Chemistry and Toxicology',
    subtitle: 'Explore analytical chemistry, toxicology reports, screening and confirmatory testing.',
    category: 'Forensic Chemistry & DNA',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['FOR-402 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Chemistry Scholar',
    coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on analytical methods, toxicological interpretation, uncertainty, laboratory controls and expert reporting. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'PSY-301',
    title: 'Criminal Psychology and Behavioural Analysis',
    subtitle: 'Examine behavioural theories and investigative hypotheses without unsupported profiling.',
    category: 'Criminal Psychology & Profiling',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 30,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Behavioural Analysis Scholar',
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on psychological theories, behavioural evidence, investigative interviewing, bias and the limits of offender profiling. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'OSINT-401',
    title: 'Open-Source Intelligence and Digital Investigations',
    subtitle: 'Learn lawful public-source collection, provenance, verification and analytical reporting.',
    category: 'Cyber Forensics & OSINT',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CYBER-301 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Open-Source Intelligence Scholar',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on lawful open-source research, source provenance, verification, link analysis, privacy and cautious attribution. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FIN-401',
    title: 'Financial Crime, Fraud and Anti-Money Laundering',
    subtitle: 'Study fraud indicators, financial records, investigative methods and compliance frameworks.',
    category: 'Criminology & Criminal Justice',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Financial Crime Investigation Scholar',
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on fraud typologies, financial record analysis, suspicious activity indicators, lawful investigation and anti-money-laundering controls. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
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
  },
  {
    id: 'CRIM-203',
    title: 'Criminal Law, Evidence and Courtroom Practice',
    subtitle: 'Study offence elements, evidential reasoning, criminal procedure and fair trial practice.',
    category: 'Criminal Law & Legal Ethics',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Criminal Law and Evidence Scholar',
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on criminal law foundations, evidence principles, procedural safeguards, courtroom roles and reasoned legal analysis. Content remains in development pending research and editorial review.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'CSI-202',
    title: 'Forensic Photography and Scene Documentation',
    subtitle: 'Develop disciplined scene imaging, mapping, note-taking and documentation practices.',
    category: 'Crime Scene Investigation (CSI)',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '6 Weeks (6 Modules Planned)',
    durationHours: 24,
    prerequisites: ['CSI-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 6, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Scene Documentation Scholar',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on photographic sequences, scale, orientation, scene mapping, image integrity and documentation quality. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FOR-402',
    title: 'Forensic Biology, DNA and Serology',
    subtitle: 'Understand biological evidence, laboratory workflows, interpretation limits and reporting.',
    category: 'Forensic Chemistry & DNA',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CSI-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Biology Scholar',
    coverImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on biological trace recognition, DNA concepts, serology, quality assurance, contamination prevention and cautious interpretation. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FOR-403',
    title: 'Forensic Chemistry and Toxicology',
    subtitle: 'Explore analytical chemistry, toxicology reports, screening and confirmatory testing.',
    category: 'Forensic Chemistry & DNA',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['FOR-402 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Forensic Chemistry Scholar',
    coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on analytical methods, toxicological interpretation, uncertainty, laboratory controls and expert reporting. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'PSY-301',
    title: 'Criminal Psychology and Behavioural Analysis',
    subtitle: 'Examine behavioural theories and investigative hypotheses without unsupported profiling.',
    category: 'Criminal Psychology & Profiling',
    level: 'Intermediate Field',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 30,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Behavioural Analysis Scholar',
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on psychological theories, behavioural evidence, investigative interviewing, bias and the limits of offender profiling. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'OSINT-401',
    title: 'Open-Source Intelligence and Digital Investigations',
    subtitle: 'Learn lawful public-source collection, provenance, verification and analytical reporting.',
    category: 'Cyber Forensics & OSINT',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CYBER-301 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Open-Source Intelligence Scholar',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on lawful open-source research, source provenance, verification, link analysis, privacy and cautious attribution. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  },
  {
    id: 'FIN-401',
    title: 'Financial Crime, Fraud and Anti-Money Laundering',
    subtitle: 'Study fraud indicators, financial records, investigative methods and compliance frameworks.',
    category: 'Criminology & Criminal Justice',
    level: 'Senior Specialist',
    instructor: FARAH_INSTRUCTOR,
    duration: '8 Weeks (8 Modules Planned)',
    durationHours: 32,
    prerequisites: ['CRIM-101 recommended'],
    courseFee: 3000, certificateFee: 2000, totalModules: 8, enrolledCount: 0, rating: 0,
    badgeEarned: 'Financial Crime Investigation Scholar',
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    description: 'A planned course on fraud typologies, financial record analysis, suspicious activity indicators, lawful investigation and anti-money-laundering controls. Content remains in development.',
    progressPercent: 0, isEnrolled: false, modules: []
  }
];
