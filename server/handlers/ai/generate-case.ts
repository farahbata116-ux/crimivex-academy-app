import { boundedText, generateGeminiText, GeminiNotConfiguredError, setPrivateJsonHeaders } from '../../../lib/gemini';

export default async function handler(req: any, res: any) {
  setPrivateJsonHeaders(res);
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const track = boundedText(body.track, 100, 'Criminology and digital-evidence concepts');
  const allowedDifficulties = new Set(['Beginner', 'Intermediate', 'Advanced']);
  const requestedDifficulty = boundedText(body.difficulty, 30, 'Intermediate');
  const difficulty = allowedDifficulties.has(requestedDifficulty) ? requestedDifficulty : 'Intermediate';

  const prompt = [
    'Create one fictional, synthetic educational case study for CRIMIVEX Academy.',
    'Track: ' + track,
    'Difficulty: ' + difficulty,
    '',
    'The scenario must be entirely fictional. Do not use real names, real addresses, actual organisations, real case identifiers or current real incidents. Use fictional training locations only. Do not provide operational instructions for crime, unauthorised access, coercion, evidence tampering or unsafe forensic work. Do not imply that a character is guilty or that any evidence is real. The case must teach observation, uncertainty, lawful scope, evidence limitations and alternative explanations.',
    '',
    'Return only valid JSON with this structure:',
    '{',
    '  "title": "Fictional training case title",',
    '  "codename": "SIMULATION-01",',
    '  "track": "Training track",',
    '  "difficulty": "Beginner / Intermediate / Advanced",',
    '  "summary": "Short synthetic scenario summary",',
    '  "location": "Fictional training environment",',
    '  "timestamp": "Synthetic scenario date",',
    '  "victim": "Synthetic training environment or fictional organisation",',
    '  "suspects": [{"role": "Fictional role", "alibi": "Fictional statement", "keyQuote": "Fictional dialogue"}],',
    '  "evidence": [{"name": "Synthetic training item", "type": "Digital / Physical / Trace / Biological / Document", "description": "Synthetic observation only", "significance": "Explain the limitation and what cannot be concluded"}],',
    '  "forensicPuzzle": {"question": "Educational reasoning question", "options": ["Option A", "Option B", "Option C", "Option D"], "correctIndex": 0, "explanation": "Explain the educational answer and its limitations"}',
    '}'
  ].join('\n');

  try {
    const raw = await generateGeminiText(prompt, { responseMimeType: 'application/json' });
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.forensicPuzzle || !Array.isArray(parsed.forensicPuzzle.options)) {
      return res.status(502).json({ error: 'The AI returned an incomplete training case. Please try again.' });
    }

    const suspects = Array.isArray(parsed.suspects) ? parsed.suspects.slice(0, 5).map((item: any, index: number) => ({
      name: 'Fictional Participant ' + String.fromCharCode(65 + index),
      role: boundedText(item?.role, 160, 'Fictional scenario role'),
      alibi: boundedText(item?.alibi, 400, 'No statement supplied'),
      suspicionLevel: 'Unverified Lead',
      keyQuote: boundedText(item?.keyQuote, 300, '')
    })) : [];

    const evidence = Array.isArray(parsed.evidence) ? parsed.evidence.slice(0, 10).map((item: any, index: number) => ({
      id: 'SIM-EV-' + String(index + 1).padStart(2, '0'),
      name: boundedText(item?.name, 120, 'Synthetic training item ' + (index + 1)),
      type: boundedText(item?.type, 60, 'Document'),
      description: boundedText(item?.description, 700),
      significance: boundedText(item?.significance, 500),
      collectedBy: 'Training simulation',
      foundLocation: 'Synthetic training dataset',
      chainOfCustodyVerified: false
    })) : [];

    const options = parsed.forensicPuzzle.options.slice(0, 4).map((option: unknown) => boundedText(option, 300));
    if (options.length < 2) return res.status(502).json({ error: 'The AI returned incomplete answer options. Please try again.' });
    const proposedIndex = Number(parsed.forensicPuzzle.correctIndex);
    const correctIndex = Number.isInteger(proposedIndex) && proposedIndex >= 0 && proposedIndex < options.length ? proposedIndex : 0;

    const caseData = {
      id: 'SIM-CASE-' + Date.now(),
      title: boundedText(parsed.title, 160, 'Fictional Training Case'),
      codename: boundedText(parsed.codename, 80, 'SIMULATION'),
      track,
      difficulty,
      summary: boundedText(parsed.summary, 1200),
      location: 'Fictional training environment',
      timestamp: 'Synthetic scenario date',
      victim: 'Synthetic training environment',
      isFictional: true,
      suspects,
      evidence,
      forensicPuzzle: {
        question: boundedText(parsed.forensicPuzzle.question, 700),
        options,
        correctIndex,
        explanation: boundedText(parsed.forensicPuzzle.explanation, 1200)
      }
    };
    return res.status(200).json({ caseData });
  } catch (error) {
    if (error instanceof GeminiNotConfiguredError) {
      return res.status(503).json({ error: 'AI service is currently disabled or not configured. The learning interface remains available without AI.' });
    }
    console.error('CRIMIVEX AI case-generation request failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(502).json({ error: 'The AI service could not generate a training case. Please try again later.' });
  }
}
