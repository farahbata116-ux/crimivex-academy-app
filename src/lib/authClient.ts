import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";

export const authClient = createAuthClient(
  "https://ep-mute-resonance-bcl7c2jy.neonauth.c-16.us-east-1.aws.neon.tech/neondb/auth",
  { adapter: BetterAuthReactAdapter() }
);
