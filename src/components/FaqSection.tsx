import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Shield, 
  BookOpen, 
  CreditCard, 
  Award, 
  UserCheck, 
  Wrench,
  Sparkles,
  Info
} from 'lucide-react';

export type FaqCategory = 
  | 'all'
  | 'General Academy Information'
  | 'Registration & Enrollment'
  | 'Training Programs'
  | 'Payment Information'
  | 'Assessments'
  | 'Certificates'
  | 'Technical Support';

interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  // General Academy Information
  {
    id: 'faq-gen-1',
    category: 'General Academy Information',
    question: 'What is CRIMIVEX Academy?',
    answer: 'CRIMIVEX Academy is an independent, unregistered educational initiative in development. Its prototype contains self-paced learning materials in criminology, criminal justice, forensic science and cybersecurity. It is not an accredited institution, forensic laboratory or operational training provider.'
  },
  {
    id: 'faq-gen-2',
    category: 'General Academy Information',
    question: 'Is CRIMIVEX Academy a university or government institution?',
    answer: 'No. CRIMIVEX Academy is independent and unregistered. It is not a university, government institution or accredited education provider. It does not award government-accredited qualifications, and no certificate registry or issuance service is connected.'
  },
  {
    id: 'faq-gen-3',
    category: 'General Academy Information',
    question: 'Who is the Founder and Lead Instructor?',
    answer: 'CRIMIVEX Academy was founded by Farah Abdi Hassan, who serves as Founder and Curriculum Director. The learning materials are being developed and reviewed; this description does not claim professional accreditation or subject-matter certification across every discipline.'
  },

  // Registration & Enrollment
  {
    id: 'faq-reg-1',
    category: 'Registration & Enrollment',
    question: 'How do I create a Learner Account and enroll?',
    answer: 'New learner registration and application intake are currently paused. This prototype does not create a permanent learner account or provide immediate course access. Do not submit identity documents or sensitive personal information through the site.'
  },
  {
    id: 'faq-reg-2',
    category: 'Registration & Enrollment',
    question: 'Who can request financial assistance?',
    answer: 'Financial-assistance intake is paused. No applications are currently accepted and no sponsorship or fee waiver is being offered. Do not upload or send sensitive documents through this prototype.'
  },

  // Training Programs
  {
    id: 'faq-prog-1',
    category: 'Training Programs',
    question: 'What training programs are offered at CRIMIVEX Academy?',
    answer: 'The current prototype catalogue contains six course records: CRIM-101 Introduction to Criminology and Criminal Justice; CSI-101 Crime Scene Investigation Fundamentals; CYBER-301 Cybersecurity Bootcamp; CYBER-302 Threat Intelligence & Cyber Reconnaissance; FOR-401 Digital Forensics & Incident Response; and CRIM-202 Victimology & Support Systems. Course content remains subject to academic review.'
  },
  {
    id: 'faq-prog-2',
    category: 'Training Programs',
    question: 'How are lessons delivered?',
    answer: 'Lessons use structured reading content, knowledge checks and selected interactive educational simulations. Simulation outputs are synthetic and are not real forensic findings. Downloadable handbooks and operational practical training are not offered by this prototype.'
  },

  // Payment Information
  {
    id: 'faq-pay-1',
    category: 'Payment Information',
    question: 'What are the training program fees?',
    answer: 'Registration and course intake are paused. Course fees are not published, payment is disabled, and no certificate issuance service is connected. Do not send payment through this prototype.'
  },
  {
    id: 'faq-pay-2',
    category: 'Payment Information',
    question: 'What payment methods are supported?',
    answer: 'No payment method is currently connected. Do not send money to a Paybill, Till number, bank account or personal number based on older prototype materials. Payment processing, receipt verification and instant access activation are unavailable.'
  },

  // Assessments
  {
    id: 'faq-ass-1',
    category: 'Assessments',
    question: 'How are Knowledge Assessments evaluated?',
    answer: 'Some lessons include multiple-choice knowledge checks. Their educational feedback is part of the prototype and does not establish professional competence or a formal qualification. Course-level pass criteria have not been independently validated for release.'
  },
  {
    id: 'faq-ass-2',
    category: 'Assessments',
    question: 'Can I retake an assessment if I do not achieve a passing score?',
    answer: 'Some knowledge checks may be attempted again within the prototype. Progress is session-only, and no formal assessment-attempt policy or accredited examination service is provided.'
  },

  // Certificates
  {
    id: 'faq-cert-1',
    category: 'Certificates',
    question: 'How do I verify a CRIMIVEX Professional Certificate?',
    answer: 'No certificates are currently issued and no certificate registry is connected. The verification page cannot authenticate a CRIMIVEX credential or provide an official verification result.'
  },
  {
    id: 'faq-cert-2',
    category: 'Certificates',
    question: 'Are physical hardcopy certificates available?',
    answer: 'No digital or physical certificate service is available. The prototype does not issue downloadable certificates or dispatch printed credentials.'
  },

  // Technical Support
  {
    id: 'faq-tech-1',
    category: 'Technical Support',
    question: 'What should I do if I experience login or loading issues?',
    answer: 'Check your internet connection and reload the page. Password reset and a ticket-based technical-support service are not connected. For general project enquiries only, use the published contact email; do not send passwords, identity documents or sensitive evidence.'
  },
  {
    id: 'faq-tech-2',
    category: 'Technical Support',
    question: 'Can I access CRIMIVEX Academy on my smartphone?',
    answer: 'You can open the current website in a smartphone browser. Mobile and desktop acceptance testing is still pending; no official Android APK or iOS app is currently published.'
  }
];

