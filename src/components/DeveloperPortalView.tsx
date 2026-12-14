import React, { useState } from 'react';
import { Code2, ShieldCheck, Database, Network, Mail, BookOpen, Bot, FileCheck, GitBranch, ExternalLink, Lock, Activity } from 'lucide-react';

const modules = [
  { name: 'CRIMIBASE', area: 'Data and identity', description: 'PostgreSQL schema, authentication integration, role assignments, learner records, progress, certificates and publication metadata.', icon: Database, status: 'Architecture / integration verification' },
  { name: 'CRIMIFLARE', area: 'Security and network', description: 'Application routing, HTTPS, security headers, access enforcement, rate limiting and security monitoring.', icon: Network, status: 'Hosting controls exist; CRIMIFLARE service not independently deployed' },
  { name: 'CRIMIMAIL', area: 'Communications', description: 'Account verification, password recovery, transactional notices, delivery status and unsubscribe handling.', icon: Mail, status: 'Provider delivery not verified' },
  { name: 'CRIMIVEX Academy', area: 'Learning product', description: 'Existing courses, laboratories, assessments, learner dashboards, instructor and administration workflows.', icon: BookOpen, status: 'Existing application under controlled integration' },
  { name: 'CRIMIVEX Publisher', area: 'Publishing', description: 'Editorial workflow, document versioning, multilingual publication metadata and approved distribution.', icon: FileCheck, status: 'Specification and integration work' },
  { name: 'VERITAS AI', area: 'Educational AI', description: 'Server-side AI-assisted learning with authorization, safe educational scope and provider-failure handling.', icon: Bot, status: 'Backend verification required' },
  { name: 'Evidence Ledger', area: 'Integrity and audit', description: 'Authorized evidence-record metadata, hashes, timestamps, custody events and auditable changes.', icon: ShieldCheck, status: 'Workflow and integrity testing required' },
];

interface DeveloperPortalViewProps { getAccessToken: () => Promise<string | null>; }

