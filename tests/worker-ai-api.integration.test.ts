import { env, exports } from "cloudflare:workers";
import { http, HttpResponse } from "msw";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { network } from "./network";
import { calculateFiveDomainAverage, computeCooldownSeconds } from "../worker/ai-reliability";
import { handleAdminMembersRoute } from "../worker/routes/admin-members";

const GEMINI_URL = /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/[^/]+:generateContent$/;
const PRIMARY_MODEL = "gemini-3.1-flash-lite";
const MODEL_CHAIN = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"];
let userCounter = 0;

function geminiSuccess(payload: unknown) {
  return HttpResponse.json({
    candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(payload) }] } }],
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
    .split(/,\s*(?=[^;,]+=)/)
    .map((part) => part.split(";")[0].trim())
    .filter(Boolean)
    .join("; ");
  expect(cookie).toContain("session_token=");
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?")
    .bind(email).first<{ id: string }>();
  expect(user?.id).toBeTruthy();
  return { cookie, userId: user!.id };
}

async function postAi(path: string, cookie: string, body: unknown, extraHeaders: Record<string,string> = {}) {
  return exports.default.fetch(new Request(`https://example.com${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      origin: "https://example.com",
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  }));
}

function mondayUtcUsageDate(now = new Date()) {
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}
async function usageFor(userId: string, feature: string) {
  const usageDate = feature === "ai_oral_exam" || feature === "ai_evaluator"
    ? mondayUtcUsageDate()
    : new Date().toISOString().slice(0, 10);
  const row = await env.DB.prepare(
    "SELECT used, reserved FROM ai_feature_usage WHERE user_id=? AND feature=? AND usage_date=?"
  ).bind(userId, feature, usageDate).first<{ used: number; reserved: number }>();
  return row || { used: 0, reserved: 0 };
}
async function globalUsageFor(day=new Date().toISOString().slice(0,10)) {
  const row=await env.DB.prepare("SELECT generations,reserved FROM ai_global_usage_daily WHERE day=?").bind(day).first<{generations:number;reserved:number}>();
  return row||{generations:0,reserved:0};
}

function oralFinalReport(history: Array<{question:string;answer:string}>, score: number | null = 8, rubricOverrides: Record<string, number> = {}) {
  return {
    summary: "A safe and structured performance.",
    score,
    maxScore: 10,
    strengths: ["Structured assessment"],
    criticalOmissions: [],
    weakPointTags: ["investigations"],
    rubricScores: {
      safety_and_prioritisation: score,
      clinical_knowledge: score,
      investigations_and_diagnosis: score,
      management_and_reconstruction: score,
      communication_and_structure: score,
      ...rubricOverrides,
    },
    caseSummary: "A plastic surgery clinical case.",
    prioritizedAssessment: ["Assess immediate safety and define the problem."],
    focusedHistoryAndExamination: ["Take a focused history and perform a targeted examination."],
    investigations: [],
    likelyDiagnosisAndClassification: "Clinical diagnosis based on the presented findings.",
    stepByStepManagement: [],
    biologicalOptimization: [],
    perioperativePlan: [],
    complicationsAndMonitoring: [],
    rehabilitationAndFollowUp: [],
    idealOralAnswer: "I would assess the patient systematically, identify immediate risks, and plan treatment according to the clinical findings.",
    questionReviews: history.map((turn) => ({
      question: turn.question,
      candidateAnswer: turn.answer,
      missingPoints: [],
      idealAnswer: "I would give a structured answer based on the clinical findings and patient safety.",
      expectedPoints: [],
      whyItMatters: "This supports safe and defensible clinical decision-making.",
    })),
  };
}


beforeEach(async () => {
  env.GOOGLE_TTS_API_KEY = "synthetic-google-tts-test-key";
  await env.DB.prepare("DELETE FROM tts_usage_user_monthly").run();
  await env.DB.prepare("DELETE FROM tts_usage_daily").run();
  await env.DB.prepare("DELETE FROM tts_usage_monthly").run();
  await env.DB.prepare("DELETE FROM ai_model_cooldown").run();
  await env.DB.prepare("DELETE FROM ai_cache").run();
  await env.DB.prepare("DELETE FROM ai_request_idempotency").run();
  await env.DB.prepare("DELETE FROM ai_reliability_metrics_daily").run();
  await env.DB.prepare("DELETE FROM ai_global_usage_reservations").run();
  await env.DB.prepare("DELETE FROM ai_global_usage_daily").run();
});

afterEach(() => {
  // MSW handlers are reset by the shared setup file. Each test creates a fresh user.
});

describe("authenticated flap atlas notes", () => {
  it("stores notes per account and flap, validates input, and supports deletion", async () => {
    const first = await createAuthenticatedUser();
    const second = await createAuthenticatedUser();
    const get = (cookie: string, flapId: string) => exports.default.fetch(new Request("https://example.com/api/flap-notes?flapId=" + encodeURIComponent(flapId), {
      method: "GET", headers: { cookie, origin: "https://example.com" },
    }));
    const put = (cookie: string, body: unknown) => exports.default.fetch(new Request("https://example.com/api/flap-notes", {
      method: "PUT", headers: { cookie, origin: "https://example.com", "content-type": "application/json" }, body: JSON.stringify(body),
    }));
    const remove = (cookie: string, body: unknown) => exports.default.fetch(new Request("https://example.com/api/flap-notes", {
      method: "DELETE", headers: { cookie, origin: "https://example.com", "content-type": "application/json" }, body: JSON.stringify(body),
    }));

    const invalid = await put(first.cookie, { flapId: "../alt", note: "unsafe path" });
    expect(invalid.status).toBe(400);
    const tooLong = await put(first.cookie, { flapId: "alt", note: "x".repeat(10001) });
    expect(tooLong.status).toBe(413);

    const saved = await put(first.cookie, { flapId: "alt", note: "Check perforator course before dissection." });
    expect(saved.status).toBe(200);
    expect((await saved.json() as any).saved).toBe(true);

    const own = await get(first.cookie, "alt");
    expect((await own.json() as any).note.note).toBe("Check perforator course before dissection.");
    const isolated = await get(second.cookie, "alt");
    expect((await isolated.json() as any).note).toBeNull();

    const deleted = await remove(first.cookie, { flapId: "alt" });
    expect(deleted.status).toBe(200);
    expect((await get(first.cookie, "alt").then(r => r.json()) as any).note).toBeNull();
  });

  it("requires an authenticated account for note access", async () => {
    const response = await exports.default.fetch(new Request("https://example.com/api/flap-notes?flapId=alt", {
      method: "GET", headers: { origin: "https://example.com" },
    }));
    expect(response.status).toBe(401);
  });
});

describe("account analytics consent route", () => {
  it("returns the default consent state and persists explicit consent changes", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const get = () => exports.default.fetch(new Request("https://example.com/api/account/analytics-consent", {
      method: "GET", headers: { cookie, origin: "https://example.com" },
    }));
    const post = (body: unknown) => exports.default.fetch(new Request("https://example.com/api/account/analytics-consent", {
      method: "POST",
      headers: { cookie, origin: "https://example.com", "content-type": "application/json" },
      body: JSON.stringify(body),
    }));

    const initial = await get();
    expect(initial.status).toBe(200);
    expect(await initial.json()).toEqual({ consent: false, updatedAt: null });

    const invalid = await post({ consent: "yes" });
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toEqual({ error: "invalid_consent_value" });

    const enabled = await post({ consent: true });
    expect(enabled.status).toBe(200);
    expect(await enabled.json()).toEqual({ consent: true, updated: true });

    const persisted = await get();
    expect(persisted.status).toBe(200);
    const persistedBody = await persisted.json() as { consent: boolean; updatedAt: string | null };
    expect(persistedBody.consent).toBe(true);
    expect(persistedBody.updatedAt).toBeTruthy();

    const row = await env.DB.prepare(
      "SELECT analytics_consent AS consent FROM member_profiles WHERE user_id=?"
    ).bind(userId).first<{ consent: number }>();
    expect(row?.consent).toBe(1);
  });

  it("rejects malformed JSON and requires an authenticated session", async () => {
    const { cookie } = await createAuthenticatedUser();
    const malformed = await exports.default.fetch(new Request("https://example.com/api/account/analytics-consent", {
      method: "POST",
      headers: { cookie, origin: "https://example.com", "content-type": "application/json" },
      body: "{",
    }));
    expect(malformed.status).toBe(400);
    expect(await malformed.json()).toEqual({ error: "invalid_request" });

    const unauthenticated = await exports.default.fetch(new Request("https://example.com/api/account/analytics-consent", {
      method: "GET", headers: { origin: "https://example.com" },
    }));
    expect(unauthenticated.status).toBe(401);
  });
});

describe("AI routes through the real Worker runtime and isolated D1", () => {
  it("uses the validated rubric mean and persists critical omission feedback", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const history = Array.from({ length: 5 }, (_, index) => ({
      question: `Clinical question ${index + 1}: assess and manage the case.`,
      answer: "I would assess the patient, examine the injury, and plan treatment according to the findings.",
    }));
    mockGemini({ nextQuestion: "How would you manage the injury?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Major limb trauma", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const { sessionId } = await started.json() as { sessionId: string };
    const setup = await env.DB.prepare(
      "UPDATE ai_oral_exam_sessions SET turns_json=? WHERE id=? AND user_id=?"
    ).bind(JSON.stringify(history.slice(0, 4)), sessionId, userId).run();
    expect(setup.meta?.changes).toBe(1);
    const report = oralFinalReport(history, 9, {
      safety_and_prioritisation: 5,
      clinical_knowledge: 9,
      investigations_and_diagnosis: 9,
      management_and_reconstruction: 9,
      communication_and_structure: 9,
    });
    report.criticalOmissions = [
      "The candidate did not recognise limb-threatening vascular compromise and did not describe urgent vascular assessment.",
    ];
    mockGemini(report);
    const response = await postAi("/api/ai/oral-exam", cookie, {
      stage: "continue", sessionId, topic: "Major limb trauma",
      examProfile: "EBOPRAS", history,
    });
    expect(response.status).toBe(200);
    const body = await response.json() as { score: number; criticalOmissions: string[] };
    expect(body.score).toBe(8.2);
    expect(body.criticalOmissions).toEqual(report.criticalOmissions);
    const persisted = await env.DB.prepare(
      "SELECT score, evaluation_json FROM ai_evaluations WHERE user_id=? AND oral_session_id=?"
    ).bind(userId, sessionId).first<{ score: number; evaluation_json: string }>();
    expect(persisted?.score).toBe(8.2);
    expect(JSON.parse(persisted!.evaluation_json).criticalOmissions).toEqual(report.criticalOmissions);
  });

  it("commits one Tutor credit after a successful mocked Gemini response", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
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
    const metric = await env.DB.prepare(
      "SELECT feature, model, outcome, category, attempt_count, fallback_used FROM ai_provider_metrics ORDER BY id DESC LIMIT 1"
    ).first<{ feature: string; model: string; outcome: string; category: string; attempt_count: number; fallback_used: number }>();
    expect(metric).toEqual({ feature: "ai_tutor", model: PRIMARY_MODEL, outcome: "success", category: "success", attempt_count: 1, fallback_used: 0 });
  });

  it("releases the Tutor reservation when Gemini returns malformed JSON", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    network.use(http.post(GEMINI_URL, () => HttpResponse.json({
      candidates: [{ content: { parts: [{ text: "{not-valid-json" }] } }],
    })));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Burns",
      mode: "teach",
      question: "Explain burn depth assessment.",
    });

    expect(response.status).toBe(502);
    expect((await response.json() as { error: string }).error).toBe("ai_temporarily_unavailable");
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 0, reserved: 0 });
    expect(await globalUsageFor()).toEqual({ generations: 0, reserved: 0 });
  });

  it("releases the Tutor reservation when Gemini network requests fail", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    network.use(http.post(GEMINI_URL, () => HttpResponse.error()));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Burns",
      mode: "teach",
      question: "Explain burn depth assessment.",
    });

    expect(response.status).toBe(502);
    expect((await response.json() as { error: string }).error).toBe("ai_temporarily_unavailable");
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 0, reserved: 0 });
  }, 20000);

  it("hides Gemini 503 details and releases the Tutor reservation after provider retries", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({}, 503);
    const response = await postAi("/api/ai/tutor", cookie, { topic: "Lower limb reconstruction", mode: "teach", question: "Explain local flap options." });
    expect(response.status).toBe(502);
    const body = await response.json() as { error: string; message: string };
    expect(body.error).toBe("ai_temporarily_unavailable");
    expect(body.message).not.toContain("gemini");
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 0, reserved: 0 });
  });
  it("omits unsupported temperature generation config for Gemini 3.x", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    let config: Record<string, unknown> | undefined;
    network.use(http.post(GEMINI_URL, async ({ request }) => {
      const body = await request.json() as { generationConfig?: Record<string, unknown> };
      config = body.generationConfig;
      return geminiSuccess({ answer: "A flap is tissue transferred with its own blood supply.", keyPoints: ["Vascularity is preserved"], examPearls: [], memoryHook: "", miniRecall: [], clinicalApplication: "", sourceBasis: "General knowledge only", followUpQuestion: "" });
    }));
    const response = await postAi("/api/ai/tutor", cookie, { topic: "Flap physiology", mode: "teach", question: "Define a flap." });
    expect(response.status).toBe(200);
    expect(config).toEqual({ responseMimeType: "application/json", maxOutputTokens: 2800 });
    expect(config).not.toHaveProperty("temperature");
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
  });
  it("retries a transient Gemini 503 once before returning a Tutor response", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    let attempts = 0;
    network.use(http.post(GEMINI_URL, () => {
      attempts += 1;
      if (attempts === 1) return HttpResponse.json({ error: { status: "UNAVAILABLE" } }, { status: 503 });
      return geminiSuccess({ answer: "ALT flap perforators may be septocutaneous or musculocutaneous; musculocutaneous perforators commonly traverse vastus lateralis.", keyPoints: ["Trace the descending branch of the LCFA", "Identify the perforator course", "Preserve venae comitantes"], examPearls: [], memoryHook: "", miniRecall: [], clinicalApplication: "", sourceBasis: "General knowledge only", followUpQuestion: "How do you distinguish septocutaneous from musculocutaneous perforators?" });
    }));
    const response = await postAi("/api/ai/tutor", cookie, { topic: "ALT flap anatomy", mode: "teach", question: "Describe the perforator course." });
    expect(response.status).toBe(200);
    expect(attempts).toBe(2);
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
  });

  it("uses the available learner model chain for Tutor responses without calling exhausted models", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const seen: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1]?.split(":")[0] || "";
      seen.push(model);
      if (model === PRIMARY_MODEL) return HttpResponse.json({ error: { status: "UNAVAILABLE" } }, { status: 503 });
      return geminiSuccess({ answer: "The descending branch of the lateral circumflex femoral artery runs between rectus femoris and vastus lateralis.", keyPoints: ["Identify the descending branch", "Map perforators", "Preserve venous drainage"], examPearls: [], memoryHook: "", miniRecall: [], clinicalApplication: "", sourceBasis: "General knowledge only", followUpQuestion: "What are the two main perforator patterns?" });
    }));
    const response = await postAi("/api/ai/tutor", cookie, { topic: "ALT flap anatomy", mode: "challenge", question: "Where do the perforators usually pass?" });
    expect(response.status).toBe(200);
    expect(seen).toEqual(MODEL_CHAIN.slice(0, 2));
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
    const metric = await env.DB.prepare(
      "SELECT model, outcome, category, fallback_reason, fallback_from_model, attempt_count, fallback_used, primary_status_code, primary_provider_status, primary_provider_reason, primary_quota_metric, primary_quota_limit, primary_retry_after_seconds FROM ai_provider_metrics ORDER BY id DESC LIMIT 1"
    ).first<{ model: string; outcome: string; category: string; fallback_reason: string; fallback_from_model: string; attempt_count: number; fallback_used: number; primary_status_code: number; primary_provider_status: string; primary_provider_reason: string; primary_quota_metric: string; primary_quota_limit: string; primary_retry_after_seconds: number }>();
    expect(metric).toEqual({
      model: MODEL_CHAIN[1], outcome: "success", category: "fallback_success",
      fallback_reason: "provider_unavailable", fallback_from_model: PRIMARY_MODEL,
      attempt_count: 2, fallback_used: 1, primary_status_code: 503,
      primary_provider_status: "UNAVAILABLE", primary_provider_reason: null,
      primary_quota_metric: null, primary_quota_limit: null, primary_retry_after_seconds: null
    });
  });
  it("keeps AI model diagnostics private from non-admin accounts", async () => {
    const { cookie } = await createAuthenticatedUser();
    const response = await exports.default.fetch(new Request("https://example.com/api/admin/ai-metrics", {
      headers: { cookie, origin: "https://example.com" },
    }));
    expect(response.status).toBe(403);
    expect((await response.json() as { error: string }).error).toBe("forbidden");
  });

  it("releases the Tutor reservation when Gemini returns a non-retryable error", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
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
    const { cookie, userId } = await createAuthenticatedUser();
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

  it("saves an Evaluator result before committing its credit", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({
      score: 7.5, maxScore: 10, overall: "A structured answer with a few important omissions.",
      strengths: ["Clear assessment"], missingPoints: ["Vascular examination"], criticalOmissions: [],
      clinicalReasoning: "The reasoning is mostly appropriate.", communication: "The answer is structured.",
      improvedAnswer: "I would begin with a focused history and examination.",
      nextDrill: "Practise the vascular assessment.", weakPointTags: ["vascular-assessment"],
    });
    const response = await postAi("/api/ai/evaluate", cookie, {
      topic: "Lower limb trauma", question: "How would you assess this patient?",
      answer: "I would assess the limb, check perfusion and sensation, and document the findings.",
    });
    expect(response.status).toBe(200);
    const body = await response.json() as { evaluationId: string; evaluation: { score: number }; usage: { used: number } };
    expect(body.evaluation.score).toBe(7.5);
    expect(body.evaluationId).toBeTruthy();
    expect(body.usage.used).toBe(1);
    const saved = await env.DB.prepare(
      "SELECT score, weak_point_tags_json FROM ai_evaluations WHERE id=? AND user_id=?"
    ).bind(body.evaluationId, userId).first<{ score: number; weak_point_tags_json: string }>();
    expect(saved?.score).toBe(7.5);
    expect(JSON.parse(saved!.weak_point_tags_json)).toContain("vascular-assessment");
    expect(await usageFor(userId, "ai_evaluator")).toEqual({ used: 1, reserved: 0 });
  });

  it("uses SQLite-compatible UTC week bounds and the same weekly league in season and profile", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles (user_id,display_name) VALUES (?,'Weekly Boundary Test')").bind(userId).run();
    const monday = new Date(Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth(),new Date().getUTCDate(),12,0,0));
    monday.setUTCDate(monday.getUTCDate()-((monday.getUTCDay()+6)%7));
    const mondaySql=monday.toISOString().slice(0,19).replace("T"," ");
    const previousSundaySql=new Date(monday.getTime()-86400000).toISOString().slice(0,19).replace("T"," ");
    await env.DB.batch([
      env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key,created_at) VALUES(?,?,'learn',600,?,?)").bind(crypto.randomUUID(),userId,"weekly-monday-"+userId,mondaySql),
      env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key,created_at) VALUES(?,?,'learn',6000,?,?)").bind(crypto.randomUUID(),userId,"weekly-sunday-"+userId,previousSundaySql),
    ]);
    const season=await exports.default.fetch(new Request("https://example.com/api/ranking/season",{headers:{cookie,origin:"https://example.com"}}));
    expect(season.status).toBe(200);
    const seasonBody=await season.json() as any;
    expect(seasonBody.you.xp).toBe(600);
    expect(seasonBody.league.name).toBe("Silver");
    const profile=await exports.default.fetch(new Request("https://example.com/api/ranking/profile?userId="+encodeURIComponent(userId),{headers:{cookie,origin:"https://example.com"}}));
    const profileBody=await profile.json() as any;
    expect(profileBody.profile.weeklyXP).toBe(600);
    expect(profileBody.profile.league).toBe("Silver");
  });

  it("enforces a combined 500 XP daily cap across verified sources", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'XP Cap Test')").bind(userId).run();
    for (const topic of ["Breast::Anatomy", "Hand::Tendon", "Trauma::Open fracture"]) {
      await env.DB.prepare(
        "INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,completed_stage_mask,status,awarded_xp,expires_at,completed_at) VALUES(?,?,?,'framework',15,'completed',40,datetime('now','+1 day'),CURRENT_TIMESTAMP)"
      ).bind(crypto.randomUUID(), userId, topic).run();
    }
    for (let index = 0; index < 5; index++) {
      await env.DB.prepare("INSERT INTO verified_flashcard_reviews(id,user_id,card_id,rating) VALUES(?,?,?,'good')")
        .bind(crypto.randomUUID(), userId, "cap-card-" + index).run();
    }
    await env.DB.prepare(
      "INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) VALUES(?,?,'oral',440,?,'{}')"
    ).bind(crypto.randomUUID(), userId, "cap-test-seed-" + userId).run();

    const first = await postAi("/api/ranking/xp", cookie, {
      source: "quest", amount: 60, idempotencyKey: "quest:quest-topics-3",
    });
    expect(first.status).toBe(200);
    expect(await first.json()).toMatchObject({ awarded: 60 });

    const overflow = await postAi("/api/ranking/xp", cookie, {
      source: "quest", amount: 50, idempotencyKey: "quest:quest-review-5",
    });
    expect(overflow.status).toBe(429);
    expect((await overflow.json() as { error: string; cap: number }))
      .toMatchObject({ error: "daily_xp_global_cap", cap: 500 });
  });

  it("rejects oversized XP metadata after verifying the reward source", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Metadata XP Test')").bind(userId).run();
    await env.DB.prepare(
      "INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,completed_stage_mask,status,awarded_xp,expires_at,completed_at) VALUES(?,?,?,'framework',15,'completed',40,datetime('now','+1 day'),CURRENT_TIMESTAMP)"
    ).bind(crypto.randomUUID(), userId, "Breast::Anatomy").run();
    const response=await postAi("/api/ranking/xp",cookie,{
      source:"achievement",amount:50,idempotencyKey:"achievement:first-topic",metadata:{payload:"x".repeat(1100)}
    });
    expect(response.status).toBe(400);
    expect((await response.json() as {error:string})).toMatchObject({error:"xp_metadata_too_large"});
  });

  it("rejects out-of-range Evaluator scores and releases the reserved credit", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({
      score: 85, maxScore: 100, overall: "Invalid score scale.",
      strengths: ["Structured answer"], missingPoints: [], criticalOmissions: [],
      clinicalReasoning: "Clinical reasoning was assessed.", communication: "Communication was assessed.",
      improvedAnswer: "A structured answer.", nextDrill: "Repeat the case.", weakPointTags: ["clinical assessment"],
    });
    const response = await postAi("/api/ai/evaluate", cookie, {
      topic: "Hand trauma", question: "How would you assess this injury?",
      answer: "I would assess the wound, circulation, sensation and tendon function.",
    });
    expect(response.status).toBe(502);
    const saved = await env.DB.prepare("SELECT COUNT(*) AS count FROM ai_evaluations WHERE user_id=?").bind(userId).first<{count:number}>();
    expect(saved?.count).toBe(0);
    expect(await usageFor(userId, "ai_evaluator")).toEqual({ used: 0, reserved: 0 });
  });

  it("replays an Evaluator request with the same idempotency key without another provider call", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, () => {
      providerCalls += 1;
      return geminiSuccess({
        score: 7.56, maxScore: 10, overall: "A good structured answer.",
        strengths: ["Good clinical assessment"], missingPoints: ["Add targeted investigations."],
        criticalOmissions: [], clinicalReasoning: "The reasoning was appropriate.",
        communication: "The answer was clear.", improvedAnswer: "I would assess the patient systematically and plan treatment.",
        nextDrill: "Practise investigations.", weakPointTags: ["vascular-assessment"],
      });
    }));
    const body = {
      topic: "Hand trauma", question: "How would you assess this injury?",
      answer: "I would assess the wound, circulation, sensation and tendon function.",
    };
    const headers = { "Idempotency-Key": "evaluator-idempotency-001" };
    const first = await postAi("/api/ai/evaluate", cookie, body, headers);
    const second = await postAi("/api/ai/evaluate", cookie, body, headers);
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(providerCalls).toBe(1);
    const firstBody = await first.json() as any;
    const secondBody = await second.json() as any;
    expect(firstBody.evaluation.score).toBe(7.6);
    expect(firstBody.evaluation.maxScore).toBe(10);
    expect(firstBody.evaluation.weakPointTags).toContain("vascular-assessment");
    expect(secondBody.evaluationId).toBe(firstBody.evaluationId);
    const saved = await env.DB.prepare("SELECT COUNT(*) AS count FROM ai_evaluations WHERE user_id=?").bind(userId).first<{count:number}>();
    expect(saved?.count).toBe(1);
    expect(await usageFor(userId, "ai_evaluator")).toEqual({ used: 1, reserved: 0 });
  });

  it("rejects an Evaluator request at the Free weekly limit without calling Gemini", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const todayDate = new Date(); todayDate.setUTCDate(todayDate.getUTCDate()-((todayDate.getUTCDay()+6)%7)); const today = todayDate.toISOString().slice(0, 10);
    await env.DB.prepare(
      "INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Quota Test')"
    ).bind(userId).run();
    await env.DB.prepare(
      "INSERT INTO ai_feature_usage (user_id, feature, usage_date, used, reserved) VALUES (?, 'ai_evaluator', ?, 1, 0)"
    ).bind(userId, today).run();
    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, () => {
      providerCalls += 1;
      return geminiSuccess({});
    }));
    const response = await postAi("/api/ai/evaluate", cookie, {
      topic: "Hand trauma", question: "How would you assess this injury?",
      answer: "I would assess the wound, circulation, sensation and tendon function.",
    });
    expect(response.status).toBe(429);
    expect((await response.json() as { error: string }).error).toBe("ai_quota_exceeded");
    expect(providerCalls).toBe(0);
    expect(await usageFor(userId, "ai_evaluator")).toEqual({ used: 1, reserved: 0 });
  });

  it("exposes the recalibrated Free and Pro AI quota defaults", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    const response=await exports.default.fetch(new Request("https://example.com/api/entitlements",{headers:{cookie,origin:"https://example.com"}}));
    expect(response.status).toBe(200);
    const body=await response.json() as {features:Record<string,{limit:number}>};
    expect(body.features.ai_oral_exam.limit).toBe(1);
    expect(body.features.ai_evaluator.limit).toBe(1);
    expect(body.features.ai_tutor.limit).toBe(5);
    await env.DB.prepare("INSERT INTO user_entitlements(user_id,plan,status,source) VALUES(?,'pro','active','manual') ON CONFLICT(user_id) DO UPDATE SET plan='pro',status='active',source='manual',current_period_end=NULL")
      .bind(userId).run();
    const proResponse=await exports.default.fetch(new Request("https://example.com/api/entitlements",{headers:{cookie,origin:"https://example.com"}}));
    expect(proResponse.status).toBe(200);
    const proBody=await proResponse.json() as {features:Record<string,{limit:number}>};
    expect(proBody.features.ai_oral_exam.limit).toBe(10000);
    expect(proBody.features.ai_evaluator.limit).toBe(10000);
    expect(proBody.features.ai_tutor.limit).toBe(10000);
  });

  it("reports weekly Evaluator usage accurately in the AI performance summary", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    const weekStart=new Date();weekStart.setUTCHours(0,0,0,0);weekStart.setUTCDate(weekStart.getUTCDate()-((weekStart.getUTCDay()+6)%7));
    const weekKey=weekStart.toISOString().slice(0,10);
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Summary Test')").bind(userId).run();
    await env.DB.prepare("INSERT INTO ai_feature_usage (user_id,feature,usage_date,used,reserved) VALUES(?,'ai_evaluator',?,1,0)").bind(userId,weekKey).run();
    await env.DB.prepare("INSERT INTO ai_feature_usage (user_id,feature,usage_date,used,reserved) VALUES(?,'ai_oral_exam',?,1,0)").bind(userId,weekKey).run();
    const response=await exports.default.fetch(new Request("https://example.com/api/ai/summary",{headers:{cookie,origin:"https://example.com"}}));
    expect(response.status).toBe(200);
    const body=await response.json() as {usage:{used:number;limit:number;plan:string;period:string}};
    expect(body.usage).toMatchObject({used:1,limit:1,plan:"free",period:"weekly"});
  });

  it("blocks new Tutor, Evaluator and Oral Exam starts at the global UTC-day cap without consuming personal credits", async () => {
    const tutor=await createAuthenticatedUser();
    const evaluator=await createAuthenticatedUser();
    const oral=await createAuthenticatedUser();
    const today=new Date().toISOString().slice(0,10);
    await env.DB.prepare("INSERT INTO ai_global_usage_daily(day,generations,reserved) VALUES(?,400,0)").bind(today).run();
    let providerCalls=0;
    network.use(http.post(GEMINI_URL,()=>{providerCalls++;return geminiSuccess({});}));

    const tutorResponse=await postAi("/api/ai/tutor",tutor.cookie,{topic:"Burns",mode:"teach",question:"Explain burn depth assessment."});
    const evaluatorResponse=await postAi("/api/ai/evaluate",evaluator.cookie,{topic:"Hand trauma",question:"How would you assess this injury?",answer:"I would assess circulation, sensation, movement and the wound."});
    const oralResponse=await postAi("/api/ai/oral-exam",oral.cookie,{stage:"start",topic:"Hand trauma",examProfile:"EBOPRAS"});

    for(const response of [tutorResponse,evaluatorResponse,oralResponse]){
      expect(response.status).toBe(503);
      expect(await response.json()).toMatchObject({error:"ai_capacity_temporarily_paused",resetsAt:"00:00 UTC"});
    }
    expect(providerCalls).toBe(0);
    expect(await usageFor(tutor.userId,"ai_tutor")).toEqual({used:0,reserved:0});
    expect(await usageFor(evaluator.userId,"ai_evaluator")).toEqual({used:0,reserved:0});
    expect(await usageFor(oral.userId,"ai_oral_exam")).toEqual({used:0,reserved:0});
    expect(await globalUsageFor()).toEqual({generations:400,reserved:0});
    const metrics=await env.DB.prepare("SELECT feature,event,count FROM ai_reliability_metrics_daily WHERE event='global_budget_exhausted' ORDER BY feature").all<{feature:string;event:string;count:number}>();
    expect(metrics.results).toEqual([
      {feature:"ai_evaluator",event:"global_budget_exhausted",count:1},
      {feature:"ai_oral_exam",event:"global_budget_exhausted",count:1},
      {feature:"ai_tutor",event:"global_budget_exhausted",count:1}
    ]);
  });

  it("atomically admits only one concurrent request when one global generation slot remains", async () => {
    const first=await createAuthenticatedUser();
    const second=await createAuthenticatedUser();
    const today=new Date().toISOString().slice(0,10);
    await env.DB.prepare("INSERT INTO ai_global_usage_daily(day,generations,reserved) VALUES(?,399,0)").bind(today).run();
    let providerCalls=0;
    network.use(http.post(GEMINI_URL,()=>{
      providerCalls++;
      return geminiSuccess({answer:"A flap transfers tissue with its own blood supply.",keyPoints:["Independent vascular supply"],examPearls:[],memoryHook:"",miniRecall:[],clinicalApplication:"",sourceBasis:"General knowledge",followUpQuestion:"What is a pedicle?"});
    }));
    const responses=await Promise.all([
      postAi("/api/ai/tutor",first.cookie,{topic:"Flap physiology",mode:"teach",question:"What defines a flap?"}),
      postAi("/api/ai/tutor",second.cookie,{topic:"Flap physiology",mode:"teach",question:"What defines a flap?"})
    ]);
    expect(responses.map(r=>r.status).sort()).toEqual([200,503]);
    expect(providerCalls).toBe(1);
    const usages=await Promise.all([usageFor(first.userId,"ai_tutor"),usageFor(second.userId,"ai_tutor")]);
    expect(usages.filter(x=>x.used===1&&x.reserved===0)).toHaveLength(1);
    expect(usages.filter(x=>x.used===0&&x.reserved===0)).toHaveLength(1);
    expect(await globalUsageFor()).toEqual({generations:400,reserved:0});
  });

  it("allows a validated active Oral Exam turn to use the protected 15 percent grace buffer", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    mockGemini({nextQuestion:"How would you assess the patient?"});
    const started=await postAi("/api/ai/oral-exam",cookie,{stage:"start",topic:"Hand trauma",examProfile:"EBOPRAS"});
    expect(started.status).toBe(200);
    const startBody=await started.json() as {sessionId:string;nextQuestion:string};
    const today=new Date().toISOString().slice(0,10);
    await env.DB.prepare("UPDATE ai_global_usage_daily SET generations=400,reserved=0 WHERE day=?").bind(today).run();
    mockGemini({nextQuestion:"Which investigations would you request?",examinerFeedback:"Explain the purpose of each investigation."});
    const continued=await postAi("/api/ai/oral-exam",cookie,{
      stage:"continue",sessionId:startBody.sessionId,topic:"Hand trauma",examProfile:"EBOPRAS",
      history:[{question:startBody.nextQuestion,answer:"I would assess vascular status, sensation, tendon function and request appropriate radiographs."}]
    });
    expect(continued.status).toBe(200);
    expect((await continued.json() as {nextQuestion:string}).nextQuestion).toContain("investigations");
    expect(await usageFor(userId,"ai_oral_exam")).toEqual({used:1,reserved:0});
    expect(await globalUsageFor()).toEqual({generations:401,reserved:0});
  });

  it("reclaims expired global reservations atomically before admitting the next request", async () => {
    const {cookie}=await createAuthenticatedUser();
    const today=new Date().toISOString().slice(0,10);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO ai_global_usage_daily(day,generations,reserved) VALUES(?,0,1)").bind(today),
      env.DB.prepare("INSERT INTO ai_global_usage_reservations(id,day,feature,status,expires_at) VALUES(? ,?,'ai_tutor','reserved',?)").bind("expired-global-reservation",today,"2000-01-01T00:00:00.000Z")
    ]);
    mockGemini({answer:"A flap transfers tissue with its own blood supply.",keyPoints:["Independent vascular supply"],examPearls:[],memoryHook:"",miniRecall:[],clinicalApplication:"",sourceBasis:"General knowledge",followUpQuestion:"What is a pedicle?"});
    const response=await postAi("/api/ai/tutor",cookie,{topic:"Flap physiology",mode:"teach",question:"What defines a flap?"});
    expect(response.status).toBe(200);
    expect(await globalUsageFor()).toEqual({generations:1,reserved:0});
    const expired=await env.DB.prepare("SELECT status FROM ai_global_usage_reservations WHERE id='expired-global-reservation'").first<{status:string}>();
    expect(expired?.status).toBe("expired");
  });

  it("continues and reloads an Oral Exam session without consuming another session credit", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({ nextQuestion: "What investigations would you request first?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Hand trauma", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const startBody = await started.json() as { sessionId: string; nextQuestion: string };
    expect(startBody.sessionId).toBeTruthy();

    mockGemini({
      nextQuestion: "How would the findings change your management?",
      examinerFeedback: "Good start. Explain the purpose of each investigation.",
    });
    const continued = await postAi("/api/ai/oral-exam", cookie, {
      stage: "continue", sessionId: startBody.sessionId, topic: "Hand trauma",
      examProfile: "EBOPRAS",
      history: [{ question: startBody.nextQuestion, answer: "I would request radiographs and assess vascular and tendon function." }],
    });
    expect(continued.status).toBe(200);
    const continueBody = await continued.json() as { nextQuestion: string };
    expect(continueBody.nextQuestion).toContain("management");

    const detail = await exports.default.fetch(new Request(
      `https://example.com/api/ai/oral-exam/session?id=${encodeURIComponent(startBody.sessionId)}`,
      { headers: { cookie, origin: "https://example.com" } },
    ));
    expect(detail.status).toBe(200);
    const detailBody = await detail.json() as { session: { status: string; turns: Array<{ question: string; answer: string }>; currentQuestion: string; pendingAnswer: string } };
    expect(detailBody.session.status).toBe("active");
    expect(detailBody.session.turns).toHaveLength(1);
    expect(detailBody.session.turns[0].answer).toContain("radiographs");
    expect(detailBody.session.currentQuestion).toContain("management");
    expect(detailBody.session.pendingAnswer).toBe("");

    const list = await exports.default.fetch(new Request(
      "https://example.com/api/ai/oral-exam/sessions",
      { headers: { cookie, origin: "https://example.com" } },
    ));
    expect(list.status).toBe(200);
    const listBody = await list.json() as { sessions: Array<{ id: string; status: string; turnCount: number }> };
    expect(listBody.sessions.some((session) =>
      session.id === startBody.sessionId && session.status === "active" && session.turnCount === 1
    )).toBe(true);
    expect(await usageFor(userId, "ai_oral_exam")).toEqual({ used: 1, reserved: 0 });
  });


  it("allows only one concurrent Tutor request to consume the final Free credit", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const today = new Date().toISOString().slice(0, 10);
    await env.DB.prepare(
      "INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Concurrency Test')"
    ).bind(userId).run();
    await env.DB.prepare(
      "INSERT INTO ai_feature_usage (user_id, feature, usage_date, used, reserved) VALUES (?, 'ai_tutor', ?, 4, 0)"
    ).bind(userId, today).run();

    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, () => {
      providerCalls += 1;
      return geminiSuccess({
        answer: "A flap depends on its vascular pedicle.",
        keyPoints: ["Identify the pedicle"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "How do you assess flap perfusion?",
      });
    }));

    const requests = await Promise.all([
      postAi("/api/ai/tutor", cookie, {
        topic: "Flap physiology", mode: "teach",
        question: "Explain the vascular basis of a flap.",
      }),
      postAi("/api/ai/tutor", cookie, {
        topic: "Flap physiology", mode: "teach",
        question: "How do you assess flap perfusion?",
      }),
    ]);

    const statuses = requests.map((response) => response.status).sort((a, b) => a - b);
    expect(statuses).toEqual([200, 429]);
    const rejected = requests.find((response) => response.status === 429)!;
    expect((await rejected.json() as { error: string }).error).toBe("ai_quota_exceeded");
    expect(providerCalls).toBe(1);
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 5, reserved: 0 });
  });


  it("allows only one concurrent Free Oral Exam start within the weekly allowance", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, () => {
      providerCalls += 1;
      return geminiSuccess({ nextQuestion: "How would you assess the defect?", examinerFeedback: "Use a structured assessment." });
    }));
    const requests = await Promise.all([
      postAi("/api/ai/oral-exam", cookie, { stage: "start", topic: "Lower limb reconstruction", examProfile: "EBOPRAS" }),
      postAi("/api/ai/oral-exam", cookie, { stage: "start", topic: "Breast reconstruction", examProfile: "EBOPRAS" }),
    ]);
    expect(requests.map((response) => response.status).sort((a,b)=>a-b)).toEqual([200,429]);
    const accepted = requests.find((response)=>response.status===200)!;
    const rejected = requests.find((response)=>response.status===429)!;
    expect((await accepted.json() as {sessionId:string}).sessionId).toBeTruthy();
    expect((await rejected.json() as {error:string}).error).toBe("ai_quota_exceeded");
    expect(providerCalls).toBe(1);
    const sessions = await env.DB.prepare("SELECT COUNT(*) AS count FROM ai_oral_exam_sessions WHERE user_id=?")
      .bind(userId).first<{count:number}>();
    expect(sessions?.count).toBe(1);
    expect(await usageFor(userId,"ai_oral_exam")).toEqual({used:1,reserved:0});
  });
  it("uses the shared model fallback when translation returns malformed JSON", async () => {
    const { cookie } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (model === PRIMARY_MODEL) {
        return HttpResponse.json({ candidates: [{ content: { parts: [{ text: "{invalid-json" }] } }] });
      }
      return geminiSuccess({ translation: "Flep kendi kan dolaşımına sahiptir." });
    }));

    const response = await exports.default.fetch(new Request("https://example.com/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://example.com", cookie },
      body: JSON.stringify({
        contentType: "lesson",
        contentId: `fallback-test-${Date.now()}-${++userCounter}`,
        sourceText: "A flap has its own blood supply.",
        targetLang: "tr",
      }),
    }));

    expect(response.status).toBe(200);
    const stream = await response.text();
    expect(stream).toContain("Flep kendi kan dolaşımına sahiptir.");
    expect(requestedModels).toEqual(MODEL_CHAIN.slice(0, 2));
  });

  it("falls back when the primary Gemini model returns valid JSON with an invalid Tutor response schema", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (model === PRIMARY_MODEL) {
        return geminiSuccess({ answer: "", keyPoints: [], examPearls: [] });
      }
      return geminiSuccess({
        answer: "A flap transfers tissue with its own blood supply.",
        keyPoints: ["Preserve the vascular pedicle"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "",
      });
    }));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Flap physiology",
      mode: "teach",
      question: "What defines a flap?",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { response: { answer: string }; usage: Record<string, unknown> };
    expect(body.response.answer).toContain("own blood supply");
    expect(body.usage).not.toHaveProperty("model");
    expect(requestedModels).toEqual(MODEL_CHAIN.slice(0, 2));
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
  });

  it("falls back when the primary Gemini model returns malformed JSON with HTTP 200", async () => {
    const { cookie } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (model === PRIMARY_MODEL) {
        return HttpResponse.json({ candidates: [{ content: { parts: [{ text: "{truncated-json" }] } }] });
      }
      return geminiSuccess({
        answer: "A flap transfers tissue with its own blood supply.",
        keyPoints: ["Preserve the vascular pedicle"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "",
      });
    }));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Flap physiology",
      mode: "teach",
      question: "What defines a flap?",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { response: { answer: string }; usage: Record<string, unknown> };
    expect(body.response.answer).toContain("own blood supply");
    expect(body.usage).not.toHaveProperty("model");
    expect(requestedModels).toEqual(MODEL_CHAIN.slice(0, 2));
  });

  it("falls back when the primary Gemini model returns HTTP 200 without usable candidate text", async () => {
    const { cookie } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (model === PRIMARY_MODEL) {
        return HttpResponse.json({ candidates: [{ content: { parts: [] } }] });
      }
      return geminiSuccess({
        answer: "The ALT flap is supplied by perforators from the descending branch of the lateral circumflex femoral artery.",
        keyPoints: ["Identify the perforator course", "Trace the pedicle"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "",
      });
    }));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "ALT flap",
      mode: "teach",
      question: "Explain the vascular basis of the ALT flap.",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { response: { answer: string }; usage: Record<string, unknown> };
    expect(body.response.answer).toContain("descending branch");
    expect(body.usage).not.toHaveProperty("model");
    expect(requestedModels).toEqual(MODEL_CHAIN.slice(0, 2));
  });

  it("returns a failure after both available learner models are unavailable", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (MODEL_CHAIN.slice(0, -1).includes(model)) {
        return HttpResponse.json({ error: { status: "UNAVAILABLE" } }, { status: 503 });
      }
      return geminiSuccess({
        answer: "A flap transfers tissue with its own blood supply.",
        keyPoints: ["Preserve the vascular pedicle"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "",
      });
    }));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "Flap physiology",
      mode: "teach",
      question: "What defines a flap?",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { response: { answer: string } };
    expect(body.response.answer).toContain("own blood supply");
    expect(requestedModels).toEqual(MODEL_CHAIN);
    expect(await usageFor(userId, "ai_tutor")).toEqual({ used: 1, reserved: 0 });
  });

  it("uses Flash Lite fallback when the preferred learner model is rate limited", async () => {
    const { cookie } = await createAuthenticatedUser();
    const requestedModels: string[] = [];
    network.use(http.post(GEMINI_URL, ({ request }) => {
      const model = new URL(request.url).pathname.split("/models/")[1].split(":")[0];
      requestedModels.push(model);
      if (model === PRIMARY_MODEL) {
        return HttpResponse.json({ error: {
          status: "RESOURCE_EXHAUSTED",
          details: [
            { "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "RATE_LIMIT_EXCEEDED", metadata: {
              quota_metric: "generativelanguage.googleapis.com/generate_content_free_tier_requests",
              quota_limit: "GenerateContentRequestsPerMinutePerProjectPerModel"
            } },
            { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "30s" }
          ]
        } }, { status: 429 });
      }
      return geminiSuccess({
        answer: "The ALT flap is commonly supplied by perforators from the descending branch of the lateral circumflex femoral artery.",
        keyPoints: ["Identify perforator course", "Trace the pedicle safely"],
        examPearls: [],
        memoryHook: "",
        miniRecall: [],
        clinicalApplication: "",
        sourceBasis: "General knowledge only",
        followUpQuestion: "",
      });
    }));

    const response = await postAi("/api/ai/tutor", cookie, {
      topic: "ALT flap",
      mode: "teach",
      question: "Explain the vascular anatomy of the ALT flap.",
    });

    expect(response.status).toBe(200);
    const body = await response.json() as { usage: Record<string, unknown>; response: { answer: string } };
    expect(body.usage).not.toHaveProperty("model");
    expect(body.response.answer).toContain("descending branch");
    expect(requestedModels).toEqual(MODEL_CHAIN.slice(0, 2));
    const metric = await env.DB.prepare(
      "SELECT primary_status_code, primary_provider_status, primary_provider_reason, primary_quota_metric, primary_quota_limit, primary_retry_after_seconds FROM ai_provider_metrics ORDER BY id DESC LIMIT 1"
    ).first<{ primary_status_code: number; primary_provider_status: string; primary_provider_reason: string; primary_quota_metric: string; primary_quota_limit: string; primary_retry_after_seconds: number }>();
    expect(metric).toEqual({
      primary_status_code: 429,
      primary_provider_status: "RESOURCE_EXHAUSTED",
      primary_provider_reason: "RATE_LIMIT_EXCEEDED",
      primary_quota_metric: "generativelanguage.googleapis.com/generate_content_free_tier_requests",
      primary_quota_limit: "GenerateContentRequestsPerMinutePerProjectPerModel",
      primary_retry_after_seconds: 30
    });
  });


  it("repairs one schema-invalid final Oral Exam response on the same model before falling back", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({ nextQuestion: "How would you assess the patient?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Hand trauma", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const { sessionId } = await started.json() as { sessionId: string };
    const history = Array.from({ length: 5 }, (_, index) => ({
      question: `Clinical question ${index + 1}: assess and manage the case.`,
      answer: "I would assess the patient, document neurovascular and tendon findings, and plan treatment according to the injury.",
    }));
    const setup = await env.DB.prepare(
      "UPDATE ai_oral_exam_sessions SET turns_json=? WHERE id=? AND user_id=?"
    ).bind(JSON.stringify(history.slice(0, 4)), sessionId, userId).run();
    expect(setup.meta?.changes).toBe(1);

    const invalidReport = oralFinalReport(history);
    invalidReport.summary = "";
    const validReport = oralFinalReport(history);
    const requestedModels: string[] = [];
    const prompts: string[] = [];
    network.use(http.post(GEMINI_URL, async ({ request }) => {
      requestedModels.push(new URL(request.url).pathname);
      const payload = await request.json() as { contents?: Array<{ parts?: Array<{ text?: string }> }> };
      prompts.push(payload.contents?.[0]?.parts?.[0]?.text || "");
      return geminiSuccess(requestedModels.length === 1 ? invalidReport : validReport);
    }));

    const response = await postAi("/api/ai/oral-exam", cookie, {
      stage: "continue", sessionId, topic: "Hand trauma", examProfile: "EBOPRAS", history,
    });
    expect(response.status).toBe(200);
    const result = await response.json() as { finished: boolean; score: number };
    expect(result.finished).toBe(true);
    expect(result.score).toBe(8);
    expect(requestedModels).toHaveLength(2);
    expect(requestedModels[1]).toBe(requestedModels[0]);
    expect(prompts[1]).toContain("RESPONSE SCHEMA REPAIR REQUIRED");
    expect(prompts[1]).toContain("summary must be a non-empty string");
  });

  it("releases the finalization lock after provider failure so the saved five-answer session can be retried immediately", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({ nextQuestion: "How would you assess the patient?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Hand trauma", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const { sessionId } = await started.json() as { sessionId: string };
    const history = Array.from({ length: 5 }, (_, index) => ({
      question: `Clinical question ${index + 1}: assess and manage the case.`,
      answer: "I would assess the patient, document neurovascular and tendon findings, and plan treatment according to the injury.",
    }));
    await env.DB.prepare(
      "UPDATE ai_oral_exam_sessions SET turns_json=? WHERE id=? AND user_id=?"
    ).bind(JSON.stringify(history.slice(0, 4)), sessionId, userId).run();

    network.use(http.post(GEMINI_URL, () =>
      HttpResponse.json({ error: { status: "UNAVAILABLE" } }, { status: 503 })
    ));
    const payload = {
      stage: "continue", sessionId, topic: "Hand trauma", examProfile: "EBOPRAS", history,
    };
    const failed = await postAi("/api/ai/oral-exam", cookie, payload);
    expect(failed.status).toBe(502);
    const afterFailure = await env.DB.prepare(
      "SELECT status, pending_answer, in_flight_token FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(sessionId, userId).first<{ status: string; pending_answer: string; in_flight_token: string | null }>();
    expect(afterFailure?.status).toBe("active");
    expect(afterFailure?.pending_answer).toBe(history[4].answer);
    expect(afterFailure?.in_flight_token).toBeNull();

    mockGemini(oralFinalReport(history));
    const retried = await postAi("/api/ai/oral-exam", cookie, payload);
    expect(retried.status).toBe(200);
    expect((await retried.json() as { finished: boolean }).finished).toBe(true);
    const saved = await env.DB.prepare(
      "SELECT status, result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(sessionId, userId).first<{ status: string; result_json: string }>();
    expect(saved?.status).toBe("completed");
    expect(JSON.parse(saved!.result_json).questionReviews).toHaveLength(5);
  });

  it("marks a final Oral Exam response as finished even when Gemini omits the finished flag", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({ nextQuestion: "Question one: how would you assess the patient?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Free flap complications", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const startBody = await started.json() as { sessionId: string; nextQuestion: string };
    let history = [{ question: startBody.nextQuestion, answer: "I would assess the patient, flap perfusion, donor site and systemic condition." }];
    for (let i = 1; i < 5; i += 1) {
      mockGemini({ nextQuestion: `Follow-up question ${i + 1}: what would you do next?` });
      const continued = await postAi("/api/ai/oral-exam", cookie, {
        stage: "continue", sessionId: startBody.sessionId, topic: "Free flap complications",
        examProfile: "EBOPRAS", history,
      });
      expect(continued.status).toBe(200);
      const body = await continued.json() as { nextQuestion: string };
      history = [...history, { question: body.nextQuestion, answer: "I would reassess the flap, identify the cause and intervene urgently when indicated." }];
    }
    // Gemini's supplied overall score is deliberately inconsistent. The Worker
    // must use the arithmetic mean of the five rubric domains as the authority.
    const finalReport = oralFinalReport(history, null, {
      safety_and_prioritisation: 8,
      clinical_knowledge: 6,
      investigations_and_diagnosis: 7,
      management_and_reconstruction: 5,
      communication_and_structure: 9,
    });
    finalReport.weakPointTags = ["investigation selection", "operative planning", "free-form unsupported phrase"];
    mockGemini(finalReport);
    const finalResponse = await postAi("/api/ai/oral-exam", cookie, {
      stage: "continue", sessionId: startBody.sessionId, topic: "Free flap complications",
      examProfile: "EBOPRAS", history,
    });
    expect(finalResponse.status).toBe(200);
    const finalBody = await finalResponse.json() as { finished: boolean; score: number; maxScore: number; sessionId: string };
    expect(finalBody.finished).toBe(true);
    expect(finalBody.score).toBe(7);
    expect(finalBody.maxScore).toBe(10);
    expect((finalBody as any).weakPointTags).toEqual(["investigations", "operative-planning"]);
    const saved = await env.DB.prepare(
      "SELECT status, result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(startBody.sessionId, userId).first<{ status: string; result_json: string }>();
    expect(saved?.status).toBe("completed");
    expect(JSON.parse(saved!.result_json).finished).toBe(true);
    expect(JSON.parse(saved!.result_json).score).toBe(7);
    const evaluation = await env.DB.prepare(
      "SELECT score,evaluation_json FROM ai_evaluations WHERE user_id=? AND oral_session_id=?"
    ).bind(userId, startBody.sessionId).first<{score:number;evaluation_json:string}>();
    expect(evaluation?.score).toBe(7);
    expect(JSON.parse(evaluation!.evaluation_json).score).toBe(7);
    const xpRow=await env.DB.prepare(
      "SELECT source,amount,idempotency_key FROM xp_transactions WHERE user_id=? AND idempotency_key=?"
    ).bind(userId,"oral-exam:"+startBody.sessionId).first<{source:string;amount:number;idempotency_key:string}>();
    expect(xpRow).toMatchObject({source:"oral",amount:60,idempotency_key:"oral-exam:"+startBody.sessionId});
    const forged=await postAi("/api/ranking/xp",cookie,{
      source:"oral",amount:60,idempotencyKey:"oral-exam:forged-session-123",metadata:{sessionId:"forged-session-123"},
    });
    expect(forged.status).toBe(403);
    expect((await forged.json() as {error:string}).error).toBe("server_verified_xp_required");
    const duplicate=await postAi("/api/ranking/xp",cookie,{
      source:"oral",amount:60,idempotencyKey:"oral-exam:"+startBody.sessionId,metadata:{sessionId:startBody.sessionId},
    });
    expect(duplicate.status).toBe(200);
    expect((await duplicate.json() as {duplicate:boolean;awarded:number})).toMatchObject({duplicate:true,awarded:0});
  });



  it("recovers a completed Oral Exam report from its matching saved evaluation", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const sessionId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Recovery Test')"
    ).bind(userId).run();
    const turns = [
      { question: "How would you assess this patient?", answer: "I would assess the patient and the defect systematically." },
      { question: "Which investigations would you request?", answer: "I would request appropriate imaging and blood tests." },
      { question: "How would you plan reconstruction?", answer: "I would plan reconstruction based on the defect and patient factors." },
      { question: "What complications would you monitor?", answer: "I would monitor flap perfusion and systemic complications." },
      { question: "How would you manage flap compromise?", answer: "I would urgently assess the cause and restore perfusion." },
    ];
    const transcript = turns.map((turn) => "Examiner: " + turn.question + "Candidate: " + turn.answer).join("");
    await env.DB.prepare(
      "INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json,result_json) VALUES (?,?,?,'EBOPRAS','completed',?,NULL)"
    ).bind(sessionId, userId, "Free flap complications", JSON.stringify(turns)).run();
    const legacyEvaluation = {
      score: 8, maxScore: 10, overall: "A safe and structured performance.",
      strengths: ["Structured assessment"], missingPoints: ["Mention targeted imaging"],
      criticalOmissions: ["Mention targeted imaging"], weakPointTags: ["investigations"],
      rubricScores: { safety_and_prioritisation: 8 }, improvedAnswer: "A complete model answer.",
      questionReviews: [], caseSummary: "A flap complication case.",
    };
    await env.DB.prepare(
      "INSERT INTO ai_evaluations (id,user_id,topic,question,answer,score,evaluation_json,weak_point_tags_json) VALUES (?,?,?,?,?,?,?,?)"
    ).bind(crypto.randomUUID(), userId, "Live Oral Exam: Free flap complications",
      "Interactive five-question oral exam", transcript, 8, JSON.stringify(legacyEvaluation), JSON.stringify(["investigations"])).run();

    const response = await exports.default.fetch(new Request(
      `https://example.com/api/ai/oral-exam/session?id=${encodeURIComponent(sessionId)}`,
      { headers: { cookie, origin: "https://example.com" } },
    ));
    expect(response.status).toBe(200);
    const body = await response.json() as { session: { result: { finished: boolean; score: number; summary: string; idealOralAnswer: string; criticalOmissions: string[] } } };
    expect(body.session.result.finished).toBe(true);
    expect(body.session.result.score).toBe(8);
    expect(body.session.result.summary).toBe("A safe and structured performance.");
    expect(body.session.result.idealOralAnswer).toBe("A complete model answer.");
    expect(body.session.result.criticalOmissions).toEqual(["Mention targeted imaging"]);
  });


  it("rebuilds a missing report for a completed Oral Exam without consuming another quota credit", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const sessionId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Recovery Test')"
    ).bind(userId).run();
    const turns = [
      { question: "How would you assess this patient?", answer: "I would assess the patient and the defect systematically." },
      { question: "Which investigations would you request?", answer: "I would request appropriate imaging and blood tests." },
      { question: "How would you plan reconstruction?", answer: "I would plan reconstruction based on the defect and patient factors." },
      { question: "What complications would you monitor?", answer: "I would monitor flap perfusion and systemic complications." },
      { question: "How would you manage flap compromise?", answer: "I would urgently assess the cause and restore perfusion." },
    ];
    await env.DB.prepare(
      "INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json,result_json) VALUES (?,?,?,'EBOPRAS','completed',?,NULL)"
    ).bind(sessionId, userId, "Free flap complications", JSON.stringify(turns)).run();
    mockGemini(oralFinalReport(turns));
    const before = await env.DB.prepare(
      "SELECT COUNT(*) AS count FROM ai_usage_reservations WHERE user_id=? AND feature='ai_oral_exam'"
    ).bind(userId).first<{count:number}>();
    const response = await postAi("/api/ai/oral-exam", cookie, {
      stage: "recover", sessionId, topic: "Free flap complications", examProfile: "EBOPRAS", history: turns,
    });
    expect(response.status).toBe(200);
    const body = await response.json() as { finished: boolean; score: number; sessionId: string };
    expect(body.finished).toBe(true);
    expect(body.score).toBe(8);
    const saved = await env.DB.prepare(
      "SELECT status, result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(sessionId, userId).first<{status:string;result_json:string}>();
    expect(saved?.status).toBe("completed");
    expect(JSON.parse(saved!.result_json).score).toBe(8);
    const after = await env.DB.prepare(
      "SELECT COUNT(*) AS count FROM ai_usage_reservations WHERE user_id=? AND feature='ai_oral_exam'"
    ).bind(userId).first<{count:number}>();
    expect(after?.count).toBe(before?.count);
  });


  it("serializes concurrent Continue requests for the same Oral Exam session", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    mockGemini({ nextQuestion: "How would you assess the injury?" });
    const started = await postAi("/api/ai/oral-exam", cookie, {
      stage: "start", topic: "Hand trauma", examProfile: "EBOPRAS",
    });
    expect(started.status).toBe(200);
    const startBody = await started.json() as { sessionId: string; nextQuestion: string };

    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, async () => {
      providerCalls += 1;
      await new Promise((resolve) => setTimeout(resolve, 80));
      return geminiSuccess({ nextQuestion: "What investigations would you request?" });
    }));
    const history = [{
      question: startBody.nextQuestion,
      answer: "I would assess circulation, sensation, tendon function and the wound carefully.",
    }];
    const requests = await Promise.all([
      postAi("/api/ai/oral-exam", cookie, { stage: "continue", sessionId: startBody.sessionId, topic: "Hand trauma", examProfile: "EBOPRAS", history }),
      postAi("/api/ai/oral-exam", cookie, { stage: "continue", sessionId: startBody.sessionId, topic: "Hand trauma", examProfile: "EBOPRAS", history }),
    ]);
    expect(requests.map((response) => response.status).sort((a,b) => a-b)).toEqual([200,409]);
    expect(providerCalls).toBe(1);
    const saved = await env.DB.prepare(
      "SELECT turns_json,in_flight_token,version FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(startBody.sessionId,userId).first<{turns_json:string;in_flight_token:string|null;version:number}>();
    expect(JSON.parse(saved!.turns_json)).toHaveLength(1);
    expect(saved!.in_flight_token).toBeNull();
    expect(saved!.version).toBe(1);
  });

  it("finalizes a five-answer Oral Exam only once when duplicate submissions race", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const sessionId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Finalization Race Test')"
    ).bind(userId).run();
    const history = [
      { question: "How would you assess this patient?", answer: "I would assess the patient and identify immediate risks." },
      { question: "Which investigations would you request?", answer: "I would request targeted imaging and relevant blood tests." },
      { question: "How would you plan reconstruction?", answer: "I would select reconstruction based on the defect and patient factors." },
      { question: "Which complications would you monitor?", answer: "I would monitor perfusion, infection and systemic complications." },
      { question: "How would you manage deterioration?", answer: "I would reassess urgently and treat the cause without delay." },
    ];
    await env.DB.prepare(
      "INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json,current_question) VALUES (?,?,?,'EBOPRAS','active',?,?)"
    ).bind(sessionId,userId,"Free flap complications",JSON.stringify(history.slice(0,4)),history[4].question).run();
    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, async () => {
      providerCalls += 1;
      await new Promise((resolve) => setTimeout(resolve, 80));
      return geminiSuccess(oralFinalReport(history));
    }));
    const payload = { stage: "continue", sessionId, topic: "Free flap complications", examProfile: "EBOPRAS", history };
    const requests = await Promise.all([
      postAi("/api/ai/oral-exam",cookie,payload),
      postAi("/api/ai/oral-exam",cookie,payload),
    ]);
    expect(requests.map((response) => response.status).sort((a,b) => a-b)).toEqual([200,409]);
    expect(providerCalls).toBe(1);
    const evaluations = await env.DB.prepare(
      "SELECT COUNT(*) AS count FROM ai_evaluations WHERE user_id=? AND oral_session_id=?"
    ).bind(userId,sessionId).first<{count:number}>();
    expect(evaluations?.count).toBe(1);
    const saved = await env.DB.prepare(
      "SELECT status,result_json,in_flight_token,version FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(sessionId,userId).first<{status:string;result_json:string;in_flight_token:string|null;version:number}>();
    expect(saved?.status).toBe("completed");
    expect(JSON.parse(saved!.result_json).questionReviews).toHaveLength(5);
    expect(saved!.in_flight_token).toBeNull();
    expect(saved!.version).toBe(1);
  });


  it("rejects anonymous live translation before consuming shared resources", async () => {
    const before = await env.DB.prepare("SELECT COUNT(*) AS count FROM translation_usage_daily").first<{count:number}>();
    const userUsageBefore = await env.DB.prepare("SELECT COUNT(*) AS count FROM translation_user_usage_daily").first<{count:number}>();
    const response = await exports.default.fetch(new Request("https://example.com/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://example.com" },
      body: JSON.stringify({
        contentType: "lesson", contentId: "anonymous-denial",
        sourceText: "A flap has its own blood supply.", targetLang: "tr"
      })
    }));
    expect(response.status).toBe(401);
    const after = await env.DB.prepare("SELECT COUNT(*) AS count FROM translation_usage_daily").first<{count:number}>();
    const userUsageAfter = await env.DB.prepare("SELECT COUNT(*) AS count FROM translation_user_usage_daily").first<{count:number}>();
    expect(after?.count).toBe(before?.count);
    expect(userUsageAfter?.count).toBe(userUsageBefore?.count);
  });

  it("serves a shared translation cache hit without calling Gemini", async () => {
    const { cookie } = await createAuthenticatedUser();
    let providerCalls = 0;
    network.use(http.post(GEMINI_URL, () => {
      providerCalls += 1;
      return geminiSuccess({translation:"Flep güvenilir bir vasküler pedikül ile beslenir."});
    }));
    const send = (contentId:string) => exports.default.fetch(new Request("https://example.com/api/translate", {
      method:"POST", headers:{"content-type":"application/json",origin:"https://example.com",cookie},
      body:JSON.stringify({contentType:"lesson",contentId,sourceText:"The flap is supplied by a reliable vascular pedicle.",targetLang:"tr"})
    }));
    const first = await send("ai-cache-pilot-a");
    expect(first.status).toBe(200);
    const firstStream = await first.text();
    expect(firstStream).toContain("vasküler pedikül");
    const second = await send("ai-cache-pilot-b");
    expect(second.status).toBe(200);
    const secondStream = await second.text();
    expect(secondStream).toContain("vasküler pedikül");
    expect(secondStream).toContain('"cached":true');
    expect(providerCalls).toBe(1);
    const cacheMetrics = await env.DB.prepare("SELECT event, count FROM ai_reliability_metrics_daily WHERE feature='translation' ORDER BY event").all<{event:string;count:number}>();
    expect(cacheMetrics.results).toEqual([{event:"cache_hit",count:1},{event:"cache_miss",count:1}]);
    const cached = await env.DB.prepare("SELECT COUNT(*) AS count FROM ai_cache WHERE feature='translation'")
      .first<{count:number}>();
    expect(cached?.count).toBeGreaterThan(0);
  });

  it("writes a 429 cooldown and skips the primary model on the next request", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    const seen:string[]=[];
    let primaryCalls=0;
    network.use(http.post(GEMINI_URL,({request})=>{
      const model=new URL(request.url).pathname.split("/models/")[1]?.split(":")[0]||"";
      seen.push(model);
      if(model===PRIMARY_MODEL && primaryCalls++===0) {
        return HttpResponse.json({error:{status:"RESOURCE_EXHAUSTED"}},{status:429,headers:{"Retry-After":"120"}});
      }
      return geminiSuccess({answer:"A safe, structured response.",keyPoints:["Assess the patient"],examPearls:[],memoryHook:"",miniRecall:[],clinicalApplication:"",sourceBasis:"General knowledge",followUpQuestion:"What would you examine next?"});
    }));
    const first=await postAi("/api/ai/tutor",cookie,{topic:"Hand trauma",mode:"teach",question:"How do you assess perfusion in a degloved hand?"});
    expect(first.status).toBe(200);
    const cooldown=await env.DB.prepare("SELECT last_status,cooldown_until FROM ai_model_cooldown WHERE model=?")
      .bind(PRIMARY_MODEL).first<{last_status:number;cooldown_until:string}>();
    expect(cooldown?.last_status).toBe(429);
    expect(cooldown?.cooldown_until).toBeTruthy();
    const second=await postAi("/api/ai/tutor",cookie,{topic:"Hand trauma",mode:"teach",question:"How do you assess tendon function after degloving?"});
    expect(second.status).toBe(200);
    expect(seen).toEqual([PRIMARY_MODEL,MODEL_CHAIN[1],MODEL_CHAIN[1]]);
    expect(await usageFor(userId,"ai_tutor")).toEqual({used:2,reserved:0});
    const skipped = await env.DB.prepare("SELECT SUM(count) AS count FROM ai_reliability_metrics_daily WHERE feature='ai_tutor' AND event='model_cooldown_skip' AND model=?").bind(PRIMARY_MODEL).first<{count:number}>();
    expect(skipped?.count).toBe(1);
  });

  it("does not schema-repair a MAX_TOKENS final report and falls back once", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    const sessionId=crypto.randomUUID();
    const history=Array.from({length:5},(_,i)=>({question:`Question ${i+1}: assess and manage the case.`,answer:"I would assess the patient and plan treatment safely according to the findings."}));
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'MAX TOKENS Test')").bind(userId).run();
    await env.DB.prepare("INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json) VALUES (?,?,?,'EBOPRAS','active',?)")
      .bind(sessionId,userId,"MAX TOKENS test",JSON.stringify(history.slice(0,4))).run();
    let calls=0; const seen:string[]=[];
    network.use(http.post(GEMINI_URL,({request})=>{
      calls++;
      const model=new URL(request.url).pathname.split("/models/")[1]?.split(":")[0]||"";
      seen.push(model);
      if(calls===1) return HttpResponse.json({candidates:[{finishReason:"MAX_TOKENS",content:{parts:[{text:"{truncated"}]}}]});
      return geminiSuccess(oralFinalReport(history));
    }));
    const response=await postAi("/api/ai/oral-exam",cookie,{stage:"continue",sessionId,topic:"MAX TOKENS test",examProfile:"EBOPRAS",history});
    expect(response.status).toBe(200);
    expect(calls).toBe(2);
    expect(seen).toEqual(MODEL_CHAIN);
    expect((await response.json() as {score:number}).score).toBe(8);
  });

  it("uses only the five rubric scores for deterministic one-decimal averaging", () => {
    expect(computeCooldownSeconds("120",false)).toBe(120);
    expect(computeCooldownSeconds(null,true)).toBe(6*60*60);
    expect(computeCooldownSeconds("28800",true)).toBe(8*60*60);
    expect(calculateFiveDomainAverage({
      safety_and_prioritisation:5,
      clinical_knowledge:9,
      investigations_and_diagnosis:9,
      management_and_reconstruction:9,
      communication_and_structure:9,
    },["safety_and_prioritisation","clinical_knowledge","investigations_and_diagnosis","management_and_reconstruction","communication_and_structure"])).toBe(8.2);
    expect(calculateFiveDomainAverage({
      safety_and_prioritisation:8.2,
      clinical_knowledge:8.2,
      investigations_and_diagnosis:8.2,
      management_and_reconstruction:8.2,
      communication_and_structure:8.3,
    },["safety_and_prioritisation","clinical_knowledge","investigations_and_diagnosis","management_and_reconstruction","communication_and_structure"])).toBe(8.2);
  });

  it("uses the full dynamic report schema when no reviewed static reference exists", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    const sessionId=crypto.randomUUID();
    const history=Array.from({length:5},(_,i)=>({question:`Unseeded case question ${i+1}?`,answer:"I would assess the patient and plan safe treatment based on the findings."}));
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'No Static Reference Test')").bind(userId).run();
    await env.DB.prepare("INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json) VALUES (?,?,?,'EBOPRAS','active',?)")
      .bind(sessionId,userId,"Unseeded test case",JSON.stringify(history.slice(0,4))).run();
    let schema:any;
    network.use(http.post(GEMINI_URL,async({request})=>{
      const body=await request.json() as {generationConfig?:{responseSchema?:unknown}};
      schema=body.generationConfig?.responseSchema;
      return geminiSuccess(oralFinalReport(history,8));
    }));
    const response=await postAi("/api/ai/oral-exam",cookie,{stage:"continue",sessionId,topic:"Unseeded test case",examProfile:"EBOPRAS",history});
    expect(response.status).toBe(200);
    const body=await response.json() as any;
    expect(body.caseSummary).toBeTruthy();
    expect(body.summary).toBeTruthy();
    expect(body.score).toBe(8);
    expect(body.questionReviews).toHaveLength(5);
    expect(schema?.properties).toHaveProperty("caseSummary");
    expect(schema?.properties).toHaveProperty("rubricScores");
  });

  it("replays a completed Tutor request for the same idempotency key without another provider call", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    let providerCalls=0;
    network.use(http.post(GEMINI_URL,()=>{
      providerCalls++;
      return geminiSuccess({answer:"A flap has its own blood supply.",keyPoints:["Vascular pedicle"],examPearls:[],memoryHook:"",miniRecall:[],clinicalApplication:"",sourceBasis:"General knowledge",followUpQuestion:"What is the pedicle?"});
    }));
    const payload={topic:"Flap physiology",mode:"teach",question:"What defines a flap?",idempotency_key:"tutor-idem-test-001"};
    const first=await postAi("/api/ai/tutor",cookie,payload);
    const second=await postAi("/api/ai/tutor",cookie,payload);
    const mismatch=await postAi("/api/ai/tutor",cookie,{...payload,question:"A different question with the same key."});
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(mismatch.status).toBe(409);
    expect(providerCalls).toBe(1);
    expect(await usageFor(userId,"ai_tutor")).toEqual({used:1,reserved:0});
    expect(await globalUsageFor()).toEqual({generations:1,reserved:0});
    const idempotencyMetrics = await env.DB.prepare("SELECT event, count FROM ai_reliability_metrics_daily WHERE feature='ai_tutor' ORDER BY event").all<{event:string;count:number}>();
    expect(idempotencyMetrics.results).toEqual([{event:"idempotency_hash_mismatch",count:1},{event:"idempotency_replay",count:1}]);
  });


  it("replays an Oral Exam start request with the same idempotency key", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    let providerCalls=0;
    network.use(http.post(GEMINI_URL,()=>{
      providerCalls++;
      return geminiSuccess({nextQuestion:"How would you assess this injury?"});
    }));
    const payload={stage:"start",topic:"Hand trauma",examProfile:"EBOPRAS",idempotency_key:"oral-start-idem-001"};
    const first=await postAi("/api/ai/oral-exam",cookie,payload);
    const firstBody=await first.json() as {sessionId:string};
    const second=await postAi("/api/ai/oral-exam",cookie,payload);
    const secondBody=await second.json() as {sessionId:string};
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(secondBody.sessionId).toBe(firstBody.sessionId);
    expect(providerCalls).toBe(1);
    expect(await usageFor(userId,"ai_oral_exam")).toEqual({used:1,reserved:0});
  });


  it("skips every cooled-down model without a provider call and releases the Oral Exam lock", async () => {
    const {cookie,userId}=await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles (user_id, display_name) VALUES (?, 'Cooldown Lock Test')").bind(userId).run();
    const future=new Date(Date.now()+60*60*1000).toISOString();
    for(const model of MODEL_CHAIN) {
      await env.DB.prepare("INSERT INTO ai_model_cooldown(model,cooldown_until,last_status,last_error) VALUES(?,?,429,'RESOURCE_EXHAUSTED')")
        .bind(model,future).run();
    }
    const sessionId=crypto.randomUUID();
    const history=Array.from({length:5},(_,i)=>({question:`Cooldown case question ${i+1}?`,answer:"I would assess the patient and manage the injury safely with the relevant team."}));
    await env.DB.prepare("INSERT INTO ai_oral_exam_sessions (id,user_id,topic,exam_profile,status,turns_json,current_question) VALUES (?,?,?,'EBOPRAS','active',?,?)")
      .bind(sessionId,userId,"Cooldown lock test",JSON.stringify(history.slice(0,4)),history[4].question).run();
    let providerCalls=0;
    network.use(http.post(GEMINI_URL,()=>{
      providerCalls++;
      return geminiSuccess(oralFinalReport(history));
    }));
    const response=await postAi("/api/ai/oral-exam",cookie,{stage:"continue",sessionId,topic:"Cooldown lock test",examProfile:"EBOPRAS",history});
    expect(response.status).toBe(502);
    const body=await response.json() as {message:string};
    expect(body.message).toContain("all available models are cooling down");
    expect(providerCalls).toBe(0);
    const saved=await env.DB.prepare("SELECT in_flight_token,pending_answer FROM ai_oral_exam_sessions WHERE id=? AND user_id=?")
      .bind(sessionId,userId).first<{in_flight_token:string|null;pending_answer:string}>();
    expect(saved?.in_flight_token).toBeNull();
    expect(saved?.pending_answer).toBe(history[4].answer);
  });

});

