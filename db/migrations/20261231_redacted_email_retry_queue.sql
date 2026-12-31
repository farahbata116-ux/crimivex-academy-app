-- Redacted retryable outbox for Academy support notifications.
-- The raw recipient remains in the protected support ticket row; the outbox stores
-- only a redacted address and a ticket reference, never passwords, keys or grades.
CREATE TABLE IF NOT EXISTS public.academy_email_outbox (
  outbox_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_reference text NOT NULL REFERENCES public.academy_support_tickets(ticket_reference) ON DELETE RESTRICT,
  recipient_redacted text NOT NULL,
  template_key text NOT NULL,
  subject text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'pending',
  attempt_count integer NOT NULL DEFAULT 0,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  last_error_redacted text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz,
  CONSTRAINT academy_email_outbox_status_check CHECK (status IN ('pending', 'processing', 'sent', 'failed')),
  CONSTRAINT academy_email_outbox_attempt_count_check CHECK (attempt_count BETWEEN 0 AND 5)
);
CREATE INDEX IF NOT EXISTS academy_email_outbox_due_idx
  ON public.academy_email_outbox (status, next_attempt_at, created_at);
