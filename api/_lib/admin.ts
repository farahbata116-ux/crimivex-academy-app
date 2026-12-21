import * as crypto from 'node:crypto';
import * as bcrypt from 'bcryptjs';
import { promisify } from 'node:util';
const scrypt = promisify(crypto.scrypt);
function safeEqual(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y);}
function decodeHashPart(v:string){return /^[a-f0-9]+$/i.test(v)&&v.length%2===0?Buffer.from(v,'hex'):Buffer.from(v.replace(/-/g,'+').replace(/_/g,'/'),'base64');}
async function verifyScrypt(password:string,stored:string){
 let salt:string|undefined,digest:string|undefined,N=16384,r=8,p=1;
 let m=stored.match(/^\$scrypt\$ln=(\d+),r=(\d+),p=(\d+)\$([^$]+)\$([^$]+)$/);
 if(m){N=2**Number(m[1]);r=Number(m[2]);p=Number(m[3]);salt=m[4];digest=m[5];}
 else if(stored.startsWith('scrypt$')){const a=stored.split('$');salt=a[1];digest=a[2];}
 else if(stored.startsWith('scrypt:')){const a=stored.split(':');salt=a[1];digest=a[2];}
 if(!salt||!digest||N<2||N>1048576||r<1||r>32||p<1||p>16)return false;
 const expected=decodeHashPart(digest);
 if(!expected.length||expected.length>128)return false;
 try{const actual=await new Promise<Buffer>((resolve,reject)=>crypto.scrypt(password,decodeHashPart(salt),expected.length,{N,r,p,maxmem:128*1024*1024},(err,key)=>err?reject(err):resolve(key as Buffer)));return safeEqual(actual.toString('hex'),expected.toString('hex'));}catch{return false;}
}
export async function verify(email:string,password:string){
 const allowed=(process.env.CRIMIVEX_ADMIN_EMAIL||'').toLowerCase().trim(),hash=(process.env.CRIMIVEX_ADMIN_PASSWORD_HASH||'').trim();
 if(!allowed||!hash||email.toLowerCase().trim()!==allowed||!password)return false;
 if(hash.startsWith('$2'))return bcrypt.compare(password,hash);
 if(hash.toLowerCase().includes('scrypt'))return verifyScrypt(password,hash);
 const expected=hash.replace(/^sha256:/i,'').toLowerCase(),actual=crypto.createHash('sha256').update(password).digest('hex');
 return /^[a-f0-9]{64}$/.test(expected)&&safeEqual(actual,expected);
}
export function sign(email:string){
 const secret=process.env.CRIMIVEX_SESSION_SECRET;if(!secret)throw new Error('Missing session secret');
 const payload=Buffer.from(JSON.stringify({email,exp:Date.now()+28800000})).toString('base64url');
 return payload+'.'+crypto.createHmac('sha256',secret).update(payload).digest('base64url');
}
export function session(cookie: string | string[] | undefined = '') {
 const cookieHeader = Array.isArray(cookie) ? cookie.join(';') : typeof cookie === 'string' ? cookie : '';
 const token = cookieHeader.split(';').map(x => x.trim()).find(x => x.startsWith('crimivex_admin='))?.slice(15);
 if (!token) return null;
 const [p, s] = token.split('.');
 const secret = process.env.CRIMIVEX_SESSION_SECRET;
 if (!p || !s || !secret) return null;
 if (!safeEqual(s, crypto.createHmac('sha256', secret).update(p).digest('base64url'))) return null;
 try {
   const d = JSON.parse(Buffer.from(p, 'base64url').toString());
   return d.exp > Date.now() && d.email === (process.env.CRIMIVEX_ADMIN_EMAIL || '').toLowerCase() ? d : null;
 } catch {
   return null;
 }
}