describe("audio transcription reservation safety", () => {
  it("counts active reservations but ignores expired reservations in the usage endpoint", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const today = mondayUtcUsageDate();
    await env.DB.prepare("INSERT INTO audio_transcription_usage(user_id,usage_date,count) VALUES(?,?,3)")
      .bind(userId,today).run();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO audio_transcription_reservations(id,user_id,usage_date,status,expires_at) VALUES(?,?,?,'reserved',?)")
        .bind(crypto.randomUUID(),userId,today,new Date(Date.now()+60_000).toISOString()),
      env.DB.prepare("INSERT INTO audio_transcription_reservations(id,user_id,usage_date,status,expires_at) VALUES(?,?,?,'reserved',?)")
        .bind(crypto.randomUUID(),userId,today,new Date(Date.now()-60_000).toISOString()),
    ]);
    const response = await exports.default.fetch(new Request("https://example.com/api/audio/transcription-usage",{
      headers:{cookie,origin:"https://example.com"}
    }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({used:4,limit:5,remaining:1});
  });

  it("deletes legacy audio usage and cascades reservations when an account is deleted", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const today = mondayUtcUsageDate();
    await env.DB.prepare("INSERT INTO audio_transcription_usage(user_id,usage_date,count) VALUES(?,?,2)")
      .bind(userId,today).run();
    await env.DB.prepare("INSERT INTO audio_transcription_reservations(id,user_id,usage_date,status,expires_at) VALUES(?,?,?,'reserved',?)")
      .bind(crypto.randomUUID(),userId,today,new Date(Date.now()+60_000).toISOString()).run();
    const response = await exports.default.fetch(new Request("https://example.com/api/account",{
      method:"DELETE",headers:{cookie,origin:"https://example.com"}
    }));
    expect(response.status).toBe(200);
    const usage = await env.DB.prepare("SELECT COUNT(*) AS count FROM audio_transcription_usage WHERE user_id=?").bind(userId).first<{count:number}>();
    const reservations = await env.DB.prepare("SELECT COUNT(*) AS count FROM audio_transcription_reservations WHERE user_id=?").bind(userId).first<{count:number}>();
    expect(usage?.count).toBe(0);
    expect(reservations?.count).toBe(0);
  });
});

