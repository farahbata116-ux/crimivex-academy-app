import React, { useMemo, useState } from 'react';
import {
  HelpCircle, Search, ChevronDown, ChevronUp, Shield, BookOpen, CreditCard,
  Award, UserCheck, Wrench, FlaskConical, Users, Building2, LibraryBig,
  GraduationCap, Globe, FileCheck, MessageCircle, Info
} from 'lucide-react';

type Category =
  | 'About the Academy'
  | 'Courses & Admissions'
  | 'Learning & Tutors'
  | 'Virtual Forensic Laboratories'
  | 'Assessment & Certificates'
  | 'Individual Membership'
  | 'Institutional Membership'
  | 'Partnerships & Research'
  | 'Publishing'
  | 'Technology, Privacy & Safety'
  | 'Fees, Support & Opportunities';

interface FaqItem {
  id: string;
  category: Category;
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  // About the Academy
  { id: 'about-01', category: 'About the Academy', question: 'What is CRIMIVEX Academy?', answer: 'CRIMIVEX Academy is an independent educational initiative focused on criminology, criminal justice, forensic science, criminal investigation, digital forensics and research education. Its aim is to provide structured, accessible learning and simulated practical education.' },
  { id: 'about-02', category: 'About the Academy', question: 'Where does CRIMIVEX Academy operate from?', answer: 'CRIMIVEX Academy was founded in Kenya and is designed for online educational access in Kenya, across Africa and internationally. It should not be understood as operating a physical forensic laboratory or campus.' },
  { id: 'about-03', category: 'About the Academy', question: 'Is CRIMIVEX Academy a university or degree-awarding institution?', answer: 'No. CRIMIVEX Academy is an independent educational initiative. It is not an accredited university and does not award university degrees. Any regulatory registration or accreditation will only be claimed if formally granted and independently verifiable.' },
  { id: 'about-04', category: 'About the Academy', question: 'Is CRIMIVEX Academy a government forensic laboratory or law-enforcement agency?', answer: 'No. The Academy is not a government forensic laboratory, police service, prosecution authority or law-enforcement agency. Its practical learning activities are educational simulations.' },
  { id: 'about-05', category: 'About the Academy', question: 'Who founded CRIMIVEX Academy?', answer: 'The Founder and Chief Administrator is Farah Abdi Hassan.' },
  { id: 'about-06', category: 'About the Academy', question: 'What does “Learn. Investigate. Lead.” mean?', answer: 'It expresses the Academy’s learning philosophy: build sound knowledge, develop careful investigative reasoning and become a responsible contributor to education, research and professional communities.' },
  { id: 'about-07', category: 'About the Academy', question: 'What makes CRIMIVEX Academy different?', answer: 'The Academy’s programme brings together foundational learning, practical forensic simulations and professional and research development. Its intended learning resources include tutor-led teaching, unit readings, virtual laboratories, assessments and publications. Availability varies by programme and published status.' },
  { id: 'about-08', category: 'About the Academy', question: 'What is the relationship between CRIMIVEX Academy and CRIMIVEX Technology?', answer: 'CRIMIVEX Academy is the education identity. CRIMIVEX Technology provides underlying technology infrastructure. They are distinct identities and should retain separate logos, branding and presentation.' },

