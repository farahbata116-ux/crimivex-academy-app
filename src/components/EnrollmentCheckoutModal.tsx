import React from 'react';
import { Course, CadetProfile } from '../types';
import { X, HeartHandshake, ShieldAlert } from 'lucide-react';

interface EnrollmentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  cadet: CadetProfile;
  onConfirmEnrollment: (courseId: string, withCertificate: boolean, isFreeAid: boolean) => void;
  onOpenFinancialAid: () => void;
}

export const EnrollmentCheckoutModal: React.FC<EnrollmentCheckoutModalProps> = ({
  isOpen,
  onClose,
  course,
  onConfirmEnrollment,
  onOpenFinancialAid,
}) => {
  if (!isOpen || !course) return null;

  const courseFee = course.courseFee || 3000;
  const certificateFee = course.certificateFee || 2000;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0B0C0E] border-2 border-cyan-500/40 max-w-lg w-full p-6 md:p-8 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 border-b border-cyan-500/30 pb-4">
          <span className="text-[10px] text-cyan-400 font-mono font-black uppercase tracking-widest block">
            CRIMIVEX ACADEMY • COURSE INFORMATION
          </span>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            COURSE FEES & ENROLLMENT
          </h2>
        </div>

        <div className="bg-zinc-950 border border-slate-800 p-4 space-y-2">
          <span className="text-[10px] font-mono text-cyan-400 uppercase font-black tracking-widest">SELECTED COURSE</span>
          <h3 className="text-base font-black text-white uppercase tracking-tight">{course.title}</h3>
          <p className="text-xs text-slate-400 font-mono">{course.duration} • Instructor: {course.instructor.name}</p>
          <div className="border-t border-slate-800 pt-3 mt-3 space-y-2 text-xs font-mono">
            <div className="flex justify-between gap-3">
              <span className="text-slate-300">Course tuition (listed)</span>
              <strong className="text-white">KSh {courseFee.toLocaleString()}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-300">Optional certificate processing (listed)</span>
              <strong className="text-white">KSh {certificateFee.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        <div className="border border-amber-500/40 bg-amber-950/20 p-4 space-y-2 text-xs text-amber-100">
          <div className="flex items-center gap-2 font-black uppercase">
            <ShieldAlert className="w-4 h-4" />
            PAYMENT AND ENROLLMENT CHECKOUT NOT ENABLED
          </div>
          <p>Do not send money using Paybill, bank-account or card details shown in older materials. This page cannot accept or verify payments, issue receipts, approve scholarships or activate course access. Official payment instructions will be published only when a verified payment channel is operational.</p>
        </div>

        <div className="border border-[#D4AF37]/40 bg-[#FFD700]/10 p-4 space-y-3 text-xs text-slate-800">
          <p>Submitting this request creates a pending enrollment record only. No money is collected, and course access remains locked until an administrator records manual payment or financial-aid verification.</p>
          <button type="button" onClick={() => onConfirmEnrollment(course.id, false, false)} className="w-full px-4 py-3 bg-[#009EDB] hover:bg-sky-600 text-white text-xs font-black uppercase tracking-widest transition">SUBMIT ENROLMENT REQUEST — NO PAYMENT</button>
        </div>

        <div className="border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-2 text-xs text-slate-200">
          <div className="flex items-center gap-2 font-black uppercase text-cyan-300">
            <HeartHandshake className="w-4 h-4" />
            FINANCIAL ASSISTANCE
          </div>
          <p>You may submit an assistance request for manual review. A category selection does not automatically grant a waiver. Any award requires eligibility review, available funding and written confirmation.</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFinancialAid();
            }}
            className="w-full px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-black uppercase tracking-widest transition"
          >
            REQUEST FINANCIAL ASSISTANCE
          </button>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-zinc-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono uppercase"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
