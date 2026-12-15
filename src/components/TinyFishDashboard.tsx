import React, { useEffect, useState } from 'react';
import { Activity, Bot, CheckCircle2, Clock3, ExternalLink, Play, RefreshCw, ShieldCheck, XCircle } from 'lucide-react';

type RunStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
type RunRecord = { run_id: string; status: RunStatus; goal?: string; created_at?: string; finished_at?: string; num_of_steps?: number; result?: unknown; error?: { message?: string; code?: string } | null };

export const TinyFishDashboard: React.FC = () => {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [url, setUrl] = useState('https://crimivex-academy-app-hsdq-47mxc5s0i-farahbata116-3103s-projects.vercel.app');
  const [goal, setGoal] = useState('Inspect the public homepage. Check navigation, mobile usability, visible course information, registration links and obvious errors. Do not submit forms, sign in, make purchases, or change any data. Return a concise QA report.');
  const [run, setRun] = useState<RunRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<RunRecord[]>([]);
  const [freeResult, setFreeResult] = useState<any>(null);
  const [freeBusy, setFreeBusy] = useState(false);
  const [freeResult, setFreeResult] = useState<any>(null);
  const [freeBusy, setFreeBusy] = useState(false);

  const checkStatus = async () => {
    try {
      const response = await fetch('/api/tinyfish/status');
      const data = await response.json();
      setConfigured(Boolean(data.configured));
    } catch { setConfigured(false); }
  };

  useEffect(() => { void checkStatus(); }, []);

  const runFreeInspection = async () => {
    setFreeBusy(true); setError(''); setFreeResult(null);
    try {
      const response = await fetch('/api/tinyfish/free-inspect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Free inspection could not complete.');
      setFreeResult(data);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unexpected error.'); }
    finally { setFreeBusy(false); }
  };

  const runFreeInspection = async () => {
    setFreeBusy(true); setError(''); setFreeResult(null);
    try {
      const response = await fetch('/api/tinyfish/free-inspect', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Free inspection could not complete.');
      setFreeResult(data);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unexpected error.'); }
    finally { setFreeBusy(false); }
  };

  const startRun = async () => {
    setBusy(true); setError(''); setRun(null);
    try {
      const response = await fetch('/api/tinyfish/runs', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, goal, browser_profile: 'lite', max_steps: 50 })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not start automation.');
      const record: RunRecord = { run_id: data.run_id, status: data.status, goal };
      setRun(record); setHistory(old => [record, ...old.filter(item => item.run_id !== record.run_id)]);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unexpected error.'); }
    finally { setBusy(false); }
  };

  const refreshRun = async () => {
    if (!run?.run_id) return;
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/tinyfish/runs/' + encodeURIComponent(run.run_id));
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not retrieve run.');
      setRun(data);
      setHistory(old => [data, ...old.filter(item => item.run_id !== data.run_id)]);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unexpected error.'); }
    finally { setBusy(false); }
  };

  const terminal = run && ['COMPLETED', 'FAILED', 'CANCELLED'].includes(run.status);
  return <section className="space-y-6 text-zinc-100">
    <div className="relative overflow-hidden border border-[#009EDB]/40 bg-gradient-to-br from-[#071827] to-[#101827] p-6 md:p-8">
      <div className="absolute right-5 top-5 opacity-10"><Bot size={100}/></div>
      <div className="relative flex items-center gap-3"><div className="rounded-lg bg-[#009EDB]/15 p-3 text-[#009EDB]"><Bot size={28}/></div><div><p className="text-xs font-bold tracking-[.25em] text-[#D4AF37]">CRIMIVEX TECHNOLOGY</p><h1 className="text-2xl md:text-3xl font-black">TINYFISH AUTOMATION</h1><p className="text-sm text-slate-300">Web operations, inspection and quality assurance</p></div></div>
      <div className="mt-6 flex flex-wrap gap-2 text-xs">
        <span className="inline-flex items-center gap-2 border border-white/15 bg-black/20 px-3 py-2"><Activity size={14}/> Browser automation</span>
        <span className="inline-flex items-center gap-2 border border-white/15 bg-black/20 px-3 py-2"><ShieldCheck size={14}/> Server-side API key</span>
        <span className="inline-flex items-center gap-2 border border-white/15 bg-black/20 px-3 py-2"><Clock3 size={14}/> Async run tracking</span>
      </div>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      <div className="border border-white/10 bg-zinc-900 p-4"><p className="text-xs uppercase tracking-widest text-zinc-400">Provider connection</p><p className="mt-2 flex items-center gap-2 font-bold">{configured === null ? 'Checking…' : configured ? <><CheckCircle2 className="text-emerald-400" size={18}/> API key configured</> : <><XCircle className="text-amber-400" size={18}/> Setup required</>}</p></div>
      <div className="border border-white/10 bg-zinc-900 p-4"><p className="text-xs uppercase tracking-widest text-zinc-400">Current run</p><p className="mt-2 font-bold">{run?.status || 'No active run'}</p></div>
      <div className="border border-white/10 bg-zinc-900 p-4"><p className="text-xs uppercase tracking-widest text-zinc-400">Run steps</p><p className="mt-2 font-bold">{run?.num_of_steps ?? '—'}</p></div>
    </div>
    <div className="border border-white/10 bg-zinc-900 p-5 md:p-6 space-y-4">
      <div><h2 className="text-lg font-bold">Start a browser task</h2><p className="text-sm text-zinc-400">Free inspection needs no key or wallet credits. Full TinyFish browser runs are optional and may consume credits.</p></div>
      <label className="block space-y-2"><span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Website URL</span><input value={url} onChange={e=>setUrl(e.target.value)} className="w-full border border-white/15 bg-black/40 px-3 py-3 text-sm outline-none focus:border-[#009EDB]" placeholder="https://example.com"/></label>
      <label className="block space-y-2"><span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Automation goal</span><textarea value={goal} onChange={e=>setGoal(e.target.value)} rows={5} className="w-full resize-y border border-white/15 bg-black/40 px-3 py-3 text-sm outline-none focus:border-[#009EDB]"/></label>
      <div className="flex flex-wrap gap-3"><button onClick={runFreeInspection} disabled={freeBusy || !url.trim()} className="inline-flex items-center gap-2 bg-[#009EDB] px-5 py-3 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-40"><Play size={16}/>{freeBusy ? 'Checking…' : 'Run FREE page inspection'}</button><button onClick={runFreeInspection} disabled={freeBusy || !url.trim()} className="inline-flex items-center gap-2 bg-[#009EDB] px-5 py-3 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-40"><Play size={16}/>{freeBusy ? 'Checking…' : 'Run FREE page inspection'}</button><button onClick={startRun} disabled={busy || !configured || !url.trim() || !goal.trim()} className="inline-flex items-center gap-2 border border-[#D4AF37]/60 px-4 py-3 text-sm font-bold text-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"><Bot size={16}/>{busy ? 'Working…' : 'Optional TinyFish run'}</button><button onClick={checkStatus} className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-sm"><RefreshCw size={15}/> Check connection</button></div>
      {!configured && <p className="text-sm text-zinc-400">TinyFish is optional. The free page inspection works without an API key or payment.</p>}
      {error && <p role="alert" className="border border-red-500/30 bg-red-950/30 p-3 text-sm text-red-200">{error}</p>}
    </div>
    {freeResult && <div className="border border-[#009EDB]/30 bg-zinc-900 p-5 space-y-3"><h2 className="font-bold">Free page inspection — HTTP {freeResult.status}</h2><p className="text-sm text-zinc-300">{freeResult.title || freeResult.url}</p>{freeResult.headings?.length > 0 && <ul className="list-disc space-y-1 pl-5 text-sm">{freeResult.headings.map((heading: string, i: number) => <li key={i}>{heading}</li>)}</ul>}<pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words bg-black/40 p-4 text-xs text-zinc-300">{freeResult.text_excerpt}</pre><p className="text-xs text-zinc-500">{freeResult.note}</p></div>}
    {freeResult && <div className="border border-[#009EDB]/30 bg-zinc-900 p-5 space-y-3"><h2 className="font-bold">Free page inspection — HTTP {freeResult.status}</h2><p className="text-sm text-zinc-300">{freeResult.title || freeResult.url}</p>{freeResult.headings?.length > 0 && <ul className="list-disc space-y-1 pl-5 text-sm">{freeResult.headings.map((heading: string, i: number) => <li key={i}>{heading}</li>)}</ul>}<pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words bg-black/40 p-4 text-xs text-zinc-300">{freeResult.text_excerpt}</pre><p className="text-xs text-zinc-500">{freeResult.note}</p></div>}
    {run && <div className="border border-[#D4AF37]/30 bg-zinc-900 p-5 space-y-3"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold">Run details</h2><span className="border border-[#D4AF37]/40 px-3 py-1 text-xs font-bold text-[#D4AF37]">{run.status}</span></div><p className="break-all font-mono text-xs text-zinc-400">Run ID: {run.run_id}</p>{run.goal && <p className="text-sm text-zinc-300">{run.goal}</p>}<button disabled={busy || Boolean(terminal)} onClick={refreshRun} className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-sm disabled:opacity-40"><RefreshCw size={14}/> Refresh run status</button>{run.result !== undefined && run.result !== null && <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words bg-black/40 p-4 text-xs text-emerald-200">{JSON.stringify(run.result,null,2)}</pre>}{run.error && <p className="text-sm text-red-300">{run.error.message || run.error.code}</p>}</div>}
    {history.length > 0 && <div className="border border-white/10 bg-zinc-900 p-5"><h2 className="mb-3 font-bold">This-session run history</h2><div className="space-y-2">{history.map(item=><div key={item.run_id} className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 py-2 text-sm"><span className="font-mono text-xs text-zinc-400">{item.run_id.slice(0,18)}…</span><span>{item.status}</span></div>)}</div></div>}
    <p className="text-xs leading-relaxed text-zinc-500">Safety: this dashboard is for read-only inspection and QA. Do not use it to enter credentials, make payments, publish content, send messages, or alter accounts. Run history is currently held in this browser session only.</p>
  </section>;
};
