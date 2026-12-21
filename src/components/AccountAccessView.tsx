import React, { useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type AccountProfile = { display_name: string; email: string; role: string; badge_number: string | null; account_status: string };

export const AccountAccessView: React.FC = () => {
  if (!authClient) {
    return <section className="max-w-2xl mx-auto bg-white border border-[#009EDB]/30 p-6 space-y-3"><h1 className="text-2xl font-black text-[#009EDB]">Academy account access</h1><p className="text-sm text-slate-700">Account access is not configured in this preview. Public course information remains available.</p></section>;
  }
  return <ConnectedAccountAccessView />;
};

const ConnectedAccountAccessView: React.FC = () => {
  const client = authClient!;
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const loadProfile = async (): Promise<boolean> => {
    const sessionResult = await client.getSession({ query: {} });
    if (!sessionResult.data?.user) { setProfile(null); return false; }
    const tokenResult = await client.token({ query: {} });
    const token = tokenResult.data?.token;
    if (!token) throw new Error("Your session is not ready. Verify your email if requested, then sign in again.");
    const response = await fetch("/api/academy/me", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Could not load your Academy account.");
    setProfile(body.profile);
    window.dispatchEvent(new Event("crimivex-auth-updated"));
    return true;
  };

  useEffect(() => { void loadProfile().catch(() => setProfile(null)); }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const result = mode === "signup"
        ? await client.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await client.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Account request was not accepted.");
      const profileReady = await loadProfile();
      setPassword("");
      setMessage(mode === "signup" && !profileReady ? "Account created. Verify your email if requested, then sign in to activate your Academy profile." : mode === "signup" ? "Account created. Your Academy profile is ready." : "You are signed in.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Account access failed. Please try again.");
    } finally { setBusy(false); }
  };

  const signOut = async () => {
    setBusy(true); setMessage("");
    try { await client.signOut({}); setProfile(null); window.dispatchEvent(new Event("crimivex-auth-updated")); setMessage("You have signed out."); }
    catch { setMessage("Sign-out could not be completed. Please retry."); }
    finally { setBusy(false); }
  };

  return (
    <section className="max-w-2xl mx-auto bg-white border border-[#009EDB]/30 p-6 md:p-8 space-y-6 shadow-sm">
      <div className="space-y-2"><p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Secure access</p><h1 className="text-2xl md:text-3xl font-black text-slate-900">Academy account</h1><p className="text-sm text-slate-600">Create an account or sign in to access your personal Academy profile. Sponsorship applications are reviewed separately and do not automatically grant course access.</p></div>
      {profile ? (
        <div className="space-y-4"><div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-4 space-y-1"><p className="font-bold text-slate-900">{profile.display_name}</p><p className="text-sm text-slate-600">{profile.email}</p><p className="text-xs uppercase tracking-wider text-[#009EDB]">Role: {profile.role.replaceAll("_", " ")}</p>{profile.badge_number && <p className="text-xs text-slate-600">Badge: {profile.badge_number}</p>}</div><button onClick={signOut} disabled={busy} className="px-5 py-3 bg-[#009EDB] text-white font-bold text-sm disabled:opacity-50">{busy ? "Please wait…" : "Sign out"}</button></div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="flex gap-2"><button type="button" onClick={() => setMode("signup")} className={`px-4 py-2 text-sm font-bold ${mode === "signup" ? "bg-[#009EDB] text-white" : "bg-[#E5E7EB] text-slate-700"}`}>Create account</button><button type="button" onClick={() => setMode("signin")} className={`px-4 py-2 text-sm font-bold ${mode === "signin" ? "bg-[#009EDB] text-white" : "bg-[#E5E7EB] text-slate-700"}`}>Sign in</button></div>
          {mode === "signup" && <label className="block text-sm font-semibold text-slate-700">Full name<input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>}
          <label className="block text-sm font-semibold text-slate-700">Email<input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>
          <label className="block text-sm font-semibold text-slate-700">Password<input required type="password" minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>
          <button type="submit" disabled={busy} className="w-full px-5 py-3 bg-[#009EDB] text-white font-bold text-sm disabled:opacity-50">{busy ? "Please wait…" : mode === "signup" ? "Create Academy account" : "Sign in"}</button>
        </form>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      <p className="text-xs text-slate-500">Your account is managed through CRIMIVEX Academy's connected authentication service. Staff roles are assigned by an authorised administrator; they cannot be selected from this screen.</p>
    </section>
  );
};
