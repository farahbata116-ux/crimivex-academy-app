# CRIMIVEX Cyber Defence Centre

## Purpose
Protect CRIMIVEX Academy and CRIMIVEX Technology infrastructure against malware, unauthorised access, credential abuse, web attacks, data theft and service disruption.

## Alert severity
- **Critical:** confirmed credential compromise, malware execution, exposed identity records or unauthorised administrator access. Isolate affected service/credential and notify the authorised security lead.
- **High:** repeated authentication abuse, exploit attempts against sensitive routes or unexpected privilege changes. Preserve logs and investigate promptly.
- **Medium:** repeated rate-limit events, suspicious scanners or unusual request patterns. Review and tune controls.
- **Informational:** routine blocked probes and security health checks.

## First-response checklist
1. Preserve timestamped logs and deployment identifiers.
2. Identify affected application, account, data category and time window.
3. Revoke compromised sessions and rotate affected secrets.
4. Restrict or isolate the affected endpoint/storage bucket where safe.
5. Restore from a known-good backup if integrity is affected.
6. Patch the root cause, run regression/security tests and verify recovery.
7. Record actions, impact, evidence references and required notifications.

## Malware scanning workflow (required before uploads go live)
1. Receive uploads into private quarantine storage only.
2. Validate extension, MIME type, file signature, size and allowed category.
3. Scan in an isolated worker with current malware definitions.
4. Reject infected, encrypted/unscannable or unsupported files.
5. Move clean files to a separate private bucket; serve only through authorised download routes.
6. Record scan engine/version, result, timestamp and file hash without exposing file contents.
7. Alert the authorised team on infected or failed scans.

## Dashboard requirements
The future `/admin/security` dashboard must show alert ID, severity, timestamp, affected route/service, event type, investigation status and evidence reference. Source identifiers must be pseudonymised. Only authorised security administrators can view details or close incidents. Never display passwords, tokens, raw identity documents or unnecessary IP information.

## Honest capability statement
The current request monitor is a baseline detector and rate limiter for the Express runtime. It does not inspect device files, scan uploaded documents, guarantee prevention or monitor every Vercel serverless request. Edge firewall configuration, central alert receiver, malware quarantine scanner and dashboard must be separately configured, implemented and tested.
