import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `flap-drill-xp-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "Flap Drill XP Test", email, password: "Test-password-2026!" }),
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

async function post(path: string, cookie: string, body: unknown = {}) {
  return exports.default.fetch(new Request(`https://example.com${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie, origin: "https://example.com" },
    body: JSON.stringify(body),
  }));
}

async function start(cookie: string) {
  const response = await post("/api/flap-drills/start", cookie);
  return { response, body: await response.json() as { sessionId: string; questions: Array<{id:string;options:Array<{id:string;text:string}>}>; expiresAt:string } };
}

async function setAnswerWindow(sessionId: string) {
  await env.DB.prepare("UPDATE verified_flap_drill_sessions SET last_activity_at=datetime('now','-10 seconds') WHERE id=?")
    .bind(sessionId).run();
}

async function answer(cookie: string, sessionId: string, index: number, optionId: string) {
  return post(`/api/flap-drills/${sessionId}/answer`, cookie, { index, optionId });
}

async function answerKey(sessionId: string) {
  return env.DB.prepare("SELECT answer_key_json FROM verified_flap_drill_sessions WHERE id=?")
    .bind(sessionId).first<{answer_key_json:string}>();
}

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM verified_flap_drill_daily_rewards").run();
  await env.DB.prepare("DELETE FROM verified_flap_drill_sessions").run();
});

