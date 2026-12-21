# Worker and iOS Compatibility Baseline

**Audit date:** 2026-12-21  
**Base commit:** `1e47c2d134f7d849380173e949d26a63aeb4060c` (post-PR #387)  
**Scope:** Read-only architecture and compatibility inventory. This document does not authorize runtime changes.

## Production safety constraints

- Do not edit `main` directly.
- Make one responsibility-sized change per feature branch and pull request.
- Add or strengthen regression tests before moving route code.
- Preserve route dispatch order, authentication, CORS, response status/body, D1 writes, and notification semantics.
- No schema or migration changes unless a separately reviewed requirement proves they are necessary.
- Require build, Worker dry-run/check, and relevant integration tests before merge.
- Verify the production deployment after merge; never infer deployment success from a merged PR.

## Worker baseline

- `worker/index.ts` is 4,508 lines at the audited base.
- A simple static scan found 91 exact `url.pathname === "..."` comparisons and 84 unique literal paths. This is an approximation, not a complete endpoint count: regex/dynamic routes and prefix matches are not included.
- The file currently imports existing focused helpers for WebP dimensions, AI reliability, flashcard catalog, institution directory, ranking periods, case references, and other static engines.
- The default fetch handler begins around line 979.
- CORS origin validation and OPTIONS handling run before the API router.
- The router handles auth status/debug and Better Auth paths before the general API branch.
- Shared helpers and state are declared in the same module, so moving route blocks without dependency mapping would be unsafe.

### Observed route-family concentration

Approximate exact-path comparison counts from the static scan:

| Family | Literal comparisons |
|---|---:|
| ranking | 16 |
| rounds | 14 |
| admin | 13 |
| ai | 6 |
| challenges | 4 |
| account | 4 |
| progress | 3 |
| translate | 3 |
| audio | 3 |

These are routing-shape indicators only, not a measure of code size or complexity.

## Proposed extraction sequence (not yet implemented)

1. Map route boundaries, dispatch order, shared helper dependencies, and authentication requirements.
2. Choose one low-coupling route group only after its complete handler and tests have been inspected.
3. Extract behind an explicit handler contract (for example, request, env, URL, and only the required helpers), returning `Response | null` if that fits the existing dispatcher.
4. Add route-level regression coverage for success, validation errors, unauthenticated access, CORS/preflight, and relevant D1 side effects.
5. Keep the original route order and response contracts unchanged.
6. Repeat in small PRs. Do not combine extraction with API redesign or query optimization.

Do not select Rounds, auth, billing, AI quota, or RevenueCat as the first extraction target: these have cross-cutting security, persistence, or entitlement behavior and need deeper dependency mapping first.

## iOS / API compatibility baseline

### Existing client files

- `capacitor.config.ts` configures app ID `com.plastquest.app`, `dist` as webDir, and iOS presentation/plugin settings.
- `src/services/apiTransport.ts` routes relative `/api/*` requests to the canonical Worker in a Capacitor/local WebView context and defaults API requests to `credentials: include`.
- The transport currently rewrites string, URL, and Request inputs. Any change must test all three input forms, absolute API URLs, non-API URLs, and repeated installation.
- `src/services/purchases.ts` dynamically loads RevenueCat only on native iOS, configures the SDK with the authenticated user ID, switches users using `logIn`, loads configured monthly/yearly packages, and exposes purchase/restore helpers.
- The repository scripts include `cap:sync`, `cap:ios`, and iOS preparation commands.

### Worker origin/auth behavior observed

- The Worker rejects API requests carrying an Origin outside its allow-list.
- The allow-list includes the canonical Worker origin, `capacitor://localhost`, `https://localhost`, the configured Better Auth origin, and comma-separated `APP_ORIGINS`.
- API preflight requests are handled before the general route dispatcher.
- Better Auth is configured with the same allowed-origin list as trusted origins.
- `requireSession` uses Better Auth session lookup from request headers and returns 401 when no user session exists.

### Items requiring tests or confirmation (not assumed defects)

- Verify session continuity on a real iOS device after login, app restart, and Google OAuth callback.
- Verify cookie behavior and credentials for `capacitor://localhost`; do not assume browser cookie behavior is identical to Safari.
- Verify all CORS preflight headers against the actual Capacitor WebView requests.
- Verify API transport behavior for Request/URL/string inputs and absolute URLs.
- Verify RevenueCat identity transitions when a user logs out and another user logs in; inspect the app's logout flow before changing SDK identity handling.
- Verify purchase, restore, webhook processing, and server-side entitlement refresh end-to-end.
- Confirm native iOS project generation and signing/build workflow. At the audited repository state, no tracked `ios/` project directory was present; Capacitor scripts exist, but that alone does not prove a native project is committed or buildable.

## Next safe work

Continue with a read-only dependency map of the route dispatcher and the existing iOS login/logout/purchase call sites. The first runtime extraction must be proposed only after that map and a focused regression test are ready.


## Follow-up call-site inspection

- `src/main.tsx` installs the API transport once during app startup.
- `src/AccountPanel.tsx` creates a Better Auth client using `API_BASE_URL` and calls `authClient.signOut()` for logout.
- Purchase entry points are in `src/components/PaywallModal.tsx` and `src/components/MembershipStore.tsx`; both call the shared purchase/restore service and then wait for server-side entitlement verification.
- A repository code search did not find a call to RevenueCat's `Purchases.logOut()`. The purchase service keeps a module-level `configuredUserId` and calls RevenueCat `logIn` when a later operation supplies a different user ID. This is a test/review item, not a confirmed defect: inspect the full account-switch lifecycle and RevenueCat identity expectations before changing it.
- A request for the `ios/` directory on the audited main commit returned 404. This confirms there is no tracked native iOS project directory at that commit; it does not prevent Capacitor from generating one locally.

### Focused iOS regression scenarios to add before modifying auth/purchases

1. Sign in as account A, configure RevenueCat, sign out, then sign in as account B; verify SDK identity and server entitlement remain associated with B.
2. Restore purchases for account A, then sign in as B; verify no stale customer entitlement is presented to B.
3. Relaunch the native app and confirm the Better Auth session and API requests are still valid.
4. Exercise Google OAuth callback and session refresh from the actual iOS WebView origin.
5. Confirm logout clears the app's authenticated state even if the RevenueCat SDK is unavailable or its identity transition fails.
