# PLASTQUEST Worker API

## Base
Same-origin API under `/api`. Protected routes derive the user ID from the Better Auth session.

## Entitlements and AI quotas
- `GET /api/entitlements` — authenticated server-calculated membership and daily AI quota snapshot.
- Plans are `free` and `pro`; a missing entitlement defaults to Free. Pro access requires a server-side entitlement row in active/trialing status, or cancelled with a future expiry. Client claims cannot grant Pro.
- Daily UTC generation-call limits:

| Feature | Free | Pro |
|---|---:|---:|
| AI Oral Exam examiner responses | 8 | 80 |
| AI Evaluator | 3 | 30 |
| AI Tutor | 10 | 100 |

Each AI Oral Exam generated examiner response consumes one unit. Quota is atomically reserved before provider invocation; successful generations commit the reservation, provider/invalid-response failures release it. Reservations expire after 10 minutes and are reclaimed during the next reservation attempt.
- Enforced server-side for `POST /api/ai/oral-exam`, `POST /api/ai/evaluate`, and `POST /api/ai/tutor`.

## Existing endpoints
- `GET /api/health`, `GET /api/meta`
- `GET /api/me`, `GET/POST /api/profile`
- `GET/POST /api/progress`, `POST /api/progress/sync`
- `POST /api/ai/oral-exam`, `POST /api/ai/evaluate`, `POST /api/ai/tutor`
- `GET /api/ai/summary`
- Audio transcription usage/transcription, ranking, friends and challenges routes.

## Migrations
Apply in order: existing `0001`–`0008`, then `0009_membership_entitlements.sql` and `0010_ai_feature_usage.sql`. Do not edit or renumber migrations 0001–0008.

## Billing and App Store status
This slice implements the server-side entitlement model and quota enforcement only. StoreKit purchases, App Store Server API transaction/receipt verification, renewal webhooks and Restore Purchases are not implemented. The API explicitly reports billing as pending and does not accept client-side purchase claims. Until transaction verification is implemented, Pro must be granted through a trusted server/admin process.

## Validation and deployment
Run `npm run build` and `npm run worker:check`. Apply migrations locally with `npm run d1:migrate:local`. Remote D1 migration/deployment requires separate review and approval.
