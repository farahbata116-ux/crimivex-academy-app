import {verify,sign} from '../_lib/admin';
export default async function handler(req:any,res:any){
 res.setHeader('Cache-Control','no-store, private');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const {email='',password=''}=req.body||{};
 try{if(typeof email!=='string'||typeof password!=='string'||!await verify(email,password))return res.status(401).json({error:'Invalid administrator credentials'});
 res.setHeader('Set-Cookie','crimivex_admin='+sign(email.toLowerCase().trim())+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800');
 return res.status(200).json({authenticated:true});}catch(e){console.error(e);return res.status(500).json({error:'Sign-in unavailable'});}
}