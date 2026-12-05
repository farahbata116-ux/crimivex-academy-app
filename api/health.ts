export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return res.status(200).json({
    status: 'ok',
    service: 'CRIMIVEX Academy API',
    dependencies: 'not_checked',
    note: 'This endpoint confirms that the health route is responding; it does not test database, AI-provider, payment or other external services.'
  });
}