  // Courses and admissions
  { id: 'admit-01', category: 'Courses & Admissions', question: 'Who can apply to study?', answer: 'The Academy aims to serve beginners, school leavers, college and university students, graduates, researchers and other interested learners. Specific age, entry and prerequisite requirements must be checked on the individual programme page.' },
  { id: 'admit-02', category: 'Courses & Admissions', question: 'Do I need previous forensic science knowledge?', answer: 'Not for a programme identified as beginner or introductory. The learning design starts with foundations and progresses to more advanced concepts. Some specialist courses may have prerequisites.' },
  { id: 'admit-03', category: 'Courses & Admissions', question: 'How do I register?', answer: 'Use the Academy account access or registration option on the website. Follow the current sign-up instructions, provide accurate information and complete any email or account verification requested by the platform.' },
  { id: 'admit-04', category: 'Courses & Admissions', question: 'Does creating an account mean I am enrolled in every course?', answer: 'No. Creating an account and enrolling in a course are separate steps. Check the course page for its availability, entry requirements, fees and enrolment instructions.' },
  { id: 'admit-05', category: 'Courses & Admissions', question: 'How do I enrol in a course?', answer: 'Choose a course that is open for enrolment, read its description, prerequisites, fees and terms, then follow the enrolment process shown on that course page. A course still marked as in development is not ready for enrolment.' },
  { id: 'admit-06', category: 'Courses & Admissions', question: 'How many courses does the Academy plan to offer?', answer: 'The Academy’s development programme includes 13 courses. The live catalogue should be used to distinguish courses currently available from those still being developed or reviewed.' },
  { id: 'admit-07', category: 'Courses & Admissions', question: 'Can international learners apply?', answer: 'The Academy is designed for online access beyond Kenya. International applicants should check course eligibility, time-zone arrangements, payment availability and any applicable local requirements before enrolling.' },
  { id: 'admit-08', category: 'Courses & Admissions', question: 'Can I change my course after enrolling?', answer: 'Course transfers or changes depend on the applicable enrolment and refund policy. Contact Academy support before making another payment or submitting a duplicate application.' },

  // Learning and tutors
  { id: 'learn-01', category: 'Learning & Tutors', question: 'How are courses organised?', answer: 'The intended academic structure is courses, modules, units and detailed lessons, with learning outcomes, explanations, key terminology, reading resources, teaching media, learning activities and assessments.' },
  { id: 'learn-02', category: 'Learning & Tutors', question: 'How should I use the unit PDF and tutor video together?', answer: 'The tutor video should teach the same unit as the accompanying PDF. Follow the reading alongside the video, use its chapter markers and transcript where provided, make notes and complete the unit activities. Only materials actually published for a lesson should be treated as available.' },
  { id: 'learn-03', category: 'Learning & Tutors', question: 'Are tutor videos available for every lesson?', answer: 'The Academy is developing a consistent tutor-video and unit-reading system. A video is available only when an approved recording has been published for that specific lesson. A script or planned recording is not a published video.' },
  { id: 'learn-04', category: 'Learning & Tutors', question: 'Are PDF textbooks and reading materials provided?', answer: 'PDF readings and publications form part of the Academy’s learning model. Check each course unit for the actual published document, version and availability. A planned or draft publication should not be described as a released textbook.' },
  { id: 'learn-05', category: 'Learning & Tutors', question: 'Can I study at my own pace?', answer: 'The permitted study schedule depends on the course. Check its published duration, access period, deadlines and assessment arrangements before enrolling.' },
  { id: 'learn-06', category: 'Learning & Tutors', question: 'Can I ask tutors questions?', answer: 'The Academy’s learning model includes instructor guidance and academic discussion. The support channels and response arrangements available for a particular course should be stated on its course page.' },
  { id: 'learn-07', category: 'Learning & Tutors', question: 'Are discussion forums and student communities part of the Academy?', answer: 'Academic discussion and student community features are part of the Academy’s intended learning environment. Use only forums or groups that are visibly available and moderated on the platform.' },
  { id: 'learn-08', category: 'Learning & Tutors', question: 'Can I download or print learning materials?', answer: 'Download and print permissions depend on the individual resource’s access settings and copyright or licence conditions. Do not redistribute Academy materials without permission.' },
  { id: 'learn-09', category: 'Learning & Tutors', question: 'What if I need accessible learning materials?', answer: 'The Academy’s design priorities include mobile-friendly layouts, readable documents, captions or transcripts where available, keyboard access and alternative ways to engage with learning content. Report any accessibility barrier through the official support channel.' },

