import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type OutboxMessage = {
  outbox_id: string;
  ticket_reference: string;
  recipient_redacted: string;
  template_key: string;
  subject: string;
  status: "pending" | "processing" | "sent" | "failed";
  attempt_count: number;
  next_attempt_at: string | null;
  last_error_redacted: string | null;
  created_at: string;
  sent_at: string | null;
};

export const EmailRetryQueuePanel: React.FC = () => {
  const [messages, setMessages] = useState<OutboxMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [notice, setNotice] = useState("");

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
      const response = await fetch("/api/academy/admin/email-outbox", {
        headers: { Authorization: "Bearer " + token },
        cache: "no-store",
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Email queue could not be loaded.");
      setMessages(body.messages || []);
      setNotice("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Email queue is unavailable.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => { void load(); }, [load]);

  const retry = async () => {
    setRetrying(true);
    setNotice("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/email-outbox", {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Email retry could not start.");
      setNotice("Retry completed: " + body.sent + " sent, " + body.failed + " failed, " + body.skipped + " skipped.");
      await load();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Email retry could not start.");
      await load();
    } finally {
      setRetrying(false);
    }
  };

  const pendingCount = messages.filter(item => item.status === "pending" || item.status === "failed").length;

  return (
    <section className="mt-8 space-y-5 border border-[#009EDB]/30 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Outbound notifications</p>
          <h2 className="text-xl font-black text-slate-900">Redacted email retry queue</h2>
          <p className="mt-1 text-sm text-slate-600">The queue stores masked recipient addresses and ticket references only. Delivery requires a configured email-provider credential and verified sender address.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void load()} disabled={loading} className="border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:opacity-40">Refresh</button>
          <button type="button" onClick={() => void retry()} disabled={retrying || loading || pendingCount === 0} className="bg-[#009EDB] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{retrying ? "Retrying…" : "Retry pending emails"}</button>
        </div>
      </div>
      {loading ? <p className="text-sm text-slate-600">Loading notification queue…</p> : messages.length === 0 ? <p className="border border-slate-200 p-4 text-sm text-slate-600">No outbound notifications are queued.</p> : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead><tr className="border-b border-slate-200 text-xs uppercase text-slate-500"><th className="p-2">Ticket</th><th className="p-2">Recipient</th><th className="p-2">Status</th><th className="p-2">Attempts</th><th className="p-2">Next retry</th></tr></thead>
            <tbody>{messages.map(item => (
              <tr key={item.outbox_id} className="border-b border-slate-100">
                <td className="p-2 font-mono text-xs text-slate-700">{item.ticket_reference}</td>
                <td className="p-2 text-slate-700">{item.recipient_redacted}</td>
                <td className="p-2"><span className="bg-[#E5E7EB] px-2 py-1 text-xs font-bold text-slate-700">{item.status}</span>{item.last_error_redacted && <span className="ml-2 text-xs text-amber-700">{item.last_error_redacted}</span>}</td>
                <td className="p-2 tabular-nums text-slate-700">{item.attempt_count}/5</td>
                <td className="p-2 text-xs text-slate-600">{item.next_attempt_at ? new Date(item.next_attempt_at).toLocaleString() : "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {notice && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{notice}</p>}
    </section>
  );
};
