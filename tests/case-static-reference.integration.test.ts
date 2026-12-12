import { env, exports } from "cloudflare:workers";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it } from "vitest";
import { caseStaticReferences, resolveStaticCaseReferenceId } from "../worker/caseStaticReferences";
import { network } from "./network";

const GEMINI_URL = /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/[^/]+:generateContent$/;
let userCounter = 0;

function geminiSuccess(payload: unknown) {
  return HttpResponse.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(payload) }] } }] });
}
async function createAuthenticatedUser() {
  const email = `case-reference-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST", headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Case Reference Test", email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const cookie = (response.headers.get("set-cookie") || "").split(/,\s*(?=[^;,]+=)/)
    .map(part => part.split(";")[0].trim()).filter(Boolean).join("; ");
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{id:string}>();
  expect(user?.id).toBeTruthy();
  return { cookie, userId: user!.id };
}
async function postAi(cookie: string, body: unknown) {
  return exports.default.fetch(new Request("https://example.com/api/ai/oral-exam", {
    method: "POST", headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: JSON.stringify(body),
  }));
}
function dynamicFinalReport(history: Array<{question:string;answer:string}>) {
  return {
    summary: "The candidate demonstrated a structured and safe approach.",
    caseSummary: "MODEL OVERRIDE MUST NOT WIN",
    idealOralAnswer: "MODEL OVERRIDE MUST NOT WIN",
    investigations: [{ test: "MODEL OVERRIDE", purpose: "MODEL OVERRIDE", expectedFinding: "MODEL OVERRIDE" }],
    strengths: ["Prioritised assessment"],
    criticalOmissions: [],
    weakPointTags: [],
    rubricScores: {
      safety_and_prioritisation: 8, clinical_knowledge: 7,
      investigations_and_diagnosis: 8, management_and_reconstruction: 8,
      communication_and_structure: 8,
    },
    questionReviews: history.map(() => ({
      idealAnswer: "A concise candidate-specific answer aligned to the clinical discussion.",
      missingPoints: [], expectedPoints: ["Recognise the key clinical risk"],
      whyItMatters: "This supports safe and defensible management.",
    })),
  };
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM ai_model_cooldown").run();
  await env.DB.prepare("DELETE FROM ai_request_idempotency").run();
  await env.DB.prepare("DELETE FROM ai_global_usage_reservations").run();
  await env.DB.prepare("DELETE FROM ai_global_usage_daily").run();
});

describe("curated static oral-exam reference pipeline", () => {
  it("seeds every curated reference into D1 with valid versioned learner payloads", async () => {
    const rows = await env.DB.prepare(
      "SELECT case_id, title, reference_version, reference_json FROM case_static_reference ORDER BY case_id"
    ).all<{case_id:string;title:string;reference_version:string;reference_json:string}>();
    const expectedIds = caseStaticReferences.map(entry => entry.caseId).sort();
    const seeded = (rows.results || []).filter(row => expectedIds.includes(row.case_id));
    expect(seeded).toHaveLength(caseStaticReferences.length);
    for (const entry of caseStaticReferences) {
      const row = seeded.find(item => item.case_id === entry.caseId);
      expect(row?.title).toBe(entry.title);
      expect(row?.reference_version).toBe(entry.referenceVersion);
      const reference = JSON.parse(row!.reference_json);
      expect(reference).toEqual(entry.reference);
      expect(Object.keys(reference)).toEqual(expect.arrayContaining([
        "caseSummary", "prioritizedAssessment", "focusedHistoryAndExamination", "investigations",
        "likelyDiagnosisAndClassification", "stepByStepManagement", "biologicalOptimization",
        "perioperativePlan", "complicationsAndMonitoring", "rehabilitationAndFollowUp", "idealOralAnswer",
      ]));
    }
  });

  it("resolves exact case IDs, titles and normalized aliases without matching unrelated topics", () => {
    expect(resolveStaticCaseReferenceId("trauma-ankle-3c", "other topic")).toBe("trauma-ankle-3c");
    expect(resolveStaticCaseReferenceId("Gustilo–Anderson IIIC ankle injury", "other topic")).toBe("trauma-ankle-3c");
    expect(resolveStaticCaseReferenceId("gustilo iiic ankle", "other topic")).toBe("trauma-ankle-3c");
    expect(resolveStaticCaseReferenceId(undefined, "Rare Unseeded Topic")).toBeNull();
  });

  it("keeps Turns 1–4 adaptive and uses the reference only to anchor Turn 5 grading", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const topic = "Gustilo IIIC ankle injury";
    const caseId = "trauma-ankle-3c";
    network.use(http.post(GEMINI_URL, () => geminiSuccess({ nextQuestion: "What is your next priority?", examinerFeedback: "Good. Explain your decision." })));
    const started = await postAi(cookie, { stage: "start", topic, caseId, examProfile: "EBOPRAS" });
    expect(started.status).toBe(200);
    const startBody = await started.json() as {sessionId:string;nextQuestion:string;caseSummary?:string};
    expect(startBody.nextQuestion).toBeTruthy();
    expect(startBody.caseSummary).toBeUndefined();
    const sessionId = startBody.sessionId;
    const history: Array<{question:string;answer:string}> = [];
    let question = startBody.nextQuestion;
    for (let turn = 1; turn <= 4; turn++) {
      history.push({ question, answer: "I assess the patient, document perfusion and coordinate urgent treatment." });
      const response = await postAi(cookie, { stage: "continue", topic, caseId, examProfile: "EBOPRAS", sessionId, history });
      expect(response.status).toBe(200);
      const body = await response.json() as {nextQuestion:string;caseSummary?:string;investigations?:unknown[]};
      expect(body.nextQuestion).toBeTruthy();
      expect(body.caseSummary).toBeUndefined();
      expect(body.investigations).toBeUndefined();
      question = body.nextQuestion;
    }
    history.push({ question, answer: "I would coordinate debridement, stabilisation, vascular repair and durable coverage." });
    const dynamic = dynamicFinalReport(history);
    let capturedPrompt = "";
    network.use(http.post(GEMINI_URL, async ({request}) => {
      const body = await request.json() as {contents?:Array<{parts?:Array<{text?:string}>}>};
      capturedPrompt = body.contents?.[0]?.parts?.[0]?.text || "";
      return geminiSuccess(dynamic);
    }));
    const finalResponse = await postAi(cookie, { stage: "continue", topic, caseId, examProfile: "EBOPRAS", sessionId, history });
    expect(finalResponse.status).toBe(200);
    const report = await finalResponse.json() as Record<string, any>;
    const reference = caseStaticReferences.find(entry => entry.caseId === caseId)!.reference;
    expect(capturedPrompt).toContain("REVIEWED CLINICAL ANCHOR");
    expect(capturedPrompt).toContain("Gustilo–Anderson IIIC");
    expect(report.summary).toBe(dynamic.summary);
    expect(report.score).toBe(7.8);
    expect(report.caseSummary).toBe(reference.caseSummary);
    expect(report.idealOralAnswer).toBe(reference.idealOralAnswer);
    expect(report.investigations).toEqual(reference.investigations);
    expect(report.questionReviews).toHaveLength(5);
    expect(report.questionReviews[4].candidateAnswer).toBe(history[4].answer);
    const persisted = await env.DB.prepare(
      "SELECT evaluation_json FROM ai_evaluations WHERE user_id=? AND oral_session_id=?"
    ).bind(userId, sessionId).first<{evaluation_json:string}>();
    expect(JSON.parse(persisted!.evaluation_json).caseSummary).toBe(reference.caseSummary);
  });

  it("keeps full Gemini report generation for topics without a curated reference", async () => {
    const { cookie } = await createAuthenticatedUser();
    const history = Array.from({length:5},(_,i)=>({question:`Question ${i+1}`,answer:"I assess and manage the case safely."}));
    network.use(http.post(GEMINI_URL, () => geminiSuccess({ nextQuestion: "Please describe your initial assessment." })));
    const started=await postAi(cookie,{stage:"start",topic:"Rare Unseeded Topic",examProfile:"EBOPRAS"});
    expect(started.status).toBe(200);
    const {sessionId}=await started.json() as {sessionId:string};
    await env.DB.prepare("UPDATE ai_oral_exam_sessions SET turns_json=? WHERE id=?")
      .bind(JSON.stringify(history.slice(0,4)),sessionId).run();
    network.use(http.post(GEMINI_URL, () => geminiSuccess({
      summary:"A safe assessment.",strengths:[],criticalOmissions:[],weakPointTags:[],
      rubricScores:{safety_and_prioritisation:7,clinical_knowledge:7,investigations_and_diagnosis:7,management_and_reconstruction:7,communication_and_structure:7},
      caseSummary:"Unseeded case summary.",prioritizedAssessment:["Assess safety."],focusedHistoryAndExamination:["Focused examination."],
      investigations:[],likelyDiagnosisAndClassification:"Unseeded diagnosis.",
      stepByStepManagement:[],biologicalOptimization:[],perioperativePlan:[],complicationsAndMonitoring:[],
      rehabilitationAndFollowUp:[],idealOralAnswer:"A full Gemini-generated answer for an unseeded topic.",
      questionReviews:history.map(turn=>({question:turn.question,candidateAnswer:turn.answer,missingPoints:[],idealAnswer:"An answer.",expectedPoints:[],whyItMatters:"Safety."})),
    })));
    const response=await postAi(cookie,{stage:"continue",topic:"Rare Unseeded Topic",examProfile:"EBOPRAS",sessionId,history});
    expect(response.status).toBe(200);
    const report=await response.json() as {caseSummary:string;idealOralAnswer:string};
    expect(report.caseSummary).toBe("Unseeded case summary.");
    expect(report.idealOralAnswer).toBe("A full Gemini-generated answer for an unseeded topic.");
  });
  it("preserves the active session and releases capacity when reference-backed Turn 5 JSON is malformed", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const topic = "Gustilo–Anderson IIIC ankle injury";
    const caseId = "trauma-ankle-3c";
    network.use(http.post(GEMINI_URL, () => geminiSuccess({ nextQuestion: "What is your next priority?" })));
    const started = await postAi(cookie, { stage: "start", topic, caseId, examProfile: "EBOPRAS" });
    expect(started.status).toBe(200);
    const { sessionId } = await started.json() as { sessionId: string };
    const history = Array.from({ length: 5 }, (_, index) => ({
      question: `Clinical question ${index + 1}: assess and manage the ankle injury.`,
      answer: "I would assess perfusion, debride the wound and coordinate limb reconstruction.",
    }));
    await env.DB.prepare("UPDATE ai_oral_exam_sessions SET turns_json=? WHERE id=? AND user_id=?")
      .bind(JSON.stringify(history.slice(0, 4)), sessionId, userId).run();
    network.use(http.post(GEMINI_URL, () => HttpResponse.json({
      candidates: [{ finishReason: "STOP", content: { parts: [{ text: "{invalid-json" }] } }],
    })));
    const response = await postAi(cookie, {
      stage: "continue", topic, caseId, examProfile: "EBOPRAS", sessionId, history,
    });
    expect(response.status).toBe(502);
    const saved = await env.DB.prepare(
      "SELECT status, turns_json, result_json, in_flight_token FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
    ).bind(sessionId, userId).first<{status:string;turns_json:string;result_json:string|null;in_flight_token:string|null}>();
    expect(saved?.status).toBe("active");
    expect(JSON.parse(saved!.turns_json)).toEqual(history.slice(0, 4));
    expect(saved?.result_json).toBeNull();
    expect(saved?.in_flight_token).toBeNull();
    const global = await env.DB.prepare(
      "SELECT generations, reserved FROM ai_global_usage_daily WHERE day=date('now')"
    ).first<{generations:number;reserved:number}>();
    expect(global?.reserved || 0).toBe(0);
  });

});
