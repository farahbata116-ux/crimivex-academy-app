import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../_lib/auth";
const CATS=["accounts","email","domain_dns","https_ssl","hosting","github","database","storage","api_integration","monitoring","other"];
const STATES=["not_started","in_progress","needs_user_action","configured","verified","blocked"];
const str=(v:unknown,n:number)=>typeof v==="string"?v.trim().slice(0,n):"";
const https=(v:unknown)=>{if(!v)return null;if(typeof v!=="string"||v.length>2048)return undefined;try{const u=new URL(v);return u.protocol==="https:"?u.toString():undefined;}catch{return undefined;}};
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store, private");res.setHeader("X-Content-Type-Options","nosniff");
 if(!["GET","POST","PATCH"].includes(req.method)){res.setHeader("Allow","GET, POST, PATCH");return res.status(405).json({error:"Method not allowed"});}
 if(!process.env.DATABASE_URL||!process.env.NEON_AUTH_JWKS_URL)return res.status(503).json({error:"Infrastructure register is not configured"});
 const actor=await getAcademyAuthUser(req);if(!actor)return res.status(401).json({error:"Sign in with an authorised administrator account"});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const p=await sql.query("SELECT role, account_status FROM public.academy_profiles WHERE user_id=$1 LIMIT 1",[actor.id]);
  if(!p[0]||p[0].role!=="administrator"||p[0].account_status!=="active")return res.status(403).json({error:"Only an active Academy administrator can manage infrastructure records"});
  if(req.method==="GET"){const rows=await sql.query("SELECT id,service_name,provider,category,service_url,project_name,setup_status,setup_notes,next_action,last_verified_at,created_at,updated_at FROM public.academy_infrastructure_services WHERE owner_user_id=$1 ORDER BY updated_at DESC LIMIT 200",[actor.id]);return res.status(200).json({services:rows});}
  const b=req.body||{},name=str(b.serviceName,120),provider=str(b.provider,120),category=str(b.category,40),url=https(b.serviceUrl),project=str(b.projectName,120),notes=str(b.setupNotes,4000),next=str(b.nextAction,500);
  if(b.serviceUrl&&url===undefined)return res.status(400).json({error:"Service URL must be valid HTTPS"});
  if(req.method==="POST"){
   if(name.length<2||provider.length<2||!CATS.includes(category))return res.status(400).json({error:"Service name, provider and category are required"});
   const rows=await sql.query("INSERT INTO public.academy_infrastructure_services(service_name,provider,category,service_url,project_name,setup_notes,next_action,owner_user_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id,service_name,provider,category,service_url,project_name,setup_status,setup_notes,next_action,last_verified_at,created_at,updated_at",[name,provider,category,url,project||null,notes||null,next||null,actor.id]);
   await sql.query("INSERT INTO public.academy_infrastructure_audit(service_id,actor_user_id,action,metadata) VALUES($1,$2,'service_created',$3::jsonb)",[rows[0].id,actor.id,JSON.stringify({category,provider})]);return res.status(201).json({service:rows[0]});
  }
  const id=str(b.id,64),status=str(b.setupStatus,40);if(!/^[0-9a-f-]{36}$/i.test(id)||!STATES.includes(status))return res.status(400).json({error:"Valid service ID and status are required"});
  const rows=await sql.query("UPDATE public.academy_infrastructure_services SET setup_status=$1,setup_notes=$2,next_action=$3,last_verified_at=CASE WHEN $1='verified' THEN now() ELSE last_verified_at END,updated_at=now() WHERE id=$4 AND owner_user_id=$5 RETURNING id,service_name,provider,category,service_url,project_name,setup_status,setup_notes,next_action,last_verified_at,created_at,updated_at",[status,notes||null,next||null,id,actor.id]);
  if(!rows[0])return res.status(404).json({error:"Infrastructure record not found"});
  await sql.query("INSERT INTO public.academy_infrastructure_audit(service_id,actor_user_id,action,metadata) VALUES($1,$2,'service_updated',$3::jsonb)",[id,actor.id,JSON.stringify({status})]);return res.status(200).json({service:rows[0]});
 }catch(e){console.error("Infrastructure register failed:",e);return res.status(503).json({error:"Infrastructure register temporarily unavailable"});}
}
