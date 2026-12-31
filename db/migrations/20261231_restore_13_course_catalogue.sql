-- Restore the seven preserved CRIMIVEX course catalogue entries from the Academy's
-- historical 13-course curriculum. They remain drafts until complete lessons and
-- academic review are finished. Existing course rows and their statuses are untouched.
INSERT INTO public.course_catalog
  (course_id, title, course_status, tuition_fee_kes, certificate_fee_kes, metadata)
VALUES
  ('CRIM-203', 'Criminal Law, Evidence and Courtroom Practice', 'draft', 3000, 2000,
   jsonb_build_object('category','Criminal Law & Legal Ethics','level','Intermediate Field','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development')),
  ('CSI-202', 'Forensic Photography and Scene Documentation', 'draft', 3000, 2000,
   jsonb_build_object('category','Crime Scene Investigation (CSI)','level','Intermediate Field','duration','6 Weeks','durationHours',24,'totalModules',6,'contentStatus','in_development')),
  ('FOR-402', 'Forensic Biology, DNA and Serology', 'draft', 3000, 2000,
   jsonb_build_object('category','Forensic Chemistry & DNA','level','Senior Specialist','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development')),
  ('FOR-403', 'Forensic Chemistry and Toxicology', 'draft', 3000, 2000,
   jsonb_build_object('category','Forensic Chemistry & DNA','level','Senior Specialist','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development')),
  ('PSY-301', 'Criminal Psychology and Behavioural Analysis', 'draft', 3000, 2000,
   jsonb_build_object('category','Criminal Psychology & Profiling','level','Intermediate Field','duration','8 Weeks','durationHours',30,'totalModules',8,'contentStatus','in_development')),
  ('OSINT-401', 'Open-Source Intelligence and Digital Investigations', 'draft', 3000, 2000,
   jsonb_build_object('category','Cyber Forensics & OSINT','level','Senior Specialist','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development')),
  ('FIN-401', 'Financial Crime, Fraud and Anti-Money Laundering', 'draft', 3000, 2000,
   jsonb_build_object('category','Criminology & Criminal Justice','level','Senior Specialist','duration','8 Weeks','durationHours',32,'totalModules',8,'contentStatus','in_development'))
ON CONFLICT (course_id) DO NOTHING;
