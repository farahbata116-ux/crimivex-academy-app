import React, { useState } from 'react';
import { CadetProfile, FinancialStatusCategory } from '../types';
import {
  ShieldCheck, User, Mail, Phone, Building2, GraduationCap, Users,
  FileText, Upload, CheckCircle2, X, HeartHandshake, Accessibility,
  CreditCard, ClipboardCheck, ArrowRight, Info
} from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  cadet: CadetProfile;
  onRegister: (updatedProfile: Partial<CadetProfile>, doc?: { docName: string; docType: any }) => void;
}

type AccountType = 'individual' | 'institutional' | 'instructor';
type FeePathway = 'standard' | 'financial_assistance' | 'disability_support';
type RefereeType =
  | 'Deputy County Commissioner (DCC)'
  | 'District Officer (DO)'
  | 'Chief'
  | 'Religious or community leader'
  | 'Politician'
  | 'Other recognised community representative';

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-[#168BCB] focus:ring-2 focus:ring-[#168BCB]/15';
const labelClass = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600';

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  cadet,
  onRegister,
}) => {
  const [accountType, setAccountType] = useState<AccountType>('individual');
  const [feePathway, setFeePathway] = useState<FeePathway>('standard');
  const [name, setName] = useState(cadet.name || '');
  const [email, setEmail] = useState(cadet.email || '');
  const [phone, setPhone] = useState(cadet.phone || '');
  const [institutionName, setInstitutionName] = useState('');
  const [reason, setReason] = useState('Orphan');
  const [circumstances, setCircumstances] = useState('');
  const [refereeType, setRefereeType] = useState<RefereeType>('Chief');
  const [refereeName, setRefereeName] = useState('');
  const [refereeComments, setRefereeComments] = useState('');
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [accommodationNeeds, setAccommodationNeeds] = useState('');
  const [step, setStep] = useState<'form' | 'preview'>('form');

  if (!isOpen) return null;

  const isLearner = accountType !== 'instructor';
  const needsFinancialReview = isLearner && feePathway === 'financial_assistance';
  const learningFee = feePathway === 'standard' ? 3000 : feePathway === 'financial_assistance' ? 1500 : 0;
  const certificateFee = feePathway === 'standard' ? 2000 : feePathway === 'financial_assistance' ? 1000 : 0;
  const totalFee = learningFee + certificateFee;

  const canSubmit =
    name.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    phone.trim().length >= 7 &&
    (accountType !== 'institutional' || institutionName.trim().length >= 2) &&
    (!needsFinancialReview ||
      (circumstances.trim().length >= 20 &&
        refereeName.trim().length >= 2 &&
        refereeComments.trim().length >= 10 &&
        !!letterFile));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    const financialStatus: FinancialStatusCategory =
      feePathway === 'disability_support'
        ? 'Person with Disability (PWD)'
        : feePathway === 'financial_assistance'
          ? reason === 'Orphan' ? 'Orphan Student' : 'Financially Disadvantaged'
          : 'Standard Cadet';

    const registrationPathway =
      accountType === 'instructor'
        ? 'instructor_application'
        : feePathway;

    const reviewStatus =
      accountType === 'instructor' || feePathway === 'financial_assistance'
        ? 'pending_director_review'
        : feePathway === 'disability_support'
          ? 'approved'
          : 'awaiting_payment';

    const selectedDocType =
      feePathway === 'disability_support'
        ? 'Disability Card'
        : reason === 'Orphan'
          ? 'Orphan Status Certificate'
          : refereeType === 'Chief' || refereeType === 'Deputy County Commissioner (DCC)' || refereeType === 'District Officer (DO)'
            ? 'Government Admin Recommendation'
            : 'Financial Hardship Letter';

    onRegister(
      {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        financialStatus,
        accountType,
        institutionName: accountType === 'institutional' ? institutionName.trim() : undefined,
        registrationPathway,
        registrationReviewStatus: reviewStatus,
        financialAidReasonText: needsFinancialReview ? circumstances.trim() : undefined,
        refereeType: needsFinancialReview ? refereeType : undefined,
        refereeName: needsFinancialReview ? refereeName.trim() : undefined,
        refereeComments: needsFinancialReview ? refereeComments.trim() : undefined,
        accommodationNeeds: feePathway === 'disability_support' ? accommodationNeeds.trim() : undefined,
        isRegistered: false,
      },
      needsFinancialReview && letterFile
        ? { docName: letterFile.name, docType: selectedDocType }
        : undefined
    );
    setStep('preview');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5">
      <div className="relative my-auto max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#168BCB] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#168BCB]">CRIMIVEX ACADEMY</p>
              <h2 className="text-lg font-extrabold text-slate-900">Registration Centre</h2>
              <p className="text-xs text-slate-500">Learn. Investigate. Lead.</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close registration" className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">Step 1 · Account pathway</p>
              <h3 className="text-xl font-extrabold text-slate-900">Choose your registration type</h3>
              <p className="mt-1 text-sm text-slate-600">Choose the account that best describes how you will participate in the Academy.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  { id: 'individual', title: 'Individual Learner', text: 'Register and study independently.', Icon: User },
                  { id: 'institutional', title: 'Institutional Learner', text: 'Register through a college, university or organisation.', Icon: Building2 },
                  { id: 'instructor', title: 'Instructor / Facilitator', text: 'Apply to teach or facilitate learning.', Icon: GraduationCap },
                ].map(({ id, title, text, Icon }) => (
                  <button key={id} type="button" onClick={() => setAccountType(id as AccountType)}
                    className={`rounded-xl border p-4 text-left transition ${accountType === id ? 'border-[#168BCB] bg-sky-50 ring-2 ring-[#168BCB]/15' : 'border-slate-200 bg-white hover:border-sky-300'}`}>
                    <Icon className={`mb-3 h-6 w-6 ${accountType === id ? 'text-[#168BCB]' : 'text-slate-400'}`} />
                    <span className="block text-sm font-extrabold text-slate-900">{title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-600">{text}</span>
                    <span className={`mt-3 inline-flex rounded-full px-2 py-1 text-[10px] font-bold ${accountType === id ? 'bg-[#168BCB] text-white' : 'bg-slate-100 text-slate-500'}`}>{accountType === id ? 'SELECTED' : 'SELECT'}</span>
                  </button>
                ))}
              </div>
            </div>

            {accountType !== 'instructor' ? (
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">Step 2 · Fee pathway</p>
                <h3 className="text-xl font-extrabold text-slate-900">Select your learning and fee option</h3>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <button type="button" onClick={() => setFeePathway('standard')} className={`rounded-xl border p-4 text-left ${feePathway === 'standard' ? 'border-[#168BCB] bg-sky-50 ring-2 ring-[#168BCB]/15' : 'border-slate-200'}`}>
                    <CreditCard className="mb-2 h-6 w-6 text-[#168BCB]" />
                    <span className="block font-extrabold text-slate-900">Standard</span>
                    <span className="mt-2 block text-sm text-slate-600">Learning fee <b className="text-slate-900">KSh 3,000</b></span>
                    <span className="block text-sm text-slate-600">Certificate <b className="text-slate-900">KSh 2,000</b></span>
                    <span className="mt-2 block text-sm font-extrabold text-[#168BCB]">Total KSh 5,000</span>
                  </button>
                  <button type="button" onClick={() => setFeePathway('financial_assistance')} className={`rounded-xl border p-4 text-left ${feePathway === 'financial_assistance' ? 'border-[#F28C28] bg-orange-50 ring-2 ring-[#F28C28]/15' : 'border-slate-200'}`}>
                    <HeartHandshake className="mb-2 h-6 w-6 text-[#F28C28]" />
                    <span className="block font-extrabold text-slate-900">Financial Assistance</span>
                    <span className="mt-2 block text-sm text-slate-600">Learning fee <b className="text-slate-900">KSh 1,500</b></span>
                    <span className="block text-sm text-slate-600">Certificate <b className="text-slate-900">KSh 1,000</b></span>
                    <span className="mt-2 block text-sm font-extrabold text-[#F28C28]">Total KSh 2,500</span>
                    <span className="mt-2 block text-[11px] text-slate-500">Requires verification and Director approval.</span>
                  </button>
                  <button type="button" onClick={() => setFeePathway('disability_support')} className={`rounded-xl border p-4 text-left ${feePathway === 'disability_support' ? 'border-[#168BCB] bg-sky-50 ring-2 ring-[#168BCB]/15' : 'border-slate-200'}`}>
                    <Accessibility className="mb-2 h-6 w-6 text-[#168BCB]" />
                    <span className="block font-extrabold text-slate-900">Disability Support</span>
                    <span className="mt-2 block text-sm text-slate-600">Registration <b className="text-slate-900">KSh 0</b></span>
                    <span className="block text-sm text-slate-600">Learning & certificate <b className="text-slate-900">FREE</b></span>
                    <span className="mt-2 block text-sm font-extrabold text-[#168BCB]">Total KSh 0</span>
                    <span className="mt-2 block text-[11px] text-slate-500">No course or certificate charge.</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                <div className="flex items-start gap-3">
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C28]" />
                  <div><p className="font-bold text-slate-900">Instructor application</p><p className="mt-1 text-sm text-slate-700">Instructor and facilitator applications are reviewed by the Academy Director. Teaching access is not granted automatically.</p></div>
                </div>
              </div>
            )}

            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">{accountType === 'instructor' ? 'Step 2' : 'Step 3'} · Applicant details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={labelClass}>Full name *</label><input className={inputClass} value={name} onChange={e => setName(e.target.value)} autoComplete="name" required placeholder="Enter your full name" /></div>
                <div><label className={labelClass}>Email address *</label><input className={inputClass} type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required placeholder="name@example.com" /></div>
                <div><label className={labelClass}>Phone number *</label><input className={inputClass} type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" required placeholder="+254..." /></div>
                {accountType === 'institutional' && <div><label className={labelClass}>Institution name *</label><input className={inputClass} value={institutionName} onChange={e => setInstitutionName(e.target.value)} required placeholder="College, university or organisation" /></div>}
              </div>
            </div>

            {needsFinancialReview && (
              <div className="space-y-4 rounded-xl border border-orange-200 bg-orange-50/70 p-4 sm:p-5">
                <div><p className="text-xs font-extrabold uppercase tracking-wide text-[#F28C28]">Financial assistance application</p><h3 className="mt-1 text-lg font-extrabold text-slate-900">Request reduced fees</h3><p className="mt-1 text-sm text-slate-700">Examples include orphans, school dropouts and learners experiencing financial hardship. All applications are subject to Director review.</p></div>
                <div><label className={labelClass}>Reason for assistance *</label><select className={inputClass} value={reason} onChange={e => setReason(e.target.value)}><option>Orphan</option><option>School dropout</option><option>Unemployed / no stable income</option><option>Financially disadvantaged family</option><option>Other financial hardship</option></select></div>
                <div><label className={labelClass}>Explain your circumstances (minimum 20 characters) *</label><textarea className={inputClass} rows={4} value={circumstances} onChange={e => setCircumstances(e.target.value)} placeholder="Explain why you are requesting financial assistance..." /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={labelClass}>Referee category *</label><select className={inputClass} value={refereeType} onChange={e => setRefereeType(e.target.value as RefereeType)}><option>Deputy County Commissioner (DCC)</option><option>District Officer (DO)</option><option>Chief</option><option>Religious or community leader</option><option>Politician</option><option>Other recognised community representative</option></select></div>
                  <div><label className={labelClass}>Referee full name and position *</label><input className={inputClass} value={refereeName} onChange={e => setRefereeName(e.target.value)} placeholder="Name and official/community position" /></div>
                </div>
                <div><label className={labelClass}>Referee comments / recommendation *</label><textarea className={inputClass} rows={3} value={refereeComments} onChange={e => setRefereeComments(e.target.value)} placeholder="Enter the supporting comments provided by the referee..." /></div>
                <div><label className={labelClass}>Signed verification / recommendation letter *</label><input className={inputClass} type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" onChange={e => setLetterFile(e.target.files?.[0] || null)} /><p className="mt-1 text-xs text-slate-500">{letterFile ? `Selected: ${letterFile.name}` : 'Attach a signed letter. The secure document-upload service must be connected before this file can be submitted.'}</p></div>
                <div className="flex gap-2 rounded-lg border border-orange-200 bg-white p-3 text-xs leading-relaxed text-slate-700"><Info className="h-4 w-4 shrink-0 text-[#F28C28]" />A recommendation is supporting evidence, not a guarantee of approval. The Director makes the final decision. Do not pay the reduced fee until approval is issued.</div>
              </div>
            )}

            {feePathway === 'disability_support' && accountType !== 'instructor' && (
              <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
                <label className={labelClass}>Learning accommodations (optional)</label>
                <textarea className={inputClass} rows={3} value={accommodationNeeds} onChange={e => setAccommodationNeeds(e.target.value)} placeholder="Tell us about any accessible formats or learning support that would help you. You do not need to disclose a diagnosis." />
                <p className="mt-2 text-xs text-slate-600">Disability support is free for registration, learning and certificates. This form does not request a medical diagnosis.</p>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3"><span className="text-sm font-bold text-slate-700">Fee summary</span><span className="text-xs font-bold uppercase text-slate-500">{accountType === 'instructor' ? 'Director review required' : feePathway.replace('_', ' ')}</span></div>
              {accountType === 'instructor' ? <p className="mt-2 text-sm text-slate-700">No learner course fee is selected for an instructor application. Teaching access requires Director approval.</p> : <div className="mt-3 space-y-1 text-sm text-slate-700"><div className="flex justify-between"><span>Learning fee</span><b>KSh {learningFee.toLocaleString('en-KE')}</b></div><div className="flex justify-between"><span>Certificate fee (when eligible)</span><b>KSh {certificateFee.toLocaleString('en-KE')}</b></div><div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900"><span>Total</span><span className="text-[#168BCB]">KSh {totalFee.toLocaleString('en-KE')}</span></div><p className="pt-1 text-xs text-slate-500">Fees are shown for transparency. This form does not collect payment or issue a certificate.</p></div>}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-between">
              <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={!canSubmit} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BCB] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#1175ad] disabled:cursor-not-allowed disabled:opacity-40">Review registration <ArrowRight className="h-4 w-4" /></button>
            </div>
          </form>
        ) : (
          <div className="space-y-5 p-5 text-center sm:p-8">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sky-100 text-[#168BCB]"><CheckCircle2 className="h-9 w-9" /></div>
            <div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#168BCB]">Registration details prepared</p><h3 className="mt-2 text-2xl font-extrabold text-slate-900">Thank you, {name}</h3><p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{accountType === 'instructor' || needsFinancialReview ? 'Your application requires Director review before instructor or discounted access can be granted.' : feePathway === 'disability_support' ? 'You selected the free disability-support pathway.' : 'Your standard pathway fee details are ready for the next payment-system step.'}</p></div>
            <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
              <div className="flex justify-between gap-3 py-1"><span className="text-slate-500">Account type</span><b className="text-slate-900">{accountType === 'individual' ? 'Individual Learner' : accountType === 'institutional' ? 'Institutional Learner' : 'Instructor / Facilitator'}</b></div>
              <div className="flex justify-between gap-3 py-1"><span className="text-slate-500">Fee pathway</span><b className="text-slate-900">{accountType === 'instructor' ? 'Instructor application' : feePathway === 'standard' ? 'Standard' : feePathway === 'financial_assistance' ? 'Financial assistance' : 'Disability support'}</b></div>
              {accountType !== 'instructor' && <div className="flex justify-between gap-3 border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Total fees</span><b className="text-[#168BCB]">KSh {totalFee.toLocaleString('en-KE')}</b></div>}
              <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">This is a local registration preview only. Secure account creation, database storage, email verification, payment processing and secure document upload are not connected yet. No account has been activated and no application has been delivered to the Director.</p>
            </div>
            <button type="button" onClick={onClose} className="rounded-lg bg-[#168BCB] px-8 py-3 text-sm font-extrabold text-white hover:bg-[#1175ad]">Close</button>
          </div>
        )}
      </div>
    </div>
  );
};
