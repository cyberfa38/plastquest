import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `progress-xp-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Progress XP Test", email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const cookie = (response.headers.get("set-cookie") || "")
    .split(/,\s*(?=[^;,]+=)/)
    .map((part) => part.split(";")[0].trim())
    .filter(Boolean)
    .join("; ");
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?")
    .bind(email).first<{ id: string }>();
  expect(user?.id).toBeTruthy();
  return { cookie, userId: user!.id };
}

async function postXP(cookie: string, source: string, amount: number, idempotencyKey: string) {
  return exports.default.fetch(new Request("https://example.com/api/ranking/xp", {
    method: "POST",
    headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: JSON.stringify({ source, amount, idempotencyKey }),
  }));
}

async function addCompletedTopic(userId: string, topic: string) {
  await env.DB.prepare(
    "INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,completed_stage_mask,status,awarded_xp,expires_at,completed_at) VALUES(?,?,?,'framework',15,'completed',40,datetime('now','+1 day'),CURRENT_TIMESTAMP)"
  ).bind(crypto.randomUUID(), userId, topic).run();
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM verified_study_sessions").run();
});

describe("server-verified quest and achievement XP", () => {
  it("awards the three-topic quest only after three distinct completed server sessions", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const early = await postXP(cookie, "quest", 60, "quest:quest-topics-3");
    expect(early.status).toBe(403);

    await addCompletedTopic(userId, "Breast::Anatomy");
    await addCompletedTopic(userId, "Hand::Tendon");
    await addCompletedTopic(userId, "Trauma::Open fracture");

    const awarded = await postXP(cookie, "quest", 60, "quest:quest-topics-3");
    expect(awarded.status).toBe(200);
    expect(await awarded.json()).toMatchObject({ awarded: 60, duplicate: false });

    const duplicate = await postXP(cookie, "quest", 60, "quest:quest-topics-3");
    expect(duplicate.status).toBe(200);
    expect(await duplicate.json()).toMatchObject({ awarded: 0, duplicate: true });
  });

  it("verifies achievement thresholds against server records and rejects local-only achievements", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const forged = await postXP(cookie, "achievement", 100, "achievement:deep-learner:part:1");
    expect(forged.status).toBe(403);

    await addCompletedTopic(userId, "Breast::Anatomy");
    const firstTopic = await postXP(cookie, "achievement", 50, "achievement:first-topic");
    expect(firstTopic.status).toBe(200);
    expect(await firstTopic.json()).toMatchObject({ awarded: 50, duplicate: false });

    const streak = await postXP(cookie, "achievement", 75, "achievement:streak-3");
    expect(streak.status).toBe(403);
  });

  it("rejects unverified case and streak quests instead of accepting client assertions", async () => {
    const { cookie } = await createAuthenticatedUser();
    const caseQuest = await postXP(cookie, "quest", 50, "quest:quest-case-1");
    expect(caseQuest.status).toBe(403);
    const streak = await postXP(cookie, "quest", 60, "streak:3");
    expect(streak.status).toBe(403);
    const caseExam = await postXP(cookie, "case", 30, "case-exam:forged-client-score");
    expect(caseExam.status).toBe(403);
  });
});
