import { neon } from "@neondatabase/serverless";
import { getAcademyAuthUser } from "../../../_lib/auth";
import { createCipheriv,createDecipheriv,randomBytes,createHash } from "node:crypto";
const getKey=()=>{const raw=process.env.CRIMIVEX_VAULT_KEY||"";const key=Buffer.from(raw,"base64");return key.length===32?key:null;};
const s=(v:unknown,n:number)=>typeof v==="string"?v.trim().slice(0,n):"";
const noCache=(res:any)=>{res.setHeader("Cache-Control","no-store, no-cache, must-revalidate, private");res.setHeader("Pragma","no-cache");res.setHeader("X-Content-Type-Options","nosniff");};
export default async function handler(req:any,res:any){
 noCache(res);if(!["GET","POST","PATCH"].includes(req.method)){res.setHeader("Allow","GET, POST, PATCH");return res.status(405).json({error:"Method not allowed"});}
 if(!process.env.DATABASE_URL||!process.env.NEON_AUTH_JWKS_URL)return res.status(503).json({error:"Credential vault is not configured"});
 const actor=await getAcademyAuthUser(req);if(!actor)return res.status(401).json({error:"Administrator sign-in required"});
 try{
  const sql=neon(process.env.DATABASE_URL),profiles=await sql.query("SELECT role,account_status FROM public.academy_profiles WHERE user_id=$1 LIMIT 1",[actor.id]);
  if(!profiles[0]||profiles[0].role!=="administrator"||profiles[0].account_status!=="active")return res.status(403).json({error:"Only an active Academy administrator can access the credential vault"});
  const key=getKey();if(!key)return res.status(503).json({error:"Vault encryption key is not configured. Set CRIMIVEX_VAULT_KEY to a securely generated 32-byte base64 key in the hosting secret manager."});
  if(req.method==="GET"){
   const revealId=s(req.query?.revealId,64);
   if(revealId){
    if(!/^[0-9a-f-]{36}$/i.test(revealId))return res.status(400).json({error:"Invalid credential ID"});
    const rows=await sql.query("SELECT id,label,username,secret_ciphertext,nonce,auth_tag FROM public.academy_credential_vault WHERE id=$1 AND owner_user_id=$2 LIMIT 1",[revealId,actor.id]);
    if(!rows[0])return res.status(404).json({error:"Credential not found"});
    try{const decipher=createDecipheriv("aes-256-gcm",key,Buffer.from(rows[0].nonce,"base64"));decipher.setAuthTag(Buffer.from(rows[0].auth_tag,"base64"));const plaintext=Buffer.concat([decipher.update(Buffer.from(rows[0].secret_ciphertext,"base64")),decipher.final()]).toString("utf8");
     await sql.query("INSERT INTO public.academy_credential_vault_audit(credential_id,actor_user_id,action,metadata) VALUES($1,$2,'secret_revealed',$3::jsonb)",[revealId,actor.id,JSON.stringify({label:rows[0].label})]);
     return res.status(200).json({credential:{id:rows[0].id,label:rows[0].label,username:rows[0].username,secret:plaintext}});
    }catch{return res.status(500).json({error:"Credential could not be decrypted. Check the configured vault key; do not overwrite it."});}
   }
   const rows=await sql.query("SELECT id,service_id,label,username,created_at,updated_at,last_rotated_at FROM public.academy_credential_vault WHERE owner_user_id=$1 ORDER BY updated_at DESC LIMIT 200",[actor.id]);return res.status(200).json({credentials:rows});
  }
  const b=req.body||{},label=s(b.label,120),username=s(b.username,254),secret=typeof b.secret==="string"?b.secret:"",serviceId=s(b.serviceId,64);
  if(req.method==="POST"){
   if(label.length<2||secret.length<8||secret.length>4096)return res.status(400).json({error:"Credential label and a secret of 8–4096 characters are required"});
   if(serviceId&&!/^[0-9a-f-]{36}$/i.test(serviceId))return res.status(400).json({error:"Invalid linked service ID"});
   if(serviceId){const exists=await sql.query("SELECT id FROM public.academy_infrastructure_services WHERE id=$1 AND owner_user_id=$2 LIMIT 1",[serviceId,actor.id]);if(!exists[0])return res.status(404).json({error:"Linked service not found"});}
   const nonce=randomBytes(12),cipher=createCipheriv("aes-256-gcm",key,nonce);const encrypted=Buffer.concat([cipher.update(secret,"utf8"),cipher.final()]);
   const rows=await sql.query("INSERT INTO public.academy_credential_vault(owner_user_id,service_id,label,username,secret_ciphertext,nonce,auth_tag,key_fingerprint) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id,label,username,created_at,updated_at,last_rotated_at",[actor.id,serviceId||null,label,username||null,encrypted.toString("base64"),nonce.toString("base64"),cipher.getAuthTag().toString("base64"),createHash("sha256").update(key).digest("hex").slice(0,16)]);
   await sql.query("INSERT INTO public.academy_credential_vault_audit(credential_id,actor_user_id,action,metadata) VALUES($1,$2,'credential_created',$3::jsonb)",[rows[0].id,actor.id,JSON.stringify({label})]);return res.status(201).json({credential:rows[0]});
  }
  const id=s(b.id,64);if(!/^[0-9a-f-]{36}$/i.test(id)||secret.length<8||secret.length>4096)return res.status(400).json({error:"Valid credential ID and replacement secret are required"});
  const nonce=randomBytes(12),cipher=createCipheriv("aes-256-gcm",key,nonce);const encrypted=Buffer.concat([cipher.update(secret,"utf8"),cipher.final()]);
  const rows=await sql.query("UPDATE public.academy_credential_vault SET secret_ciphertext=$1,nonce=$2,auth_tag=$3,key_fingerprint=$4,last_rotated_at=now(),updated_at=now() WHERE id=$5 AND owner_user_id=$6 RETURNING id,label,username,created_at,updated_at,last_rotated_at",[encrypted.toString("base64"),nonce.toString("base64"),cipher.getAuthTag().toString("base64"),createHash("sha256").update(key).digest("hex").slice(0,16),id,actor.id]);
  if(!rows[0])return res.status(404).json({error:"Credential not found"});
  await sql.query("INSERT INTO public.academy_credential_vault_audit(credential_id,actor_user_id,action,metadata) VALUES($1,$2,'credential_rotated',$3::jsonb)",[id,actor.id,JSON.stringify({label:rows[0].label})]);return res.status(200).json({credential:rows[0]});
 }catch(error){console.error("Credential vault operation failed (secret values excluded):",error);return res.status(503).json({error:"Credential vault is temporarily unavailable"});}
}
