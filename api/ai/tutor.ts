import { boundedText, generateGeminiText, GeminiNotConfiguredError, setPrivateJsonHeaders } from '../../lib/gemini';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const topic = boundedText(body.topic, 200, 'Criminology and forensic-science learning');
  const question = boundedText(body.question, 4000);
  if (!question) return res.status(400).json({ error: 'Enter a learning question.' });

  const prompt = 'You are CRIMIVEX Academy\\'s AI learning assistant. You are not Farah Abdi Hassan, a human instructor, lawyer, forensic examiner or expert witness. Do not impersonate a real person.\\n\\n' +
    'Topic: ' + topic + '\\nLearner question: ' + question + '\\n\\n' +
    'Provide a clear, balanced educational explanation. Define key terms, distinguish established principles from contested or jurisdiction-specific matters, and state uncertainty. Do not invent legal authorities, case citations, scientific standards or source quotations. If a legal question is jurisdiction-specific, ask the learner to check current local law and consult a qualified professional. Do not give legal advice, diagnose people, infer guilt or provide instructions for unlawful activity. Mention useful authoritative source organisations or standards where appropriate, without implying endorsement of CRIMIVEX Academy.';

  try {
    const answer = await generateGeminiText(prompt);
    return res.status(200).json({ answer });
  } catch (error) {
    if (error instanceof GeminiNotConfiguredError) {
      return res.status(503).json({ error: 'AI service is currently disabled or not configured. The learning interface remains available without AI.' });
    }
    console.error('CRIMIVEX AI tutor request failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(502).json({ error: 'The AI service could not complete this learning response. Please try again later.' });
  }
}
