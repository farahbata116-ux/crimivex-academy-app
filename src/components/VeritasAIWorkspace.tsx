import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, BrainCircuit, FlaskConical, GraduationCap, MessageCircle, Microscope, Search, Send, ShieldAlert, Sparkles, SquarePen, ClipboardList, RotateCcw } from 'lucide-react';
import { CrimivexAIView } from './CrimivexAIView';

type Mode = 'explain' | 'lesson' | 'lab' | 'research' | 'quiz' | 'writing' | 'simulations';
type Message = { role: 'user' | 'assistant'; content: string };

const modes: { id: Mode; label: string; description: string; icon: React.ReactNode; prompt: string }[] = [
  { id: 'explain', label: 'Ask VERITAS', description: 'Understand criminology, forensic science and related concepts.', icon: <MessageCircle className="w-4 h-4" />, prompt: 'Explain a concept' },
  { id: 'lesson', label: 'Lesson companion', description: 'Study a course, module, unit or reading with guided explanations.', icon: <BookOpen className="w-4 h-4" />, prompt: 'Explain this lesson' },
  { id: 'lab', label: 'Virtual lab coach', description: 'Prepare for synthetic lab exercises, instruments, measurements and reports.', icon: <FlaskConical className="w-4 h-4" />, prompt: 'Guide my lab learning' },
  { id: 'research', label: 'Research mentor', description: 'Develop research questions, methods, structure and critical analysis.', icon: <Search className="w-4 h-4" />, prompt: 'Help with research' },
  { id: 'quiz', label: 'Practice questions', description: 'Create revision questions, flashcards and answer explanations.', icon: <ClipboardList className="w-4 h-4" />, prompt: 'Create a practice quiz' },
  { id: 'writing', label: 'Writing feedback', description: 'Improve clarity, structure, argument and academic style.', icon: <SquarePen className="w-4 h-4" />, prompt: 'Review my academic writing' },
  { id: 'simulations', label: 'Simulation tools', description: 'Open the existing fictional case and interview training tools.', icon: <Microscope className="w-4 h-4" />, prompt: 'Open simulation tools' },
];

type VeritasInitialContext = { courseId: string; courseTitle: string; lessonId: string; lessonTitle: string; moduleTitle?: string; lessonContent?: string; keyConcepts?: string[] } | null;

