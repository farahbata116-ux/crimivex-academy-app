-- Course 13 reconciliation: replace the un-enrolled PSY-301 catalogue slot
-- with the previously approved Foundations of Forensic Ethics curriculum.
-- Keep the record in draft until the Founder completes the course_13_alignment gate.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.student_enrollments WHERE course_id = 'PSY-301') THEN
    RAISE EXCEPTION 'Cannot remap PSY-301: learner enrolments exist';
  END IF;
  IF EXISTS (SELECT 1 FROM public.course_catalog WHERE course_id = 'ETH-101') THEN
    RAISE EXCEPTION 'Cannot remap PSY-301: ETH-101 already exists';
  END IF;
  UPDATE public.course_catalog
  SET course_id = 'ETH-101',
      title = 'Foundations of Forensic Ethics',
      course_status = 'draft',
      metadata = metadata || jsonb_build_object(
        'category', 'Criminal Law & Legal Ethics',
        'level', 'Cadet Fundamentals',
        'duration', '8 Weeks',
        'durationHours', 28,
        'totalModules', 8,
        'totalLessons', 8,
        'contentStatus', 'staged_review',
        'curriculumVersion', '1.0',
        'replacesCourseId', 'PSY-301',
        'publicationNote', 'Staged pending Founder course 13 alignment approval'
      ),
      updated_at = now()
  WHERE course_id = 'PSY-301';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'PSY-301 catalogue row not found; no course remapping performed';
  END IF;
END $$;
