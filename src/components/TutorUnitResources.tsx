import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, PlayCircle, Clock3, Download, MessageCircle, Subtitles } from 'lucide-react';
import { Lesson } from '../types';

interface TutorUnitResourcesProps {
  lesson: Lesson;
  courseTitle: string;
  courseId: string;
}

function resolveVideo(url?: string): { kind: 'youtube' | 'vimeo' | 'file'; src: string } | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id ? { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` } : null;
    }
    if (parsed.hostname === 'youtube.com' || parsed.hostname === 'www.youtube.com' || parsed.hostname === 'm.youtube.com') {
      const id = parsed.searchParams.get('v') || parsed.pathname.match(/\/embed\/([^/]+)/)?.[1];
      return id ? { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` } : null;
    }
    if (parsed.hostname === 'vimeo.com' || parsed.hostname === 'www.vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^\d+$/.test(id) ? { kind: 'vimeo', src: `https://player.vimeo.com/video/${id}` } : null;
    }
    if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) return { kind: 'file', src: parsed.toString() };
  } catch {
    return null;
  }
  return null;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const TutorUnitResources: React.FC<TutorUnitResourcesProps> = ({ lesson, courseTitle, courseId }) => {
  const [remoteResource, setRemoteResource] = useState<Partial<Lesson> | null>(null);
  useEffect(() => {
    let active = true;
    setRemoteResource(null);
    const params = new URLSearchParams({ courseId, lessonId: lesson.id });
    fetch(`/api/academy/unit-resources?${params.toString()}`, { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) return null;
        const body = await response.json();
        return body.resource || null;
      })
      .then(resource => {
        if (!active || !resource) return;
        let chapters = resource.video_chapters;
        if (typeof chapters === 'string') { try { chapters = JSON.parse(chapters); } catch { chapters = []; } }
        setRemoteResource({
          pdfUrl: resource.pdf_url || undefined,
          pdfVersion: resource.pdf_version || undefined,
          videoUrl: resource.video_url || undefined,
          videoTitle: resource.video_title || undefined,
          tutorName: resource.tutor_name || undefined,
          tutorTitle: resource.tutor_title || undefined,
          transcript: resource.transcript || undefined,
          videoChapters: Array.isArray(chapters) ? chapters : []
        });
      })
      .catch(() => { /* Offline/preview mode keeps the lesson's authored resource metadata. */ });
    return () => { active = false; };
  }, [courseId, lesson.id]);
  const learningLesson = { ...lesson, ...(remoteResource || {}) };
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activePage, setActivePage] = useState<number | null>(null);
  const [activeChapter, setActiveChapter] = useState<number | null>(null);
  const video = useMemo(() => resolveVideo(learningLesson.videoUrl), [learningLesson.videoUrl]);
  const hasPdf = Boolean(learningLesson.pdfUrl && /^https:\/\//i.test(learningLesson.pdfUrl));
  const pdfSrc = hasPdf ? `${learningLesson.pdfUrl}#toolbar=1&navpanes=0${activePage ? `&page=${activePage}` : ''}` : '';
  const chapters = learningLesson.videoChapters || [];
  const selectedChapter = activeChapter === null ? null : chapters[activeChapter];
  const embeddedVideoSrc = video && video.kind !== 'file' && selectedChapter
    ? video.kind === 'youtube'
      ? `${video.src}?start=${selectedChapter.timestampSeconds}`
      : `${video.src}#t=${selectedChapter.timestampSeconds}s`
    : video?.src || '';

  return (
    <section className="rounded-xl border border-[#009EDB]/30 bg-[#101820] p-4 sm:p-6 space-y-5" aria-labelledby="unit-learning-resources">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#009EDB]">CRIMIVEX ACADEMY • UNIT LEARNING</p>
          <h2 id="unit-learning-resources" className="mt-1 text-lg font-black text-white">Read the unit. Learn with your tutor.</h2>
          <p className="mt-1 text-xs text-slate-300">{courseTitle} · {learningLesson.title}</p>
        </div>
        <span className="rounded border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#F3D889]">PDF + tutor lesson</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white"><FileText className="h-4 w-4 text-[#D4AF37]" /> Official unit PDF</h3>
            {hasPdf && <a href={learningLesson.pdfUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#7DD3FC] hover:underline"><Download className="h-3.5 w-3.5" /> Open / download</a>}
          </div>
          {hasPdf ? (
            <>
              <div className="aspect-[3/4] min-h-[340px] overflow-hidden rounded-lg border border-white/15 bg-white">
                <iframe title={`${learningLesson.title} official PDF`} src={pdfSrc} className="h-full w-full" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                <span>Edition: {learningLesson.pdfVersion || 'Version not specified'}</span>
                <label className="flex items-center gap-2">Go to page
                  <input aria-label="PDF page number" type="number" min="1" value={activePage ?? ''} onChange={e => setActivePage(e.target.value ? Math.max(1, Number(e.target.value)) : null)} className="w-20 rounded border border-slate-600 bg-slate-900 px-2 py-1 text-white" />
                </label>
              </div>
            </>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-lg border border-dashed border-[#D4AF37]/50 bg-[#D4AF37]/5 p-6 text-center">
              <BookOpen className="h-9 w-9 text-[#D4AF37]" />
              <p className="mt-3 text-sm font-bold text-white">Official unit PDF not yet attached</p>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-300">The lesson notes remain available below. A PDF will appear here when the approved, versioned document is published. This panel does not present draft notes as a published book.</p>
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white"><PlayCircle className="h-4 w-4 text-[#009EDB]" /> Tutor video lesson</h3>
            {learningLesson.duration && <span className="inline-flex items-center gap-1 text-[11px] text-slate-300"><Clock3 className="h-3.5 w-3.5" /> {learningLesson.duration}</span>}
          </div>
          {video ? (
            <div className="aspect-video overflow-hidden rounded-lg border border-white/15 bg-black">
              {video.kind === 'file' ? (
                <video ref={videoRef} controls playsInline preload="metadata" className="h-full w-full" src={video.src}>
                  Your browser does not support the video element.
                </video>
              ) : (
                <iframe key={activeChapter ?? "lesson-video"} title={learningLesson.videoTitle || `${learningLesson.title} tutor lesson`} src={embeddedVideoSrc} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
              )}
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-lg border border-dashed border-[#009EDB]/50 bg-[#009EDB]/5 p-6 text-center">
              <PlayCircle className="h-10 w-10 text-[#009EDB]" />
              <p className="mt-3 text-sm font-bold text-white">Tutor recording not published yet</p>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-300">A real tutor recording will appear here after recording, scientific review, captioning and approval. No placeholder or unrelated video is shown as a lesson.</p>
            </div>
          )}
          <div className="rounded-lg border border-white/10 bg-slate-900/70 p-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#009EDB]">Tutor information</p>
            <p className="mt-1 text-sm font-semibold text-white">{learningLesson.tutorName || 'Tutor to be assigned'}</p>
            <p className="text-xs text-slate-300">{learningLesson.tutorTitle || 'Tutor details will be published after verification.'}</p>
          </div>
        </div>
      </div>

      {chapters.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Video chapters ↔ PDF pages</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {chapters.map((chapter, index) => (
              <button key={`${chapter.title}-${index}`} type="button" onClick={() => { setActiveChapter(index); if (chapter.pdfPage) setActivePage(chapter.pdfPage); if (video.kind === 'file' && videoRef.current) { videoRef.current.currentTime = chapter.timestampSeconds; void videoRef.current.play(); } }} className={`flex items-center justify-between gap-3 rounded border px-3 py-2 text-left text-xs transition ${activeChapter === index ? 'border-[#009EDB] bg-[#009EDB]/15 text-white' : 'border-white/10 bg-slate-900 text-slate-200 hover:border-[#009EDB]/60'}`}>
                <span>{chapter.title}{chapter.pdfPage ? <span className="block text-[10px] text-slate-400">PDF page {chapter.pdfPage}</span> : null}</span>
                <span className="shrink-0 font-mono text-[#7DD3FC]">{formatTime(chapter.timestampSeconds)}</span>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-slate-400">Selecting a chapter opens its linked PDF page and seeks the tutor recording to the matching timestamp.</p>
        </div>
      )}

      {learningLesson.transcript ? (
        <details className="rounded-lg border border-white/10 bg-slate-900/70 p-3">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-bold text-white"><Subtitles className="h-4 w-4 text-[#009EDB]" /> Read tutor transcript</summary>
          <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">{learningLesson.transcript}</div>
        </details>
      ) : (
        <p className="flex items-center gap-2 text-[11px] text-slate-400"><Subtitles className="h-4 w-4" /> Transcript and captions will be attached with the approved recording.</p>
      )}
      <div className="flex items-start gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-3 text-xs leading-relaxed text-slate-200">
        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
        <span>When tutor Q&amp;A is enabled, students should include the unit, PDF page and video chapter in their question so the tutor can respond to the exact learning point.</span>
      </div>
    </section>
  );
};

export default TutorUnitResources;
