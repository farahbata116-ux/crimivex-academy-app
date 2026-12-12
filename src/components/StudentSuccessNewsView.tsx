import React, { useState } from 'react';
import { 
  Award, 
  Newspaper, 
  Sparkles, 
  CheckCircle2, 
  Quote, 
  Calendar, 
  User, 
  Tag, 
  Share2, 
  Bell,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

export const StudentSuccessNewsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'success' | 'news'>('success');

  // Do not publish invented learner identities, testimonials, outcomes or announcements.
  // Add records only after source evidence and publication consent are verified.
  const cadetTestimonials: Array<{
    id: string; name: string; badge: string; course: string; completionDate: string;
    grade: string; financialStatus: string; quote: string; role: string; avatar: string;
  }> = [];

  const announcements: Array<{
    id: string; date: string; category: string; title: string; author: string;
    summary: string; tag: string; isHighPriority: boolean;
  }> = [];

  return (
    <div className="space-y-8 animate-fadeIn text-left font-sans">
      
      {/* Header Banner */}
      <div className="bg-[#0B0C0E] border-2 border-cyan-500/40 p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
              <Award className="w-4 h-4" />
              <span>COMMUNITY & ACADEMY PULSE</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              LEARNER SUCCESS & ACADEMY NEWS
            </h1>
            <p className="text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold mt-1">
              Criminology • Criminal Justice • Forensic Science • Cybersecurity
            </p>
          </div>

          <div className="flex bg-zinc-950 p-1 border border-slate-700 font-mono text-xs">
            <button
              onClick={() => setActiveTab('success')}
              className={`px-4 py-2 font-bold uppercase transition ${
                activeTab === 'success'
                  ? 'bg-cyan-500 text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LEARNER SUCCESS ({cadetTestimonials.length})
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2 font-bold uppercase transition ${
                activeTab === 'news'
                  ? 'bg-cyan-500 text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ANNOUNCEMENTS ({announcements.length})
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'success' ? (
        <div className="space-y-8">
          
          {/* Metrics summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="bg-[#111111] p-5 border border-slate-800 space-y-1">
              <span className="text-slate-500 text-[10px] uppercase block">TOTAL PROGRAM COMPLETIONS</span>
              <span className="text-cyan-400 font-black text-2xl">Not published</span>
              <p className="text-slate-400 text-[11px]">No verified completion dataset is connected to this public page.</p>
            </div>

            <div className="bg-[#111111] p-5 border border-slate-800 space-y-1">
              <span className="text-slate-500 text-[10px] uppercase block">SATISFACTION RATING</span>
              <span className="text-emerald-400 font-black text-2xl">Not published</span>
              <p className="text-slate-400 text-[11px]">No verified learner survey dataset is available.</p>
            </div>

            <div className="bg-[#111111] p-5 border border-slate-800 space-y-1">
              <span className="text-slate-500 text-[10px] uppercase block">LEARNING SUPPORT BENEFICIARIES</span>
              <span className="text-cyan-400 font-black text-2xl">Review required</span>
              <p className="text-slate-400 text-[11px]">CRIMIDEC26 applications are subject to review; no award is guaranteed.</p>
            </div>
          </div>

          {/* Testimonials Grid */}
          {cadetTestimonials.length === 0 && (
            <p className="border border-slate-700 bg-zinc-950 p-5 text-sm text-slate-300">No learner testimonials or completion stories are currently published. Stories will appear only after the learner's identity, outcome and explicit publication consent have been verified.</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cadetTestimonials.map((item) => (
              <div 
                key={item.id}
                className="bg-[#111111] border border-slate-800 p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={item.avatar} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-none border border-cyan-500/40" 
                    />
                    <div>
                      <h3 className="text-sm font-black text-white uppercase">{item.name}</h3>
                      <span className="text-cyan-400 font-mono text-[10px] font-bold block">{item.badge}</span>
                      <span className="text-slate-400 font-mono text-[10px]">{item.role}</span>
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-3 border border-slate-800 font-mono text-[11px] space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>COURSE:</span>
                      <span className="text-white font-bold">{item.course}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>SCORE:</span>
                      <span className="text-emerald-400 font-bold">{item.grade}</span>
                    </div>
                    <div className="text-cyan-400 text-[10px] pt-1">
                      {item.financialStatus}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-mono italic leading-relaxed pt-2">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>COMPLETED: {item.completionDate}</span>
                  <span className="text-emerald-400 flex items-center space-x-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>VERIFIED CADET</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      ) : (
        <div className="space-y-6">
          {announcements.length === 0 && (
            <p className="border border-slate-700 bg-zinc-950 p-5 text-sm text-slate-300">There are no verified public announcements at this time. Updates will be added when the underlying release or event has been confirmed.</p>
          )}
          {announcements.map((news) => (
            <div 
              key={news.id}
              className={`bg-[#111111] border p-6 space-y-3 font-mono text-xs ${
                news.isHighPriority 
                  ? 'border-cyan-500/80 shadow-[0_0_15px_rgba(0,229,255,0.15)]' 
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="bg-cyan-950 border border-cyan-500/40 text-cyan-400 font-bold px-2 py-0.5 text-[10px] uppercase">
                    {news.category}
                  </span>
                  <span className="text-slate-400 text-[11px]">{news.date}</span>
                </div>
                <span className="text-slate-500 text-[10px] uppercase">AUTHOR: {news.author}</span>
              </div>

              <h2 className="text-lg font-black text-white uppercase tracking-tight">
                {news.title}
              </h2>

              <p className="text-slate-300 leading-relaxed">
                {news.summary}
              </p>

              <div className="flex justify-between items-center pt-2">
                <span className="text-cyan-400 text-[10px] font-bold">TAG: #{news.tag}</span>
                <span className="text-slate-500 text-[10px]">CRIMIVEX ACADEMY • INFORMATIONAL UPDATES</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
