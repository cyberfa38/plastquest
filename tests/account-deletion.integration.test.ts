import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

let counter = 0;
const now = new Date().toISOString();
const tomorrow = new Date(Date.now() + 86400000).toISOString();
const today = now.slice(0,10);

async function createUser(label: string, fixedEmail?: string) {
  const email = fixedEmail || `privacy-delete-${Date.now()}-${++counter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: label, email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const cookie = (response.headers.get("set-cookie") || "")
    .split(/,\s*(?=[^;,]+=)/)
    .map(part => part.split(";")[0].trim())
    .filter(Boolean).join("; ");
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{id:string}>();
  expect(user?.id).toBeTruthy();
  await exports.default.fetch(new Request("https://example.com/api/streaks/status", { headers: { cookie, origin: "https://example.com" } }));
  return { email, cookie, userId: user!.id };
}

async function request(path: string, method: string, cookie?: string, body?: unknown) {
  return exports.default.fetch(new Request("https://example.com" + path, {
    method,
    headers: {
      origin: "https://example.com",
      ...(cookie ? { cookie } : {}),
      ...(body === undefined ? {} : { "content-type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  }));
}

describe("privacy, analytics and full account deletion", () => {
  it("deletes account data across migrations 0001–0045, clears auth cookies and preserves other users", async () => {
    const primary = await createUser("Delete Me");
    const other = await createUser("Keep Me");
    const foreignKeys = await env.DB.prepare("PRAGMA foreign_keys").first<{foreign_keys:number}>();
    expect(Number(foreignKeys?.foreign_keys)).toBe(1);

    const bossAttemptId = crypto.randomUUID();
    const challengeId = crypto.randomUUID();
    const flapSessionId = crypto.randomUUID();
    const studySessionId = crypto.randomUUID();
    const oralSessionId = crypto.randomUUID();
    const statements = [
      env.DB.prepare("INSERT INTO verification(id,identifier,value,expiresAt) VALUES(?,?,?,?)").bind(crypto.randomUUID(),primary.email,"verify-exact",tomorrow),
      env.DB.prepare("INSERT INTO verification(id,identifier,value,expiresAt) VALUES(?,?,?,?)").bind(crypto.randomUUID(),"email-verification:"+primary.email,"verify-prefixed",tomorrow),
      env.DB.prepare("INSERT INTO memberships(id,user_id,tier,status) VALUES(?,?,'premium','active')").bind(crypto.randomUUID(),primary.userId),
      env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key) VALUES(?,?,'quest',5,'delete-test-xp')").bind(crypto.randomUUID(),primary.userId),
      env.DB.prepare("INSERT INTO topic_progress(user_id,topic_key,status) VALUES(?,?,'completed')").bind(primary.userId,"delete-test-topic"),
      env.DB.prepare("INSERT INTO case_progress(user_id,case_id,attempts) VALUES(?,?,1)").bind(primary.userId,"delete-test-case"),
      env.DB.prepare("INSERT INTO boss_exam_attempts(id,user_id,exam_id,score,max_score) VALUES(?,?,?,1,1)").bind(crypto.randomUUID(),primary.userId,"delete-test-boss"),
      env.DB.prepare("INSERT INTO weak_points(user_id,exam_id,question_id) VALUES(?,?,?)").bind(primary.userId,"delete-test-boss","delete-test-question"),
      env.DB.prepare("INSERT INTO progress_sync_snapshots(id,user_id,payload_json) VALUES(?,?,?)").bind(crypto.randomUUID(),primary.userId,"{}"),
      env.DB.prepare("INSERT INTO progress_sync_state(user_id,latest_snapshot_id) VALUES(?,?)").bind(primary.userId,"delete-test-snapshot"),
      env.DB.prepare("INSERT INTO user_entitlements(user_id,plan,status,source) VALUES(?,'pro','active','manual')").bind(primary.userId),
      env.DB.prepare("INSERT INTO subscription_events(event_id,event_type,app_user_id,payload_json) VALUES(?,'TEST',?,'{}')").bind(crypto.randomUUID(),primary.userId),
      env.DB.prepare("INSERT INTO ai_evaluations(id,user_id,topic,question,answer,score,evaluation_json) VALUES(?,?,?,?,?,?,?)").bind(crypto.randomUUID(),primary.userId,"test","q","a",5,"{}"),
      env.DB.prepare("INSERT INTO ai_evaluation_usage(user_id,usage_date,count) VALUES(?,?,1)").bind(primary.userId,today),
      env.DB.prepare("INSERT INTO ai_request_idempotency(user_id,feature,idempotency_key,request_hash,status,expires_at) VALUES(?,'ai_tutor','delete-test-key','hash','completed',?)").bind(primary.userId,tomorrow),
      env.DB.prepare("INSERT INTO ai_feature_usage(user_id,feature,usage_date,used,reserved) VALUES(?,'ai_tutor',?,1,0)").bind(primary.userId,today),
      env.DB.prepare("INSERT INTO ai_usage_reservations(id,user_id,feature,usage_date,status,expires_at) VALUES(?,?,'ai_tutor',?,'reserved',?)").bind(crypto.randomUUID(),primary.userId,today,tomorrow),
      env.DB.prepare("INSERT INTO ai_oral_exam_sessions(id,user_id,topic,exam_profile) VALUES(?,?,'Account deletion test','EBOPRAS')").bind(oralSessionId,primary.userId),
      env.DB.prepare("INSERT INTO audio_transcription_usage(user_id,usage_date,count) VALUES(?,?,1)").bind(primary.userId,today),
      env.DB.prepare("INSERT INTO audio_transcription_reservations(id,user_id,usage_date,status,expires_at) VALUES(?,?,?,'reserved',?)").bind(crypto.randomUUID(),primary.userId,today,tomorrow),
      env.DB.prepare("INSERT INTO translation_user_usage_daily(user_id,day,provider_chunks) VALUES(?,?,1)").bind(primary.userId,today),
      env.DB.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'pending',?)").bind(primary.userId,other.userId,primary.userId),
      env.DB.prepare("INSERT INTO member_reports(id,reporter_user_id,reported_user_id,reason) VALUES(?,?,?,'other')").bind(crypto.randomUUID(),primary.userId,other.userId),
      env.DB.prepare("INSERT INTO flap_notes(user_id,flap_id,note_text) VALUES(?,?,?)").bind(primary.userId,"delete-test-flap","private note"),
      env.DB.prepare("INSERT INTO friend_challenges(id,challenger_id,challenged_id,challenge_type,title,expires_at) VALUES(?,?,?,'case','Delete test',?)").bind(challengeId,primary.userId,other.userId,tomorrow),
      env.DB.prepare("INSERT INTO friend_challenge_attempts(id,challenge_id,user_id,world_id,session_json,answer_key_json,expires_at) VALUES(?,?,?,?,?,?,?)").bind(crypto.randomUUID(),challengeId,primary.userId,"world-test","{}","{}",tomorrow),
      env.DB.prepare("INSERT INTO verified_boss_exam_attempts(id,user_id,world_id,level,session_json,answer_key_json,expires_at) VALUES(?,?,?,'board-candidate','{}','{}',?)").bind(bossAttemptId,primary.userId,"world-test",tomorrow),
      env.DB.prepare("INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,expires_at) VALUES(?,?,?,'framework',?)").bind(studySessionId,primary.userId,"delete-test-study",tomorrow),
      env.DB.prepare("INSERT INTO verified_flashcard_reviews(id,user_id,card_id,rating) VALUES(?,?,?,'good')").bind(crypto.randomUUID(),primary.userId,"delete-test-card"),
      env.DB.prepare("INSERT INTO verified_flashcard_daily_rewards(user_id,card_id,review_day,xp_amount) VALUES(?,?,?,1)").bind(primary.userId,"delete-test-card",today),
      env.DB.prepare("INSERT INTO verified_rematch_questions(user_id,weak_point_key,case_id,question_id,question_json,correct_index,source_attempt_id) VALUES(?,?,?,?,?,0,?)").bind(primary.userId,"delete-test-weak","case-test","question-test","{}",bossAttemptId),
      env.DB.prepare("INSERT INTO verified_flap_drill_sessions(id,user_id,questions_json,answer_key_json,expires_at) VALUES(?,?, '[]','[]',?)").bind(flapSessionId,primary.userId,tomorrow),
      env.DB.prepare("INSERT INTO verified_flap_drill_daily_rewards(user_id,drill_day,question_key,xp_amount) VALUES(?,?,?,10)").bind(primary.userId,today,"delete-test-flap-question"),
      env.DB.prepare("INSERT INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'study')").bind(primary.userId,today),
      env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key) VALUES(?,?,'quest',9,'keep-other-user')").bind(crypto.randomUUID(),other.userId),
    ];
    await env.DB.batch(statements);

    const before = await env.DB.prepare("SELECT COUNT(*) AS count FROM verified_activity_days WHERE user_id=?").bind(primary.userId).first<{count:number}>();
    expect(before?.count).toBe(1);
    const response = await request("/api/account","DELETE",primary.cookie);
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({deleted:true});
    expect(response.headers.get("set-cookie") || "").toMatch(/session_token.*Max-Age=0/i);

    const checks: Array<[string,string,unknown[]]> = [
      ["user","SELECT COUNT(*) AS count FROM user WHERE id=?", [primary.userId]],
      ["session","SELECT COUNT(*) AS count FROM session WHERE userId=?", [primary.userId]],
      ["account","SELECT COUNT(*) AS count FROM account WHERE userId=?", [primary.userId]],
      ["verification","SELECT COUNT(*) AS count FROM verification WHERE identifier=? OR (length(identifier)>length(?) AND substr(identifier,-length(?))=? AND substr(identifier,-length(?)-1,1) IN (':','/'))", [primary.email,primary.email,primary.email,primary.email,primary.email]],
      ["member_profiles","SELECT COUNT(*) AS count FROM member_profiles WHERE user_id=?", [primary.userId]],
      ["flap_notes","SELECT COUNT(*) AS count FROM flap_notes WHERE user_id=?", [primary.userId]],
      ["memberships","SELECT COUNT(*) AS count FROM memberships WHERE user_id=?", [primary.userId]],
      ["xp_transactions","SELECT COUNT(*) AS count FROM xp_transactions WHERE user_id=?", [primary.userId]],
      ["topic_progress","SELECT COUNT(*) AS count FROM topic_progress WHERE user_id=?", [primary.userId]],
      ["case_progress","SELECT COUNT(*) AS count FROM case_progress WHERE user_id=?", [primary.userId]],
      ["boss_exam_attempts","SELECT COUNT(*) AS count FROM boss_exam_attempts WHERE user_id=?", [primary.userId]],
      ["weak_points","SELECT COUNT(*) AS count FROM weak_points WHERE user_id=?", [primary.userId]],
      ["progress_sync_snapshots","SELECT COUNT(*) AS count FROM progress_sync_snapshots WHERE user_id=?", [primary.userId]],
      ["progress_sync_state","SELECT COUNT(*) AS count FROM progress_sync_state WHERE user_id=?", [primary.userId]],
      ["user_entitlements","SELECT COUNT(*) AS count FROM user_entitlements WHERE user_id=?", [primary.userId]],
      ["subscription_events","SELECT COUNT(*) AS count FROM subscription_events WHERE app_user_id=?", [primary.userId]],
      ["ai_evaluations","SELECT COUNT(*) AS count FROM ai_evaluations WHERE user_id=?", [primary.userId]],
      ["ai_evaluation_usage","SELECT COUNT(*) AS count FROM ai_evaluation_usage WHERE user_id=?", [primary.userId]],
      ["ai_feature_usage","SELECT COUNT(*) AS count FROM ai_feature_usage WHERE user_id=?", [primary.userId]],
      ["ai_usage_reservations","SELECT COUNT(*) AS count FROM ai_usage_reservations WHERE user_id=?", [primary.userId]],
      ["ai_oral_exam_sessions","SELECT COUNT(*) AS count FROM ai_oral_exam_sessions WHERE user_id=?", [primary.userId]],
      ["ai_request_idempotency","SELECT COUNT(*) AS count FROM ai_request_idempotency WHERE user_id=?", [primary.userId]],
      ["audio_transcription_usage","SELECT COUNT(*) AS count FROM audio_transcription_usage WHERE user_id=?", [primary.userId]],
      ["audio_transcription_reservations","SELECT COUNT(*) AS count FROM audio_transcription_reservations WHERE user_id=?", [primary.userId]],
      ["translation_user_usage_daily","SELECT COUNT(*) AS count FROM translation_user_usage_daily WHERE user_id=?", [primary.userId]],
      ["member_friends","SELECT COUNT(*) AS count FROM member_friends WHERE user_id=? OR friend_user_id=?", [primary.userId,primary.userId]],
      ["member_reports","SELECT COUNT(*) AS count FROM member_reports WHERE reporter_user_id=? OR reported_user_id=?", [primary.userId,primary.userId]],
      ["friend_challenges","SELECT COUNT(*) AS count FROM friend_challenges WHERE challenger_id=? OR challenged_id=?", [primary.userId,primary.userId]],
      ["friend_challenge_attempts","SELECT COUNT(*) AS count FROM friend_challenge_attempts WHERE user_id=?", [primary.userId]],
      ["verified_boss_exam_attempts","SELECT COUNT(*) AS count FROM verified_boss_exam_attempts WHERE user_id=?", [primary.userId]],
      ["verified_study_sessions","SELECT COUNT(*) AS count FROM verified_study_sessions WHERE user_id=?", [primary.userId]],
      ["verified_flashcard_reviews","SELECT COUNT(*) AS count FROM verified_flashcard_reviews WHERE user_id=?", [primary.userId]],
      ["verified_flashcard_daily_rewards","SELECT COUNT(*) AS count FROM verified_flashcard_daily_rewards WHERE user_id=?", [primary.userId]],
      ["verified_rematch_questions","SELECT COUNT(*) AS count FROM verified_rematch_questions WHERE user_id=?", [primary.userId]],
      ["verified_flap_drill_sessions","SELECT COUNT(*) AS count FROM verified_flap_drill_sessions WHERE user_id=?", [primary.userId]],
      ["verified_flap_drill_daily_rewards","SELECT COUNT(*) AS count FROM verified_flap_drill_daily_rewards WHERE user_id=?", [primary.userId]],
      ["verified_activity_days","SELECT COUNT(*) AS count FROM verified_activity_days WHERE user_id=?", [primary.userId]],
    ];
    for (const [table,sql,bindings] of checks) {
      const row = await env.DB.prepare(sql).bind(...bindings).first<{count:number}>();
      expect(row?.count ?? 0, table + " should be empty after deletion").toBe(0);
    }
    const otherProfile = await env.DB.prepare("SELECT COUNT(*) AS count FROM member_profiles WHERE user_id=?").bind(other.userId).first<{count:number}>();
    const otherXp = await env.DB.prepare("SELECT COUNT(*) AS count FROM xp_transactions WHERE user_id=? AND idempotency_key='keep-other-user'").bind(other.userId).first<{count:number}>();
    expect(otherProfile?.count).toBe(1);
    expect(otherXp?.count).toBe(1);
    expect((await request("/api/streaks/status","GET",primary.cookie)).status).toBe(401);
  });

  it("does not allow exact-name friend requests to discover private members", async () => {
    const requester = await createUser("Requester");
    const target = await createUser("Private Member");
    await env.DB.prepare("UPDATE member_profiles SET display_name='Private Target',ranking_public=0,professional_profile_public=0 WHERE user_id=?").bind(target.userId).run();
    const hidden = await request("/api/ranking/friends/request","POST",requester.cookie,{displayName:"Private Target"});
    expect(hidden.status).toBe(404);
    expect(await hidden.json()).toMatchObject({error:"member_not_found"});
    await env.DB.prepare("UPDATE member_profiles SET ranking_public=1,professional_profile_public=1 WHERE user_id=?").bind(target.userId).run();
    const visible = await request("/api/ranking/friends/request","POST",requester.cookie,{displayName:"Private Target"});
    expect(visible.status).toBe(200);
    expect(await visible.json()).toMatchObject({status:"pending",target:"Private Target"});
  });

  it("reports verified study and Boss Exam counts only for analytics-consented members", async () => {
    const admin = await createUser("Analytics Admin","plastquest-admin@example.test");
    const consented = await createUser("Consented Member");
    const privateMember = await createUser("Non-consented Member");
    await env.DB.prepare("UPDATE member_profiles SET analytics_consent=1 WHERE user_id=?").bind(consented.userId).run();
    const baselineStudy = await env.DB.prepare("SELECT COUNT(*) AS count FROM verified_study_sessions s JOIN member_profiles p ON p.user_id=s.user_id WHERE p.analytics_consent=1 AND s.status='completed'").first<{count:number}>();
    const baselineBoss = await env.DB.prepare("SELECT COUNT(*) AS count FROM verified_boss_exam_attempts b JOIN member_profiles p ON p.user_id=b.user_id WHERE p.analytics_consent=1 AND b.status='submitted'").first<{count:number}>();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,status,expires_at,completed_at) VALUES(?,?,?,'framework','completed',?,?)").bind(crypto.randomUUID(),consented.userId,"consented-study",tomorrow,now),
      env.DB.prepare("INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,status,expires_at,completed_at) VALUES(?,?,?,'framework','completed',?,?)").bind(crypto.randomUUID(),privateMember.userId,"private-study",tomorrow,now),
      env.DB.prepare("INSERT INTO verified_boss_exam_attempts(id,user_id,world_id,level,session_json,answer_key_json,status,expires_at,submitted_at) VALUES(?,?,?,'board-candidate','{}','{}','submitted',?,?)").bind(crypto.randomUUID(),consented.userId,"consented-world",tomorrow,now),
      env.DB.prepare("INSERT INTO verified_boss_exam_attempts(id,user_id,world_id,level,session_json,answer_key_json,status,expires_at,submitted_at) VALUES(?,?,?,'board-candidate','{}','{}','submitted',?,?)").bind(crypto.randomUUID(),privateMember.userId,"private-world",tomorrow,now),
    ]);
    const response = await request("/api/admin/membership-overview","GET",admin.cookie);
    expect(response.status).toBe(200);
    const payload = await response.json() as {analytics:{completedTopics:number;completedStudySessions:number;bossExamAttempts:number}};
    expect(payload.analytics.completedStudySessions).toBe((baselineStudy?.count||0)+1);
    expect(payload.analytics.completedTopics).toBe((baselineStudy?.count||0)+1);
    expect(payload.analytics.bossExamAttempts).toBe((baselineBoss?.count||0)+1);
  });

  it("returns only minimal safe authentication state to unauthenticated callers", async () => {
    const response = await exports.default.fetch(new Request("https://example.com/api/auth-status", {
      headers: { cookie: "better-auth.session_token=untrusted-client-cookie" },
    }));
    expect(response.status).toBe(200);
    const payload = await response.json() as Record<string,unknown>;
    expect(Object.keys(payload).sort()).toEqual(["configured","googleConfigured","sessionFound"]);
    expect(payload).not.toHaveProperty("cookieNames");
    expect(payload).not.toHaveProperty("sessionError");
    expect(payload).not.toHaveProperty("requestOrigin");
    expect(payload).not.toHaveProperty("databaseConfigured");
  });
});
