import React, { useEffect, useState } from "react";
import { LessonActivity } from "../types";
import { authClient } from "../lib/authClient";

type AssessmentQuestion = { id: string; question: string; options: string[]; points: number };
type AssessmentData = {
  assessmentId: string;
  title: string;
  type: string;
  instructions: string;
  passMarkPercent: number;
  totalMarks: number;
  questions: AssessmentQuestion[];
};

export const LessonAssessmentPanel: React.FC<{ activity: LessonActivity }> = ({ activity }) => {
  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [responseText, setResponseText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = async () => {
    if (!authClient) throw new Error("Academy account access is not configured in this environment.");
    const session = await authClient.token({ query: {} });
    if (session.error || !session.data?.token) throw new Error("Sign in to your Academy account to access this assessment.");
    return session.data.token;
  };

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true); setError("");
      try {
        if (!activity.assessmentId) throw new Error("This activity is not connected to a published assessment yet.");
        const accessToken = await token();
        const response = await fetch(`/api/academy/assessments?assessmentId=${encodeURIComponent(activity.assessmentId)}`, {
          headers: { Authorization: `Bearer ${accessToken}` }, cache: "no-store"
        });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Assessment is not available.");
        if (!cancelled) setAssessment(body.assessment);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Assessment is not available.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [activity.assessmentId]);

  const submit = async () => {
    if (!assessment) return;
    setBusy(true); setError(""); setMessage(""); setResult(null);
    try {
      const accessToken = await token();
      const isAutoMarked = ["knowledge_check", "quiz", "final_exam"].includes(assessment.type);
      const response = await fetch("/api/academy/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify(isAutoMarked
          ? { assessmentId: assessment.assessmentId, answers }
          : { assessmentId: assessment.assessmentId, responseText }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Assessment submission failed.");
      if (isAutoMarked) {
        setResult(body);
        setMessage("Your quiz was marked by the Academy assessment service.");
      } else {
        setResult(body);
        setMessage("Your assignment has been submitted for instructor review.");
        setResponseText("");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Assessment submission failed.");
    } finally { setBusy(false); }
  };

  const autoMarked = assessment ? ["knowledge_check", "quiz", "final_exam"].includes(assessment.type) : false;
  const answeredAll = !!assessment?.questions?.length && assessment.questions.every(q => Number.isInteger(answers[q.id]));

  return (
    <section className="border border-[#009EDB]/40 bg-white p-5 space-y-4">
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-[#009EDB]">Assessment activity</p>
        <h3 className="text-base font-black text-slate-900">{activity.title}</h3>
        <p className="mt-1 text-xs text-slate-600">{activity.instructions}</p>
      </div>
      {loading && <p className="text-xs text-slate-500">Loading assessment…</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {assessment && (
        <>
          {autoMarked ? (
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-700">Pass mark: {assessment.passMarkPercent}% · Total marks: {assessment.totalMarks}</p>
              {assessment.questions.map((question, index) => (
                <fieldset key={question.id} className="border border-[#E5E7EB] p-3 space-y-2">
                  <legend className="px-1 text-sm font-bold text-slate-900">{index + 1}. {question.question}</legend>
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="flex items-start gap-2 text-xs text-slate-700">
                      <input type="radio" name={question.id} checked={answers[question.id] === optionIndex} onChange={() => setAnswers(old => ({...old,[question.id]:optionIndex}))} disabled={busy || !!result}/>
                      <span>{String.fromCharCode(65 + optionIndex)}. {option}</span>
                    </label>
                  ))}
                </fieldset>
              ))}
              {result?.reviewedAnswers && <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3 space-y-2">
                <p className="font-bold text-slate-900">Result: {result.attempt.score} / {result.attempt.max_score} ({result.scorePercent}%) · {result.attempt.passed ? "PASSED" : "NOT YET PASSED"}</p>
                {result.reviewedAnswers.map((answer: any, index: number) => <p key={answer.questionId} className="text-xs text-slate-700">{index + 1}. {answer.correct ? "Correct" : "Review this answer"} — {answer.explanation}</p>)}
              </div>}
              <button onClick={() => void submit()} disabled={busy || !answeredAll || !!result} className="bg-[#009EDB] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{busy ? "Submitting…" : "Submit answers"}</button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-3 text-xs text-slate-700 whitespace-pre-wrap">{assessment.instructions}</div>
              <label className="block text-xs font-semibold text-slate-700">Your written submission
                <textarea rows={7} maxLength={20000} value={responseText} onChange={e => setResponseText(e.target.value)} disabled={busy || !!result} className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" placeholder="Write your response here. Do not include real confidential case information."/>
              </label>
              <p className="text-[10px] text-slate-500">{responseText.length} / 20,000 characters · minimum 30 characters</p>
              <button onClick={() => void submit()} disabled={busy || responseText.trim().length < 30 || !!result} className="bg-[#009EDB] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{busy ? "Submitting…" : "Submit assignment"}</button>
              {result?.submission && <p className="border border-[#D4AF37] bg-[#FFD700]/10 p-3 text-xs text-slate-800">Submission recorded: {result.submission.submission_id} · Status: {result.submission.status.replaceAll("_", " ")}</p>}
            </div>
          )}
        </>
      )}
      {message && <p role="status" className="text-xs font-semibold text-[#009EDB]">{message}</p>}
    </section>
  );
};
