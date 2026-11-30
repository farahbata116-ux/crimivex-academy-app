import React, { useState } from 'react';
import { Course, CadetProfile, FinancialStatusCategory } from '../types';
import { HeartHandshake, Upload, CheckCircle2, X, FileCheck, Info } from 'lucide-react';

type RefereeType =
  | 'Deputy County Commissioner (DCC)'
  | 'District Officer (DO)'
  | 'Chief'
  | 'Religious or community leader'
  | 'Politician'
  | 'Other recognised community representative';

interface FinancialAidModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  cadet: CadetProfile;
  onApplyAid: (
    courseId: string,
    status: FinancialStatusCategory,
    docName: string,
    docType: string,
    reason: string,
    refereeType: string,
    refereeName: string,
    refereeComments: string
  ) => void;
}

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-[#168BCB] focus:ring-2 focus:ring-[#168BCB]/15';

export const FinancialAidModal: React.FC<FinancialAidModalProps> = ({
  isOpen, onClose, course, cadet, onApplyAid,
}) => {
  const [category, setCategory] = useState<'Orphan' | 'School dropout' | 'Financial hardship'>('Financial hardship');
  const [circumstances, setCircumstances] = useState('');
  const [refereeType, setRefereeType] = useState<RefereeType>('Chief');
  const [refereeName, setRefereeName] = useState('');
  const [refereeComments, setRefereeComments] = useState('');
  const [letter, setLetter] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !course) return null;

  const canSubmit =
    circumstances.trim().length >= 20 &&
    refereeName.trim().length >= 2 &&
    refereeComments.trim().length >= 10 &&
    !!letter;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    const status: FinancialStatusCategory =
      category === 'Orphan' ? 'Orphan Student' : 'Financially Disadvantaged';
    const docType =
      category === 'Orphan'
        ? 'Orphan Status Certificate'
        : refereeType === 'Chief' ||
            refereeType === 'Deputy County Commissioner (DCC)' ||
            refereeType === 'District Officer (DO)'
          ? 'Government Admin Recommendation'
          : 'Financial Hardship Letter';

    onApplyAid(
      course.id,
      status,
      letter.name,
      docType,
      `${category}: ${circumstances.trim()}`,
      refereeType,
      refereeName.trim(),
      refereeComments.trim()
    );
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5">
      <div className="relative my-auto max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#F28C28] text-white"><HeartHandshake className="h-5 w-5" /></div>
            <div><p className="text-xs font-extrabold uppercase tracking-widest text-[#168BCB]">CRIMIVEX ACADEMY</p><h2 className="font-extrabold text-slate-900">Financial Assistance Application</h2></div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7">
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#168BCB]">Reduced-fee pathway · Director approval required</p>
              <p className="mt-1 text-sm text-slate-700">Course: <b>{course.title}</b></p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div><span className="block text-xs text-slate-500">Learning fee after approval</span><b className="text-slate-900">KSh 1,500</b></div>
                <div><span className="block text-xs text-slate-500">Certificate fee after eligibility</span><b className="text-slate-900">KSh 1,000</b></div>
              </div>
              <p className="mt-2 text-xs font-bold text-[#168BCB]">Total: KSh 2,500 after approval</p>
            </div>

            <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Reason for assistance *</label>
              <select className={inputClass} value={category} onChange={e => setCategory(e.target.value as typeof category)}>
                <option>Orphan</option><option>School dropout</option><option>Financial hardship</option>
              </select>
            </div>
            <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Explain your circumstances (minimum 20 characters) *</label>
              <textarea className={inputClass} rows={4} value={circumstances} onChange={e => setCircumstances(e.target.value)} placeholder="Explain why you are requesting financial assistance..." /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Referee category *</label>
                <select className={inputClass} value={refereeType} onChange={e => setRefereeType(e.target.value as RefereeType)}>
                  <option>Deputy County Commissioner (DCC)</option><option>District Officer (DO)</option><option>Chief</option><option>Religious or community leader</option><option>Politician</option><option>Other recognised community representative</option>
                </select>
              </div>
              <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Referee full name and position *</label><input className={inputClass} value={refereeName} onChange={e => setRefereeName(e.target.value)} placeholder="Name and position" /></div>
            </div>
            <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Referee comments / recommendation *</label><textarea className={inputClass} rows={3} value={refereeComments} onChange={e => setRefereeComments(e.target.value)} placeholder="Supporting comments from the referee..." /></div>
            <div><label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">Signed verification / recommendation letter *</label><input className={inputClass} type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" onChange={e => setLetter(e.target.files?.[0] || null)} /><p className="mt-1 text-xs text-slate-500">{letter ? `Selected: ${letter.name}` : 'Attach the signed letter. Secure upload is not connected in this prototype.'}</p></div>

            <div className="flex gap-2 rounded-lg border border-orange-200 bg-orange-50 p-3 text-xs leading-relaxed text-slate-700"><Info className="h-4 w-4 shrink-0 text-[#F28C28]" />Submitting an application does not mean it is approved. Do not pay the reduced fee or expect course access until the Director's decision is recorded.</div>
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-between">
              <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-600">Cancel</button>
              <button type="submit" disabled={!canSubmit} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BCB] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#1175ad] disabled:opacity-40"><FileCheck className="h-4 w-4" />Submit for Director review</button>
            </div>
          </form>
        ) : (
          <div className="space-y-4 p-7 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sky-100 text-[#168BCB]"><CheckCircle2 className="h-9 w-9" /></div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#168BCB]">Application recorded in this session</p>
            <h3 className="text-2xl font-extrabold text-slate-900">Pending Director review</h3>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-600">Your application details have been added to the current browser session. They have not been uploaded to a secure database or delivered to the Director. Course access and reduced fees are not approved yet.</p>
            <p className="text-sm font-bold text-slate-700">If approved: KSh 1,500 learning + KSh 1,000 certificate.</p>
            <button type="button" onClick={onClose} className="rounded-lg bg-[#168BCB] px-8 py-3 text-sm font-extrabold text-white">Close</button>
          </div>
        )}
      </div>
    </div>
  );
};
