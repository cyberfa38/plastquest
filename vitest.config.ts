import path from "node:path";
import { fileURLToPath } from "node:url";
import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    cloudflareTest(async () => {
      const migrations = await readD1Migrations(path.join(root, "migrations"));
      return {
        main: "./worker/index.ts",
        remoteBindings: false,
        miniflare: {
          compatibilityDate: "2026-11-30",
          compatibilityFlags: ["nodejs_compat"],
          d1Databases: { DB: "plastquest-integration-test-db" },
          r2Buckets: { VISUALS: "plastquest-study-room-visuals-test" },
          bindings: {
            BETTER_AUTH_SECRET: "plastquest-integration-test-secret-not-for-production",
            BETTER_AUTH_URL: "https://example.com",
            TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test",
            GEMINI_API_KEY: "synthetic-gemini-test-key",
            GEMINI_MODEL: "gemini-test-model",
            GOOGLE_TTS_API_KEY: "synthetic-google-tts-test-key",
            TEST_MIGRATIONS: migrations,
          },
        },
      };
    }),
  ],
  test: {
    include: ["tests/rounds-post-detail.unit.test.ts", "tests/rounds-feed-read.unit.test.ts", "tests/rounds-follows-write.unit.test.ts", "tests/rounds-blocks-write.unit.test.ts", "tests/rounds-reactions-write.unit.test.ts", "tests/rounds-profile.unit.test.ts", "tests/rounds-reports-write.unit.test.ts", "tests/rounds-comments-write.unit.test.ts", "tests/rounds-post-create.unit.test.ts", "tests/rounds-bookmarks-write.unit.test.ts", "tests/rounds-bookmarks-read.unit.test.ts", "tests/rounds-members.unit.test.ts", "tests/account-avatar.unit.test.ts", "tests/account-display-name.unit.test.ts", "tests/member-professional-profile.unit.test.ts", "tests/rounds-categories.unit.test.ts", "tests/rounds-announcements.unit.test.ts", "tests/rounds-announcement-comments.unit.test.ts", "tests/rounds-announcement-admin.unit.test.ts", "tests/admin-institution-suggestions.unit.test.ts", "tests/admin-rounds-reports.unit.test.ts", "tests/rounds-notifications.unit.test.ts", "tests/challenges-worlds.unit.test.ts", "tests/challenges-friends-route.unit.test.ts", "tests/worker-ai-api.integration.test.ts", "tests/admin-membership-overview.unit.test.ts", "tests/progress-history.unit.test.ts", "tests/case-static-reference.integration.test.ts", "tests/ai-reliability.unit.test.ts", "tests/study-session-xp.integration.test.ts", "tests/flashcard-review-xp.integration.test.ts", "tests/rematch-xp.integration.test.ts", "tests/progression-xp.integration.test.ts", "tests/static-case-boss-xp.integration.test.ts", "tests/flap-drill-xp.integration.test.ts", "tests/streak-xp.integration.test.ts", "tests/account-deletion.integration.test.ts", "tests/worker-origin-security.integration.test.ts", "tests/rounds-social.integration.test.ts", "tests/study-room-visuals.integration.test.ts", "tests/ranking-period.unit.test.ts", "src/data/institutionSearch.test.ts", "tests/institution-search-route.unit.test.ts", "tests/institution-suggestion-route.unit.test.ts", "tests/translation-cache-version-route.unit.test.ts", "tests/auth-status-route.unit.test.ts", "tests/entitlements-route.unit.test.ts", "tests/audio-transcription-usage-route.unit.test.ts", "tests/streak-status-route.unit.test.ts", "tests/study-sessions-route.unit.test.ts", "tests/flashcard-rematch-routes.unit.test.ts", "tests/flap-drill-routes.unit.test.ts", "tests/oral-exam-prompt.unit.test.ts", "tests/oral-exam-result.unit.test.ts", "tests/oral-exam-request.unit.test.ts", "tests/oral-exam-validation.unit.test.ts", "tests/gemini-provider-diagnostics.unit.test.ts", "tests/gemini-provider-engine.unit.test.ts", "tests/oral-exam-sessions-route.unit.test.ts", "tests/ranking-visibility-route.unit.test.ts", "tests/progress-read-route.unit.test.ts", "tests/ai-summary-route.unit.test.ts", "tests/ai-tutor-route.unit.test.ts", "tests/ai-evaluate-route.unit.test.ts", "tests/audio-synthesize-route.unit.test.ts", "tests/audio-transcribe-route.unit.test.ts", "tests/admin-ai-metrics-route.unit.test.ts", "tests/translation-metrics-route.unit.test.ts", "tests/translation-telemetry-route.unit.test.ts", "tests/profile-route.unit.test.ts", "tests/ranking-profile-route.unit.test.ts", "tests/ranking-member-moderation-route.unit.test.ts", "tests/ranking-friends-route.unit.test.ts", "tests/ranking-member-search-route.unit.test.ts", "tests/ranking-xp-route.unit.test.ts", "tests/ranking-leaderboards-route.unit.test.ts", "tests/direct-messages-route.unit.test.ts", "tests/community-people-route.unit.test.ts", "tests/rounds-polls-route.unit.test.ts", "tests/admin-translation-cache-route.unit.test.ts", "tests/boss-exams-route.unit.test.ts", "tests/challenge-lifecycle-route.unit.test.ts", "tests/translation-route.unit.test.ts"],
    setupFiles: ["./tests/setup.ts", "./tests/worker-test-setup.ts"],
    testTimeout: 30_000,
    hookTimeout: 30_000,
    maxWorkers: 1,
  },
});
