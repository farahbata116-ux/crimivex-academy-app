import React, { useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type AuthUser = { id: string; name?: string; email: string };
export const AcademyAuth: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    let active = true;
    authClient.getSession().then(({ data, error }: any) => {
      if (active && !error) setUser(data?.user ?? null);
    }).catch(() => { if (active) setMessage("Unable to restore your session. Please sign in again."); });
    return () => { active = false; };
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true); setMessage("");
    try {
      const result: any = mode === "signup"
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Authentication failed.");
      setUser(result.data?.user ?? null);
      setPassword("");
      setMessage(mode === "signup" ? "Account created. You can now access your learner account." : "You are signed in.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to complete sign-in.");
    } finally { setBusy(false); }
  };

  const signOut = async () => {
    setBusy(true);
    try { await authClient.signOut(); setUser(null); setResults([]); setMessage("You have signed out."); }
    catch { setMessage("Sign-out could not be completed. Please retry."); }
    finally { setBusy(false); }
  };

  return <section className="my-5 rounded-xl border border-cyan-500/30 bg-zinc-950 p-4 text-white">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="font-bold text-lg">CRIMIVEX Academy account</h2><p className="text-xs text-zinc-400">Student registration, login and account access are free. Results viewing is free.</p></div>
      {user && <button onClick={signOut} disabled={busy} className="rounded border border-white/20 px-3 py-2 text-sm">Sign out</button>}
    </div>
    {user ? <div className="mt-3 rounded bg-zinc-900 p-3 text-sm"><p>Signed in as <strong>{user.name || user.email}</strong></p><p className="text-xs text-zinc-400">{user.email}</p><p className="mt-2 text-xs text-emerald-300">Your account session is active.</p><button className="mt-3 rounded border border-cyan-500/50 px-3 py-2 text-xs" onClick={async()=>{try{const t:any=await authClient.token();if(t.error||!t.data?.token)throw new Error("Could not obtain a secure session token.");const response=await fetch("/api/student/results",{headers:{Authorization:"Bearer "+t.data.token}});const data=await response.json();if(!response.ok)throw new Error(data.error||"Unable to load results.");setResults(data.results||[]);setMessage("Your results have been loaded.");}catch(e){setMessage(e instanceof Error?e.message:"Unable to load results.");}}}>View my results — free</button>{results.length>0?<div className="mt-3 space-y-2">{results.map((r:any)=><div key={r.id} className="border-t border-white/10 pt-2"><p className="font-semibold">{r.course_id} · {r.assessment_id}</p><p className="text-xs text-zinc-300">Score: {r.score}/{r.max_score} · {r.passed?"Passed":"Not passed"}</p></div>)}</div>:<p className="mt-2 text-xs text-zinc-400">No saved assessment results to display yet.</p>}</div> :
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        {mode === "signup" && <label className="grid gap-1 text-xs text-zinc-300">Full name<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" className="rounded bg-black border border-white/20 p-2 text-sm text-white"/></label>}
        <label className="grid gap-1 text-xs text-zinc-300">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" className="rounded bg-black border border-white/20 p-2 text-sm text-white"/></label>
        <label className="grid gap-1 text-xs text-zinc-300">Password<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="signup"?"new-password":"current-password"} className="rounded bg-black border border-white/20 p-2 text-sm text-white"/></label>
        <div className="flex flex-wrap items-center gap-2 sm:col-span-2"><button disabled={busy} className="rounded bg-cyan-600 px-4 py-2 text-sm font-bold disabled:opacity-50">{busy?"Please wait…":mode==="signup"?"Create free account":"Sign in"}</button><button type="button" onClick={()=>{setMode(mode==="signup"?"signin":"signup");setMessage("");}} className="text-sm text-cyan-300 underline">{mode==="signup"?"Already registered? Sign in":"Need an account? Register free"}</button></div>
      </form>}
    {message && <p role="status" className="mt-3 text-sm text-cyan-200">{message}</p>}
  </section>;
};