  // Virtual labs
  { id: 'lab-01', category: 'Virtual Forensic Laboratories', question: 'What are CRIMIVEX virtual forensic laboratories?', answer: 'They are online educational environments for learning forensic disciplines, scientific principles, instruments, documentation and investigative reasoning through guided demonstrations and fictional simulations. They are not operational forensic testing facilities.' },
  { id: 'lab-02', category: 'Virtual Forensic Laboratories', question: 'How many forensic laboratories are in the Academy programme?', answer: 'The Academy programme specifies 12 specialised virtual forensic laboratories. The live platform should identify which laboratories and learning materials are currently available.' },
  { id: 'lab-03', category: 'Virtual Forensic Laboratories', question: 'What will I learn before attempting a practical exercise?', answer: 'Students should first learn the purpose of the discipline, scientific foundations, terminology, apparatus and labelled parts, measurement concepts, methods, safety, limitations and documentation requirements.' },
  { id: 'lab-04', category: 'Virtual Forensic Laboratories', question: 'How many practical exercises are planned for each laboratory?', answer: 'Each laboratory is designed to include exactly three progressive fictional practical exercises: orientation, guided examination or measurement, and an independent synthetic case and report.' },
  { id: 'lab-05', category: 'Virtual Forensic Laboratories', question: 'Do I need to own forensic laboratory equipment?', answer: 'The Academy’s virtual practical activities are designed for online simulation. Any optional household or demonstration materials must be explicitly identified in the activity instructions. Do not purchase or handle hazardous materials for a simulation.' },
  { id: 'lab-06', category: 'Virtual Forensic Laboratories', question: 'Will I learn how to use forensic instruments?', answer: 'The intended equipment library teaches instrument names, functions, scientific principles, labelled parts, measurement concepts, safe-use considerations, limitations, maintenance concepts and documentation. Specific equipment specifications and models must be verified against reliable sources.' },
  { id: 'lab-07', category: 'Virtual Forensic Laboratories', question: 'Can I submit real crime-scene evidence or confidential case files?', answer: 'No. Do not upload real evidence, confidential investigations, personal data about victims or suspects, biological samples, restricted records or other sensitive case information. Use only fictional or explicitly authorised training material.' },
  { id: 'lab-08', category: 'Virtual Forensic Laboratories', question: 'Do virtual practical exercises prove that I am competent to conduct real forensic examinations?', answer: 'No. Simulations support learning but do not establish operational competence, professional authorisation, laboratory proficiency or legal admissibility. Real forensic work requires appropriate qualifications, supervision, validated methods, facilities and quality systems.' },
  { id: 'lab-09', category: 'Virtual Forensic Laboratories', question: 'Will the labs cover day and night, distance, time and environmental conditions?', answer: 'Relevant context such as date, time zone, lighting, day or night, indoor or outdoor setting, distance, weather and environmental measurements should be taught where scientifically relevant. Students must distinguish measured values from estimates and assumptions.' },

  // Assessment and certificates
  { id: 'assess-01', category: 'Assessment & Certificates', question: 'How are students assessed?', answer: 'Assessment may include knowledge checks, quizzes, assignments, research tasks, simulated practical submissions, reports and final examinations, depending on the course.' },
  { id: 'assess-02', category: 'Assessment & Certificates', question: 'What is the Academy pass mark?', answer: 'The Academy’s configured standard is 80% where that threshold is specified for the course or assessment. The individual course assessment policy takes precedence if it states a different approved requirement.' },
  { id: 'assess-03', category: 'Assessment & Certificates', question: 'Can I retake an assessment?', answer: 'Retake limits, waiting periods and any additional requirements must be shown in the relevant course assessment rules. Do not assume unlimited attempts unless the course explicitly says so.' },
  { id: 'assess-04', category: 'Assessment & Certificates', question: 'Will I receive feedback on practical work?', answer: 'The intended practical assessment model includes published criteria or rubrics, instructor or examiner feedback, opportunities to correct misunderstandings and a learning debrief. Availability depends on the assessment workflow in the relevant course.' },
  { id: 'assess-05', category: 'Assessment & Certificates', question: 'Does the Academy issue course-completion certificates?', answer: 'Certificates are intended to be issued only when the course’s required learning and assessment conditions have been completed and verified. Check the live course and certificate service for current availability.' },
  { id: 'assess-06', category: 'Assessment & Certificates', question: 'Are Academy certificates degrees or professional licences?', answer: 'No. An Academy course-completion certificate is an educational record. It is not a university degree, statutory professional licence, forensic practitioner accreditation or guarantee of employment.' },
  { id: 'assess-07', category: 'Assessment & Certificates', question: 'Can employers or institutions verify a certificate?', answer: 'Use the Academy’s certificate verification page if the relevant certificate record is available there. Do not assume that every historical or draft certificate has a live public verification record.' },
  { id: 'assess-08', category: 'Assessment & Certificates', question: 'What should I do if my certificate details are incorrect?', answer: 'Contact Academy support with the certificate reference and a clear description of the error. Do not publish identity documents or sensitive personal information in a public forum.' },
  { id: 'assess-09', category: 'Assessment & Certificates', question: 'Can I claim professional expertise after completing a course?', answer: 'A course can demonstrate completion of specified learning, but it does not by itself establish professional competence, authorisation or experience. Describe the course and certificate accurately.' },

