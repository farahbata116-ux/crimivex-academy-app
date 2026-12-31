CREATE TABLE IF NOT EXISTS public.academy_enrollment_audit (
  audit_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id uuid NOT NULL REFERENCES public.student_enrollments(enrollment_id) ON DELETE RESTRICT,
  actor_user_id uuid NOT NULL REFERENCES public.academy_profiles(user_id) ON DELETE RESTRICT,
  previous_status text NOT NULL,
  new_status text NOT NULL,
  verification_type text NOT NULL,
  approval_note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT academy_enrollment_audit_verification_check CHECK (
    verification_type IN ('offline_payment_verified', 'financial_aid_awarded', 'free_promotion_approved')
  )
);
