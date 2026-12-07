import { env, exports } from "cloudflare:workers";
import { http, HttpResponse } from "msw";
import { afterEach, describe, expect, it } from "vitest";
import { network } from "./network";

const GEMINI_URL = /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/[^/]+:generateContent$/;
let userCounter = 0;

function geminiSuccess(payload: unknown) {
  return HttpResponse.json({
    candidates: [{ content: { parts: [{ text: JSON.stringify(payload) }] } }],
  });
}

function mockGemini(payload: unknown, status = 200) {
  network.use(http.post(GEMINI_URL, () => {
    if (status !== 200) return HttpResponse.json({ error: { status: "INVALID_ARGUMENT" } }, { status });
    return geminiSuccess(payload);
  }));
}

async function createAuthenticatedUser() {
  const email = `worker-test-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Integration Test", email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const rawCookie = response.headers.get("set-cookie") || "";
  const cookie = rawCookie
    .split(/,\\s*(?=[^;,]+=)/)
    .map((part) => part.split(";")[0].trim())
    .filter(Boolean)
    .join("; ");
  expect(cookie).toContain("session_token=");
  return cookie;
}

async function postAi(path: string, cookie: string, body: unknown) {
  return exports.default.fetch(new Request(`https://example.com${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      origin: "https://example.com",
    },
    body: JSON.stringify(body),
  }));
}

async function usageFor(userId: string, feature: string) {
  const row = await env.DB.prepare(
    "SELECT used, reserved FROM ai_feature_usage WHERE user_id=? AND feature=? AND usage_date=?"
  ).bind(userId, feature, new Date().toISOString().slice(0, 10)).first<{ used: number; reserved: number }>();
  return row || { used: 0, reserved: 0 };
}

async function userIdFromCookie(cookie: string) {
  const response = await exports.default.fetch(new Request("https://example.com/api/auth-status", {
    headers: { cookie, origin: "https://example.com" },
  }));
  expect(response.status).toBe(200);
  const data = await response.json() as { sessionFound: boolean };
  expect(data.sessionFound).toBe(true);
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.includes("session_token="));
  expect(token).toBeTruthy();
  const session = await env.DB.prepare("SELECT userId FROM session WHERE token=?")
    .bind(token!.slice(token!.indexOf("=") + 1)).first<{ userId: string }>();
  expect(session?.userId).toBeTruthy();
  return session!.userId;
}

afterEach(() => {
  // MSW handlers are reset by the shared setup file. Each test creates a fresh user.
});

describe("AI routes through the real Worker runtime and isolated D1", () => {
  it("commits one Tutor credit after a successful mocked Gemini response", async () => {
    const cookie = await createAuthenticatedUser();
    const userId = await userIdFromCookie(cookie);
    mockGemini({
      answer: "The flap is supplied by its named vascular pedicle.",
      keyPoints: ["Identify the pedicle", "Assess perfusion", "Protect venous drainage"],
      examPearls: [],
      memoryHook: "",
      miniRecall: [],
      clinicalApplication: "",
      sourceBasis: "General knowledge only",
      followUpQuestion: "What is the vascular basis?",
    });

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Flap physiology",
      mode: "teach",
      question: "Explain the vascular basis of a flap.",
      context: "Test context",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { response: { answer: string } };
    expect(body.response.answer).toContain("named vascular pedicle");
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
  });

  it("releases the Tutor reservation when Gemini returns a non-retryable error", async () => {
    const cookie = await createAuthenticatedUser();
    const userId = await userIdFromCookie(cookie);
    mockGemini({}, 400);

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Burns",
      mode: "teach",
      question: "Explain burn depth assessment.",
    });

    expect(response.status).toBe(502);
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 0, reserved: 0 });
  });

  it("persists a new Oral Exam session and consumes exactly one session credit", async () => {
    const cookie = await createAuthenticatedUser();
    const userId = await userIdFromCookie(cookie);
    mockGemini({
      nextQuestion: "A patient presents with a full-thickness defect. How would you assess it?",
      examinerFeedback: "Start with a structured assessment.",
    });

    const response = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start",
      topic: "Lower limb reconstruction",
      examProfile: "EBOPRAS",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { sessionId: string; nextQuestion: string };
    expect(body.sessionId).toBeTruthy();
    expect(body.nextQuestion).toContain("full-thickness defect");
    const saved = await env.DB.prepare(
      "SELECT status, topic, exam_profile FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(body.sessionId, userId).first<{ status: string; topic: string; exam_profile: string }>();
    expect(saved).toEqual({
      status: "active",
      topic: "Lower limb reconstruction",
      exam_profile: "EBOPRAS",
    });
    expect(await usageFor(userId, "ai_oral_exam")).toEqual({ used: 1, reserved: 0 });
  });
});
