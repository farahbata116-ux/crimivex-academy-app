-- CRIMIVEX Academy student registration and application support desk.
CREATE TABLE IF NOT EXISTS public.academy_support_tickets (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 ticket_reference text NOT NULL UNIQUE,
 user_id text,
 contact_name text NOT NULL,
 contact_email text NOT NULL,
 category text NOT NULL CHECK(category IN ('registration','application','account_access','course_enrolment','financial_aid','payment','certificate','technical_error','other')),
 subject text NOT NULL,
 description text NOT NULL,
 access_token_hash text,
 status text NOT NULL DEFAULT 'open' CHECK(status IN ('open','under_review','waiting_for_student','resolved','closed')),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 resolved_at timestamptz
);
CREATE INDEX IF NOT EXISTS idx_academy_support_user ON public.academy_support_tickets(user_id,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_academy_support_email ON public.academy_support_tickets(contact_email,updated_at DESC);
CREATE TABLE IF NOT EXISTS public.academy_support_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 ticket_id uuid NOT NULL REFERENCES public.academy_support_tickets(id) ON DELETE CASCADE,
 sender_user_id text,
 sender_role text NOT NULL CHECK(sender_role IN ('applicant','student','instructor','administrator')),
 message text NOT NULL CHECK(length(message) BETWEEN 3 AND 5000),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_academy_support_messages_ticket ON public.academy_support_messages(ticket_id,created_at);
COMMENT ON TABLE public.academy_support_tickets IS 'Private learner and applicant support requests. Public lookup requires a random access code whose SHA-256 hash is stored.';
COMMENT ON COLUMN public.academy_support_tickets.access_token_hash IS 'Hash only; raw public ticket access codes are never stored.';
