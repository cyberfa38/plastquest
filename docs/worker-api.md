# PLASTQUEST Worker API scaffold

## Base
Same-origin API under `/api`.

## Current endpoints
- `GET /api/health` — basic service status; reports whether D1 binding exists. Does not perform database queries.
- `GET /api/meta` — public product-stage metadata.
- Unknown `/api/*` paths return JSON 404.
- Non-GET API requests return JSON 405.

## Current limitations
- No authentication/session layer.
- No account/profile/progress read or write routes.
- No membership/entitlement enforcement.
- No payment integration.
- Health/meta endpoints are intentionally public and return no personal data.

## Planned API contract (not implemented)
- `/api/auth/*` — authentication provider routes.
- `GET /api/me` — session-bound profile and membership.
- `GET/PUT /api/progress` — authenticated progress snapshot; server scopes by session user.
- `POST /api/progress/import` — idempotent first-login local progress import.
- `POST /api/xp` — server-authorized XP events only; clients cannot set arbitrary balances.
- `GET /api/entitlements` — server-calculated membership access.

## Local development
Run `npm run build` then `npm run dev:worker`. Worker routes API calls and sends all other requests to the Vite build assets binding.
