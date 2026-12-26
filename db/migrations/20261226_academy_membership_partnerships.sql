-- CRIMIVEX Academy: verified membership, recognition and partnership records.
-- External membership IDs and badges are stored only when issued by the named organisation.
CREATE TABLE IF NOT EXISTS public.academy_affiliation_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  organisation_name text NOT NULL,
  organisation_type text NOT NULL DEFAULT 'other'
    CHECK (organisation_type IN ('professional_body','association','academic_institution','ngo','government','company','network','other')),
  record_type text NOT NULL
    CHECK (record_type IN ('membership','ambassador_appointment','fellowship','award','professional_affiliation','volunteer_appointment','other')),
  recognition_title text,
  recognition_grade text,
  membership_id text,
  issuer_reference text,
  status text NOT NULL DEFAULT 'pending_verification'
    CHECK (status IN ('pending_verification','approved','active','expired','suspended','revoked','declined','not_issued')),
  start_date date,
  end_date date,
  issued_date date,
  badge_status text NOT NULL DEFAULT 'not_issued'
    CHECK (badge_status IN ('not_issued','pending','issued','verified','expired','revoked')),
  badge_asset_ref text,
  certificate_status text NOT NULL DEFAULT 'not_issued'
    CHECK (certificate_status IN ('not_issued','pending','issued','verified','expired','revoked')),
  certificate_asset_ref text,
  issuer_verification_url text,
  evidence_asset_ref text,
  evidence_notes text,
  visibility text NOT NULL DEFAULT 'private'
    CHECK (visibility IN ('private','profile_only','public')),
  verified_by text,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date),
  CHECK (issuer_verification_url IS NULL OR issuer_verification_url LIKE 'https://%')
);

CREATE INDEX IF NOT EXISTS idx_academy_affiliations_user
  ON public.academy_affiliation_records (user_id, status, start_date DESC);
CREATE INDEX IF NOT EXISTS idx_academy_affiliations_public
  ON public.academy_affiliation_records (visibility, status, organisation_name);

CREATE TABLE IF NOT EXISTS public.academy_partnership_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_name text NOT NULL,
  organisation_type text NOT NULL DEFAULT 'other'
    CHECK (organisation_type IN ('university','professional_body','government','ngo','company','research_institute','school','other')),
  partnership_title text NOT NULL,
  scope_summary text NOT NULL,
  status text NOT NULL DEFAULT 'proposed'
    CHECK (status IN ('proposed','under_discussion','due_diligence','agreement_pending','active','paused','completed','terminated','declined')),
  start_date date,
  end_date date,
  agreement_asset_ref text,
  public_announcement_url text,
  permission_to_use_name boolean NOT NULL DEFAULT false,
  permission_to_use_logo boolean NOT NULL DEFAULT false,
  permission_to_publish_scope boolean NOT NULL DEFAULT false,
  evidence_notes text,
  visibility text NOT NULL DEFAULT 'private'
    CHECK (visibility IN ('private','public')),
  verified_by text,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date),
  CHECK (public_announcement_url IS NULL OR public_announcement_url LIKE 'https://%')
);

CREATE INDEX IF NOT EXISTS idx_academy_partnership_status
  ON public.academy_partnership_records (status, visibility, organisation_name);

COMMENT ON TABLE public.academy_affiliation_records IS
  'Verified external memberships, ambassador appointments, fellowships, awards and badges. Course certificates are stored separately.';
COMMENT ON TABLE public.academy_partnership_records IS
  'Documented institutional collaborations. A proposed or discussed partnership is never displayed as active.';