describe("RevenueCat webhook reconciliation", () => {
  const withRevenueCatConfig = async (callback: () => Promise<void>, apiKey?: string) => {
    const previousAuthorization = env.REVENUECAT_WEBHOOK_AUTHORIZATION;
    const previousPublicApiKey = env.REVENUECAT_PUBLIC_API_KEY;
    const previousSecretApiKey = env.REVENUECAT_SECRET_API_KEY;
    const previousEntitlement = env.REVENUECAT_ENTITLEMENT_ID;
    env.REVENUECAT_WEBHOOK_AUTHORIZATION = "rc-test-secret";
    env.REVENUECAT_PUBLIC_API_KEY = undefined;
    env.REVENUECAT_SECRET_API_KEY = apiKey;
    env.REVENUECAT_ENTITLEMENT_ID = "pro";
    try { await callback(); }
    finally {
      env.REVENUECAT_WEBHOOK_AUTHORIZATION = previousAuthorization;
      env.REVENUECAT_PUBLIC_API_KEY = previousPublicApiKey;
      env.REVENUECAT_SECRET_API_KEY = previousSecretApiKey;
      env.REVENUECAT_ENTITLEMENT_ID = previousEntitlement;
    }
  };

  const sendWebhook = (event: any) => exports.default.fetch(new Request("https://example.com/api/webhooks/revenuecat",{
    method:"POST",headers:{authorization:"Bearer rc-test-secret",origin:"https://example.com"},
    body:JSON.stringify({event}),
  }));

  it("accepts the documented authorization header without requiring HMAC signing", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Billing Test')").bind(userId).run();
      await env.DB.prepare("INSERT OR REPLACE INTO user_entitlements(user_id,plan,status,source,provider,product_id) VALUES(?,'pro','active','app_store','revenuecat','monthly')")
        .bind(userId).run();
      const response = await sendWebhook({
        id:"rc-pause-auth-only",type:"SUBSCRIPTION_PAUSED",app_user_id:userId,
        entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:Date.now()+86400000,event_timestamp_ms:Date.now(),
      });
      expect(response.status).toBe(200);
      const entitlement = await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(userId).first<{plan:string;status:string}>();
      expect(entitlement).toMatchObject({plan:"pro",status:"cancelled"});
    });
  });

  it("does not revoke Pro on BILLING_ISSUE without an EXPIRATION event", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Billing Test')").bind(userId).run();
      await env.DB.prepare("INSERT OR REPLACE INTO user_entitlements(user_id,plan,status,source,provider,product_id) VALUES(?,'pro','active','app_store','revenuecat','monthly')")
        .bind(userId).run();
      const response = await sendWebhook({
        id:"rc-billing-issue",type:"BILLING_ISSUE",app_user_id:userId,
        entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:Date.now()+86400000,event_timestamp_ms:Date.now(),
      });
      expect(response.status).toBe(200);
      const entitlement = await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(userId).first<{plan:string;status:string}>();
      expect(entitlement).toMatchObject({plan:"pro",status:"active"});
    });
  });

  it("reconciles a CUSTOMER_SUPPORT refund against the current subscriber entitlement", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Billing Test')").bind(userId).run();
      await env.DB.prepare("INSERT OR REPLACE INTO user_entitlements(user_id,plan,status,source,provider,product_id) VALUES(?,'pro','active','app_store','revenuecat','monthly')")
        .bind(userId).run();
      const expires = new Date(Date.now()+30*86400000).toISOString();
      network.use(http.get("https://api.revenuecat.com/v1/subscribers/:appUserId", () => HttpResponse.json({subscriber:{
        entitlements:{pro:{expires_date:expires,grace_period_expires_date:null,product_identifier:"monthly",purchase_date:new Date().toISOString()}},
        subscriptions:{monthly:{expires_date:expires,unsubscribe_detected_at:null,billing_issues_detected_at:null}},
      }})));
      const response = await sendWebhook({
        id:"rc-customer-support-refund",type:"CANCELLATION",cancel_reason:"CUSTOMER_SUPPORT",
        app_user_id:userId,entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:Date.now(),
        event_timestamp_ms:Date.now(),
      });
      expect(response.status).toBe(200);
      const entitlement = await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(userId).first<{plan:string;status:string}>();
      expect(entitlement).toMatchObject({plan:"pro",status:"active"});
    },"rc-api-test");
  });

  it("rejects TRANSFER reconciliation when only the public SDK key is configured", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      env.REVENUECAT_PUBLIC_API_KEY = "public-sdk-key-only";
      const response = await sendWebhook({
        id: "rc-transfer-public-key-only",
        type: "TRANSFER",
        transferred_from: ["legacy-app-user"],
        transferred_to: [userId],
        event_timestamp_ms: Date.now(),
        entitlement_ids: ["pro"],
      });
      expect(response.status).toBe(503);
      expect(await response.json()).toEqual({
        error: "revenuecat_secret_api_key_required_for_transfer_reconciliation",
      });
      const event = await env.DB.prepare(
        "SELECT COUNT(*) AS count FROM subscription_events WHERE event_id='rc-transfer-public-key-only'"
      ).first<{ count: number }>();
      expect(event?.count).toBe(0);
    });
  });

  it("handles TRANSFER payloads without app_user_id and reconciles both accounts", async () => {
    await withRevenueCatConfig(async () => {
      const source = await createAuthenticatedUser();
      const destination = await createAuthenticatedUser();
      const expires = new Date(Date.now()+30*86400000).toISOString();
      network.use(http.get("https://api.revenuecat.com/v1/subscribers/:appUserId", ({params}) => {
        const appUserId=String(params.appUserId);
        if(appUserId===source.userId) return HttpResponse.json({subscriber:{entitlements:{},subscriptions:{}}});
        return HttpResponse.json({subscriber:{
          entitlements:{pro:{expires_date:expires,grace_period_expires_date:null,product_identifier:"monthly",purchase_date:new Date().toISOString()}},
          subscriptions:{monthly:{expires_date:expires,unsubscribe_detected_at:null,billing_issues_detected_at:null}},
        }});
      }));
      const response = await sendWebhook({
        id:"rc-transfer-no-app-user-id",type:"TRANSFER",
        transferred_from:[source.userId],transferred_to:[destination.userId],
        event_timestamp_ms:Date.now(),entitlement_ids:["pro"],
      });
      expect(response.status).toBe(200);
      const sourceEntitlement = await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(source.userId).first<{plan:string;status:string}>();
      const destinationEntitlement = await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(destination.userId).first<{plan:string;status:string}>();
      expect(sourceEntitlement).toMatchObject({plan:"free",status:"expired"});
      expect(destinationEntitlement).toMatchObject({plan:"pro",status:"active"});
    },"rc-api-test");
  });

  it("ignores stale expiration events after a newer renewal", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Billing Test')").bind(userId).run();
      const now=Date.now();
      const renewal=await sendWebhook({
        id:"rc-newer-renewal",type:"RENEWAL",app_user_id:userId,
        entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:now+30*86400000,event_timestamp_ms:now,
      });
      expect(renewal.status).toBe(200);
      const expiration=await sendWebhook({
        id:"rc-older-expiration",type:"EXPIRATION",app_user_id:userId,
        entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:now-1000,event_timestamp_ms:now-60000,
      });
      expect(expiration.status).toBe(200);
      const entitlement=await env.DB.prepare("SELECT plan,status FROM user_entitlements WHERE user_id=?").bind(userId).first<{plan:string;status:string}>();
      expect(entitlement).toMatchObject({plan:"pro",status:"active"});
    });
  });

  it("does not overwrite a promotional entitlement when a store expiration arrives", async () => {
    await withRevenueCatConfig(async () => {
      const { userId } = await createAuthenticatedUser();
      await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Billing Test')").bind(userId).run();
      await env.DB.prepare("INSERT OR REPLACE INTO user_entitlements(user_id,plan,status,source,provider,product_id) VALUES(?,'pro','active','promo',NULL,NULL)")
        .bind(userId).run();
      const response=await sendWebhook({
        id:"rc-expiration-preserve-promo",type:"EXPIRATION",app_user_id:userId,
        entitlement_ids:["pro"],product_id:"monthly",expiration_at_ms:Date.now()-1000,event_timestamp_ms:Date.now(),
      });
      expect(response.status).toBe(200);
      const entitlement=await env.DB.prepare("SELECT plan,status,source FROM user_entitlements WHERE user_id=?").bind(userId).first<{plan:string;status:string;source:string}>();
      expect(entitlement).toMatchObject({plan:"pro",status:"active",source:"promo"});
    });
  });
});

