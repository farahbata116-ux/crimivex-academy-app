/** Dependency-free HTTP helpers shared by serverless API handlers. */
export function setPrivateJsonHeaders(res: any): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}
