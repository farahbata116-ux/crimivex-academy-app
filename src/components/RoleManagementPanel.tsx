import React, { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type AcademyRole = "student" | "instructor" | "examiner" | "lab_technician" | "administrator";
type AcademyProfile = {
  user_id: string;
  display_name: string;
  email: string;
  role: AcademyRole;
  badge_number: string | null;
  account_status: string;
  created_at: string;
};

const ROLES: { value: AcademyRole; label: string }[] = [
  { value: "student", label: "Student" },
  { value: "instructor", label: "Instructor" },
  { value: "examiner", label: "Examiner" },
  { value: "lab_technician", label: "Lab Technician" },
  { value: "administrator", label: "Administrator" },
];

export const RoleManagementPanel: React.FC = () => {
  const [profiles, setProfiles] = useState<AcademyProfile[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, AcademyRole>>({});
  const [reason, setReason] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const getToken = useCallback(async () => {
    if (!authClient) throw new Error("Academy authentication is not configured.");
    const session = await authClient.getSession({ query: {} });
    if (!session.data?.user) throw new Error("Sign in with an administrator account.");
    const result = await authClient.token({ query: {} });
    if (!result.data?.token) throw new Error("Your session token is unavailable. Sign in again.");
    return result.data.token;
  }, []);

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/roles", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load Academy roles.");
      setProfiles(body.profiles || []);
      setSelectedRoles(Object.fromEntries((body.profiles || []).map((profile: AcademyProfile) => [profile.user_id, profile.role])));
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Role directory is unavailable.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => { void loadProfiles(); }, [loadProfiles]);

  const saveRole = async (profile: AcademyProfile) => {
    const role = selectedRoles[profile.user_id] || profile.role;
    if (role === profile.role) {
      setMessage("No role change to save.");
      return;
    }
    if (reason.trim().length < 4) {
      setMessage("Enter a reason of at least four characters before changing a role.");
      return;
    }
    setBusyId(profile.user_id);
    setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ targetUserId: profile.user_id, role, reason: reason.trim() }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Role update was not accepted.");
      setProfiles(current => current.map(item => item.user_id === profile.user_id ? { ...item, ...body.profile } : item));
      setReason("");
      setMessage(`Role updated for ${profile.display_name}. The change was sent to the audit log.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Role update failed.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="mt-8 border border-[#009EDB]/30 bg-white p-5 md:p-7 space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Access governance</p>
        <h2 className="text-xl font-black text-slate-900">User roles and permissions</h2>
        <p className="mt-1 text-sm text-slate-600">Only an active administrator can view this directory or assign roles. Each role change requires a reason and is recorded in the append-only audit trail.</p>
      </div>
      <label className="block text-sm font-semibold text-slate-700">
        Reason for role change
        <input value={reason} onChange={event => setReason(event.target.value)} maxLength={500} placeholder="e.g. Appointment confirmed by Academy administration" className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/>
      </label>
      {loading ? <p className="text-sm text-slate-600">Loading authorised user directory…</p> : profiles.length === 0 ? <p className="text-sm text-slate-600">No Academy profiles are available yet.</p> : (
        <div className="space-y-3">
          {profiles.map(profile => (
            <div key={profile.user_id} className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_190px_auto] gap-3 items-center border border-slate-200 p-3">
              <div className="min-w-0">
                <p className="font-bold text-slate-900 truncate">{profile.display_name}</p>
                <p className="text-xs text-slate-600 truncate">{profile.email}</p>
                <p className="text-[11px] text-slate-500">ID: {profile.user_id} • {profile.account_status}</p>
              </div>
              <select value={selectedRoles[profile.user_id] || profile.role} onChange={event => setSelectedRoles(current => ({ ...current, [profile.user_id]: event.target.value as AcademyRole }))} className="w-full border border-slate-300 bg-white p-2 text-sm text-slate-900">
                {ROLES.map(role => <option key={role.value} value={role.value}>{role.label}</option>)}
              </select>
              <button type="button" onClick={() => void saveRole(profile)} disabled={busyId === profile.user_id || (selectedRoles[profile.user_id] || profile.role) === profile.role} className="bg-[#009EDB] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">
                {busyId === profile.user_id ? "Saving…" : "Save role"}
              </button>
            </div>
          ))}
        </div>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      <div className="flex justify-end">
        <button type="button" onClick={() => void loadProfiles()} disabled={loading} className="border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40">Refresh directory</button>
      </div>
    </section>
  );
};
