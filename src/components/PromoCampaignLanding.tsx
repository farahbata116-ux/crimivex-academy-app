import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface Props { onApply: () => void; }

export const PromoCampaignLanding: React.FC<Props> = ({ onApply }) => (
  <main className="min-h-screen bg-[#080d14] text-white">
    <header className="border-b border-white/10 bg-[#0b1624] px-5 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-label="Kenyan flag">🇰🇪</span>
          <div>
            <p className="text-lg font-black tracking-wide text-[#80BCE5]">CRIMIVEX ACADEMY</p>
            <p className="text-xs text-slate-300">Learn. Investigate. Lead.</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-slate-300">KENYA</span>
      </div>
    </header>

    <section className="mx-auto grid max-w-5xl gap-8 px-5 py-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-16">
      <div className="mx-auto w-full max-w-sm">
        <img src="/director-farah.jpg" alt="Farah Abdi Hassan, Founder and Curriculum Director of CRIMIVEX Academy" className="w-full rounded-2xl border-2 border-[#168BCB] object-cover shadow-2xl" />
        <div className="mt-3 rounded-xl border border-white/10 bg-[#101c2a] p-4 text-center">
          <h2 className="text-xl font-bold">Farah Abdi Hassan</h2>
          <p className="mt-1 text-sm text-[#80BCE5]">Founder &amp; Curriculum Director</p>
        </div>
      </div>

      <div>
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#168BCB]/50 bg-[#168BCB]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#80BCE5]">
          <ShieldCheck size={15}/> December 2026 campaign
        </p>
        <h1 className="text-3xl font-black leading-tight md:text-5xl">Welcome to CRIMIVEX Academy</h1>
        <p className="mt-5 text-base leading-7 text-slate-300">Our learning initiative promotes knowledge in criminology, criminal investigation and forensic science. Thank you for your interest in learning with CRIMIVEX Academy.</p>
        <div className="mt-7 rounded-2xl border border-[#F28C28]/60 bg-[#121b26] p-5">
          <p className="text-sm font-bold uppercase tracking-wider text-[#F28C28]">Training-fee sponsorship consideration</p>
          <p className="mt-2 text-2xl font-black tracking-widest text-white">CRIMIDEC26</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">Enter this campaign code during registration to be considered for the first-10 eligible learner training-fee sponsorship campaign. Applications are subject to eligibility review and written confirmation. The code does not automatically grant a fee waiver.</p>
          <button onClick={onApply} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#168BCB] px-5 py-4 font-black uppercase tracking-wide text-white transition hover:bg-[#1175ad]">
            Apply with CRIMIDEC26 <ArrowRight size={18}/>
          </button>
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-400">CRIMIVEX Academy is an independent educational initiative in development. It is not an accredited university or forensic laboratory and does not award government-accredited degrees.</p>
      </div>
    </section>
  </main>
);
