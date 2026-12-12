import { setPrivateJsonHeaders } from '../lib/gemini';
import analyzeCase from '../server/handlers/ai/analyze-case';
import generateCase from '../server/handlers/ai/generate-case';
import interrogate from '../server/handlers/ai/interrogate-suspect';
import tutor from '../server/handlers/ai/tutor';

type Handler = (req: any, res: any) => unknown;
const handlers: Record<string, Handler> = {
  'analyze-case': analyzeCase,
  'generate-case': generateCase,
  'interrogate-suspect': interrogate,
  tutor,
};

export default function handler(req: any, res: any) {
  const route = typeof req.query?.route === 'string' ? req.query.route : '';
  const target = handlers[route];
  if (!target) {
    setPrivateJsonHeaders(res);
    return res.status(404).json({ error: 'Unknown AI API route.' });
  }
  return target(req, res);
}