describe("profile display-name allowance", () => {
  it("allows exactly two changes across /api/profile and /api/account/display-name", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const first = await exports.default.fetch(new Request("https://example.com/api/profile",{
      method:"POST",headers:{cookie,origin:"https://example.com","content-type":"application/json"},
      body:JSON.stringify({displayName:"  First   New Name  "}),
    }));
    expect(first.status).toBe(200);
    const second = await exports.default.fetch(new Request("https://example.com/api/account/display-name",{
      method:"PATCH",headers:{cookie,origin:"https://example.com","content-type":"application/json"},
      body:JSON.stringify({displayName:"Second New Name"}),
    }));
    expect(second.status).toBe(200);
    expect(await second.json()).toMatchObject({nameChangesUsed:2,nameChangesRemaining:0,canChangeName:false});
    const third = await exports.default.fetch(new Request("https://example.com/api/profile",{
      method:"POST",headers:{cookie,origin:"https://example.com","content-type":"application/json"},
      body:JSON.stringify({displayName:"Third New Name"}),
    }));
    expect(third.status).toBe(409);
    const profile = await env.DB.prepare("SELECT display_name,name_change_used,name_change_count FROM member_profiles WHERE user_id=?")
      .bind(userId).first<{display_name:string;name_change_used:number;name_change_count:number}>();
    expect(profile).toMatchObject({display_name:"Second New Name",name_change_used:1,name_change_count:2});
  });

  it("keeps both display-name changes available for an untouched account", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const response = await exports.default.fetch(new Request("https://example.com/api/account/display-name",{
      headers:{cookie,origin:"https://example.com"}
    }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({canChangeName:true,nameChangesUsed:0,nameChangesRemaining:2});
    const profile = await env.DB.prepare("SELECT name_change_used,name_change_count FROM member_profiles WHERE user_id=?")
      .bind(userId).first<{name_change_used:number;name_change_count:number}>();
    expect(profile).toMatchObject({name_change_used:0,name_change_count:0});
  });
});

