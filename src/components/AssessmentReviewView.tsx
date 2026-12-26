import React, { useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type ReviewItem = {
  submission_id: string;
  submission_text: string;
  status: string;
  max_score: number;
  submitted_at: string;
  assessment_title: string;
  assessment_type: string;
  course_title: string;
  student_name: string;
  email: string;
};

export const AssessmentReviewView: React.FC = () => {
  const [queue, setQueue] = useState<ReviewItem[]>([]);
  const [scores, setScores] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const getToken = async () => {
    if (!authClient) throw new Error("Academy authentication is not configured.");
    const result = await authClient.token({ query: {} });
    if (result.error || !result.data?.token) throw new Error("Sign in with your authorised staff account.");
    return result.data.token;
  };

  const load = async () => {
    const accessToken = await getToken();
    const response = await fetch("/api/academy/assessments?queue=1", {
      headers: { Authorization: `Bearer ${accessToken}` }, cache: "no-store"
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Could not load the assessment review queue.");
    setQueue(body.queue || []);
  };

  useEffect(() => { void load().catch(e => setError(e.message || "Review queue unavailable.")); }, []);

  const grade = async (item: ReviewItem) => {
    const score = Number(scores[item.submission_id]);
    const note = (feedback[item.submission_id] || "").trim();
    if (!Number.isFinite(score) || score < 0 || score > Number(item.max_score) || note.length < 4) {
      setError("Enter a score within the assessment maximum and meaningful written feedback."); return;
    }
    setBusyId(item.submission_id); setError(""); setMessage("");
    try {
      const accessToken = await getToken();
      const response = await fetch("/api/academy/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({ action: "grade", submissionId: item.submission_id, score, feedback: note }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Grade could not be saved.");
      setMessage("Grade and feedback saved to the learner record.");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Grade could not be saved.");
    } finally { setBusyId(""); }
  };

  return (
    <section className="border border-[#009EDB]/30 bg-white p-5 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Academic assessment</p>
        <h2 className="text-xl font-black text-slate-900">Assignment and practical review</h2>
        <p className="text-sm text-slate-600">Only authorised instructors, examiners and administrators can access this queue. Scores and feedback are recorded against the learner's course submission.</p>
      </div>
      {error && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      {queue.length === 0 ? <p className="text-sm text-slate-500">No written assignments or practical submissions are awaiting review.</p> : queue.map(item => (
        <article key={item.submission_id} className="border border-[#E5E7EB] p-4 space-y-3">
          <div>
            <h3 className="font-bold text-slate-900">{item.assessment_title}</h3>
            <p className="text-xs text-slate-500">{item.student_name} · {item.email} · {item.course_title} · {item.assessment_type.replaceAll("_", " ")}</p>
            <p className="text-xs text-slate-500">Submitted {new Date(item.submitted_at).toLocaleString()}</p>
          </div>
          <div className="max-h-64 overflow-y-auto whitespace-pre-wrap border border-[#E5E7EB] bg-[#E5E7EB]/30 p-3 text-sm text-slate-800">{item.submission_text}</div>
          <div className="grid gap-3 sm:grid-cols-[160px_1fr]">
            <label className="block text-xs font-semibold text-slate-700">Score (maximum {item.max_score})
              <input type="number" min="0" max={item.max_score} step="0.01" value={scores[item.submission_id] || ""} onChange={e => setScores(old => ({...old,[item.submission_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900"/>
            </label>
            <label className="block text-xs font-semibold text-slate-700">Feedback
              <textarea rows={2} maxLength={5000} value={feedback[item.submission_id] || ""} onChange={e => setFeedback(old => ({...old,[item.submission_id]:e.target.value}))} className="mt-1 w-full border border-slate-300 p-2.5 text-sm text-slate-900"/>
            </label>
          </div>
          <button disabled={busyId === item.submission_id} onClick={() => void grade(item)} className="bg-[#009EDB] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{busyId === item.submission_id ? "Saving grade…" : "Save grade and feedback"}</button>
        </article>
      ))}
    </section>
  );
};
