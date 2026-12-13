import {env,exports} from "cloudflare:workers";
import {describe,expect,it} from "vitest";
import {publishVisualAssets,revokeVisualAssets} from "../worker/index";
const worker=exports.default,origin="https://example.com";let counter=0;
async function signup(name:string,email:string){
 const response=await worker.fetch(new Request(origin+"/api/auth/sign-up/email",{method:"POST",headers:{"content-type":"application/json",origin},body:JSON.stringify({name,email,password:"Test-password-2026!"})}),env);
 expect(response.status).toBe(200);
 const cookie=(response.headers.get("set-cookie")||"").split(/,\s*(?=[^;,]+=)/).map(v=>v.split(";")[0].trim()).filter(Boolean).join("; ");
 const user=await env.DB.prepare("SELECT id FROM user WHERE email=?").bind(email).first<{id:string}>();expect(user?.id).toBeTruthy();return{cookie,id:user!.id};
}
function req(path:string,method="GET",cookie?:string,body?:unknown){
 return worker.fetch(new Request(origin+path,{method,headers:{origin,...(cookie?{cookie}:{}),...(body===undefined?{}:{"content-type":"application/json"})},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);
}
async function insertVisual(id:string,status:string){
 await env.DB.prepare("INSERT INTO study_room_visuals(id,lesson_id,placement,category,mode,provenance,status) VALUES(?,'visual-security-test','after-intro','anatomy','static-zoom','source-supported',?)").bind(id,status).run();
}
describe("Study Room visual security and storage failure handling",()=>{
 it("enforces 401/403 and permits allowlisted admin access on every admin visual route",async()=>{
  const suffix=Date.now()+"-"+(++counter),member=await signup("Visual Member","visual-member-"+suffix+"@example.test"),admin=await signup("Visual Admin","plastquest-admin@example.test"),id="auth-visual-"+suffix;
  await insertVisual(id,"needs_review");
  const routes:Array<[string,string,unknown?]>=[
   ["/api/admin/visuals","GET"],["/api/admin/visuals","POST",{id:"new-"+suffix,lessonId:"visual-security-test",placement:"after-intro",category:"anatomy",mode:"static-zoom",provenance:"source-supported"}],
   ["/api/admin/visuals/upload","POST"],["/api/admin/visuals/asset/missing-"+suffix,"GET"],["/api/admin/visuals/"+id+"/review","POST",{decision:"rejected"}]
  ];
  for(const [path,method,body] of routes){
   expect((await req(path,method)).status).toBe(401);
   expect((await req(path,method,member.cookie,body)).status).toBe(403);
   let response;
   if(path.endsWith("/upload")){
    const form=new FormData();form.set("visualId",id);form.set("file",new Blob([new Uint8Array(24)],{type:"image/webp"}),"sample.webp");
    response=await worker.fetch(new Request(origin+path,{method,headers:{origin,cookie:admin.cookie},body:form}),env);
   }else response=await req(path,method,admin.cookie,body);
   const expectedStatus=path.endsWith("/upload")?400:path.includes("/asset/")?404:path.endsWith("/review")?200:method==="POST"?201:200;
   expect(response.status).toBe(expectedStatus);
  }
 });
 it("rolls back the first R2 copy when the second fails and leaves D1 unpublished",async()=>{
  const id="rollback-"+Date.now()+"-"+(++counter);await insertVisual(id,"needs_review");let puts=0,called=false;const deleted:string[]=[];
  const bucket={put:async()=>{if(++puts===2)throw Error("injected second-copy failure");},get:async()=>null,delete:async(key:string|string[])=>{deleted.push(...(Array.isArray(key)?key:[key]));}} as any;
  await expect(publishVisualAssets(bucket,[{approvedKey:"approved/test/one.webp",bytes:new Uint8Array([1])},{approvedKey:"approved/test/two.webp",bytes:new Uint8Array([2])}],async()=>{called=true;await env.DB.prepare("UPDATE study_room_visuals SET status='approved' WHERE id=?").bind(id).run();})).rejects.toThrow("injected second-copy failure");
  expect(deleted).toEqual(["approved/test/one.webp"]);expect(called).toBe(false);
  const row=await env.DB.prepare("SELECT status FROM study_room_visuals WHERE id=?").bind(id).first<{status:string}>();expect(row?.status).toBe("needs_review");
 });
 it("denies JSON and stale-ETag binary reads after D1-first revoke even if R2 deletion fails",async()=>{
  const id="revoke-"+Date.now()+"-"+(++counter),key="approved/visual-security-test/"+id+".webp",sha="c".repeat(64);
  await insertVisual(id,"approved");
  await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,approved_r2_key,sha256,width,height) VALUES(?,?,'primary',?,?,?,800,600)").bind("asset-"+id,id,"staging/"+id+".webp",key,sha).run();
  await (env as any).VISUALS.put(key,new Uint8Array([82,73,70,70,0,0,0,0,87,69,66,80]));
  let deletes=0,purges=0;const bucket={put:async()=>undefined,get:async()=>{throw Error("R2 get must not occur");},delete:async()=>{deletes++;throw Error("injected R2 delete failure");}} as any;
  await revokeVisualAssets(env.DB,bucket,id,[{approved_r2_key:key}],async()=>{purges++;});
  expect(deletes).toBe(1);expect(purges).toBe(1);
  const state=await env.DB.prepare("SELECT status FROM study_room_visuals WHERE id=?").bind(id).first<{status:string}>();expect(state?.status).toBe("revoked");
  const json=await req("/api/study-room/visuals?lessonId=visual-security-test");expect(json.status).toBe(200);const data=await json.json() as {visuals:Array<{id:string}>};
  expect(data.visuals.some(v=>v.id===id)).toBe(false);expect(json.headers.get("cache-control")).toContain("no-store");
  expect((await req("/api/study-room/visual-assets/approved/"+encodeURIComponent(key))).status).toBe(404);
  const stale=await worker.fetch(new Request(origin+"/api/study-room/visual-assets/approved/"+encodeURIComponent(key),{headers:{origin,"if-none-match":'"'+sha+'"'}}),env);expect(stale.status).toBe(404);
 });
 it("returns only approved visuals and assets from learner JSON",async()=>{
  const suffix=Date.now()+"-"+(++counter);
  for(const status of ["draft","needs_review","revoked","approved"]){const id="learner-"+status+"-"+suffix;await insertVisual(id,status);if(status==="approved")await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,approved_r2_key,sha256,width,height) VALUES(?,?,'primary',?,?,?,800,600)").bind("asset-"+id,id,"staging/"+id+".webp","approved/learner/"+id+".webp","d".repeat(64)).run();}
  const response=await req("/api/study-room/visuals?lessonId=visual-security-test");expect(response.status).toBe(200);const data=await response.json() as {visuals:Array<{id:string;assets:Array<{srcWebp:string}>}>};
  expect(data.visuals.map(v=>v.id)).toContain("learner-approved-"+suffix);
  for(const status of ["draft","needs_review","revoked"])expect(data.visuals.some(v=>v.id==="learner-"+status+"-"+suffix)).toBe(false);
  expect(data.visuals.find(v=>v.id==="learner-approved-"+suffix)?.assets).toHaveLength(1);
 });
});