describe("OAuth diagnostics migration", () => {
  it("provisions all callback diagnostic columns through the migration", async () => {
    const columns = await env.DB.prepare("PRAGMA table_info(oauth_debug_logs)").all<{name:string}>();
    const names = new Set((columns.results || []).map(column => column.name));
    for (const required of ["event","method","path","has_code","has_state","provider_error","status","redirect_path","has_set_cookie","cookie_names","created_at"]) {
      expect(names.has(required)).toBe(true);
    }
  });
});


describe("server-authoritative friend challenge XP", () => {
  it("awards verified Boss Challenge XP once and rejects forged challenge reward claims", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const friend = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Challenge Owner'),(?,'Challenge Friend')")
      .bind(userId, friend.userId).run();

    const challengeId = crypto.randomUUID();
    const attemptId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    const answerKey = [
      { correct: 1, optionCount: 4, feedback: "Correct first decision." },
      { correct: 2, optionCount: 4, feedback: "Correct second decision." },
      { correct: 3, optionCount: 4, feedback: "Correct third decision." },
    ];
    await env.DB.prepare(
      "INSERT INTO friend_challenges(id,challenger_id,challenged_id,challenge_type,title,case_id,status,expires_at) VALUES(?,?,?,'boss','Verified challenge','boss-world:head-neck','active',?)"
    ).bind(challengeId, userId, friend.userId, expiresAt).run();
    await env.DB.prepare(
      "INSERT INTO friend_challenge_attempts(id,challenge_id,user_id,world_id,session_json,answer_key_json,answers_json,next_index,status,expires_at) VALUES(?,?,?,'head-neck','{}',?,?,3,'started',?)"
    ).bind(attemptId, challengeId, userId, JSON.stringify(answerKey), JSON.stringify([1, 2, 0]), expiresAt).run();

    const submitted = await postAi("/api/challenges/" + challengeId + "/submit", cookie, { attemptId });
    expect(submitted.status).toBe(200);
    const body = await submitted.json() as { score: number; maxScore: number; awardedXP: number };
    expect(body).toMatchObject({ score: 2, maxScore: 3, awardedXP: 20 });

    const ledger = await env.DB.prepare(
      "SELECT source,amount,idempotency_key FROM xp_transactions WHERE user_id=? AND idempotency_key=?"
    ).bind(userId, "challenge-case:" + challengeId).first<{source:string;amount:number;idempotency_key:string}>();
    expect(ledger).toMatchObject({ source: "case", amount: 20, idempotency_key: "challenge-case:" + challengeId });

    const retry = await postAi("/api/ranking/xp", cookie, {
      source: "case", amount: 20, idempotencyKey: "challenge-case:" + challengeId,
      metadata: { challengeId, score: 2, maxScore: 3 },
    });
    expect(retry.status).toBe(200);
    expect(await retry.json()).toMatchObject({ awarded: 0, duplicate: true });

    const forged = await postAi("/api/ranking/xp", cookie, {
      source: "case", amount: 20, idempotencyKey: "challenge-case:forged-attempt",
      metadata: { challengeId: "forged", score: 2, maxScore: 3 },
    });
    expect(forged.status).toBe(403);
    expect(await forged.json()).toMatchObject({ error: "server_verified_xp_required" });
    const forgedLegacy = await postAi("/api/ranking/xp", cookie, {
      source: "boss", amount: 50, idempotencyKey: "boss:breast:legacy-client-claim",
      metadata: { caseId: "breast", score: 20, maxScore: 20 },
    });
    expect(forgedLegacy.status).toBe(403);
    expect(await forgedLegacy.json()).toMatchObject({ error: "server_verified_xp_required" });
  });
});


