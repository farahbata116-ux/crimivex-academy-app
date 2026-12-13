-- Record the exact privacy/rules version accepted by each application.
ALTER TABLE public.academy_admissions_applications
  ADD COLUMN IF NOT EXISTS policy_version text,
  ADD COLUMN IF NOT EXISTS policy_accepted_at timestamptz;