  // Individual membership
  { id: 'member-01', category: 'Individual Membership', question: 'What is CRIMIVEX Academy individual membership?', answer: 'It is a proposed Academy community membership programme for eligible learners, researchers, educators and other individuals. Its final categories, benefits, fees and application rules must be formally approved and published before applications open.' },
  { id: 'member-02', category: 'Individual Membership', question: 'Who may apply for individual membership?', answer: 'Proposed applicant groups include students, beginners, graduates, researchers, educators and eligible professionals. Requirements will vary by membership class, and beginner membership should not require advanced qualifications.' },
  { id: 'member-03', category: 'Individual Membership', question: 'What membership categories are proposed?', answer: 'The proposed categories are Student, Associate, Full, Professional and Research Membership. Fellowship and Honorary Fellowship are special distinctions requiring separate criteria and review.' },
  { id: 'member-04', category: 'Individual Membership', question: 'How will I apply for membership?', answer: 'The planned process is to review the membership guide, create an applicant account, select a category, complete the application, provide category-appropriate evidence, accept the membership rules and submit for review. Applications are not approved automatically.' },
  { id: 'member-05', category: 'Individual Membership', question: 'Will I receive a membership ID, badge and certificate?', answer: 'Approved members are intended to receive a unique membership reference and the credentials applicable to their category. An ID, badge or certificate must not be represented as issued until it has actually been generated and recorded.' },
  { id: 'member-06', category: 'Individual Membership', question: 'Is membership the same as completing a course?', answer: 'No. Membership, course enrolment, course completion, academic qualifications and professional licences are separate records with different eligibility requirements.' },
  { id: 'member-07', category: 'Individual Membership', question: 'Does membership make me a forensic expert or licensed practitioner?', answer: 'No. Academy membership is a community affiliation and recognition under Academy policy. It does not grant a statutory licence, professional registration or authority to conduct forensic casework.' },
  { id: 'member-08', category: 'Individual Membership', question: 'How long will membership last and how will renewal work?', answer: 'Membership periods and renewal rules are proposed policy matters. The final approved category policy and the member’s issued credential will state the applicable start date, expiry date and renewal process.' },
  { id: 'member-09', category: 'Individual Membership', question: 'How can I become an Academy Ambassador?', answer: 'The Academy intends to establish an ambassador appointment programme with published eligibility, responsibilities, term limits, conduct requirements and approval procedures. An application or nomination does not guarantee appointment.' },
  { id: 'member-10', category: 'Individual Membership', question: 'Can I appeal a membership decision?', answer: 'The proposed membership framework includes a reasoned decision and a fair reconsideration or appeals route. The final procedure and submission deadlines must be published before the programme opens.' },

