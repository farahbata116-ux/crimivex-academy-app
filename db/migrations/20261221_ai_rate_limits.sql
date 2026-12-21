-- Shared rate limiting for public VERITAS AI endpoints.
-- Stores only an HMAC of the client IP, never the raw address.
CREATE TABLE IF NOT EXISTS public.ai_rate_limits (
  key_hash TEXT PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS ai_rate_limits_updated_at_idx
  ON public.ai_rate_limits (updated_at);

COMMENT ON TABLE public.ai_rate_limits IS
  'Server-side VERITAS AI rate limits. key_hash is an HMAC, not a raw IP address.';

REVOKE ALL ON TABLE public.ai_rate_limits FROM PUBLIC;
