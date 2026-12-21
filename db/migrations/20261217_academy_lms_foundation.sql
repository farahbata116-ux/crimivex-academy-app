-- CRIMIVEX Academy LMS foundation. Applied first to an isolated Neon preview branch.
CREATE TABLE IF NOT EXISTS public.academy_profiles (
  user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  display_name text NOT NULL,
  role text NOT NULL DEFAULT 'student'
    CHECK (role IN ('student','instructor','examiner','lab_technician','administrator')),
  badge_number text UNIQUE,
  phone text,
  account_status text NOT NULL DEFAULT 'active'
    CHECK (account_status IN ('active','suspended','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.course_catalog (
  course_id text PRIMARY KEY,
  title text NOT NULL,
  course_status text NOT NULL DEFAULT 'draft'
    CHECK (course_status IN ('draft','published','archived')),
  tuition_fee_kes integer NOT NULL DEFAULT 3000 CHECK (tuition_fee_kes >= 0),
  certificate_fee_kes integer NOT NULL DEFAULT 2000 CHECK (certificate_fee_kes >= 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);


-- Seed only course records already present in the Academy source catalogue.
-- CRIM-101 is published; the other five remain drafts until their lessons are authored and reviewed.
INSERT INTO public.course_catalog (course_id, title, course_status, tuition_fee_kes, certificate_fee_kes, metadata)
VALUES
  ('CRIM-101', 'CRIM101: Introduction to Criminology and Criminal Justice', 'published', 3000, 2000,
   jsonb_build_object('category','Criminology & Criminal Justice','level','Cadet Fundamentals','duration','8–12 Weeks','durationHours',36,'totalModules',10,'totalLessons',13,'quizCount',6,'contentStatus','published')),
  ('CSI-101', 'Crime Scene Investigation Fundamentals', 'draft', 3000, 2000,
   jsonb_build_object('category','Crime Scene Investigation (CSI)','level','Cadet Fundamentals','duration','6 Weeks','durationHours',24,'totalModules',8,'contentStatus','in_development')),
  ('CYBER-301', 'Cybersecurity Bootcamp', 'draft', 3000, 2000,
   jsonb_build_object('category','Cybersecurity Education','level','Intermediate Field','duration','10 Weeks','durationHours',40,'totalModules',10,'contentStatus','in_development')),
  ('CYBER-302', 'Threat Intelligence & Cyber Reconnaissance', 'draft', 3000, 2000,
   jsonb_build_object('category','Cybersecurity Education','level','Senior Specialist','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development')),
  ('FOR-401', 'Digital Forensics & Incident Response', 'draft', 3000, 2000,
   jsonb_build_object('category','Cyber Forensics & OSINT','level','Senior Specialist','duration','8 Weeks','durationHours',30,'totalModules',8,'contentStatus','in_development')),
  ('CRIM-202', 'Victimology & Support Systems', 'draft', 3000, 2000,
   jsonb_build_object('category','Criminology & Criminal Justice','level','Intermediate Field','duration','6 Weeks','durationHours',20,'totalModules',6,'contentStatus','in_development'))
ON CONFLICT (course_id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.student_enrollments (
  enrollment_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.academy_profiles(user_id) ON DELETE RESTRICT,
  course_id text NOT NULL REFERENCES public.course_catalog(course_id) ON DELETE RESTRICT,
  enrollment_status text NOT NULL DEFAULT 'pending'
    CHECK (enrollment_status IN ('pending','active','completed','withdrawn','suspended')),
  enrollment_type text NOT NULL DEFAULT 'standard'
    CHECK (enrollment_type IN ('standard','sponsored','financial_aid','free_promotion')),
  tuition_fee_kes integer NOT NULL DEFAULT 3000 CHECK (tuition_fee_kes >= 0),
  certificate_fee_kes integer NOT NULL DEFAULT 2000 CHECK (certificate_fee_kes >= 0),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  UNIQUE(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.lesson_progress (
  progress_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id uuid NOT NULL REFERENCES public.student_enrollments(enrollment_id) ON DELETE CASCADE,
  lesson_id text NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(enrollment_id, lesson_id),
  CHECK ((completed = false) OR completed_at IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS public.assessment_attempts (
  attempt_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id uuid NOT NULL REFERENCES public.student_enrollments(enrollment_id) ON DELETE RESTRICT,
  assessment_id text NOT NULL,
  score numeric(7,2) NOT NULL CHECK (score >= 0),
  max_score numeric(7,2) NOT NULL CHECK (max_score > 0),
  passed boolean NOT NULL,
  answers jsonb NOT NULL DEFAULT '[]'::jsonb,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  CHECK (score <= max_score)
);

CREATE TABLE IF NOT EXISTS public.certificate_registry (
  certificate_row_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id text NOT NULL UNIQUE,
  enrollment_id uuid NOT NULL UNIQUE REFERENCES public.student_enrollments(enrollment_id) ON DELETE RESTRICT,
  verification_hash char(64) NOT NULL UNIQUE,
  certificate_status text NOT NULL DEFAULT 'valid'
    CHECK (certificate_status IN ('valid','revoked')),
  grade text NOT NULL,
  issued_at timestamptz NOT NULL DEFAULT now(),
  issued_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  revoked_at timestamptz
);

CREATE TABLE IF NOT EXISTS public.evidence_ledger (
  ledger_sequence bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_reference text NOT NULL UNIQUE,
  record_type text NOT NULL,
  payload_sha256 char(64) NOT NULL CHECK (payload_sha256 ~ '^[0-9a-f]{64}$'),
  previous_entry_hash char(64),
  entry_hash char(64) NOT NULL UNIQUE CHECK (entry_hash ~ '^[0-9a-f]{64}$'),
  actor_user_id uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.academy_audit_log (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_user_id uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_reference text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS student_enrollments_user_idx ON public.student_enrollments(user_id);
CREATE INDEX IF NOT EXISTS student_enrollments_course_idx ON public.student_enrollments(course_id);
CREATE INDEX IF NOT EXISTS lesson_progress_enrollment_idx ON public.lesson_progress(enrollment_id);
CREATE INDEX IF NOT EXISTS assessment_attempts_enrollment_idx ON public.assessment_attempts(enrollment_id);
CREATE INDEX IF NOT EXISTS certificate_registry_status_idx ON public.certificate_registry(certificate_status);
CREATE INDEX IF NOT EXISTS evidence_ledger_created_idx ON public.evidence_ledger(created_at);
CREATE INDEX IF NOT EXISTS academy_audit_log_created_idx ON public.academy_audit_log(created_at);

CREATE OR REPLACE FUNCTION public.crimivex_reject_ledger_mutation()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'CRIMIVEX ledger and audit records are append-only';
END;
$$;

DROP TRIGGER IF EXISTS evidence_ledger_no_mutation ON public.evidence_ledger;
CREATE TRIGGER evidence_ledger_no_mutation
BEFORE UPDATE OR DELETE ON public.evidence_ledger
FOR EACH ROW EXECUTE FUNCTION public.crimivex_reject_ledger_mutation();

DROP TRIGGER IF EXISTS academy_audit_log_no_mutation ON public.academy_audit_log;
CREATE TRIGGER academy_audit_log_no_mutation
BEFORE UPDATE OR DELETE ON public.academy_audit_log
FOR EACH ROW EXECUTE FUNCTION public.crimivex_reject_ledger_mutation();

-- Role changes are recorded separately so privileged access changes remain auditable.
CREATE TABLE IF NOT EXISTS public.academy_role_audit (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  target_user_id uuid NOT NULL REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  actor_user_id uuid REFERENCES neon_auth."user"(id) ON DELETE SET NULL,
  previous_role text,
  new_role text NOT NULL
    CHECK (new_role IN ('student','instructor','examiner','lab_technician','administrator')),
  reason text NOT NULL DEFAULT 'Role updated',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS academy_role_audit_target_idx
  ON public.academy_role_audit(target_user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.crimivex_audit_academy_role_change()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  actor_id uuid;
  change_reason text;
BEGIN
  IF OLD.role IS DISTINCT FROM NEW.role THEN
    actor_id := NULLIF(current_setting('crimivex.actor_user_id', true), '')::uuid;
    change_reason := COALESCE(
      NULLIF(current_setting('crimivex.role_change_reason', true), ''),
      'Role updated'
    );
    INSERT INTO public.academy_role_audit
      (target_user_id, actor_user_id, previous_role, new_role, reason)
    VALUES
      (NEW.user_id, actor_id, OLD.role, NEW.role, change_reason);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS academy_profile_role_audit ON public.academy_profiles;
CREATE TRIGGER academy_profile_role_audit
AFTER UPDATE OF role ON public.academy_profiles
FOR EACH ROW
WHEN (OLD.role IS DISTINCT FROM NEW.role)
EXECUTE FUNCTION public.crimivex_audit_academy_role_change();

DROP TRIGGER IF EXISTS academy_role_audit_no_mutation ON public.academy_role_audit;
CREATE TRIGGER academy_role_audit_no_mutation
BEFORE UPDATE OR DELETE ON public.academy_role_audit
FOR EACH ROW EXECUTE FUNCTION public.crimivex_reject_ledger_mutation();

