import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `flashcard-xp-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Flashcard XP Test", email, password: "Test-password-2026!" }),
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

async function post(path: string, cookie: string, body: unknown) {
  return exports.default.fetch(new Request(`https://example.com${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: JSON.stringify(body),
  }));
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM verified_flashcard_reviews").run();
  await env.DB.prepare("DELETE FROM verified_flashcard_daily_rewards").run();
});

describe("server-recorded flashcard recall XP", () => {
  it("awards one XP per curated card per UTC day and is idempotent", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const cardId = "pearls:ch29:limb-bud-composition";
    const first = await post("/api/flashcards/review", cookie, { cardId, rating: "good" });
    expect(first.status).toBe(200);
    expect(await first.json()).toMatchObject({ recorded: true, awardedXP: 1, duplicate: false });

    const duplicate = await post("/api/flashcards/review", cookie, { cardId, rating: "easy" });
    expect(duplicate.status).toBe(200);
    expect(await duplicate.json()).toMatchObject({ recorded: true, awardedXP: 0, duplicate: true });

    const xp = await env.DB.prepare("SELECT source,amount,idempotency_key FROM xp_transactions WHERE user_id=? AND idempotency_key=?")
      .bind(userId, `flashcard:${cardId}:${new Date().toISOString().slice(0,10)}`)
      .first<{ source: string; amount: number; idempotency_key: string }>();
    expect(xp).toMatchObject({ source: "recall", amount: 1 });
  });

  it("records Again without consuming the daily reward, then awards on a later successful recall", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const cardId = "pearls:ch29:upper-limb-critical-window";
    const again = await post("/api/flashcards/review", cookie, { cardId, rating: "again" });
    expect(await again.json()).toMatchObject({ recorded: true, awardedXP: 0 });

    await env.DB.prepare("UPDATE verified_flashcard_reviews SET reviewed_at=datetime('now','-10 seconds') WHERE user_id=?")
      .bind(userId).run();
    const good = await post("/api/flashcards/review", cookie, { cardId, rating: "good" });
    expect(await good.json()).toMatchObject({ recorded: true, awardedXP: 1, duplicate: false });
  });

  it("rejects unknown cards, invalid ratings and client-minted recall XP", async () => {
    const { cookie } = await createAuthenticatedUser();
    const unknown = await post("/api/flashcards/review", cookie, { cardId: "fake:card:one", rating: "good" });
    expect(unknown.status).toBe(400);

    const invalidRating = await post("/api/flashcards/review", cookie, { cardId: "pearls:ch29:limb-bud-composition", rating: "excellent" });
    expect(invalidRating.status).toBe(400);

    const forged = await post("/api/ranking/xp", cookie, {
      source: "recall", amount: 15, idempotencyKey: "flashcard:forged-client-card",
    });
    expect(forged.status).toBe(403);
    expect((await forged.json() as { error: string }).error).toBe("server_verified_xp_required");
  });

  it("rate-limits rapid reviews across different cards", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const first = await post("/api/flashcards/review", cookie, { cardId: "pearls:ch29:limb-bud-composition", rating: "again" });
    expect(first.status).toBe(200);
    const tooFast = await post("/api/flashcards/review", cookie, { cardId: "pearls:ch29:upper-limb-critical-window", rating: "good" });
    expect(tooFast.status).toBe(429);
    expect((await tooFast.json() as { error: string }).error).toBe("flashcard_review_too_fast");

    await env.DB.prepare("UPDATE verified_flashcard_reviews SET reviewed_at=datetime('now','-10 seconds') WHERE user_id=?")
      .bind(userId).run();
    const allowed = await post("/api/flashcards/review", cookie, { cardId: "pearls:ch29:upper-limb-critical-window", rating: "good" });
    expect(allowed.status).toBe(200);
    expect(await allowed.json()).toMatchObject({ awardedXP: 1 });
  });
});
