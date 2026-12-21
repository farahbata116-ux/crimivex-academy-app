import { createAuthClient } from "@neon/auth";

const authUrl = import.meta.env.VITE_NEON_AUTH_URL;

// The app remains browseable if a local preview has not been configured yet.
export const authClient = authUrl ? createAuthClient(authUrl) : null;
