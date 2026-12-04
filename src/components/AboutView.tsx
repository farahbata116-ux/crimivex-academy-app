import React from 'react';
import { 
  Shield, 
  Target, 
  Compass, 
  Award, 
  BookOpen, 
  User, 
  CheckCircle2, 
  AlertTriangle,
  FileCheck,
  Lock,
  GraduationCap,
  Scale
} from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-12 animate-fadeIn text-left">
      {/* Page Header */}
      <div className="bg-[#0B0C0E] border-2 border-cyan-500/40 p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>INDEPENDENT PROJECT OVERVIEW</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              CRIMIVEX ACADEMY PROFILE
            </h1>
            <p className="text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold mt-1">
              Criminology • Criminal Justice • Forensic Science • Cybersecurity
            </p>
            <p className="text-slate-300 text-sm font-mono mt-2 max-w-3xl leading-relaxed">
              To provide accessible, ethical, and educational learning materials in criminology, criminal justice, forensic science and cybersecurity through modern digital education.
            </p>
          </div>
          <div className="bg-zinc-950 border border-cyan-500/30 p-4 font-mono text-xs space-y-1 text-right shadow-md">
            <span className="text-slate-400 text-[10px] block uppercase">FOUNDER & CURRICULUM DIRECTOR</span>
            <span className="text-white font-bold block text-sm">FARAH ABDI HASSAN</span>
            <span className="text-cyan-400 text-[10px] block uppercase font-bold">farahbata116@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Official Academy Profile Grid Card */}
      <div className="bg-[#111111] border-2 border-cyan-500/40 p-8 space-y-6 shadow-xl font-mono">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              ACADEMY PROFILE & OPERATIONAL STRUCTURE
            </h2>
          </div>
          <span className="bg-cyan-500 text-black px-3 py-1 font-black text-xs uppercase tracking-widest">
            DEVELOPMENT PROFILE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">ACADEMY NAME & TYPE</span>
            <h3 className="text-base font-black text-white uppercase">CRIMIVEX Academy</h3>
            <span className="inline-block bg-cyan-950 text-cyan-400 border border-cyan-500/40 px-2 py-0.5 font-bold uppercase text-[10px]">
              Online Learning Platform
            </span>
          </div>

          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">FOCUS AREAS</span>
            <p className="text-cyan-400 font-bold uppercase text-xs">
              Criminology • Criminal Justice • Forensic Science • Cybersecurity
            </p>
          </div>

          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">FOUNDER & INSTRUCTOR</span>
            <h3 className="text-base font-black text-white uppercase">Farah Abdi Hassan</h3>
            <span className="text-slate-400 text-[10px] block">Founder & Curriculum Director</span>
          </div>

          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">TRAINING PROGRAMS</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Self-paced learning materials and educational simulations are in development. No accreditation or professional qualification is claimed.
            </p>
          </div>

          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">LEARNING MODEL</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Self-paced lesson content and educational simulations. Permanent learner accounts and live student-support services are not connected.
            </p>
          </div>

          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <span className="text-slate-500 text-[10px] uppercase font-bold block">CERTIFICATE VERIFICATION</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              The certificate registry is not connected. No certificate is verified by this prototype.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-zinc-950 border-l-4 border-cyan-500 p-5 space-y-2">
          <span className="text-cyan-400 font-bold uppercase text-[11px] block">OUR MISSION</span>
          <p className="text-white text-sm leading-relaxed font-bold">
            "To provide accessible, ethical, and educational learning materials in criminology, criminal justice, forensic science and cybersecurity through modern digital education."
          </p>
        </div>
      </div>

      {/* Official Legal & Compliance Section */}
      <div className="bg-[#111111] border-2 border-cyan-500/50 p-8 space-y-8 shadow-2xl font-mono">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-4 gap-4">
          <div className="flex items-center space-x-3">
            <Scale className="w-7 h-7 text-cyan-400" />
            <div>
              <span className="text-cyan-400 font-bold uppercase text-[10px] tracking-widest block">CRIMIVEX ACADEMY DIRECTIVE</span>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                LEGAL & COMPLIANCE
              </h2>
            </div>
          </div>
          <span className="bg-cyan-500 text-black px-3 py-1 font-black text-xs uppercase tracking-widest">
            PROJECT INFORMATION & LIMITATIONS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* About CRIMIVEX Academy */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase">
              <Shield className="w-4 h-4" />
              <span>About CRIMIVEX Academy</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              CRIMIVEX Academy is an independent, unregistered educational initiative in development, creating self-paced educational materials in criminology, criminal justice, forensic science and cybersecurity.
            </p>
          </div>

          {/* Legal Status */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase">
              <AlertTriangle className="w-4 h-4" />
              <span>Legal Status</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is not an accredited institution or forensic laboratory.
            </p>
            <p className="text-slate-400 leading-relaxed text-[10px] pt-1">
              The prototype does not currently operate an authorised certificate registry. No government-accredited degree or qualification is awarded. Any future learning-completion document must be clearly described as non-accredited.
            </p>
          </div>

          {/* Educational Purpose */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase">
              <GraduationCap className="w-4 h-4" />
              <span>Educational Purpose</span>
            </div>
            <p className="text-slate-400 text-[10px] uppercase font-bold">Our courses are designed to:</p>
            <ul className="text-slate-300 text-[11px] space-y-1.5 pl-2 border-l-2 border-cyan-500">
              <li>• Build professional knowledge and practical skills.</li>
              <li>• Support continuing professional development (CPD).</li>
              <li>• Promote lifelong learning.</li>
              <li>• Prepare learners for further study and career development.</li>
            </ul>
          </div>

          {/* Academic Integrity */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-red-400 font-bold text-xs uppercase">
              <FileCheck className="w-4 h-4" />
              <span>Academic Integrity</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Learners are expected to complete all coursework honestly and ethically. Academic misconduct, including plagiarism, cheating, or certificate fraud, may result in suspension or permanent removal from the Academy.
            </p>
          </div>

          {/* Intellectual Property */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase">
              <Lock className="w-4 h-4" />
              <span>Intellectual Property</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              CRIMIVEX Academy materials may include original work and third-party content subject to separate rights. Ownership and permitted use must be identified for each asset; third-party rights are not transferred to the Academy.
            </p>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-xs uppercase">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Limitation of Liability</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              CRIMIVEX Academy makes reasonable efforts to provide accurate and up-to-date educational content. However, the Academy does not guarantee employment, professional licensing, admission to other institutions, or legal recognition of certificates by third parties.
            </p>
          </div>

          {/* Privacy */}
          <div className="bg-zinc-950 border border-slate-800 p-5 space-y-2 md:col-span-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase">
              <Lock className="w-4 h-4" />
              <span>Privacy</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              The sponsorship application API is designed to store a name, email, optional phone number, selected assistance category, optional campaign code and consent in public.sponsorship_applications, with a related entry in application_audit_log. Public intake is currently paused by both the form and API until the full privacy notice, retention schedule and privacy-rights process are approved. The form does not send a National ID number or upload supporting documents. Do not submit sensitive documents or information.
            </p>
          </div>

        </div>

        {/* Acceptance Notice */}
        <div className="bg-cyan-950/40 border border-cyan-500/50 p-4 text-cyan-300 text-xs font-bold uppercase tracking-wider text-center">
          PROJECT NOTICE: This information describes a development prototype. It is not a substitute for a complete, legally reviewed privacy policy or terms of service.
        </div>
      </div>

      {/* Mandatory Legal Disclaimer Banner */}
      <div className="bg-amber-950/40 border-2 border-amber-600/50 p-6 text-amber-100 space-y-3">
        <div className="flex items-center space-x-3 text-amber-500 font-black text-sm uppercase tracking-wider">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>LEGAL STATUS & EDUCATIONAL NOTICE</span>
        </div>
        <p className="text-xs md:text-sm font-mono leading-relaxed text-amber-200/90 pl-8">
          "CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is not accredited, is not a forensic laboratory and does not award government-accredited degrees or qualifications. Course materials and simulations are educational only."
        </p>
      </div>

      {/* Mission, Vision & Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Mission */}
        <div className="bg-[#111111] border border-white/10 p-6 space-y-4 hover:border-red-600/50 transition">
          <div className="w-12 h-12 bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-wider">OUR MISSION</h3>
          <p className="text-xs text-zinc-400 font-mono leading-relaxed">
            To develop accessible, ethical, text-based learning materials in criminology, criminal justice, forensic science and cybersecurity.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-[#111111] border border-white/10 p-6 space-y-4 hover:border-red-600/50 transition">
          <div className="w-12 h-12 bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-wider">OUR VISION</h3>
          <p className="text-xs text-zinc-400 font-mono leading-relaxed">
            To grow a responsible independent educational resource that encourages critical thinking, evidence integrity, lawful practice and digital awareness.
          </p>
        </div>

        {/* Values */}
        <div className="bg-[#111111] border border-white/10 p-6 space-y-4 hover:border-red-600/50 transition">
          <div className="w-12 h-12 bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-wider">CORE VALUES</h3>
          <ul className="text-xs text-zinc-400 font-mono space-y-2">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
              <span><strong>Integrity:</strong> Unwavering ethical standards in evidence & analysis.</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
              <span><strong>Accessibility:</strong> Consider support requests when funding is available; no waiver is guaranteed.</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
              <span><strong>Rigor:</strong> Comprehensive, text-based digital notes & quizzes.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Founder & Curriculum Director Profile */}
      <div className="bg-[#111111] border border-white/10 p-8 space-y-8 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-3">
            <User className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              FOUNDER & INSTRUCTOR PROFILE
            </h2>
          </div>
          <span className="text-xs font-mono bg-red-600 text-white px-3 py-1 font-bold uppercase tracking-widest">
            FOUNDER & CURRICULUM DIRECTOR
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Instructor Image & Quick Meta */}
          <div className="space-y-4">
            <div className="relative border border-white/20 overflow-hidden bg-zinc-900 group">
              <div className="w-full h-80 flex items-center justify-center bg-zinc-950 border-b border-white/10">
                <User className="w-24 h-24 text-cyan-500/60" aria-label="Founder profile placeholder" />
                <span className="sr-only">No founder photograph has been supplied.</span>
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4">
                <h3 className="text-xl font-black text-white uppercase tracking-wider">FARAH ABDI HASSAN</h3>
                <p className="text-xs font-mono text-red-500 font-bold uppercase tracking-wider">Founder & Curriculum Director</p>
              </div>
            </div>

            <div className="bg-zinc-900 border border-white/10 p-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-zinc-500 uppercase">ACADEMY ROLE</span>
                <span className="text-white font-bold">Founder & Director</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-zinc-500 uppercase">CONTACT EMAIL</span>
                <span className="text-red-400 font-bold">farahbata116@gmail.com</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500 uppercase">LEARNER RECORDS</span>
                <span className="text-white font-bold">Not connected</span>
              </div>
            </div>
          </div>

          {/* Specialization & Biography */}
          <div className="md:col-span-2 space-y-6">
            {/* Specialization Badges */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                CORE ACADEMIC SPECIALIZATIONS
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-zinc-900 border border-red-600/40 text-red-400 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
                  Criminology Theory & Behavior
                </span>
                <span className="bg-zinc-900 border border-red-600/40 text-red-400 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
                  Criminal Justice Systems
                </span>
                <span className="bg-zinc-900 border border-red-600/40 text-red-400 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
                  Forensic Science Fundamentals
                </span>
                <span className="bg-zinc-900 border border-red-600/40 text-red-400 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider">
                  Cybersecurity Education & OSINT
                </span>
              </div>
            </div>

            {/* Biography */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-red-500" />
                <span>INSTRUCTOR BIOGRAPHY</span>
              </h4>
              <p className="text-xs text-zinc-300 font-mono leading-relaxed bg-zinc-900/60 p-4 border border-white/5">
                Farah Abdi Hassan is the founder of CRIMIVEX Academy. He is developing an independent educational initiative focused on criminology, criminal justice, forensic science and cybersecurity learning materials. The current work includes curriculum drafting, educational case scenarios and evidence-documentation learning resources. The Academy's status and limitations are stated openly; no institutional accreditation, forensic-laboratory status or learner totals are claimed.
              </p>
            </div>

            {/* Academic Background & Professional Certificates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Academic Background */}
              <div className="bg-zinc-900 border border-white/10 p-4 space-y-3">
                <div className="flex items-center space-x-2 text-white font-black text-xs uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 text-red-500" />
                  <span>RESEARCH & CURRICULUM WORK</span>
                </div>
                <ul className="text-[11px] font-mono text-zinc-400 space-y-2">
                  <li className="border-l-2 border-red-600 pl-2">
                    <strong className="text-zinc-200 block">Independent learning and research interests</strong>
                    Criminology, criminal justice, forensic science and cybersecurity.
                  </li>
                  <li className="border-l-2 border-red-600 pl-2">
                    <strong className="text-zinc-200 block">Curriculum development</strong>
                    Preparing introductory learning materials with emphasis on lawful process, evidence integrity and ethical limitations.
                  </li>
                </ul>
              </div>

              {/* Professional Certificates */}
              <div className="bg-zinc-900 border border-white/10 p-4 space-y-3">
                <div className="flex items-center space-x-2 text-white font-black text-xs uppercase tracking-wider">
                  <FileCheck className="w-4 h-4 text-red-500" />
                  <span>DOCUMENTED LEARNING</span>
                </div>
                <ul className="text-[11px] font-mono text-zinc-400 space-y-2">
                  <li className="border-l-2 border-red-600 pl-2">
                    <strong className="text-zinc-200 block">No Academy-issued forensic credential claimed</strong>
                    The Academy is an educational initiative, not a certifying forensic body.
                  </li>
                  <li className="border-l-2 border-red-600 pl-2">
                    <strong className="text-zinc-200 block">Founder learning record</strong>
                    Refer to the founder's current CV for separately documented third-party certificates; none are presented as CRIMIVEX professional certification.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
