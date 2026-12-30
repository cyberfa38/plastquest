import {env,exports} from "cloudflare:workers";
import {describe,expect,it} from "vitest";
import {publishVisualAssets,revokeVisualAssets} from "../worker/study-room-visual-lifecycle";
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
   ["/api/admin/visuals","GET"],["/api/admin/visuals","POST",{id:"new-"+suffix,lessonId:"visual-security-test",sectionId:"visual-security-section",placement:"after-intro",category:"anatomy",mode:"static-zoom",provenance:"source-supported"}],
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


describe("Study Room hotspot API validation and approval lock",()=>{
 it("enforces admin auth, coordinate and emphasis bounds, five-language text, and asset ownership",async()=>{
  const suffix=Date.now()+"-"+(++counter),member=await signup("Hotspot Member","hotspot-member-"+suffix+"@example.test"),admin=await signup("Hotspot Admin","hotspot-admin-"+suffix+"@example.test");
  await req("/api/admin/visuals","GET",admin.cookie);await env.DB.prepare("UPDATE member_profiles SET role='admin' WHERE user_id=?").bind(admin.id).run();
  const visualId="hotspot-visual-"+suffix,assetId="hotspot-asset-"+suffix;
  await insertVisual(visualId,"needs_review");
  const metadataPath="/api/admin/visuals/"+visualId,localizedCopy={en:"EN",tr:"TR",de:"DE",es:"ES",fr:"FR"};
  expect((await req(metadataPath,"PATCH",undefined,{title:localizedCopy,caption:localizedCopy,objective:localizedCopy})).status).toBe(401);
  expect((await req(metadataPath,"PATCH",member.cookie,{title:localizedCopy,caption:localizedCopy,objective:localizedCopy})).status).toBe(403);
  expect((await req(metadataPath,"PATCH",admin.cookie,{title:{en:"Only EN"},caption:localizedCopy,objective:localizedCopy})).status).toBe(400);
  expect((await req(metadataPath,"PATCH",admin.cookie,{title:localizedCopy,caption:localizedCopy,objective:localizedCopy})).status).toBe(200);
  await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,sha256,width,height,byte_size) VALUES(?,?,'primary',?,?,800,600,100)").bind(assetId,visualId,"staging/"+assetId+".webp","e".repeat(64)).run();
  const otherVisualId="hotspot-other-visual-"+suffix,otherAssetId="hotspot-other-asset-"+suffix;await insertVisual(otherVisualId,"needs_review");
  await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,sha256,width,height,byte_size) VALUES(?,?,'primary',?,?,800,600,100)").bind(otherAssetId,otherVisualId,"staging/"+otherAssetId+".webp","d".repeat(64)).run();
  const path="/api/admin/visuals/"+visualId+"/hotspots";
  const localized=(prefix:string)=>({en:prefix+" EN",tr:prefix+" TR",de:prefix+" DE",es:prefix+" ES",fr:prefix+" FR"});
  const payload={assetId,xPercent:50,yPercent:50,emphasis:"vascular",label:localized("Vessel"),description:localized("Description"),clinicalPearl:localized("Pearl")};
  expect((await req(path,"POST",undefined,payload)).status).toBe(401);
  expect((await req(path,"POST",member.cookie,payload)).status).toBe(403);
  expect((await req(path,"POST",admin.cookie,{...payload,xPercent:-0.1})).status).toBe(400);
  expect((await req(path,"POST",admin.cookie,{...payload,yPercent:100.1})).status).toBe(400);
  expect((await req(path,"POST",admin.cookie,{...payload,emphasis:"artery"})).status).toBe(400);
  expect((await req(path,"POST",admin.cookie,{...payload,label:{en:"Only English"}})).status).toBe(400);
  expect((await req(path,"POST",admin.cookie,{...payload,assetId:otherAssetId})).status).toBe(400);
  const created=await req(path,"POST",admin.cookie,payload);expect(created.status).toBe(201);
  const saved=await created.json() as {id:string};
  expect((await req(path+"/"+saved.id,"PATCH",undefined,{xPercent:101})).status).toBe(401);
  expect((await req(path+"/"+saved.id,"PATCH",member.cookie,{xPercent:101})).status).toBe(403);
  expect((await req(path+"/"+saved.id,"DELETE",undefined)).status).toBe(401);
  expect((await req(path+"/"+saved.id,"DELETE",member.cookie)).status).toBe(403);
  expect((await req(path+"/"+saved.id,"PATCH",admin.cookie,{xPercent:101})).status).toBe(400);
  expect((await req(path+"/"+saved.id,"PATCH",admin.cookie,{xPercent:42,yPercent:64})).status).toBe(200);
  const boundary=await req(path,"POST",admin.cookie,{...payload,xPercent:0,yPercent:100});expect(boundary.status).toBe(201);
  const boundaryPin=await boundary.json() as {id:string};expect((await req(path+"/"+boundaryPin.id,"DELETE",admin.cookie)).status).toBe(200);
  expect((await req(path+"/"+saved.id,"DELETE",admin.cookie)).status).toBe(200);
 });
 it("rejects hotspot creation, editing and deletion on an approved visual with 409",async()=>{
  const suffix=Date.now()+"-"+(++counter),admin=await signup("Approved Hotspot Admin","approved-hotspot-admin-"+suffix+"@example.test");
  await req("/api/admin/visuals","GET",admin.cookie);await env.DB.prepare("UPDATE member_profiles SET role='admin' WHERE user_id=?").bind(admin.id).run();
  const visualId="approved-hotspot-"+suffix,assetId="approved-hotspot-asset-"+suffix,hotspotId="locked-hotspot-"+suffix;
  await insertVisual(visualId,"approved");
  await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,sha256,width,height,byte_size) VALUES(?,?,'primary',?,?,800,600,100)").bind(assetId,visualId,"staging/"+assetId+".webp","f".repeat(64)).run();
  await env.DB.prepare("INSERT INTO study_room_visual_hotspots(id,visual_id,asset_id,x_percent,y_percent,emphasis,label_json,description_json) VALUES(?,?,?,25,25,'default',?,?)").bind(hotspotId,visualId,assetId,JSON.stringify({en:"A",tr:"A",de:"A",es:"A",fr:"A"}),JSON.stringify({en:"B",tr:"B",de:"B",es:"B",fr:"B"})).run();
  const path="/api/admin/visuals/"+visualId+"/hotspots",item=path+"/"+hotspotId;
  const payload={assetId,xPercent:30,yPercent:30,emphasis:"default",label:{en:"A",tr:"A",de:"A",es:"A",fr:"A"},description:{en:"B",tr:"B",de:"B",es:"B",fr:"B"}};
  expect((await req(path,"POST",admin.cookie,payload)).status).toBe(409);
  expect((await req(item,"PATCH",admin.cookie,{xPercent:40})).status).toBe(409);
  expect((await req(item,"DELETE",admin.cookie)).status).toBe(409);
 });

 it("blocks clinical approval until the visual, asset and hotspot copy satisfy the five-language gate",async()=>{
  const suffix=Date.now()+"-"+(++counter),admin=await signup("Locale Gate Admin","locale-gate-admin-"+suffix+"@example.test");
  await req("/api/admin/visuals","GET",admin.cookie);await env.DB.prepare("UPDATE member_profiles SET role='admin' WHERE user_id=?").bind(admin.id).run();
  const visualId="locale-gate-"+suffix,assetId="locale-gate-asset-"+suffix;
  await insertVisual(visualId,"needs_review");
  const reviewPath="/api/admin/visuals/"+visualId+"/review";
  expect((await req(reviewPath,"POST",admin.cookie,{decision:"approved"})).status).toBe(409);
  const locales={en:"EN",tr:"TR",de:"DE",es:"ES",fr:"FR"};
  await env.DB.prepare("UPDATE study_room_visuals SET title_json=?,caption_json=?,objective_json=? WHERE id=?").bind(JSON.stringify(locales),JSON.stringify(locales),JSON.stringify(locales),visualId).run();
  await env.DB.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,r2_key,sha256,width,height,byte_size) VALUES(?,?,'primary',?,?,800,600,100)").bind(assetId,visualId,"staging/"+assetId+".webp","a".repeat(64)).run();
  expect((await req(reviewPath,"POST",admin.cookie,{decision:"approved"})).status).toBe(409);
  await env.DB.prepare("UPDATE study_room_visual_assets SET alt_json=? WHERE id=?").bind(JSON.stringify(locales),assetId).run();
  const hotspotId="locale-gate-hotspot-"+suffix;await env.DB.prepare("INSERT INTO study_room_visual_hotspots(id,visual_id,asset_id,x_percent,y_percent,emphasis,label_json,description_json) VALUES(?,?,?,20,20,'default',?,?)").bind(hotspotId,visualId,assetId,JSON.stringify({en:"Only EN"}),JSON.stringify({en:"Only EN"})).run();
  const missingHotspotCopy=await req(reviewPath,"POST",admin.cookie,{decision:"approved"});expect(missingHotspotCopy.status).toBe(409);expect((await missingHotspotCopy.json() as {error:string}).error).toBe("five_language_hotspot_copy_required");
  await env.DB.prepare("UPDATE study_room_visual_hotspots SET label_json=?,description_json=? WHERE id=?").bind(JSON.stringify(locales),JSON.stringify(locales),hotspotId).run();
  const validCopyButMissingObject=await req(reviewPath,"POST",admin.cookie,{decision:"approved"});
  expect(validCopyButMissingObject.status).toBe(409);
  expect((await validCopyButMissingObject.json() as {error:string}).error).toBe("staging_asset_missing");
 });
});
