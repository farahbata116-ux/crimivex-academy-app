import React, { useState } from 'react';
import { CadetProfile, FinancialStatusCategory } from '../types';
import { 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  FileText, 
  CheckCircle2, 
  X, 
  HeartHandshake,
  Award,
  Sparkles
} from 'lucide-react';

const APPLICATION_INTAKE_ENABLED = false;

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  cadet: CadetProfile;
  onRegister: (updatedProfile: Partial<CadetProfile>) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  cadet,
  onRegister,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [financialStatus, setFinancialStatus] = useState<FinancialStatusCategory>(cadet.financialStatus || 'Standard Cadet');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [promoCode, setPromoCode] = useState(() => new URLSearchParams(window.location.search).get('promo') || '');
  const [promoError, setPromoError] = useState('');
  const [submissionReference, setSubmissionReference] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!APPLICATION_INTAKE_ENABLED) {
      setPromoError('Application intake is temporarily paused while the complete privacy notice and retention policy are finalised. No information has been submitted.');
      return;
    }
    const normalizedPromoCode = promoCode.trim().toUpperCase();
    if (normalizedPromoCode && normalizedPromoCode !== 'CRIMIDEC26') {
      setPromoError('That code is not recognised. Check the code and try again.');
      return;
    }
    if (!consent) {
      setPromoError('Please read the data-use notice and provide consent before submitting.');
      return;
    }
    setPromoError('');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/sponsorship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name,
          email,
          phone,
          financialStatus,
          promoCode: normalizedPromoCode || null,
          supportingDocumentType: null,
          supportingDocumentName: null,
          applicantConsent: consent,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Unable to submit your application. Please try again.');
      }
      setSubmissionReference(result.application?.submission_reference || '');
      onRegister({
        name,
        email,
        phone,
        financialStatus,
        promoCodeUsed: normalizedPromoCode || undefined,
      });
      setStep('success');
    } catch (error) {
      setPromoError(error instanceof Error ? error.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-zinc-900 border border-white/20 max-w-xl w-full p-6 md:p-8 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white text-xs font-mono font-black uppercase flex items-center space-x-1"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Header */}
            <div className="space-y-2 border-b border-cyan-500/30 pb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 bg-cyan-950 border border-cyan-500/50 text-cyan-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-cyan-400 font-mono font-black uppercase tracking-widest block">
                    CRIMIVEX ACADEMY • APPLICATION FORM
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono">
                    Criminology • Criminal Justice • Forensic Science • Cybersecurity
                  </span>
                </div>
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight pt-1">
                LEARNER APPLICATION — MANUAL REVIEW
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                This form is a prototype for sponsorship/assistance applications. Intake is temporarily paused until the complete privacy notice and retention policy are approved. It does not create a permanent learner account, approve funding, activate course access or issue a certificate.
              </p>
            </div>

            <div className="border border-amber-500/50 bg-amber-950/30 p-3 text-amber-100 text-xs font-mono">APPLICATION INTAKE PAUSED. The form is read-only until the complete privacy notice and retention policy are approved. No details entered here will be submitted.</div>
            <fieldset disabled={!APPLICATION_INTAKE_ENABLED} className="space-y-5">
            {/* General Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">FULL STUDENT NAME *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-black border border-white/10 pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">EMAIL ADDRESS *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-black border border-white/10 pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">PHONE NUMBER</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number (optional)"
                    className="w-full bg-black border border-white/10 pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

            </div>

            {/* December 2026 promotional code */}
            <div className="bg-cyan-950/40 border border-cyan-500/40 p-4 space-y-2">
              <label className="text-[10px] font-mono uppercase text-cyan-300 font-bold">DECEMBER 2026 PROMOTIONAL CODE (OPTIONAL)</label>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoError(''); }}
                placeholder="Enter CRIMIDEC26"
                maxLength={24}
                className="w-full bg-black border border-cyan-500/30 px-3 py-2 text-xs font-mono text-white uppercase focus:outline-none focus:border-cyan-400"
              />
              {promoError && <p role="alert" className="text-xs text-red-400">{promoError}</p>}
              {promoCode.trim().toUpperCase() === 'CRIMIDEC26' && (
                <p className="text-[11px] text-cyan-200">Code recognised. Your application will be considered for the first-10 eligible learner training-fee sponsorship campaign. Approval is subject to review and confirmation; this code does not itself grant a waiver.</p>
              )}
              <p className="text-[10px] text-zinc-400">Campaign code: CRIMIDEC26 • December 2026 • limited to 10 eligible learners.</p>
            </div>

            {/* Financial Status & Sponsorship Category */}
            <div className="bg-black/60 border border-white/10 p-4 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-black text-red-500 uppercase tracking-widest font-mono">
                <HeartHandshake className="w-4 h-4" />
                <span>TUITION & FINANCIAL ASSISTANCE CATEGORY</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                The listed standard mini-course tuition is KSh 3,000. Certificate issuance is not available. Applicants in the categories below may request assistance. Any waiver is discretionary, subject to eligibility review, available funding and written confirmation; no category automatically qualifies for free tuition.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {[
                  { id: 'Standard Cadet', label: 'Standard Cadet', sub: 'Course fee listed • no certificate service' },
                  { id: 'Orphan Student', label: 'Orphan Student', sub: 'Request assistance • review required' },
                  { id: 'Person with Disability (PWD)', label: 'Disability / PWD', sub: 'Assistance request • review required' },
                  { id: 'Financially Disadvantaged', label: 'Financially Disadvantaged', sub: 'Assistance request • review required' },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setFinancialStatus(item.id as FinancialStatusCategory)}
                    className={`p-3 text-left border text-xs transition ${
                      financialStatus === item.id
                        ? 'bg-red-600 border-red-500 text-white font-bold'
                        : 'bg-zinc-900 border-white/10 text-zinc-300 hover:border-red-600/50'
                    }`}
                  >
                    <p className="font-black uppercase tracking-wider">{item.label}</p>
                    <p className="text-[10px] opacity-80 mt-0.5 font-mono">{item.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Document Verification Upload (If applying for aid) */}
            {financialStatus !== 'Standard Cadet' && (
              <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-black text-emerald-400 uppercase tracking-wider font-mono">
                  <FileText className="w-4 h-4" />
                  <span>SUPPORTING DOCUMENTS — NOT ACCEPTED THROUGH THIS FORM</span>
                </div>
                <p className="text-[11px] text-zinc-300">
                  You may be asked for relevant supporting evidence during a later review. Secure document submission is not available yet. Do not enter or send National ID details, medical records, death certificates, or other sensitive documents through this form.
                </p>

              </div>
            )}

            <div className="border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-3">
              <p className="text-[11px] text-slate-200 leading-relaxed">
                <strong>Data-use notice:</strong> If intake is re-enabled after privacy approval, your name, email, optional phone number, selected assistance category and optional campaign code would be sent to CRIMIVEX Academy's application service. If the database service is configured, application details and an audit entry would be stored for review and follow-up. This form does not send a National ID number or upload supporting documents. Do not enter sensitive personal, medical or identity information in free-text fields. Application intake is paused; this notice is a draft and is not a complete privacy policy.
              </p>
              <label className="flex items-start gap-2 text-xs text-white">
                <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
                <span>I have read this data-use notice and consent to the processing of the listed application information for review and follow-up.</span>
              </label>
            </div>

            </fieldset>
            {/* Buttons */}
            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-widest"
              >
                CANCEL
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !APPLICATION_INTAKE_ENABLED}
                className="px-8 py-3 bg-red-600 hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <span>SUBMITTING APPLICATION...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{APPLICATION_INTAKE_ENABLED ? 'SUBMIT APPLICATION' : 'APPLICATION INTAKE PAUSED'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Registration Success Screen */
          <div className="text-center py-6 space-y-5">
            <div className="w-16 h-16 bg-red-600 text-white rounded-none flex items-center justify-center mx-auto shadow-2xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-black uppercase text-red-500 tracking-widest">
                APPLICATION RECEIVED — PENDING REVIEW
              </span>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                WELCOME TO CRIMIVEX ACADEMY
              </h2>
              <p className="text-xs text-zinc-400 max-w-md mx-auto font-mono">
                Your application reference: <strong className="text-white">{submissionReference}</strong>. Keep this reference for follow-up. No permanent learner account or cadet number has been created. 
                {promoCode.trim().toUpperCase() === 'CRIMIDEC26' && (
                  <span className="text-cyan-300 font-bold block mt-2">Promotional code recorded: CRIMIDEC26. Campaign eligibility is pending review; no sponsorship has been automatically approved.</span>
                )}
                {financialStatus !== 'Standard Cadet' ? (
                  <span className="text-emerald-400 font-bold block mt-2">
                    Your selected assistance category is recorded for manual review. No sponsorship or fee waiver has been approved. Supporting documents have not been collected or verified.
                  </span>
                ) : (
                  <span className="block mt-2 text-zinc-300">
                    Your application has been recorded for review. Course access, payment and certificate services are not connected through this prototype. No accredited qualification or certificate has been issued.
                  </span>
                )}
              </p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 bg-red-600 hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition"
            >
              BROWSE MINI-COURSES CATALOG NOW
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
