# PLASTQUEST Worker API

All application endpoints are same-origin under `/api`. Protected endpoints derive the user ID from the Better Auth session; clients cannot choose another user's identity.

## Core endpoints

- `GET /api/health`, `GET /api/meta`
- `GET /api/me`, `GET/POST /api/profile`
- `GET/POST /api/progress`, `POST /api/progress/sync`
- `GET /api/entitlements`
- `POST /api/ai/oral-exam`, `POST /api/ai/evaluate`, `POST /api/ai/tutor`
- `GET /api/ai/summary`
- Audio transcription, ranking, friends and challenge routes
- `POST /api/webhooks/revenuecat` — signed RevenueCat event receiver
- Translation endpoint — authenticated translation requests backed by D1 cache

The public `/api/auth-debug` route is disabled and returns 404. Do not re-enable it in production. Avoid exposing OAuth diagnostic logs or cookie/session details through public routes.

## Entitlements and AI quotas

`GET /api/entitlements` returns the authenticated user's server-calculated membership, AI quota snapshot and billing configuration status.

- Plans: `free` and `pro`.
- A missing entitlement defaults to Free.
- Pro access requires a server-side entitlement row in an eligible status; client claims do not grant Pro.
- Billing readiness is reported as RevenueCat only when the Worker has both `REVENUECAT_WEBHOOK_SECRET` and `REVENUECAT_ENTITLEMENT_ID` configured. This indicates webhook-side configuration, not proof that App Store purchase, renewal, refund or restore flows have passed end-to-end testing.
- The iOS client also requires its RevenueCat public SDK key and matching product identifiers at build time.

Daily UTC generation-call limits:

| Feature | Free | Pro |
|---|---:|---:|
| AI Oral Exam examiner responses | 8 | 80 |
| AI Evaluator | 3 | 30 |
| AI Tutor | 10 | 100 |

Each generated examiner response consumes one unit. Quota is reserved atomically before provider invocation; successful generations commit the reservation, provider/invalid-response failures release it. Reservations expire after 10 minutes and are reclaimed during the next reservation attempt. Enforcement is server-side.

## RevenueCat configuration

Client build-time configuration (GitHub Actions):
- Secret: `VITE_REVENUECAT_IOS_API_KEY`
- Variables: `VITE_REVENUECAT_MONTHLY_PRODUCT_ID`, `VITE_REVENUECAT_YEARLY_PRODUCT_ID`, `VITE_REVENUECAT_ENTITLEMENT_ID`

Worker configuration:
- Secret: `REVENUECAT_WEBHOOK_SECRET` — RevenueCat webhook signing secret.
- Optional secret: `REVENUECAT_WEBHOOK_AUTHORIZATION` — additional bearer/header authorization check.
- Variable: `REVENUECAT_ENTITLEMENT_ID` — entitlement identifier used when processing events.

Never expose webhook secrets through Vite or client-side configuration. Configure the RevenueCat webhook URL as `/api/webhooks/revenuecat` and use the signing secret expected by the Worker verifier.

## D1 migrations

Migrations are maintained in `migrations/` and currently run from `0001` through `0013`. Apply them in numeric order. Never edit or renumber migrations already applied to a shared database.

The production GitHub Actions workflow runs on pushes to `main` and performs:
1. Dependency installation.
2. Application build.
3. Pending remote D1 migrations.
4. Cloudflare Worker and static asset deployment.

Required deploy secrets are `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Translation cache and telemetry

Translation requests use the D1 `translation_cache` table keyed by content identity, source hash, target language and prompt version. Aggregate daily performance metrics are stored separately in `translation_performance_daily`. Telemetry is designed to record operational counts/timings and must not include user IDs, source text or translated text.

## Local validation

```bash
npm run build
npm run worker:check
npm run d1:migrate:local
```

Before production release, separately verify sign-in/session lifecycle, RevenueCat purchase and restore, webhook signature validation, entitlement updates, subscription cancellation/expiration and Pro gating on a real iOS sandbox account. A successful CI or deployment alone does not establish these end-to-end flows.
