# CRIMIVEX Technology — Phase 1 Integration and Completion Specification

**Owner:** Farah Abdi Hassan, Founder and Chief Architect  
**Jurisdiction:** Kenya  
**Status:** Engineering specification; not a claim that every service is deployed or independently verified  
**Brand separation:** CRIMIVEX Technology is a separate platform brand from CRIMIVEX Academy.

## 1. Purpose
Provide a secure, auditable technology foundation for CRIMIVEX Academy and future CRIMIVEX services. The Academy remains an independent educational initiative. Technology modules must not imply government, university, TVETA, UNODC or INTERPOL affiliation.

## 2. Module boundaries

| Module | Responsibility | Current evidence / limitation |
|---|---|---|
| CRIMIHUB | Service directory, health aggregation and internal navigation | Internal directory endpoint exists. |
| CRIMICEL | Identity, authentication, role and permission integration | Academy administrator session helper exists; external service gateway is credential-gated. Full identity product, student SSO and service-to-service lifecycle remain to be built and tested. |
| CRIMIBASE | Database access, schema governance, backups and data lifecycle | Neon connectivity is used by the Academy; dedicated database governance and backup/restore evidence remain required. |
| CRIMIMAIL | Transactional delivery, templates, queue, retry and delivery monitoring | Academy outbox exists; provider adapter is credential-gated. Delivery is not verified until a controlled test succeeds. |
| CRIMIFLARE | Security headers, request controls, DNS, domains, routing and edge protection | Application middleware sets baseline headers and request limits. It is not a DNS, WAF, DDoS or edge security provider. |
| CRIMIVEX Publisher | Research, book/handbook authoring, editorial review, versioning and publication | Academy publication components exist; a separately governed publisher service and release workflow require verification. |

## 3. Existing server integration
The current engineering branch mounts technologyRouter at /api/technology and crimiflareMiddleware globally.

- GET /api/technology/directory returns the internal service directory.
- GET /api/technology/status requires an administrator session and reports configured service checks.
- POST /api/technology/crimicel/ping requires an administrator session and configured CRIMICEL upstream credentials.
- POST /api/technology/crimimail/test requires an administrator session and sends only to the configured administrator address.
- CRIMIFLARE middleware applies baseline security headers and an in-memory per-process API request limit.

These endpoints are an integration foundation, not proof of independent applications or production readiness. In-memory rate limits are process-local and reset on restart; multi-instance deployments require a shared limiter or edge control.

## 4. Security requirements
1. Never store API keys, passwords, database URLs, session secrets, private certificates or provider tokens in Git, client bundles, screenshots or public logs.
2. Require HTTPS for production upstream integrations.
3. Keep administrative and service routes authenticated and least-privileged.
4. Use short-lived, revocable service credentials with rotation and audit trails.
5. Apply input validation, request-size limits, rate limiting, CSRF protections where cookie authentication is used, and safe error responses.
6. Do not expose raw environment variables, SQL errors, stack traces or personal data through health endpoints.
7. Keep audit logs append-only where feasible and define retention/deletion schedules.
8. Back up the database and test restoration; a successful connection check is not backup evidence.
9. Do not send learner, payment, credential or case data to email providers or AI services unless purpose, consent/legal basis and data minimisation controls are established.
10. Use synthetic data for development and acceptance tests.

## 5. Free-first deployment policy
Prefer existing free tiers and open-source components. Do not create paid resources, upgrade plans, register paid domains, enable billing or select a paid email/AI provider without explicit Founder approval. Confirm current quotas and terms before relying on a free tier. Avoid deploying multiple duplicate production services.

## 6. Required engineering deliverables
### A. CRIMICEL
- Document identity model, roles, permissions, session lifecycle, MFA/recovery plan and account lockout policy.
- Separate Academy student, staff and Founder permissions.
- Add service authentication with signed requests, timestamp tolerance, replay protection, credential rotation and revocation.
- Test unauthenticated, wrong-role, expired-session and revoked-token requests.

### B. CRIMIBASE
- Inventory schema, ownership, migrations and sensitive fields.
- Add least-privilege database roles and documented migration/rollback process.
- Configure backup schedule and prove restore in a non-production branch.
- Define retention, deletion, export and incident response procedures.

### C. CRIMIMAIL
- Keep an outbox with queued, sent, failed and retry states.
- Add idempotency keys, bounded exponential backoff, provider response redaction and delivery audit metadata.
- Verify sender domain and SPF/DKIM/DMARC when a domain/provider is selected.
- Run a test only to the configured administrator address; never use real learner data in tests.

