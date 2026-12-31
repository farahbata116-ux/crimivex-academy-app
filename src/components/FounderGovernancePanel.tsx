import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type Gate = {
  gate_key: string;
  label: string;
  description: string;
  enabled: boolean;
  approval_note: string | null;
  approved_at: string | null;
};

export const FounderGovernancePanel: React.FC = () => {
  const [gates, setGates] = useState<Gate[]>([]);
  const [approvalNote, setApprovalNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const getToken = useCallback(async () => {
    if (!authClient) throw new Error("Academy authentication is not configured.");
    const session = await authClient.getSession({ query: {} });
    if (!session.data?.user) throw new Error("Sign in with the configured Founder account.");
    const token = await authClient.token({ query: {} });
    if (!token.data?.token) throw new Error("Your session token is unavailable.");
    return token.data.token;
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/governance", {
        headers: { Authorization: "Bearer " + token },
        cache: "no-store",
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Founder governance could not be loaded.");
      setGates(body.gates || []);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Founder governance is unavailable.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => { void load(); }, [load]);

  const changeGate = async (gate: Gate) => {
    const enabled = !gate.enabled;
    if (enabled && approvalNote.trim().length < 10) {
      setMessage("Enter a Founder approval reason of at least 10 characters before enabling a gate.");
      return;
    }
    setBusyKey(gate.gate_key);
    setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/governance", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ gateKey: gate.gate_key, enabled, approvalNote: approvalNote.trim() }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Governance change was not accepted.");
      setGates(current => current.map(item => item.gate_key === gate.gate_key ? body.gate : item));
      setApprovalNote("");
      setMessage(gate.label + ": " + (enabled ? "approved and enabled" : "locked") + ".");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Governance change failed.");
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <section className="mt-8 space-y-5 border border-[#D4AF37]/50 bg-white p-5 md:p-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">CRIMIVEX Academy • Founder authority</p>
        <h2 className="text-xl font-black text-slate-900">Release governance gates</h2>
        <p className="mt-1 text-sm text-slate-600">All gates start locked. Only the configured Founder account can approve changes. Every approval records the reason, identity and timestamp.</p>
      </div>
      <label className="block text-sm font-semibold text-slate-700">
        Founder approval reason (required when enabling)
        <textarea value={approvalNote} onChange={event => setApprovalNote(event.target.value)} maxLength={500} rows={2} placeholder="Record the decision and evidence supporting this release approval…" className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/>
      </label>
      {loading ? <p className="text-sm text-slate-600">Loading Founder release gates…</p> : gates.length === 0 ? <p className="text-sm text-slate-600">No governance gates are available.</p> : (
        <div className="space-y-3">
          {gates.map(gate => (
            <article key={gate.gate_key} className="flex flex-col gap-3 border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-slate-900">{gate.label}</h3>
                  <span className={gate.enabled ? "bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-800" : "bg-[#E5E7EB] px-2 py-1 text-xs font-bold text-slate-700"}>{gate.enabled ? "ENABLED" : "LOCKED"}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{gate.description}</p>
                {gate.approval_note && <p className="mt-2 text-xs text-slate-500">Approval record: {gate.approval_note}{gate.approved_at ? " · " + new Date(gate.approved_at).toLocaleString() : ""}</p>}
              </div>
              <button type="button" onClick={() => void changeGate(gate)} disabled={busyKey === gate.gate_key || (!gate.enabled && approvalNote.trim().length < 10)} className={gate.enabled ? "shrink-0 border border-red-300 px-4 py-2 text-sm font-bold text-red-700 disabled:opacity-40" : "shrink-0 bg-[#D4AF37] px-4 py-2 text-sm font-bold text-[#222222] disabled:opacity-40"}>{busyKey === gate.gate_key ? "Saving…" : gate.enabled ? "Lock gate" : "Approve & enable"}</button>
            </article>
          ))}
        </div>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      <div className="flex justify-end"><button type="button" onClick={() => void load()} disabled={loading} className="border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40">Refresh gates</button></div>
    </section>
  );
};
