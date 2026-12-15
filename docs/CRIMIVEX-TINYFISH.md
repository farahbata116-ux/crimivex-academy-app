# CRIMIVEX TINYFISH

CRIMIVEX Technology's server-side web automation adapter for the existing CRIMIVEX Academy application.

## What is included

- `GET /api/tinyfish/status` — reports whether the server secret is configured.
- `POST /api/tinyfish/runs` — starts a TinyFish asynchronous browser automation.
- `GET /api/tinyfish/runs/:id` — retrieves run status and result.

The integration uses the official TinyFish API at `https://agent.tinyfish.ai`, sends the API key in the `X-API-Key` header, and keeps that key on the server. It does not expose credentials to browser code.

## Required server secret

Set `TINYFISH_API_KEY` in the hosting provider's server-side environment/secrets panel. Obtain the key from:

https://agent.tinyfish.ai/api-keys

Never place the key in a React component, a `VITE_*` variable, source control, or a public client bundle. Restart/redeploy the server after adding it.

## Start a run

```http
POST /api/tinyfish/runs
Content-Type: application/json

{
  "url": "https://example.com",
  "goal": "Read the public homepage and summarize its main services."
}
```

The API returns HTTP 202 with a `run_id`. Poll `GET /api/tinyfish/runs/:id` for `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`, or `CANCELLED`.

Optional request fields: `browser_profile` (`lite` or `stealth`) and `max_steps` (1–150; default 75).

## Safety and current scope

- Only public HTTP(S) targets are accepted; localhost and common private-network targets are rejected.
- The default task budget is 75 steps.
- Do not use this endpoint for credential entry, payments, posting, messaging, or other consequential account actions without a separate explicit user authorization and an appropriate authenticated session.
- The existing CRIMIVEX Academy dashboard includes the TinyFish controls and the free inspection result panel. Full browser automation remains optional and requires a server-side API key.
- Existing Academy routes, courses, student data, certificates, and payment rules are not intentionally modified by this integration.

## Official references

- API keys: https://agent.tinyfish.ai/api-keys
- Async automation: https://docs.tinyfish.ai/api-reference/automation/start-automation-asynchronously
- Get run: https://docs.tinyfish.ai/api-reference/runs/get-run-by-id


## Free mode (no TinyFish account or key)

The keyless endpoint `POST /api/tinyfish/free-inspect` performs a lightweight public-page HTTP inspection. Example:

```http
POST /api/tinyfish/free-inspect
Content-Type: application/json

{ "url": "https://example.com" }
```

It returns the HTTP status, page title, headings, and a limited text excerpt. It requires no TinyFish API key and makes no TinyFish wallet calls. It is not a full browser: it does not execute JavaScript, click controls, sign in, or submit forms. It limits response size and time, rejects local/private destinations, and revalidates redirects.

Keep paid TinyFish automation optional. Do not configure auto-reload or add a paid API key unless the project owner explicitly chooses to do so.
