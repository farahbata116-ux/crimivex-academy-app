-- CRIMIVEX Academy: account-linked admission pathways.
-- Additive only: preserves existing sponsorship and enrolment records.
CREATE TABLE IF NOT EXISTS public.academy_admission_applications (
  application_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.academy_profiles(user_id) ON DELETE RESTRICT,
  course_id text NOT NULL REFERENCES public.course_catalog(course_id) ON DELETE RESTRICT,
  pathway text NOT NULL CHECK (pathway IN ('standard','financial_aid','disability_support')),
  status text NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted','under_review','more_information_required','approved','declined','waitlisted','withdrawn')),
  payment_status text NOT NULL DEFAULT 'not_required'
    CHECK (payment_status IN ('not_required','unpaid','pending_verification','verified','refunded')),
  aid_award_type text NOT NULL DEFAULT 'none'
    CHECK (aid_award_type IN ('none','full','partial')),
  campaign_code text CHECK (campaign_code IS NULL OR campaign_code = 'CRIMIDEC26'),
  approved_tuition_fee_kes integer CHECK (approved_tuition_fee_kes IS NULL OR approved_tuition_fee_kes >= 0),
  approved_certificate_fee_kes integer CHECK (approved_certificate_fee_kes IS NULL OR approved_certificate_fee_kes >= 0),
  supporting_authority text,
  supporting_letter_reference text,
  applicant_statement text,
  accommodation_request text,
  review_note text,
  reviewed_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    (pathway = 'standard' AND payment_status IN ('unpaid','pending_verification','verified','refunded'))
    OR (pathway IN ('financial_aid','disability_support') AND payment_status = 'not_required')
  ),
  CHECK (
    (pathway = 'standard' AND aid_award_type = 'none')
    OR (pathway = 'financial_aid' AND aid_award_type IN ('none','full','partial'))
    OR (pathway = 'disability_support' AND aid_award_type IN ('none','full'))
  ),
  CHECK (supporting_authority IS NULL OR length(supporting_authority) <= 120),
  CHECK (supporting_letter_reference IS NULL OR length(supporting_letter_reference) <= 160),
  CHECK (applicant_statement IS NULL OR length(applicant_statement) <= 3000),
  CHECK (accommodation_request IS NULL OR length(accommodation_request) <= 1500),
  CHECK (review_note IS NULL OR length(review_note) <= 2000)
);

CREATE INDEX IF NOT EXISTS academy_admissions_user_idx
  ON public.academy_admission_applications(user_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS academy_admissions_review_idx
  ON public.academy_admission_applications(status, submitted_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS academy_admissions_one_open_per_course_idx
  ON public.academy_admission_applications(user_id, course_id)
  WHERE status IN ('submitted','under_review','more_information_required','waitlisted');

CREATE TABLE IF NOT EXISTS public.academy_admission_audit (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_id uuid NOT NULL REFERENCES public.academy_admission_applications(application_id) ON DELETE RESTRICT,
  actor_user_id uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  actor_type text NOT NULL CHECK (actor_type IN ('applicant','administrator','system')),
  action text NOT NULL,
  previous_status text,
  new_status text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS academy_admission_audit_app_idx
  ON public.academy_admission_audit(application_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.crimivex_reject_admission_audit_mutation()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'CRIMIVEX admission audit records are append-only';
END;
$$;
DROP TRIGGER IF EXISTS academy_admission_audit_no_mutation ON public.academy_admission_audit;
CREATE TRIGGER academy_admission_audit_no_mutation
BEFORE UPDATE OR DELETE ON public.academy_admission_audit
FOR EACH ROW EXECUTE FUNCTION public.crimivex_reject_admission_audit_mutation();

-- CRIMIDEC26 campaign award cap is enforced independently of application submission.
CREATE TABLE IF NOT EXISTS public.academy_campaign_awards (
  campaign_code text NOT NULL CHECK (campaign_code = 'CRIMIDEC26'),
  slot_number integer NOT NULL CHECK (slot_number BETWEEN 1 AND 10),
  application_id uuid UNIQUE REFERENCES public.academy_admission_applications(application_id) ON DELETE RESTRICT,
  legacy_application_id uuid UNIQUE,
  awarded_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  awarded_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (campaign_code, slot_number),
  CHECK ((application_id IS NOT NULL) <> (legacy_application_id IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS academy_campaign_awards_app_idx
  ON public.academy_campaign_awards(application_id);
CREATE INDEX IF NOT EXISTS academy_campaign_awards_legacy_app_idx
  ON public.academy_campaign_awards(legacy_application_id);

-- Carry forward any existing CRIMIDEC26 awards so the ten-place cap is shared
-- between the legacy sponsorship review and the new account-linked admissions flow.
DO $$
BEGIN
  IF to_regclass('public.sponsorship_awards') IS NOT NULL THEN
    INSERT INTO public.academy_campaign_awards
      (campaign_code, slot_number, legacy_application_id, awarded_at)
    SELECT 'CRIMIDEC26', sa.slot_number, sa.application_id, sa.awarded_at
    FROM public.sponsorship_awards sa
    WHERE sa.campaign_code = 'CRIMIDEC26'
    ON CONFLICT (campaign_code, slot_number) DO NOTHING;
  END IF;
END;
$$;
