import React, { useState } from 'react';
import { Course, CadetProfile } from '../types';
import { CreditCard, X, HeartHandshake, Accessibility, ShieldCheck, Info } from 'lucide-react';

interface EnrollmentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  cadet: CadetProfile;
  onConfirmEnrollment: (courseId: string, withCertificate: boolean, isFreeAid: boolean) => void;
  onOpenFinancialAid: () => void;
}

export const EnrollmentCheckoutModal: React.FC<EnrollmentCheckoutModalProps> = ({
  isOpen, onClose, course, cadet, onOpenFinancialAid,
}) => {
  const [includeCertificate, setIncludeCertificate] = useState(true);
  if (!isOpen || !course) return null;

  const isDisabilitySupport = cadet.registrationPathway === 'disability_support';
  const isFinancialAssistance = cadet.registrationPathway === 'financial_assistance';
  const isFinancialAidApproved = isFinancialAssistance && cadet.registrationReviewStatus === 'approved';
  const isFinancialAidPending = isFinancialAssistance && !isFinancialAidApproved;
  const learningFee = isDisabilitySupport ? 0 : isFinancialAidApproved ? 1500 : 3000;
  const certificateFee = isDisabilitySupport ? 0 : isFinancialAidApproved ? (includeCertificate ? 1000 : 0) : (includeCertificate ? 2000 : 0);
  const total = learningFee + certificateFee;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5">
      <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#168BCB] text-white"><ShieldCheck className="h-5 w-5" /></div>
            <div><p className="text-xs font-extrabold uppercase tracking-widest text-[#168BCB]">CRIMIVEX ACADEMY</p><h2 className="font-extrabold text-slate-900">Course fees and enrolment</h2></div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div><p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">Selected course</p><h3 className="mt-1 text-lg font-extrabold text-slate-900">{course.title}</h3><p className="mt-1 text-sm text-slate-500">{course.duration} · {course.level}</p></div>

          {isFinancialAidPending ? (
            <div className="flex gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
              <HeartHandshake className="h-6 w-6 shrink-0 text-[#F28C28]" />
              <div><p className="font-extrabold text-slate-900">Financial assistance application pending</p><p className="mt-1 text-sm leading-relaxed text-slate-700">Your reduced-fee request must be reviewed and approved by the Academy Director first. Do not make payment or expect course access before the decision is recorded.</p></div>
            </div>
          ) : isDisabilitySupport ? (
            <div className="flex gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4"><Accessibility className="h-6 w-6 shrink-0 text-[#168BCB]" /><div><p className="font-extrabold text-slate-900">Disability support pathway</p><p className="mt-1 text-sm text-slate-700">Registration, course learning and certificate fees are KSh 0.</p></div></div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-extrabold text-slate-900">Standard fee schedule</p>
              <p className="mt-1 text-sm text-slate-600">Course registration and learning fee: KSh 3,000.</p>
              <label className="mt-4 flex items-start gap-3 border-t border-slate-200 pt-4 text-sm text-slate-700"><input type="checkbox" checked={includeCertificate} onChange={e => setIncludeCertificate(e.target.checked)} className="mt-1 accent-[#168BCB]" /><span>Include certificate fee <b className="text-slate-900">KSh 2,000</b> (payable only when eligible for certificate issuance).</span></label>
              <p className="mt-2 text-xs text-slate-500">If your financial assistance application is approved, the fees become KSh 1,500 learning + KSh 1,000 certificate.</p>
            </div>
          )}

          {!isFinancialAidPending && (
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex justify-between py-1 text-sm text-slate-600"><span>Learning fee</span><b className="text-slate-900">KSh {learningFee.toLocaleString('en-KE')}</b></div>
              <div className="flex justify-between py-1 text-sm text-slate-600"><span>Certificate fee</span><b className="text-slate-900">KSh {certificateFee.toLocaleString('en-KE')}</b></div>
              <div className="mt-2 flex justify-between border-t border-slate-200 pt-3 text-base font-extrabold text-slate-900"><span>Total shown</span><span className="text-[#168BCB]">KSh {total.toLocaleString('en-KE')}</span></div>
            </div>
          )}

          {!isFinancialAssistance && !isDisabilitySupport && (
            <button type="button" onClick={onOpenFinancialAid} className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#F28C28] bg-orange-50 px-4 py-3 text-sm font-extrabold text-slate-800 hover:bg-orange-100"><HeartHandshake className="h-4 w-4 text-[#F28C28]" />Apply for reduced-fee assistance</button>
          )}

          <div className="flex gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600"><Info className="h-4 w-4 shrink-0 text-[#168BCB]" />Online payment processing, payment confirmation and secure enrolment activation are not connected yet. No payment or enrolment will be simulated here. Official payment instructions must be verified before money is sent.</div>
          <button type="button" onClick={onClose} className="w-full rounded-lg bg-[#168BCB] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#1175ad]">Close</button>
        </div>
      </div>
    </div>
  );
};
