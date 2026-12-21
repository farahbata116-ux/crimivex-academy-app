import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, FileText, Image as ImageIcon, Printer, ShieldCheck } from 'lucide-react';

const documentTypes = ["Memo / Internal Memorandum","Official Letter / Correspondence","Policy / Standard Operating Procedure","Report / Research Report","Textbook","Handbook / Field Guide","Literature Book / Creative Writing","Academic Essay / Literature Review","Research Proposal","Project Proposal / Business Plan","Training Manual / Course Module","Workbook / Student Study Guide","Case Study / Case File (fictional or anonymised)","Newsletter / Magazine","Speech / Presentation Script","Public Notice / Announcement","Certificate / Award Text","Other Document"];

type BookDetails = {
  title: string; subtitle: string; subject: string; author: string; edition: string; year: string;
  description: string; audience: string; outcomes: string; biography: string; language: string; manuscript: string;
};
const initialBook: BookDetails = {
  title: 'Document title', subtitle: 'A clear subtitle describing the document purpose',
  subject: 'FORENSIC SCIENCE', author: 'Farah Abdi Hassan', edition: 'First edition', year: String(new Date().getFullYear()),
  description: 'Describe the purpose, scope, intended use and limits of this document.',
  audience: 'Intended readers, recipients or users of this document.',
  outcomes: 'Explain core principles and terminology\nAnalyse relevant examples and case studies\nApply ethical and evidence-based reasoning',
  biography: "Farah Abdi Hassan is a Kenyan independent criminology and forensic science researcher, educational content developer, and founder of CRIMIVEX Academy, an independent educational initiative focused on forensic science and criminal investigation. His research interests include criminology, criminal justice, criminal investigation, forensic science, digital forensics, crime prevention, cybersecurity, cybercrime, threat intelligence, fraud detection, open-source intelligence (OSINT), and evidence analysis. He develops accessible, structured educational resources that promote critical thinking, ethical investigation, evidence-based learning, and responsible use of emerging technologies. His academic background includes studies in Criminology and Criminal Justice, alongside additional professional learning in digital forensics, cybersecurity, and related fields. He communicates in English, Kiswahili, Somali, and Arabic.", language: 'English', manuscript: '# Document manuscript\n\n## Module overview\nDescribe the scope, prerequisites and relevance.\n\n## Learning outcomes\nList measurable outcomes.\n\n## Key concepts and definitions\nExplain terms accurately and cite authoritative sources.\n\n## Teaching content\nDevelop the topic in a logical sequence with examples.\n\n## Applied example / fictional case study\nUse fictional or properly anonymised examples. State limitations.\n\n## Figures and tables register\nList each figure/table, creator, source and reuse licence.\n\n## Knowledge check\nWrite questions and explain the rationale for correct answers.\n\n## Further reading and references\nUse a consistent citation style and verify every source.'
};
const checks = [
  'Author identities, roles and permissions confirmed',
  'Originality and plagiarism review completed',
  'Academic accuracy, learning outcomes and editorial review passed',
  'All citations and references verified',
  'Copyright and licences cleared for every asset',
  'Privacy, consent, anonymisation and metadata review passed',
  'Applicable legal and regulatory review completed',
  'Images, accessibility and layout reviewed',
  'Assessment integrity and answer-key access checked',
  'Final proof inspected; edition and publication record completed'
];

