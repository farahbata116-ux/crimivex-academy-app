-- CRIMIVEX Academy learner identity, role and progress schema.
-- Additive migration. Apply first to the isolated preview/audit branch.
-- Authentication identities are owned by Neon Managed Auth in neon_auth.

CREATE TABLE IF NOT EXISTS public.academy_user_roles (
  user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'student'
    CHECK (role IN ('student','instructor','examiner','lab_technician','administrator')),
  assigned_by uuid REFERENCES neon_auth."user"(id) ON DELETE SET NULL,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  reason text
);

CREATE TABLE IF NOT EXISTS public.academy_profiles (
  user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  display_name text NOT NULL CHECK (char_length(display_name) BETWEEN 2 AND 120),
  badge_number text NOT NULL UNIQUE,
  financial_status text NOT NULL DEFAULT 'Standard Cadet'
    CHECK (financial_status IN ('Standard Cadet','Orphan Student','Person with Disability (PWD)','Financially Disadvantaged')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.academy_enrolments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  course_id text NOT NULL,
  status text NOT NULL DEFAULT 'enrolled'
    CHECK (status IN ('requested','enrolled','completed','withdrawn')),
  enrolment_type text NOT NULL DEFAULT 'free'
    CHECK (enrolment_type IN ('free','paid','financial_aid')),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.academy_lesson_progress (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  course_id text NOT NULL,
  lesson_id text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now(),
  xp_awarded integer NOT NULL DEFAULT 0 CHECK (xp_awarded BETWEEN 0 AND 150),
  UNIQUE (user_id, course_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS public.academy_assessment_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  course_id text NOT NULL,
  assessment_id text NOT NULL,
  score_percent numeric(5,2) NOT NULL CHECK (score_percent BETWEEN 0 AND 100),
  passed boolean NOT NULL,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.academy_role_audit (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  target_user_id uuid NOT NULL REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  actor_user_id uuid REFERENCES neon_auth."user"(id) ON DELETE SET NULL,
  previous_role text,
  new_role text NOT NULL
    CHECK (new_role IN ('student','instructor','examiner','lab_technician','administrator')),
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS academy_enrolments_user_status_idx
  ON public.academy_enrolments (user_id, status);
CREATE INDEX IF NOT EXISTS academy_lesson_progress_user_course_idx
  ON public.academy_lesson_progress (user_id, course_id);
CREATE INDEX IF NOT EXISTS academy_assessment_attempts_user_course_idx
  ON public.academy_assessment_attempts (user_id, course_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS academy_role_audit_target_idx
  ON public.academy_role_audit (target_user_id, created_at DESC);