  // Institutional membership
  { id: 'inst-01', category: 'Institutional Membership', question: 'Can an organisation become a CRIMIVEX Academy member?', answer: 'The Academy is developing a separate institutional membership programme for eligible schools, colleges, universities, research centres, NGOs, professional bodies and other organisations. It is distinct from individual membership.' },
  { id: 'inst-02', category: 'Institutional Membership', question: 'How does an organisation apply?', answer: 'The proposed process requires an authorised representative, the organisation’s legal name and country, registration or establishment evidence where applicable, an organisational profile, contact details, intended membership category and supporting documents.' },
  { id: 'inst-03', category: 'Institutional Membership', question: 'What institutional membership grades are proposed?', answer: 'Proposed classes include Associate, Educational, Academic, Research, Professional and International Institutional Membership. Final titles and eligibility criteria require formal approval.' },
  { id: 'inst-04', category: 'Institutional Membership', question: 'What does an institutional member receive?', answer: 'Benefits will be defined in the approved institutional policy and may include an institutional membership record, certificate, verification reference, designated representative access and participation in eligible Academy activities.' },
  { id: 'inst-05', category: 'Institutional Membership', question: 'Does institutional membership mean the organisation is an Academy partner?', answer: 'No. Institutional membership and a formal partnership are different relationships. A partnership requires a separately reviewed scope and written authorisation.' },
  { id: 'inst-06', category: 'Institutional Membership', question: 'Can an institutional member use the CRIMIVEX Academy logo?', answer: 'Only where the Academy has given written permission and specified the permitted use. Membership alone does not grant unrestricted logo, name or endorsement rights.' },
  { id: 'inst-07', category: 'Institutional Membership', question: 'Can an institution nominate students or representatives?', answer: 'The proposed institutional programme may allow designated representatives and nominations for eligible activities. Any nomination or access privilege will be subject to the final policy and programme capacity.' },

  // Partnerships and research
  { id: 'research-01', category: 'Partnerships & Research', question: 'How can an organisation propose a partnership?', answer: 'An organisation may submit a written proposal identifying its legal identity, authorised contact, objectives, proposed activities, responsibilities, resources, duration and expected outcomes. The Academy must complete due diligence and approve a written agreement before announcing an active partnership.' },
  { id: 'research-02', category: 'Partnerships & Research', question: 'What is the difference between a partnership and institutional membership?', answer: 'Membership provides the rights and benefits defined by a membership policy. A partnership is a separate collaboration with agreed deliverables, responsibilities, permissions and duration. Neither automatically creates the other.' },
  { id: 'research-03', category: 'Partnerships & Research', question: 'Can students submit research proposals?', answer: 'The Academy intends to support research development. Any proposal involving human participants, personal data, confidential records or sensitive topics must follow applicable ethics, consent, data protection and review requirements.' },
  { id: 'research-04', category: 'Partnerships & Research', question: 'Can I join an Academy research group?', answer: 'Research groups and participation opportunities should be announced when they are established, with their subject area, eligibility, supervision, expected contribution and application procedure clearly stated.' },
  { id: 'research-05', category: 'Partnerships & Research', question: 'Does the Academy guarantee publication of submitted research?', answer: 'No. Submissions are subject to editorial scope, quality review, originality, ethical requirements, available capacity and the applicable publication policy. Submission does not guarantee acceptance.' },
  { id: 'research-06', category: 'Partnerships & Research', question: 'Can external specialists review Academy materials?', answer: 'The Academy may invite suitably qualified specialists to review materials. Their identity, qualifications, consent, role and review scope must be verified before public acknowledgement.' },

  // Publishing
  { id: 'publish-01', category: 'Publishing', question: 'What is CRIMIVEX Publisher?', answer: 'CRIMIVEX Publisher is the Academy’s designated publishing channel for its textbooks, laboratory books, practical guides, workbooks, instructor materials, equipment manuals and research publications.' },
  { id: 'publish-02', category: 'Publishing', question: 'Are drafts in the repository considered published books?', answer: 'No. A draft, blueprint, catalogue entry or development file is not a formally published book. A publication should be labelled published only after editorial approval, production, rights checks and formal release.' },
  { id: 'publish-03', category: 'Publishing', question: 'Can I submit a manuscript to CRIMIVEX Publisher?', answer: 'External submission opportunities and author requirements will be announced through the Publisher when the relevant submission route is open. Authors must follow editorial, originality, attribution, permissions and research ethics rules.' },
  { id: 'publish-04', category: 'Publishing', question: 'Does an ISBN mean a book is academically approved?', answer: 'No. An ISBN identifies a publication edition. It does not certify scientific accuracy, peer review, accreditation or academic endorsement.' },