### D. CRIMIFLARE
- Retain application headers and request validation.
- Add shared rate limiting suitable for multiple instances.
- Configure DNS, TLS, WAF and DDoS controls only through an explicitly selected provider.
- Test security headers, oversized payloads, abusive request rates and proxy/IP handling.

### E. CRIMIHUB
- Publish service metadata without secrets.
- Add readiness and liveness checks with timeouts and non-sensitive output.
- Display degraded, unavailable and unconfigured states distinctly.
- Do not label a service healthy merely because its environment variables exist.

### F. Publisher
- Define author, editor, reviewer and publisher roles.
- Require versioned drafts, source/citation checks, accessibility checks, legal/scientific review and final Founder/editorial approval.
- Track media provenance and licences.
- Clearly distinguish educational material from professional advice and operational forensic protocols.

## 7. Acceptance test matrix
| Test | Passing evidence |
|---|---|
| Public directory | Returns only approved non-secret service metadata. |
| Admin status | 401 without a valid administrator session; no secret values in response. |
| CRIMICEL ping | Fails closed when unconfigured; succeeds only against the configured HTTPS upstream with valid signature. |
| CRIMIMAIL test | Fails closed when unconfigured; can target only the configured admin address. |
| Security headers | Required headers present on HTML and API responses. |
| Rate limiting | Excess requests receive 429 and Retry-After; distributed deployment uses shared or edge limits. |
| Database | Migration, rollback and restore evidence recorded in non-production. |
| Roles | Student cannot access staff/Founder operations; staff cannot access Founder-only controls. |
| Secrets | Secret scan clean; no secret appears in Git history, build output or logs. |
| Accessibility | Keyboard navigation, labels, contrast, responsive layouts and reduced-motion behaviour checked. |
| Observability | Health, error and delivery metrics available without exposing personal data. |

## 8. Academy integration safeguards
- Academy remains the learner-facing educational product and retains its own blue/gold visual identity.
- Technology uses its own navy/teal/gold identity and C/X emblem.
- No cross-brand styling leakage.
- All virtual forensic exercises remain labelled fictional educational simulations and not admissible evidence.
- Student registration does not grant staff or administrator access.
- Certificate issuance, payments, student AI and staffing remain locked until their separate evidence-based governance gates are approved.

## 9. Release sequence
1. Audit current branch and production configuration; identify canonical repository and deployment.
2. Run dependency, TypeScript, build, unit, integration and secret scans.
3. Complete CRIMICEL authentication and permission tests.
4. Complete CRIMIBASE migration, backup and restore controls.
5. Complete CRIMIMAIL queue and controlled delivery tests.
6. Complete CRIMIFLARE shared rate limiting and edge/DNS decision.
7. Complete CRIMIHUB service health and monitoring.
8. Complete Publisher editorial and publication workflow.
9. Run cross-module and Academy regression acceptance.
10. Publish a dated evidence report; deploy only after review and approval.

## 10. Current decision record
No paid service, billing upgrade, production credential, external provider, domain or governance gate is authorised by this specification. Environment-variable presence is not equivalent to a successful service test. All completion claims must cite reproducible test evidence.

## 11. Neon baseline verified on 2 January 2027

A read-only Neon inspection identified the active project named neon-coral-crystal and its default main branch. The branch is ready and is the production branch associated with the existing Academy data. The database inventory returned 37 base tables across the neon_auth and public schemas, including course_catalog, virtual_lab_catalog, student_enrollments, lesson_progress, assessment_attempts, certificate_registry, academy_governance_gates, academy_email_outbox and evidence_ledger.

This confirms the presence of the core Academy data structures; it does not prove that every migration is current, that backup restoration has been tested, or that all application routes are connected to the same branch. The inspection was read-only. No migration, row update, deletion, credential retrieval or branch mutation was performed.

A Vercel preview branch named for this engineering branch was also visible in Neon and was ready at the time of inspection. It is a preview branch, not the production main branch. Do not promote it or write production data through it.


## 12. Academy production record snapshot (read-only, 2 January 2027)

A read-only aggregate query against the Neon main branch returned: 13 course records (12 published, 1 draft), 12 published virtual-lab records, 8 governance gates (0 enabled), 0 enrolments, 0 assessment attempts and 0 certificate records. These zero counts are genuine current records and must not be filled with synthetic production activity to make a dashboard appear complete. Use a separate test branch/account for acceptance testing.

The course_catalog schema still has legacy default tuition and certificate fee values. These defaults are not an approved current fee schedule and must not be used to publish prices, collect payments, approve sponsorship or determine award eligibility. Public pricing remains unpublished until the Founder confirms a written schedule.

The query was aggregate-only and read-only; no learner data or row-level personal information was retrieved, and no production data was changed.
