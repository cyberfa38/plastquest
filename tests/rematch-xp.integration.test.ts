import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `rematch-xp-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Rematch XP Test", email, password: "Test-password-2026!" }),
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
  await env.DB.prepare("DELETE FROM verified_rematch_questions").run();
});

describe("server-verified Rematch XP", () => {
  it("stores only Boss Exam misses and awards 10 then 30 XP for verified consecutive correct answers", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const started = await post("/api/boss-exams/start", cookie, { worldId: "breast", level: "board-candidate" });
    expect(started.status).toBe(201);
    const start = await started.json() as { attemptId: string; session: { questions: Array<{ options: string[] }> } };
    const saved = await env.DB.prepare("SELECT session_json,answer_key_json FROM verified_boss_exam_attempts WHERE id=? AND user_id=?")
      .bind(start.attemptId, userId).first<{ session_json: string; answer_key_json: string }>();
    const session = JSON.parse(saved!.session_json) as { questions: Array<{ id: string; title: string; options: string[] }> };
    const key = JSON.parse(saved!.answer_key_json) as Array<{ correct: number; optionCount: number }>;
    for (let index = 0; index < key.length; index++) {
      const correct = index === 0 ? (key[index].correct + 1) % key[index].optionCount : key[index].correct;
      const answer = await post(`/api/boss-exams/${start.attemptId}/answer`, cookie, { index, answer: correct });
      expect(answer.status).toBe(200);
    }
    const submitted = await post(`/api/boss-exams/${start.attemptId}/submit`, cookie, {});
    expect(submitted.status).toBe(200);

    const weakPointKey = "boss-breast::" + session.questions[0].title;
    const stored = await env.DB.prepare("SELECT question_json,correct_index,misses FROM verified_rematch_questions WHERE user_id=? AND weak_point_key=?")
      .bind(userId, weakPointKey).first<{ question_json: string; correct_index: number; misses: number }>();
    expect(stored).toBeTruthy();
    expect(stored?.misses).toBe(1);
    const question = JSON.parse(stored!.question_json) as { options: string[]; feedback: string };

    const first = await post("/api/rematch/answer", cookie, { weakPointKey, selectedIndex: stored!.correct_index });
    expect(first.status).toBe(200);
    expect(await first.json()).toMatchObject({ correct: true, awardedXP: 10, correctStreak: 1, mastered: false });

    const second = await post("/api/rematch/answer", cookie, { weakPointKey, selectedIndex: stored!.correct_index });
    expect(second.status).toBe(200);
    expect(await second.json()).toMatchObject({ correct: true, awardedXP: 30, correctStreak: 2, mastered: true });

    const mastered = await post("/api/rematch/answer", cookie, { weakPointKey, selectedIndex: stored!.correct_index });
    expect(mastered.status).toBe(409);
    expect(await mastered.json()).toMatchObject({ error: "rematch_already_mastered", mastered: true });

    const ledger = await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total,MAX(amount) AS max_amount,COUNT(*) AS rows FROM xp_transactions WHERE user_id=? AND source='review' AND instr(idempotency_key,?)=1")
      .bind(userId, `rematch:${weakPointKey}:attempt:%`).first<{ total: number; max_amount: number; rows: number }>();
    expect(ledger?.total).toBe(40);
    expect(ledger?.max_amount).toBe(10);
    expect(ledger?.rows).toBe(4);
    expect(question.options.length).toBeGreaterThan(1);
  });

  it("allows only the exact review chunks tied to a completed Oral Exam", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Oral Review Test')").bind(userId).run();
    const sessionId = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO ai_oral_exam_sessions(id,user_id,topic,exam_profile,status,result_json) VALUES(?,?,?,'EBOPRAS','completed',?)")
      .bind(sessionId, userId, "Breast Surgery", JSON.stringify({ score: 7, maxScore: 10 })).run();
    const oralRow=await env.DB.prepare("SELECT id,user_id,status,result_json FROM ai_oral_exam_sessions WHERE id=?").bind(sessionId).first<any>();
    expect(oralRow).toMatchObject({id:sessionId,user_id:userId,status:"completed"});

    for (const [part, amount] of [[1,10],[2,10],[3,5]] as const) {
      const response = await post("/api/ranking/xp", cookie, {
        source: "review", amount, idempotencyKey: `oral-review:${sessionId}:part:${part}`,
      });
      const payload=await response.json();
      expect(response.status,JSON.stringify(payload)).toBe(200);
      expect(payload).toMatchObject({ awarded: amount });
    }
    const wrongAmount = await post("/api/ranking/xp", cookie, {
      source: "review", amount: 10, idempotencyKey: `oral-review:${sessionId}:part:4`,
    });
    expect(wrongAmount.status).toBe(403);

    const forged = await post("/api/ranking/xp", cookie, {
      source: "review", amount: 10, idempotencyKey: "rematch:forged-client-claim:part:1",
    });
    expect(forged.status).toBe(403);
  });
});
