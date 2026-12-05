import React from 'react';
import { Award, Newspaper, Info } from 'lucide-react';

export const StudentSuccessNewsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn text-left font-sans">
      <div className="bg-[#0B0C0E] border-2 border-cyan-500/40 p-8 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
          <Newspaper className="w-4 h-4" />
          <span>PROJECT UPDATES</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
          ACADEMY NEWS & LEARNER UPDATES
        </h1>
        <p className="text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold mt-1">
          Criminology • Criminal Justice • Forensic Science • Cybersecurity
        </p>
      </div>

      <section className="bg-amber-950/20 border border-amber-500/40 p-5 flex gap-3 text-amber-100">
        <Info className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
        <div className="space-y-1">
          <h2 className="text-sm font-black uppercase">No verified learner outcomes published</h2>
          <p className="text-xs leading-relaxed text-amber-100/80">
            CRIMIVEX Academy does not currently have a connected learner-record or survey system. No learner testimonials, completion totals, satisfaction percentages, scholarship totals or certificate-verification claims are published here. Updates will appear only when supported by genuine records and permission to publish.
          </p>
        </div>
      </section>

      <section className="bg-[#111111] border border-slate-800 p-6 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400">
          <Award className="w-5 h-5" />
          <h2 className="text-lg font-black text-white uppercase">Development updates</h2>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          The curriculum and learning prototype are being developed. This section will be updated with dated, attributable project notes after the underlying work and evidence have been reviewed.
        </p>
        <p className="text-[11px] text-slate-500 font-mono uppercase">
          No public announcement is currently recorded.
        </p>
      </section>
    </div>
  );
};
