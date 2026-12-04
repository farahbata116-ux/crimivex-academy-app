import React from 'react';
import { Calendar, Clock, Info } from 'lucide-react';
import { LiveWorkshop } from '../types';

interface WorkshopsViewProps {
  workshops: LiveWorkshop[];
}

export const WorkshopsView: React.FC<WorkshopsViewProps> = ({ workshops }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="bg-[#111111] border border-cyan-500/40 p-8 space-y-3">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
          <Calendar className="w-4 h-4" />
          <span>Workshop schedule</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
          ACADEMY WORKSHOPS
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Scheduled educational sessions will be listed here after dates, speakers and delivery arrangements are confirmed.
        </p>
      </header>

      {workshops.length === 0 ? (
        <section className="border border-amber-500/40 bg-amber-950/20 p-6 flex gap-3 text-amber-100">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-black uppercase">No workshops currently scheduled</h2>
            <p className="text-xs leading-relaxed text-amber-100/80 mt-1">
              No upcoming Academy workshops, live streams, speakers or Q&A sessions are currently confirmed. This page does not provide a live broadcast or question-submission service.
            </p>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {workshops.map((workshop) => (
            <article key={workshop.id} className="bg-[#111111] border border-white/10 p-6 space-y-3">
              <h2 className="text-lg font-black text-white uppercase">{workshop.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{workshop.topic}</p>
              <div className="flex items-center gap-2 text-xs text-cyan-300 font-mono">
                <Calendar className="w-4 h-4" /> {workshop.date}
              </div>
              <div className="flex items-center gap-2 text-xs text-cyan-300 font-mono">
                <Clock className="w-4 h-4" /> {workshop.time}
              </div>
              <p className="text-xs text-slate-400">Speaker details: {workshop.speaker} — {workshop.speakerTitle}</p>
              <p className="text-[11px] text-amber-300 font-mono uppercase">Schedule entry only — no live stream or Q&A service is connected.</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
