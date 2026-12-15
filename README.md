# PLASTQUEST — Plastic Surgery Mastery RPG

**Mission:** Learn plastic surgery. Think like a plastic surgeon. Present like a specialist.

PLASTQUEST is a mobile-first plastic surgery learning platform for medical students, residents, board candidates and practising specialists. Its learning loop connects structured study, active recall, clinical application and oral-exam performance.

## Product experience

- **Study Room:** curriculum-based lessons and knowledge checks.
- **Flashcards:** active recall and spaced review.
- **Case Arena:** structured clinical case practice.
- **Boss Arena:** reviewed question pools, learner levels and timed or untimed challenge modes.
- **AI Oral Exam, Evaluator and Tutor:** interactive practice with server-side usage limits.
- **Progression:** XP, quests, streaks, weak-point review and adaptive rematches.
- **Accounts and sync:** Better Auth with Cloudflare Worker and EU D1 persistence.
- **Translation:** server translation endpoint with D1 cache and privacy-safe aggregate performance metrics.
- **Membership:** Free/Pro entitlement model and RevenueCat integration points for iOS.

## Learning loop

Learn → Recall → Apply → Present → Defend → Improve

## Curriculum worlds

Foundations · Skin & Soft Tissue · Head & Neck · Breast · Trunk & Lower Extremity · Hand & Upper Extremity · Aesthetic Surgery · Trauma & Emergency

## Local development

```bash
npm install
npm run dev
```


### Translation performance and Gemini usage guard

Translations are streamed in source order and cached in D1 by content, source hash, target language and prompt version. The client also keeps a bounded IndexedDB cache for repeat/offline reads. Cache hits do not call Gemini.

The Worker applies a global UTC-day safety budget to **cache-miss chunks only**:

- `TRANSLATION_DAILY_CHAR_BUDGET`: maximum source characters sent to the provider per UTC day (default: `1000000`).
- `TRANSLATION_DAILY_CHUNK_BUDGET`: maximum provider-bound chunks per UTC day (default: `300`).

Set these as Cloudflare Worker environment variables to tune the shared application budget. The two limits are independent; reaching either prevents further provider calls until the next UTC day. Failed provider attempts still count because they consume provider capacity. Cached translations remain available after the limit is reached.

- Concurrent misses for the same exact chunk use a D1 lease. One request calls Gemini; other requests wait for the shared cache result. The lease is keyed by content ID, chunk hash, language and prompt version, and expires automatically if a Worker stops unexpectedly.
- A request waiting on another in-flight translation does not reserve daily provider budget or call Gemini. If the owner fails or the lease expires without a cache result, the waiting request returns a retryable busy error rather than silently launching duplicate work.

D1 migration `0015_translation_daily_budget.sql` creates the aggregate counter table. Production deployment applies pending D1 migrations before deploying the Worker. Daily counters contain only aggregate chunk and character totals, not user IDs or translation text.

## Validation

```bash
npm run build
npm run worker:check
```

The build runs the content-quality and routing checks, TypeScript checks for the app and Worker, and the Vite production build. `worker:check` runs Wrangler's deployment dry-run.

## Cloudflare architecture and deployment

- Vite static assets are built into `dist`.
- `worker/index.ts` serves the same-origin `/api/*` routes.
- `wrangler.jsonc` binds the EU D1 database `plastquest-db`.
- D1 migrations are stored in `migrations/` and are applied in order.
- `.github/workflows/deploy.yml` runs on pushes to `main`: install, build, apply pending remote D1 migrations, then deploy the Worker and assets.

Required GitHub Actions secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `VITE_REVENUECAT_IOS_API_KEY` (public iOS SDK key; embedded in the iOS client bundle)

Optional GitHub Actions variables:
- `VITE_REVENUECAT_MONTHLY_PRODUCT_ID`
- `VITE_REVENUECAT_YEARLY_PRODUCT_ID`
- `VITE_REVENUECAT_ENTITLEMENT_ID` (defaults to `pro`)

Configure Worker-side RevenueCat webhook settings separately:
- `REVENUECAT_WEBHOOK_SECRET` as a Worker secret.
- `REVENUECAT_WEBHOOK_AUTHORIZATION` as an optional Worker secret.
- `REVENUECAT_ENTITLEMENT_ID` as a Worker variable, matching the RevenueCat entitlement identifier.

Never place the RevenueCat webhook signing secret in a `VITE_*` variable. Vite variables are public client configuration.

## D1 migrations

The repository migration history currently includes `0001` through `0044`. Apply migrations through Wrangler; do not edit or renumber already-applied migration files.

