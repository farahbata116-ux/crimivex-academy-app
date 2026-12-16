-- Extend admissions intake to all CRIMIVEX community application types.
ALTER TABLE public.academy_admissions_applications
  ADD COLUMN IF NOT EXISTS applicant_type text NOT NULL DEFAULT 'student',
  ADD COLUMN IF NOT EXISTS interest_area text,
  ADD COLUMN IF NOT EXISTS skills_experience text,
  ADD COLUMN IF NOT EXISTS availability text,
  ADD COLUMN IF NOT EXISTS message text,
  ADD COLUMN IF NOT EXISTS support_type text;

ALTER TABLE public.academy_admissions_applications
  ALTER COLUMN id_number_ciphertext DROP NOT NULL,
  ALTER COLUMN id_number_iv DROP NOT NULL,
  ALTER COLUMN id_number_tag DROP NOT NULL,
  ALTER COLUMN gender DROP NOT NULL,
  ALTER COLUMN age DROP NOT NULL,
  ALTER COLUMN education_level DROP NOT NULL;

ALTER TABLE public.academy_admissions_applications
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_gender_check,
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_age_check,
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_education_level_check,
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_status_check,
  DROP CONSTRAINT IF EXISTS academy_admissions_applications_applicant_type_check;

ALTER TABLE public.academy_admissions_applications
  ADD CONSTRAINT academy_admissions_applications_applicant_type_check
    CHECK (applicant_type IN ('student','administration','volunteer','guest','wellwisher')),
  ADD CONSTRAINT academy_admissions_applications_gender_check
    CHECK (gender IS NULL OR gender IN ('female','male','non_binary','prefer_not_to_say','other')),
  ADD CONSTRAINT academy_admissions_applications_age_check
    CHECK (age IS NULL OR age BETWEEN 16 AND 100),
  ADD CONSTRAINT academy_admissions_applications_education_level_check
    CHECK (education_level IS NULL OR education_level IN ('o_level','certificate','undergraduate','pre_graduate','graduate','postgraduate','other')),
  ADD CONSTRAINT academy_admissions_applications_type_fields_check CHECK (
    (applicant_type = 'student' AND id_number_ciphertext IS NOT NULL AND id_number_iv IS NOT NULL AND id_number_tag IS NOT NULL AND gender IS NOT NULL AND age IS NOT NULL AND education_level IS NOT NULL)
    OR
    (applicant_type <> 'student' AND id_number_ciphertext IS NULL AND id_number_iv IS NULL AND id_number_tag IS NULL)
  );
CREATE INDEX IF NOT EXISTS academy_admissions_type_created_idx
  ON public.academy_admissions_applications (applicant_type, created_at DESC);