export const DeveloperPortalView: React.FC<DeveloperPortalViewProps> = ({ getAccessToken }) => {
  const [operation, setOperation] = useState<'search' | 'fetch'>('search');
  const [query, setQuery] = useState('');
  const [urls, setUrls] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<unknown>(null);
  const [error, setError] = useState('');
  const runTinyFish = async () => {
    setBusy(true); setError(''); setResult(null);
    try {
      const token = await getAccessToken();
      if (!token) throw new Error('Sign in with an authorised administrator account first.');
      const payload = operation === 'search' ? { mode: 'search', query } : { mode: 'fetch', urls: urls.split(/\\r?\\n/).map((item) => item.trim()).filter(Boolean) };
      const response = await fetch('/api/web-intelligence', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'TinyFish request failed.');
      setResult(data.result);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unexpected error.'); }
    finally { setBusy(false); }
  };

  return (
  <div className="space-y-7 text-left">
    <section className="border border-[#009EDB]/40 bg-[#0B0C0E] p-6 md:p-8">
      <div className="flex items-center gap-3 text-[#009EDB] text-xs font-bold uppercase tracking-widest"><Code2 className="w-5 h-5" /> CRIMIVEX Technology · Developer Portal</div>
      <h1 className="mt-3 text-3xl md:text-4xl font-black text-white uppercase">Developer & Engineering Centre</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">Technical entry point for the existing CRIMIVEX Academy and its supporting technology components. This portal documents architecture, integration boundaries, engineering standards and release evidence. It does not expose secrets, private learner data or administrative credentials.</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        <span className="border border-[#D4AF37]/50 px-3 py-2 text-[#D4AF37]">Learn. Investigate. Lead.</span>
        <span className="border border-slate-700 px-3 py-2 text-slate-300">Existing Academy preserved</span>
        <span className="border border-slate-700 px-3 py-2 text-slate-300">Free-first engineering</span>
      </div>
    </section>

    <section className="space-y-4 border border-[#009EDB]/50 bg-[#0B0C0E] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><div className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Technology integration</div><h2 className="mt-1 text-xl font-black uppercase text-white">CRIMIVEX Web Intelligence · TinyFish</h2><p className="mt-2 max-w-3xl text-xs leading-5 text-slate-300">Administrator-only access to public web search and page extraction. Search and Fetch use the official TinyFish service; provider credentials remain on the server.</p></div>
        <span className="border border-[#D4AF37]/50 px-3 py-2 text-[10px] font-bold uppercase text-[#D4AF37]">Read-only research</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setOperation('search'); setError(''); setResult(null); }} className={operation === 'search' ? 'border border-[#009EDB] bg-[#009EDB]/15 px-4 py-2 text-xs font-bold uppercase text-[#009EDB]' : 'border border-slate-700 px-4 py-2 text-xs font-bold uppercase text-slate-300'}>Web search</button>
        <button type="button" onClick={() => { setOperation('fetch'); setError(''); setResult(null); }} className={operation === 'fetch' ? 'border border-[#009EDB] bg-[#009EDB]/15 px-4 py-2 text-xs font-bold uppercase text-[#009EDB]' : 'border border-slate-700 px-4 py-2 text-xs font-bold uppercase text-slate-300'}>Extract pages</button>
      </div>
      {operation === 'search' ? <label className="block text-xs text-slate-300">Research query<input value={query} onChange={(e) => setQuery(e.target.value)} maxLength={500} placeholder="e.g. digital evidence preservation standards Kenya" className="mt-2 w-full border border-slate-700 bg-black px-3 py-3 text-sm text-white outline-none focus:border-[#009EDB]" /></label> : <label className="block text-xs text-slate-300">Public page URLs · one per line · maximum 5<textarea value={urls} onChange={(e) => setUrls(e.target.value)} rows={4} placeholder="https://example.org/research-page" className="mt-2 w-full border border-slate-700 bg-black px-3 py-3 text-sm text-white outline-none focus:border-[#009EDB]" /></label>}
      <button type="button" disabled={busy || (operation === 'search' ? query.trim().length < 3 : !urls.trim())} onClick={runTinyFish} className="border border-[#D4AF37] bg-[#D4AF37] px-5 py-3 text-xs font-black uppercase text-black disabled:cursor-not-allowed disabled:opacity-50">{busy ? 'Working…' : operation === 'search' ? 'Search public web' : 'Extract public pages'}</button>
      <p className="text-[10px] leading-4 text-slate-400">Requires an authorised administrator session and server-side TINYFISH_API_KEY. This interface does not automate sign-ins, submit forms, bypass access controls or collect private data. Search results and extracted pages are research leads, not authenticated forensic evidence.</p>
      {error && <div role="alert" className="border border-red-500/50 bg-red-950/20 p-3 text-xs text-red-200">{error}</div>}
      {result !== null && <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap break-words border border-slate-700 bg-black p-4 text-[11px] leading-5 text-slate-200">{JSON.stringify(result, null, 2)}</pre>}
    </section>

    <section className="space-y-3">
      <div className="flex items-center gap-2 text-[#009EDB]"><GitBranch className="w-5 h-5"/><h2 className="font-black uppercase tracking-wide text-white">Platform architecture</h2></div>
      <div className="grid gap-3 md:grid-cols-2">
        {modules.map((item) => {
          const Icon = item.icon;
          return <article key={item.name} className="border border-slate-800 bg-[#111111] p-5">
            <div className="flex items-start justify-between gap-3"><div className="flex items-center gap-2 text-[#009EDB]"><Icon className="w-5 h-5"/><h3 className="font-black text-white">{item.name}</h3></div><span className="text-[10px] uppercase text-[#D4AF37] text-right">{item.area}</span></div>
            <p className="mt-3 text-xs leading-5 text-slate-300">{item.description}</p>
            <p className="mt-3 border-t border-slate-800 pt-3 text-[10px] leading-4 text-slate-400">Current evidence boundary: {item.status}.</p>
          </article>;
        })}
      </div>
    </section>

    <section className="grid gap-4 md:grid-cols-2">
      <article className="border border-slate-800 bg-[#111111] p-5 space-y-3">
        <h2 className="flex items-center gap-2 font-black uppercase text-white"><Lock className="w-4 h-4 text-[#009EDB]"/> Developer security rules</h2>
        <ul className="list-disc space-y-2 pl-5 text-xs leading-5 text-slate-300">
          <li>Never commit API keys, passwords, private keys, database URLs or webhook secrets.</li>
          <li>Enforce authorization on the server; hiding a user-interface control is not access control.</li>
          <li>Validate inputs, apply least privilege and isolate each learner's records.</li>
          <li>Use approved test accounts and staging data; do not inspect accounts or systems without authorization.</li>
          <li>Keep security logs free of passwords, tokens and unnecessary personal information.</li>
        </ul>
      </article>
      <article className="border border-slate-800 bg-[#111111] p-5 space-y-3">
        <h2 className="flex items-center gap-2 font-black uppercase text-white"><Activity className="w-4 h-4 text-[#009EDB]"/> Engineering lifecycle</h2>
        <ol className="list-decimal space-y-2 pl-5 text-xs leading-5 text-slate-300">
          <li>Inspect the existing implementation and record the baseline.</li>
          <li>Assign the task to the responsible CRIMIVEX component.</li>
          <li>Implement on an isolated branch and preserve existing data.</li>
          <li>Run type checks, unit tests, API tests and browser acceptance tests.</li>
          <li>Attach commit, CI and staging evidence before closing the task.</li>
          <li>Require founder approval before production migration, merge or release.</li>
        </ol>
      </article>
    </section>

    <section className="border border-[#D4AF37]/40 bg-[#111111] p-5">
      <h2 className="font-black uppercase text-white">Developer documentation</h2>
      <p className="mt-2 text-xs leading-5 text-slate-300">The repository is the authoritative source for implementation. Review the integration map and engineering resolution register before making changes. Do not treat this public-facing portal as an API specification or proof of deployment.</p>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <a className="inline-flex items-center gap-2 border border-slate-700 px-3 py-2 text-[#009EDB] hover:border-[#009EDB]" href="https://github.com/farahbata116-ux/crimivex-academy-app" target="_blank" rel="noreferrer">Source repository <ExternalLink className="w-3 h-3"/></a>
        <a className="inline-flex items-center gap-2 border border-slate-700 px-3 py-2 text-[#009EDB] hover:border-[#009EDB]" href="https://github.com/farahbata116-ux/crimivex-academy-app/blob/integration/quality-review-on-backend/docs/CRIMIVEX_TECHNOLOGY_INTEGRATION.md" target="_blank" rel="noreferrer">Technology integration map <ExternalLink className="w-3 h-3"/></a>
        <a className="inline-flex items-center gap-2 border border-slate-700 px-3 py-2 text-[#009EDB] hover:border-[#009EDB]" href="https://github.com/farahbata116-ux/crimivex-academy-app/blob/integration/quality-review-on-backend/CRIMIVEX-ENGINEERING-CONTROL-CENTRE.md" target="_blank" rel="noreferrer">Engineering control register <ExternalLink className="w-3 h-3"/></a>
      </div>
    </section>
    <p className="text-[10px] leading-4 text-slate-500">CRIMIVEX Technology and CRIMIVEX Academy are independent initiatives under development. Component status is descriptive, not a certification or uptime claim.</p>
  </div>
  );
};
