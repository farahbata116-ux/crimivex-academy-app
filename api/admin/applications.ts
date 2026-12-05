import {neon} from '@neondatabase/serverless';
import {session} from '../_lib/admin';
export default async function handler(req:any,res:any){
 res.setHeader('Cache-Control','no-store');
 const admin=session(req.headers.cookie||'');if(!admin)return res.status(401).json({error:'Administrator sign-in required'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database unavailable'});
 const sql=neon(process.env.DATABASE_URL);
 try{
 if(req.method==='GET'){
 const applications=await sql.query('SELECT id,submission_reference,full_name,email,phone,financial_status,promo_code,supporting_document_type,supporting_document_name,eligibility_notes,status,created_at FROM public.sponsorship_applications ORDER BY created_at DESC LIMIT 500');
 const awards=await sql.query('SELECT slot_number,application_id,awarded_at,awarded_by FROM public.sponsorship_awards ORDER BY slot_number');
 return res.status(200).json({applications,awards});
 }
 if(req.method!=='PATCH')return res.status(405).json({error:'Method not allowed'});
 const {id,status,note='',awardSponsorship=false}=req.body||{},allowed=['pending_review','under_review','approved','rejected','waitlisted'];
 if(typeof id!=='string'||!allowed.includes(status)||typeof note!=='string'||note.length>2000||typeof awardSponsorship!=='boolean')return res.status(400).json({error:'Invalid update'});
 const old=await sql.query('SELECT status FROM public.sponsorship_applications WHERE id=$1',[id]);if(!old.length)return res.status(404).json({error:'Not found'});
 if(awardSponsorship){
 if(process.env.CRIMIVEX_SPONSORSHIP_AWARDS_ENABLED!=='true')return res.status(503).json({error:'Sponsorship awards are paused pending confirmed funding and approved award terms'});
 if(status!=='approved')return res.status(400).json({error:'Approve before awarding'});
 const a=await sql.query('WITH free AS (SELECT n FROM generate_series(1,10) n WHERE NOT EXISTS(SELECT 1 FROM public.sponsorship_awards WHERE slot_number=n) ORDER BY n LIMIT 1) INSERT INTO public.sponsorship_awards(slot_number,application_id,campaign_code,awarded_by) SELECT n,$1,\'CRIMIDEC26\',$2 FROM free ON CONFLICT DO NOTHING RETURNING slot_number',[id,admin.email]);
 if(!a.length)return res.status(409).json({error:'All ten places are awarded or this application already has an award'});
 }
 const updated=await sql.query('UPDATE public.sponsorship_applications SET status=$2,eligibility_notes=CASE WHEN $3=\'\' THEN eligibility_notes ELSE $3 END,updated_at=now() WHERE id=$1 RETURNING id,submission_reference,status',[id,status,note]);
 await sql.query('INSERT INTO public.application_audit_log(application_id,actor_email,action,previous_status,new_status,note) VALUES($1,$2,$3,$4,$5,NULLIF($6,\'\'))',[id,admin.email,awardSponsorship?'sponsorship_awarded':'status_changed',old[0].status,status,note]);
 return res.status(200).json({application:updated[0]});
 }catch(e){console.error(e);return res.status(500).json({error:'Unable to process request'});}
}