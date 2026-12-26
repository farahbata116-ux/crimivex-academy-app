CREATE TABLE IF NOT EXISTS public.academy_credential_vault (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), owner_user_id text NOT NULL,
 service_id uuid REFERENCES public.academy_infrastructure_services(id) ON DELETE SET NULL,
 label text NOT NULL CHECK(length(label) BETWEEN 2 AND 120), username text,
 secret_ciphertext text NOT NULL, nonce text NOT NULL, auth_tag text NOT NULL, key_fingerprint text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), last_rotated_at timestamptz
);
CREATE INDEX IF NOT EXISTS idx_academy_credential_vault_owner ON public.academy_credential_vault(owner_user_id,updated_at DESC);
CREATE TABLE IF NOT EXISTS public.academy_credential_vault_audit (
 id bigserial PRIMARY KEY, credential_id uuid REFERENCES public.academy_credential_vault(id) ON DELETE SET NULL,
 actor_user_id text NOT NULL, action text NOT NULL CHECK(action IN ('credential_created','secret_revealed','credential_rotated')),
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_academy_credential_vault_audit ON public.academy_credential_vault_audit(credential_id,created_at DESC);
COMMENT ON TABLE public.academy_credential_vault IS 'Administrator-only AES-256-GCM encrypted credentials. Master key is never stored in the database.';
