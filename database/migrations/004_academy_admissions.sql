-- CRIMIVEX Academy public admissions intake.
-- Apply first to the isolated preview branch; contains encrypted ID number only.
CREATE TABLE IF NOT EXISTS public.academy_admissions_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 160),
  id_number_ciphertext text NOT NULL,
  id_number_iv text NOT NULL,
  id_number_tag text NOT NULL,
  gender text NOT NULL CHECK (gender IN ('female','male','non_binary','prefer_not_to_say','other')),
  age smallint NOT NULL CHECK (age BETWEEN 16 AND 100),
  education_level text NOT NULL CHECK (education_level IN ('o_level','certificate','undergraduate','pre_graduate','graduate','postgraduate','other')),
  education_other text,
  email text NOT NULL,
  course_interest text,
  status text NOT NULL DEFAULT 'received' CHECK (status IN ('received','account_setup_required','enrolled','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS academy_admissions_email_idx ON public.academy_admissions_applications (lower(email));
CREATE INDEX IF NOT EXISTS academy_admissions_created_idx ON public.academy_admissions_applications (created_at DESC);
CREATE TABLE IF NOT EXISTS public.academy_admissions_notifications (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_id uuid NOT NULL REFERENCES public.academy_admissions_applications(id) ON DELETE CASCADE,
  recipient text NOT NULL,
  notification_type text NOT NULL CHECK (notification_type IN ('student_confirmation','administrator_alert')),
  provider text NOT NULL DEFAULT 'resend',
  provider_message_id text,
  delivery_status text NOT NULL DEFAULT 'pending' CHECK (delivery_status IN ('pending','sent','failed')),
  error_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz
);
CREATE INDEX IF NOT EXISTS academy_admissions_notifications_retry_idx
  ON public.academy_admissions_notifications (delivery_status, created_at)
  WHERE delivery_status IN ('pending','failed');