Local:
```bash
npm run d1:migrate:local
```

Remote (review the target and pending migration list before applying manually):
```bash
npm run d1:migrate:remote
```

The production deploy workflow applies pending remote migrations before deploying the Worker. A successful build/deploy is not a substitute for end-to-end testing of authentication, purchases, webhook delivery or restore flows.

## Translation performance telemetry

Client timing is recorded only for authenticated translation requests. The Worker stores daily aggregates (request counts, first-render timing, total duration and cache outcome); it does not store account IDs, content IDs, source text or translated text. Local IndexedDB cache hits do not generate a telemetry request.

The Translation Metrics page is protected by the Worker-side email allowlist. Configure the comma-separated account email addresses allowed to view it:

```bash
npx wrangler secret put TRANSLATION_METRICS_ADMIN_EMAILS
```

Enter one or more verified account email addresses separated by commas. Do not expose this allowlist through a `VITE_*` variable. The dashboard remains inaccessible until the Worker secret is configured and migration `0017` has been applied.

## iOS

Capacitor configuration is present in `capacitor.config.ts`. Generate/sync the native iOS project with the Capacitor CLI, then configure Apple signing, App Store Connect products and RevenueCat offerings before TestFlight distribution.

```bash
npm run cap:sync
npm run cap:ios
npm run cap:open:ios
```

## Content integrity

Clinical questions and teaching content must remain traceable to approved source material and review status. Do not invent unsupported clinical facts or silently replace source-specific guidance. Educational content is not a substitute for clinical judgement or local protocols.

## Roadmap

1. Stabilize clinical question pools, security and billing configuration.
2. Validate complete learner journeys and the iOS purchase lifecycle.
3. Run a small TestFlight beta and measure activation, retention and learning outcomes.
4. Expand premium learning pathways and interactive anatomy/reconstruction tools.
5. Validate institutional licensing and additional board-exam pathways.

PLASTQUEST aims to publish original, referenced educational material and does not reproduce copyrighted textbooks wholesale.


## Native iOS preparation

The web/PWA brand icon is also the single source for Capacitor's native app icon. On macOS with Xcode installed, run `npm run cap:ios:prepare` once to create the iOS project, generate the iOS icon and launch-screen assets, and sync the web bundle and Capacitor plugins. For subsequent web/plugin updates, run `npm run build && npx cap sync ios`. Open the native project with `npm run cap:open:ios`; signing, provisioning, archive, and TestFlight distribution require an Apple Developer account and Xcode on macOS.

The iOS bundle identifier is `com.plastquest.app`; the display name is `PLASTQUEST`.


## Study Room cloud speech cost and fallback safeguards

The Study Room prefers Google Cloud Text-to-Speech only when the Worker secret `GOOGLE_TTS_API_KEY` is configured. Otherwise, and whenever cloud synthesis fails or a quota is reached, playback falls back to the browser/device speech engine. Do not remove this native fallback.

Application-side usage protections:

- The Worker reserves input characters before calling Google and enforces a shared monthly ceiling of 900,000 characters for PLASTQUEST requests.
- Per-account daily limits are 12,000 characters for Free and 25,000 for Pro.
- Provider failures release the reserved usage; failed or over-limit requests fall back to native speech in the client.
- The Google API key is held only as a Cloudflare Worker secret and sent to Google in the `x-goog-api-key` request header. Restrict the key to the Cloud Text-to-Speech API.

Google Cloud monitoring is a separate, project-level safeguard and must be configured by the project owner:

1. In Google Cloud Console, open **APIs & Services → Enabled APIs & services → Cloud Text-to-Speech API → Quotas & System Limits** and review the available request/quota controls. These are provider quotas, not a monthly billing hard stop.
2. In **Monitoring → Metrics Explorer**, filter for the Cloud Text-to-Speech API and review request/usage metrics. Create an alert so unexpected activity is noticed early.
3. In **Billing → Budgets & alerts**, create a small budget and notification thresholds. Budget alerts are notifications, not automatic spending caps.
4. Keep this Google project and API key dedicated to PLASTQUEST. Do not reuse the key in other apps or expose it in client code, Git, or chat.
5. Review Google Cloud billing and TTS usage regularly. Google may change free-tier terms; the 900,000-character Worker limit protects only requests routed through PLASTQUEST and cannot constrain other uses of the Google project or key.

A 0 TL guarantee cannot be made while a billable Google Cloud account is linked. If absolute zero cost is required, leave the Google key unset and use native speech only.
