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

Weekly UTC per-account limits for AI Oral Exam and AI Evaluator, plus a daily AI Tutor limit (defaults; the Worker may override these with validated environment values):

| Feature | Free | Pro |
|---|---:|---:|
| AI Oral Exam starts | 1 per week | Unlimited (hidden fair-use safeguard) |
| AI Evaluator generations | 1 per week | Unlimited (hidden fair-use safeguard) |
| AI Tutor generations | 5 per day | Unlimited (hidden fair-use safeguard) |

Oral Exam allowance is consumed once when a session starts, not once per follow-up turn. Oral Exam and Evaluator weekly periods reset Monday at 00:00 UTC; Tutor resets daily. Each consumes one personal credit per successful generation. `GET /api/entitlements` reports the effective limits, remaining credits and each feature's period. Pro is presented as Unlimited; the Worker retains high, non-user-facing fair-use safeguards and a shared global capacity budget.

The platform also enforces a shared global capacity budget of **400 generation requests per UTC day** by default across Tutor, Evaluator and every Oral Exam start/continue/recover turn. An already-started Oral Exam turn may use a bounded 15% grace buffer (up to 460 total) so a viva is not stranded by unrelated traffic. The global counter is aggregate-only: it stores no user IDs, prompts, answers or clinical text.

Both personal and global capacity use atomic D1 reservations with a 10-minute expiry. Expired reservations are reclaimed on the next reservation attempt. Idempotent replays are returned before either reservation is made. A global-capacity rejection returns `503 ai_capacity_temporarily_paused`, releases any personal reservation, and does not consume the learner's daily credit. If Gemini returns an error, times out, produces invalid JSON/schema, or all models are cooling down, the personal credit is released. The global reservation is committed only after `callGemini` returns a valid generated response; if no valid provider generation succeeds, it is released. This deliberately counts one accepted provider generation per learner request rather than counting each model fallback attempt.

Optional Worker overrides (positive integers only; invalid, zero, negative, fractional or out-of-range values fall back to defaults):
- `AI_FREE_ORAL_LIMIT` (default 1 per week), `AI_PRO_ORAL_LIMIT` (default 10,000 hidden fair-use threshold)
- `AI_FREE_EVAL_LIMIT` (default 1 per week), `AI_PRO_EVAL_LIMIT` (default 10,000 hidden fair-use threshold)
- `AI_FREE_TUTOR_LIMIT` (default 5 per day), `AI_PRO_TUTOR_LIMIT` (default 10,000 hidden fair-use threshold)
- `AI_GLOBAL_DAILY_BUDGET` (default 400; active Oral Exam continuation/recovery may use the 15% grace buffer)

Personal feature overrides are bounded to 10,000; the global budget is bounded to 1,000,000. Configure them as Worker variables to adjust limits later without changing code.

## Audio transcription quotas

Weekly per-account voice transcription limits are 5 recordings for Free and a high, hidden fair-use threshold for Pro (10,000). Each recording is limited to six minutes and 12 MB. Pro usage counters are intentionally not displayed in the learner interface; the Pro experience is marketed as unlimited. Server-side fair-use and abuse safeguards remain active. Failed transcription attempts release their reservation and do not consume a completed recording credit.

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

Migrations are maintained in `migrations/` and currently run from `0001` through `0043`. Apply them in numeric order. Never edit or renumber migrations already applied to a shared database.

Migration `0043_ai_global_daily_budget.sql` adds only aggregate global usage and expiring reservation tables. It contains no account identifiers or learning content.\n\nThe production GitHub Actions workflow runs on pushes to `main` and performs:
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
