import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

let userCounter=0;
async function createAuthenticatedUser(){
  const email=`streak-xp-${Date.now()}-${++userCounter}@example.test`;
  const response=await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email",{
    method:"POST",headers:{"content-type":"application/json",origin:"https://example.com"},
    body:JSON.stringify({name:"UTC Streak Test",email,password:"Test-password-2026!"})
  }));
  expect(response.status).toBe(200);
  const cookie=(response.headers.get("set-cookie")||"").split(/,\s*(?=[^;,]+=)/).map(part=>part.split(";")[0].trim()).filter(Boolean).join("; ");
  const user=await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{id:string}>();
  expect(user?.id).toBeTruthy();
  return {cookie,userId:user!.id};
}
async function getStatus(cookie:string){
  return exports.default.fetch(new Request("https://example.com/api/streaks/status",{headers:{cookie,origin:"https://example.com"}}));
}
async function post(path:string,cookie:string,body:unknown){
  return exports.default.fetch(new Request("https://example.com"+path,{method:"POST",headers:{"content-type":"application/json",cookie,origin:"https://example.com"},body:JSON.stringify(body)}));
}

beforeEach(async()=>{
  await env.DB.prepare("DELETE FROM verified_activity_days").run();
  await env.DB.prepare("DELETE FROM xp_transactions WHERE idempotency_key LIKE 'streak:%'").run();
});

describe("server-verified UTC streak milestones",()=>{
  it("counts distinct UTC days, awards each milestone once, and bypasses repeatable daily caps",async()=>{
    const {cookie,userId}=await createAuthenticatedUser();
    expect((await getStatus(cookie)).status).toBe(200); // ensures the member profile exists
    await env.DB.prepare("INSERT INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) VALUES(?,?,'quest',490,'existing-repeatable-xp','{}')")
      .bind(crypto.randomUUID(),userId).run();
    const days=Array.from({length:30},(_,index)=>new Date(Date.now()-index*86400000).toISOString().slice(0,10));
    for(const day of days){
      await env.DB.prepare("INSERT INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'study')")
        .bind(userId,day).run();
    }
    const response=await getStatus(cookie);
    expect(response.status).toBe(200);
    const status=await response.json() as {currentStreak:number;longestStreak:number;activeToday:boolean;claimedMilestones:number[];newlyAwardedMilestones:number[];milestoneAwardedXP:number};
    expect(status).toMatchObject({currentStreak:30,longestStreak:30,activeToday:true,claimedMilestones:[3,7,14,30],newlyAwardedMilestones:[3,7,14,30],milestoneAwardedXP:1675});
    const rows=await env.DB.prepare("SELECT idempotency_key,amount,metadata_json FROM xp_transactions WHERE user_id=? AND idempotency_key LIKE 'streak:%' ORDER BY amount")
      .bind(userId).all<{idempotency_key:string;amount:number;metadata_json:string}>();
    expect(rows.results).toHaveLength(4);
    expect(rows.results.reduce((sum,row)=>sum+row.amount,0)).toBe(1675);
    expect(rows.results.find(row=>row.idempotency_key==="streak:14")?.amount).toBe(400);
    expect(rows.results.find(row=>row.idempotency_key==="streak:30")?.amount).toBe(1000);
    expect(JSON.parse(rows.results[0].metadata_json)).toMatchObject({verification:"server-streak"});
    await env.DB.prepare("UPDATE member_profiles SET ranking_public=1 WHERE user_id=?").bind(userId).run();
    const global=await exports.default.fetch(new Request("https://example.com/api/ranking/global",{headers:{cookie,origin:"https://example.com"}}));
    const season=await exports.default.fetch(new Request("https://example.com/api/ranking/season",{headers:{cookie,origin:"https://example.com"}}));
    expect(global.ok).toBe(true);expect(season.ok).toBe(true);
    expect(JSON.stringify(await global.json())).toContain('"xp":2165');
    expect(JSON.stringify(await season.json())).toContain('"xp":2165');
    const repeated=await (await getStatus(cookie)).json() as {newlyAwardedMilestones:number[];milestoneAwardedXP:number};
    expect(repeated.newlyAwardedMilestones).toEqual([]);
    expect(repeated.milestoneAwardedXP).toBe(0);
  });


  it("resets the current streak after a missed UTC day but preserves the longest streak",async()=>{
    const {cookie,userId}=await createAuthenticatedUser();
    expect((await getStatus(cookie)).status).toBe(200);
    const days=[3,4].map(offset=>new Date(Date.now()-offset*86400000).toISOString().slice(0,10));
    for(const day of days)await env.DB.prepare("INSERT INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'study')").bind(userId,day).run();
    const response=await getStatus(cookie);
    const status=await response.json() as {currentStreak:number;longestStreak:number;activeToday:boolean;lastActivityDay:string|null};
    expect(status).toMatchObject({currentStreak:0,longestStreak:2,activeToday:false,lastActivityDay:days[0]});
  });

  it("rejects client-forged competitive streak XP",async()=>{
    const {cookie}=await createAuthenticatedUser();
    const response=await post("/api/ranking/xp",cookie,{source:"quest",amount:75,idempotencyKey:"streak:3",metadata:{days:3}});
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({error:"server_verified_xp_required"});
  });

  it("keeps only one activity day when several verified modules share the same UTC date",async()=>{
    const {cookie,userId}=await createAuthenticatedUser();
    expect((await getStatus(cookie)).status).toBe(200);
    const today=new Date().toISOString().slice(0,10);
    await env.DB.batch([
      env.DB.prepare("INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'study')").bind(userId,today),
      env.DB.prepare("INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'flashcard')").bind(userId,today),
      env.DB.prepare("INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source) VALUES(?,?,'flap_drill')").bind(userId,today)
    ]);
    const count=await env.DB.prepare("SELECT COUNT(*) AS total FROM verified_activity_days WHERE user_id=? AND activity_day=?").bind(userId,today).first<{total:number}>();
    expect(count?.total).toBe(1);
    const deleted=await exports.default.fetch(new Request("https://example.com/api/account",{method:"DELETE",headers:{cookie,origin:"https://example.com"}}));
    expect(deleted.status).toBe(200);
    const afterDelete=await env.DB.prepare("SELECT COUNT(*) AS total FROM verified_activity_days WHERE user_id=?").bind(userId).first<{total:number}>();
    expect(afterDelete?.total).toBe(0);
  });
});
