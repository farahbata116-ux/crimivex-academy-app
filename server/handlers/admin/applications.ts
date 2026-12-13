import { neon } from '@neondatabase/serverless';
import { session } from '../../../api/_lib/admin.js';
import { setPrivateJsonHeaders } from '../../../lib/gemini';

type AdminSession = { email: string };

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  const admin = session(req.headers.cookie || '') as AdminSession | null;
  if (!admin) return res.status(401).json({ error: 'Administrator sign-in required' });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: 'Database unavailable' });

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const applications = await sql.query(
        `SELECT id, submission_reference, full_name, email, phone, financial_status,
                promo_code, supporting_document_type, supporting_document_name,
                eligibility_notes, status, created_at
         FROM public.sponsorship_applications
         ORDER BY created_at DESC
         LIMIT 500`
      );
      const awards = await sql.query(
        `SELECT slot_number, application_id, awarded_at, awarded_by
         FROM public.sponsorship_awards
         ORDER BY slot_number`
      );
      return res.status(200).json({ applications, awards });
    }

    if (req.method !== 'PATCH') return res.status(405).json({ error: 'Method not allowed' });

    const { id, status, note = '', awardSponsorship = false } = req.body || {};
    const allowed = ['pending_review', 'under_review', 'approved', 'rejected', 'waitlisted'];
    if (
      typeof id !== 'string' ||
      !allowed.includes(status) ||
      typeof note !== 'string' ||
      note.length > 2000 ||
      typeof awardSponsorship !== 'boolean'
    ) {
      return res.status(400).json({ error: 'Invalid update' });
    }
    if (awardSponsorship && status !== 'approved') {
      return res.status(400).json({ error: 'An award can only be recorded with approved status.' });
    }

    // One statement makes the award, application update and audit entry atomic.
    // The database constraints on slot_number and application_id remain the final
    // concurrency guards when two reviewers attempt to reserve the same place.
    const result = await sql.query(
      `WITH target AS MATERIALIZED (
         SELECT id, status
         FROM public.sponsorship_applications
         WHERE id = $1
         FOR UPDATE
       ),
       available AS MATERIALIZED (
         SELECT slots.slot_number
         FROM generate_series(1, 10) AS slots(slot_number)
         WHERE NOT EXISTS (
           SELECT 1
           FROM public.sponsorship_awards existing
           WHERE existing.slot_number = slots.slot_number
         )
         ORDER BY slots.slot_number
         LIMIT 1
       ),
       award AS (
         INSERT INTO public.sponsorship_awards
           (slot_number, application_id, campaign_code, awarded_by)
         SELECT available.slot_number, target.id, 'CRIMIDEC26', $5
         FROM target
         CROSS JOIN available
         WHERE $4::boolean
           AND target.status = 'approved'
           AND NOT EXISTS (
             SELECT 1
             FROM public.sponsorship_awards existing
             WHERE existing.application_id = target.id
           )
         ON CONFLICT DO NOTHING
         RETURNING slot_number
       ),
       updated AS (
         UPDATE public.sponsorship_applications application
         SET status = $2,
             eligibility_notes = CASE
               WHEN $3 = '' THEN application.eligibility_notes
               ELSE $3
             END,
             updated_at = now()
         FROM target
         WHERE application.id = target.id
           AND (NOT $4::boolean OR EXISTS (SELECT 1 FROM award))
         RETURNING application.id, application.submission_reference, application.status
       ),
       audit AS (
         INSERT INTO public.application_audit_log
           (application_id, actor_email, action, previous_status, new_status, note)
         SELECT updated.id, $5,
                CASE WHEN $4::boolean THEN 'sponsorship_awarded' ELSE 'status_changed' END,
                target.status, updated.status, NULLIF($3, '')
         FROM updated
         JOIN target ON target.id = updated.id
         RETURNING id
       )
       SELECT updated.id, updated.submission_reference, updated.status,
              award.slot_number AS awarded_slot
       FROM updated
       LEFT JOIN award ON true
       WHERE EXISTS (SELECT 1 FROM audit)`,
      [id, status, note, awardSponsorship, admin.email]
    );

    if (!result.length) {
      const state = await sql.query(
        `SELECT application.status,
                EXISTS (
                  SELECT 1 FROM public.sponsorship_awards award
                  WHERE award.application_id = application.id
                ) AS already_awarded,
                (SELECT count(*) FROM public.sponsorship_awards) AS award_count
         FROM public.sponsorship_applications application
         WHERE application.id = $1`,
        [id]
      );
      if (!state.length) return res.status(404).json({ error: 'Application not found.' });
      if (awardSponsorship) {
        if (state[0].status !== 'approved') {
          return res.status(409).json({ error: 'Approve the application before awarding a place.' });
        }
        if (state[0].already_awarded) {
          return res.status(409).json({ error: 'This application already has a sponsorship award.' });
        }
        return res.status(409).json({ error: 'All ten campaign places are awarded or another reviewer reserved the available place. Refresh and try again.' });
      }
      return res.status(409).json({ error: 'The application could not be updated. Refresh and try again.' });
    }

    return res.status(200).json({
      application: {
        id: result[0].id,
        submission_reference: result[0].submission_reference,
        status: result[0].status
      },
      award: result[0].awarded_slot ? { slot_number: result[0].awarded_slot } : null
    });
  } catch (error) {
    console.error('Sponsorship administration error:', error);
    return res.status(500).json({ error: 'Unable to process the request.' });
  }
}
