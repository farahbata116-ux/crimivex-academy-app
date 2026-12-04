import {neon} from '@neondatabase/serverless';
import crypto from 'node:crypto';
export default async function handler(req:any,res:any){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED!=='true')return res.status(503).json({error:'Application intake is paused pending approval and publication of the complete privacy notice and retention policy'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Application service not configured'});
 const b=req.body||{},name=typeof b.fullName==='string'?b.fullName.trim():'',email=typeof b.email==='string'?b.email.trim().toLowerCase():'',phone=typeof b.phone==='string'?b.phone.trim():'',status=b.financialStatus,code=typeof b.promoCode==='string'?b.promoCode.trim().toUpperCase():'';
 const valid=['Standard Cadet','Orphan Student','Person with Disability (PWD)','Financially Disadvantaged'];
 if(name.length<2||name.length>120||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return res.status(400).json({error:'Enter a valid name and email'});
 if(phone.length>40||!valid.includes(status)|| (code&&code!=='CRIMIDEC26')||b.applicantConsent!==true)return res.status(400).json({error:'Please check your details and campaign code'});
 try{
 const sql=neon(process.env.DATABASE_URL),ref='CX-'+crypto.randomBytes(5).toString('hex').toUpperCase();
 const rows=await sql.query('INSERT INTO public.sponsorship_applications (submission_reference,full_name,email,phone,financial_status,promo_code,supporting_document_type,supporting_document_name,applicant_consent) VALUES ($1,$2,$3,NULLIF($4,\'\'),$5,NULLIF($6,\'\'),$7,$8,true) RETURNING id,submission_reference,status,created_at',[ref,name,email,phone,status,code,b.supportingDocumentType||null,b.supportingDocumentName||null]);
 await sql.query('INSERT INTO public.application_audit_log(application_id,actor_email,action,new_status) VALUES ($1,$2,\'submitted\',$3)',[rows[0].id,email,rows[0].status]);
 return res.status(201).json({application:rows[0],message:'Received for review; code is not an approval.'});
 }catch(e){console.error(e);return res.status(500).json({error:'Unable to save application. Please try again.'});}
}