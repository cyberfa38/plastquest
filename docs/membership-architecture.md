# PLASTQUEST Membership & Cloud Progress Architecture

## Product requirement
PLASTQUEST is a membership-based platform. Progress must belong to the authenticated member, not only to a browser/device. The current prototype uses localStorage; this is not production account persistence.

## Agreed stack direction
- Cloudflare Worker API
- Cloudflare D1 for relational user and learning-progress data
- Better Auth for authentication (planned)
- Cloudflare deployment and automatic GitHub-based delivery
- Private beta first

## Account features
- Sign up / sign in / sign out
- Email verification and password reset
- Member profile
- Protected member-only routes/content
- Admin and founder roles
- Membership tier/entitlement model (subscription/payment provider to be selected separately)
- Account-level XP, levels, streaks, curriculum completion, case/exam records, weak points, rematch mastery

## Proposed D1 entities
- users / auth tables (Better Auth managed)
- member_profiles: user_id, display_name, role, created_at
- memberships: user_id, tier, status, starts_at, expires_at, provider, provider_customer_id
- xp_transactions: user_id, source, amount, created_at, metadata
- topic_progress: user_id, topic_id, status, mastery, updated_at
- case_progress: user_id, case_id, status, score, attempts, updated_at
- boss_exam_attempts: user_id, exam_id, score, max_score, xp_awarded, missed_question_ids, created_at
- weak_points: user_id, exam_id, question_id, miss_count, correct_streak, mastered_at, last_seen_at

## Data ownership and migration
1. The prototype's local state remains a temporary offline cache.
2. Once authentication is introduced, each server query and mutation must scope records by the authenticated user ID.
3. First sign-in should offer/perform a safe merge of existing local progress into that member's account, avoiding duplicate XP transactions.
4. Server state becomes authoritative; local cache is reconciled after successful sync.
5. Membership/entitlements are checked server-side. UI-only gates are not security.

## Current status
Membership, authentication, billing, and cloud sync are **not implemented yet**. The present Rematch Quest and Boss Exam progress is stored in browser localStorage. This document records the architecture so new progression features can be migrated to per-member storage without redesigning their domain model.


## Foundation implementation (prototype stage)
- Membership/Profile navigation screen now exists in the SPA.
- It clearly labels the current session as local / unauthenticated and does not offer fake login or payment forms.
- Display name can be changed locally; this is only a profile-preview value.
- Added D1 schema migration at `migrations/0001_member_progress.sql` for profiles, memberships, idempotent XP transactions, topic progress, case progress, Boss Exam attempts, and weak points.
- The migration has been applied to the provisioned Cloudflare D1 database. No account authentication or cloud sync is active.

## Next implementation sequence
1. Provision D1 database and bind it to the Worker.
2. Add Better Auth with email/password, verification, reset, session cookies and secure settings.
3. Implement authenticated API endpoints; every user-owned record must be scoped from server session identity, never a client-provided user_id.
4. Add first-login local progress migration with XP transaction idempotency.
5. Entitlement middleware and membership management; only then connect a payment provider.
6. Founder/admin role seeding and admin tools with server-side authorization.


## Current infrastructure status (2026-11-30)
- D1 database provisioned: `plastquest-db`
- Database UUID: `a5accf9f-cce1-4093-994b-129bc894d23d`
- Jurisdiction: EU; primary region EEUR
- Worker entrypoint: `worker/index.ts`
- Static frontend assets binding: `ASSETS`
- D1 binding: `DB`
- Migration `0001_member_progress.sql` applied to the remote D1 database and recorded in `d1_migrations`.
- Worker API scaffold: `GET /api/health`, `GET /api/meta`; other API paths return JSON 404. No authentication or user data endpoints exist yet.
- Worker TypeScript checking is included in the project build.

## API safety baseline
- No wildcard CORS.
- API routes do not accept mutations yet.
- Health/meta responses do not expose secrets or member information.
- Authenticated endpoints must be added only after a session/auth implementation is in place.


## Authentication implementation stage (Better Auth)
- Added `better-auth` dependency.
- Worker now dispatches `/api/auth/*` to Better Auth using the request's D1 binding.
- Email/password sign-in is enabled in configuration.
- Added D1 schema migration `0002_better_auth.sql` for Better Auth user, session, account, and verification tables.
- Applied migration to remote D1 and recorded in migration table.
- Wrangler Node.js compatibility enabled.
- Required deployment secret: `BETTER_AUTH_SECRET`; optional `BETTER_AUTH_URL`. These have not yet been configured, so authentication route currently returns 503 until secret is set and Worker is deployed.
- Email verification / password reset delivery are not configured; do not treat this as production-ready.
