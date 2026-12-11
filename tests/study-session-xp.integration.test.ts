import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `study-xp-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Study XP Test", email, password: "Test-password-2026!" }),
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

async function post(path: string, cookie: string, body?: unknown) {
  return exports.default.fetch(new Request(`https://example.com${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }));
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM verified_study_sessions").run();
});

describe("server-verified Study Room XP", () => {
  it("awards framework XP only after all four stages and minimum session time", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const start = await post("/api/study-sessions/start", cookie, { topic: "Hand Surgery::Flexor tendon injuries" });
    expect(start.status).toBe(200);
    const { sessionId, sessionType } = await start.json() as { sessionId: string; sessionType: string };
    expect(sessionType).toBe("framework");

    const tooEarly = await post(`/api/study-sessions/${sessionId}/complete`, cookie);
    expect(tooEarly.status).toBe(409);
    expect((await tooEarly.json() as { error: string }).error).toBe("study_session_too_short");

    await env.DB.prepare("UPDATE verified_study_sessions SET created_at=datetime('now','-2 minutes') WHERE id=?").bind(sessionId).run();
    for (const stage of [0, 1, 2, 3]) {
      await env.DB.prepare("UPDATE verified_study_sessions SET last_activity_at=datetime('now','-10 seconds') WHERE id=?").bind(sessionId).run();
      const response = await post(`/api/study-sessions/${sessionId}/stage`, cookie, { stage });
      expect(response.status).toBe(200);
    }
    const complete = await post(`/api/study-sessions/${sessionId}/complete`, cookie);
    expect(complete.status).toBe(200);
    expect(await complete.json()).toMatchObject({ completed: true, awardedXP: 40, duplicate: false });

    const duplicate = await post(`/api/study-sessions/${sessionId}/complete`, cookie);
    expect(await duplicate.json()).toMatchObject({ completed: true, awardedXP: 40, duplicate: true });
    const rows = await env.DB.prepare("SELECT source,amount,idempotency_key FROM xp_transactions WHERE user_id=? AND idempotency_key=?")
      .bind(userId, `study-session:${sessionId}`).all<{ source: string; amount: number; idempotency_key: string }>();
    expect(rows.results).toEqual([{ source: "learn", amount: 40, idempotency_key: `study-session:${sessionId}` }]);
  });

  it("recognises curated pilot lessons and rejects client-minted learn XP", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const start = await post("/api/study-sessions/start", cookie, { topic: "Foundations::Microsurgery" });
    expect(start.status).toBe(200);
    const { sessionId, sessionType } = await start.json() as { sessionId: string; sessionType: string };
    expect(sessionType).toBe("pilot");
    await env.DB.prepare("UPDATE verified_study_sessions SET created_at=datetime('now','-3 minutes') WHERE id=?").bind(sessionId).run();

    const complete = await post(`/api/study-sessions/${sessionId}/complete`, cookie);
    expect(await complete.json()).toMatchObject({ completed: true, awardedXP: 80 });

    const forged = await post("/api/ranking/xp", cookie, {
      source: "learn", amount: 10, idempotencyKey: "topic:forged-client-reward",
    });
    expect(forged.status).toBe(403);
    expect((await forged.json() as { error: string }).error).toBe("server_verified_xp_required");

    const rows = await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND source='learn'")
      .bind(userId).first<{ total: number }>();
    expect(rows?.total).toBe(80);
  });

  it("rejects skipped stages and malformed study sessions", async () => {
    const { cookie } = await createAuthenticatedUser();
    const invalid = await post("/api/study-sessions/start", cookie, { topic: "x" });
    expect(invalid.status).toBe(400);

    const start = await post("/api/study-sessions/start", cookie, { topic: "Breast::Reduction" });
    const { sessionId } = await start.json() as { sessionId: string };
    await env.DB.prepare("UPDATE verified_study_sessions SET created_at=datetime('now','-2 minutes') WHERE id=?").bind(sessionId).run();
    const complete = await post(`/api/study-sessions/${sessionId}/complete`, cookie);
    expect(complete.status).toBe(409);
    expect((await complete.json() as { error: string }).error).toBe("study_stages_incomplete");
  });
});
