import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type EnrollmentRequest = {
  enrollment_id: string;
  display_name: string;
  email: string | null;
  course_id: string;
  course_title: string;
  enrollment_type: string;
  tuition_fee_kes: number;
  certificate_fee_kes: number;
  enrolled_at: string;
};
type VerificationType = "offline_payment_verified" | "financial_aid_awarded" | "free_promotion_approved";

export const EnrollmentRequestsPanel: React.FC = () => {
  const [requests, setRequests] = useState<EnrollmentRequest[]>([]);
  const [verification, setVerification] = useState<Record<string, VerificationType>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const getToken = useCallback(async () => {
    if (!authClient) throw new Error("Academy authentication is not configured.");
    const session = await authClient.getSession({ query: {} });
    if (!session.data?.user) throw new Error("Sign in with an administrator account.");
    const token = await authClient.token({ query: {} });
    if (!token.data?.token) throw new Error("Your session token is unavailable.");
    return token.data.token;
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/enrollments", { headers: { Authorization: "Bearer " + token }, cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Enrollment requests could not be loaded.");
      setRequests(body.requests || []);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Enrollment review is unavailable.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => { void load(); }, [load]);

  const approve = async (request: EnrollmentRequest) => {
    const verificationType = verification[request.enrollment_id] || "offline_payment_verified";
    const approvalNote = (notes[request.enrollment_id] || "").trim();
    if (approvalNote.length < 10) {
      setMessage("A manual verification note of at least 10 characters is required.");
      return;
    }
    setBusy(request.enrollment_id);
    setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/enrollments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ enrollmentId: request.enrollment_id, verificationType, approvalNote }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Enrollment approval was not accepted.");
      setRequests(current => current.filter(item => item.enrollment_id !== request.enrollment_id));
      setMessage("Enrollment activated for " + request.display_name + " — " + request.course_title + ".");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Enrollment approval failed.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="mt-8 space-y-5 border border-[#009EDB]/30 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Student administration</p>
          <h2 className="text-xl font-black text-slate-900">Pending enrollment requests</h2>
          <p className="mt-1 text-sm text-slate-600">Approval is manual. Confirm payment outside the platform or verify a financial-aid/free-promotion award before activating access. No payment is collected here.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading} className="border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40">Refresh</button>
      </div>
      {loading ? <p className="text-sm text-slate-600">Loading enrollment requests…</p> : requests.length === 0 ? <p className="border border-slate-200 p-4 text-sm text-slate-600">No pending enrollment requests.</p> : (
        <div className="space-y-4">
          {requests.map(request => (
            <article key={request.enrollment_id} className="space-y-3 border border-slate-200 p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <div><h3 className="font-bold text-slate-900">{request.course_title}</h3><p className="text-xs text-slate-600">{request.course_id} · {request.display_name} · {request.email || "Email unavailable"}</p><p className="text-xs text-slate-500">Requested {new Date(request.enrolled_at).toLocaleString()}</p></div>
                <span className="h-fit bg-[#E5E7EB] px-2 py-1 text-xs font-bold text-slate-700">PENDING</span>
              </div>
              <p className="text-sm text-slate-700">Listed tuition: KSh {Number(request.tuition_fee_kes).toLocaleString()} · Certificate fee: KSh {Number(request.certificate_fee_kes).toLocaleString()}</p>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="block text-xs font-bold text-slate-700">Manual verification type
                  <select value={verification[request.enrollment_id] || "offline_payment_verified"} onChange={event => setVerification(current => ({ ...current, [request.enrollment_id]: event.target.value as VerificationType }))} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900">
                    <option value="offline_payment_verified">Offline payment verified</option>
                    <option value="financial_aid_awarded">Financial aid formally awarded</option>
                    <option value="free_promotion_approved">Free promotion formally approved</option>
                  </select>
                </label>
                <label className="block text-xs font-bold text-slate-700">Approval evidence / reference (no sensitive documents)
                  <textarea value={notes[request.enrollment_id] || ""} onChange={event => setNotes(current => ({ ...current, [request.enrollment_id]: event.target.value }))} rows={2} maxLength={500} placeholder="Record what was checked and the approval basis…" className="mt-1 w-full border border-slate-300 p-2 text-sm font-normal text-slate-900"/>
                </label>
              </div>
              <button type="button" onClick={() => void approve(request)} disabled={busy === request.enrollment_id || (notes[request.enrollment_id] || "").trim().length < 10} className="bg-[#009EDB] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{busy === request.enrollment_id ? "Approving…" : "Approve and activate access"}</button>
            </article>
          ))}
        </div>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
    </section>
  );
};
