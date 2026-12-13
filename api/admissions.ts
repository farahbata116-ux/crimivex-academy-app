import crypto from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { setPrivateJsonHeaders } from '../lib/gemini';

const ADMIN_EMAIL = 'farahbata116@gmail.com';
const types = new Set(['student','administration','volunteer','guest','wellwisher']);
const levels = new Set(['o_level','certificate','undergraduate','pre_graduate','graduate','postgraduate','other']);
const genders = new Set(['female','male','non_binary','prefer_not_to_say','other']);

function encryptIdNumber(value: string) {
  const secret = process.env.CRIMIVEX_PII_ENCRYPTION_KEY || '';
  if (!/^[a-f0-9]{64}$/i.test(secret)) throw new Error('PII encryption key is not configured');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from(secret, 'hex'), iv);
  const ciphertext = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
  return { ciphertext: ciphertext.toString('base64'), iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64') };
}
async function sendMail(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.CRIMIVEX_FROM_EMAIL;
  if (!key || !from) throw new Error('Email delivery is not configured');
  const response = await fetch('https://api.resend.com/emails', { method:'POST', headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'}, body:JSON.stringify({from,to:[to],subject,html,text}) });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`Email provider rejected message (${response.status}): ${String(payload?.name || 'delivery_error')}`);
  return typeof payload?.id === 'string' ? payload.id : null;
}
function escapeHtml(value: string) { return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] || c)); }
const clean = (v: unknown, max=500) => typeof v === 'string' ? v.trim().slice(0,max) : '';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return res.status(405).json({error:'Method not allowed'}); }
  if (process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED !== 'true') return res.status(503).json({error:'Online applications are temporarily unavailable.'});
  if (!process.env.DATABASE_URL) return res.status(503).json({error:'Application service is not configured.'});
  const b=req.body || {}, type=clean(b.applicantType,30), name=clean(b.fullName,160).replace(/\s+/g,' ');
  const email=clean(b.email,254).toLowerCase(), message=clean(b.message,2000);
  if (!types.has(type) || name.length<2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.consent!==true || b.policyVersion!=='2026-12-13-v1')
    return res.status(400).json({error:'Check your application type, full name, email and consent.'});

  let id=null, gender=null, age=null, level=null, other='', course='', interest='', skills='', availability='', support='';
  if (type==='student') {
    const rawId=clean(b.idNumber,30); gender=clean(b.gender,40); age=Number(b.age); level=clean(b.educationLevel,40);
    other=clean(b.educationOther,100); course=clean(b.courseInterest,160);
    if (!/^[A-Za-z0-9/-]{4,30}$/.test(rawId) || !genders.has(gender) || !Number.isInteger(age) || age<16 || age>100 || !levels.has(level) || (level==='other'&&!other))
      return res.status(400).json({error:'Complete all required student details. Applicants must be at least 16.'});
    try { id=encryptIdNumber(rawId); } catch { return res.status(503).json({error:'Secure ID storage is not configured.'}); }
  } else {
    interest=clean(b.interestArea,160); skills=clean(b.skillsExperience,1200);
    availability=clean(b.availability,300); support=clean(b.supportType,100);
    if (type==='administration' && !interest) return res.status(400).json({error:'Please specify the administration role or area of interest.'});
    if (type==='volunteer' && !interest) return res.status(400).json({error:'Please tell us the area where you would like to volunteer.'});
    if (type==='guest' && !interest) return res.status(400).json({error:'Please tell us your proposed guest contribution or visit purpose.'});
    if (type==='wellwisher' && !support) return res.status(400).json({error:'Please select how you wish to support CRIMIVEX.'});
  }

  const sql=neon(process.env.DATABASE_URL), reference=`CRV-${type.toUpperCase()}-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
  let app;
  try {
    const rows=await sql.query(`INSERT INTO public.academy_admissions_applications
      (reference_code,applicant_type,full_name,policy_version,policy_accepted_at,id_number_ciphertext,id_number_iv,id_number_tag,gender,age,education_level,education_other,email,course_interest,interest_area,skills_experience,availability,message,support_type)
      VALUES ($1,$2,$3,$4,now(),$5,$6,$7,$8,$9,NULLIF($10,''),$11,NULLIF($12,''),NULLIF($13,''),NULLIF($14,''),NULLIF($15,''),NULLIF($16,''),NULLIF($17,''),NULLIF($18,''))
      RETURNING id,reference_code,applicant_type,status,created_at`,
      [reference,type,name,'2026-12-13-v1',id?.ciphertext||null,id?.iv||null,id?.tag||null,gender,age,level,other,email,course,interest,skills,availability,message,support]);
    app=rows[0];
  } catch(e) { console.error('CRIMIVEX application database write failed:',e instanceof Error?e.message:'unknown'); return res.status(500).json({error:'Your application could not be saved. Please try again.'}); }

  const categoryLabel={student:'Student',administration:'Administration',volunteer:'Volunteer',guest:'Guest',wellwisher:'Well-wisher'}[type];
  const details=type==='student'?`Education: ${level}; course interest: ${course||'Not specified'}`:`Interest: ${interest||'Not specified'}; support: ${support||'Not specified'}; skills: ${skills||'Not supplied'}; availability: ${availability||'Not supplied'}`;
  const studentText=`Hello ${name},\nCRIMIVEX has received your ${categoryLabel} submission. Reference: ${reference}. This confirms receipt only; it is not a job offer, appointment, admission, partnership or financial commitment. We will contact you if a next step is appropriate.\nCRIMIVEX Academy\nLearn. Investigate. Lead.`;
  const adminText=`New CRIMIVEX ${categoryLabel} submission\nReference: ${reference}\nName: ${name}\nEmail: ${email}\n${details}\nMessage: ${message||'None'}\nStudent ID number is never included in this email.`;
  const mails=[
    {recipient:email,type:'applicant_confirmation',subject:`CRIMIVEX ${categoryLabel} submission received — ${reference}`,html:`<p>Hello ${escapeHtml(name)},</p><p>CRIMIVEX has received your ${categoryLabel.toLowerCase()} submission.</p><p><strong>Reference: ${reference}</strong></p><p>This confirms receipt only. It is not a job offer, appointment, admission, partnership or financial commitment. We will contact you if a next step is appropriate.</p><p>CRIMIVEX Academy<br>Learn. Investigate. Lead.</p>`,text:studentText},
    {recipient:ADMIN_EMAIL,type:'administrator_alert',subject:`New CRIMIVEX ${categoryLabel} submission — ${reference}`,html:`<p>New CRIMIVEX ${categoryLabel} submission.</p><p><strong>Reference:</strong> ${reference}<br><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Details:</strong> ${escapeHtml(details)}<br><strong>Message:</strong> ${escapeHtml(message||'None')}</p><p>Student ID numbers are excluded from email.</p>`,text:adminText}
  ];
  const delivery=await Promise.all(mails.map(async m=>{try{const pid=await sendMail(m.recipient,m.subject,m.html,m.text);await sql.query(`INSERT INTO public.academy_admissions_notifications(application_id,recipient,notification_type,provider_message_id,delivery_status,sent_at) VALUES ($1,$2,$3,$4,'sent',now())`,[app.id,m.recipient,m.type,pid]);return true;}catch(e){console.error('CRIMIVEX email delivery failed:',m.type,e instanceof Error?e.message:'unknown');await sql.query(`INSERT INTO public.academy_admissions_notifications(application_id,recipient,notification_type,delivery_status,error_code) VALUES ($1,$2,$3,'failed','delivery_unavailable')`,[app.id,m.recipient,m.type]).catch(()=>undefined);return false;}}));
  return res.status(201).json({application:{reference_code:app.reference_code,type:app.applicant_type,status:app.status,created_at:app.created_at},notifications:{applicantConfirmation:delivery[0],administratorAlert:delivery[1]},message:delivery.every(Boolean)?'Submission received. Confirmation messages have been sent.':'Submission saved, but email delivery is not fully configured.'});
}
