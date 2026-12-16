-- CRIMIVEX Deploy control-plane schema (design migration only).
-- Apply only to a dedicated CRIMIVEX Deploy database/branch after review.
-- Never run this against the CRIMIVEX Academy production database.

CREATE SCHEMA IF NOT EXISTS crimivex_deploy;

CREATE TABLE IF NOT EXISTS crimivex_deploy.workspaces (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  owner_user_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.workspace_members (
  workspace_id uuid NOT NULL REFERENCES crimivex_deploy.workspaces(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  role text NOT NULL CHECK (role IN ('owner', 'admin', 'developer', 'viewer')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (workspace_id, user_id)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES crimivex_deploy.workspaces(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  repository_url text,
  provider text NOT NULL DEFAULT 'unconnected' CHECK (provider IN ('unconnected', 'github', 'gitlab', 'bitbucket')),
  repository_id text,
  production_branch text NOT NULL DEFAULT 'main',
  framework text NOT NULL DEFAULT 'auto',
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.deployments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES crimivex_deploy.workspaces(id) ON DELETE CASCADE,
  project_id uuid NOT NULL,
  environment text NOT NULL CHECK (environment IN ('preview', 'production')),
  status text NOT NULL CHECK (status IN ('queued', 'building', 'ready', 'failed', 'cancelled', 'rolled_back')),
  commit_sha text,
  deployment_url text,
  artifact_key text,
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  FOREIGN KEY (workspace_id, project_id)
    REFERENCES crimivex_deploy.projects(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (workspace_id, id)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.build_logs (
  id bigserial PRIMARY KEY,
  workspace_id uuid NOT NULL,
  deployment_id uuid NOT NULL,
  sequence_no bigint NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  severity text NOT NULL DEFAULT 'info' CHECK (severity IN ('debug', 'info', 'warning', 'error')),
  message text NOT NULL CHECK (length(message) <= 12000),
  FOREIGN KEY (workspace_id, deployment_id)
    REFERENCES crimivex_deploy.deployments(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (deployment_id, sequence_no)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.domains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  hostname text NOT NULL,
  verification_status text NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'failed')),
  tls_status text NOT NULL DEFAULT 'not_issued' CHECK (tls_status IN ('not_issued', 'pending', 'active', 'failed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (workspace_id, project_id)
    REFERENCES crimivex_deploy.projects(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (hostname),
  UNIQUE (workspace_id, id)
);

-- Ciphertext only: the encryption key must live outside Postgres in a managed
-- KMS/secret manager. Never return ciphertext or plaintext through browser APIs.
CREATE TABLE IF NOT EXISTS crimivex_deploy.environment_secrets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  environment text NOT NULL CHECK (environment IN ('preview', 'production')),
  variable_name text NOT NULL CHECK (variable_name ~ '^[A-Z_][A-Z0-9_]{0,127}$'),
  ciphertext bytea NOT NULL,
  nonce bytea NOT NULL,
  key_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (workspace_id, project_id)
    REFERENCES crimivex_deploy.projects(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (project_id, environment, variable_name)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.audit_events (
  id bigserial PRIMARY KEY,
  workspace_id uuid NOT NULL REFERENCES crimivex_deploy.workspaces(id) ON DELETE CASCADE,
  actor_user_id uuid,
  action text NOT NULL CHECK (length(action) BETWEEN 1 AND 120),
  target_type text NOT NULL CHECK (length(target_type) <= 80),
  target_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS projects_workspace_created_idx
  ON crimivex_deploy.projects (workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS deployments_project_created_idx
  ON crimivex_deploy.deployments (workspace_id, project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS build_logs_deployment_sequence_idx
  ON crimivex_deploy.build_logs (deployment_id, sequence_no);
CREATE INDEX IF NOT EXISTS audit_events_workspace_created_idx
  ON crimivex_deploy.audit_events (workspace_id, created_at DESC);

-- RLS identity contract: the trusted API layer must set this transaction-local
-- value from a verified session/JWT. Never accept it from an untrusted browser field.
CREATE OR REPLACE FUNCTION crimivex_deploy.current_user_id()
RETURNS uuid
LANGUAGE sql STABLE
AS $$
  SELECT NULLIF(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;

CREATE OR REPLACE FUNCTION crimivex_deploy.is_workspace_member(target_workspace_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, crimivex_deploy
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspace_members m
    WHERE m.workspace_id = target_workspace_id
      AND m.user_id = crimivex_deploy.current_user_id()
  )
  OR EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspaces w
    WHERE w.id = target_workspace_id
      AND w.owner_user_id = crimivex_deploy.current_user_id()
  )
$function$;

CREATE OR REPLACE FUNCTION crimivex_deploy.is_workspace_admin(target_workspace_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, crimivex_deploy
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspace_members m
    WHERE m.workspace_id = target_workspace_id
      AND m.user_id = crimivex_deploy.current_user_id()
      AND m.role IN ('owner', 'admin')
  )
  OR EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspaces w
    WHERE w.id = target_workspace_id
      AND w.owner_user_id = crimivex_deploy.current_user_id()
  )
$function$;

CREATE OR REPLACE FUNCTION crimivex_deploy.is_workspace_editor(target_workspace_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, crimivex_deploy
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspace_members m
    WHERE m.workspace_id = target_workspace_id
      AND m.user_id = crimivex_deploy.current_user_id()
      AND m.role IN ('owner', 'admin', 'developer')
  )
  OR EXISTS (
    SELECT 1
    FROM crimivex_deploy.workspaces w
    WHERE w.id = target_workspace_id
      AND w.owner_user_id = crimivex_deploy.current_user_id()
  )
$function$;

ALTER TABLE crimivex_deploy.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.deployments ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.build_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.environment_secrets ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.audit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY workspace_member_read ON crimivex_deploy.workspaces
  FOR SELECT USING (owner_user_id = crimivex_deploy.current_user_id()
    OR crimivex_deploy.is_workspace_member(id));
CREATE POLICY workspace_owner_manage ON crimivex_deploy.workspaces
  FOR ALL USING (owner_user_id = crimivex_deploy.current_user_id())
  WITH CHECK (owner_user_id = crimivex_deploy.current_user_id());

CREATE POLICY members_read ON crimivex_deploy.workspace_members
  FOR SELECT USING (user_id = crimivex_deploy.current_user_id()
    OR crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY members_admin_manage ON crimivex_deploy.workspace_members
  FOR ALL USING (crimivex_deploy.is_workspace_admin(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_admin(workspace_id));

CREATE POLICY projects_workspace_read ON crimivex_deploy.projects
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY projects_workspace_insert ON crimivex_deploy.projects
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY projects_workspace_update ON crimivex_deploy.projects
  FOR UPDATE USING (crimivex_deploy.is_workspace_editor(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY projects_workspace_delete ON crimivex_deploy.projects
  FOR DELETE USING (crimivex_deploy.is_workspace_editor(workspace_id));

CREATE POLICY deployments_workspace_read ON crimivex_deploy.deployments
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY deployments_workspace_insert ON crimivex_deploy.deployments
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY deployments_workspace_update ON crimivex_deploy.deployments
  FOR UPDATE USING (crimivex_deploy.is_workspace_editor(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY deployments_workspace_delete ON crimivex_deploy.deployments
  FOR DELETE USING (crimivex_deploy.is_workspace_admin(workspace_id));

CREATE POLICY build_logs_workspace_read ON crimivex_deploy.build_logs
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY build_logs_workspace_insert ON crimivex_deploy.build_logs
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY domains_workspace_read ON crimivex_deploy.domains
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY domains_workspace_insert ON crimivex_deploy.domains
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY domains_workspace_update ON crimivex_deploy.domains
  FOR UPDATE USING (crimivex_deploy.is_workspace_editor(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY domains_workspace_delete ON crimivex_deploy.domains
  FOR DELETE USING (crimivex_deploy.is_workspace_admin(workspace_id));

CREATE POLICY secrets_workspace_read ON crimivex_deploy.environment_secrets
  FOR SELECT USING (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY secrets_workspace_insert ON crimivex_deploy.environment_secrets
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY secrets_workspace_update ON crimivex_deploy.environment_secrets
  FOR UPDATE USING (crimivex_deploy.is_workspace_editor(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY secrets_workspace_delete ON crimivex_deploy.environment_secrets
  FOR DELETE USING (crimivex_deploy.is_workspace_admin(workspace_id));

CREATE POLICY audit_events_workspace_read ON crimivex_deploy.audit_events
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY audit_events_workspace_insert ON crimivex_deploy.audit_events
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));

COMMENT ON TABLE crimivex_deploy.environment_secrets IS
  'Encrypted values only; encryption keys remain in external KMS. API must never expose ciphertext.';
