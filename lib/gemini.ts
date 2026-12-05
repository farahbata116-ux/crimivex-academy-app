import { GoogleGenAI } from '@google/genai';

export const CRIMIVEX_GEMINI_MODEL = 'gemini-3.6-flash';

export class GeminiNotConfiguredError extends Error {
  constructor(message = 'AI service is not configured on the server.') {
    super(message);
    this.name = 'GeminiNotConfiguredError';
  }
}

export async function generateGeminiText(contents: string, config?: Record<string, unknown>): Promise<string> {
  if (process.env.CRIMIVEX_AI_ENABLED !== 'true') {
    throw new GeminiNotConfiguredError('AI service is disabled pending approval of access controls and usage limits.');
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new GeminiNotConfiguredError();

  const client = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'crimivex-academy' } }
  });

  const response = await client.models.generateContent({
    model: CRIMIVEX_GEMINI_MODEL,
    contents,
    ...(config ? { config } : {})
  });

  return response.text || '';
}

export function boundedText(value: unknown, maxLength: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLength);
}

export function setPrivateJsonHeaders(res: any): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}
