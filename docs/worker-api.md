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
