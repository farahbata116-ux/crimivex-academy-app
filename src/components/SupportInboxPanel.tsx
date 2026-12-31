import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type Ticket = {
  ticket_reference: string;
  contact_name: string;
  contact_email: string;
  category: string;
  subject: string;
  description: string;
  status: "open" | "under_review" | "waiting_for_student" | "resolved" | "closed";
  created_at: string;
};
const STATUSES: Ticket["status"][] = ["open", "under_review", "waiting_for_student", "resolved", "closed"];

export const SupportInboxPanel: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selected, setSelected] = useState<Record<string, Ticket["status"]>>({});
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
      const response = await fetch("/api/academy/admin/support", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load support requests.");
      const rows: Ticket[] = body.tickets || [];
      setTickets(rows);
      setSelected(Object.fromEntries(rows.map(ticket => [ticket.ticket_reference, ticket.status])));
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Support inbox is unavailable.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => { void load(); }, [load]);

  const save = async (ticket: Ticket) => {
    const status = selected[ticket.ticket_reference] || ticket.status;
    setBusy(ticket.ticket_reference);
    setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ticketReference: ticket.ticket_reference, status }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Ticket status could not be updated.");
      setTickets(current => current.map(row => row.ticket_reference === ticket.ticket_reference ? { ...row, status: body.ticket.status } : row));
      setMessage(`Updated ${ticket.ticket_reference} to ${body.ticket.status.replaceAll("_", " ")}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ticket update failed.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="mt-8 space-y-5 border border-[#009EDB]/30 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Learner support</p><h2 className="text-xl font-black text-slate-900">Support inbox</h2><p className="mt-1 text-sm text-slate-600">Requests are stored in Neon. Email notifications are not configured, so staff must review this inbox.</p></div>
        <button type="button" onClick={() => void load()} disabled={loading} className="border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40">Refresh</button>
      </div>
      {loading ? <p className="text-sm text-slate-600">Loading support requests…</p> : tickets.length === 0 ? <p className="border border-slate-200 p-4 text-sm text-slate-600">No support requests have been received.</p> : (
        <div className="space-y-4">{tickets.map(ticket => (
          <article key={ticket.ticket_reference} className="space-y-3 border border-slate-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-bold text-slate-900">{ticket.subject}</p><p className="text-xs text-slate-600">{ticket.ticket_reference} · {ticket.contact_name} · {ticket.contact_email}</p><p className="text-xs text-slate-500">{new Date(ticket.created_at).toLocaleString()} · {ticket.category.replaceAll("_", " ")}</p></div><span className="rounded bg-[#E5E7EB] px-2 py-1 text-xs font-bold text-slate-700">{ticket.status.replaceAll("_", " ")}</span></div>
            <p className="whitespace-pre-wrap break-words text-sm text-slate-700">{ticket.description}</p>
            <div className="flex flex-wrap items-center gap-2"><select value={selected[ticket.ticket_reference] || ticket.status} onChange={event => setSelected(current => ({ ...current, [ticket.ticket_reference]: event.target.value as Ticket["status"] }))} className="border border-slate-300 bg-white p-2 text-sm text-slate-900">{STATUSES.map(status => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}</select><button type="button" onClick={() => void save(ticket)} disabled={busy === ticket.ticket_reference || (selected[ticket.ticket_reference] || ticket.status) === ticket.status} className="bg-[#009EDB] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{busy === ticket.ticket_reference ? "Saving…" : "Save status"}</button></div>
          </article>
        ))}</div>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
    </section>
  );
};
