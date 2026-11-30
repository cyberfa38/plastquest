# PLASTQUEST Worker API scaffold

## Base
Same-origin API under `/api`.

## Current endpoints
- `GET /api/health` — service status, D1 binding and auth configuration status.
- `GET /api/meta` — public product-stage metadata.
- `/api/auth/*` — Better Auth email/password and session routes. Returns 503 until DB and secret are configured.
- `GET /api/me` — requires a valid Better Auth session; returns the authenticated user and D1 member profile. Creates a minimal profile on first access.
- `GET /api/profile` — same authenticated profile response.
- `POST /api/profile` — requires a session; validates display name (1–60 chars) and upserts it for the session user only.
- Unknown `/api/*` paths return JSON 404. Unsupported methods return JSON 405.

## Security notes
- Profile routes derive `user_id` from the server-validated Better Auth session. Client-provided user IDs are ignored.
- Profile writes use a bounded display-name validation.
- API responses are marked `no-store`.
- Authentication and profile routes are not production-ready until the Worker secret, URL, deployment and live tests are configured.

## Current limitations
- No cloud progress read/write endpoints yet.
- No idempotent local-progress import yet.
- No membership/entitlement enforcement.
- No payment integration.
- Health/meta endpoints are public and return no personal data.

## Planned API contract
- `GET/PUT /api/progress` — authenticated progress snapshot; server scopes by session user.
- `POST /api/progress/import` — idempotent first-login local progress import.
- XP award endpoints — server-authorized events only; clients cannot set arbitrary balances.
- `GET /api/entitlements` — server-calculated membership access.

## Local development
Run `npm run build` then `npm run dev:worker`. Worker routes API calls and sends all other requests to the Vite build assets binding.

## AI Examiner evaluation
- `POST /api/ai/evaluate` — requires a valid Better Auth session and server-side `OPENAI_API_KEY`. Accepts topic, question, learner answer, rubric, optional reference answer and source context. Returns a structured examiner evaluation with score, strengths, critical omissions, missing points, clinical reasoning, communication, improved answer, next drill and weak-point tags.
- Server validates and bounds input lengths. The API key is never sent to the browser.
- Daily quota defaults to 10 evaluations/user/day; override with `AI_EVALUATIONS_PER_DAY` (1–100). Usage is stored in D1. The quota currently applies only after the D1 schema migration is deployed.
- Model is configured with `OPENAI_MODEL`; default is `gpt-6-luna` (configurable).
- Configure secrets/vars using Wrangler: `wrangler secret put OPENAI_API_KEY`, and set `OPENAI_MODEL` / `AI_EVALUATIONS_PER_DAY` in Worker variables.
- Apply D1 migration `0004_ai_evaluation_usage.sql` before enabling the endpoint.
- AI feedback is educational; it must be checked against the verified source and curriculum. The evaluator is not a clinical decision-making service.

### Enable AI Examiner in production
1. Create an OpenAI API key in the OpenAI Platform and ensure API billing is enabled.
2. Store it as a Worker secret (never in frontend source): `npx wrangler secret put OPENAI_API_KEY`.
3. Optional model variable: `npx wrangler deploy --var OPENAI_MODEL:gpt-6-luna --var AI_EVALUATIONS_PER_DAY:10` (prefer dashboard Worker variables or wrangler config for persistent settings).
4. Apply migrations to the production D1 database: `npx wrangler d1 migrations apply plastquest-db --remote`.
5. Deploy the Worker and verify authenticated `POST /api/ai/evaluate` and `GET /api/ai/summary`.
6. Until the secret and migrations are applied, the UI remains present but evaluation returns a configuration response; historical summary will be unavailable.

- `POST /api/ai/oral-exam` — authenticated stateless live oral exam endpoint. `stage=start` returns the opening question; `stage=continue` receives bounded transcript history and returns one follow-up or a final report after five answers. Uses server-side OpenAI key; no transcript is persisted by this endpoint.
