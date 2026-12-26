CREATE TABLE IF NOT EXISTS public.academy_lab_submissions (
  submission_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  lab_id text NOT NULL,
  practical_number smallint NOT NULL CHECK (practical_number BETWEEN 1 AND 3),
  response_text text NOT NULL CHECK (char_length(response_text) BETWEEN 40 AND 12000),
  review_status text NOT NULL DEFAULT 'pending_review'
    CHECK (review_status IN ('pending_review', 'in_review', 'returned', 'assessed')),
  examiner_feedback text,
  score numeric(5,2) CHECK (score IS NULL OR (score >= 0 AND score <= 100)),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_academy_lab_submissions_user_date
  ON public.academy_lab_submissions (user_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_academy_lab_submissions_review
  ON public.academy_lab_submissions (review_status, submitted_at ASC);

COMMENT ON TABLE public.academy_lab_submissions IS
  'Student written submissions for fictional CRIMIVEX Academy virtual laboratory practicals; pending human examiner review.';
