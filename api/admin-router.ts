import { setPrivateJsonHeaders } from '../lib/gemini';
import applications from '../server/handlers/admin/applications';
import login from '../server/handlers/admin/login';
import logout from '../server/handlers/admin/logout';
import roles from '../server/handlers/admin/roles';

type Handler = (req: any, res: any) => unknown;
const handlers: Record<string, Handler> = { applications, login, logout, roles };

export default function handler(req: any, res: any) {
  const route = typeof req.query?.route === 'string' ? req.query.route : '';
  const target = handlers[route];
  if (!target) {
    setPrivateJsonHeaders(res);
    return res.status(404).json({ error: 'Unknown administrator API route.' });
  }
  return target(req, res);
}
