import React, { useEffect, useState } from "react";

type Admission = {
  application_id: string;
  display_name: string;
  email: string;
  course_title: string;
  pathway: "standard" | "financial_aid" | "disability_support";
  status: string;
  payment_status: string;
  aid_award_type?: string;
  campaign_code?: string | null;
  campaign_award_slot?: number | null;
  approved_tuition_fee_kes?: number | null;
  approved_certificate_fee_kes?: number | null;
  supporting_authority?: string | null;
  supporting_letter_reference?: string | null;
  applicant_statement?: string | null;
  accommodation_request?: string | null;
  review_note?: string | null;
  submitted_at: string;
};

const labels: Record<string, string> = {
  submitted: "Submitted", under_review: "Under review",
  more_information_required: "More information required",
  approved: "Approved", declined: "Declined", waitlisted: "Waitlisted",
};

export const AdmissionAdminView: React.FC = () => {
  const [applications, setApplications] = useState<Admission[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [receipts, setReceipts] = useState<Record<string, string>>({});
  const [aidTypes, setAidTypes] = useState<Record<string, string>>({});
  const [aidTuition, setAidTuition] = useState<Record<string, string>>({});
  const [aidCertificate, setAidCertificate] = useState<Record<string, string>>({});
  const [campaignAwards, setCampaignAwards] = useState<Record<string, boolean>>({});
  const [decisions, setDecisions] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const response = await fetch("/api/admin/admissions", { cache: "no-store", credentials: "same-origin" });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Unable to load admission applications.");
    setApplications(body.applications || []);
  };

  useEffect(() => { void load().catch(e => setError(e.message || "Admission queue unavailable.")); }, []);

  const review = async (app: Admission) => {
    setBusyId(app.application_id); setError(""); setMessage("");
    const status = decisions[app.application_id] || "under_review";
    const receiptReference = receipts[app.application_id] || "";
    const verifyPayment = app.pathway === "standard" && status === "approved";
    const aidAwardType = aidTypes[app.application_id] || "full";
    if (verifyPayment && receiptReference.trim().length < 4) {
      setBusyId(""); setError("Enter the verified receipt reference before approving a standard application."); return;
    }
    try {
      const response = await fetch("/api/admin/admissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          applicationId: app.application_id, status,
          note: notes[app.application_id] || "",
          verifyPayment, receiptReference, aidAwardType,
          approvedTuitionFeeKes: aidTuition[app.application_id],
          approvedCertificateFeeKes: aidCertificate[app.application_id],
          awardCampaign: campaignAwards[app.application_id] === true,
        }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Review decision could not be saved.");
      setMessage(status === "approved"
        ? "Admission approved and course enrolment activated."
        : "Application review decision saved.");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Review decision could not be saved.");
    } finally { setBusyId(""); }
  };

  return (
    <section className="border border-[#009EDB]/30 bg-white p-5 space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Admissions control</p>
        <h2 className="text-xl font-black text-slate-900">Pathway application review</h2>
        <p className="text-sm text-slate-600">Review learner applications. Disability-support details are visible only in this authorised administrator area. Keep notes factual and limited to the decision.</p>
      </div>
      {error && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      {applications.length === 0 ? <p className="text-sm text-slate-500">No pathway applications are waiting in this queue.</p> : (
        <div className="space-y-4">
          {applications.map(app => {
            const final = ["approved", "declined"].includes(app.status);
            return (
              <article key={app.application_id} className="border border-[#E5E7EB] p-4 space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">{app.display_name} · {app.course_title}</h3>
                    <p className="text-xs text-slate-500">{app.email} · {new Date(app.submitted_at).toLocaleString()}</p>
                    <p className="mt-1 text-xs font-bold text-[#009EDB]">{app.pathway.replaceAll("_", " ").toUpperCase()} · {labels[app.status] || app.status}</p>
                  </div>
                  <span className="text-xs text-slate-600">Payment: {app.payment_status.replaceAll("_", " ")}</span>
                </div>
                {app.campaign_code && <p className="text-xs font-bold text-[#D4AF37]">Campaign code: {app.campaign_code} · {app.campaign_award_slot ? `Award place #${app.campaign_award_slot} allocated` : "No campaign place allocated"} · maximum 10 awards.</p>}
                {app.supporting_authority && <p className="text-sm text-slate-700"><strong>Authority:</strong> {app.supporting_authority} · <strong>Letter reference:</strong> {app.supporting_letter_reference}</p>}
                {app.applicant_statement && <p className="text-sm text-slate-700 whitespace-pre-wrap"><strong>Applicant statement:</strong> {app.applicant_statement}</p>}
                {app.accommodation_request && <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3"><p className="text-xs font-bold text-slate-900">Confidential learning accommodation request</p><p className="text-sm text-slate-700 whitespace-pre-wrap">{app.accommodation_request}</p></div>}
                {app.review_note && <p className="text-xs text-slate-600"><strong>Previous review note:</strong> {app.review_note}</p>}
                {!final && (
                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="block text-xs font-semibold text-slate-700">Decision
                      <select value={decisions[app.application_id] || "under_review"} onChange={e => setDecisions(old => ({...old,[app.application_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 bg-white p-2.5 text-sm text-slate-900">
                        <option value="under_review">Under review</option>
                        <option value="more_information_required">More information required</option>
                        <option value="waitlisted">Waitlisted</option>
                        <option value="declined">Declined</option>
                        <option value="approved">Approve and activate enrolment</option>
                      </select>
                    </label>
                    {app.pathway === "standard" && <label className="block text-xs font-semibold text-slate-700">Verified receipt reference (required for approval)
                      <input value={receipts[app.application_id] || ""} onChange={e => setReceipts(old => ({...old,[app.application_id]:e.target.value}))} maxLength={160} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900" placeholder="Enter confirmed receipt reference"/>
                    </label>}
                    {app.pathway === "financial_aid" && (
                      <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3 space-y-2">
                        <label className="block text-xs font-semibold text-slate-700">Financial-aid award
                          <select value={aidTypes[app.application_id] || "full"} onChange={e => setAidTypes(old => ({...old,[app.application_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 bg-white p-2.5 text-sm text-slate-900">
                            <option value="full">Full support — KSh 0 tuition and certificate</option>
                            <option value="partial">Partial support — set payable balance</option>
                          </select>
                        </label>
                        {(aidTypes[app.application_id] || "full") === "partial" && (
                          <div className="grid grid-cols-2 gap-2">
                            <label className="block text-xs font-semibold text-slate-700">Tuition payable (KSh)
                              <input type="number" min="0" step="1" value={aidTuition[app.application_id] || ""} onChange={e => setAidTuition(old => ({...old,[app.application_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900"/>
                            </label>
                            <label className="block text-xs font-semibold text-slate-700">Certificate payable (KSh)
                              <input type="number" min="0" step="1" value={aidCertificate[app.application_id] || ""} onChange={e => setAidCertificate(old => ({...old,[app.application_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900"/>
                            </label>
                          </div>
                        )}
                        <p className="text-[11px] text-slate-600">The payable amounts are checked against the course fee schedule before approval.</p>
                      </div>
                    )}
                    {app.pathway === "financial_aid" && app.campaign_code === "CRIMIDEC26" && !app.campaign_award_slot && (decisions[app.application_id] || "under_review") === "approved" && (
                      <label className="flex items-start gap-2 border border-[#D4AF37] bg-[#FFD700]/10 p-3 text-xs text-slate-700">
                        <input type="checkbox" checked={campaignAwards[app.application_id] || false} onChange={e => setCampaignAwards(old => ({...old,[app.application_id]:e.target.checked}))} className="mt-0.5"/>
                        <span>Allocate a CRIMIDEC26 campaign place after approval (first ten awards only). The code itself does not grant a place.</span>
                      </label>
                    )}
                    <label className="block text-xs font-semibold text-slate-700 md:col-span-2">Review note
                      <textarea value={notes[app.application_id] || ""} onChange={e => setNotes(old => ({...old,[app.application_id]:e.target.value}))} maxLength={2000} rows={2} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900" placeholder="Record the decision basis or information required."/>
                    </label>
                    <div className="md:col-span-2">
                      <button disabled={busyId === app.application_id} onClick={() => void review(app)} className="bg-[#009EDB] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{busyId === app.application_id ? "Saving…" : "Save review decision"}</button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
