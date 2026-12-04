import React from 'react';
import { AlertTriangle, FileText, Info } from 'lucide-react';

export const VerifyCertificateView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="bg-[#111111] border border-white/10 p-6 md:p-8">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-3">
          <FileText className="w-4 h-4" />
          <span>CRIMIVEX Academy • Credential information</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Credential Registry Status
        </h1>
        <p className="text-zinc-400 text-sm mt-3 max-w-3xl leading-relaxed">
          The Academy's credential registry is not connected. This prototype does not issue, print, download, share or verify certificates or academic qualifications.
        </p>
      </section>

      <section role="status" aria-live="polite" className="border border-amber-500/40 bg-amber-950/20 p-6 space-y-3">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
          <h2 className="text-base md:text-lg font-black text-amber-300 uppercase">Verification unavailable</h2>
        </div>
        <p className="text-sm text-zinc-300 leading-relaxed">
          No certificate record can be confirmed through this website. Do not treat this page, a screenshot or a locally generated preview as proof that a certificate is valid or that an accredited qualification has been awarded.
        </p>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 flex items-start gap-3">
        <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
        <div>
          <h3 className="text-sm font-bold text-white uppercase">For learners and organisations</h3>
          <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
            CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is not accredited, is not a forensic laboratory and does not award government-accredited degrees or qualifications. Contact the project only for general enquiries; no credential verification service is available.
          </p>
          <a href="mailto:farahbata116@gmail.com" className="inline-block mt-3 text-xs font-bold text-cyan-400 hover:text-cyan-300">
            Project contact: farahbata116@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
};