export const VeritasAIWorkspace: React.FC<{ initialInterrogationTarget?: any; initialContext?: VeritasInitialContext }> = ({ initialInterrogationTarget, initialContext }) => {
  const [mode, setMode] = useState<Mode>('explain');
  const [topic, setTopic] = useState('Introduction to Forensic Science');
  const [pathway, setPathway] = useState('Foundational Learning');
  const [course, setCourse] = useState('');
  const [unit, setUnit] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [context, setContext] = useState('');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const active = useMemo(() => modes.find(item => item.id === mode)!, [mode]);

  useEffect(() => {
    if (!initialContext) return;
    setMode('lesson');
    setTopic(initialContext.courseTitle);
    setCourse(initialContext.courseTitle);
    setUnit([initialContext.moduleTitle, initialContext.lessonTitle].filter(Boolean).join(' — '));
    setContext([initialContext.lessonContent || '', initialContext.keyConcepts?.length ? 'Key concepts: ' + initialContext.keyConcepts.join(', ') : ''].filter(Boolean).join('\n\n'));
    setMessages([]);
    let active = true;
    const params = new URLSearchParams({ courseId: initialContext.courseId, lessonId: initialContext.lessonId });
    fetch('/api/academy/unit-resources?' + params.toString(), { cache: 'no-store' })
      .then(async response => response.ok ? response.json() : null)
      .then(data => {
        const resource = data?.resource;
        if (!active || !resource) return;
        const transcript = typeof resource.transcript === 'string' ? resource.transcript.slice(0, 5000) : '';
        const mediaNotes = [resource.video_title ? 'Published tutor video: ' + resource.video_title : '', resource.pdf_version ? 'Published PDF edition: ' + resource.pdf_version : ''].filter(Boolean).join('\n');
        if (transcript || mediaNotes) setContext(current => [current, mediaNotes, transcript ? 'Published tutor transcript extract:\n' + transcript : ''].filter(Boolean).join('\n\n').slice(0, 5000));
      })
      .catch(() => { /* The lesson's authored notes remain available if media resources cannot be loaded. */ });
    return () => { active = false; };
  }, [initialContext]);

  const submit = async () => {
    const text = question.trim();
    if (!text || busy) return;
    const next = [...messages, { role: 'user' as const, content: text }];
    setMessages(next);
    setQuestion('');
    setBusy(true);
    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode, pathway, topic, course, unit, level, learningContext: context,
          question: text,
          history: messages.slice(-8).map(message => ({ role: message.role, content: message.content })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.answer) throw new Error(data.error || 'VERITAS AI could not complete this request.');
      setMessages(current => [...current, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(current => [...current, { role: 'assistant', content: error instanceof Error ? error.message : 'The AI service is temporarily unavailable.' }]);
    } finally {
      setBusy(false);
    }
  };

  if (mode === 'simulations') {
    return <div className="space-y-4">
      <button onClick={() => setMode('explain')} className="text-sm font-bold text-[#009EDB]">← Back to VERITAS learning studio</button>
      <CrimivexAIView initialInterrogationTarget={initialInterrogationTarget} />
    </div>;
  }

  return <div className="space-y-6">
    <section className="relative overflow-hidden border border-[#009EDB]/30 bg-[#101923] p-6 md:p-8">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#009EDB]/10 blur-3xl" />
      <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#D4AF37]"><BrainCircuit className="h-4 w-4" /> CRIMIVEX ACADEMY INTELLIGENCE</div>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-white">VERITAS AI</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Your AI learning companion for criminology, forensic science, investigation, digital forensics and research. Learn step by step, question assumptions and build scientific reasoning.</p>
        </div>
        <div className="flex items-center gap-2 self-start border border-[#D4AF37]/40 bg-black/30 px-3 py-2 text-xs font-bold text-[#D4AF37]"><Sparkles className="h-4 w-4" /> LEARNING SUPPORT</div>
      </div>
    </section>

    <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {modes.filter(item => item.id !== 'simulations').map(item => <button key={item.id} onClick={() => { setMode(item.id); setMessages([]); }} className={`flex items-start gap-3 border p-4 text-left transition ${mode === item.id ? 'border-[#009EDB] bg-[#009EDB]/10' : 'border-slate-200 bg-white hover:border-[#009EDB]/60'}`}>
        <span className="mt-0.5 rounded bg-[#009EDB]/10 p-2 text-[#009EDB]">{item.icon}</span>
        <span><span className="block text-sm font-black text-slate-900">{item.label}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{item.description}</span></span>
      </button>)}
      <button onClick={() => setMode('simulations')} className="flex items-start gap-3 border border-[#D4AF37]/50 bg-[#D4AF37]/10 p-4 text-left"><span className="mt-0.5 rounded bg-[#D4AF37]/20 p-2 text-[#8A6812]"><Microscope className="h-4 w-4" /></span><span><span className="block text-sm font-black text-slate-900">Fictional simulations</span><span className="mt-1 block text-xs leading-5 text-slate-600">Existing case analysis and fictional interview role-play.</span></span></button>
    </section>

    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <aside className="space-y-4 lg:col-span-4">
        <div className="border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-black text-slate-900"><GraduationCap className="h-4 w-4 text-[#009EDB]" /> LEARNING CONTEXT</h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">Add the course and unit so the response can be framed around the material you are studying.</p>
          <label className="mt-4 block text-xs font-bold text-slate-700">Academy pathway</label>
          <select value={pathway} onChange={event => setPathway(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-sm text-slate-900"><option>Foundational Learning</option><option>Practical Forensic Training</option><option>Professional &amp; Research Development</option></select>
          <label className="mt-4 block text-xs font-bold text-slate-700">Topic / discipline</label>
          <input value={topic} onChange={event => setTopic(event.target.value)} maxLength={140} className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" />
          <label className="mt-3 block text-xs font-bold text-slate-700">Course (optional)</label>
          <input value={course} onChange={event => setCourse(event.target.value)} maxLength={140} placeholder="e.g. Introduction to Forensic Science" className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" />
          <label className="mt-3 block text-xs font-bold text-slate-700">Module / unit (optional)</label>
          <input value={unit} onChange={event => setUnit(event.target.value)} maxLength={140} placeholder="e.g. Unit 1.1 — What is forensic science?" className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" />
          <label className="mt-3 block text-xs font-bold text-slate-700">Your learning level</label>
          <select value={level} onChange={event => setLevel(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-sm text-slate-900"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
          <label className="mt-3 block text-xs font-bold text-slate-700">Paste a short lesson extract or learning objective (optional)</label>
          <textarea value={context} onChange={event => setContext(event.target.value)} maxLength={5000} rows={5} placeholder="Paste non-confidential course notes, a learning outcome or a short passage..." className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" />
        </div>
        <div className="border border-amber-300 bg-[#FFD700]/15 p-4">
          <h3 className="flex items-center gap-2 text-xs font-black uppercase text-slate-900"><ShieldAlert className="h-4 w-4 text-amber-700" /> SAFE & RESPONSIBLE USE</h3>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-700">
            <li>Use fictional scenarios and synthetic training data only.</li>
            <li>Never paste real case files, victim details, personal identifiers or confidential evidence.</li>
            <li>AI suggestions are not forensic findings, legal advice or professional determinations.</li>
            <li>Verify scientific claims with authoritative sources and your course tutor.</li>
          </ul>
        </div>
      </aside>

      <div className="flex min-h-[620px] flex-col border border-slate-200 bg-white lg:col-span-8">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 p-4">
          <div><p className="text-xs font-black uppercase tracking-wider text-[#009EDB]">{active.label}</p><p className="mt-1 text-xs text-slate-500">{active.description}</p></div>
          <button onClick={() => setMessages([])} disabled={messages.length === 0 || busy} className="flex items-center gap-1 text-xs font-bold text-slate-500 disabled:opacity-40"><RotateCcw className="h-3 w-3" /> Clear</button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-4 md:p-6">
          {messages.length === 0 && <div className="mx-auto max-w-lg py-16 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#009EDB]/10 text-[#009EDB]"><BrainCircuit className="h-7 w-7" /></div><h2 className="mt-4 text-lg font-black text-slate-900">What would you like to learn?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Start with a question. VERITAS can define key terms, explain the science, identify limitations and suggest what to study next.</p><p className="mt-4 text-xs text-slate-500">Selected mode: {active.prompt}</p></div>}
          {messages.map((message, index) => <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[95%] whitespace-pre-wrap border p-4 text-sm leading-7 ${message.role === 'user' ? 'border-[#009EDB] bg-[#009EDB] text-white' : 'border-slate-200 bg-white text-slate-800'}`}><p className={`mb-2 text-[10px] font-black uppercase tracking-widest ${message.role === 'user' ? 'text-white/80' : 'text-[#D4AF37]'}`}>{message.role === 'user' ? 'YOU' : 'VERITAS AI · AI-GENERATED'}</p>{message.content}</div></div>)}
          {busy && <div className="flex items-center gap-2 text-xs font-bold text-[#009EDB]"><Sparkles className="h-4 w-4 animate-pulse" /> VERITAS is preparing your learning response…</div>}
        </div>
        <div className="border-t border-slate-200 bg-white p-4">
          <label className="mb-2 block text-xs font-bold text-slate-700">Your question or instruction</label>
          <textarea value={question} onChange={event => setQuestion(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void submit(); } }} maxLength={2500} rows={3} placeholder={active.prompt + '… (Enter to send; Shift+Enter for a new line)'} className="w-full resize-y border border-slate-300 p-3 text-sm text-slate-900 focus:border-[#009EDB] focus:outline-none" />
          <div className="mt-3 flex items-center justify-between gap-3"><span className="text-[11px] text-slate-500">Do not include confidential or real investigation information.</span><button onClick={() => void submit()} disabled={busy || !question.trim()} className="flex items-center gap-2 bg-[#009EDB] px-5 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /> {busy ? 'Working…' : 'Ask VERITAS'}</button></div>
        </div>
      </div>
    </section>
    <p className="text-center text-[11px] leading-5 text-slate-500">VERITAS AI provides educational assistance only. It may make mistakes, may not have access to the current course PDF or tutor video unless that material is supplied in the learning context, and does not replace human teaching, peer review, validated laboratory work or qualified professional judgement.</p>
  </div>;
};
