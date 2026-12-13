# CRIMIVEX Academy — Cybersecurity & Threat Protection

CRIMIVEX Academy security is managed as a defensive programme under CRIMIVEX Technology. It protects Academy-owned applications, accounts, data, APIs, repositories and authorised IT operations.

## Protection layers
1. **Edge/web firewall:** Configure Vercel Firewall managed rules, bot protection and rate limits for preview and production. Begin in monitor mode, review false positives, then enforce. Protect private admin routes and preview deployments.
2. **Application monitoring:** `lib/security-monitor.ts` detects common malicious path probes and known scanner signatures, applies basic per-process request limits, and emits structured alerts. It is not a complete IDS/IPS. Serverless instances have independent memory; edge rate limits remain necessary.
3. **Identity:** Use Neon Auth, verified email, secure password reset, session revocation after password reset, MFA for administrators where available, and server-side role checks. Never store/email plaintext passwords. Public users cannot assign themselves staff/admin roles.
4. **Malware/upload protection:** No antivirus capability is claimed until uploads use private quarantine storage and a maintained malware scanner (for example, ClamAV in an isolated worker or a reputable scanning service). Validate extension, MIME type, file signature and size; generate filenames; reject executable/unscannable files; release only after a clean scan. Never execute uploads.
5. **Database/evidence:** Encrypt identity documents, use least-privilege database credentials, private buckets, backups, retention rules and audit trails. Never log secrets, identity documents or tokens.
6. **Supply chain:** CI runs dependency auditing and CodeQL. Enable GitHub secret scanning, push protection and Dependabot alerts in repository settings.
7. **Incident response:** Preserve logs, isolate affected credentials/deployments, rotate compromised secrets, assess exposure, notify affected people/regulators where legally required, patch and document recovery.

## Alert delivery
The monitor writes structured `CRIMIVEX_SECURITY_ALERT` events to server logs. To forward events to the authorised IT/security team, configure `CRIMIVEX_SECURITY_ALERT_WEBHOOK` as a hosting secret pointing to an authenticated private alert receiver. Configure `CRIMIVEX_SECURITY_HASH_KEY` as a random secret to pseudonymise source identifiers. Never commit these values or share them in chat.

Webhook delivery is optional and inactive until configured. A log event is not proof of attacker identity; signatures can create false positives and require investigation.

## Required hosting configuration
- Vercel Firewall: managed WAF rules, bot protection, rate limits and preview deployment protection.
- Environment secrets: `CRIMIVEX_SECURITY_HASH_KEY`; optionally `CRIMIVEX_SECURITY_ALERT_WEBHOOK`.
- GitHub: secret scanning, push protection, Dependabot and branch protection requiring CI.
- Neon: private buckets, least-privilege credentials, protected branches and backups.
- Authentication: verified email, no public admin role assignment, MFA for administrators where available.

## Privacy and boundaries
Monitoring is limited to security events on CRIMIVEX-owned systems and authorised accounts. Do not covertly monitor personal devices, intercept private communications, collect unrelated browsing activity, identify people from IP addresses, or retaliate/hack back. Restrict security logs to authorised administrators and apply a retention schedule.

## Honest implementation status
- Baseline Express request signatures and per-process rate limiting: implemented in this branch.
- Structured server-log alerts: implemented in this branch.
- External alert delivery: requires a private webhook secret and receiver.
- Vercel WAF/edge rate limits: require configuration and verification in the Vercel project.
- Malware scanning/quarantine: not implemented; no uploaded file is declared malware-free.
- Neon Auth hardening, administrator MFA and complete security dashboard: separate integration work and must be tested before release.
- This branch is not production deployment or a guarantee against all attacks.