describe("server-authoritative standard Boss Exam XP", () => {
  it("records answers on the Worker, awards XP once, and rejects forged Boss claims", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'Boss Exam Test')").bind(userId).run();
    const started = await postAi("/api/boss-exams/start", cookie, { worldId: "breast", level: "board-candidate" });
    expect(started.status).toBe(201);
    const startBody = await started.json() as { attemptId: string; session: { questions: Array<{ options: string[]; correct: number }> } };
    expect(startBody.attemptId).toBeTruthy();
    expect(startBody.session.questions.length).toBeGreaterThan(0);
    expect(startBody.session.questions.every(question => question.correct === -1)).toBe(true);

    for (let index = 0; index < startBody.session.questions.length; index++) {
      const answer = await postAi("/api/boss-exams/" + startBody.attemptId + "/answer", cookie, { index, answer: 0 });
      expect(answer.status).toBe(200);
      expect(await answer.json()).toMatchObject({ recorded: true, nextIndex: index + 1 });
    }

    const submitted = await postAi("/api/boss-exams/" + startBody.attemptId + "/submit", cookie, {});
    expect(submitted.status).toBe(200);
    const result = await submitted.json() as { score: number; maxScore: number; awardedXP: number; duplicate?: boolean };
    expect(result.maxScore).toBe(startBody.session.questions.length);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(result.maxScore);
    expect(result.awardedXP).toBeGreaterThan(0);

    const ledger = await env.DB.prepare(
      "SELECT COALESCE(SUM(amount),0) AS total, MAX(amount) AS max_amount, COUNT(*) AS rows FROM xp_transactions WHERE user_id=? AND source='boss' AND substr(idempotency_key,1,?)=?"
    ).bind(userId, ("boss-exam:" + startBody.attemptId + ":part:").length, "boss-exam:" + startBody.attemptId + ":part:").first<{ total: number; max_amount: number; rows: number }>();
    expect(ledger?.total).toBe(result.awardedXP);
    expect(ledger?.max_amount).toBeLessThanOrEqual(50);
    expect(ledger?.rows).toBeGreaterThan(0);

    const retry = await postAi("/api/boss-exams/" + startBody.attemptId + "/submit", cookie, {});
    expect(retry.status).toBe(200);
    expect(await retry.json()).toMatchObject({ awardedXP: result.awardedXP, duplicate: true });

    const forged = await postAi("/api/ranking/xp", cookie, {
      source: "boss", amount: 50, idempotencyKey: "boss-exam:forged-attempt:part:1",
      metadata: { attemptId: "forged-attempt", score: 20, maxScore: 20 },
    });
    expect(forged.status).toBe(403);
    expect(await forged.json()).toMatchObject({ error: "server_verified_xp_required" });
  });
});


