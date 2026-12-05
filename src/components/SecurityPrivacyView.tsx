import React from 'react';
import { CadetProfile, Course } from '../types';
import {
  ShieldCheck,
  Lock,
  Database,
  AlertTriangle,
  FileCheck,
  Server,
  KeyRound,
  Activity,
  Info
} from 'lucide-react';

interface SecurityPrivacyViewProps { cadet: CadetProfile; courses: Course[]; }

export const SecurityPrivacyView: React.FC<SecurityPrivacyViewProps> = (_props) => {
  return (
    <div className="space-y-8 animate-fadeIn text-left font-sans">
      <header className="bg-[#111111] border border-cyan-500/40 p-7 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4" />
          <span>Security, privacy and service status</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          SECURITY & PRIVACY STATUS
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          This page reports the current prototype implementation. It is not a security certification, privacy audit, penetration-test report or statement of legal compliance.
        </p>
      </header>

      <section className="border border-amber-500/40 bg-amber-950/20 p-5 flex gap-3 text-amber-100">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-black uppercase">Production safeguards remain incomplete</h2>
          <p className="text-xs leading-relaxed text-amber-100/80 mt-1">
            CRIMIVEX Academy is an independent, unregistered educational initiative in development. Public application intake is paused. The platform is not accredited, is not a forensic laboratory and does not award government-accredited degrees or qualifications.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="bg-[#111111] border border-white/10 p-5 space-y-3 md:col-span-2">
          <div className="flex items-center gap-2 text-cyan-400"><Server className="w-5 h-5" /><h2 className="text-sm font-black text-white uppercase">AI provider and server routes</h2></div>
          <p className="text-xs text-slate-300 leading-relaxed">The tutor, case-analysis, fictional interview role-play and synthetic case-generation endpoints are implemented as serverless API routes. The Gemini API key is read on the server and is not intended for browser exposure. AI requests are disabled unless CRIMIVEX_AI_ENABLED=true; this gate remains off until access controls, rate limits and usage budgets are approved. Live provider calls and production runtime behaviour still require end-to-end verification.</p>
        </article>
        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <KeyRound className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Administrator authentication</h2>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 leading-relaxed list-disc pl-4">
            <li>The dedicated sponsorship-review API requires an administrator session.</li>
            <li>Supported password hashes are bcrypt or scrypt; SHA-256-only password hashes are rejected.</li>
            <li>The session secret must be configured with at least 32 characters.</li>
            <li>The session cookie is configured as HttpOnly, Secure and SameSite=Strict. Failed sign-ins are throttled with a hashed-IP, in-memory limit per warm function instance; this is best-effort only and not a substitute for platform-level rate limiting.</li>
            <li>Administrator sign-in and database-backed review still require end-to-end testing with configured credentials.</li>
          </ul>
        </article>

        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Database className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Application data</h2>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 leading-relaxed list-disc pl-4">
            <li>The sponsorship API is designed to store application details in <code>public.sponsorship_applications</code> and audit events in <code>public.application_audit_log</code> when configured.</li>
            <li>Public intake is disabled in the form and returns HTTP 503 from the API unless the explicit enablement flag is set.</li>
            <li>The form does not submit a National ID number or upload supporting documents.</li>
            <li>The full privacy policy, data-controller details, retention schedule and data-subject request process are not yet approved.</li>
          </ul>
        </article>

        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Lock className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Learner accounts and progress</h2>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 leading-relaxed list-disc pl-4">
            <li>Course progress and learning points are held in the current browser session only.</li>
            <li>A permanent learner-account and progress-persistence service is not verified as connected.</li>
            <li>No learner password-reset email service is connected.</li>
            <li>The full five-role access-control model is not verified as implemented.</li>
          </ul>
        </article>

        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <FileCheck className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Payments and credentials</h2>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 leading-relaxed list-disc pl-4">
            <li>No payment gateway or live transaction-verification service is connected.</li>
            <li>Certificate issuance, printing, downloading, sharing and verification are disabled.</li>
            <li>No operational certificate registry is connected.</li>
            <li>Sponsorship award creation is disabled until funding, eligibility rules and written award terms are confirmed.</li>
            <li>No accredited certificate or professional qualification is issued by this prototype.</li>
          </ul>
        </article>

        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Server className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Backup and recovery</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            No verified automated encrypted backup, tested restoration process or disaster-recovery plan is claimed. A local JSON export is not an encrypted server backup and must not be treated as a recovery guarantee.
          </p>
        </article>

        <article className="bg-[#111111] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Activity className="w-5 h-5" />
            <h2 className="text-sm font-black text-white uppercase">Monitoring and audit</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The sponsorship service writes application audit events when its database is configured. A general learner activity monitor, live security dashboard, central alerting system and independent log review are not verified as connected.
          </p>
        </article>
      </section>

      <section className="bg-[#111111] border border-white/10 p-5 flex gap-3">
        <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-black text-white uppercase">Documents and release controls</h2>
          <p className="text-xs text-slate-300 leading-relaxed mt-1">
            See the draft data-handling notice and release-readiness checklist in the project documentation. Do not enable application intake until the complete privacy and retention requirements are approved. Do not enter sensitive personal or identity information into prototype fields.
          </p>
          <p className="text-xs text-cyan-300 font-mono mt-3">
            Project contact: farahbata116@gmail.com
          </p>
        </div>
      </section>
    </div>
  );
};