describe("server-verified Free Flap Drill XP", () => {
  it("strips answer keys from the client payload and awards verified recall XP", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const { response, body } = await start(cookie);
    await env.DB.prepare("UPDATE member_profiles SET ranking_public=1 WHERE user_id=?").bind(userId).run();
    expect(response.status).toBe(201);
    expect(body.questions.length).toBeGreaterThan(0);
    expect(body.expiresAt).toBeTruthy();
    for (const question of body.questions) {
      expect(question).not.toHaveProperty("correctOptionId");
      expect(question).not.toHaveProperty("explanation");
      for (const option of question.options) {
        expect(option).toHaveProperty("id");
        expect(option.id).not.toContain(":correct");
      }
    }

    const keys = await answerKey(body.sessionId);
    const firstKey = JSON.parse(keys!.answer_key_json)[0] as {id:string;correctOptionId:string;explanation:string};
    const firstQuestion = body.questions[0];
    expect(firstKey.id).toBe(firstQuestion.id);

    const invalidIndex = await answer(cookie, body.sessionId, "0" as unknown as number, firstQuestion.options[0].id);
    expect(invalidIndex.status).toBe(400);

    const outOfOrder = await answer(cookie, body.sessionId, 1, firstQuestion.options[0].id);
    expect(outOfOrder.status).toBe(409);

    await env.DB.prepare("UPDATE verified_flap_drill_sessions SET last_activity_at=datetime('now','+10 seconds') WHERE id=?").bind(body.sessionId).run();
    const tooFast = await answer(cookie, body.sessionId, 0, firstKey.correctOptionId);
    expect(tooFast.status).toBe(429);
    expect((await tooFast.json() as {error:string}).error).toBe("flap_drill_answer_too_fast");

    await setAnswerWindow(body.sessionId);
    const invalidOption = await answer(cookie, body.sessionId, 0, "forged-option");
    expect(invalidOption.status).toBe(400);

    await setAnswerWindow(body.sessionId);
    const accepted = await answer(cookie, body.sessionId, 0, firstKey.correctOptionId);
    expect(accepted.status).toBe(200);
    expect(await accepted.json()).toMatchObject({
      correct: true, correctOptionId: firstKey.correctOptionId, explanation: firstKey.explanation,
      nextIndex: 1, completed: false, awardedXP: 10, duplicate: false, dailyCapReached: false,
    });

    const duplicateAnswer = await answer(cookie, body.sessionId, 0, firstKey.correctOptionId);
    expect(duplicateAnswer.status).toBe(409);

    const transaction = await env.DB.prepare("SELECT source,amount,idempotency_key,metadata_json FROM xp_transactions WHERE user_id=? AND idempotency_key=?")
      .bind(userId, `flap-drill:${new Date().toISOString().slice(0,10)}:${firstQuestion.id}`)
      .first<{source:string;amount:number;idempotency_key:string;metadata_json:string}>();
    expect(transaction?.source).toBe("recall");
    expect(transaction?.amount).toBe(10);
    expect(JSON.parse(transaction!.metadata_json)).toMatchObject({
      verification: "server-flap-drill", sessionId: body.sessionId, questionKey: firstQuestion.id,
    });

    const globalRanking = await exports.default.fetch(new Request("https://example.com/api/ranking/global", { headers: { cookie, origin: "https://example.com" } }));
    const seasonRanking = await exports.default.fetch(new Request("https://example.com/api/ranking/season", { headers: { cookie, origin: "https://example.com" } }));
    expect(globalRanking.ok).toBe(true);
    expect(seasonRanking.ok).toBe(true);
    expect(JSON.stringify(await globalRanking.json())).toContain('"xp":10');
    expect(JSON.stringify(await seasonRanking.json())).toContain('"xp":10');
  });

  it("uses stable question keys across randomized sessions and prevents restart farming", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const first = await start(cookie);
    const second = await start(cookie);
    expect(first.response.status).toBe(201);
    expect(second.response.status).toBe(201);
    expect(first.body.questions.map(q=>q.id).sort()).toEqual(second.body.questions.map(q=>q.id).sort());

    const firstKeys = JSON.parse((await answerKey(first.body.sessionId))!.answer_key_json) as Array<{id:string;correctOptionId:string}>;
    const target = firstKeys[0];
    await setAnswerWindow(first.body.sessionId);
    const initial = await answer(cookie,first.body.sessionId,0,target.correctOptionId);
    expect(await initial.json()).toMatchObject({awardedXP:10,duplicate:false});

    const secondKeys = JSON.parse((await answerKey(second.body.sessionId))!.answer_key_json) as Array<{id:string;correctOptionId:string}>;
    const targetIndex = secondKeys.findIndex(key=>key.id===target.id);
    expect(targetIndex).toBeGreaterThanOrEqual(0);
    for(let index=0;index<=targetIndex;index+=1){
      await setAnswerWindow(second.body.sessionId);
      const key=secondKeys[index];
      const question=second.body.questions[index];
      const optionId=index===targetIndex?key.correctOptionId:question.options.find(option=>option.id!==key.correctOptionId)!.id;
      const result=await answer(cookie,second.body.sessionId,index,optionId);
      if(index===targetIndex)expect(await result.json()).toMatchObject({correct:true,awardedXP:0,duplicate:true});
      else expect(result.status).toBe(200);
    }
    const count=await env.DB.prepare("SELECT COUNT(*) AS total FROM xp_transactions WHERE user_id=? AND source='recall' AND idempotency_key LIKE 'flap-drill:%'")
      .bind(userId).first<{total:number}>();
    expect(count?.total).toBe(1);
  });

  it("caps Free Flap Drill rewards at 60 XP per UTC day", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const { response, body } = await start(cookie);
    expect(response.status).toBe(201);
    const keys = JSON.parse((await answerKey(body.sessionId))!.answer_key_json) as Array<{id:string;correctOptionId:string}>;
    const responses=[];
    for(let index=0;index<7;index+=1){
      await setAnswerWindow(body.sessionId);
      const response=await answer(cookie,body.sessionId,index,keys[index].correctOptionId);
      responses.push(await response.json() as {awardedXP:number;dailyCapReached:boolean});
    }
    expect(responses.slice(0,6).every(result=>result.awardedXP===10)).toBe(true);
    expect(responses[6]).toMatchObject({awardedXP:0,dailyCapReached:true});
    const total=await env.DB.prepare("SELECT COALESCE(SUM(xp_amount),0) AS total FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=?")
      .bind(userId,new Date().toISOString().slice(0,10)).first<{total:number}>();
    expect(total?.total).toBe(60);
    const xp=await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND idempotency_key LIKE 'flap-drill:%'")
      .bind(userId).first<{total:number}>();
    expect(xp?.total).toBe(60);
  });

  it("respects the existing recall daily XP cap", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const { response: startResponse, body } = await start(cookie);
    expect(startResponse.status).toBe(201);
    await env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key) VALUES(?,?,?,?,?)")
      .bind(crypto.randomUUID(),userId,"recall",145,"test-recall-cap").run();
    const key=(JSON.parse((await answerKey(body.sessionId))!.answer_key_json) as Array<{correctOptionId:string}>)[0];
    await setAnswerWindow(body.sessionId);
    const answerResponse=await answer(cookie,body.sessionId,0,key.correctOptionId);
    expect(await answerResponse.json()).toMatchObject({correct:true,awardedXP:0,duplicate:false,dailyCapReached:true});
    const count=await env.DB.prepare("SELECT COUNT(*) AS total FROM xp_transactions WHERE user_id=? AND idempotency_key LIKE 'flap-drill:%'")
      .bind(userId).first<{total:number}>();
    expect(count?.total).toBe(0);
  });

  it("respects the existing global daily XP cap", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const { response: startResponse, body } = await start(cookie);
    expect(startResponse.status).toBe(201);
    await env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key) VALUES(?,?,?,?,?)")
      .bind(crypto.randomUUID(),userId,"case",495,"test-global-cap").run();
    const key=(JSON.parse((await answerKey(body.sessionId))!.answer_key_json) as Array<{correctOptionId:string}>)[0];
    await setAnswerWindow(body.sessionId);
    const response=await answer(cookie,body.sessionId,0,key.correctOptionId);
    expect(await response.json()).toMatchObject({correct:true,awardedXP:0,duplicate:false,dailyCapReached:true});
    const count=await env.DB.prepare("SELECT COUNT(*) AS total FROM xp_transactions WHERE user_id=? AND idempotency_key LIKE 'flap-drill:%'")
      .bind(userId).first<{total:number}>();
    expect(count?.total).toBe(0);
  });

  it("rejects expired sessions and limits starts to 20 per rolling 24 hours", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const expired = await start(cookie);
    expect(expired.response.status).toBe(201);
    await env.DB.prepare("UPDATE verified_flap_drill_sessions SET expires_at=datetime('now','-1 minute'),last_activity_at=datetime('now','-10 seconds') WHERE id=?")
      .bind(expired.body.sessionId).run();
    const expiredKey=(JSON.parse((await answerKey(expired.body.sessionId))!.answer_key_json) as Array<{correctOptionId:string}>)[0];
    const expiredAnswer=await answer(cookie,expired.body.sessionId,0,expiredKey.correctOptionId);
    expect(expiredAnswer.status).toBe(410);

    for(let index=1;index<20;index+=1)expect((await start(cookie)).response.status).toBe(201);
    const limited=await start(cookie);
    expect(limited.response.status).toBe(429);
    expect(limited.body as unknown as {error:string;cap:number}).toMatchObject({error:"flap_drill_daily_limit",cap:20});
    const count=await env.DB.prepare("SELECT COUNT(*) AS total FROM verified_flap_drill_sessions WHERE user_id=?")
      .bind(userId).first<{total:number}>();
    expect(count?.total).toBe(20);
  });

  it("cascades both drill tables when the account is deleted", async () => {
    const { cookie, userId } = await createAuthenticatedUser();
    const { response, body } = await start(cookie);
    expect(response.status).toBe(201);
    const key=(JSON.parse((await answerKey(body.sessionId))!.answer_key_json) as Array<{correctOptionId:string}>)[0];
    await setAnswerWindow(body.sessionId);
    expect((await answer(cookie,body.sessionId,0,key.correctOptionId)).status).toBe(200);
    const deleted=await exports.default.fetch(new Request("https://example.com/api/account",{method:"DELETE",headers:{cookie,origin:"https://example.com"}}));
    expect(deleted.status).toBe(200);
    const [sessions,rewards]=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS total FROM verified_flap_drill_sessions WHERE user_id=?").bind(userId).first<{total:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS total FROM verified_flap_drill_daily_rewards WHERE user_id=?").bind(userId).first<{total:number}>(),
    ]);
    expect(sessions?.total).toBe(0);
    expect(rewards?.total).toBe(0);
  });
});
