import React from 'react';
import { Award, BookOpen, Clock, Info, ShieldCheck, UserCircle } from 'lucide-react';
import { CadetProfile } from '../types';
type ProfileBadge = { id: string; title: string; description: string; unlocked: boolean };

interface CadetDossierViewProps {
  cadet: CadetProfile;
  badges: ProfileBadge[];
  onNavigateToVerify: () => void;
}

export const CadetDossierView: React.FC<CadetDossierViewProps> = ({ cadet, badges }) => {
  const levelProgress = cadet.nextRankXp > 0
    ? Math.min(100, Math.max(0, (cadet.xp / cadet.nextRankXp) * 100))
    : 0;

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="bg-[#111111] border border-cyan-500/40 p-7">
        <div className="flex items-center gap-3">
          <UserCircle className="w-8 h-8 text-[#80BCE5]" />
          <div>
            <p className="text-[10px] text-cyan-300 font-mono uppercase tracking-widest">Session preview</p>
            <h1 className="text-2xl md:text-3xl font-black text-white uppercase">Learning Profile</h1>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-3 leading-relaxed">
          This is a temporary browser-session learning profile, not a permanent learner account, official cadet record, professional rank or credential.
        </p>
      </header>

      <section className="bg-[#111111] border border-white/10 p-6 md:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#168BCB]/20 border border-[#168BCB]/50 flex items-center justify-center text-2xl font-black text-white">
            {(cadet.name || 'L').slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-black text-white">{cadet.name || 'Learner preview'}</h2>
            {cadet.email && <p className="text-xs text-slate-400 mt-1">{cadet.email}</p>}
            <p className="text-[10px] text-cyan-300 font-mono uppercase mt-2">Profile reference: PREVIEW ONLY</p>
          </div>
        </div>
        <div className="text-left md:text-right">
          <p className="text-[10px] text-slate-500 font-mono uppercase">Session learning level</p>
          <p className="text-3xl font-black text-[#80BCE5]">L{cadet.level}</p>
          <p className="text-[10px] text-slate-500 font-mono">Not a professional qualification</p>
        </div>
      </section>

      <section className="border border-amber-500/40 bg-amber-950/20 p-5 flex gap-3 text-amber-100">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed">
          Progress and points are session-only and may reset when the page is refreshed. Competency assessment, permanent learner accounts and certificate services are not connected. CRIMIVEX Academy is an independent, unregistered educational initiative in development; it is not accredited and is not a forensic laboratory.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article className="bg-[#111111] border border-white/10 p-5">
          <div className="flex items-center gap-2 text-cyan-300 mb-3"><BookOpen className="w-4 h-4" /><span className="text-[10px] font-mono uppercase">Training scenarios completed</span></div>
          <p className="text-3xl font-black text-white">{cadet.completedTrainingScenariosCount}</p>
          <p className="text-[10px] text-slate-500 mt-1">This browser session only</p>
        </article>
        <article className="bg-[#111111] border border-white/10 p-5">
          <div className="flex items-center gap-2 text-cyan-300 mb-3"><Award className="w-4 h-4" /><span className="text-[10px] font-mono uppercase">Learning points</span></div>
          <p className="text-3xl font-black text-white">{cadet.xp}</p>
          <p className="text-[10px] text-slate-500 mt-1">Not a qualification or award</p>
        </article>
        <article className="bg-[#111111] border border-white/10 p-5">
          <div className="flex items-center gap-2 text-cyan-300 mb-3"><ShieldCheck className="w-4 h-4" /><span className="text-[10px] font-mono uppercase">Assessment status</span></div>
          <p className="text-lg font-black text-amber-300">Not measured</p>
          <p className="text-[10px] text-slate-500 mt-1">No competency or accuracy score</p>
        </article>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-black text-white uppercase">Session learning-point progress</h2>
          <span className="text-xs text-cyan-300 font-mono">{cadet.xp} / {cadet.nextRankXp} points</span>
        </div>
        <div className="h-2 bg-black border border-white/10 overflow-hidden">
          <div className="h-full bg-[#168BCB]" style={{ width: levelProgress + '%' }} />
        </div>
        <p className="text-[10px] text-slate-500">A game-style progress indicator only. It does not measure forensic competence, professional readiness or course completion.</p>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 space-y-4">
        <h2 className="text-sm font-black text-white uppercase flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-300" /> Recent session activity</h2>
        {cadet.recentActivity.length === 0 ? (
          <p className="text-xs text-slate-500">No activity recorded in this browser session.</p>
        ) : (
          <div className="space-y-3">
            {cadet.recentActivity.slice(0, 8).map((activity) => (
              <div key={activity.id} className="flex items-start justify-between gap-4 border-b border-white/5 pb-3">
                <div>
                  <p className="text-xs text-slate-200">{activity.action}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{activity.timestamp}</p>
                </div>
                <span className="text-[10px] font-mono text-cyan-300 whitespace-nowrap">+{activity.xpGained} points</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 space-y-4">
        <div>
          <h2 className="text-sm font-black text-white uppercase">Badge definitions</h2>
          <p className="text-xs text-slate-500 mt-1">These are prototype badge concepts. No learner badges have been awarded or verified.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((badge) => (
            <div key={badge.id} className="border border-white/10 bg-black/30 p-4 flex items-start gap-3 opacity-60">
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-slate-500"><Award className="w-5 h-5" /></div>
              <div>
                <h3 className="text-xs font-bold text-slate-300">{badge.title}</h3>
                <p className="text-[10px] text-slate-500 mt-1">{badge.description}</p>
                <p className="text-[9px] font-mono text-slate-600 uppercase mt-2">Definition only • Not awarded</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
