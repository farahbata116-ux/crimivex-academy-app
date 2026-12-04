import React, { useState } from 'react';
import { 
  CreditCard, 
  HeartHandshake, 
  CheckCircle2, 
  HelpCircle, 
  ShieldAlert, 
  FileText, 
  Send, 
  Download,
  Building2,
  Lock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Clock,
  ExternalLink
} from 'lucide-react';
import { CadetProfile, Course } from '../types';

interface AdmissionAidViewProps {
  cadet: CadetProfile;
  courses: Course[];
  onOpenFinancialAid: (course: Course) => void;
  onOpenEnrollment: (course: Course) => void;
  onOpenRegistration: () => void;
}

export const AdmissionAidView: React.FC<AdmissionAidViewProps> = ({
  cadet,
  courses,
  onOpenFinancialAid,
  onOpenEnrollment,
  onOpenRegistration,
}) => {
  const [selectedTab, setSelectedTab] = useState<'fees_methods' | 'history' | 'financial_aid'>('fees_methods');
  const defaultCourse = courses[0];

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Brand Header Banner */}
      <div className="bg-[#0B0C0E] border-2 border-cyan-500/40 p-6 md:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>CRIMIVEX ACADEMY • FINANCIAL & PAYMENT MANAGEMENT SYSTEM</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              ADMISSIONS, FEES & FINANCIAL ASSISTANCE
            </h1>
            <p className="text-slate-300 text-xs font-mono max-w-3xl leading-relaxed">
              Tagline: Criminology • Criminal Justice • Forensic Science • Cybersecurity. Course fee information and financial-assistance guidance. Payment processing, verified receipts and secure evidence submission are not yet available through this platform.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {!cadet.isRegistered && (
              <button
                onClick={onOpenRegistration}
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase tracking-wider px-5 py-3 transition flex items-center space-x-2"
              >
                <span>REGISTER AS CADET</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 mt-6 pt-4 space-x-2 font-mono text-xs">
          <button
            onClick={() => setSelectedTab('fees_methods')}
            className={`px-4 py-2 font-bold uppercase border-b-2 transition ${
              selectedTab === 'fees_methods'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/40'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            FEE STRUCTURE & PAYMENT METHODS
          </button>
          <button
            onClick={() => setSelectedTab('history')}
            className={`px-4 py-2 font-bold uppercase border-b-2 transition ${
              selectedTab === 'history'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/40'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            PAYMENT HISTORY & RECEIPTS
          </button>
          <button
            onClick={() => setSelectedTab('financial_aid')}
            className={`px-4 py-2 font-bold uppercase border-b-2 transition ${
              selectedTab === 'financial_aid'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/40'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            FINANCIAL ASSISTANCE
          </button>
        </div>
      </div>

      {/* TAB 1: FEES & PAYMENT METHODS */}
      {selectedTab === 'fees_methods' && (
        <div className="space-y-8">
          {/* Admission & Registration Process */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 border-b border-slate-800 pb-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-black text-white uppercase tracking-wider">
                1. ADMISSION & REGISTRATION PROCESS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono">
              <div className="bg-zinc-950 border border-slate-800 p-4 space-y-2">
                <span className="text-2xl font-black text-cyan-400 block">01</span>
                <h3 className="text-xs font-bold text-white uppercase">FREE ACCOUNT REGISTRATION</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Create a learner account at no charge using your own details.
                </p>
              </div>

              <div className="bg-zinc-950 border border-slate-800 p-4 space-y-2">
                <span className="text-2xl font-black text-cyan-400 block">02</span>
                <h3 className="text-xs font-bold text-white uppercase">SELECT STUDY TRACK</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Choose from Criminology (CRIM101), Crime Scene Investigation, or Digital Forensics.
                </p>
              </div>

              <div className="bg-zinc-950 border border-slate-800 p-4 space-y-2">
                <span className="text-2xl font-black text-cyan-400 block">03</span>
                <h3 className="text-xs font-bold text-white uppercase">PAYMENT OR AID SPONSORSHIP</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Review the published course fees. Payment is not currently enabled here; assistance requests are considered separately and require written confirmation.
                </p>
              </div>

              <div className="bg-zinc-950 border border-slate-800 p-4 space-y-2">
                <span className="text-2xl font-black text-cyan-400 block">04</span>
                <h3 className="text-xs font-bold text-white uppercase">COURSE ACCESS & LEARNING RECORDS</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Course access and progress features are prototype-only. No accredited qualification or verified certificate is issued.
                </p>
              </div>
            </div>
          </div>

          {/* Fee Breakdown & Payment Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-mono">
            {/* Standard Fee Structure */}
            <div className="bg-zinc-950 border border-slate-800 p-6 space-y-5">
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
                <CreditCard className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  2. STANDARD COURSE FEES & PRICING
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-900/60 border border-slate-800 p-3.5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white uppercase">Student Cadet Registration</span>
                    <span className="text-emerald-400 font-bold">100% FREE</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">
                    Create cadet account, view sample modules, and access cadet community.
                  </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3.5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white uppercase">Course Tuition (CRIM101)</span>
                    <span className="text-cyan-400 font-bold text-sm">KSh 3,000</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">
                    Full access to 10 course modules, lecture notes, case studies, assignments, and exam access.
                  </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3.5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white uppercase">Completion Document Status</span>
                    <span className="text-cyan-400 font-bold text-sm">Not available</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">
                    No authorised certificate registry or issuance process is connected. Do not pay a certificate-processing fee through this prototype.
                  </p>
                </div>

                <div className="bg-cyan-950/40 border border-cyan-500/40 p-3.5 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-cyan-400 uppercase">Financial Assistance</span>
                    <span className="text-emerald-400 font-bold">KSh 0.00</span>
                  </div>
                  <p className="text-slate-300 text-[11px]">
                    Assistance may be requested. Any waiver is discretionary and only active after eligibility and funding are confirmed in writing.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-zinc-950 border border-slate-800 p-6 space-y-5">
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
                <Building2 className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">
                  3. PAYMENT INSTRUCTIONS
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                <div className="border border-amber-500/40 bg-amber-950/20 p-4 text-amber-200 space-y-2">
                  <strong className="uppercase">Online payment is not enabled.</strong>
                  <p>Do not send money to any Paybill, bank account or personal number based on details displayed in older materials. CRIMIVEX Academy will publish verified payment instructions only after the payment channel is operational and confirmed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PAYMENT HISTORY & RECEIPTS */}
      {selectedTab === 'history' && (
        <div className="space-y-6 font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-wider">
                PAYMENT HISTORY
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                No verified payment records are connected to this preview.
              </p>
            </div>
            <div className="text-right text-xs">
              <span className="text-slate-400 block">CADET BADGE</span>
              <span className="text-cyan-400 font-bold">#{cadet.badgeNumber}</span>
            </div>
          </div>

          <div className="bg-zinc-950 border border-slate-800 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-cyan-400 uppercase font-bold text-[11px]">
                  <th className="p-3">DOC CODE</th>
                  <th className="p-3">DATE</th>
                  <th className="p-3">ITEM DESCRIPTION</th>
                  <th className="p-3">AMOUNT</th>
                  <th className="p-3">METHOD</th>
                  <th className="p-3">STATUS</th>
                  <th className="p-3 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-4 text-center text-slate-400" colSpan={7}>
                    No verified payment transactions or receipts are currently available in this preview.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIAL ASSISTANCE SPONSORSHIP */}
      {selectedTab === 'financial_aid' && (
        <div className="bg-zinc-950 border-2 border-cyan-500/50 p-6 md:p-8 space-y-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6 relative z-10">
            <div>
              <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-1">
                <HeartHandshake className="w-4 h-4" />
                <span>ACADEMY EQUALITY & INCLUSION PROGRAM</span>
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                FINANCIAL ASSISTANCE — REQUEST & REVIEW
              </h2>
              <p className="text-slate-400 text-xs font-mono mt-1 max-w-2xl">
                Learners may request consideration for financial assistance. Any award depends on available funding, eligibility review and written confirmation; no waiver or place is guaranteed.
              </p>
            </div>

            <div className="bg-slate-900 border border-cyan-500/30 p-4 text-right font-mono text-xs">
              <span className="text-cyan-400 font-bold text-sm block">SPONSORSHIPS REMAINING</span>
              <span className="text-white text-xl font-black block">Availability not published</span>
              <span className="text-slate-500 text-[10px] uppercase">Awards subject to written confirmation</span>
            </div>
          </div>

          {/* Current Cadet Financial Aid Status */}
          <div className="bg-slate-900 border border-slate-800 p-5 font-mono text-xs space-y-3">
            <span className="text-slate-400 uppercase font-bold text-[10px] block">YOUR CURRENT CADET FINANCIAL AID STATUS:</span>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cyan-950 border border-cyan-500/50 text-cyan-400 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-white font-bold text-sm uppercase block">{cadet.financialStatus}</span>
                  <span className="text-slate-400 text-[11px]">
                    {cadet.financialStatus !== 'Standard Cadet'
                      ? 'Assistance request noted. Any waiver remains subject to manual review and written confirmation.'
                      : 'You may request assistance. No waiver is active unless confirmed in writing.'}
                  </span>
                </div>
              </div>

              {defaultCourse && cadet.financialStatus === 'Standard Cadet' && (
                <button
                  onClick={() => onOpenFinancialAid(defaultCourse)}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase px-5 py-2.5 transition flex items-center space-x-2"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>REQUEST FINANCIAL ASSISTANCE</span>
                </button>
              )}
            </div>
          </div>

          {/* Eligibility Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="bg-slate-900/60 border border-slate-800 p-5 space-y-3">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block border-b border-slate-800 pb-2">
                CATEGORY A: ORPHAN STUDENTS
              </span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Applicants who have lost one or both parents may request consideration. Do not upload sensitive documents to this prototype. Any evidence requirements will be communicated only after a secure submission process is available.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 space-y-3">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block border-b border-slate-800 pb-2">
                CATEGORY B: PERSONS WITH DISABILITY (PWD)
              </span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Applicants with disabilities may request consideration. Evidence requirements, if needed, will be communicated through a secure channel.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 space-y-3">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block border-b border-slate-800 pb-2">
                CATEGORY C: ECONOMIC HARDSHIP
              </span>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Applicants experiencing financial hardship may request consideration. Evidence requirements, if needed, will be communicated through a secure channel.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Official Legal Notice Footer */}
      <div className="border-t border-slate-800 pt-6 text-center font-mono text-xs text-slate-400 space-y-1">
        <p className="text-slate-300 font-bold uppercase">CRIMIVEX ACADEMY • INDEPENDENT, UNREGISTERED EDUCATIONAL INITIATIVE IN DEVELOPMENT</p>
        <p className="text-[11px]">
          Tagline: Criminology • Criminal Justice • Forensic Science • Cybersecurity | Founder & Curriculum Director: Farah Abdi Hassan
        </p>
        <p className="text-[10px] text-slate-500">Payment and document-verification channels will be published here when operational.</p>
      </div>
    </div>
  );
};