export const PublisherView: React.FC = () => {
  const [documentType, setDocumentType] = useState<string>(() => { try { return localStorage.getItem('crimivex-publisher-type-v1') || 'Textbook'; } catch { return 'Textbook'; } });
  const changeDocumentType = (value: string) => { setDocumentType(value); try { localStorage.setItem('crimivex-publisher-type-v1', value); } catch { /* storage may be unavailable */ } };
  type LibraryRecord = { id: string; type: string; title: string; author: string; savedAt: string; book: BookDetails };
  const [library, setLibrary] = useState<LibraryRecord[]>(() => {
    try { const raw = localStorage.getItem('crimivex-publisher-library-v1'); return raw ? JSON.parse(raw) : []; } catch { return []; }
  });
  const [librarySearch, setLibrarySearch] = useState('');
  const [libraryNotice, setLibraryNotice] = useState('');
  const persistLibrary = (items: LibraryRecord[]) => {
    setLibrary(items);
    try { localStorage.setItem('crimivex-publisher-library-v1', JSON.stringify(items)); setLibraryNotice('Library updated on this browser.'); }
    catch { setLibraryNotice('Could not save. Browser storage may be full or unavailable.'); }
  };
  const saveToLibrary = () => {
    const record: LibraryRecord = { id: String(Date.now()), type: documentType, title: book.title.trim() || 'Untitled document', author: book.author, savedAt: new Date().toISOString(), book: { ...book } };
    persistLibrary([record, ...library]);
  };
  const openLibraryRecord = (record: LibraryRecord) => {
    setBook(record.book);
    changeDocumentType(record.type);
    setNotice('Loaded "' + record.title + '" from this browser library.');
  };
  const deleteLibraryRecord = (id: string) => persistLibrary(library.filter(item => item.id !== id));
  const visibleLibrary = library.filter(item => (item.title + ' ' + item.type + ' ' + item.author).toLowerCase().includes(librarySearch.toLowerCase()));
  const knownBookProjects = [
    { id: 'leadership-book-one', title: 'The Leadership Record', subtitle: 'Ali Ibrahim Roba — A Journey of Leadership', type: 'Biography / Historical Leadership Book', status: 'Priority review · manuscript and interview replies to be recovered', evidence: 'Saved cover concepts are available. The full manuscript and original interview-response files have not yet been located in the Library search.' },
    { id: 'love-jaceyl-aan-jawaab-lahayn', title: 'Jaceyl Aan Jawaab Lahayn', subtitle: 'Sheeko qalbi taaban oo ka hadlaysa jacayl, xanuun iyo rajo', type: 'Somali Love / Literary Book', status: 'Cover asset found · manuscript and Lulu status to verify', evidence: 'A full wraparound cover asset titled “Romance under a sunset sky.png” identifies this title and author credit Farah Bata.' },
    { id: 'love-riyo-aan-dhammaan', title: 'Riyo Aan Dhammaan', subtitle: 'The Dream Never Ends · romance, mystery and drama', type: 'Somali Fiction / Story Project', status: 'Promotional artwork found · confirm book or mini-series format', evidence: 'Promotional poster assets describe a 60-episode Somali mini-series written by Farah Abdi Hassan. Do not classify as a published book until format and manuscript are confirmed.' },
    { id: 'lulu-published-book', title: 'Previously published Lulu book — title to confirm', subtitle: 'Existing external publication record', type: 'Previously Published Book · Lulu', status: 'External publication not yet identified', evidence: 'The Library search did not surface the Lulu title, product page or ISBN. Preserve the existing Lulu publication; import its exact metadata and files when identified.' },
    { id: 'lafey-development', title: 'Delivering Progress: Five Years of Transforming Lafey Constituency', subtitle: '2022–2027 · A Record of Service, Development and Impact', type: 'Political / Development Record', status: 'Cover and proposal assets found · evidence and manuscript review required', evidence: 'Several cover/proposal assets exist. Verify project claims, source documents, dates, photographs, permissions and the intended author/commissioning arrangement.' },
    { id: 'campaign-package', title: 'Professional Campaign Package', subtitle: 'A Comprehensive Campaign Resource for Effective Leadership & People-Centred Change', type: 'Political / Campaign Handbook', status: 'Cover concept found · manuscript status unverified', evidence: 'A campaign package cover/mockup asset describes a 70–90 page resource. Confirm intended candidate/client, authorship and final manuscript.' },
    { id: 'ahmed-hilal-handbook', title: 'Handbook for Strong Leadership and Unity', subtitle: 'A Guide for Strong Leadership, Unity & Development', type: 'Political / Leadership Handbook', status: 'Cover concept found · authorship and manuscript to verify', evidence: 'The cover artwork names Ahmed Hilal prominently. Confirm the author, subject and publication permissions before assigning it to your author catalogue.' },
    { id: 'lafey-2027-guide', title: 'Lafey Constituency 2027 Campaign Guide', subtitle: 'Leadership, unity and development', type: 'Political / Campaign Guide', status: 'Cover concept found · manuscript status unverified', evidence: 'A cover asset exists. Confirm whose campaign it is for, authorship and whether it is a separate book or part of the Professional Campaign Package.' },
    { id: 'islamic-three-things', title: 'Three Things: Destruction, Safety and Elevation', subtitle: 'Islamic educational reflections with hadith references', type: 'Islamic / Religious Educational Booklet', status: 'Religious content artwork found · source and manuscript review required', evidence: 'An Islamic infographic asset with hadith-themed material exists. Verify the original Arabic text, translation, hadith source and grading before publication.' },
    { id: 'islamic-baqara', title: 'Fadliga Suuratul Al-Baqara', subtitle: 'Virtues of Surah Al-Baqarah', type: 'Islamic / Religious Reference', status: 'Educational chart asset found · book format not confirmed', evidence: 'A religious chart asset exists. Verify all Qur’anic and hadith references and confirm whether this is a standalone book, booklet or infographic.' },
    { id: 'intelligence-studies', title: 'Fundamentals of Intelligence Studies', subtitle: 'From Beginner to Professional', type: 'Textbook / Academic Book', status: 'Project assets found · manuscript not yet verified', evidence: 'Multiple cover concepts are present in the Library. The complete manuscript and any Lulu publication record have not been confirmed.' },
    { id: 'criminology-guide', title: 'Criminology: A Forensic Course Guide', subtitle: 'Criminology Mini Course', type: 'Textbook / Course Guide', status: 'Project assets found · content review required', evidence: 'Cover artwork is present in the Library. The complete manuscript and publication status have not been confirmed.' }
  ];
  const openBookProject = (project: typeof knownBookProjects[number]) => {
    setBook({ ...initialBook, title: project.title, subtitle: project.subtitle, subject: project.type, author: 'Farah Abdi Hassan', description: project.evidence, manuscript: '# ' + project.title + '\n\nProject workspace opened. Import the original manuscript and supporting evidence before editing or publication.' });
    changeDocumentType(project.type);
    setNotice('Opened project record: ' + project.title + '. Existing source files must be imported; this project record does not replace the manuscript.');
  };
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  useEffect(() => {
    let active = true;
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then(response => response.ok ? response.json() : { authenticated: false })
      .then(data => { if (active) setAuthenticated(data.authenticated === true); })
      .catch(() => { if (active) setAuthenticated(false); })
      .finally(() => { if (active) setCheckingSession(false); });
    return () => { active = false; };
  }, []);
  const signIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setSigningIn(true); setAuthError('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (!response.ok || data.authenticated !== true) throw new Error(data.error || 'Sign-in failed.');
      setAuthenticated(true); setPassword('');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Sign-in unavailable. Check server configuration.');
    } finally { setSigningIn(false); }
  };
  const [book, setBook] = useState<BookDetails>(() => {
    try { const saved = localStorage.getItem('crimivex-publisher-draft-v1'); return saved ? { ...initialBook, ...JSON.parse(saved) } : initialBook; }
    catch { return initialBook; }
  });
  const [approvedChecks, setApprovedChecks] = useState<boolean[]>(checks.map(() => false));
  const [evidenceNotes, setEvidenceNotes] = useState<string[]>(() => {
    try { const saved = localStorage.getItem('crimivex-publisher-evidence-v1'); return saved ? JSON.parse(saved) : checks.map(() => ''); }
    catch { return checks.map(() => ''); }
  });
  const [notice, setNotice] = useState('');
  type CloudPublication = { id: string; title: string; subtitle: string; document_type: string; author_name: string; status: string; updated_at: string };
  const [cloudPublications, setCloudPublications] = useState<CloudPublication[]>([]);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [cloudSaving, setCloudSaving] = useState(false);
  const [cloudError, setCloudError] = useState('');
  const [activeCloudId, setActiveCloudId] = useState<string | null>(null);
  const [coverAssets, setCoverAssets] = useState<Record<string,{url:string;name:string}>>({});
  type ChapterDraft = { chapter_number: number; title: string; content_markdown: string };
  const [chapterDrafts, setChapterDrafts] = useState<ChapterDraft[]>([]);
  const [savingChapter, setSavingChapter] = useState<number | null>(null);
  const [reviewDecision, setReviewDecision] = useState<'comment'|'revision_requested'|'approved'|'rejected'>('comment');
  const [reviewComments, setReviewComments] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewRecords, setReviewRecords] = useState<any[]>([]);
  const submitEditorialReview = async () => {
    if (!activeCloudId) { setCloudError('Save this publication to the private cloud before submitting a review.'); return; }
    setReviewSubmitting(true); setCloudError('');
    try {
      const qualityGates = checks.map((label,i)=>({label,checked:approvedChecks[i],note:evidenceNotes[i]}));
      const response=await fetch('/api/publisher',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'review',id:activeCloudId,decision:reviewDecision,comments:reviewComments,qualityGates})});
      const data=await response.json(); if(!response.ok) throw new Error(data.error||'Review submission failed.');
      setReviewComments('');
      const opened=await fetch('/api/publisher?id='+encodeURIComponent(activeCloudId),{credentials:'same-origin'});
      const openedData=await opened.json();
      if(opened.ok) setReviewRecords(Array.isArray(openedData.publication?.reviews)?openedData.publication.reviews:[]);
      setNotice('Editorial review decision recorded in the publication audit trail.');
      await refreshCloudLibrary();
    } catch(error) { setCloudError(error instanceof Error?error.message:'Review submission failed.'); }
    finally { setReviewSubmitting(false); }
  };

  const addChapterDraft = () => setChapterDrafts(prev=>[...prev,{chapter_number:prev.length ? Math.max(...prev.map(c=>c.chapter_number))+1 : 1,title:'New chapter',content_markdown:''}]);
  const updateChapterDraft = (number:number,key:'title'|'content_markdown',value:string) => setChapterDrafts(prev=>prev.map(ch=>ch.chapter_number===number?{...ch,[key]:value}:ch));
  const saveChapterDraft = async (chapter:ChapterDraft) => {
    if (!activeCloudId) { setCloudError('Save this publication to the private cloud before saving chapters.'); return; }
    setSavingChapter(chapter.chapter_number); setCloudError('');
    try {
      const response=await fetch('/api/publisher',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'chapter-save',id:activeCloudId,chapter_number:chapter.chapter_number,chapter_title:chapter.title,chapter_content:chapter.content_markdown})});
      const data=await response.json(); if(!response.ok) throw new Error(data.error||'Chapter save failed.');
      setNotice('Chapter '+chapter.chapter_number+' saved to the private cloud library.');
    } catch(error) { setCloudError(error instanceof Error?error.message:'Chapter save failed.'); }
    finally { setSavingChapter(null); }
  };

  const [assetUploading, setAssetUploading] = useState('');
  const uploadPublisherAsset = async (file: File | undefined, assetType: string) => {
    if (!file || !activeCloudId) { setCloudError('Save this publication to the private cloud before uploading cover artwork.'); return; }
    setAssetUploading(assetType); setCloudError('');
    try {
      const presign = await fetch('/api/publisher-assets', { method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'upload-url',publicationId:activeCloudId,filename:file.name,contentType:file.type,byteSize:file.size,assetType}) });
      const signed = await presign.json();
      if (!presign.ok) throw new Error(signed.error || 'Could not prepare secure upload.');
      const uploaded = await fetch(signed.uploadUrl,{method:'PUT',headers:{'Content-Type':file.type},body:file});
      if (!uploaded.ok) throw new Error('Private storage upload failed.');
      const recorded = await fetch('/api/publisher-assets',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'record',publicationId:activeCloudId,objectKey:signed.objectKey,filename:file.name,contentType:file.type,assetType,altText:assetType.replaceAll('_',' ')})});
      const result = await recorded.json();
      if (!recorded.ok) throw new Error(result.error || 'Could not save asset record.');
      setCoverAssets(prev=>({...prev,[assetType]:{url:result.downloadUrl,name:file.name}}));
      setNotice('Private cover asset uploaded and recorded.');
    } catch (error) { setCloudError(error instanceof Error ? error.message : 'Asset upload failed.'); }
    finally { setAssetUploading(''); }
  };

  const refreshCloudLibrary = async () => {
    setCloudLoading(true); setCloudError('');
    try {
      const response = await fetch('/api/publisher', { credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Cloud library unavailable.');
      setCloudPublications(Array.isArray(data.publications) ? data.publications : []);
    } catch (error) {
      setCloudError(error instanceof Error ? error.message : 'Cloud library unavailable.');
    } finally { setCloudLoading(false); }
  };
  useEffect(() => { if (authenticated) void refreshCloudLibrary(); }, [authenticated]);
  const saveToCloud = async () => {
    setCloudSaving(true); setCloudError('');
    try {
      const payload = {
        id: activeCloudId,
        title: book.title, subtitle: book.subtitle, document_type: documentType,
        subject: book.subject, author_name: book.author, edition: book.edition,
        year: book.year, language: book.language, description: book.description,
        audience: book.audience, learning_outcomes: book.outcomes.split('\\n').filter(Boolean),
        biography: book.biography, manuscript: book.manuscript
      };
      const response = await fetch('/api/publisher', {
        method: activeCloudId ? 'PATCH' : 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save to cloud.');
      setActiveCloudId(data.publication.id);
      setNotice('Saved securely to the CRIMIVEX Publisher private cloud library.');
      await refreshCloudLibrary();
    } catch (error) {
      setCloudError(error instanceof Error ? error.message : 'Cloud save failed.');
    } finally { setCloudSaving(false); }
  };
  const openCloudPublication = async (id: string) => {
    setCloudError('');
    try {
      const response = await fetch('/api/publisher?id=' + encodeURIComponent(id), { credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok || !data.publication) throw new Error(data.error || 'Could not open publication.');
      const p = data.publication;
      setBook({
        title: p.title || '', subtitle: p.subtitle || '', subject: p.subject || '',
        author: p.author_name || '', edition: p.edition || '', year: p.publication_year ? String(p.publication_year) : '',
        description: p.description || '', audience: p.audience || '',
        outcomes: Array.isArray(p.learning_outcomes) ? p.learning_outcomes.join('\n') : '',
        biography: p.author_biography || '', language: p.language || 'English',
        manuscript: p.manuscript_markdown || ''
      });
      changeDocumentType(p.document_type || 'Textbook');
      setActiveCloudId(p.id);
      setChapterDrafts(Array.isArray(p.chapters) ? p.chapters.map((ch:any)=>({chapter_number:Number(ch.chapter_number),title:ch.title||'',content_markdown:ch.content_markdown||''})) : []);
      setReviewRecords(Array.isArray(p.reviews)?p.reviews:[]);
      const assetResponse = await fetch('/api/publisher-assets?publicationId=' + encodeURIComponent(p.id), {credentials:'same-origin'});
      const assetData = await assetResponse.json();
      if (assetResponse.ok && Array.isArray(assetData.assets)) {
        const mapped: Record<string,{url:string;name:string}> = {};
        for (const asset of assetData.assets) if (asset.downloadUrl && ['cover_front','cover_spine','cover_back'].includes(asset.asset_type)) mapped[asset.asset_type] = {url:asset.downloadUrl,name:asset.original_filename};
        setCoverAssets(mapped);
      }
      setNotice('Opened cloud publication. Continue editing and save changes to update this record.');
    } catch (error) { setCloudError(error instanceof Error ? error.message : 'Could not open publication.'); }
  };

  const passed = useMemo(() => approvedChecks.every(Boolean) && evidenceNotes.every(note => note.trim().length >= 12), [approvedChecks, evidenceNotes]);
  const update = (key: keyof BookDetails, value: string) => {
    const next = { ...book, [key]: value }; setBook(next);
    try { localStorage.setItem('crimivex-publisher-draft-v1', JSON.stringify(next)); } catch { /* local storage may be unavailable */ }
  };
  const mark = (index: number, value: boolean) => setApprovedChecks(prev => prev.map((item, i) => i === index ? value : item));
  const recordEvidence = (index: number, value: string) => {
    setEvidenceNotes(prev => { const next = prev.map((item, i) => i === index ? value : item);
      try { localStorage.setItem('crimivex-publisher-evidence-v1', JSON.stringify(next)); } catch { /* storage may be unavailable */ }
      return next;
    });
  };
  const field = (label: string, key: keyof BookDetails, multiline = false) => (
    <label className="block space-y-1.5">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
      {multiline ? <textarea value={book[key]} onChange={e => update(key, e.target.value)} rows={4} className="w-full border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-[#009EDB] focus:outline-none" /> :
      <input value={book[key]} onChange={e => update(key, e.target.value)} className="w-full border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-[#009EDB] focus:outline-none" />}
    </label>
  );
  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = filename; link.click();
    URL.revokeObjectURL(url);
  };
  const safeFilename = (value: string) => (value || 'crimivex-document').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'crimivex-document';
  const exportMarkdown = () => {
    const content = [
      '# ' + book.title, book.subtitle, '',
      '**Document type:** ' + documentType,
      '**Author(s):** ' + book.author,
      '**Edition:** ' + book.edition,
      '**Year:** ' + book.year,
      '**Language:** ' + book.language, '',
      '## About this document', book.description, '',
      '## Intended audience', book.audience, '',
      '## Learning outcomes', ...book.outcomes.split('\\n').map(x => '- ' + x), '',
      '## Author biography', book.biography, '',
      '## Manuscript', book.manuscript, '', ...chapterDrafts.flatMap(ch => ['## Chapter ' + ch.chapter_number + ': ' + ch.title, ch.content_markdown, '']),
      '---', 'CRIMIVEX Publisher · Unapproved working draft. Verify sources, rights and permissions before publication.'
    ].join('\n');
    downloadFile(safeFilename(book.title) + '.md', content, 'text/markdown;charset=utf-8');
    setNotice('Markdown manuscript exported. This file is a working draft, not a publication approval.');
  };

  const escapeXml = (value: string) => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  const exportDocx = async () => {
    try {
      const { Document, Packer, Paragraph, HeadingLevel } = await import('docx');
      const paragraphs = [
        new Paragraph({ text: book.title, heading: HeadingLevel.TITLE }),
        new Paragraph({ text: book.subtitle, heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Author: ' + book.author + ' · ' + book.edition + ' · ' + book.year }),
        new Paragraph({ text: 'DRAFT — NOT APPROVED FOR PUBLICATION', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'About this document', heading: HeadingLevel.HEADING_1 }),
        ...book.description.split(/\r?\n/).filter(Boolean).map(text => new Paragraph({ text })),
        new Paragraph({ text: 'Intended audience', heading: HeadingLevel.HEADING_1 }),
        ...book.audience.split(/\r?\n/).filter(Boolean).map(text => new Paragraph({ text })),
        new Paragraph({ text: 'Learning outcomes', heading: HeadingLevel.HEADING_1 }),
        ...book.outcomes.split(/\r?\n/).filter(Boolean).map(text => new Paragraph({ text, bullet: { level: 0 } })),
        new Paragraph({ text: 'About the author', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: book.biography }),
        new Paragraph({ text: 'Manuscript', heading: HeadingLevel.HEADING_1 }),
        ...book.manuscript.split(/\r?\n/).map(line => {
          const heading = line.match(/^(#{1,3})\s+(.+)$/);
          return heading ? new Paragraph({ text: heading[2], heading: heading[1].length === 1 ? HeadingLevel.HEADING_1 : heading[1].length === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3 }) : new Paragraph({ text: line });
        }),
        ...chapterDrafts.flatMap(ch => [new Paragraph({text:'Chapter ' + ch.chapter_number + ': ' + ch.title,heading:HeadingLevel.HEADING_1}), ...ch.content_markdown.split(/\r?\n/).map(line=>new Paragraph({text:line}))]),
        new Paragraph({ text: 'CRIMIVEX Publisher · Educational working draft. Verify facts, sources, licences and permissions before release.' })
      ];
      const doc = new Document({ sections: [{ children: paragraphs }] });
      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = safeFilename(book.title) + '.docx'; link.click(); URL.revokeObjectURL(url);
      setNotice('DOCX working manuscript exported.');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'DOCX export failed.'); }
  };
  const exportEpub = async () => {
    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      const identifier = 'urn:uuid:' + (globalThis.crypto?.randomUUID?.() || String(Date.now()));
      const title = escapeXml(book.title || 'Untitled document');
      const subtitle = escapeXml(book.subtitle || '');
      const author = escapeXml(book.author || 'Author not supplied');
      const content = book.manuscript.split(/\r?\n/).map(line => {
        const heading = line.match(/^(#{1,3})\s+(.+)$/);
        if (heading) return '<h' + heading[1].length + '>' + escapeXml(heading[2]) + '</h' + heading[1].length + '>';
        if (/^[-*]\s+/.test(line)) return '<p class="bullet">• ' + escapeXml(line.replace(/^[-*]\s+/,'')) + '</p>';
        return line.trim() ? '<p>' + escapeXml(line) + '</p>' : '';
      }).join('\n') + chapterDrafts.map(ch => '<h1>Chapter ' + ch.chapter_number + ': ' + escapeXml(ch.title) + '</h1>' + ch.content_markdown.split(/\r?\n/).map(line=>line.trim()?'<p>'+escapeXml(line)+'</p>':'').join('')).join('');
      zip.file('mimetype','application/epub+zip',{compression:'STORE'});
      zip.file('META-INF/container.xml','<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
      zip.file('OEBPS/content.opf','<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="en"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bookid">' + identifier + '</dc:identifier><dc:title>' + title + '</dc:title><dc:creator>' + author + '</dc:creator><dc:language>' + escapeXml(book.language || 'en') + '</dc:language><meta property="dcterms:modified">' + new Date().toISOString().replace(/\.\d{3}Z$/,'Z') + '</meta><meta property="title-type">main</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="chapter" href="chapter.xhtml" media-type="application/xhtml+xml"/><item id="style" href="styles.css" media-type="text/css"/></manifest><spine><itemref idref="chapter"/></spine></package>');
      zip.file('OEBPS/nav.xhtml','<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head><body><nav epub:type="toc" id="toc"><h1>Contents</h1><ol><li><a href="chapter.xhtml">' + title + '</a></li></ol></nav></body></html>');
      zip.file('OEBPS/chapter.xhtml','<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en"><head><title>' + title + '</title><link rel="stylesheet" type="text/css" href="styles.css"/></head><body><h1>' + title + '</h1><p class="subtitle">' + subtitle + '</p><p class="author">' + author + '</p><p class="draft">DRAFT — NOT APPROVED FOR PUBLICATION</p><h2>About this document</h2><p>' + escapeXml(book.description) + '</p><h2>Intended audience</h2><p>' + escapeXml(book.audience) + '</p><h2>Learning outcomes</h2>' + book.outcomes.split(/\r?\n/).filter(Boolean).map(x=>'<p>• '+escapeXml(x)+'</p>').join('') + '<h2>About the author</h2><p>' + escapeXml(book.biography) + '</p><h2>Manuscript</h2>' + content + '<hr/><p>CRIMIVEX Publisher · Educational working draft. Verify all sources, licences and permissions before release.</p></body></html>');
      zip.file('OEBPS/styles.css','body{font-family:serif;line-height:1.5;margin:5%;}h1,h2,h3{font-family:sans-serif;} .subtitle,.author{text-align:center;} .draft{font-weight:bold;color:#8a4b08;}');
      const blob = await zip.generateAsync({type:'blob',mimeType:'application/epub+zip'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = safeFilename(book.title) + '.epub'; link.click(); URL.revokeObjectURL(url);
      setNotice('EPUB draft exported. Review the file in an EPUB reader before distribution.');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'EPUB export failed.'); }
  };
  const exportBackup = () => {
    const backup = { schema: 'crimivex-publisher-backup-v1', exportedAt: new Date().toISOString(), documentType, book, library, approvedChecks, evidenceNotes };
    downloadFile('crimivex-publisher-backup-' + new Date().toISOString().slice(0,10) + '.json', JSON.stringify(backup, null, 2), 'application/json;charset=utf-8');
    setNotice('Publisher backup exported to this device. Keep it in a secure location; it may contain unpublished manuscripts.');
  };
  const printProof = () => {
    setNotice(passed
      ? 'Print dialog opened. Save as PDF to create a review proof. Checklist notes are self-reported and do not constitute publication approval.'
      : 'Print dialog opened for a clearly marked DRAFT proof. Publication remains blocked until all gates are evidenced and independently reviewed.');
    window.print();
  };

  if (checkingSession) return <div className="mx-auto max-w-lg rounded border border-slate-200 bg-white p-6 text-sm text-slate-700">Checking secure Publisher access…</div>;
  if (!authenticated) return <div className="mx-auto max-w-lg space-y-4 rounded border border-slate-200 bg-white p-6 text-slate-900">
    <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center border border-[#D4AF37] bg-[#172B3D] text-[#D4AF37]"><ShieldCheck /></div><div><p className="text-[10px] font-black tracking-widest text-[#009EDB]">CRIMIVEX TECHNOLOGY</p><h2 className="text-xl font-black">Publisher administrator sign-in</h2></div></div>
    <p className="text-sm leading-6 text-slate-600">The Publisher editor is restricted to the configured CRIMIVEX administrator account. The public role selector does not grant access.</p>
    <form onSubmit={signIn} className="space-y-3">
      <label className="block text-xs font-bold text-slate-600">Administrator email<input type="email" required autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-sm" /></label>
      <label className="block text-xs font-bold text-slate-600">Password<input type="password" required autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-sm" /></label>
      {authError && <p role="alert" className="text-xs text-red-700">{authError}</p>}
      <button disabled={signingIn} className="w-full bg-[#009EDB] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{signingIn ? 'Signing in…' : 'Sign in to Publisher'}</button>
    </form>
    <p className="text-xs leading-5 text-amber-800">If administrator credentials and CRIMIVEX_SESSION_SECRET are not configured on the server, access remains unavailable. Do not place passwords or secrets in frontend code.</p>
  </div>;

  return <div className="space-y-7">
    <header className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#10283B] p-5 text-white shadow-xl sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#D4AF37]/20" />
      <div className="pointer-events-none absolute -right-2 -top-7 h-44 w-44 rounded-full border border-[#009EDB]/30" />
      <div className="relative flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-[#D4AF37] bg-white/5 text-[#D4AF37] shadow-inner"><BookOpen size={27} /></div>
          <div><p className="text-[10px] font-black tracking-[.22em] text-[#D4AF37]">CRIMIVEX TECHNOLOGY · ACADEMIC PUBLISHING</p><h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">CRIMIVEX Publisher</h1><p className="mt-1 text-xs text-slate-300">Premium publishing experience · Free access</p></div>
        </div>
        <span className="rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#F5D978]">EDITORIAL WORKSPACE</span>
      </div>
      <div className="relative mt-6 grid gap-3 border-t border-white/15 pt-4 sm:grid-cols-3">
        <div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-slate-400">Current document</p><p className="mt-1 text-sm font-semibold">{documentType}</p></div>
        <div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-slate-400">Working status</p><p className="mt-1 text-sm font-semibold text-[#F5D978]">Draft · Not approved</p></div>
        <div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-slate-400">Draft storage</p><p className="mt-1 text-sm font-semibold">Private cloud preview + browser recovery</p></div>
      </div>
      <div className="relative mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs text-slate-200"><span className="font-bold text-[#F5D978]">FREE PUBLIC ACCESS</span><a className="underline decoration-[#D4AF37] underline-offset-4" href="https://crimivex-academy-app-hsdq.vercel.app" target="_blank" rel="noreferrer">CRIMIVEX Academy website</a><a className="underline underline-offset-4" href="mailto:crimivextech116@gmail.com">crimivextech116@gmail.com</a><a className="underline underline-offset-4" href="tel:0724252422">0724252422</a><a className="underline underline-offset-4" href="tel:0141885747">0141885747</a></div>
    </header>

      <section className="rounded-2xl border border-[#D4AF37]/60 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4"><p className="text-[10px] font-black tracking-[.18em] text-[#009EDB]">AUTHOR PROJECT REGISTER</p><h2 className="text-lg font-black text-slate-900">My Books &amp; Publications</h2><p className="mt-1 text-xs leading-5 text-slate-600">A central register for Book One and your other identified book projects. Statuses describe the files found so far; no project is marked published or approved.</p></div>
        <div className="grid gap-3">
          {knownBookProjects.map(project=><article key={project.id} className="rounded-lg border border-slate-200 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2"><div className="min-w-0"><p className="text-sm font-bold text-slate-900">{project.title}</p><p className="mt-1 text-xs text-slate-600">{project.subtitle}</p><p className="mt-1 text-[10px] font-bold text-[#007EAF]">{project.type}</p></div><button type="button" onClick={()=>openBookProject(project)} className="shrink-0 rounded border border-[#009EDB] px-3 py-2 text-xs font-bold text-[#007EAF]">Open workspace</button></div>
            <p className="mt-2 text-[11px] font-semibold text-amber-800">{project.status}</p><p className="mt-1 text-[11px] leading-5 text-slate-500">{project.evidence}</p>
          </article>)}
        </div>
      </section>
      <section className="rounded-2xl border border-[#009EDB]/40 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-[10px] font-black tracking-[.18em] text-[#009EDB]">PRIVATE CLOUD LIBRARY</p><h2 className="text-lg font-black text-slate-900">CRIMIVEX Publications Workspace</h2><p className="mt-1 text-xs text-slate-500">Private preview database · administrator-only access · audit trail.</p></div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={saveToCloud} disabled={cloudSaving} className="rounded-lg bg-[#009EDB] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60">{cloudSaving ? 'Saving…' : activeCloudId ? 'Update cloud publication' : 'Save to private cloud'}</button>
            <button type="button" onClick={refreshCloudLibrary} disabled={cloudLoading} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">{cloudLoading ? 'Refreshing…' : 'Refresh cloud library'}</button>
          </div>
        </div>
        {activeCloudId && <p className="mt-2 text-[11px] text-slate-600">Editing cloud record: {activeCloudId}</p>}
        {cloudError && <p role="alert" className="mt-2 rounded border border-red-200 bg-red-50 p-2 text-xs text-red-800">{cloudError}</p>}
        <div className="mt-4 space-y-2">
          {cloudPublications.length === 0 ? <p className="rounded border border-dashed border-slate-300 p-5 text-center text-xs text-slate-500">{cloudLoading ? 'Loading private cloud library…' : 'No cloud publications saved yet. Create a document and use Save to private cloud.'}</p> : cloudPublications.map(item=><article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
            <div className="min-w-0"><p className="break-words text-sm font-bold text-slate-900">{item.title}</p><p className="mt-1 text-[11px] text-slate-500">{item.document_type} · {item.author_name} · Updated {new Date(item.updated_at).toLocaleString()}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-[#007EAF]">{item.status.replace('_',' ')}</p></div>
            <button type="button" onClick={()=>openCloudPublication(item.id)} className="rounded border border-[#009EDB] px-3 py-2 text-xs font-bold text-[#007EAF]">Open cloud record</button>
          </article>)}
        </div>
      </section>
      <section className="rounded-2xl border border-[#D4AF37]/60 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-[10px] font-black tracking-[.18em] text-[#009EDB]">CRIMIVEX PUBLISHER</p><h2 className="text-lg font-black text-slate-900">Document Library</h2><p className="mt-1 text-xs text-slate-500">Organise and retrieve saved manuscripts and working documents.</p></div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={saveToLibrary} className="rounded-lg bg-[#009EDB] px-4 py-2.5 text-xs font-bold text-white">Save current document to Library</button>
            <button type="button" onClick={exportMarkdown} className="rounded-lg border border-[#009EDB] px-4 py-2.5 text-xs font-bold text-[#007EAF]">Export Markdown</button>
            <button type="button" onClick={exportDocx} className="rounded-lg border border-[#009EDB] px-3 py-2.5 text-xs font-bold text-[#007EAF]">Export DOCX</button>
            <button type="button" onClick={exportEpub} className="rounded-lg border border-[#009EDB] px-3 py-2.5 text-xs font-bold text-[#007EAF]">Export EPUB</button>

            <button type="button" onClick={exportBackup} className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700">Export full backup</button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <input aria-label="Search library" value={librarySearch} onChange={e=>setLibrarySearch(e.target.value)} placeholder="Search by title, type or author…" className="w-full border border-slate-300 p-3 text-sm text-slate-900 focus:border-[#009EDB] focus:outline-none"/>
          <span className="self-center text-xs font-semibold text-slate-600">{library.length} saved item(s)</span>
        </div>
        {libraryNotice && <p role="status" className="mt-2 text-xs text-slate-600">{libraryNotice}</p>}
        <div className="mt-4 space-y-2">
          {visibleLibrary.length === 0 ? <p className="rounded border border-dashed border-slate-300 p-5 text-center text-xs text-slate-500">{library.length ? 'No library items match your search.' : 'Your library is empty. Save a memo, letter, book or other document to begin.'}</p> : visibleLibrary.map(item=><article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
            <div className="min-w-0"><p className="break-words text-sm font-bold text-slate-900">{item.title}</p><p className="mt-1 text-[11px] text-slate-500">{item.type} · {item.author || 'Author not specified'} · {new Date(item.savedAt).toLocaleDateString()}</p></div>
            <div className="flex shrink-0 gap-2"><button type="button" onClick={()=>openLibraryRecord(item)} className="rounded border border-[#009EDB] px-3 py-2 text-xs font-bold text-[#007EAF]">Open</button><button type="button" onClick={()=>deleteLibraryRecord(item.id)} className="rounded border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Delete</button></div>
          </article>)}
        </div>
        <p className="mt-3 text-[10px] leading-4 text-amber-800">Browser Library is local recovery only. Use the private cloud library above for authenticated preview records. Do not store confidential case details or sensitive personal data.</p>
        <p className="mt-2 text-[10px] leading-4 text-slate-500">Export Markdown for editing in other writing tools, or export a JSON backup containing your current manuscript, saved browser-library items and review notes. Exported backups are not encrypted.</p>
      </section>
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(360px,.92fr)]">
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex items-center gap-2"><FileText className="text-[#009EDB]"/><div><h2 className="text-lg font-bold text-slate-900">Document workspace</h2><p className="mt-1 text-xs text-slate-500">Create CRIMIVEX-branded professional documents, publications and manuscripts.</p></div></div>
        <label className="block space-y-1.5"><span className="text-xs font-bold uppercase tracking-wider text-slate-600">Document type</span><select value={documentType} onChange={e=>changeDocumentType(e.target.value)} className="w-full border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-[#009EDB] focus:outline-none">{documentTypes.map(type=><option key={type} value={type}>{type}</option>)}</select></label>
        <div className="grid gap-4 sm:grid-cols-2">
          {field('Main title','title')}{field('Subtitle','subtitle')}{field('Subject / series','subject')}{field('Author(s)','author')}{field('Edition','edition')}{field('Publication year','year')}{field('Language','language')}
        </div>
        {field('About this document','description',true)}
        {field('Intended audience','audience',true)}
        {field('Learning outcomes (one per line)','outcomes',true)}
        {field('Author biography (verified only)','biography',true)}
        <section className="rounded-lg border border-[#D4AF37]/60 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold text-slate-900">Book and chapter structure</h3><p className="mt-1 text-[11px] text-slate-500">Create and save numbered chapters to the private cloud publication record.</p></div><button type="button" onClick={addChapterDraft} className="rounded border border-[#009EDB] px-3 py-2 text-xs font-bold text-[#007EAF]">Add chapter</button></div>
          {chapterDrafts.length===0 ? <p className="mt-3 text-xs text-slate-500">No separate chapters yet. You can continue using the manuscript editor or add structured chapters.</p> : <div className="mt-3 space-y-3">{chapterDrafts.map(ch=><article key={ch.chapter_number} className="rounded border border-slate-200 bg-white p-3"><p className="mb-2 text-[10px] font-black uppercase tracking-wider text-[#007EAF]">Chapter {ch.chapter_number}</p><input value={ch.title} onChange={e=>updateChapterDraft(ch.chapter_number,'title',e.target.value)} aria-label={'Chapter '+ch.chapter_number+' title'} className="w-full border border-slate-300 p-2 text-sm text-slate-900"/><textarea value={ch.content_markdown} onChange={e=>updateChapterDraft(ch.chapter_number,'content_markdown',e.target.value)} rows={6} aria-label={'Chapter '+ch.chapter_number+' content'} placeholder="Write the chapter content in Markdown…" className="mt-2 w-full border border-slate-300 p-2 text-sm text-slate-900"/><button type="button" disabled={savingChapter===ch.chapter_number} onClick={()=>void saveChapterDraft(ch)} className="mt-2 rounded bg-[#009EDB] px-3 py-2 text-xs font-bold text-white disabled:opacity-60">{savingChapter===ch.chapter_number?'Saving…':'Save chapter to cloud'}</button></article>)}</div>}
        </section>
        {field('Document content / manuscript (structured draft)','manuscript',true)}
        <p className="text-xs leading-5 text-slate-500">Use the manuscript editor and print a review draft to PDF through your browser. This is a text-based proof, not a fully typeset or illustrated final publication. Add citations as you write and maintain a permissions record for every third-party asset.</p>
        <p className="text-xs text-slate-500">Do not enter confidential case details or sensitive personal information.</p>
      </section>
      <section className="space-y-5 xl:sticky xl:top-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex items-center gap-2"><ImageIcon className="text-[#009EDB]"/><div><h2 className="font-bold text-slate-900">Cover and back-page preview</h2><p className="mt-1 text-xs text-slate-500">Live layout preview · front and back covers</p></div></div>
          <div className="mb-4 grid gap-3 sm:grid-cols-3">
            {([{key:'cover_front',label:'Front cover'},{key:'cover_spine',label:'Spine artwork'},{key:'cover_back',label:'Back cover'}] as const).map(item=><label key={item.key} className="block rounded border border-slate-200 p-3 text-xs font-bold text-slate-700">{item.label}<input type="file" accept="image/png,image/jpeg,image/webp" disabled={!activeCloudId || !!assetUploading} onChange={e=>void uploadPublisherAsset(e.currentTarget.files?.[0],item.key)} className="mt-2 block w-full text-[10px] font-normal"/>{assetUploading===item.key && <span className="mt-1 block text-[#007EAF]">Uploading…</span>}{coverAssets[item.key] && <span className="mt-1 block truncate text-[10px] text-green-700">Saved: {coverAssets[item.key].name}</span>}</label>)}
          </div>
          <div id="publisher-print-document" className="space-y-5">
          <div id="publisher-print-proof" className="grid grid-cols-2 gap-3">
            <article className="publisher-cover-front flex min-h-[340px] flex-col bg-[#142D43] p-4 text-white shadow-sm">
              <div className="border-b border-[#D4AF37] pb-2 text-[10px] font-black tracking-widest">CRIMIVEX <span className="text-[#D4AF37]">PUBLISHER</span></div>
              <p className="mt-5 text-[9px] font-bold tracking-widest text-[#D4AF37]">{book.subject || 'ACADEMIC TEXTBOOK'}</p>
              <h3 className="mt-2 break-words text-xl font-black leading-tight">{book.title}</h3>
              <p className="mt-2 text-xs text-slate-200">{book.subtitle}</p>
              <div className="my-5 grid flex-1 place-items-center overflow-hidden border border-dashed border-slate-500 bg-slate-800/50 p-2 text-center text-[10px] text-slate-300">{coverAssets.cover_front ? <img src={coverAssets.cover_front.url} alt="Uploaded front cover" className="max-h-48 w-full object-contain"/> : 'Upload rights-cleared front cover artwork above'}</div>
              <p className="text-xs font-bold">{book.author || 'Author name'}</p>
              <p className="mt-1 text-[9px] text-[#D4AF37]">{book.edition} • {book.year}</p>
            </article>
            <article className="publisher-cover-back flex min-h-[340px] flex-col border border-slate-200 bg-[#F3F4F6] p-4 text-slate-800">
              {coverAssets.cover_back && <img src={coverAssets.cover_back.url} alt="Uploaded back cover artwork" className="mb-3 max-h-36 w-full object-contain"/>}<h3 className="text-sm font-black text-[#142D43]">ABOUT THIS DOCUMENT</h3>
              <p className="mt-2 text-[10px] leading-4">{book.description}</p>
              <h4 className="mt-4 text-[10px] font-black text-[#142D43]">WHAT YOU WILL LEARN</h4>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[9px] leading-4">{book.outcomes.split('\n').filter(Boolean).slice(0,5).map((x,i)=><li key={i}>{x}</li>)}</ul>
              <h4 className="mt-4 text-[10px] font-black text-[#142D43]">WHO THIS BOOK IS FOR</h4><p className="mt-1 text-[9px] leading-4">{book.audience}</p>
              <h4 className="mt-4 text-[10px] font-black text-[#142D43]">ABOUT THE AUTHOR</h4><p className="mt-1 text-[9px] leading-4">{book.biography}</p>
              <div className="mt-auto border-t border-[#D4AF37] pt-2 text-[9px] font-black text-[#142D43]">CRIMIVEX PUBLISHER</div><div className="mt-2 text-[9px] leading-4 text-slate-700">Website: https://crimivex-academy-app-hsdq.vercel.app\nEmail: crimivextech116@gmail.com\nTel: 0724252422 · 0141885747</div>
            </article>
          </div>
          <section className="publisher-print-manuscript hidden border border-slate-300 bg-white p-6 text-slate-900">
            <div className="mb-5 border-b-2 border-[#009EDB] pb-3">
              <p className="text-xs font-black tracking-widest text-[#009EDB]">CRIMIVEX PUBLISHER • REVIEW DRAFT</p>
              <h1 className="mt-2 text-2xl font-black">{book.title || 'Untitled document'}</h1>
              <p className="mt-1 text-sm">{book.subtitle}</p>
              <p className="mt-2 text-xs">Author: {book.author || 'Not supplied'} • {book.edition} • {book.year} • {book.language}</p>
            </div>
            <p className="mb-4 text-sm font-bold text-amber-800">DRAFT — NOT APPROVED FOR PUBLICATION OR DISTRIBUTION</p>
            <h2 className="mb-2 text-lg font-bold">About this textbook</h2>
            <p className="mb-4 whitespace-pre-wrap text-sm leading-6">{book.description}</p>
            <h2 className="mb-2 text-lg font-bold">Learning outcomes</h2>
            <ul className="mb-5 list-disc space-y-1 pl-5 text-sm">{book.outcomes.split('\n').filter(Boolean).map((x,i)=><li key={i}>{x}</li>)}</ul>
            <h2 className="mb-2 text-lg font-bold">Manuscript</h2>
            <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6">{book.manuscript}</pre>
            <div className="mt-8 border-t border-slate-300 pt-3 text-xs text-slate-600">CRIMIVEX Publisher • https://crimivex-academy-app-hsdq.vercel.app • crimivextech116@gmail.com • 0724252422 / 0141885747 • Educational draft. Verify facts, references, permissions and legal matters before release.</div>
          </section>
          </div>
          <p className="mt-3 text-[10px] text-slate-500">Draft proof only. No image, ISBN, barcode, endorsement or publication approval is fabricated.</p>
        </div>
        <div className="rounded border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2"><ClipboardCheck className="text-[#009EDB]"/><div><h2 className="font-bold text-slate-900">Publication quality gates</h2><p className="mt-1 text-xs text-slate-500">Ten required checks before a work can be considered for release.</p></div></div>
          <p className="my-2 text-xs leading-5 text-slate-600">Each gate requires a tick and a written evidence note. This is still a self-reported record, not independent verification or legal clearance.</p>
          <div className="space-y-3">{checks.map((item,i)=><div key={item} className="rounded border border-slate-200 p-3">
            <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-slate-700"><input type="checkbox" checked={approvedChecks[i]} onChange={e=>mark(i,e.target.checked)} className="mt-1 accent-[#009EDB]"/><span className="font-semibold">{item}</span></label>
            <label className="mt-2 block text-[10px] font-bold uppercase tracking-wide text-slate-500">Evidence / reviewer note (minimum 12 characters)
              <textarea value={evidenceNotes[i]} onChange={e=>recordEvidence(i,e.target.value)} rows={2} placeholder="Record what was checked, the source or licence, reviewer and date where relevant." className="mt-1 w-full border border-slate-300 bg-white p-2 text-xs text-slate-900 focus:border-[#009EDB] focus:outline-none"/>
            </label>
          </div>)}</div>
          <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3 text-xs font-bold">
            {passed ? <><CheckCircle2 className="text-green-700"/> All gates have notes; independent human approval and source verification are still required.</> : <><ShieldCheck className="text-amber-600"/> Publication blocked: {approvedChecks.filter((v,i)=>v && evidenceNotes[i].trim().length>=12).length}/{checks.length} gates evidenced.</>}
          </div>
          <div className="mt-5 border-t border-slate-200 pt-4">
            <h3 className="text-sm font-bold text-slate-900">Editorial review record</h3>
            <p className="mt-1 text-[11px] leading-5 text-slate-500">Review decisions are saved to the cloud audit trail. Approval is rejected unless all ten quality gates contain evidence notes.</p>
            <select value={reviewDecision} onChange={e=>setReviewDecision(e.target.value as any)} className="mt-3 w-full border border-slate-300 bg-white p-2 text-xs text-slate-900"><option value="comment">Reviewer comment</option><option value="revision_requested">Request revisions</option><option value="approved">Approve after evidence review</option><option value="rejected">Reject / do not publish</option></select>
            <textarea value={reviewComments} onChange={e=>setReviewComments(e.target.value)} rows={3} placeholder="Record the editorial findings, corrections and supporting rationale…" className="mt-2 w-full border border-slate-300 p-2 text-xs text-slate-900"/>
            <button type="button" disabled={reviewSubmitting || !activeCloudId || reviewComments.trim().length<3} onClick={()=>void submitEditorialReview()} className="mt-2 w-full rounded border border-[#009EDB] px-3 py-2.5 text-xs font-bold text-[#007EAF] disabled:opacity-50">{reviewSubmitting?'Recording review…':'Save editorial decision'}</button>
            {reviewRecords.length>0 && <div className="mt-3 space-y-2">{reviewRecords.map((review:any)=><article key={review.id} className="rounded border border-slate-200 p-2"><p className="text-[10px] font-bold uppercase text-[#007EAF]">{review.decision} · {review.reviewer_name}</p><p className="mt-1 whitespace-pre-wrap text-xs text-slate-700">{review.comments}</p><p className="mt-1 text-[10px] text-slate-400">{new Date(review.created_at).toLocaleString()}</p></article>)}</div>}
          </div>
          <button onClick={printProof} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#009EDB] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-[#009EDB] focus:ring-offset-2"><Printer size={16}/> Print draft / Save as PDF</button>
          {notice && <p role="status" className="mt-3 text-xs text-slate-600">{notice}</p>}
        </div>
      </section>
    </div>
    <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-5 text-amber-950"><strong>Publication controls:</strong> Private cloud manuscript records, audit events and reviewer decision records are enabled in the isolated preview environment. Cover uploads, production-ready typesetting, reviewer identity verification, ISBN assignment and public distribution still require separate implementation and verification.</div>
  </div>;
};
