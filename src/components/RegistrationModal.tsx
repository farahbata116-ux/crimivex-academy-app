import React from "react";
import { ShieldCheck, UserRound, X, ArrowRight } from "lucide-react";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToAccount?: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  onGoToAccount,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm">
      <section className="relative w-full max-w-xl space-y-6 border border-[#009EDB]/40 bg-white p-6 shadow-2xl md:p-8">
        <button onClick={onClose} aria-label="Close registration information" className="absolute right-4 top-4 p-2 text-slate-500 hover:text-slate-900">
          <X className="h-5 w-5"/>
        </button>
        <div className="flex items-center gap-3 border-b border-[#E5E7EB] pb-5">
          <div className="flex h-11 w-11 items-center justify-center border border-[#009EDB] bg-[#E5E7EB] text-[#009EDB]">
            <ShieldCheck className="h-6 w-6"/>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#009EDB]">CRIMIVEX Academy</p>
            <p className="text-xs text-slate-500">Learn. Investigate. Lead.</p>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900">Create your Academy account</h2>
          <p className="text-sm leading-relaxed text-slate-600">CRIMIVEX uses one learner account for registration, admission applications, course enrolment, learning progress and academic records. Create your account or sign in first, then choose the admission pathway that applies to you.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border border-[#009EDB]/40 bg-[#009EDB]/5 p-3">
            <p className="text-sm font-bold text-slate-900">Standard</p>
            <p className="mt-1 text-xs text-slate-600">Paid registration and verified payment.</p>
          </div>
          <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3">
            <p className="text-sm font-bold text-slate-900">Financial aid</p>
            <p className="mt-1 text-xs text-slate-600">Supporting letter and eligibility review.</p>
          </div>
          <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3">
            <p className="text-sm font-bold text-slate-900">Disability support</p>
            <p className="mt-1 text-xs text-slate-600">Confidential request for free study and certification.</p>
          </div>
        </div>
        <div className="border-l-4 border-[#D4AF37] bg-[#FFD700]/10 p-3 text-xs leading-relaxed text-slate-700">
          Applications are reviewed separately. Financial aid and disability support are not automatically approved when requested. Approved pathways are recorded within the same Academy account.
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button onClick={onClose} className="border border-[#E5E7EB] px-5 py-3 text-sm font-bold text-slate-700">Close</button>
          <button onClick={onGoToAccount || onClose} className="flex items-center justify-center gap-2 bg-[#009EDB] px-5 py-3 text-sm font-bold text-white">
            <UserRound className="h-4 w-4"/> Create account or sign in <ArrowRight className="h-4 w-4"/>
          </button>
        </div>
      </section>
    </div>
  );
};
