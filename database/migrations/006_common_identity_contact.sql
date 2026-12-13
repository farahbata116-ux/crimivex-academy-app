-- CRIMIVEX Academy: common identity/contact intake for every applicant category.
-- Existing records are preserved; NOT VALID checks enforce these requirements on new/updated rows.
ALTER TABLE public.academy_admissions_applications
  ADD COLUMN IF NOT EXISTS country text,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS document_type text,
  ADD COLUMN IF NOT EXISTS document_issuing_country text;

ALTER TABLE public.academy_admissions_applications
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_type_fields_check,
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_common_identity_check;

ALTER TABLE public.academy_admissions_applications
  ADD CONSTRAINT academy_admissions_applications_common_identity_check
  CHECK (
    country IS NOT NULL AND char_length(country) BETWEEN 2 AND 100
    AND phone IS NOT NULL AND phone ~ '^\+[1-9][0-9]{7,14}$'
    AND document_type IS NOT NULL AND document_type IN ('national_id','passport','other_government_id')
    AND document_issuing_country IS NOT NULL AND char_length(document_issuing_country) BETWEEN 2 AND 100
    AND id_number_ciphertext IS NOT NULL AND id_number_iv IS NOT NULL AND id_number_tag IS NOT NULL
    AND (applicant_type <> 'student' OR (gender IS NOT NULL AND age IS NOT NULL AND education_level IS NOT NULL))
  ) NOT VALID;

ALTER TABLE public.academy_admissions_notifications
  DROP CONSTRAINT IF EXISTS academy_admissions_notifications_notification_type_check;

ALTER TABLE public.academy_admissions_notifications
  ADD CONSTRAINT academy_admissions_notifications_notification_type_check
  CHECK (notification_type IN ('student_confirmation','applicant_confirmation','administrator_alert'));

CREATE INDEX IF NOT EXISTS academy_admissions_country_created_idx
  ON public.academy_admissions_applications (country, created_at DESC);
