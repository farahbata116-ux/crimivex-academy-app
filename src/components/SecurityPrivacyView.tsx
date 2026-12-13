import React from 'react';
import { ShieldCheck, Lock, Database, Eye, UserCheck, AlertTriangle, FileText, KeyRound, HardDrive, Activity } from 'lucide-react';
import { CadetProfile, Course } from '../types';

interface SecurityPrivacyViewProps {
  cadet: CadetProfile;
  courses: Course[];
}

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <section className="border border-slate-800 bg-[#111111] p-5 space-y-3">
    <h2 className="flex items-center gap-2 font-black uppercase text-white">{icon}{title}</h2>
    <div className="text-xs leading-5 text-slate-300 space-y-2">{children}</div>
  </section>
);

export const SecurityPrivacyView: React.FC<SecurityPrivacyViewProps> = ({ cadet, courses }) => (
  <div className="space-y-6 text-left">
    <header className="border border-[#009EDB]/40 bg-[#0B0C0E] p-6">
      <div className="flex items-center gap-2 text-[#009EDB] text-xs font-bold uppercase tracking-widest"><ShieldCheck className="w-5 h-5"/> CRIMIVEX Technology · CRIMIVEX Academy</div>
      <h1 className="mt-3 text-3xl font-black uppercase text-white">Security, Privacy & Data Protection</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">This page explains the protection requirements and the current evidence boundary. It does not claim that unverified controls, encryption, backups, monitoring or certifications are operational.</p>
      <div className="mt-4 border border-amber-500/40 bg-amber-950/20 p-3 text-xs leading-5 text-amber-100"><AlertTriangle className="mr-2 inline h-4 w-4"/> Status transparency: a displayed design or policy is not proof of a working security service. Live controls must be verified in the deployed environment.</div>
    </header>

    <div className="grid gap-4 md:grid-cols-2">
      <Section title="Identity & role-based access" icon={<UserCheck className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Required roles: Student, Instructor, Examiner, Lab Technician and Administrator. Permissions must be checked by server-side APIs on every protected action. Students may access only their own profile, enrolments, assessments and progress.</p>
        <p><strong>Verification required:</strong> positive and negative tests for all five roles, cross-student access denial, session expiry and account recovery. A role label in the browser is never sufficient authorization.</p>
      </Section>
      <Section title="Account and application security" icon={<KeyRound className="h-5 w-5 text-[#009EDB]"/>}>
        <ul className="list-disc pl-5 space-y-1">
          <li>Use the established authentication provider and secure password hashing; never store passwords as plain text or raw SHA-256 hashes.</li>
          <li>Protect sessions with secure, HttpOnly and appropriate SameSite cookies or securely handled provider tokens.</li>
          <li>Apply server-side rate limits, input validation, CSRF protection where applicable, security headers and least privilege.</li>
          <li>Keep secrets in hosting environment settings, never in source code or client bundles.</li>
        </ul>
        <p><strong>Current boundary:</strong> administrator login changes exist in the integration branch; full session and distributed rate-limit verification remains outstanding.</p>
      </Section>
      <Section title="Defensive cyber protection" icon={<ShieldCheck className="h-5 w-5 text-[#009EDB]"/>}>
        <p>CRIMIVEX Technology's security direction includes malware prevention and quarantine, anti-tracking and permission awareness, endpoint protection, firewall and intrusion monitoring, threat intelligence, secure backups and incident response.</p>
        <p>These are planned defensive capabilities, not a claim that CRIMIVEX currently installs antivirus on a visitor's device or operates a managed firewall/endpoint service.</p>
      </Section>
      <Section title="Authorized digital investigation" icon={<Eye className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Digital investigations must have documented authority, a defined scope and lawful purpose. No covert access to another person's device, account, private communications or network is permitted.</p>
        <p>Case records should include case reference, authorisation, investigator, evidence register, acquisition timestamps, cryptographic hashes, methods, findings, reviewer sign-off and final report. A hash supports integrity checking; it does not prove evidence authenticity by itself.</p>
      </Section>
      <Section title="Privacy and personal information" icon={<Lock className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Information may be processed for account administration, course delivery, learner progress, assessments, support, sponsorship review and certificate verification. Collect only information necessary for the stated purpose.</p>
        <p>National identification, disability and hardship documents are sensitive. Do not request them unless genuinely necessary for a specific process; restrict access, define a retention period and avoid exposing them in public profiles, logs or certificate verification pages.</p>
        <p>Do not claim encryption at rest, third-party payment validation or external sharing unless the relevant provider and controls are configured and verified.</p>
      </Section>
      <Section title="Consent, transparency and user rights" icon={<FileText className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Essential account and learning processing must be distinguished from optional analytics, promotional communications and optional public directory listings. Optional consent must be specific, freely given, off by default and withdrawable. Do not bundle consent or treat use of the site as blanket consent to unrelated processing.</p>
        <p>Provide a clear contact route for access, correction, export, deletion and privacy questions. Requests must be authenticated, assessed against legitimate retention duties and recorded. Deletion must not be promised until implemented and verified.</p>
        <p>Publish the controller identity, contact details, purposes, categories, lawful basis, recipients/processors, international transfers, retention periods, rights and complaint route only after these details are confirmed. Have the final notice reviewed for applicable Kenyan data-protection requirements before publication as a legally approved policy.</p>
      </Section>
      <Section title="Backups, recovery and audit records" icon={<HardDrive className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Required controls: encrypted backups, restricted backup access, documented retention, restore drills, recovery objectives, audit trails and incident procedures.</p>
        <p><strong>Current boundary:</strong> the former page's download/restore controls were local demonstrations; no live backup or restore service is evidenced here. Do not display invented backup schedules, encryption standards, recovery times or uptime statistics.</p>
      </Section>
      <Section title="Monitoring and incident response" icon={<Activity className="h-5 w-5 text-[#009EDB]"/>}>
        <p>Security events should be recorded server-side with timestamp, event type, actor identifier where appropriate, outcome and correlation reference. Minimise or mask IP addresses and never log passwords, tokens, full identity documents or unnecessary personal data.</p>
        <p>Define triage, containment, preservation, notification assessment, recovery and post-incident review. Do not label an empty local array as live monitoring.</p>
      </Section>
    </div>

    <section className="border border-[#D4AF37]/40 bg-[#111111] p-5">
      <h2 className="font-black uppercase text-white">Current page data context</h2>
      <p className="mt-2 text-xs leading-5 text-slate-300">This view currently receives the local learner profile and course list ({courses.length} course records in the current application state). It does not provide a server-side personal-data export, delete account function, live audit feed or database backup. Do not use this display as evidence that those operations have occurred.</p>
      <p className="mt-2 text-[10px] text-slate-500">Signed-in profile display is limited to the current application session. User: {cadet.isRegistered ? 'registered learner session/profile' : 'guest or preview profile'}.</p>
    </section>
    <footer className="border-t border-slate-800 pt-4 text-[10px] leading-4 text-slate-500">CRIMIVEX Academy is an independent educational initiative under development, not an accredited university, operational forensic laboratory or law-enforcement agency. Security and privacy commitments must match controls actually deployed and tested.</footer>
  </div>
);
