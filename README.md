# PLASTQUEST — Plastic Surgery Mastery RPG

**Mission:** Learn plastic surgery. Think like a plastic surgeon. Present like a specialist.

Mobile-first learning platform for plastic surgery residents, built around competency-based learning, clinical cases, oral examination practice, and spaced repetition.

## v0.1 Foundation
- React + TypeScript + Vite
- Responsive dark med-tech RPG dashboard
- 8 curriculum worlds
- XP, level progression, daily quest completion
- Local browser persistence for prototype progress
- Boss Exam score records, XP, weak-point tracking and adaptive Rematch Quests
- PWA manifest foundation
- Cloudflare Worker API scaffold (`/api/health`, `/api/meta`)
- Cloudflare Workers static asset deployment configuration
- Provisioned EU D1 database and account-scoped progression schema

## Learning loop
Learn → Recall → Apply → Present → Defend → Revisit

## Curriculum worlds
Congenital · Trauma · Burns · Hand Surgery · Tumours · Reconstruction · Aesthetic · Breast

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Cloudflare Workers
The repository includes `wrangler.jsonc`, configured to serve the Vite build output in `dist` as static assets, route API requests to the Worker, and bind the EU D1 database. The API currently exposes non-authenticated health/meta endpoints only; authentication and member data APIs are not implemented.

```bash
npm run deploy
```

## Worker / D1 development

```bash
npm run dev:worker
npm run d1:migrate:local
npm run d1:migrate:remote
npm run worker:check
```

D1 database: `plastquest-db` (EU jurisdiction, Eastern Europe primary). Migration `0001_member_progress.sql` has been applied. The Worker currently has only public health/meta routes; it does not expose personal data or authentication routes.

For Git-connected deployments, configure the build command as `npm run build` and the deploy command as `npx wrangler deploy` (if the Cloudflare setup asks for separate commands).

## Roadmap
1. Foundation and dashboard
2. Study engine and curriculum topic pages
3. Case Arena
4. Oral Examiner mode
5. Membership/authentication: sign-up, login, password reset, profile, protected content and admin/founder roles
6. Cloud persistence per authenticated user (Cloudflare Worker API + D1; Better Auth planned)
7. Membership entitlements / subscription tiers and premium access controls
8. Adaptive spaced repetition, Rematch Quest mastery and analytics

Educational material will be original, referenced learning content; copyrighted textbooks will not be reproduced wholesale.
