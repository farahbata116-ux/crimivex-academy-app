import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, FileText, Film, Save, Send, ShieldCheck } from "lucide-react";
import { authClient } from "../lib/authClient";
import { Course } from "../types";

export const TutorResourceManager: React.FC<{ courses: Course[] }> = ({ courses }) => {
  const lessons = useMemo(() => courses.flatMap(course => course.modules.flatMap(module => module.lessons.map(lesson => ({
    courseId: course.id, courseTitle: course.title, moduleTitle: module.title, lessonId: lesson.id, lessonTitle: lesson.title
  })))), [courses]);
  const [selectedKey, setSelectedKey] = useState(lessons[0] ? `${lessons[0].courseId}|${lessons[0].lessonId}` : "");
  const selected = lessons.find(item => `${item.courseId}|${item.lessonId}` === selectedKey);
  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfVersion, setPdfVersion] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [tutorName, setTutorName] = useState("");
  const [tutorTitle, setTutorTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [chapters, setChapters] = useState('[\n  { "title": "Unit introduction", "timestampSeconds": 0, "pdfPage": 1 }\n]');
  const [tutorVerified, setTutorVerified] = useState(false);
  const [scientificReviewConfirmed, setScientificReviewConfirmed] = useState(false);
  const [mediaRightsConfirmed, setMediaRightsConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!selected) return;
    let active = true;
    const params = new URLSearchParams({ courseId: selected.courseId, lessonId: selected.lessonId });
    fetch(`/api/academy/unit-resources?${params.toString()}`, { cache: "no-store" })
      .then(async response => response.ok ? response.json() : null)
      .then(body => {
        if (!active) return;
        const resource = body?.resource;
        setPdfUrl(resource?.pdf_url || "");
        setPdfVersion(resource?.pdf_version || "");
        setVideoUrl(resource?.video_url || "");
        setVideoTitle(resource?.video_title || "");
        setTutorName(resource?.tutor_name || "");
        setTutorTitle(resource?.tutor_title || "");
        setTranscript(resource?.transcript || "");
        setChapters(JSON.stringify(resource?.video_chapters || [], null, 2));
        setTutorVerified(false);
        setScientificReviewConfirmed(false);
        setMediaRightsConfirmed(false);
        setMessage(resource ? "Published resource loaded. Only an administrator can replace published material." : "");
      })
      .catch(() => { if (active) setMessage("Could not load the existing resource record. You can still prepare a draft."); });
    return () => { active = false; };
  }, [selected?.courseId, selected?.lessonId]);

  const getToken = async () => {
    if (!authClient) throw new Error("Academy sign-in is not configured.");
    const session = await authClient.getSession({ query: {} });
    if (!session.data?.user) throw new Error("Sign in with an active instructor or administrator account.");
    const result = await authClient.token({ query: {} });
    if (!result.data?.token) throw new Error("Your Academy session token is unavailable. Sign in again.");
    return result.data.token;
  };

  const save = async (resourceStatus: "draft" | "published") => {
    if (!selected) { setMessage("Select a published course lesson first."); return; }
    let parsedChapters: unknown;
    try { parsedChapters = JSON.parse(chapters); if (!Array.isArray(parsedChapters)) throw new Error(); }
    catch { setMessage("Video chapters must be valid JSON in an array."); return; }
    setBusy(true); setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/unit-resources", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          courseId: selected.courseId, lessonId: selected.lessonId, pdfUrl, pdfVersion, videoUrl,
          videoTitle, tutorName, tutorTitle, transcript, videoChapters: parsedChapters, resourceStatus,
          tutorVerified, scientificReviewConfirmed, mediaRightsConfirmed
        })
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "The unit resource was not saved.");
      setMessage(resourceStatus === "published" ? "Approved unit PDF and tutor video published for student viewing." : "Draft resource metadata saved securely. Students cannot see drafts.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save unit resources.");
    } finally { setBusy(false); }
  };

  return (
    <section className="space-y-5 rounded-xl border border-[#009EDB]/30 bg-white p-5 md:p-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Academic media management</p>
        <h2 className="mt-1 text-2xl font-black text-slate-900">Tutor videos and unit PDFs</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">Attach the approved unit PDF and the tutor's matching recording to the exact course lesson. Store the media on an approved HTTPS media host, then register its secure URL here. Drafts remain hidden from students; only an administrator can publish after the checks.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-xs font-bold text-slate-700">COURSE UNIT
          <select value={selectedKey} onChange={event => setSelectedKey(event.target.value)} className="mt-1 w-full rounded border border-slate-300 bg-white p-3 text-sm">
            {lessons.map(item => <option key={`${item.courseId}|${item.lessonId}`} value={`${item.courseId}|${item.lessonId}`}>{item.courseTitle} — {item.lessonTitle}</option>)}
          </select>
        </label>
        <div className="rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600"><BookOpen className="mb-1 h-4 w-4 text-[#009EDB]"/><b className="block text-slate-800">{selected?.moduleTitle || "No lesson selected"}</b>Resources are linked by the stable course and lesson IDs.</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-xs font-bold text-slate-700"><span className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#D4AF37]"/> OFFICIAL PDF HTTPS URL</span><input value={pdfUrl} onChange={e=>setPdfUrl(e.target.value)} placeholder="https://approved-host/unit-01.pdf" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold text-slate-700">PDF EDITION / VERSION<input value={pdfVersion} onChange={e=>setPdfVersion(e.target.value)} placeholder="Edition 1.0 · 2026" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold text-slate-700"><span className="flex items-center gap-2"><Film className="h-4 w-4 text-[#009EDB]"/> TUTOR VIDEO HTTPS URL</span><input value={videoUrl} onChange={e=>setVideoUrl(e.target.value)} placeholder="YouTube, Vimeo or direct MP4 URL" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold text-slate-700">VIDEO LESSON TITLE<input value={videoTitle} onChange={e=>setVideoTitle(e.target.value)} placeholder="Tutor lesson title" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold text-slate-700">TUTOR NAME<input value={tutorName} onChange={e=>setTutorName(e.target.value)} placeholder="Tutor's verified name" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold text-slate-700">TUTOR ROLE / CREDENTIAL DESCRIPTION<input value={tutorTitle} onChange={e=>setTutorTitle(e.target.value)} placeholder="Accurately verified role" className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/></label>
      </div>
      <label className="block text-xs font-bold text-slate-700">VIDEO CHAPTERS AND PDF PAGE LINKS (JSON)
        <textarea value={chapters} onChange={e=>setChapters(e.target.value)} rows={5} className="mt-1 w-full rounded border border-slate-300 p-3 font-mono text-xs"/>
      </label>
      <label className="block text-xs font-bold text-slate-700">TUTOR TRANSCRIPT
        <textarea value={transcript} onChange={e=>setTranscript(e.target.value)} rows={5} placeholder="Paste the checked transcript for the final edited recording." className="mt-1 w-full rounded border border-slate-300 p-3 text-sm font-normal"/>
      </label>
      <div className="space-y-3 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-4">
        <p className="text-xs font-black uppercase tracking-widest text-slate-800"><ShieldCheck className="mr-2 inline h-4 w-4"/> Publication checks</p>
        {[
          ["tutor", "Tutor identity and stated credentials have been checked against reliable records."],
          ["science", "The recording and PDF have been scientifically reviewed and cross-checked."],
          ["rights", "CRIMIVEX Academy has permission to use and publish the PDF, recording and all included media."]
        ].map(([id,label]) => <label key={id} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"><input type="checkbox" checked={id==="tutor"?tutorVerified:id==="science"?scientificReviewConfirmed:mediaRightsConfirmed} onChange={e=>id==="tutor"?setTutorVerified(e.target.checked):id==="science"?setScientificReviewConfirmed(e.target.checked):setMediaRightsConfirmed(e.target.checked)} className="mt-0.5"/> {label}</label>)}
        <p className="text-[11px] text-slate-600">Publishing is restricted to administrators. Instructors can save drafts for review. These attestations must only be selected after the checks have actually been completed.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={busy} onClick={()=>void save("draft")} className="inline-flex items-center gap-2 rounded bg-slate-800 px-4 py-3 text-xs font-bold uppercase text-white disabled:opacity-50"><Save className="h-4 w-4"/>{busy?"Saving…":"Save draft"}</button>
        <button type="button" disabled={busy} onClick={()=>void save("published")} className="inline-flex items-center gap-2 rounded bg-[#009EDB] px-4 py-3 text-xs font-bold uppercase text-white disabled:opacity-50"><Send className="h-4 w-4"/>{busy?"Publishing…":"Publish to students"}</button>
      </div>
      {message && <p role="status" className="rounded border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">{message}</p>}
    </section>
  );
};
