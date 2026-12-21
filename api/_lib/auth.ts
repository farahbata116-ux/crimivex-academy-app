let remoteKeys: any = null;

export interface AcademyAuthUser {
  id: string;
  email: string;
  name?: string;
}

export async function getAcademyAuthUser(req: any): Promise<AcademyAuthUser | null> {
  const header = typeof req.headers?.authorization === "string" ? req.headers.authorization : "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  const jwksUrl = process.env.NEON_AUTH_JWKS_URL;
  if (!match || !jwksUrl) return null;

  try {
    // Dynamic import keeps the helper loadable from the Express CommonJS fallback bundle.
    const { createRemoteJWKSet, jwtVerify } = await import("jose");
    if (!remoteKeys) remoteKeys = createRemoteJWKSet(new URL(jwksUrl));
    const { payload } = await jwtVerify(match[1], remoteKeys);
    if (typeof payload.sub !== "string" || typeof payload.email !== "string") return null;
    return {
      id: payload.sub,
      email: payload.email.toLowerCase(),
      name: typeof payload.name === "string" ? payload.name : undefined,
    };
  } catch {
    return null;
  }
}
