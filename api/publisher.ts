import { neon } from '@neondatabase/serverless';
import { session } from '../lib/crimivex-admin.js';

const allowedTypes = new Set(['Memo / Internal Memorandum','Official Letter / Correspondence','Policy / Standard Operating Procedure','Report / Research Report','Textbook','Handbook / Field Guide','Literature Book / Creative Writing','Academic Essay / Literature Review','Research Proposal','Project Proposal / Business Plan','Training Manual / Course Module','Workbook / Student Study Guide','Case Study / Case File (fictional or anonymised)','Newsletter / Magazine','Speech / Presentation Script','Public Notice / Announcement','Certificate / Award Text','Other Document']);
const clean = (value: unknown, max = 200000) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const sendError = (res: any, status: number, error: string) => res.status(status).json({ error });

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control','no-store, private');
  const actor = session(req.headers.cookie || '');
  if (!actor) return sendError(res,401,'Publisher administrator sign-in required.');
  const connection = process.env.CRIMIVEX_PUBLISHER_DATABASE_URL || process.env.DATABASE_URL;
  if (!connection) return sendError(res,503,'Publisher database is not configured for this deployment.');
  try {
    const sql = neon(connection);
    if (req.method === 'GET') {
      const id = clean(req.query?.id,80);
      if (id) {
        const rows = await sql`SELECT p.*, COALESCE((SELECT json_agg(c ORDER BY c.sort_order, c.chapter_number) FROM public.publisher_chapters c WHERE c.publication_id=p.id),'[]'::json) AS chapters, COALESCE((SELECT json_agg(r ORDER BY r.created_at DESC) FROM public.publisher_reviews r WHERE r.publication_id=p.id),'[]'::json) AS reviews FROM public.publisher_publications p WHERE p.id::text=\${id} LIMIT 1`;
        if (!rows.length) return sendError(res,404,'Publication not found.');
        return res.status(200).json({ publication: rows[0] });
      }
      const rows = await sql`SELECT id,title,subtitle,document_type,author_name,status,publication_year,updated_at,created_at FROM public.publisher_publications WHERE status <> 'archived' ORDER BY updated_at DESC LIMIT 200`;
      return res.status(200).json({ publications: rows });
    }
    if (req.method === 'POST') {
      const body = req.body || {};
      const action = clean(body.action,40);
      if (action === 'chapter-save') {
        const publicationId = clean(body.id,80);
        const chapterNumber = Number(body.chapter_number);
        const chapterTitle = clean(body.chapter_title,300);
        const chapterContent = clean(body.chapter_content,500000);
        if (!publicationId || !Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 500 || !chapterTitle) return sendError(res,400,'A valid publication, chapter number and chapter title are required.');
        const saved = await sql`INSERT INTO public.publisher_chapters(publication_id,chapter_number,title,content_markdown,sort_order)
          SELECT id,${chapterNumber},${chapterTitle},${chapterContent},${chapterNumber} FROM public.publisher_publications WHERE id::text=${publicationId}
          ON CONFLICT(publication_id,chapter_number) DO UPDATE SET title=EXCLUDED.title,content_markdown=EXCLUDED.content_markdown,sort_order=EXCLUDED.sort_order,updated_at=now()
          RETURNING id,publication_id,chapter_number,title,content_markdown,sort_order,updated_at`;
        if (!saved.length) return sendError(res,404,'Publication not found.');
        await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) VALUES (${publicationId}::uuid,${actor.email},'chapter_saved',jsonb_build_object('chapter_number',${chapterNumber},'chapter_title',${chapterTitle}))`;
        return res.status(200).json({chapter:saved[0]});
      }
      if (action === 'review') {
        const id = clean(body.id,80), decision = clean(body.decision,40), comments = clean(body.comments,8000);
        if (!id || !['comment','revision_requested','approved','rejected'].includes(decision) || comments.length < 3) return sendError(res,400,'A publication, valid review decision and reviewer comments are required.');
        if (decision === 'approved') {
          const gates = Array.isArray(body.qualityGates) ? body.qualityGates : [];
          if (gates.length !== 10 || !gates.every((gate: any) => gate && gate.checked === true && typeof gate.note === 'string' && gate.note.trim().length >= 12)) return sendError(res,400,'Approval requires all ten quality gates and evidence notes of at least 12 characters.');
        }
        if (decision === 'approved' || decision === 'rejected') {
          const status = decision === 'approved' ? 'approved' : 'revision_requested';
          const updated = await sql`UPDATE public.publisher_publications SET status=\${status}, updated_at=now() WHERE id::text=\${id} RETURNING id`;
          if (!updated.length) return sendError(res,404,'Publication not found.');
        }
        const review = await sql`INSERT INTO public.publisher_reviews(publication_id,reviewer_name,decision,comments) SELECT id,\${actor.email},\${decision},\${comments} FROM public.publisher_publications WHERE id::text=\${id} RETURNING id,created_at`;
        if (!review.length) return sendError(res,404,'Publication not found.');
        await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) SELECT id,\${actor.email},'editorial_review',jsonb_build_object('decision',\${decision},'review_id',\${review[0].id}) FROM public.publisher_publications WHERE id::text=\${id}`;
        return res.status(201).json({ review: review[0] });
      }
      const title = clean(body.title,300), author = clean(body.author_name,200);
      if (!title || !author) return sendError(res,400,'Title and author are required.');
      const type = allowedTypes.has(clean(body.document_type,120)) ? clean(body.document_type,120) : 'Other Document';
      const year = /^\d{4}$/.test(clean(body.year,4)) ? clean(body.year,4) : '';
      const outcomes = Array.isArray(body.learning_outcomes) ? body.learning_outcomes.slice(0,100).map((v: unknown)=>clean(v,1000)).filter(Boolean) : [];
      const rows = await sql`INSERT INTO public.publisher_publications(owner_user_id,title,subtitle,document_type,subject,author_name,edition,publication_year,language,description,audience,learning_outcomes,author_biography,manuscript_markdown,status,metadata)
      VALUES (NULL,\${title},\${clean(body.subtitle,500)},\${type},\${clean(body.subject,200)},\${author},\${clean(body.edition,100)},NULLIF(\${year},'')::integer,\${clean(body.language,80)||'English'},\${clean(body.description,12000)},\${clean(body.audience,8000)},\${JSON.stringify(outcomes)}::jsonb,\${clean(body.biography,12000)},\${clean(body.manuscript,2000000)},'draft',jsonb_build_object('saved_by',\${actor.email}))
      RETURNING id,title,subtitle,document_type,author_name,status,updated_at`;
      await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) VALUES (\${rows[0].id},\${actor.email},'created',jsonb_build_object('source','publisher_workspace'))`;
      return res.status(201).json({ publication: rows[0] });
    }
    if (req.method === 'PATCH') {
      const body = req.body || {}, id = clean(body.id,80);
      if (!id) return sendError(res,400,'Publication ID is required.');
      const title = clean(body.title,300), author = clean(body.author_name,200);
      if (!title || !author) return sendError(res,400,'Title and author are required.');
      const type = allowedTypes.has(clean(body.document_type,120)) ? clean(body.document_type,120) : 'Other Document';
      const year = /^\d{4}$/.test(clean(body.year,4)) ? clean(body.year,4) : '';
      const outcomes = Array.isArray(body.learning_outcomes) ? body.learning_outcomes.slice(0,100).map((v: unknown)=>clean(v,1000)).filter(Boolean) : [];
      const rows = await sql`UPDATE public.publisher_publications SET title=\${title},subtitle=\${clean(body.subtitle,500)},document_type=\${type},subject=\${clean(body.subject,200)},author_name=\${author},edition=\${clean(body.edition,100)},publication_year=NULLIF(\${year},'')::integer,language=\${clean(body.language,80)||'English'},description=\${clean(body.description,12000)},audience=\${clean(body.audience,8000)},learning_outcomes=\${JSON.stringify(outcomes)}::jsonb,author_biography=\${clean(body.biography,12000)},manuscript_markdown=\${clean(body.manuscript,2000000)},updated_at=now() WHERE id::text=\${id} RETURNING id,title,status,updated_at`;
      if (!rows.length) return sendError(res,404,'Publication not found.');
      await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) VALUES (\${rows[0].id},\${actor.email},'updated',jsonb_build_object('source','publisher_workspace'))`;
      return res.status(200).json({ publication: rows[0] });
    }
    if (req.method === 'DELETE') {
      const id = clean(req.body?.id || req.query?.id,80);
      if (!id) return sendError(res,400,'Publication ID is required.');
      const rows = await sql`UPDATE public.publisher_publications SET status='archived',updated_at=now() WHERE id::text=\${id} RETURNING id,status`;
      if (!rows.length) return sendError(res,404,'Publication not found.');
      await sql`INSERT INTO public.publisher_audit_events(publication_id,actor_label,action,details) VALUES (\${rows[0].id},\${actor.email},'archived','{}'::jsonb)`;
      return res.status(200).json({ publication: rows[0] });
    }
    res.setHeader('Allow','GET, POST, PATCH, DELETE');
    return sendError(res,405,'Method not allowed.');
  } catch (error) {
    console.error('[CRIMIVEX Publisher API]',error);
    return sendError(res,500,'Publisher request could not be completed.');
  }
}
