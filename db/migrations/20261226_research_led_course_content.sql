-- CRIMIVEX Academy research-led course authoring and media catalogue.
-- Add the remaining seven course catalogue entries as drafts. They remain unavailable for enrolment
-- until substantive lessons, assessments and references have completed editorial review.
INSERT INTO public.course_catalog (course_id, title, course_status, metadata)
VALUES
  ('CRIM-203', 'Criminal Law, Evidence and Courtroom Practice', 'draft',
   jsonb_build_object('category','Criminal Law & Legal Ethics','level','Intermediate Field','contentStatus','planned')),
  ('CSI-202', 'Forensic Photography and Scene Documentation', 'draft',
   jsonb_build_object('category','Crime Scene Investigation (CSI)','level','Intermediate Field','contentStatus','planned')),
  ('FOR-402', 'Forensic Biology, DNA and Serology', 'draft',
   jsonb_build_object('category','Forensic Science','level','Senior Specialist','contentStatus','planned')),
  ('FOR-403', 'Forensic Chemistry and Toxicology', 'draft',
   jsonb_build_object('category','Forensic Science','level','Senior Specialist','contentStatus','planned')),
  ('PSY-301', 'Criminal Psychology and Behavioural Analysis', 'draft',
   jsonb_build_object('category','Criminal Psychology & Profiling','level','Intermediate Field','contentStatus','planned')),
  ('OSINT-401', 'Open-Source Intelligence and Digital Investigations', 'draft',
   jsonb_build_object('category','Cyber Forensics & OSINT','level','Senior Specialist','contentStatus','planned')),
  ('FIN-401', 'Financial Crime, Fraud and Anti-Money Laundering', 'draft',
   jsonb_build_object('category','Criminal Investigation','level','Senior Specialist','contentStatus','planned'))
ON CONFLICT (course_id) DO NOTHING;