  // Technology, privacy and safety
  { id: 'tech-01', category: 'Technology, Privacy & Safety', question: 'Can I access the Academy on a smartphone?', answer: 'The Academy is designed with mobile access in mind. Actual performance depends on the device, browser, connectivity and the availability of each feature.' },
  { id: 'tech-02', category: 'Technology, Privacy & Safety', question: 'What is VERITAS AI?', answer: 'VERITAS AI is the Academy’s planned learning-support assistant for explanations and formative feedback. AI output may be incomplete or incorrect and must be checked against course materials and qualified human guidance. It does not make final professional or forensic determinations.' },
  { id: 'tech-03', category: 'Technology, Privacy & Safety', question: 'What is the Evidence Ledger?', answer: 'The Evidence Ledger is an educational simulation for learning evidence records, integrity concepts and chain-of-custody documentation. It is not an official evidence repository and must not be used to store real case material.' },
  { id: 'tech-04', category: 'Technology, Privacy & Safety', question: 'What information should I never upload?', answer: 'Do not upload passwords, payment card details, real case files, confidential law-enforcement information, victim or suspect personal data, unconsented images, biological samples or other restricted information.' },
  { id: 'tech-05', category: 'Technology, Privacy & Safety', question: 'How does the Academy protect personal information?', answer: 'The Academy should collect only information needed for its services, restrict access by role and apply appropriate security and retention controls. Read the current Privacy Notice for the actual data practices and contact the Academy through its published privacy channel for data requests.' },
  { id: 'tech-06', category: 'Technology, Privacy & Safety', question: 'What should I do if I cannot sign in?', answer: 'Check your internet connection, confirm that you are using the correct account email and use the account recovery option if available. If the issue continues, contact the Academy through its published support email or contact form. Never send your password.' },
  { id: 'tech-07', category: 'Technology, Privacy & Safety', question: 'How do I report a security or privacy concern?', answer: 'Use the official contact channel and describe the issue without including passwords, access tokens or unnecessary personal data. For a suspected account compromise, change your password through the official account process where possible.' },
  { id: 'tech-08', category: 'Technology, Privacy & Safety', question: 'Can I share my account with another person?', answer: 'No. Keep your login credentials private. Shared accounts make it difficult to protect personal information, maintain accurate assessment records and verify individual participation.' },

  // Fees and opportunities
  { id: 'fees-01', category: 'Fees, Support & Opportunities', question: 'Is creating an Academy account free?', answer: 'Check the current registration page for the applicable account terms. Course tuition, certificate processing and optional services may have separate charges.' },
  { id: 'fees-02', category: 'Fees, Support & Opportunities', question: 'How much does a course cost?', answer: 'Fees vary by programme and must be confirmed on the individual course page before enrolment. The website has displayed a standard tuition reference of KSh 3,000 and certificate processing reference of KSh 2,000 in some materials; applicants should rely on the current course checkout and written fee terms, not an old advertisement.' },
  { id: 'fees-03', category: 'Fees, Support & Opportunities', question: 'Which payment methods are accepted?', answer: 'Use only the payment methods and official payment instructions shown in the current Academy checkout or an authorised written invoice. Do not send money to personal numbers or accounts based on an unsolicited message.' },
  { id: 'fees-04', category: 'Fees, Support & Opportunities', question: 'Can I request financial assistance?', answer: 'Eligible learners may request consideration for available assistance or sponsorship. Every request is subject to eligibility review, available funding and written confirmation. Applying does not guarantee approval or a fee waiver.' },
  { id: 'fees-05', category: 'Fees, Support & Opportunities', question: 'Are scholarships or sponsored places guaranteed?', answer: 'No. Any scholarship, sponsorship or limited-place campaign is subject to its published criteria, available funding, verification and a formal decision. Do not treat an application acknowledgement as an award.' },
  { id: 'fees-06', category: 'Fees, Support & Opportunities', question: 'How can I become an Academy tutor or examiner?', answer: 'When opportunities are open, applicants may submit an expression of interest with their relevant qualifications, experience, subject expertise and references where required. Appointment is subject to verification, role requirements and authorised approval.' },
  { id: 'fees-07', category: 'Fees, Support & Opportunities', question: 'How can I volunteer or become an ambassador?', answer: 'Volunteer and ambassador opportunities should be announced with eligibility, responsibilities, term, conduct requirements and application or nomination instructions. Do not claim an appointment until written approval has been issued.' },
  { id: 'fees-08', category: 'Fees, Support & Opportunities', question: 'How can I contact CRIMIVEX Academy?', answer: 'Use the contact form or the official email displayed on the Academy website. The currently designated Academy contact email is farahbata116@gmail.com. Do not rely on unverified telephone numbers or unofficial social media accounts.' },
  { id: 'fees-09', category: 'Fees, Support & Opportunities', question: 'How can I find official Academy announcements?', answer: 'Use the Academy website and social media accounts linked directly from its official website. Confirm that a page is genuinely controlled by the Academy before sharing personal information or responding to payment requests.' },
];