describe("authenticated Study Room cloud text-to-speech", () => {
  const googleTtsUrl = "https://texttospeech.googleapis.com/v1/text:synthesize";

  it("synthesizes an allowlisted language and records only successful characters", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    let providerRequest: any;
    let providerHeaders: Headers | undefined;
    network.use(http.post(googleTtsUrl, async ({ request }) => {
      providerHeaders = request.headers;
      providerRequest = await request.json();
      return HttpResponse.json({ audioContent: "AQID" });
    }));

    const response = await postAi("/api/audio/synthesize", cookie, {
      text: "Flap perfusion is assessed clinically.",
      language: "en",
    });
    expect(response.status).toBe(200);
    const body = await response.json() as { audioContent: string; provider: string; chars: number };
    expect(body.audioContent).toBe("AQID");
    expect(body.provider).toBe("chirp-3-hd");
    expect(body.chars).toBe("Flap perfusion is assessed clinically.".length);
    expect(providerHeaders?.get("x-goog-api-key")).toBe("synthetic-google-tts-test-key");
    expect(providerRequest.voice.languageCode).toBe("en-US");
    expect(providerRequest.voice.name).toBe("en-US-Chirp3-HD-Achird");
    const month = new Date().toISOString().slice(0, 7);
    const usage = await env.DB.prepare("SELECT chars_used FROM tts_usage_user_monthly WHERE user_id=? AND month_key=?")
      .bind(userId, month).first<{ chars_used: number }>();
    expect(usage?.chars_used).toBe(body.chars);
  });


  it("selects a supported Chirp 3 HD voice for German", async () => {
    const { cookie } = await createAuthenticatedUser();
    let providerRequest: any;
    network.use(http.post(googleTtsUrl, async ({ request }) => {
      providerRequest = await request.json();
      return HttpResponse.json({ audioContent: "AQID" });
    }));
    const response = await postAi("/api/audio/synthesize", cookie, { text: "Geweberekonstruktion", language: "de" });
    expect(response.status).toBe(200);
    expect(providerRequest.voice.languageCode).toBe("de-DE");
    expect(providerRequest.voice.name).toBe("de-DE-Chirp3-HD-Rasalgethi");
  });

  it("rejects unsupported languages and oversized text before contacting Google", async () => {
    const { cookie } = await createAuthenticatedUser();
    let providerCalls = 0;
    network.use(http.post(googleTtsUrl, () => {
      providerCalls += 1;
      return HttpResponse.json({ audioContent: "AQID" });
    }));

    const unsupported = await postAi("/api/audio/synthesize", cookie, { text: "Hello", language: "it" });
    expect(unsupported.status).toBe(400);
    const oversized = await postAi("/api/audio/synthesize", cookie, { text: "x".repeat(3501), language: "en" });
    expect(oversized.status).toBe(413);
    expect(providerCalls).toBe(0);
  });

  it("enforces the 30,000-character monthly Free Cloud TTS ceiling", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const month = new Date().toISOString().slice(0, 7);
    await env.DB.prepare("INSERT INTO tts_usage_user_monthly(user_id,month_key,chars_used) VALUES(?,?,29990)")
      .bind(userId, month).run();
    let providerCalls = 0;
    network.use(http.post(googleTtsUrl, () => {
      providerCalls += 1;
      return HttpResponse.json({ audioContent: "AQID" });
    }));
    const response = await postAi("/api/audio/synthesize", cookie, { text: "01234567890", language: "en" });
    expect(response.status).toBe(429);
    expect(await response.json()).toMatchObject({ error: "monthly_tts_limit_reached", limit: 30000, used: 29990, remaining: 10 });
    expect(providerCalls).toBe(0);
  });

  it("enforces the 100,000-character monthly Pro ceiling while retaining Pro entitlement", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,'TTS Pro Quota Test')").bind(userId).run();
    await env.DB.prepare("INSERT INTO user_entitlements(user_id,plan,status,source) VALUES(?,'pro','active','manual') ON CONFLICT(user_id) DO UPDATE SET plan='pro',status='active',source='manual',current_period_end=NULL")
      .bind(userId).run();
    const month = new Date().toISOString().slice(0, 7);
    await env.DB.prepare("INSERT INTO tts_usage_user_monthly(user_id,month_key,chars_used) VALUES(?,?,99995)")
      .bind(userId, month).run();
    let providerCalls = 0;
    network.use(http.post(googleTtsUrl, () => {
      providerCalls += 1;
      return HttpResponse.json({ audioContent: "AQID" });
    }));
    const response = await postAi("/api/audio/synthesize", cookie, { text: "123456", language: "en" });
    expect(response.status).toBe(429);
    expect(await response.json()).toMatchObject({ error: "monthly_tts_limit_reached", limit: 100000, used: 99995, remaining: 5 });
    expect(providerCalls).toBe(0);
  });

  it("enforces the global monthly hard ceiling without calling Google", async () => {
    const { cookie } = await createAuthenticatedUser();
    const month = new Date().toISOString().slice(0, 7);
    await env.DB.prepare("INSERT INTO tts_usage_monthly(month_key,chars_used) VALUES(?,899999)")
      .bind(month).run();
    let providerCalls = 0;
    network.use(http.post(googleTtsUrl, () => {
      providerCalls += 1;
      return HttpResponse.json({ audioContent: "AQID" });
    }));

    const response = await postAi("/api/audio/synthesize", cookie, { text: "two chars", language: "en" });
    expect(response.status).toBe(429);
    expect((await response.json() as { error: string }).error).toBe("monthly_tts_platform_budget_reached");
    expect(providerCalls).toBe(0);
  });

  it("releases per-user and platform monthly reservations when Google fails", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    network.use(http.post(googleTtsUrl, () => HttpResponse.json({ error: { message: "synthetic failure" } }, { status: 500 })));

    const response = await postAi("/api/audio/synthesize", cookie, { text: "Test speech", language: "tr" });
    expect(response.status).toBe(502);
    const month = new Date().toISOString().slice(0, 7);
    const userMonthly = await env.DB.prepare("SELECT chars_used FROM tts_usage_user_monthly WHERE user_id=? AND month_key=?")
      .bind(userId, month).first<{ chars_used: number }>();
    const platformMonthly = await env.DB.prepare("SELECT chars_used FROM tts_usage_monthly WHERE month_key=?")
      .bind(month).first<{ chars_used: number }>();
    expect(userMonthly?.chars_used).toBe(0);
    expect(platformMonthly?.chars_used).toBe(0);
  });

  it("requires authentication", async () => {
    const response = await exports.default.fetch(new Request("https://example.com/api/audio/synthesize", {
      method: "POST",
      headers: { origin: "https://example.com", "content-type": "application/json" },
      body: JSON.stringify({ text: "hello", language: "en" }),
    }));
    expect(response.status).toBe(401);
  });
});