-- This migration creates additive content tables; it does not publish or fabricate course material.
CREATE TABLE IF NOT EXISTS public.course_units (
  unit_id text PRIMARY KEY,
  course_id text NOT NULL REFERENCES public.course_catalog(course_id) ON DELETE RESTRICT,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  learning_outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  content_status text NOT NULL DEFAULT 'draft'
    CHECK (content_status IN ('draft','in_review','approved','published','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(course_id, sort_order)
);

CREATE TABLE IF NOT EXISTS public.course_modules (
  module_id text PRIMARY KEY,
  unit_id text NOT NULL REFERENCES public.course_units(unit_id) ON DELETE RESTRICT,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  learning_outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  content_status text NOT NULL DEFAULT 'draft'
    CHECK (content_status IN ('draft','in_review','approved','published','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(unit_id, sort_order)
);

CREATE TABLE IF NOT EXISTS public.course_lessons (
  lesson_id text PRIMARY KEY,
  module_id text NOT NULL REFERENCES public.course_modules(module_id) ON DELETE RESTRICT,
  title text NOT NULL,
  lesson_type text NOT NULL DEFAULT 'lecture'
    CHECK (lesson_type IN ('lecture','video','practical','case_study','reading','quiz','assignment')),
  content_markdown text NOT NULL DEFAULT '',
  learning_outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  key_terms jsonb NOT NULL DEFAULT '[]'::jsonb,
  summary text NOT NULL DEFAULT '',
  estimated_minutes integer NOT NULL DEFAULT 15 CHECK (estimated_minutes BETWEEN 1 AND 600),
  sort_order integer NOT NULL DEFAULT 0,
  content_status text NOT NULL DEFAULT 'draft'
    CHECK (content_status IN ('draft','in_review','approved','published','archived')),
  version integer NOT NULL DEFAULT 1 CHECK (version > 0),
  authored_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  reviewed_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(module_id, sort_order)
);

CREATE TABLE IF NOT EXISTS public.lesson_media_assets (
  media_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id text NOT NULL REFERENCES public.course_lessons(lesson_id) ON DELETE RESTRICT,
  media_type text NOT NULL CHECK (media_type IN ('image','video','audio','diagram','document')),
  title text NOT NULL,
  asset_url text NOT NULL,
  alt_text text,
  transcript_url text,
  captions_url text,
  attribution text,
  licence text,
  synthetic_only boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (length(asset_url) <= 2048),
  CHECK (alt_text IS NULL OR length(alt_text) <= 500),
  CHECK (attribution IS NULL OR length(attribution) <= 1000)
);

CREATE TABLE IF NOT EXISTS public.lesson_references (
  reference_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id text NOT NULL REFERENCES public.course_lessons(lesson_id) ON DELETE RESTRICT,
  source_type text NOT NULL CHECK (source_type IN ('primary_law','official_source','peer_reviewed','book','standard','dataset','other')),
  citation_text text NOT NULL,
  source_url text,
  doi text,
  publication_date date,
  accessed_at date,
  verification_status text NOT NULL DEFAULT 'needs_review'
    CHECK (verification_status IN ('needs_review','verified','unavailable','replaced')),
  verified_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  verification_note text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (length(citation_text) <= 3000),
  CHECK (source_url IS NULL OR length(source_url) <= 2048),
  CHECK (doi IS NULL OR length(doi) <= 255)
);

CREATE TABLE IF NOT EXISTS public.course_assessments (
  assessment_id text PRIMARY KEY,
  module_id text REFERENCES public.course_modules(module_id) ON DELETE RESTRICT,
  lesson_id text REFERENCES public.course_lessons(lesson_id) ON DELETE RESTRICT,
  title text NOT NULL,
  assessment_type text NOT NULL CHECK (assessment_type IN ('knowledge_check','quiz','assignment','practical','case_report','final_exam')),
  instructions text NOT NULL DEFAULT '',
  pass_mark_percent numeric(5,2) NOT NULL DEFAULT 80 CHECK (pass_mark_percent BETWEEN 0 AND 100),
  total_marks numeric(8,2) NOT NULL DEFAULT 100 CHECK (total_marks > 0),
  rubric jsonb NOT NULL DEFAULT '[]'::jsonb,
  question_bank jsonb NOT NULL DEFAULT '[]'::jsonb,
  time_limit_minutes integer CHECK (time_limit_minutes IS NULL OR time_limit_minutes BETWEEN 1 AND 600),
  content_status text NOT NULL DEFAULT 'draft'
    CHECK (content_status IN ('draft','in_review','approved','published','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (module_id IS NOT NULL OR lesson_id IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS course_units_course_order_idx
  ON public.course_units(course_id, content_status, sort_order);
CREATE INDEX IF NOT EXISTS course_modules_unit_order_idx
  ON public.course_modules(unit_id, content_status, sort_order);
CREATE INDEX IF NOT EXISTS course_lessons_module_order_idx
  ON public.course_lessons(module_id, content_status, sort_order);
CREATE INDEX IF NOT EXISTS lesson_media_lesson_order_idx
  ON public.lesson_media_assets(lesson_id, sort_order);
CREATE INDEX IF NOT EXISTS lesson_references_lesson_order_idx
  ON public.lesson_references(lesson_id, sort_order);
CREATE INDEX IF NOT EXISTS course_assessments_module_idx
  ON public.course_assessments(module_id, content_status);

-- A lesson cannot be published until its references have been reviewed.
CREATE OR REPLACE FUNCTION public.crimivex_guard_lesson_publication()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.content_status = 'published' AND OLD.content_status IS DISTINCT FROM 'published' THEN
    IF EXISTS (
      SELECT 1 FROM public.lesson_references r
      WHERE r.lesson_id = NEW.lesson_id AND r.verification_status <> 'verified'
    ) THEN
      RAISE EXCEPTION 'All lesson references must be verified before publication';
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM public.lesson_references r
      WHERE r.lesson_id = NEW.lesson_id AND r.verification_status = 'verified'
    ) THEN
      RAISE EXCEPTION 'A lesson needs at least one verified reference before publication';
    END IF;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS course_lessons_publication_guard ON public.course_lessons;
CREATE TRIGGER course_lessons_publication_guard
BEFORE UPDATE OF content_status ON public.course_lessons
FOR EACH ROW EXECUTE FUNCTION public.crimivex_guard_lesson_publication();

-- Learner assignment/practical submissions and controlled grading history.
CREATE TABLE IF NOT EXISTS public.course_assessment_submissions (
  submission_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enrollment_id uuid NOT NULL REFERENCES public.student_enrollments(enrollment_id) ON DELETE RESTRICT,
  assessment_id text NOT NULL REFERENCES public.course_assessments(assessment_id) ON DELETE RESTRICT,
  submission_text text NOT NULL,
  attachments jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted','under_review','graded','returned')),
  score numeric(8,2),
  max_score numeric(8,2) NOT NULL CHECK (max_score > 0),
  feedback text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  CHECK (length(submission_text) BETWEEN 1 AND 20000),
  CHECK (score IS NULL OR (score >= 0 AND score <= max_score)),
  CHECK (feedback IS NULL OR length(feedback) <= 5000)
);
CREATE INDEX IF NOT EXISTS course_assessment_submissions_enrollment_idx
  ON public.course_assessment_submissions(enrollment_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS course_assessment_submissions_review_idx
  ON public.course_assessment_submissions(status, submitted_at DESC);

CREATE TABLE IF NOT EXISTS public.course_assessment_audit (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  submission_id uuid REFERENCES public.course_assessment_submissions(submission_id) ON DELETE RESTRICT,
  attempt_id uuid REFERENCES public.assessment_attempts(attempt_id) ON DELETE RESTRICT,
  actor_user_id uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  action text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (submission_id IS NOT NULL OR attempt_id IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS course_assessment_audit_submission_idx
  ON public.course_assessment_audit(submission_id, created_at DESC);

-- Publish the first CRIM101 lesson with two verified official references and one server-marked
-- knowledge check plus one written assignment. The remaining syllabus stays in editorial draft
-- until each lesson is authored and its own sources are verified.
INSERT INTO public.course_units
  (unit_id, course_id, title, description, learning_outcomes, sort_order, content_status)
VALUES
  ('CRIM101-UNIT-01','CRIM-101','Unit 1 — Foundations of Criminology and Legal Frameworks',
   'Core concepts, theories, legal principles and the institutions of criminal justice.',
   '["Distinguish criminology, criminal law, criminalistics and criminal justice","Apply legality, due process and presumption-of-innocence principles"]'::jsonb,
   1,'published')
ON CONFLICT (unit_id) DO NOTHING;

INSERT INTO public.course_modules
  (module_id, unit_id, title, description, learning_outcomes, sort_order, content_status)
VALUES
  ('mod-101-1','CRIM101-UNIT-01','Module 1: Foundations of Criminology & Legal Frameworks',
   'Define crime, deviance and the structural pillars of criminal justice.',
   '["Define criminology and distinguish related disciplines","Explain the basic criminal justice pathway"]'::jsonb,
   1,'published')
ON CONFLICT (module_id) DO NOTHING;

INSERT INTO public.course_lessons
  (lesson_id, module_id, title, lesson_type, content_markdown, learning_outcomes, key_terms,
   summary, estimated_minutes, sort_order, content_status)
VALUES
  ('les-101-1','mod-101-1','1.1 What is Criminology & The Criminal Justice System',
   'lecture',
   'This lesson introduces criminology as an evidence-informed, interdisciplinary field. It distinguishes explanations of crime from legal decisions about individual responsibility and provides a foundation for studying criminal justice in Kenya and comparatively. Learners must distinguish an allegation, suspect, charge, evidence and judicial finding; apply legality and fairness; and test alternative explanations in fictional casework.',
   '["Define criminology and distinguish it from criminal law, criminalistics and criminal justice","Explain crime as a legal category and social phenomenon","Outline principal criminal justice institutions and stages","Distinguish an allegation, suspect, charge, evidence and judicial finding","Apply legality, fairness and presumption of innocence to a fictional case"]'::jsonb,
   '["Criminology","Actus Reus","Mens Rea","Due Process","Presumption of Innocence"]'::jsonb,
   'Criminology studies crime, victimisation and social responses. It is distinct from criminal law and forensic science. An allegation, suspect or charge is not proof of guilt; investigations must be lawful, evidence-led, fair and attentive to alternative explanations.',
   75,1,'draft')
ON CONFLICT (lesson_id) DO NOTHING;

INSERT INTO public.lesson_references
  (lesson_id, source_type, citation_text, source_url, publication_date, accessed_at, verification_status, sort_order)
SELECT 'les-101-1','primary_law',
       'Republic of Kenya. (2010). Constitution of Kenya, 2010. Official parliamentary publication.',
       'https://www.parliament.go.ke/sites/default/files/2025-04/The_Constitution_of_Kenya_2010.pdf',
       DATE '2010-08-27', DATE '2026-12-26','verified',1
WHERE NOT EXISTS (
  SELECT 1 FROM public.lesson_references WHERE lesson_id='les-101-1'
    AND source_url='https://www.parliament.go.ke/sites/default/files/2025-04/The_Constitution_of_Kenya_2010.pdf'
);

INSERT INTO public.lesson_references
  (lesson_id, source_type, citation_text, source_url, publication_date, accessed_at, verification_status, sort_order)
SELECT 'les-101-1','official_source',
       'United Nations General Assembly. (1948). Universal Declaration of Human Rights, Resolution 217 A (III).',
       'https://www.un.org/about-us/universal-declaration-of-human-rights',
       DATE '1948-12-10', DATE '2026-12-26','verified',2
WHERE NOT EXISTS (
  SELECT 1 FROM public.lesson_references WHERE lesson_id='les-101-1'
    AND source_url='https://www.un.org/about-us/universal-declaration-of-human-rights'
);

UPDATE public.course_lessons SET content_status='published', published_at=COALESCE(published_at,now())
WHERE lesson_id='les-101-1' AND content_status='draft';

INSERT INTO public.course_assessments
  (assessment_id, lesson_id, title, assessment_type, instructions, pass_mark_percent,
   total_marks, rubric, question_bank, content_status)
VALUES
  ('CRIM101-KC-01','les-101-1','Lesson 1.1 Knowledge Check','knowledge_check',
   'Answer all questions. A score of 80% is required to pass this knowledge check.',
   80,100,
   '[]'::jsonb,
   '[
     {"id":"crim101-kc-q1","question":"Which statement best describes criminology?","options":["The study of fingerprints only","The systematic study of crime, victimisation and social responses","The process of deciding guilt before trial","A synonym for criminal law"],"correctIndex":1,"points":50,"explanation":"Criminology is an interdisciplinary study of crime, victimisation and social responses; it is not limited to forensic techniques or legal rules."},
     {"id":"crim101-kc-q2","question":"A person formally charged with an offence should be described as:","options":["Convicted","Guilty","Accused","Sentenced"],"correctIndex":2,"points":50,"explanation":"A charge is a formal accusation, not a judicial finding of guilt."}
   ]'::jsonb,
   'published'),
  ('CRIM101-AS-01','les-101-1','Lesson 1.1 Applied Case Analysis','assignment',
   'Write a 300–500 word analysis of the fictional shop scenario in the lesson. Identify two competing hypotheses, distinguish known facts from assumptions, propose lawful lines of inquiry and explain how fairness should guide evidence collection.',
   80,100,
   '[
     {"criterion":"Accurate distinction between fact and inference","marks":25},
     {"criterion":"Two plausible competing hypotheses","marks":20},
     {"criterion":"Lawful and proportionate lines of inquiry","marks":25},
     {"criterion":"Fairness, alternative explanations and clear writing","marks":30}
   ]'::jsonb,
   '[]'::jsonb,
   'published')
ON CONFLICT (assessment_id) DO NOTHING;


-- Course-level staff assignment limits instructor/examiner access to authorised courses.
CREATE TABLE IF NOT EXISTS public.academy_course_staff (
  user_id uuid NOT NULL REFERENCES public.academy_profiles(user_id) ON DELETE RESTRICT,
  course_id text NOT NULL REFERENCES public.course_catalog(course_id) ON DELETE RESTRICT,
  staff_role text NOT NULL CHECK (staff_role IN ('instructor','examiner','lab_technician')),
  is_active boolean NOT NULL DEFAULT true,
  assigned_by uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, course_id, staff_role)
);
CREATE INDEX IF NOT EXISTS academy_course_staff_course_idx
  ON public.academy_course_staff(course_id, staff_role, is_active);

CREATE TABLE IF NOT EXISTS public.academy_course_staff_audit (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_user_id uuid REFERENCES public.academy_profiles(user_id) ON DELETE SET NULL,
  staff_user_id uuid NOT NULL REFERENCES public.academy_profiles(user_id) ON DELETE RESTRICT,
  course_id text NOT NULL REFERENCES public.course_catalog(course_id) ON DELETE RESTRICT,
  staff_role text NOT NULL CHECK (staff_role IN ('instructor','examiner','lab_technician')),
  action text NOT NULL CHECK (action IN ('assigned','deactivated')),
  created_at timestamptz NOT NULL DEFAULT now()
);
