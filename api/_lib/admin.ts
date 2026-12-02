import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y);}
export async function verify(email:string,password:string){
 const allowed=(process.env.CRIMIVEX_ADMIN_EMAIL||'').toLowerCase().trim(),hash=(process.env.CRIMIVEX_ADMIN_PASSWORD_HASH||'').trim();
 if(!allowed||!hash||email.toLowerCase().trim()!==allowed||!password)return false;
 if(hash.startsWith('$2'))return bcrypt.compare(password,hash);
 const expected=hash.replace(/^sha256:/i,'').toLowerCase(),actual=crypto.createHash('sha256').update(password).digest('hex');
 return /^[a-f0-9]{64}$/.test(expected)&&equal(actual,expected);
}
export function sign(email:string){
 const secret=process.env.CRIMIVEX_SESSION_SECRET;if(!secret)throw new Error('Missing session secret');
 const payload=Buffer.from(JSON.stringify({email,exp:Date.now()+28800000})).toString('base64url');
 return payload+'.'+crypto.createHmac('sha256',secret).update(payload).digest('base64url');
}
export function session(cookie=''){
 const token=cookie.split(';').map(x=>x.trim()).find(x=>x.startsWith('crimivex_admin='))?.slice(15);if(!token)return null;
 const [p,s]=token.split('.'),secret=process.env.CRIMIVEX_SESSION_SECRET;if(!p||!s||!secret)return null;
 if(!equal(s,crypto.createHmac('sha256',secret).update(p).digest('base64url')))return null;
 try{const d=JSON.parse(Buffer.from(p,'base64url').toString());return d.exp>Date.now()&&d.email===(process.env.CRIMIVEX_ADMIN_EMAIL||'').toLowerCase()?d:null;}catch{return null;}
}