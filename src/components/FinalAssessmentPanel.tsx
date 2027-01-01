import React, { useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type Question = {
  id: string;
  outcome: string;
  question: string;
  options: string[];
};

type Feedback = {
  questionId: string;
  correct: boolean;
  correctAnswer: number;
  explanation: string;
};

export const FinalAssessmentPanel: React.FC<{ courseId: string }> = ({ courseId }) => {
  const [assessmentId, setAssessmentId] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [passPercent, setPassPercent] = useState(80);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [attempts, setAttempts] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<Feedback[] | null>(null);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (!authClient) {
        setError("Secure Academy sign-in is unavailable. Please sign in again later.");
        setLoading(false);
        return;
      }
      try {
        const tokenResult = await authClient.token({ query: {} });
        const token = tokenResult.data?.token;
        if (!token) throw new Error("Your secure Academy session has expired. Sign in again.");
        const response = await fetch("/api/academy/assessments", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.error || "The final assessment could not be loaded.");
        if (cancelled) return;
        setAssessmentId(body.assessment.id);
        setQuestions(body.assessment.questions || []);
        setPassPercent(body.assessment.passPercent || 80);
        setAttempts(body.attempts || []);
      } catch (err: any) {
        if (!cancelled) setError(err.message || "The final assessment could not be loaded.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [courseId]);

  const submit = async () => {
    if (!authClient || !assessmentId || questions.length === 0 || Object.keys(answers).length !== questions.length) return;
    setSubmitting(true);
    setError("");
    try {
      const tokenResult = await authClient.token({ query: {} });
      const token = tokenResult.data?.token;
      if (!token) throw new Error("Your secure Academy session has expired. Sign in again.");
      const response = await fetch("/api/academy/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ assessmentId, answers }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Your assessment could not be submitted.");
      setResult(body.attempt);
      setFeedback(body.feedback || []);
      setAttempts(current => [body.attempt, ...current].slice(0, 10));
    } catch (err: any) {
      setError(err.message || "Your assessment could not be submitted.");
    } finally {
      setSubmitting(false);
    }
  };

  const retry = () => {
    setAnswers({});
    setFeedback(null);
    setResult(null);
    setError("");
  };

  return (
    <section className="bg-zinc-900 border border-[#D4AF37]/50 p-5 md:p-6 space-y-5" aria-labelledby="final-assessment-title">
      <div className="space-y-1">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#D4AF37]">FINAL COURSE ASSESSMENT</p>
        <h3 id="final-assessment-title" className="text-lg font-black text-white">CRIM-101 Final Knowledge Assessment</h3>
        <p className="text-xs text-zinc-300">Five questions • Server-scored • Pass mark {passPercent}% • Your submitted attempts are recorded.</p>
      </div>

      {loading ? (
        <p className="text-xs text-zinc-300" role="status">Loading secure assessment…</p>
      ) : error ? (
        <div className="border border-amber-500/60 bg-amber-950/30 p-3 text-xs text-amber-100" role="alert">{error}</div>
      ) : result ? (
        <div className="space-y-4">
          <div className={`p-4 border ${result.passed ? "border-emerald-500 bg-emerald-950/40" : "border-amber-500 bg-amber-950/30"}`}>
            <p className="text-sm font-black text-white">{result.passed ? "ASSESSMENT PASSED" : "ASSESSMENT NOT PASSED"}</p>
            <p className="mt-1 text-2xl font-black text-white">{Number(result.score).toFixed(0)}%</p>
            <p className="text-xs text-zinc-200">{result.passed ? "Your passing result has been recorded." : "Review the feedback and try again."} Certificate issuance is not automatic and remains subject to separate Founder approval.</p>
          </div>
          <div className="space-y-3">
            {questions.map(question => {
              const item = feedback?.find(entry => entry.questionId === question.id);
              return (
                <div key={question.id} className="border border-white/10 p-3 space-y-1">
                  <p className="text-xs font-bold text-white">{question.question}</p>
                  <p className={`text-[11px] font-bold ${item?.correct ? "text-emerald-300" : "text-amber-200"}`}>{item?.correct ? "Correct" : `Correct answer: ${question.options[item?.correctAnswer ?? 0]}`}</p>
                  <p className="text-[11px] text-zinc-300">{item?.explanation}</p>
                </div>
              );
            })}
          </div>
          <button onClick={retry} className="px-5 py-3 bg-[#009EDB] text-white text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition">RETAKE ASSESSMENT</button>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((question, index) => (
            <fieldset key={question.id} className="border border-white/10 p-3 space-y-3">
              <legend className="px-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">Question {index + 1} • {question.outcome}</legend>
              <p className="text-xs font-bold text-white">{question.question}</p>
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex} className={`flex gap-3 items-start p-3 border cursor-pointer text-xs transition ${answers[question.id] === optionIndex ? "border-[#009EDB] bg-[#009EDB]/15 text-white" : "border-white/10 bg-black text-zinc-300 hover:border-[#009EDB]"}`}>
                    <input
                      type="radio"
                      name={question.id}
                      value={optionIndex}
                      checked={answers[question.id] === optionIndex}
                      onChange={() => setAnswers(current => ({ ...current, [question.id]: optionIndex }))}
                      className="mt-0.5 accent-[#009EDB]"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-zinc-400">{Object.keys(answers).length} of {questions.length} answered</p>
            <button
              onClick={submit}
              disabled={submitting || questions.length === 0 || Object.keys(answers).length !== questions.length}
              className="px-6 py-3 bg-[#009EDB] text-white text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition disabled:opacity-40 disabled:cursor-not-allowed"
            >{submitting ? "SUBMITTING…" : "SUBMIT FINAL ASSESSMENT"}</button>
          </div>
        </div>
      )}

      {attempts.length > 0 && (
        <div className="border-t border-white/10 pt-3">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">RECENT RECORDED ATTEMPTS</p>
          <ul className="mt-2 space-y-1">
            {attempts.slice(0, 5).map((attempt, index) => (
              <li key={attempt.attempt_id || index} className="flex justify-between gap-3 text-[11px] text-zinc-300">
                <span>{new Date(attempt.submitted_at).toLocaleString()}</span>
                <span className="font-bold">{Number(attempt.score).toFixed(0)}% · {attempt.passed ? "Passed" : "Not passed"}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="text-[10px] leading-relaxed text-zinc-500">Educational assessment only. Passing this quiz does not create an accredited qualification or automatically issue a certificate.</p>
    </section>
  );
};
