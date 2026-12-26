import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../_lib/auth";
import { createHash, randomBytes, randomUUID } from "node:crypto";

const CATEGORIES=["registration","application","account_access","course_enrolment","financial_aid","payment","certificate","technical_error","other"];
const STATUSES=["open","under_review","waiting_for_student","resolved","closed"];
const clean=(v:unknown,n:number)=>typeof v==="string"?v.trim().slice(0,n):"";
const email=(v:unknown)=>{const s=clean(v,254).toLowerCase();return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)?s:"";};
const ref=()=>("CRX-"+new Date().getUTCFullYear()+"-"+randomBytes(4).toString("hex").toUpperCase());
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store, private");res.setHeader("X-Content-Type-Options","nosniff");
 if(!["GET","POST","PATCH"].includes(req.method)){res.setHeader("Allow","GET, POST, PATCH");return res.status(405).json({error:"Method not allowed"});}
 if(!process.env.DATABASE_URL||!process.env.NEON_AUTH_JWKS_URL)return res.status(503).json({error:"Student support is not configured"});
 try{
  const sql=neon(process.env.DATABASE_URL),actor=await getAcademyAuthUser(req);
  let profile:any=null;
  if(actor){const p=await sql.query("SELECT role,account_status,display_name FROM public.academy_profiles WHERE user_id=$1 LIMIT 1",[actor.id]);profile=p[0]||null;}
  if(req.method==="POST"){
   const b=req.body||{},name=clean(b.fullName||actor?.name||profile?.display_name,120),contact=email(b.email||actor?.email),category=clean(b.category,40),subject=clean(b.subject,180),description=clean(b.description,5000);
   if(name.length<2||!contact||!CATEGORIES.includes(category)||subject.length<4||description.length<15)return res.status(400).json({error:"Enter your name, valid email, issue category, subject and at least 15 characters describing the problem."});
   if(actor&&(!profile||profile.account_status!=="active"))return res.status(403).json({error:"Your Academy account is not active. Use the public registration support form or contact the Academy."});
   const ticketRef=ref(),accessToken=randomBytes(24).toString("base64url"),hash=createHash("sha256").update(accessToken).digest("hex");
   const rows=await sql.query("INSERT INTO public.academy_support_tickets(ticket_reference,user_id,contact_name,contact_email,category,subject,description,access_token_hash,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,'open') RETURNING id,ticket_reference,category,subject,status,created_at",[ticketRef,actor?.id||null,name,contact,category,subject,description,hash]);
   await sql.query("INSERT INTO public.academy_support_messages(ticket_id,sender_user_id,sender_role,message) VALUES($1,$2,$3,$4)",[rows[0].id,actor?.id||null,actor?(profile.role||"student"):"applicant",description]);
   return res.status(201).json({ticket:rows[0],accessCode:accessToken,notice:"Save your ticket reference and access code. They are needed to look up this request if you are not signed in."});
  }
  if(req.method==="GET"){
   const b=req.query||{};
   if(actor&&profile&&profile.account_status==="active"){
    if(["administrator","instructor"].includes(profile.role)){
     const rows=await sql.query("SELECT t.id,t.ticket_reference,t.user_id,t.contact_name,t.contact_email,t.category,t.subject,t.description,t.status,t.created_at,t.updated_at,COALESCE(json_agg(json_build_object('id',m.id,'sender_role',m.sender_role,'message',m.message,'created_at',m.created_at) ORDER BY m.created_at) FILTER(WHERE m.id IS NOT NULL),'[]'::json) AS messages FROM public.academy_support_tickets t LEFT JOIN public.academy_support_messages m ON m.ticket_id=t.id GROUP BY t.id ORDER BY t.updated_at DESC LIMIT 300");
     return res.status(200).json({tickets:rows,staff:true});
    }
    const rows=await sql.query("SELECT t.id,t.ticket_reference,t.category,t.subject,t.description,t.status,t.created_at,t.updated_at,COALESCE(json_agg(json_build_object('id',m.id,'sender_role',m.sender_role,'message',m.message,'created_at',m.created_at) ORDER BY m.created_at) FILTER(WHERE m.id IS NOT NULL),'[]'::json) AS messages FROM public.academy_support_tickets t LEFT JOIN public.academy_support_messages m ON m.ticket_id=t.id WHERE t.user_id=$1 OR (t.user_id IS NULL AND t.contact_email=$2) GROUP BY t.id ORDER BY t.updated_at DESC LIMIT 100",[actor.id,actor.email]);
    return res.status(200).json({tickets:rows,staff:false});
   }
   const ticketRef=clean(req.headers?.["x-ticket-reference"]||b.reference,40),accessCode=clean(req.headers?.["x-ticket-access-code"]||b.accessCode,100);
   if(!ticketRef||!accessCode)return res.status(401).json({error:"Sign in or enter the ticket reference and access code to view a pre-registration request."});
   const hash=createHash("sha256").update(accessCode).digest("hex");
   const rows=await sql.query("SELECT t.id,t.ticket_reference,t.category,t.subject,t.description,t.status,t.created_at,t.updated_at,COALESCE(json_agg(json_build_object('id',m.id,'sender_role',m.sender_role,'message',m.message,'created_at',m.created_at) ORDER BY m.created_at) FILTER(WHERE m.id IS NOT NULL),'[]'::json) AS messages FROM public.academy_support_tickets t LEFT JOIN public.academy_support_messages m ON m.ticket_id=t.id WHERE t.ticket_reference=$1 AND t.access_token_hash=$2 GROUP BY t.id LIMIT 1",[ticketRef,hash]);
   if(!rows[0])return res.status(404).json({error:"Ticket not found. Check the reference and access code."});
   return res.status(200).json({tickets:rows,staff:false});
  }
  if(!actor||!profile||profile.account_status!=="active"||!["administrator","instructor"].includes(profile.role))return res.status(403).json({error:"Only active Academy administrators and instructors can respond to support tickets."});
  const b=req.body||{},ticketId=clean(b.ticketId,64),message=clean(b.message,5000),status=clean(b.status,40);
  if(!/^[0-9a-f-]{36}$/i.test(ticketId)||message.length<3||!STATUSES.includes(status))return res.status(400).json({error:"A valid ticket, response and status are required."});
  const found=await sql.query("SELECT id FROM public.academy_support_tickets WHERE id=$1 LIMIT 1",[ticketId]);
  if(!found[0])return res.status(404).json({error:"Ticket not found"});
  await sql.query("INSERT INTO public.academy_support_messages(ticket_id,sender_user_id,sender_role,message) VALUES($1,$2,$3,$4)",[ticketId,actor.id,profile.role,message]);
  await sql.query("UPDATE public.academy_support_tickets SET status=$1,updated_at=now(),resolved_at=CASE WHEN $1 IN ('resolved','closed') THEN now() ELSE NULL END WHERE id=$2",[status,ticketId]);
  return res.status(200).json({success:true});
 }catch(error){console.error("Academy student support error:",error);return res.status(503).json({error:"Student support is temporarily unavailable. Please try again or contact the Academy."});}
}
