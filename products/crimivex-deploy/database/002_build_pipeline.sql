-- CRIMIVEX Deploy build pipeline extension.
-- Apply only to a dedicated CRIMIVEX Deploy database after migration review.
-- Never apply to CRIMIVEX Academy production.

CREATE TABLE IF NOT EXISTS crimivex_deploy.build_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  deployment_id uuid NOT NULL,
  status text NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued','leased','running','succeeded','failed','cancelled','timed_out')),
  source_provider text NOT NULL CHECK (source_provider IN ('github','gitlab','bitbucket')),
  source_repository_id text NOT NULL,
  source_commit_sha text NOT NULL CHECK (source_commit_sha ~ '^[a-f0-9]{7,64}$'),
  build_profile text NOT NULL CHECK (build_profile IN ('static-node','nextjs-node','vite-node')),
  install_profile text NOT NULL CHECK (install_profile IN ('npm-ci','pnpm-frozen','yarn-immutable')),
  output_directory text NOT NULL DEFAULT 'dist'
    CHECK (output_directory ~ '^[A-Za-z0-9._/-]{1,160}$'
      AND output_directory NOT LIKE '/%'
      AND output_directory NOT LIKE '%..%'),
  resource_class text NOT NULL DEFAULT 'small'
    CHECK (resource_class IN ('small','medium')),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt BETWEEN 0 AND 3),
  max_attempts integer NOT NULL DEFAULT 2 CHECK (max_attempts BETWEEN 1 AND 3),
  lease_owner text,
  lease_expires_at timestamptz,
  timeout_seconds integer NOT NULL DEFAULT 600 CHECK (timeout_seconds BETWEEN 60 AND 1800),
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  completed_at timestamptz,
  FOREIGN KEY (workspace_id, project_id)
    REFERENCES crimivex_deploy.projects(workspace_id, id) ON DELETE CASCADE,
  FOREIGN KEY (workspace_id, deployment_id)
    REFERENCES crimivex_deploy.deployments(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (deployment_id)
);

CREATE TABLE IF NOT EXISTS crimivex_deploy.build_artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  project_id uuid NOT NULL,
  deployment_id uuid NOT NULL,
  storage_key text NOT NULL CHECK (length(storage_key) BETWEEN 1 AND 512),
  content_sha256 text NOT NULL CHECK (content_sha256 ~ '^[a-f0-9]{64}$'),
  size_bytes bigint NOT NULL CHECK (size_bytes BETWEEN 1 AND 1073741824),
  file_count integer NOT NULL CHECK (file_count BETWEEN 1 AND 100000),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (workspace_id, deployment_id)
    REFERENCES crimivex_deploy.deployments(workspace_id, id) ON DELETE CASCADE,
  FOREIGN KEY (workspace_id, project_id)
    REFERENCES crimivex_deploy.projects(workspace_id, id) ON DELETE CASCADE,
  UNIQUE (deployment_id),
  UNIQUE (storage_key)
);

CREATE INDEX IF NOT EXISTS build_jobs_claim_idx
  ON crimivex_deploy.build_jobs (status, created_at)
  WHERE status IN ('queued','leased');
CREATE INDEX IF NOT EXISTS build_jobs_workspace_idx
  ON crimivex_deploy.build_jobs (workspace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS build_artifacts_project_idx
  ON crimivex_deploy.build_artifacts (workspace_id, project_id, created_at DESC);

ALTER TABLE crimivex_deploy.build_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE crimivex_deploy.build_artifacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY build_jobs_workspace_read ON crimivex_deploy.build_jobs
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY build_jobs_workspace_insert ON crimivex_deploy.build_jobs
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY build_jobs_workspace_update ON crimivex_deploy.build_jobs
  FOR UPDATE USING (crimivex_deploy.is_workspace_editor(workspace_id))
  WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY build_jobs_workspace_delete ON crimivex_deploy.build_jobs
  FOR DELETE USING (crimivex_deploy.is_workspace_admin(workspace_id));

CREATE POLICY build_artifacts_workspace_read ON crimivex_deploy.build_artifacts
  FOR SELECT USING (crimivex_deploy.is_workspace_member(workspace_id));
CREATE POLICY build_artifacts_workspace_insert ON crimivex_deploy.build_artifacts
  FOR INSERT WITH CHECK (crimivex_deploy.is_workspace_editor(workspace_id));
CREATE POLICY build_artifacts_workspace_delete ON crimivex_deploy.build_artifacts
  FOR DELETE USING (crimivex_deploy.is_workspace_admin(workspace_id));

COMMENT ON TABLE crimivex_deploy.build_jobs IS
  'Control-plane job records only. Workers must claim jobs using a privileged isolated service role; never execute jobs in the API process.';
COMMENT ON TABLE crimivex_deploy.build_artifacts IS
  'Artifact metadata only. Object bytes live in private object storage and are served through short-lived signed URLs.';