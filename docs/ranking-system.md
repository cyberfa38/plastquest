# PLASTQUEST Ranking API

Ranking is account-backed and uses the XP transaction ledger. Client activity sends XP events to the server; events require authentication, a server-allowed source/amount, a unique idempotency key, and daily source caps.

## Seasons
- Weekly season: Monday 00:00 UTC through next Monday 00:00 UTC.
- Monthly season: first day of month 00:00 UTC through first day of next month.
- Season XP is derived from transactions in the time window. Lifetime XP is all transactions and never resets.
- Weekly/monthly seasons are rolling UTC windows; no scheduled reset job is needed.

## Endpoints
- GET /api/ranking/global — lifetime leaderboard.
- GET /api/ranking/season?period=weekly|monthly — current season standings and own rank.
- GET /api/ranking/friends?period=weekly|monthly|lifetime — own profile and accepted friends.
- GET /api/ranking/visibility and POST {public:boolean} — privacy preference.
- POST /api/ranking/xp — award validated XP. Body: {source, amount, idempotencyKey, metadata?}.
- POST /api/ranking/friends/request — exact display-name friend request.
- GET /api/ranking/friends/requests — incoming requests.
- POST /api/ranking/friends/accept — {userId} accepts an incoming request.

## Server caps
| Source | Per event | Daily cap |
|---|---:|---:|
| learn | 10 | 100 |
| recall | 15 | 150 |
| case | 30 | 180 |
| oral | 25 | 150 |
| review | 10 | 100 |
| boss | 50 | 250 |
| quest | 60 | 300 |
| achievement | 100 | 300 |

Member ranking is private by default. Users must explicitly opt in before their display name and XP appear in global, seasonal and friend leaderboards. Users may opt out at any time; opted-out profiles are excluded from public ranking and member discovery. Friend ranking includes accepted connections and the current user, provided each profile is visible.

## Current integration
Curriculum topic completion, pilot Study Room sessions, Boss Exam attempts and successful weak-point reviews send validated server XP events through the shared client helper (`src/data/ranking.ts`). Other gameplay modules will be connected as they are centralized in the progression service. Client-local XP is still the local progression snapshot; ranking XP is server-ledger XP, intentionally separated pending migration of legacy progress.

## Community safety
- POST /api/ranking/members/block — {userId}; blocks both directions, removes the connection and hides both members from ranking and member discovery.
- POST /api/ranking/members/unblock — {userId}; removes the block relationship.
- POST /api/ranking/members/report — {userId, reason, details?}; privately submits a report. Reasons: harassment, impersonation, inappropriate_name, spam, other. Reports are limited to 10 per reporter per day.
- GET /api/admin/member-reports?status=open|reviewing|resolved|dismissed — admin-only review queue; reporter identity and account contact data are not exposed.
- POST /api/admin/member-reports — {id, status}; admin updates a report to reviewing, resolved or dismissed.
- Blocking also prevents new friend requests and challenge access between the two accounts.

## Member profile cards
- GET /api/ranking/profile?userId=... — returns a member's public profile only when ranking visibility is enabled (or the requester is viewing their own profile). Includes illustrated avatar, lifetime/weekly/monthly XP, league, accepted friend count, completed challenge count and relationship status.
- POST /api/ranking/friends/remove — {userId}; removes an accepted friendship or cancels the request sent by the current user.
- Profile data is aggregate progression only; private study history, case answers, oral-exam content and personal contact information are not exposed.