const CATEGORY_META: { id: Category; label: string; icon: React.ReactNode }[] = [
  { id: 'About the Academy', label: 'About', icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 'Courses & Admissions', label: 'Courses & Admissions', icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { id: 'Learning & Tutors', label: 'Learning & Tutors', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { id: 'Virtual Forensic Laboratories', label: 'Virtual Labs', icon: <FlaskConical className="w-3.5 h-3.5" /> },
  { id: 'Assessment & Certificates', label: 'Assessments & Certificates', icon: <Award className="w-3.5 h-3.5" /> },
  { id: 'Individual Membership', label: 'Individual Membership', icon: <Users className="w-3.5 h-3.5" /> },
  { id: 'Institutional Membership', label: 'Institutional Membership', icon: <Building2 className="w-3.5 h-3.5" /> },
  { id: 'Partnerships & Research', label: 'Partnerships & Research', icon: <Globe className="w-3.5 h-3.5" /> },
  { id: 'Publishing', label: 'Publishing', icon: <LibraryBig className="w-3.5 h-3.5" /> },
  { id: 'Technology, Privacy & Safety', label: 'Technology & Privacy', icon: <Wrench className="w-3.5 h-3.5" /> },
  { id: 'Fees, Support & Opportunities', label: 'Fees & Support', icon: <CreditCard className="w-3.5 h-3.5" /> },
];

export const FaqSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FAQ_DATA.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = !query || [item.question, item.answer, item.category].some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const counts = useMemo(() => CATEGORY_META.map((category) => ({
    ...category,
    count: FAQ_DATA.filter((item) => item.category === category.id).length,
  })), []);

  return (
    <section className="space-y-6 text-left" aria-labelledby="crimivex-faq-title">
      <div className="bg-white border border-[#009EDB]/30 shadow-sm p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[#009EDB] text-xs font-bold uppercase tracking-widest mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>CRIMIVEX ACADEMY KNOWLEDGE CENTRE</span>
            </div>
            <h2 id="crimivex-faq-title" className="text-2xl sm:text-3xl font-black text-[#222222] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Clear information for learners, members, researchers, tutors and organisations. Answers distinguish current services from programmes still being developed.
            </p>
          </div>
          <div className="bg-[#E5E7EB] border border-[#009EDB]/20 p-3 min-w-[190px]">
            <span className="text-slate-600 text-[10px] block uppercase font-bold tracking-wider">Questions in this guide</span>
            <span className="text-2xl font-black text-[#009EDB]">{FAQ_DATA.length}</span>
            <span className="text-slate-600 text-xs block">Across {CATEGORY_META.length} categories</span>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="search"
            aria-label="Search frequently asked questions"
            placeholder="Search courses, membership, laboratories, fees, certificates..."
            value={searchQuery}
            onChange={(event) => { setSearchQuery(event.target.value); setExpandedId(null); }}
            className="w-full bg-white border border-slate-300 text-slate-900 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009EDB] focus:ring-2 focus:ring-[#009EDB]/15 transition"
          />
        </div>

        <div className="flex flex-wrap gap-2" aria-label="FAQ categories">
          <button
            type="button"
            onClick={() => { setSelectedCategory('all'); setExpandedId(null); }}
            aria-pressed={selectedCategory === 'all'}
            className={`px-3 py-2 text-xs font-bold uppercase tracking-wide border transition ${selectedCategory === 'all' ? 'bg-[#009EDB] text-white border-[#009EDB]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#009EDB]'}`}
          >
            All questions ({FAQ_DATA.length})
          </button>
          {counts.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => { setSelectedCategory(category.id); setExpandedId(null); }}
              aria-pressed={selectedCategory === category.id}
              className={`px-3 py-2 text-xs font-bold border flex items-center gap-1.5 transition ${selectedCategory === category.id ? 'bg-[#009EDB] text-white border-[#009EDB]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#009EDB]'}`}
            >
              {category.icon}
              <span>{category.label} ({category.count})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-600" aria-live="polite">
          Showing <strong>{filteredFaqs.length}</strong> of {FAQ_DATA.length} questions
        </p>
        {expandedId && (
          <button type="button" onClick={() => setExpandedId(null)} className="text-xs font-bold text-[#009EDB] hover:underline">
            Collapse answer
          </button>
        )}
      </div>

      <div className="space-y-2">
        {filteredFaqs.length === 0 ? (
          <div className="bg-[#E5E7EB] border border-slate-300 p-8 text-center">
            <Info className="w-8 h-8 text-[#009EDB] mx-auto mb-2" />
            <p className="font-bold text-[#222222]">No matching questions found</p>
            <p className="text-sm text-slate-600 mt-1">Try a different keyword or select another category.</p>
          </div>
        ) : filteredFaqs.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <article key={item.id} className={`border transition ${isExpanded ? 'bg-white border-[#009EDB] shadow-sm' : 'bg-white border-slate-200 hover:border-[#009EDB]/60'}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`answer-${item.id}`}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full text-left p-4 flex items-center justify-between gap-4"
                >
                  <span className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-black text-sm shrink-0">Q</span>
                    <span className="text-sm font-semibold text-[#222222] leading-relaxed">{item.question}</span>
                  </span>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-[#009EDB] shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                </button>
              </h3>
              {isExpanded && (
                <div id={`answer-${item.id}`} className="px-4 pb-4 pl-11">
                  <div className="border-l-2 border-[#D4AF37] bg-[#E5E7EB]/60 p-4 text-sm text-slate-700 leading-relaxed">
                    {item.answer}
                  </div>
                  <p className="text-[10px] uppercase tracking-wide text-slate-500 mt-2">{item.category}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="bg-[#10365B] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
            <MessageCircle className="w-4 h-4" /> Still need assistance?
          </div>
          <p className="font-semibold mt-1">Contact the CRIMIVEX Academy support team.</p>
          <p className="text-xs text-slate-200 mt-1">For your security, never send passwords or confidential case evidence.</p>
        </div>
        <a href="mailto:farahbata116@gmail.com?subject=CRIMIVEX%20Academy%20FAQ%20Enquiry" className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#222222] font-bold text-xs uppercase tracking-wide px-5 py-3 hover:bg-[#FFD700] transition">
          <MessageCircle className="w-4 h-4" /> Email the Academy
        </a>
      </div>
      <p className="text-[11px] text-slate-500 leading-relaxed">
        Information note: Programme availability, fees, membership rules and service features can change. The current course page, approved policy, official notice or written confirmation takes precedence over general FAQ guidance. This FAQ is informational and does not create an admission, membership, partnership, scholarship or accreditation entitlement.
      </p>
    </section>
  );
};
