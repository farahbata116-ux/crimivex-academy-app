import React, { useState } from 'react';
import { 
  Shield, 
  BookOpen, 
  Award, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  CreditCard, 
  Share2, 
  Copy, 
  Mail, 
  FileText, 
  FlaskConical, 
  Lock, 
  Globe, 
  Check, 
  ChevronRight,
  AlertTriangle,
  Star,
  ExternalLink,
  Gift
} from 'lucide-react';
import { Course } from '../types';

interface PublicHomepageViewProps {
  courses: Course[];
  onNavigateTab: (tab: any) => void;
  onOpenRegister: () => void;
  onSelectCourseEnroll: (course: Course) => void;
  onSelectCourseAid: (course: Course) => void;
}

export const PublicHomepageView: React.FC<PublicHomepageViewProps> = ({
  courses,
  onNavigateTab,
  onOpenRegister,
  onSelectCourseEnroll,
  onSelectCourseAid
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [referralCode] = useState('CRIMIDEC26');
  const [copiedRef, setCopiedRef] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`${window.location.origin}/?promo=${referralCode}`);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 3000);
  };

  // Core 4 Featured Courses requested
  const featuredCourses = courses.slice(0, 4);

  return (
    <div className="space-y-12 animate-fadeIn text-left font-sans">
      
      {/* 1. December 2026 Campaign */}
      <div className="bg-gradient-to-r from-[#E5E7EB] via-white to-white border-2 border-[#009EDB]/60 p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono shadow-xl">
        <div className="space-y-2 text-slate-200">
          <span className="inline-block bg-[#009EDB] text-black px-3 py-1 font-black uppercase text-[10px] tracking-widest">
            DECEMBER 2026 • FIRST 10 ELIGIBLE LEARNERS
          </span>
          <h2 className="text-xl md:text-2xl text-slate-900 font-black uppercase">Training-fee sponsorship campaign</h2>
          <p className="text-slate-600 font-bold max-w-2xl">
            Apply using promotional code <strong className="text-[#009EDB]">CRIMIDEC26</strong> to be considered for 100% training-fee sponsorship. Limited to 10 eligible learners; applications are subject to review and confirmation.
          </p>
          <p className="text-[10px] text-slate-600">The code records campaign interest only. It does not guarantee approval, automatically waive fees, or cover certificate charges.</p>
        </div>
        <button
          onClick={onOpenRegister}
          className="bg-[#009EDB] hover:bg-[#008BC2] text-black font-black uppercase px-5 py-3 text-xs tracking-wider shrink-0 transition flex items-center space-x-2"
        >
          <span>APPLY WITH PROMO CODE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Hero Section */}
      <div className="bg-white border-2 border-[#009EDB]/40 p-8 md:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#009EDB]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-6">
          
          <div className="inline-flex items-center space-x-2 bg-[#E5E7EB] border border-[#009EDB]/40 px-3 py-1 font-mono text-xs text-[#009EDB] font-bold uppercase tracking-widest">
            <Shield className="w-4 h-4 text-[#009EDB] fill-cyan-950/50" />
            <span>CRIMIVEX ACADEMY • OFFICIAL ONLINE TRAINING PLATFORM</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-none">
            INDEPENDENT ONLINE EDUCATION IN <span className="text-[#009EDB]">CRIMINOLOGY</span> & <span className="text-[#009EDB]">FORENSICS</span>
          </h1>

          <p className="text-[#009EDB] font-mono text-sm md:text-base font-bold uppercase tracking-widest border-l-4 border-[#009EDB] pl-4 py-1">
            Criminology • Criminal Justice • Forensic Science • Cybersecurity
          </p>

          <p className="text-slate-600 font-mono text-xs md:text-sm leading-relaxed max-w-3xl">
            Welcome to <strong>CRIMIVEX Academy</strong>—an independent online professional training platform specializing in criminology, criminal justice, forensic science, and cybersecurity. Designed for aspiring legal scholars, forensic investigators, law enforcement officers, and cyber intelligence practitioners worldwide.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onOpenRegister}
              className="bg-[#009EDB] hover:bg-[#009EDB] text-black font-mono font-black text-xs md:text-sm uppercase tracking-wider px-8 py-4 shadow-[0_0_20px_rgba(0,229,255,0.4)] transition flex items-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>SUBMIT APPLICATION</span>
            </button>

            <button
              onClick={() => onNavigateTab('courses')}
              className="bg-[#E5E7EB] hover:bg-zinc-800 border-2 border-[#E5E7EB] hover:border-[#009EDB] text-slate-900 font-mono font-bold text-xs md:text-sm uppercase tracking-wider px-6 py-4 transition flex items-center space-x-2"
            >
              <BookOpen className="w-5 h-5 text-[#009EDB]" />
              <span>BROWSE TRAINING PROGRAMS</span>
            </button>

            <button
              onClick={() => onNavigateTab('verify-cert')}
              className="bg-[#E5E7EB] hover:bg-slate-900 border border-[#009EDB]/40 text-[#009EDB] font-mono font-bold text-xs uppercase tracking-wider px-5 py-4 transition flex items-center space-x-2"
            >
              <Award className="w-4 h-4" />
              <span>CERTIFICATE INFORMATION</span>
            </button>
          </div>

          <div className="pt-6 border-t border-[#E5E7EB] grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-600 text-[10px] block uppercase">ACADEMY MODEL</span>
              <span className="text-slate-900 font-black text-base">Online Learning Platform</span>
            </div>
            <div>
              <span className="text-slate-600 text-[10px] block uppercase">FOUNDER & INSTRUCTOR</span>
              <span className="text-[#009EDB] font-bold text-base">Farah Abdi Hassan</span>
            </div>
            <div>
              <span className="text-slate-600 text-[10px] block uppercase">CERTIFICATE STATUS</span>
              <span className="text-amber-700 font-black text-base">Registry Connected · Founder-Controlled Issuance</span>
            </div>
            <div>
              <span className="text-slate-600 text-[10px] block uppercase">LEARNING SUPPORT</span>
              <span className="text-[#009EDB] font-black text-base">Support Requests Reviewed</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. About CRIMIVEX Highlight Section */}
      <div className="bg-white border border-[#E5E7EB] p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
          <div>
            <span className="text-[#009EDB] font-mono text-xs font-bold uppercase tracking-widest block">
              INSTITUTIONAL OVERVIEW
            </span>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
              ABOUT CRIMIVEX ACADEMY
            </h2>
          </div>
          <button
            onClick={() => onNavigateTab('about')}
            className="text-xs font-mono font-bold text-[#009EDB] hover:text-slate-900 uppercase flex items-center space-x-1"
          >
            <span>LEARN MORE ABOUT FOUNDER</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs md:text-sm text-slate-600 font-mono leading-relaxed">
          CRIMIVEX Academy is positioned as an online professional training academy specializing in criminology, criminal justice, forensic science, and cybersecurity. Founded and led by <strong>Farah Abdi Hassan</strong>, CRIMIVEX delivers text-driven, self-paced learning modules, forensic learning simulations, and course-completion activities. Public certificate reference verification is available for records entered in the Academy issuer registry; awards remain subject to completion checks and Founder approval.
        </p>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-[#E5E7EB] p-4 border border-[#E5E7EB] space-y-2 font-mono text-xs">
            <div className="text-[#009EDB] font-bold flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>TEXT-BASED RIGOR</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              In-depth digital reading modules, criminal statutes, case law precedents, and comprehensive text quizzes.
            </p>
          </div>

          <div className="bg-[#E5E7EB] p-4 border border-[#E5E7EB] space-y-2 font-mono text-xs">
            <div className="text-emerald-400 font-bold flex items-center space-x-2">
              <Gift className="w-4 h-4" />
              <span>FINANCIAL ASSISTANCE</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Eligible learners may request financial assistance. All requests are subject to review, available funding and written confirmation; no waiver is guaranteed.
            </p>
          </div>

          <div className="bg-[#E5E7EB] p-4 border border-[#E5E7EB] space-y-2 font-mono text-xs">
            <div className="text-[#009EDB] font-bold flex items-center space-x-2">
              <FlaskConical className="w-4 h-4" />
              <span>FORENSIC LAB SIM</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Guided forensic simulations use synthetic training material and are not validated forensic examinations.
            </p>
          </div>

          <div className="bg-[#E5E7EB] p-4 border border-[#E5E7EB] space-y-2 font-mono text-xs">
            <div className="text-yellow-400 font-bold flex items-center space-x-2">
              <Award className="w-4 h-4" />
              <span>COURSE COMPLETION RECORDS</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              The issuer registry supports public certificate-reference checks. Only verified, Founder-approved awards appear as valid records; QR verification is not currently offered.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Featured Courses Showcase */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <span className="text-[#009EDB] font-mono text-xs font-bold uppercase tracking-widest block">
              ACADEMIC CURRICULUM CATALOG
            </span>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
              FEATURED COURSES SHOWCASE
            </h2>
          </div>
          <button
            onClick={() => onNavigateTab('courses')}
            className="bg-[#009EDB] hover:bg-[#009EDB] text-black font-mono font-black text-xs uppercase px-4 py-2 flex items-center space-x-1"
          >
            <span>VIEW ALL COURSES</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredCourses.map((course) => (
            <div 
              key={course.id}
              className="bg-white border border-[#E5E7EB] hover:border-[#009EDB] transition p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="bg-[#E5E7EB] border border-[#009EDB]/40 text-[#009EDB] font-bold px-2.5 py-0.5 uppercase text-[10px]">
                    {course.category}
                  </span>
                  <span className="text-slate-600 font-bold">{course.duration}</span>
                </div>

                <h3 className="text-xl font-black text-slate-900 uppercase leading-snug">
                  {course.title}
                </h3>

                <p className="text-xs text-slate-600 font-mono leading-relaxed line-clamp-3">
                  {course.description}
                </p>

                <div className="bg-[#E5E7EB] p-3 border border-[#E5E7EB] font-mono text-xs space-y-1">
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>Modules: <strong>{course.modules.length} published / {course.totalModules} planned</strong></span>
                    <span>Level: <strong>{course.level}</strong></span>
                  </div>
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>Assessment: <strong>Quizzes & Capstone Exam</strong></span>
                    <span>Instructor: <strong>{course.instructor.name}</strong></span>
                  </div>
                  <div className="pt-1 text-[#009EDB] font-bold text-[11px]">
                    Completion record: subject to Academy requirements; issued certificate references can be publicly checked
                  </div>
                  <div className="text-[10px] font-bold uppercase text-amber-700">
                    {course.modules.length === 0 ? 'Content in development — enrolment not open' : 'Learning materials published'}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <div>
                  <span className="text-slate-600 text-[10px] block uppercase">TRAINING FEE</span>
                  <span className="text-slate-900 font-black text-sm">
                    {course.courseFee ? `KSh ${course.courseFee.toLocaleString()}` : 'KSh 3,000'} 
                    <span className="text-[10px] text-[#009EDB] font-normal ml-1">(Assistance subject to approval)</span>
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {course.modules.length > 0 ? (
                    <>
                      <button
                        onClick={() => onSelectCourseEnroll(course)}
                        className="bg-[#009EDB] hover:bg-[#009EDB] text-black font-black uppercase px-4 py-2 text-xs transition"
                      >
                        ENROLLMENT INFORMATION
                      </button>
                      <button
                        onClick={() => onSelectCourseAid(course)}
                        className="bg-[#E5E7EB] border border-[#E5E7EB] hover:border-[#009EDB] text-[#009EDB] font-bold uppercase px-3 py-2 text-xs transition"
                      >
                        REQUEST SUPPORT
                      </button>
                    </>
                  ) : (
                    <span className="text-[10px] font-black uppercase tracking-wide text-amber-700 border border-amber-500/40 px-3 py-2">
                      CONTENT IN DEVELOPMENT
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Why Choose CRIMIVEX & Student Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Why Choose CRIMIVEX */}
        <div className="bg-white border border-[#E5E7EB] p-8 space-y-4">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2 border-b border-[#E5E7EB] pb-3">
            <CheckCircle2 className="w-5 h-5 text-[#009EDB]" />
            <span>WHY CHOOSE CRIMIVEX ACADEMY?</span>
          </h3>

          <ul className="space-y-4 font-mono text-xs">
            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-[#E5E7EB] text-[#009EDB] border border-[#009EDB]/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                1
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Text-Based Academic Rigor</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Carefully authored text lectures, statute references, and case analysis modules optimized for thorough comprehension without streaming requirements.
                </p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-[#E5E7EB] text-[#009EDB] border border-[#009EDB]/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                2
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Financial Assistance Requests</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Applicants may request assistance. Eligibility and any award are subject to review, available funding and written confirmation; no waiver is guaranteed.
                </p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-[#E5E7EB] text-[#009EDB] border border-[#009EDB]/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                3
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Interactive Forensic Science Laboratory</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Guided simulations use synthetic training material; outputs are educational and are not forensic findings or legal evidence.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Student Benefits */}
        <div className="bg-white border border-[#E5E7EB] p-8 space-y-4">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2 border-b border-[#E5E7EB] pb-3">
            <Award className="w-5 h-5 text-[#009EDB]" />
            <span>STUDENT BENEFITS & CREDENTIALS</span>
          </h3>

          <ul className="space-y-4 font-mono text-xs">
            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-emerald-950 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Course Completion Records</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Eligible learners may receive a CRIMIVEX certificate of completion under the Academy's published requirements. Issued certificate references can be checked through the public verification page.
                </p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-emerald-950 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Gamified XP & Cadet Ranks</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Earn XP, streak badges, and rank advancement from Cadet Level 1 up to Senior Forensic Specialist.
                </p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-emerald-950 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <strong className="text-slate-900 block text-sm">Direct Instructor Guidance</strong>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Direct contact with Founder & Instructor Farah Abdi Hassan via the online cadet portal.
                </p>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* 6. Marketing Features: Share Links, Referral & Newsletter */}
      <div className="bg-[#E5E7EB] border-2 border-[#009EDB]/30 p-8 space-y-8 font-mono text-xs">
        <div className="border-b border-[#E5E7EB] pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[#009EDB] text-xs font-bold uppercase tracking-widest block">
              COMMUNITY & GROWTH
            </span>
            <h3 className="text-xl font-black text-slate-900 uppercase">
              SHARE COURSES & JOIN THE CRIMIVEX NETWORK
            </h3>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyLink}
              className="bg-[#E5E7EB] border border-[#E5E7EB] hover:border-[#009EDB] text-[#009EDB] font-bold px-4 py-2 uppercase flex items-center space-x-2 transition"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedLink ? 'LINK COPIED!' : 'SHARE ACADEMY LINK'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Referral Link Generator */}
          <div className="bg-white p-6 border border-[#E5E7EB] space-y-4">
            <h4 className="text-base font-black text-slate-900 uppercase flex items-center space-x-2">
              <Gift className="w-5 h-5 text-[#009EDB]" />
              <span>DECEMBER 2026 PROMOTIONAL CODE</span>
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Share the December campaign link. Applicants must enter the code and will be considered subject to eligibility review and confirmation.
            </p>

            <div className="bg-[#E5E7EB] p-3 border border-[#E5E7EB] flex items-center justify-between">
              <span className="text-[#009EDB] font-bold font-mono">CODE: {referralCode}</span>
              <button
                onClick={handleCopyReferral}
                className="bg-[#009EDB] hover:bg-[#009EDB] text-black font-black px-3 py-1 uppercase text-[10px] flex items-center space-x-1"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedRef ? 'COPIED' : 'COPY PROMO LINK'}</span>
              </button>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="bg-white p-6 border border-[#E5E7EB] space-y-4">
            <h4 className="text-base font-black text-slate-900 uppercase flex items-center space-x-2">
              <Mail className="w-5 h-5 text-[#009EDB]" />
              <span>ACADEMY NEWSLETTER SUBSCRIPTION</span>
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Newsletter sign-up is a preview. Email delivery and subscription storage are not connected.
            </p>

            {newsletterSubscribed ? (
              <div className="bg-emerald-950 border border-emerald-600/40 p-3 text-emerald-400 font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Preview only: no subscription was saved and no email was sent.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#E5E7EB] border border-[#E5E7EB] text-slate-900 px-3 py-2 outline-none flex-1 text-xs"
                />
                <button
                  type="submit"
                  className="bg-[#009EDB] hover:bg-[#009EDB] text-black font-black uppercase px-4 py-2 text-xs"
                >
                  PREVIEW SIGN-UP
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* 7. Official Legal Notice Banner */}
      <div className="bg-[#FFD700]/15 border-2 border-[#D4AF37] p-6 text-slate-800 font-mono text-xs space-y-2">
        <div className="flex items-center space-x-2 font-black text-amber-700 uppercase">
          <AlertTriangle className="w-4 h-4" />
          <span>MANDATORY LEGAL DISCLAIMER & STATUS CONFIRMATION</span>
        </div>
        <p className="text-[11px] leading-relaxed text-amber-200/90 pl-6">
          "CRIMIVEX Academy is an independent online professional training academy offering self-paced short development courses in criminology, criminal justice, forensic science, and cybersecurity. It is not currently an accredited university and does not award degree qualifications unless explicitly recognized by local regulatory bodies."
        </p>
      </div>

    </div>
  );
};