export const FaqSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('faq-gen-1');

  const categories: { id: FaqCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Categories', icon: <HelpCircle className="w-3.5 h-3.5" /> },
    { id: 'General Academy Information', label: 'General Info', icon: <Shield className="w-3.5 h-3.5" /> },
    { id: 'Registration & Enrollment', label: 'Registration & Account', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'Training Programs', label: 'Training Programs', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'Payment Information', label: 'Fees & Payments', icon: <CreditCard className="w-3.5 h-3.5" /> },
    { id: 'Assessments', label: 'Assessments', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'Certificates', label: 'Certificates', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'Technical Support', label: 'Tech Support', icon: <Wrench className="w-3.5 h-3.5" /> },
  ];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6 font-mono text-xs text-left">
      
      {/* Header Banner */}
      <div className="bg-[#111111] border border-cyan-500/40 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>CRIMIVEX ACADEMY KNOWLEDGE BASE</span>
            </div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS (FAQ)
            </h2>
            <p className="text-slate-400 text-[11px] mt-1">
              Find current information about the prototype, course catalogue, paused admissions, assessments, credential status and technical limitations.
            </p>
          </div>

          <div className="bg-zinc-950 p-3 border border-slate-800 text-right">
            <span className="text-slate-500 text-[10px] block uppercase">PROJECT ENQUIRIES</span>
            <span className="text-cyan-400 font-bold text-xs block">farahbata116@gmail.com</span>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQ questions, fees, certificates, or technical topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-slate-700 text-white pl-10 pr-4 py-3 text-xs outline-none focus:border-cyan-500 transition"
          />
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 font-bold uppercase text-[11px] transition flex items-center space-x-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'bg-zinc-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Accordion FAQ Items */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="bg-[#111111] p-8 border border-slate-800 text-center text-slate-400">
            <Info className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
            <p className="font-bold text-white uppercase">NO MATCHING FAQ RESULTS FOUND</p>
            <p className="text-[11px] mt-1">Try adjusting your search keywords or switching category filters.</p>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div 
                key={item.id} 
                className={`border transition ${
                  isExpanded ? 'bg-[#111111] border-cyan-500/50' : 'bg-zinc-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => toggleExpand(item.id)}
                  className="w-full text-left p-4 flex items-center justify-between gap-4 font-bold text-white"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-cyan-400 font-black text-xs shrink-0">Q:</span>
                    <span className="text-xs uppercase leading-snug">{item.question}</span>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <span className="hidden sm:inline-block text-[10px] text-slate-500 uppercase px-2 py-0.5 bg-zinc-900 border border-slate-800">
                      {item.category}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-800 text-slate-300 text-[11px] leading-relaxed">
                    <p className="bg-zinc-950 p-3 border border-slate-800/80 text-slate-200">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
