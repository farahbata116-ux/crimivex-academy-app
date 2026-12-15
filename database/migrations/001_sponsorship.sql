-- CRIMIVEX Academy sponsorship foundation.
-- Apply to a NEW or verified backup-backed database only. Never run blindly on production.
CREATE TABLE IF NOT EXISTS public.sponsorship_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_reference text NOT NULL UNIQUE,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) <= 254),
  phone text,
  financial_status text NOT NULL CHECK (financial_status IN (
    'Standard Cadet', 'Orphan Student', 'Person with Disability (PWD)', 'Financially Disadvantaged'
  )),
  promo_code text,
  supporting_document_type text,
  supporting_document_name text,
  applicant_consent boolean NOT NULL DEFAULT false CHECK (applicant_consent = true),
  eligibility_notes text,
  status text NOT NULL DEFAULT 'pending_review' CHECK (status IN (
    'pending_review', 'under_review', 'approved', 'rejected', 'waitlisted'
  )),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sponsorship_applications_created_at_idx
  ON public.sponsorship_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS sponsorship_applications_status_idx
  ON public.sponsorship_applications (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.sponsorship_awards (
  slot_number integer PRIMARY KEY CHECK (slot_number BETWEEN 1 AND 10),
  application_id uuid NOT NULL UNIQUE REFERENCES public.sponsorship_applications(id),
  campaign_code text NOT NULL,
  awarded_by text NOT NULL,
  awarded_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.application_audit_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_id uuid NOT NULL REFERENCES public.sponsorship_applications(id),
  actor_email text NOT NULL,
  action text NOT NULL,
  previous_status text,
  new_status text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS application_audit_log_application_idx
  ON public.application_audit_log (application_id, created_at DESC);
