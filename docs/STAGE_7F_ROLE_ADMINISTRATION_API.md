# Stage 7F — Server-authorized Academy Role Management

Status: **BACKEND ENDPOINT IMPLEMENTED — runtime/database authorization tests still required.**

## Implementation

- `api/admin/roles.ts` exposes administrator-only GET and PATCH operations.
- Both operations require the existing signed, HttpOnly administrator session cookie.
- Role values are allow-listed to exactly: `student`, `instructor`, `examiner`, `lab_technician`, and `administrator`.
- PATCH requires a valid Neon user UUID and a 10–1,000 character reason.
- Role assignment uses parameterized SQL and the existing `academy_user_roles` table.
- The assignment and corresponding `academy_role_audit` entry are written in one SQL statement.
- The configured root administrator email is recorded in the audit reason. No Neon UUID is fabricated for that administrator.
- The endpoint is registered in the shared Express/AI Studio bridge as well as available as a Vercel API function.

## Security boundaries

- A client-selected role is never accepted as proof of the caller's authority.
- Only a valid configured administrator session can list or change roles.
- The database foreign key must resolve the target UUID to a real Neon Auth user.
- The endpoint does not expose email addresses, passwords, tokens or other profile data.
- Role assignment is not yet connected to a complete dashboard permission matrix. Existing privileged APIs must continue to enforce their own authorization until each is audited and integrated with the trusted role store.

## Required verification before release

1. Unauthenticated GET and PATCH return 401.
2. Expired, modified and invalid administrator cookies return 401.
3. Unsupported roles, malformed UUIDs and missing/short reasons return 400.
4. A nonexistent Neon Auth user is rejected by the database constraint.
5. Valid role assignment persists the role and audit event together.
6. Concurrent role changes leave an auditable final role.
7. Learner tokens and client-supplied role fields cannot call the endpoint as an administrator.
8. Review whether the root administrator identity should also be provisioned as a Neon Auth user before relying on actor UUID audit attribution.

## Release status

The endpoint has been committed on `audit/founder-access-publications`. TypeScript/build and database integration tests for this new endpoint must pass before merge. No production deployment or production database change is authorized by this implementation.


## Verification evidence — 11 December 2026

- GitHub Actions run `48680696806` passed dependency installation, TypeScript and production build on commit `2008fcaa5b65200f9612959ace2ac5079c67c0e8`.
- The Vercel preview reached READY.
- `GET /api/admin/roles` without an administrator cookie returned HTTP 401.
- The preview Neon branch contains both required role tables and the five-role CHECK constraints.
- The preview branch has zero role rows and zero role-audit rows.
- The preview database health endpoint returned connected using read-only `SELECT 1`.

The authenticated positive-path role assignment, audit transaction, invalid-cookie tests and concurrent assignment tests remain outstanding. The endpoint must not be considered fully security-verified until those tests pass.
