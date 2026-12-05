import React from 'react';
import { Mail, Info, MessageSquare } from 'lucide-react';

export const ContactView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn text-left">
      <header className="bg-[#111111] border border-cyan-500/40 p-8 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
          <Mail className="w-4 h-4" />
          <span>Project contact</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
          CONTACT CRIMIVEX ACADEMY
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          CRIMIVEX Academy is an independent, unregistered educational initiative in development. This page provides a direct project email; it is not a learner-support desk or a ticketing service.
        </p>
      </header>

      <section className="bg-[#111111] border border-white/10 p-6 space-y-4">
        <div className="flex items-center gap-3 text-cyan-400">
          <MessageSquare className="w-5 h-5" />
          <h2 className="text-base font-black text-white uppercase">General project enquiries</h2>
        </div>
        <a
          href="mailto:farahbata116@gmail.com"
          className="inline-flex items-center gap-2 border border-cyan-500/40 bg-cyan-950/20 px-5 py-3 text-sm font-bold text-cyan-300 hover:bg-cyan-900/30"
        >
          <Mail className="w-4 h-4" />
          farahbata116@gmail.com
        </a>
        <p className="text-xs text-slate-400 leading-relaxed">
          Email is the available contact route for general project enquiries. No response-time guarantee or dedicated learner-support service is currently offered.
        </p>
      </section>

      <section className="border border-amber-500/40 bg-amber-950/20 p-5 flex gap-3 text-amber-100">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-black uppercase">Application and support status</h2>
          <p className="text-xs leading-relaxed text-amber-100/80 mt-1">
            Sponsorship and financial-assistance intake is paused pending approval of the full privacy notice and retention policy. The website does not provide a contact form, live chat, help desk, payment service or certificate-verification service.
          </p>
        </div>
      </section>
    </div>
  );
};
