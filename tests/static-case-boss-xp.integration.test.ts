import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `static-case-boss-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Static Case Boss Test", email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const cookie = (response.headers.get("set-cookie") || "")
    .split(/,\s*(?=[^;,]+=)/)
    .map((part) => part.split(";")[0].trim())
    .filter(Boolean)
    .join("; ");
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{ id: string }>();
  expect(user?.id).toBeTruthy();
  return { cookie, userId: user!.id };
}

async function post(cookie: string, path: string, body: unknown = {}) {
  return exports.default.fetch(new Request("https://example.com" + path, {
    method: "POST",
    headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: JSON.stringify(body),
  }));
}

describe("server-verified static Case Arena Boss Exams", () => {
  it("hides both static answer keys and verifies answers, Rematch and XP on the Worker", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const invalidLevel = await post(cookie, "/api/boss-exams/start", { worldId: "facial-trauma-boss", level: "medical-student" });
    expect(invalidLevel.status).toBe(400);
    for (const [worldId, expectedCount] of [["facial-trauma-boss", 9], ["panfacial-boss", 8]] as const) {
      const started = await post(cookie, "/api/boss-exams/start", { worldId, level: "board-candidate" });
      expect(started.status).toBe(201);
      const start = await started.json() as { attemptId: string; session: { questions: Array<{ id: string; correct: number; feedback: string; options: string[] }> } };
      expect(start.session.questions).toHaveLength(expectedCount);
      expect(start.session.questions.every(question => question.correct === -1 && question.feedback === "")).toBe(true);

      const saved = await env.DB.prepare("SELECT answer_key_json FROM verified_boss_exam_attempts WHERE id=? AND user_id=?")
        .bind(start.attemptId, userId).first<{ answer_key_json: string }>();
      const answerKey = JSON.parse(saved!.answer_key_json) as Array<{ correct: number; optionCount: number }>;
      expect(answerKey).toHaveLength(expectedCount);

      for (let index = 0; index < answerKey.length; index++) {
        const selected = index === 0 ? (answerKey[index].correct + 1) % answerKey[index].optionCount : answerKey[index].correct;
        const answer = await post(cookie, `/api/boss-exams/${start.attemptId}/answer`, { index, answer: selected });
        expect(answer.status).toBe(200);
        const result = await answer.json() as { correct: boolean; correctIndex: number; feedback: string };
        expect(result.correct).toBe(selected === answerKey[index].correct);
        expect(result.correctIndex).toBe(answerKey[index].correct);
        expect(result.feedback.length).toBeGreaterThan(0);
      }

      const submitted = await post(cookie, `/api/boss-exams/${start.attemptId}/submit`, {});
      expect(submitted.status).toBe(200);
      const result = await submitted.json() as { score: number; maxScore: number; awardedXP: number };
      expect(result).toMatchObject({ score: expectedCount - 1, maxScore: expectedCount });
      expect(result.awardedXP).toBeGreaterThan(0);

      const rematches = await env.DB.prepare("SELECT COUNT(*) AS total FROM verified_rematch_questions WHERE user_id=? AND source_attempt_id=?")
        .bind(userId, start.attemptId).first<{ total: number }>();
      expect(rematches?.total).toBe(1);

      const duplicate = await post(cookie, `/api/boss-exams/${start.attemptId}/submit`, {});
      expect(duplicate.status).toBe(200);
      expect(await duplicate.json()).toMatchObject({ score: expectedCount - 1, awardedXP: result.awardedXP, duplicate: true });
    }

    const ledger = await env.DB.prepare("SELECT COUNT(*) AS total FROM xp_transactions WHERE user_id=? AND source='boss' AND idempotency_key LIKE 'boss-exam:%'")
      .bind(userId).first<{ total: number }>();
    expect(ledger?.total).toBeGreaterThan(0);
  });
});
