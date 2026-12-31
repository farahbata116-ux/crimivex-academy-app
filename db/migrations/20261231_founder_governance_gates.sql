-- Founder-controlled release gates. Every gate is seeded locked and remains
-- disabled until the configured Founder explicitly approves it with a reason.
CREATE TABLE IF NOT EXISTS public.academy_governance_gates (
  gate_key text PRIMARY KEY,
  label text NOT NULL,
  description text NOT NULL,
  enabled boolean NOT NULL DEFAULT false,
  approval_note text,
  approved_by text,
  approved_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT academy_governance_approval_check CHECK (
    enabled = false OR (
      approval_note IS NOT NULL
      AND length(trim(approval_note)) >= 10
      AND approved_by IS NOT NULL
      AND approved_at IS NOT NULL
    )
  )
);

CREATE TABLE IF NOT EXISTS public.academy_governance_audit (
  audit_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gate_key text NOT NULL REFERENCES public.academy_governance_gates(gate_key) ON DELETE RESTRICT,
  actor_user_id text NOT NULL,
  previous_enabled boolean NOT NULL,
  new_enabled boolean NOT NULL,
  approval_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.academy_governance_gates (gate_key, label, description, enabled)
VALUES
  ('wave1_human_recruitment', 'Wave 1 human staff recruitment', 'Controls the opening of Wave 1 recruitment and onboarding for human Academy staff.', false),
  ('non_admin_staff_invitations', 'Non-administrator staff invitations', 'Controls invitations for instructors, examiners and laboratory technicians.', false),
  ('student_ai_tutoring', 'Student AI tutoring', 'Controls access to student-facing VERITAS AI tutoring after server credentials and safety review are complete.', false),
  ('live_certificate_issuance', 'Live certificate issuance', 'Controls creation of genuine certificate records after completion rules and issuer controls are approved.', false),
  ('live_payment_processing', 'Live payment processing', 'Controls production payment processing. Preview payments remain disabled.', false),
  ('pass_threshold_80', '80% assessment pass threshold', 'Records the Founder formal approval of the Academy-wide 80% pass requirement.', false),
  ('course_13_alignment', 'Course 13 curriculum alignment', 'Records formal Founder approval of Course 13 scope, outcomes and assessments.', false),
  ('courses_07_11_alignment', 'Courses 07–11 curriculum alignment', 'Records formal Founder approval of Courses 07–11 scope, outcomes and assessments.', false)
ON CONFLICT (gate_key) DO NOTHING;
