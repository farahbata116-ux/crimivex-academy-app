import crypto from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { setPrivateJsonHeaders } from '../lib/gemini';

const ADMIN_EMAIL = 'farahbata116@gmail.com';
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
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CRIMIVEX_FROM_EMAIL;
  if (!key || !from) throw new Error('Email delivery is not configured');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, html, text })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`Email provider rejected message (${response.status}): ${String(payload?.name || 'delivery_error')}`);
  return typeof payload?.id === 'string' ? payload.id : null;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char] || char));
}

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  if (process.env.CRIMIVEX_APPLICATION_INTAKE_ENABLED !== 'true') return res.status(503).json({ error: 'Online applications are temporarily unavailable.' });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: 'Application service is not configured.' });
  const body = req.body || {};
  const name = typeof body.fullName === 'string' ? body.fullName.trim().replace(/\s+/g, ' ') : '';
  const idNumber = typeof body.idNumber === 'string' ? body.idNumber.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const gender = typeof body.gender === 'string' ? body.gender : '';
  const age = Number(body.age);
  const educationLevel = typeof body.educationLevel === 'string' ? body.educationLevel : '';
  const educationOther = typeof body.educationOther === 'string' ? body.educationOther.trim().slice(0,100) : '';
  const courseInterest = typeof body.courseInterest === 'string' ? body.courseInterest.trim().slice(0,160) : '';
  if (name.length < 2 || name.length > 160 || !/^[A-Za-z0-9/-]{4,30}$/.test(idNumber) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !genders.has(gender) || !Number.isInteger(age) || age < 16 || age > 100 ||
      !levels.has(educationLevel) || (educationLevel === 'other' && !educationOther) || body.consent !== true) {
    return res.status(400).json({ error: 'Check all required details. Applicants must be at least 16 and consent to secure processing.' });
  }
  let encrypted;
  try { encrypted = encryptIdNumber(idNumber); }
  catch { return res.status(503).json({ error: 'Secure ID-number storage is not configured. Applications are not being accepted yet.' }); }

  const sql = neon(process.env.DATABASE_URL);
  const reference = `CRV-APP-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
  let application;
  try {
    const rows = await sql.query(
      `INSERT INTO public.academy_admissions_applications
       (reference_code,full_name,id_number_ciphertext,id_number_iv,id_number_tag,gender,age,education_level,education_other,email,course_interest)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NULLIF($9,''),$10,NULLIF($11,''))
       RETURNING id,reference_code,full_name,email,education_level,status,created_at`,
      [reference,name,encrypted.ciphertext,encrypted.iv,encrypted.tag,gender,age,educationLevel,educationOther,email,courseInterest]
    );
    application = rows[0];
  } catch (error) {
    console.error('Admissions application database write failed:', error instanceof Error ? error.message : 'unknown');
    return res.status(500).json({ error: 'The application could not be saved. Please try again.' });
  }

  const safeName = escapeHtml(name);
  const studentText = `Hello ${name},\nCRIMIVEX Academy has received your application. Reference: ${reference}. This confirms receipt only; it is not a course admission or certificate. We will send further instructions to this email address.\nCRIMIVEX Academy\nLearn. Investigate. Lead.`;
  const adminText = `A new CRIMIVEX Academy application was received.\nReference: ${reference}\nStudent: ${name}\nEmail: ${email}\nAge: ${age}\nGender: ${gender}\nEducation: ${educationLevel}\nCourse interest: ${courseInterest || 'Not specified'}\nID number is intentionally excluded from email; view it only through an authenticated, authorised application record.`;
  const messages = [
    { recipient: email, type: 'student_confirmation', subject: `CRIMIVEX application received — ${reference}`, html: `<p>Hello ${safeName},</p><p>CRIMIVEX Academy has received your application.</p><p><strong>Application reference: ${reference}</strong></p><p>This message confirms receipt only. It does not mean course admission, payment confirmation or certificate issuance. Further instructions will be sent to this email address.</p><p>CRIMIVEX Academy<br>Learn. Investigate. Lead.</p>`, text: studentText },
    { recipient: ADMIN_EMAIL, type: 'administrator_alert', subject: `New CRIMIVEX application — ${reference}`, html: `<p>A new CRIMIVEX Academy application was received.</p><p><strong>Reference:</strong> ${reference}<br><strong>Student:</strong> ${safeName}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Age:</strong> ${age}<br><strong>Gender:</strong> ${escapeHtml(gender)}<br><strong>Education:</strong> ${escapeHtml(educationLevel)}<br><strong>Course:</strong> ${escapeHtml(courseInterest || 'Not specified')}</p><p>The national ID number is excluded from email for security.</p>`, text: adminText }
  ];
  const delivery = await Promise.all(messages.map(async (message) => {
    try {
      const providerId = await sendMail(message.recipient,message.subject,message.html,message.text);
      await sql.query(
        `INSERT INTO public.academy_admissions_notifications(application_id,recipient,notification_type,provider_message_id,delivery_status,sent_at)
         VALUES ($1,$2,$3,$4,'sent',now())`,
        [application.id,message.recipient,message.type,providerId]
      );
      return { type: message.type, sent: true };
    } catch (error) {
      console.error('Admissions notification delivery failed:', message.type, error instanceof Error ? error.message : 'unknown');
      await sql.query(
        `INSERT INTO public.academy_admissions_notifications(application_id,recipient,notification_type,delivery_status,error_code)
         VALUES ($1,$2,$3,'failed','delivery_unavailable')`,
        [application.id,message.recipient,message.type]
      ).catch(() => undefined);
      return { type: message.type, sent: false };
    }
  }));
  const allSent = delivery.every((item) => item.sent);
  return res.status(201).json({
    application: { reference_code: application.reference_code, status: application.status, created_at: application.created_at },
    notifications: { studentConfirmation: delivery[0].sent, administratorAlert: delivery[1].sent },
    message: allSent ? 'Application received. Confirmation messages have been sent.' : 'Application saved. Email delivery is not fully configured; contact the Academy if you do not receive a confirmation.'
  });
}
