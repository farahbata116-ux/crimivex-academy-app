# CRIMIVEX Academy — Initial Infrastructure Setup Register

This is an administrator-only first implementation inside the existing Academy project, authorised as a starting workspace by the project owner. It does not rename, replace or merge CRIMIVEX Academy and CRIMIVEX Technology.

## Implemented in this phase
- Authenticated administrator-only API.
- Persistent Neon records for internal and external service setup metadata.
- Account/service registration with provider, category, HTTPS URL, project, notes and next action.
- Resumable status and notes updates.
- Audit records for creation and updates.
- HTTPS-only URL validation and ownership scoping.
- Explicit prohibition on storing credentials or secrets in this register.

## Not yet implemented
- Encrypted credential vault and secure secret retrieval.
- Automated external registration/browser form completion.
- Provider-specific API integrations and OAuth connections.
- DNS record changes, domain registration, SSL issuance/renewal and email DNS automation.
- Deployment and environment-variable management.
- Automated connectivity tests, backup orchestration and monitoring.

Those features require dedicated security review, provider-specific integrations, account permissions and deployment configuration. This first phase must not be represented as a complete universal automation platform.
