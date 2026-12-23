import { neon } from '@neondatabase/serverless';

let client;
function db() {
  if (!process.env.CRIMIVEX_DEPLOY_DATABASE_URL) {
    const error = new Error('Dedicated CRIMIVEX Deploy database is not configured.');
    error.status = 503;
    throw error;
  }
  if (!client) client = neon(process.env.CRIMIVEX_DEPLOY_DATABASE_URL);
  return client;
}

/**
 * Every request-scoped query runs in one transaction after setting the
 * verified JWT subject as a transaction-local RLS claim. The subject is
 * validated as a UUID by auth.mjs before it reaches this module.
 */
export async function listProjects(userId, workspaceId) {
  const sql = db();
  const [, rows] = await sql.transaction([
    sql`SELECT set_config('request.jwt.claim.sub', ${userId}, true)`,
    sql`
      SELECT p.id, p.name, p.repository_url, p.provider, p.production_branch,
             p.framework, p.created_at
      FROM crimivex_deploy.projects p
      WHERE p.workspace_id = ${workspaceId}::uuid
        AND (
          EXISTS (SELECT 1 FROM crimivex_deploy.workspaces w
                  WHERE w.id = p.workspace_id AND w.owner_user_id = ${userId}::uuid)
          OR EXISTS (SELECT 1 FROM crimivex_deploy.workspace_members m
                     WHERE m.workspace_id = p.workspace_id AND m.user_id = ${userId}::uuid)
        )
      ORDER BY p.created_at DESC
      LIMIT 100
    `
  ]);
  return rows;
}

export async function createProject(userId, workspaceId, input) {
  const sql = db();
  const [, rows] = await sql.transaction([
    sql`SELECT set_config('request.jwt.claim.sub', ${userId}, true)`,
    sql`
      INSERT INTO crimivex_deploy.projects
        (workspace_id, name, repository_url, provider, production_branch, framework, created_by)
      SELECT ${workspaceId}::uuid, ${input.name}, ${input.repositoryUrl},
        ${input.provider}, ${input.branch}, ${input.framework}, ${userId}::uuid
      WHERE EXISTS (
        SELECT 1 FROM crimivex_deploy.workspaces w
        WHERE w.id = ${workspaceId}::uuid AND w.owner_user_id = ${userId}::uuid
      ) OR EXISTS (
        SELECT 1 FROM crimivex_deploy.workspace_members m
        WHERE m.workspace_id = ${workspaceId}::uuid
          AND m.user_id = ${userId}::uuid
          AND m.role IN ('owner', 'admin', 'developer')
      )
      RETURNING id, name, repository_url, provider, production_branch, framework, created_at
    `
  ]);
  if (!rows.length) {
    const error = new Error('Workspace not found or your role cannot create projects.');
    error.status = 403;
    throw error;
  }
  return rows[0];
}