describe("translation metrics access route", () => {
  it("requires an authenticated session", async () => {
    const response = await exports.default.fetch(new Request("https://example.com/api/admin/translation-metrics/access", {
      headers: { origin: "https://example.com" },
    }));
    expect(response.status).toBe(401);
  });

  it("allows configured admin emails case-insensitively", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const user = await env.DB.prepare("SELECT email FROM user WHERE id=?")
      .bind(userId).first<{ email: string }>();
    const previous = env.TRANSLATION_METRICS_ADMIN_EMAILS;
    env.TRANSLATION_METRICS_ADMIN_EMAILS = `  ${user!.email.toUpperCase()} , other@example.test `;
    try {
      const response = await exports.default.fetch(new Request("https://example.com/api/admin/translation-metrics/access", {
        headers: { cookie, origin: "https://example.com" },
      }));
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ allowed: true });
    } finally {
      env.TRANSLATION_METRICS_ADMIN_EMAILS = previous;
    }
  });

  it("denies authenticated users outside the configured admin list", async () => {
    const { cookie } = await createAuthenticatedUser();
    const previous = env.TRANSLATION_METRICS_ADMIN_EMAILS;
    env.TRANSLATION_METRICS_ADMIN_EMAILS = "another-admin@example.test";
    try {
      const response = await exports.default.fetch(new Request("https://example.com/api/admin/translation-metrics/access", {
        headers: { cookie, origin: "https://example.com" },
      }));
      expect(response.status).toBe(403);
      expect(await response.json()).toEqual({ error: "forbidden" });
    } finally {
      env.TRANSLATION_METRICS_ADMIN_EMAILS = previous;
    }
  });
});

describe("admin members route", () => {
  it("requires an authenticated session", async () => {
    const response = await exports.default.fetch(new Request("https://example.com/api/admin/members", {
      headers: { origin: "https://example.com" },
    }));
    expect(response.status).toBe(401);
  });

  it("denies authenticated users outside the configured admin list", async () => {
    const { cookie } = await createAuthenticatedUser();
    const previous = env.TRANSLATION_METRICS_ADMIN_EMAILS;
    env.TRANSLATION_METRICS_ADMIN_EMAILS = "another-admin@example.test";
    try {
      const response = await exports.default.fetch(new Request("https://example.com/api/admin/members", {
        headers: { cookie, origin: "https://example.com" },
      }));
      expect(response.status).toBe(403);
      expect(await response.json()).toEqual({ error: "forbidden" });
    } finally {
      env.TRANSLATION_METRICS_ADMIN_EMAILS = previous;
    }
  });

  it("returns the filtered member directory to configured admins", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const user = await env.DB.prepare("SELECT email FROM user WHERE id=?")
      .bind(userId).first<{ email: string }>();
    const previous = env.TRANSLATION_METRICS_ADMIN_EMAILS;
    env.TRANSLATION_METRICS_ADMIN_EMAILS = `  ${user!.email.toUpperCase()} , another-admin@example.test `;
    try {
      const response = await exports.default.fetch(new Request(
        "https://example.com/api/admin/members?q=" + encodeURIComponent(user!.email) + "&offset=-10",
        { headers: { cookie, origin: "https://example.com" } },
      ));
      expect(response.status).toBe(200);
      const payload = await response.json() as {
        total: number;
        offset: number;
        limit: number;
        members: Array<{ email: string; plan: string; membershipStatus: string }>;
      };
      expect(payload.offset).toBe(0);
      expect(payload.limit).toBe(50);
      expect(payload.total).toBe(1);
      expect(payload.members).toHaveLength(1);
      expect(payload.members[0].email).toBe(user!.email);
      expect(payload.members[0].plan).toBe("free");
      expect(payload.members[0].membershipStatus).toBe("active");
    } finally {
      env.TRANSLATION_METRICS_ADMIN_EMAILS = previous;
    }
  });
});
