import { setPrivateJsonHeaders } from '../../../lib/gemini';

export default function handler(req:any,res:any){setPrivateJsonHeaders(res);if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});res.setHeader('Set-Cookie','crimivex_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0');return res.status(200).json({loggedOut:true});}