# CRIMIVEX Academy — Development Task Log

## AI-SCI-01 — AI Scientific Integrity Safeguards

- **Project area:** CRIMIVEX AI / responsible AI / forensic-science integrity
- **Status:** Implemented on a non-production feature branch; runtime verification pending
- **Base branch:** `main`
- **Base commit:** `ad36113bc95efa3ce14b063d31cb00a591b60435`
- **Working branch:** `fix/ai-scientific-integrity-guardrails`
- **Founder authorization:** General authorization to make controlled changes received in the conversation. Founder-signature task SIG-03 remains separately held and is not included.

### Changes made

1. Removed fabricated deception percentages, stress labels, and micro-expression claims from the AI suspect-interview interface and response contract.
2. Replaced the deception telemetry panel with guidance on non-leading questions, corroboration, alternative explanations, and the limits of text-based role-play.
3. Added a prominent notice requiring fictional training inputs and warning against treating AI output as forensic findings, lie-detection results, legal advice, or expert testimony.
4. Removed interface wording that attributed AI-generated answers or reports to the founder or implied an official forensic report.
5. Updated the local Express AI prompts to describe fictional training only, avoid guilt or credibility determinations, and distinguish supplied information, assumptions, unknowns, alternative explanations, and learning questions.
6. Added request-size and field-length/count validation to the local Express AI routes.
7. Limited the Express JSON request body to 256 KB.

### Files affected

- `src/components/CrimivexAIView.tsx`
- `server.ts`
- `docs/DEVELOPMENT_TASK_LOG.md`

### Evidence and verification

- Source changes committed to the feature branch.
- No production files or data were changed.
- No environment variables, credentials, database schemas, or cloud resources were changed.
- No deployment was initiated.
- Automated build, browser, and runtime API tests have **not** been run in this environment. Do not mark this task fully verified until those checks pass.

### Risks and limitations

- The repository's Vercel `api/` directory currently contains admin and sponsorship handlers but no matching `api/ai/*` serverless handlers, while the frontend calls `/api/ai/*`. The local `server.ts` routes therefore do not, by themselves, prove that these AI routes are available in the Vercel production runtime.
- No matching CRIMIVEX project was returned by the connected Neon project listing. This does not prove that no Neon project exists under another account or organization.
- Production rate limiting, authentication policy for AI endpoints, and provider-model availability remain to be verified.

### Next actions

1. Run TypeScript and production-build checks in the existing project environment.
2. Verify the intended deployment runtime and map each frontend API call to a deployed handler.
3. Add robust distributed rate limiting before enabling public AI access.
4. Confirm the configured Gemini model identifier against the active provider account.
5. Conduct mobile and accessibility checks.
6. Keep production deployment blocked until the founder approves a release and verification evidence is recorded.

### Approval requirement

- Feature-branch review: founder review recommended.
- Merge to `main`: explicit founder approval required.
- Production deployment: separate explicit founder approval required.
