CREATE TABLE IF NOT EXISTS public.academy_unit_resources (
  course_id text NOT NULL,
  lesson_id text NOT NULL,
  pdf_url text,
  pdf_version text,
  video_url text,
  video_title text,
  tutor_name text,
  tutor_title text,
  transcript text,
  video_chapters jsonb NOT NULL DEFAULT '[]'::jsonb,
  resource_status text NOT NULL DEFAULT 'draft' CHECK (resource_status IN ('draft', 'published')),
  updated_by text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (course_id, lesson_id),
  CHECK (pdf_url IS NULL OR pdf_url LIKE 'https://%'),
  CHECK (video_url IS NULL OR video_url LIKE 'https://%'),
  CHECK (jsonb_typeof(video_chapters) = 'array')
);

CREATE INDEX IF NOT EXISTS idx_academy_unit_resources_published
  ON public.academy_unit_resources (resource_status, course_id, lesson_id);

COMMENT ON TABLE public.academy_unit_resources IS
  'Versioned unit PDF and tutor-video metadata. Only administrator-approved resources are visible to students.';
