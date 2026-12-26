-- Initial infrastructure setup register. Metadata only; never store credentials here.
CREATE TABLE IF NOT EXISTS public.academy_infrastructure_services (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 service_name text NOT NULL CHECK(length(service_name) BETWEEN 2 AND 120),
 provider text NOT NULL CHECK(length(provider) BETWEEN 2 AND 120),
 category text NOT NULL CHECK(category IN ('accounts','email','domain_dns','https_ssl','hosting','github','database','storage','api_integration','monitoring','other')),
 service_url text CHECK(service_url IS NULL OR service_url LIKE 'https://%'),
 project_name text,
 setup_status text NOT NULL DEFAULT 'not_started' CHECK(setup_status IN ('not_started','in_progress','needs_user_action','configured','verified','blocked')),
 setup_notes text,next_action text,owner_user_id text NOT NULL,last_verified_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_academy_infrastructure_owner ON public.academy_infrastructure_services(owner_user_id,updated_at DESC);
CREATE TABLE IF NOT EXISTS public.academy_infrastructure_audit (
 id bigserial PRIMARY KEY,service_id uuid REFERENCES public.academy_infrastructure_services(id) ON DELETE SET NULL,
 actor_user_id text NOT NULL,action text NOT NULL,metadata jsonb NOT NULL DEFAULT '{}'::jsonb,created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_academy_infrastructure_audit_service ON public.academy_infrastructure_audit(service_id,created_at DESC);
COMMENT ON TABLE public.academy_infrastructure_services IS 'Admin-only infrastructure setup metadata; no credentials or secrets stored.';
