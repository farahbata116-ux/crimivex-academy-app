import React from 'react';
import { ArrowRight, ShieldCheck, BookOpen, Microscope } from 'lucide-react';

interface Props { onApply: () => void; }

export const PromoCampaignLanding: React.FC<Props> = ({ onApply }) => (
  <main className="min-h-screen bg-[#222222] text-white">
    <style>{`
      @keyframes crimivex-flag-wave {
        0%, 100% { transform: perspective(220px) rotateY(-24deg) rotateZ(-4deg) skewY(-6deg) scaleX(0.94); }
        50% { transform: perspective(220px) rotateY(24deg) rotateZ(4deg) skewY(6deg) scaleX(1.04); }
      }
      @keyframes crimivex-headline-scroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .crimivex-flag-wave { display: inline-block; transform-origin: left center; animation: crimivex-flag-wave 1.05s ease-in-out infinite; will-change: transform; }
      .crimivex-headline-track { display: flex; width: max-content; animation: crimivex-headline-scroll 28s linear infinite; }
      .crimivex-breaking-strip:hover .crimivex-headline-track { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .crimivex-flag-wave, .crimivex-headline-track { animation: none; }
      }
    `}</style>
    <header className="border-b border-[#F28C28]/30 bg-[#222222] px-5 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="crimivex-flag-wave text-4xl" role="img" aria-label="Kenyan flag waving">🇰🇪</span>
          <div>
            <p className="text-lg font-black tracking-[0.12em] text-white">CRIMIVEX <span className="text-[#F28C28]">ACADEMY</span></p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80BCE5]">Learn. Investigate. Lead.</p>
          </div>
        </div>
        <span className="hidden rounded border border-[#F28C28]/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F28C28] sm:inline">Kenya • December 2026</span>
      </div>
    </header>

    <div className="crimivex-breaking-strip flex overflow-hidden border-y border-[#F28C28]/50 bg-[#168BCB] py-2.5" role="region" aria-label="Campaign announcement">
      <span className="shrink-0 bg-[#222222] px-4 text-xs font-black uppercase tracking-[0.16em] text-white">Project Notice</span>
      <div className="min-w-0 overflow-hidden">
        <div className="crimivex-headline-track whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.12em] text-white">
          <span className="px-6">🇰🇪 CRIMIVEX ACADEMY CAMPAIGN INTAKE IS PAUSED • PRIVACY NOTICE AND RETENTION POLICY REVIEW PENDING • NO SPONSORSHIP APPLICATIONS ARE CURRENTLY ACCEPTED •</span>
          <span className="px-6" aria-hidden="true">🇰🇪 CRIMIVEX ACADEMY DECEMBER 2026 LEARNER CAMPAIGN IS OPEN • USE PROMO CODE CRIMIDEC26 • FIRST 10 ELIGIBLE LEARNERS MAY BE CONSIDERED FOR TRAINING-FEE SPONSORSHIP • APPLICATIONS SUBJECT TO REVIEW •</span>
        </div>
      </div>
    </div>

    <section className="mx-auto max-w-6xl px-5 pb-14 pt-8 md:pb-20 md:pt-14">
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#80BCE5]">
        <span className="inline-flex items-center gap-2 border border-[#168BCB]/50 bg-[#168BCB]/10 px-3 py-2"><BookOpen size={14}/> Criminology &amp; Criminal Justice</span>
        <span className="inline-flex items-center gap-2 border border-[#F28C28]/40 bg-[#F28C28]/10 px-3 py-2 text-[#F28C28]"><Microscope size={14}/> Forensic Science</span>
      </div>

      <div className="grid gap-9 md:grid-cols-[0.82fr_1.18fr] md:items-center">
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden border border-[#F28C28]/60 bg-[#222222] p-1 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
            <img src="/director-farah.webp" alt="Farah Abdi Hassan, Founder and Curriculum Director of CRIMIVEX Academy" className="aspect-[4/5] w-full object-cover object-center" />
          </div>
          <div className="border-x border-b border-[#F28C28]/40 bg-[#222222] px-4 py-4">
            <h2 className="text-xl font-black tracking-wide">Farah Abdi Hassan</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#80BCE5]">Founder &amp; Curriculum Director</p>
          </div>
        </div>

        <div>
          <p className="mb-4 inline-flex items-center gap-2 border border-[#F28C28]/50 bg-[#F28C28]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#F28C28]"><ShieldCheck size={15}/> Campaign status: paused</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Welcome to <span className="text-[#168BCB]">CRIMIVEX Academy</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">An independent, unregistered educational initiative in development, creating self-paced learning materials in criminology, criminal justice, forensic science and cybersecurity. Its simulations are educational illustrations, not operational investigations or real forensic examinations.</p>

          <div className="mt-8 border border-[#F28C28]/60 bg-gradient-to-br from-[#222222] to-[#222222] p-5 md:p-7">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F28C28]">Training-fee sponsorship consideration</p>
            <p className="mt-3 text-3xl font-black tracking-[0.16em] text-white md:text-4xl">CRIMIDEC26</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">The CRIMIDEC26 code is retained as a campaign reference only. Application intake is paused pending approval and publication of the full privacy notice and retention policy. No sponsorship place is currently being awarded.</p>
            <button disabled className="mt-6 flex w-full items-center justify-center gap-3 bg-[#168BCB] px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-white opacity-50 cursor-not-allowed md:w-auto">Application intake paused</button>
          </div>
          <p className="mt-6 border-l-2 border-[#F28C28] pl-3 text-xs leading-5 text-slate-400">CRIMIVEX Academy is an independent, unregistered educational initiative in development. It is not accredited, is not a forensic laboratory and does not award government-accredited degrees.</p>
        </div>
      </div>
    </section>
  </main>
);
