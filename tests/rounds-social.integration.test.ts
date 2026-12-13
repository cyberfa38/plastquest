import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

let counter=0;
const privacyVersion="rounds-case-privacy-v1";
const worker=exports.default;
async function createUser(label:string,fixedEmail?:string){
  const email=fixedEmail||`rounds-${Date.now()}-${++counter}@example.test`;
  const response=await worker.fetch(new Request("https://example.com/api/auth/sign-up/email",{
    method:"POST",headers:{"content-type":"application/json",origin:"https://example.com"},
    body:JSON.stringify({name:label,email,password:"Test-password-2026!"}),
  }));
  expect(response.status).toBe(200);
  const cookie=(response.headers.get("set-cookie")||"").split(/,\s*(?=[^;,]+=)/).map(part=>part.split(";")[0].trim()).filter(Boolean).join("; ");
  const user=await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{id:string}>();
  expect(user?.id).toBeTruthy();
  return {email,cookie,userId:user!.id};
}
async function request(path:string,method:string,cookie:string,body?:unknown){
  return worker.fetch(new Request("https://example.com"+path,{
    method,headers:{origin:"https://example.com",cookie,...(body===undefined?{}:{"content-type":"application/json"})},
    ...(body===undefined?{}:{body:JSON.stringify(body)}),
  }));
}
function postBody(overrides:Record<string,unknown>={}){
  return {privacyAttested:true,privacyAttestationVersion:privacyVersion,postType:"case",
    title:"Distal lower limb soft tissue defect",
    clinicalSummary:"A complex soft tissue defect after trauma with exposed fixation hardware.",
    approach:"Assess perfusion, debride non-viable tissue and select a durable vascularised flap.",
    outcome:"Stable coverage at early follow-up.",clinicalQuestion:"Which reconstructive option would you choose?",
    anatomicalRegion:"Lower limb",pathology:"Traumatic defect",flapMethod:"Free ALT",ageRange:"30-49",sex:"male",...overrides};
}
async function createPost(user:{cookie:string},overrides:Record<string,unknown>={}){
  const response=await request("/api/rounds/posts","POST",user.cookie,postBody(overrides));
  const payload=await response.json() as {id?:string};
  expect(response.status).toBe(201);expect(payload.id).toBeTruthy();return payload.id!;
}
describe("Rounds text-only social core",()=>{
  it("creates UUIDv7 posts and indexes them in FTS5",async()=>{
    const author=await createUser("Rounds Author");
    const postId=await createPost(author);
    expect(postId[14]).toBe("7");
    const fts=await env.DB.prepare("SELECT post_id FROM social_posts_fts WHERE social_posts_fts MATCH ?").bind('"fixation"').all<{post_id:string}>();
    expect(fts.results?.some(row=>row.post_id===postId)).toBe(true);
    const feed=await request("/api/rounds/feed?q=fixation","GET",author.cookie);
    expect(feed.status).toBe(200);
    const payload=await feed.json() as {posts:Array<{id:string}>};
    expect(payload.posts.some(item=>item.id===postId)).toBe(true);
  });
  it("requires the privacy attestation and blocks likely patient identifiers",async()=>{
    const author=await createUser("Privacy Test");
    const missing=await request("/api/rounds/posts","POST",author.cookie,postBody({privacyAttested:false}));
    expect(missing.status).toBe(400);
    const samples=["contact at test.invalid","national id "+"12345"+"678901","surgery date 14.11.2025","MRN: AB123456"];
    for(const sample of samples){
      const response=await request("/api/rounds/posts","POST",author.cookie,postBody({clinicalSummary:sample}));
      expect(response.status).toBe(422);
      expect(await response.json()).toMatchObject({error:"possible_patient_identifiers"});
    }
  });
});
