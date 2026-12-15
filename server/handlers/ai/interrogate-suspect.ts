import { boundedText, generateGeminiText, GeminiNotConfiguredError, setPrivateJsonHeaders } from '../../../lib/gemini';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const suspectName = boundedText(body.suspectName, 100, 'Training Example A');
  const suspectRole = boundedText(body.suspectRole, 180, 'Fictional training participant');
  const caseContext = boundedText(body.caseContext, 2500, 'Synthetic educational scenario');
  const cadetQuestion = boundedText(body.cadetQuestion, 1200);
  const chatHistory = Array.isArray(body.chatHistory)
    ? body.chatHistory.slice(-12).map((item: any) => ({
        role: item?.role === 'cadet' ? 'Learner' : 'Fictional role-play character',
        content: boundedText(item?.content, 1000)
      })).filter((item: any) => item.content)
    : [];

  if (!cadetQuestion) return res.status(400).json({ error: 'Enter a question for the fictional role-play.' });

  const prompt = `You are generating a fictional educational interview role-play for CRIMIVEX Academy.
Character: ${suspectName} (${suspectRole})
Synthetic scenario context: ${caseContext}
Recent dialogue: ${JSON.stringify(chatHistory)}
Learner question: ${cadetQuestion}

Respond in character in 2–4 concise sentences, while remaining suitable for an ethical, non-coercive learning exercise. This is fiction. Do not claim or imply that you can detect deception, determine truthfulness, infer guilt, measure stress, read micro-expressions, assess credibility or establish facts about a real person. Do not generate any deception score, stress score or psychological diagnosis. If asked for such an assessment, explain that text role-play cannot provide it. Encourage respectful, lawful, non-leading questions and protection of rights.`;

  try {
    const reply = await generateGeminiText(prompt);
    return res.status(200).json({ reply });
  } catch (error) {
    if (error instanceof GeminiNotConfiguredError) {
      return res.status(503).json({ error: 'AI service is currently disabled or not configured. The learning interface remains available without AI.' });
    }
    console.error('CRIMIVEX AI role-play request failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(502).json({ error: 'The AI service could not complete this role-play. Please try again later.' });
  }
}
