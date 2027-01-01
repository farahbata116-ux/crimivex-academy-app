import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type Candidate = {
  enrollment_id: string; course_id: string; course_title: string; student_name: string;
  badge_number: string | null; score: number; submitted_at: string;
  completed_lessons: number; expected_lessons: number;
};
type Issued = {
  certificate_id: string; certificate_status: string; grade: string; issued_at: string;
  student_name: string; course_id: string; course_title: string;
};

async function getToken() {
  if (!authClient) throw new Error("Secure Academy authentication is unavailable.");
  const result = await authClient.token({ query: {} });
  if (!result.data?.token) throw new Error("Your secure session has expired. Sign in again.");
  return result.data.token;
}

export const FounderCertificateReviewPanel: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [issued, setIssued] = useState<Issued[]>([]);
  const [issuanceEnabled, setIssuanceEnabled] = useState(false);
  const [approvalNotes, setApprovalNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/certificates", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Certificate review could not be loaded.");
      setCandidates(body.candidates || []);
      setIssued(body.issued || []);
      setIssuanceEnabled(body.issuanceEnabled === true);
    } catch (err: any) { setError(err.message || "Certificate review is unavailable."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const issue = async (candidate: Candidate) => {
    const note = (approvalNotes[candidate.enrollment_id] || "").trim();
    if (note.length < 10) { setError("Enter a specific Founder approval reason of at least 10 characters."); return; }
    setBusy(candidate.enrollment_id); setError(""); setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ enrollmentId: candidate.enrollment_id, approvalNote: note })
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Certificate could not be issued.");
      setMessage(`Issued ${body.certificate.certificate_id} to ${body.studentName}. Verification is available on the public certificate page.`);
      setApprovalNotes(current => ({ ...current, [candidate.enrollment_id]: "" }));
      await load();
    } catch (err: any) { setError(err.message || "Certificate issuance failed."); }
    finally { setBusy(null); }
  };

  return (
    <section className="border border-[#D4AF37]/60 bg-white p-5 md:p-7 space-y-5">
      <div className="flex flex-wrap justify-between items-start gap-3">
        <div><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#D4AF37]">CRIMIVEX Academy • Founder authority</p><h2 className="mt-1 text-xl font-black text-slate-900">Assessment review &amp; certificate register</h2><p className="mt-1 text-sm text-slate-600">Only the configured Founder account can access this register and approve an individual award.</p></div>
        <button type="button" onClick={() => void load()} className="border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700">Refresh records</button>
      </div>
      <div className={`border p-3 text-sm ${issuanceEnabled ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-amber-300 bg-amber-50 text-amber-900"}`}>
        <strong>Live issuance gate: {issuanceEnabled ? "ENABLED" : "LOCKED"}</strong>
        <p className="mt-1 text-xs">{issuanceEnabled ? "Eligible awards may be issued after a separate Founder approval note for each learner." : "Issuance is safely disabled. Review and candidate eligibility remain visible; approve the live_certificate_issuance gate in Founder governance only after the certificate workflow is ready."}</p>
      </div>
      {loading && <p className="text-sm text-slate-600">Loading verified assessment and completion records…</p>}
      {error && <p role="alert" className="border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">{message}</p>}
      <div className="space-y-3">
        <div className="flex justify-between items-center gap-3"><h3 className="font-black text-slate-900">Eligible learners awaiting Founder review</h3><span className="text-xs text-slate-500">{candidates.length} candidates</span></div>
        {candidates.length === 0 && !loading && <p className="border border-slate-200 p-4 text-sm text-slate-600">No eligible learners yet. A learner appears here only after completing every published lesson and passing the final assessment at {80}% or higher.</p>}
        {candidates.map(candidate => <article key={candidate.enrollment_id} className="border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap justify-between gap-2"><div><p className="font-bold text-slate-900">{candidate.student_name || "Student name not supplied"}</p><p className="text-xs text-slate-500">{candidate.course_id} · {candidate.course_title}</p></div><div className="text-right"><p className="text-lg font-black text-[#009EDB]">{Number(candidate.score).toFixed(0)}%</p><p className="text-[10px] uppercase text-slate-500">Passed assessment</p></div></div>
          <p className="text-xs text-slate-600">Lesson completion: {candidate.completed_lessons}/{candidate.expected_lessons} · Final assessment: {new Date(candidate.submitted_at).toLocaleString()} · Badge: {candidate.badge_number || "Not assigned"}</p>
          <label className="block text-xs font-bold text-slate-700">Founder approval reason
            <textarea value={approvalNotes[candidate.enrollment_id] || ""} onChange={event => setApprovalNotes(current => ({ ...current, [candidate.enrollment_id]: event.target.value }))} rows={2} maxLength={500} placeholder="Record why this learner's completion has been reviewed and approved…" className="mt-1 w-full border border-slate-300 p-3 text-sm font-normal"/>
          </label>
          <button type="button" disabled={!issuanceEnabled || busy === candidate.enrollment_id || (approvalNotes[candidate.enrollment_id] || "").trim().length < 10} onClick={() => void issue(candidate)} className="bg-[#009EDB] px-5 py-3 text-xs font-black uppercase tracking-widest text-white disabled:cursor-not-allowed disabled:opacity-40">{busy === candidate.enrollment_id ? "Issuing…" : "Approve & issue certificate"}</button>
        </article>)}
      </div>
      <div className="border-t border-slate-200 pt-4 space-y-3">
        <div className="flex justify-between gap-2"><h3 className="font-black text-slate-900">Issued certificate register</h3><span className="text-xs text-slate-500">{issued.length} records</span></div>
        {issued.length === 0 && <p className="text-sm text-slate-600">No certificates have been issued. Drafts are not counted as awards.</p>}
        {issued.map(item => <div key={item.certificate_id} className="flex flex-wrap justify-between gap-2 border border-slate-200 p-3 text-sm"><div><p className="font-bold text-slate-900">{item.certificate_id}</p><p className="text-xs text-slate-600">{item.student_name} · {item.course_id} — {item.course_title}</p></div><div className="text-right"><p className="font-bold uppercase text-xs">{item.certificate_status}</p><p className="text-xs text-slate-500">{item.issued_at ? new Date(item.issued_at).toLocaleDateString() : "—"}</p></div></div>)}
      </div>
      <p className="text-[10px] leading-relaxed text-slate-500">Certificates confirm CRIMIVEX Academy short-course completion only. They are not government-accredited degrees or diplomas. Every issued record is uniquely registered and publicly verifiable.</p>
    </section>
  );
};
