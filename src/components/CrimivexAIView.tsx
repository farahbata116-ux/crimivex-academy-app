import React, { useState } from 'react';
import { Suspect, CaseFile } from '../types';
import { 
  Bot, 
  MessageSquare, 
  Send, 
  FileSearch, 
  HelpCircle, 
  Sparkles, 
  User,
  ShieldAlert
} from 'lucide-react';

const AI_REQUESTS_ENABLED = false;

interface CrimivexAIViewProps {
  initialInterrogationTarget?: { suspect: Suspect; caseFile: CaseFile } | null;
}

export const CrimivexAIView: React.FC<CrimivexAIViewProps> = ({
  initialInterrogationTarget
}) => {
  const [activeMode, setActiveMode] = useState<'interrogation' | 'case_analysis' | 'tutor'>('interrogation');

  // Interrogation Mode State
  const [suspectName, setSuspectName] = useState<string>(
    initialInterrogationTarget?.suspect.name || 'Training Example A'
  );
  const [suspectRole, setSuspectRole] = useState<string>(
    initialInterrogationTarget?.suspect.role || 'Fictional training participant'
  );
  const [caseContext, setCaseContext] = useState<string>(
    initialInterrogationTarget?.caseFile.summary || 'Synthetic training scenario involving an unexplained file-header mismatch.'
  );

  const [chatMessages, setChatMessages] = useState<{ sender: 'cadet' | 'suspect' | 'system'; text: string }[]>([]);
  const [cadetQuestion, setCadetQuestion] = useState<string>('');
  const [isInterrogating, setIsInterrogating] = useState<boolean>(false);

  // Case Analysis Mode State
  const [analysisCaseTitle, setAnalysisCaseTitle] = useState<string>('Synthetic file-header training scenario');
  const [analysisEvidence, setAnalysisEvidence] = useState<string>('Synthetic sample: .png extension with initial bytes 4D 5A. This observation alone does not establish malware, execution or intent.');
  const [analysisSuspectQuote, setAnalysisSuspectQuote] = useState<string>('Synthetic scenario statement: routine diagnostics were being performed in the training environment.');
  const [analysisQuestion, setAnalysisQuestion] = useState<string>('Identify observations, alternative explanations, evidence limitations and safe, lawful learning steps.');
  const [analysisReport, setAnalysisReport] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Tutor Mode State
  const [tutorTopic, setTutorTopic] = useState<string>('Legal Precedent & Evidence Standards');
  const [tutorQuestion, setTutorQuestion] = useState<string>('Explain why scientific validity and legal admissibility are separate questions, and why admissibility standards vary by jurisdiction.');
  const [tutorAnswer, setTutorAnswer] = useState<string | null>(null);
  const [isAskingTutor, setIsAskingTutor] = useState<boolean>(false);

  // Send Interrogation Question
  const handleSendInterrogation = async () => {
    if (!AI_REQUESTS_ENABLED || !cadetQuestion.trim() || isInterrogating) return;

    const userText = cadetQuestion.trim();
    setCadetQuestion('');
    setChatMessages((prev) => [...prev, { sender: 'cadet', text: userText }]);
    setIsInterrogating(true);

    try {
      const res = await fetch('/api/ai/interrogate-suspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          suspectName,
          suspectRole,
          caseContext,
          chatHistory: chatMessages.filter((m) => m.sender !== 'system').map((m) => ({ role: m.sender, content: m.text })),
          cadetQuestion: userText,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setChatMessages((prev) => [
          ...prev,
          { sender: 'suspect', text: data.reply }
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          { sender: 'system', text: data.error || 'AI role-play is unavailable.' }
        ]);
      }
    } catch (e: any) {
      setChatMessages((prev) => [
        ...prev,
        { sender: 'system', text: 'Network error: the AI role-play could not be reached.' }
      ]);
    } finally {
      setIsInterrogating(false);
    }
  };

  // Run AI Case Analysis
  const handleRunCaseAnalysis = async () => {
    if (!AI_REQUESTS_ENABLED || isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisReport(null);

    try {
      const res = await fetch('/api/ai/analyze-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseTitle: analysisCaseTitle,
          evidenceList: [analysisEvidence],
          suspectStatement: analysisSuspectQuote,
          question: analysisQuestion,
        }),
      });

      const data = await res.json();
      if (res.ok && data.analysis) {
        setAnalysisReport(data.analysis);
      } else {
        setAnalysisReport(`Error: ${data.error || 'Failed to generate report.'}`);
      }
    } catch (e: any) {
      setAnalysisReport(`Error: ${e.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Ask AI Tutor
  const handleAskTutor = async () => {
    if (!AI_REQUESTS_ENABLED || !tutorQuestion.trim() || isAskingTutor) return;
    setIsAskingTutor(true);
    setTutorAnswer(null);

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: tutorTopic,
          question: tutorQuestion,
        }),
      });

      const data = await res.json();
      if (res.ok && data.answer) {
        setTutorAnswer(data.answer);
      } else {
        setTutorAnswer(`Error: ${data.error || 'Failed to get answer.'}`);
      }
    } catch (e: any) {
      setTutorAnswer(`Error: ${e.message}`);
    } finally {
      setIsAskingTutor(false);
    }
  };


  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-zinc-900 border border-white/10 p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#168BCB] animate-pulse" />
            <span className="text-xs font-mono font-black uppercase tracking-widest text-[#80BCE5]">
              CRIMIVEX AI-ASSISTED LEARNING TOOLS
            </span>
            <span className="px-2 py-0.5 bg-black text-zinc-300 font-mono text-[9px] uppercase border border-white/10 font-bold">
              EDUCATIONAL TRAINING TOOL
            </span>
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter mt-1">
            AI LEARNING ASSISTANT
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-light">
            Explore fictional interview role-play, educational case analysis and topic explanations. AI output is generated text, may be inaccurate and is not a human assessment, legal advice or professional opinion.
          </p>
        </div>
      </div>

      <div className="border border-amber-500/40 bg-amber-950/20 p-4 text-amber-100 text-xs leading-relaxed">AI REQUESTS PAUSED — the server-side AI routes remain disabled until access controls, rate limits and usage budgets are approved. No live model request can be made from this interface.</div>

      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row items-center gap-2 bg-zinc-900 border border-white/10 p-2">
        {[
          { id: 'interrogation', label: 'FICTIONAL INTERVIEW ROLE-PLAY', icon: <MessageSquare className="w-4 h-4" /> },
          { id: 'case_analysis', label: 'EDUCATIONAL CASE ANALYSIS', icon: <FileSearch className="w-4 h-4" /> },
          { id: 'tutor', label: 'AI LEARNING TUTOR', icon: <HelpCircle className="w-4 h-4" /> },
        ].map((m) => {
          const isActive = activeMode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setActiveMode(m.id as any)}
              className={`flex-1 w-full py-3 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition ${
                isActive
                  ? 'bg-[#168BCB] border-[#168BCB] text-white shadow-lg'
                  : 'bg-black text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/10'
              }`}
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* MODE 1: INTERACTIVE INTERROGATION */}
      {activeMode === 'interrogation' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Chat Window */}
          <div className="lg:col-span-8 bg-zinc-900 border border-white/10 overflow-hidden shadow-2xl flex flex-col h-[650px]">
            {/* Header */}
            <div className="bg-black p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#168BCB] border border-[#168BCB] flex items-center justify-center font-black text-white text-xs uppercase tracking-wider">
                  ROLE-PLAY
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase text-white tracking-wider">{suspectName}</h3>
                  <p className="text-xs text-[#80BCE5] font-mono font-bold uppercase">{suspectRole}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-black px-2.5 py-1 bg-zinc-800 border border-white/10 text-zinc-300 uppercase tracking-widest">
                FICTIONAL TRAINING ROLE-PLAY
              </span>
            </div>

            {/* Messages History */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 no-scrollbar bg-black/60">
              {chatMessages.length === 0 && <p className="text-xs text-zinc-500 font-mono">No role-play dialogue yet. Enter a question to begin this fictional training scenario.</p>}
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start space-x-3 ${
                    msg.sender === 'cadet' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div className={`w-8 h-8 flex items-center justify-center text-xs font-black ${
                    msg.sender === 'cadet'
                      ? 'bg-[#168BCB] text-white'
                      : msg.sender === 'system'
                        ? 'bg-amber-900/40 text-amber-200 border border-amber-500/30'
                        : 'bg-zinc-800 text-zinc-200 border border-white/10'
                  }`}>
                    {msg.sender === 'cadet' ? <User className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4 text-[#80BCE5]" />}
                  </div>

                  <div className={`max-w-md p-4 text-xs space-y-1 ${
                    msg.sender === 'cadet'
                      ? 'bg-[#168BCB]/20 text-white border border-[#168BCB]/40'
                      : msg.sender === 'system'
                        ? 'bg-amber-950/30 text-amber-100 border border-amber-500/30'
                        : 'bg-zinc-900 text-zinc-200 border border-white/10'
                  }`}>
                    <p className="font-black text-[10px] uppercase font-mono text-[#80BCE5] tracking-widest">
                      {msg.sender === 'cadet' ? 'LEARNER' : msg.sender === 'system' ? 'SYSTEM NOTICE' : suspectName}
                    </p>
                    <p className="leading-relaxed font-light">{msg.text}</p>
                  </div>
                </div>
              ))}

              {isInterrogating && (
                <div className="flex items-center space-x-2 text-xs text-[#80BCE5] font-mono font-bold uppercase tracking-widest animate-pulse">
                  <Bot className="w-4 h-4" />
                  <span>Generating fictional role-play response...</span>
                </div>
              )}
            </div>

            {/* Question Input Box */}
            <div className="p-4 bg-black border-t border-white/10 flex items-center space-x-2">
              <input
                type="text"
                disabled={!AI_REQUESTS_ENABLED}
                placeholder="AI requests are paused"
                value={cadetQuestion}
                onChange={(e) => setCadetQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendInterrogation()}
                className="flex-1 bg-zinc-900 border border-white/10 px-4 py-3 text-xs text-white placeholder-zinc-500 font-mono uppercase focus:outline-none focus:border-[#168BCB]"
              />
              <button
                onClick={handleSendInterrogation}
                disabled={!AI_REQUESTS_ENABLED || isInterrogating || !cadetQuestion.trim()}
                className="px-6 py-3 bg-[#168BCB] hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition flex items-center space-x-1.5 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">ASK</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-zinc-900 border border-white/10 p-6 space-y-3">
              <h4 className="text-xs font-black text-cyan-300 font-mono uppercase tracking-widest flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4" />
                <span>ROLE-PLAY LIMITATIONS</span>
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                This is fictional text role-play. It cannot determine truthfulness, deception, guilt, credibility, stress, voice characteristics or micro-expressions. No psychological score is generated.
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Use respectful, non-leading questions in the exercise. Do not enter real names, personal data, confidential material or actual case evidence.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: AI CASE REPORT GENERATOR */}
      {activeMode === 'case_analysis' && (
        <div className="bg-zinc-900 border border-white/10 p-6 space-y-6 shadow-2xl">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center space-x-2">
              <FileSearch className="w-5 h-5 text-[#80BCE5]" />
              <span>EDUCATIONAL CASE ANALYSIS</span>
            </h3>
            <p className="text-xs text-zinc-400 font-mono uppercase">
              Use synthetic training information only. Do not enter personal, confidential or real case evidence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-black border border-white/10 p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-black uppercase tracking-wider">Synthetic Scenario Title:</label>
                <input
                  type="text"
                  disabled={!AI_REQUESTS_ENABLED}
                  value={analysisCaseTitle}
                  onChange={(e) => setAnalysisCaseTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 p-3 text-xs text-white font-mono uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-black uppercase tracking-wider">Synthetic training observations:</label>
                <textarea
                  rows={3}
                  disabled={!AI_REQUESTS_ENABLED}
                  value={analysisEvidence}
                  onChange={(e) => setAnalysisEvidence(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 p-3 text-xs text-white font-mono uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300 font-black uppercase tracking-wider">Learner question:</label>
                <input
                  type="text"
                  disabled={!AI_REQUESTS_ENABLED}
                  value={analysisQuestion}
                  onChange={(e) => setAnalysisQuestion(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 p-3 text-xs text-white font-mono uppercase"
                />
              </div>

              <button
                onClick={handleRunCaseAnalysis}
                disabled={!AI_REQUESTS_ENABLED || isAnalyzing}
                className="w-full py-3 bg-[#168BCB] hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition disabled:opacity-50 flex items-center justify-center space-x-2 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAnalyzing ? 'GENERATING EDUCATIONAL ANALYSIS...' : 'GENERATE EDUCATIONAL ANALYSIS'}</span>
              </button>
            </div>

            <div className="lg:col-span-7 bg-black border border-white/10 p-6 overflow-y-auto max-h-[500px]">
              {analysisReport ? (
                <div className="space-y-3 font-mono text-xs leading-relaxed text-zinc-200">
                  <h4 className="text-xs font-black text-[#80BCE5] uppercase tracking-widest border-b border-white/10 pb-2">
                    AI-GENERATED EDUCATIONAL ANALYSIS — NOT A FORENSIC REPORT
                  </h4>
                  <div className="whitespace-pre-line text-zinc-300">
                    {analysisReport}
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 text-zinc-500 text-xs font-mono uppercase tracking-widest">
                  Enter synthetic training information only and generate an educational analysis.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: AI LEARNING TUTOR */}
      {activeMode === 'tutor' && (
        <div className="bg-zinc-900 border border-white/10 p-6 space-y-6 shadow-2xl">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-[#80BCE5]" />
              <span>AI LEARNING ASSISTANT</span>
            </h3>
            <p className="text-xs text-zinc-400 font-mono uppercase">
              Ask an educational question about criminology, criminal justice, forensic concepts or digital security. Responses may be inaccurate and are not legal advice.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-zinc-300 font-black uppercase tracking-wider mb-1 block">Topic / Domain:</label>
                <input
                  type="text"
                  value={tutorTopic}
                  onChange={(e) => setTutorTopic(e.target.value)}
                  className="w-full bg-black border border-white/10 p-3 text-xs text-white font-mono uppercase"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-300 font-black uppercase tracking-wider mb-1 block">Question:</label>
                <input
                  type="text"
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  className="w-full bg-black border border-white/10 p-3 text-xs text-white font-mono uppercase"
                />
              </div>
            </div>

            <button
              onClick={handleAskTutor}
              disabled={!AI_REQUESTS_ENABLED || isAskingTutor}
              className="px-8 py-3 bg-[#168BCB] hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition disabled:opacity-50 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAskingTutor ? 'GENERATING EDUCATIONAL RESPONSE...' : 'ASK AI LEARNING ASSISTANT'}</span>
            </button>

            {tutorAnswer && (
              <div className="p-6 bg-black border border-white/10 text-xs space-y-3 leading-relaxed text-zinc-200 font-mono">
                <h4 className="font-black text-[#80BCE5] uppercase tracking-widest border-b border-white/10 pb-2">
                  AI LEARNING RESPONSE:
                </h4>
                <div className="whitespace-pre-line text-zinc-300">
                  {tutorAnswer}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
