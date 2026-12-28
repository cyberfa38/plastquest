/** Study Room visual staging, review, delivery, and asset routes. */
import type { Env } from "../index";
import type { readWebpDimensions as ReadWebpDimensions } from "../webp-dimensions";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleStudyRoomVisualRoutes(
  request: Request,
  env: Env,
  url: URL,
  dependencies: {
    json: JsonResponse;
    requireSession: SessionResult;
    getEntitlement: (userId: string) => Promise<any>;
    readWebpDimensions: typeof ReadWebpDimensions;
    publishVisualAssets: (bucket: any, staged: Array<{approvedKey:string;bytes:Uint8Array}>, publishD1: () => Promise<void>) => Promise<void>;
    revokeVisualAssets: (db: any, bucket: any, visualId: string, assets: Array<{approved_r2_key?:string|null}>, purgeCache?: (key:string)=>Promise<unknown>) => Promise<void>;
  },
): Promise<Response | null> {
  const { json, requireSession, getEntitlement, readWebpDimensions, publishVisualAssets, revokeVisualAssets } = dependencies;
        const visualAdminRoute = url.pathname.startsWith("/api/admin/visuals");
        const visualStudentRoute = url.pathname.startsWith("/api/study-room/visuals") || url.pathname.startsWith("/api/study-room/visual-assets/");
        if (visualAdminRoute || visualStudentRoute) {
          if (!env.DB) return json({ error: "database_not_configured" }, 503);
          const db = env.DB;
          const requireVisualAdmin = async () => {
            const sessionResult = await requireSession(request, env, url.origin);
            if (sessionResult.ok === false) return { ok: false as const, response: sessionResult.response };
            // Reuse the canonical role + admin-email decision used by entitlement handling.
            const entitlement = await getEntitlement(env, sessionResult.user.id);
            if (!entitlement.isAdmin) return { ok: false as const, response: json({ error: "forbidden" }, 403) };
            return { ok: true as const, user: sessionResult.user };
          };
          const safeJson = (value: string | null) => { try { return value ? JSON.parse(value) : null; } catch { return null; } };
          const visualLanguages = ["en", "tr", "de", "es", "fr"];
          const hasFiveLanguageText = (value: any) => !!value && typeof value === "object" && visualLanguages.every(language => typeof value[language] === "string" && value[language].trim().length > 0);
          const validHotspotPayload = (body: any) => {
            const x = body?.xPercent, y = body?.yPercent;
            const emphasis = String(body?.emphasis || "default");
            return typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= 100 && typeof y === "number" && Number.isFinite(y) && y >= 0 && y <= 100 &&
              ["default", "vascular", "nerve", "danger-zone"].includes(emphasis) &&
              hasFiveLanguageText(body?.label) && hasFiveLanguageText(body?.description) &&
              (body?.clinicalPearl == null || hasFiveLanguageText(body.clinicalPearl));
          };
          if (url.pathname === "/api/admin/visuals" && request.method === "GET") {
            const auth = await requireVisualAdmin(); if (!auth.ok) return auth.response;
            const rows = await db.prepare("SELECT * FROM study_room_visuals ORDER BY updated_at DESC LIMIT 200").all<any>();
            const visuals = [];
            for (const row of rows.results || []) {
              const assets = await db.prepare("SELECT * FROM study_room_visual_assets WHERE visual_id=? ORDER BY sort_order").bind(row.id).all<any>();
              const hotspots = await db.prepare("SELECT * FROM study_room_visual_hotspots WHERE visual_id=? ORDER BY sort_order").bind(row.id).all<any>();
              const reviews = await db.prepare("SELECT decision,notes,reviewer_user_id,reviewed_at,manifest_sha256,version FROM study_room_visual_reviews WHERE visual_id=? ORDER BY reviewed_at DESC LIMIT 20").bind(row.id).all<any>();
              const audit = await db.prepare("SELECT action,details_json,actor_user_id,created_at,asset_id FROM study_room_visual_audit_log WHERE visual_id=? ORDER BY created_at DESC LIMIT 50").bind(row.id).all<any>();
              visuals.push({ ...row, title: safeJson(row.title_json), caption: safeJson(row.caption_json), objective: safeJson(row.objective_json), sourceIds: safeJson(row.source_ids_json) || [], assets: (assets.results || []).map((a:any)=>({...a,alt:safeJson(a.alt_json),label:safeJson(a.label_json),description:safeJson(a.description_json)})), hotspots:(hotspots.results||[]).map((h:any)=>({...h,label:safeJson(h.label_json),description:safeJson(h.description_json),pearl:safeJson(h.pearl_json)})), reviews:reviews.results||[], audit:(audit.results||[]).map((entry:any)=>({...entry,details:safeJson(entry.details_json)})) });
            }
            return json({ visuals });
          }
          const visualItemMatch = url.pathname.match(/^\/api\/admin\/visuals\/([a-zA-Z0-9_-]+)$/);
          if (visualItemMatch && request.method === "PATCH") {
            const auth = await requireVisualAdmin(); if (!auth.ok) return auth.response;
            const visual = await db.prepare("SELECT id,status FROM study_room_visuals WHERE id=?").bind(visualItemMatch[1]).first<{id:string;status:string}>();
            if (!visual) return json({error:"visual_not_found"},404);
            if (visual.status === "approved") return json({error:"approved_visual_is_immutable"},409);
            let body:any; try { body=await request.json(); } catch { return json({error:"invalid_request"},400); }
            const placements=["after-intro","after-bullets","after-table","before-checkpoint","question"];
            const categories=["anatomy","surgical-technique","classification","algorithm","mechanism","clinical-case"];
            const modes=["static-zoom","hotspots","layers","sequence","before-after"];
            if(!hasFiveLanguageText(body?.title)||!hasFiveLanguageText(body?.caption)||!hasFiveLanguageText(body?.objective))return json({error:"five_language_visual_copy_required"},400);
            if(body?.placement!==undefined&&!placements.includes(body.placement))return json({error:"invalid_placement"},400);
            if(body?.category!==undefined&&!categories.includes(body.category))return json({error:"invalid_category"},400);
            if(body?.mode!==undefined&&!modes.includes(body.mode))return json({error:"invalid_mode"},400);
            await db.prepare("UPDATE study_room_visuals SET title_json=?,caption_json=?,objective_json=?,placement=COALESCE(?,placement),category=COALESCE(?,category),mode=COALESCE(?,mode),updated_at=CURRENT_TIMESTAMP WHERE id=?")
              .bind(JSON.stringify(body.title),JSON.stringify(body.caption),JSON.stringify(body.objective),body.placement||null,body.category||null,body.mode||null,visual.id).run();
            await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'updated',?)").bind(crypto.randomUUID(),visual.id,auth.user.id,JSON.stringify({operation:"visual_copy_updated"})).run();
            return json({id:visual.id,updated:true});
          }
          const hotspotCollectionMatch = url.pathname.match(/^\/api\/admin\/visuals\/([a-zA-Z0-9_-]+)\/hotspots$/);
          const hotspotItemMatch = url.pathname.match(/^\/api\/admin\/visuals\/([a-zA-Z0-9_-]+)\/hotspots\/([a-zA-Z0-9_-]+)$/);
          if ((hotspotCollectionMatch && request.method === "POST") || (hotspotItemMatch && (request.method === "PATCH" || request.method === "DELETE"))) {
            const auth = await requireVisualAdmin(); if (!auth.ok) return auth.response;
            const visualId = (hotspotCollectionMatch || hotspotItemMatch)![1];
            const visual = await db.prepare("SELECT id,status FROM study_room_visuals WHERE id=?").bind(visualId).first<{id:string;status:string}>();
            if (!visual) return json({error:"visual_not_found"},404);
            if (visual.status === "approved") return json({error:"approved_visual_is_immutable"},409);
            if (hotspotItemMatch && request.method === "DELETE") {
              const deleted = await db.prepare("DELETE FROM study_room_visual_hotspots WHERE id=? AND visual_id=?").bind(hotspotItemMatch[2],visualId).run();
              if (!(deleted.meta?.changes || 0)) return json({error:"hotspot_not_found"},404);
              await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'updated',?)").bind(crypto.randomUUID(),visualId,auth.user.id,JSON.stringify({operation:"hotspot_deleted",hotspotId:hotspotItemMatch[2]})).run();
              return json({deleted:true});
            }
            let body:any; try { body=await request.json(); } catch { return json({error:"invalid_request"},400); }
            if (hotspotCollectionMatch) {
              if (!validHotspotPayload(body)) return json({error:"invalid_hotspot_payload"},400);
              const assetId = body.assetId == null || body.assetId === "" ? null : String(body.assetId);
              if (assetId && !await db.prepare("SELECT 1 FROM study_room_visual_assets WHERE id=? AND visual_id=?").bind(assetId,visualId).first()) return json({error:"asset_visual_mismatch"},400);
              const id = String(body.id || crypto.randomUUID()).slice(0,100);
              const sortOrder = Number.isFinite(Number(body.sortOrder)) ? Math.max(0,Math.min(1000,Number(body.sortOrder))) : 0;
              await db.prepare("INSERT INTO study_room_visual_hotspots(id,visual_id,asset_id,x_percent,y_percent,emphasis,label_json,description_json,pearl_json,sort_order) VALUES(?,?,?,?,?,?,?,?,?,?)")
                .bind(id,visualId,assetId,Number(body.xPercent),Number(body.yPercent),String(body.emphasis || "default"),JSON.stringify(body.label),JSON.stringify(body.description),body.clinicalPearl == null ? null : JSON.stringify(body.clinicalPearl),sortOrder).run();
              await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'updated',?)").bind(crypto.randomUUID(),visualId,auth.user.id,JSON.stringify({operation:"hotspot_created",hotspotId:id,assetId})).run();
              return json({id,visualId,assetId,xPercent:Number(body.xPercent),yPercent:Number(body.yPercent),emphasis:body.emphasis || "default"},201);
            }
            const hotspotId = hotspotItemMatch![2];
            const existing = await db.prepare("SELECT * FROM study_room_visual_hotspots WHERE id=? AND visual_id=?").bind(hotspotId,visualId).first<any>();
            if (!existing) return json({error:"hotspot_not_found"},404);
            const merged = {
              xPercent: body?.xPercent ?? existing.x_percent, yPercent: body?.yPercent ?? existing.y_percent,
              emphasis: body?.emphasis ?? existing.emphasis, label: body?.label ?? safeJson(existing.label_json),
              description: body?.description ?? safeJson(existing.description_json),
              clinicalPearl: body?.clinicalPearl === undefined ? safeJson(existing.pearl_json) : body.clinicalPearl,
              assetId: body?.assetId === undefined ? existing.asset_id : body.assetId
            };
            if (!validHotspotPayload(merged)) return json({error:"invalid_hotspot_payload"},400);
            const assetId = merged.assetId == null || merged.assetId === "" ? null : String(merged.assetId);
            if (assetId && !await db.prepare("SELECT 1 FROM study_room_visual_assets WHERE id=? AND visual_id=?").bind(assetId,visualId).first()) return json({error:"asset_visual_mismatch"},400);
            await db.prepare("UPDATE study_room_visual_hotspots SET asset_id=?,x_percent=?,y_percent=?,emphasis=?,label_json=?,description_json=?,pearl_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND visual_id=?")
              .bind(assetId,Number(merged.xPercent),Number(merged.yPercent),String(merged.emphasis),JSON.stringify(merged.label),JSON.stringify(merged.description),merged.clinicalPearl == null ? null : JSON.stringify(merged.clinicalPearl),hotspotId,visualId).run();
            await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'updated',?)").bind(crypto.randomUUID(),visualId,auth.user.id,JSON.stringify({operation:"hotspot_updated",hotspotId,assetId})).run();
            return json({id:hotspotId,visualId,assetId,xPercent:Number(merged.xPercent),yPercent:Number(merged.yPercent),emphasis:merged.emphasis});
          }
          if (url.pathname === "/api/admin/visuals" && request.method === "POST") {
            const auth = await requireVisualAdmin(); if (!auth.ok) return auth.response;
            let body:any; try { body=await request.json(); } catch { return json({error:"invalid_request"},400); }
            const id=String(body?.id||crypto.randomUUID()).slice(0,100);
            const lessonId=body?.lessonId==null?null:String(body.lessonId).slice(0,160);
            const questionId=body?.questionId==null?null:String(body.questionId).slice(0,160);
            const sectionId=body?.sectionId==null?null:String(body.sectionId).slice(0,160);
            const placements=["after-intro","after-bullets","after-table","before-checkpoint","question"];
            const categories=["anatomy","surgical-technique","classification","algorithm","mechanism","clinical-case"];
            const modes=["static-zoom","hotspots","layers","sequence","before-after"];
            const provenance=["source-supported","verified-research","editorial-teaching","awaiting-clinical-review"];
            if (!lessonId || (!sectionId&&!questionId) || (!!questionId !== (body?.placement === "question")) || !placements.includes(body?.placement) || !categories.includes(body?.category) || !modes.includes(body?.mode) || !provenance.includes(body?.provenance)) return json({error:"invalid_visual_metadata"},400);
            const now=new Date().toISOString();
            if (await db.prepare("SELECT 1 FROM study_room_visuals WHERE id=?").bind(id).first()) return json({error:"visual_already_exists"},409);
            await db.prepare("INSERT INTO study_room_visuals(id,lesson_id,section_id,question_id,placement,category,mode,title_json,caption_json,objective_json,provenance,source_ids_json,status,created_by,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?, 'draft',?,?,?)")
              .bind(id,lessonId,sectionId,questionId,body.placement,body.category,body.mode,JSON.stringify(body.title||{}),body.caption?JSON.stringify(body.caption):null,body.objective?JSON.stringify(body.objective):null,body.provenance,JSON.stringify(Array.isArray(body.sourceIds)?body.sourceIds:[]),auth.user.id,now,now).run();
            await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'created',?)").bind(crypto.randomUUID(),id,auth.user.id,JSON.stringify({version:1})).run();
            return json({id,status:"draft"},201);
          }
          if (url.pathname === "/api/admin/visuals/upload" && request.method === "POST") {
            const auth = await requireVisualAdmin(); if (!auth.ok) return auth.response;
            if (!env.VISUALS) return json({error:"visual_storage_not_configured"},503);
            const form=await request.formData();
            const visualId=String(form.get("visualId")||"");
            const assetId=String(form.get("assetId")||crypto.randomUUID());
            const role=String(form.get("role")||"primary");
            const sortOrder=Math.max(0,Math.min(1000,Number(form.get("sortOrder")||0)));
            const file=form.get("file");
            if (!/^[a-zA-Z0-9_-]{1,100}$/.test(visualId)||!/^[a-zA-Z0-9_-]{1,100}$/.test(assetId)||!["primary","secondary","layer","step"].includes(role)||!(file instanceof File)) return json({error:"invalid_upload"},400);
            if (file.size<16||file.size>512000) return json({error:"image_size_must_be_16_to_500kb"},413);
            const visual=await db.prepare("SELECT id,status FROM study_room_visuals WHERE id=?").bind(visualId).first<{id:string;status:string}>();
            if (!visual||visual.status==="approved") return json({error:"visual_not_editable"},409);
            const bytes=new Uint8Array(await file.arrayBuffer());
            if (bytes[0]!==0x52||bytes[1]!==0x49||bytes[2]!==0x46||bytes[3]!==0x46||bytes[8]!==0x57||bytes[9]!==0x45||bytes[10]!==0x42||bytes[11]!==0x50) return json({error:"webp_required"},400);
            const dimensions=readWebpDimensions(bytes);
            if(!dimensions)return json({error:"invalid_webp_dimensions"},400);
            const {width,height}=dimensions;
            if(width>2400||height>2400)return json({error:"image_dimensions_too_large"},400);
            if(Math.abs(width/height-4/3)>0.02)return json({error:"image_must_be_4_3"},400);
            const shaBytes=await crypto.subtle.digest("SHA-256",bytes);
            const sha=[...new Uint8Array(shaBytes)].map(x=>x.toString(16).padStart(2,"0")).join("");
            const key="staging/"+visualId+"/"+assetId+"-"+sha.slice(0,12)+".webp";
            await env.VISUALS.put(key,bytes,{httpMetadata:{contentType:"image/webp",cacheControl:"private, no-store"}});
            const alt=String(form.get("altJson")||"{}"),label=String(form.get("labelJson")||"{}"),description=String(form.get("descriptionJson")||"{}");
            try {
              const parsedAlt=JSON.parse(alt),parsedLabel=JSON.parse(label),parsedDescription=JSON.parse(description);
              if(!hasFiveLanguageText(parsedAlt)||(label!=="{}"&&!hasFiveLanguageText(parsedLabel))||(description!=="{}"&&!hasFiveLanguageText(parsedDescription))){await env.VISUALS.delete(key);return json({error:"five_language_asset_text_required"},400);}
            } catch { await env.VISUALS.delete(key);return json({error:"invalid_localized_json"},400); }
            await db.prepare("INSERT INTO study_room_visual_assets(id,visual_id,role,sort_order,r2_key,sha256,width,height,alt_json,label_json,description_json,default_visible,is_ai_generated,byte_size) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
              .bind(assetId,visualId,role,sortOrder,key,sha,width,height,alt,label,description,form.get("defaultVisible")==="false"?0:1,form.get("isAiGenerated")==="false"?0:1,file.size).run();
            await db.prepare("UPDATE study_room_visuals SET status='needs_review',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(visualId).run();
            await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,asset_id,actor_user_id,action,details_json) VALUES(?,?,?,?,'uploaded',?)").bind(crypto.randomUUID(),visualId,assetId,auth.user.id,JSON.stringify({sha256:sha,bytes:file.size})).run();
            return json({assetId,sha256:sha,stagingKey:key,status:"needs_review"},201);
          }
          const adminAssetMatch=url.pathname.match(/^\/api\/admin\/visuals\/asset\/([a-zA-Z0-9_-]+)$/);
          if (adminAssetMatch && request.method==="GET") {
            const auth=await requireVisualAdmin();if(!auth.ok)return auth.response;
            if(!env.VISUALS)return json({error:"visual_storage_not_configured"},503);
            const asset=await db.prepare("SELECT a.r2_key FROM study_room_visual_assets a JOIN study_room_visuals v ON v.id=a.visual_id WHERE a.id=? AND v.status!='approved'").bind(adminAssetMatch[1]).first<{r2_key:string}>();
            if(!asset)return json({error:"not_found"},404);
            const object=await env.VISUALS.get(asset.r2_key);if(!object)return json({error:"not_found"},404);
            return new Response(object.body,{headers:{"content-type":"image/webp","cache-control":"private, no-store","x-content-type-options":"nosniff","vary":"Cookie"}});
          }
          const reviewMatch=url.pathname.match(/^\/api\/admin\/visuals\/([a-zA-Z0-9_-]+)\/review$/);
          if(reviewMatch&&request.method==="POST"){
            const auth=await requireVisualAdmin();if(!auth.ok)return auth.response;
            if(!env.VISUALS)return json({error:"visual_storage_not_configured"},503);
            let body:any;try{body=await request.json()}catch{return json({error:"invalid_request"},400)}
            const decision=String(body?.decision||"");
            if(!["approved","rejected","revoked"].includes(decision))return json({error:"invalid_decision"},400);
            const visual=await db.prepare("SELECT * FROM study_room_visuals WHERE id=?").bind(reviewMatch[1]).first<any>();
            if(!visual)return json({error:"not_found"},404);
            const assets=(await db.prepare("SELECT * FROM study_room_visual_assets WHERE visual_id=? ORDER BY sort_order").bind(visual.id).all<any>()).results||[];
            if(decision==="approved"){
              if(visual.status==="approved")return json({error:"already_approved"},409);
              const roles=assets.map((a:any)=>a.role);
              const valid=visual.mode==="before-after"?roles.includes("primary")&&roles.includes("secondary"):visual.mode==="layers"?roles.includes("layer"):visual.mode==="sequence"?roles.includes("step"):roles.includes("primary");
              if(!valid||!assets.length)return json({error:"visual_assets_incomplete"},409);
              if(!hasFiveLanguageText(safeJson(visual.title_json))||!hasFiveLanguageText(safeJson(visual.caption_json))||!hasFiveLanguageText(safeJson(visual.objective_json)))return json({error:"five_language_visual_copy_required"},409);
              if(assets.some((asset:any)=>!hasFiveLanguageText(safeJson(asset.alt_json))))return json({error:"five_language_asset_alt_required"},409);
              const hotspotRows=(await db.prepare("SELECT label_json,description_json,pearl_json FROM study_room_visual_hotspots WHERE visual_id=?").bind(visual.id).all<any>()).results||[];
              if(hotspotRows.some((hotspot:any)=>!hasFiveLanguageText(safeJson(hotspot.label_json))||!hasFiveLanguageText(safeJson(hotspot.description_json))||(hotspot.pearl_json&&!hasFiveLanguageText(safeJson(hotspot.pearl_json)))))return json({error:"five_language_hotspot_copy_required"},409);
              // Validate every staging object before writing any approved object.
              const staged:Array<{asset:any;bytes:Uint8Array;approvedKey:string}>=[];
              for(const asset of assets){
                const object=await env.VISUALS.get(asset.r2_key);if(!object)return json({error:"staging_asset_missing"},409);
                const bytes=new Uint8Array(await new Response(object.body).arrayBuffer());
                const digest=await crypto.subtle.digest("SHA-256",bytes);
                const verifiedHash=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
                if(verifiedHash!==asset.sha256)return json({error:"staging_asset_hash_mismatch"},409);
                // Re-read dimensions from the actual WebP bitstream; client fields are not trusted.
                const dimensions=readWebpDimensions(bytes);
                if(!dimensions||dimensions.width!==asset.width||dimensions.height!==asset.height||dimensions.width>2400||dimensions.height>2400||Math.abs(dimensions.width/dimensions.height-4/3)>0.02)return json({error:"staging_asset_dimensions_mismatch"},409);
                const safeLessonId=String(visual.lesson_id||"question").replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,100);
                const approvedKey="approved/"+safeLessonId+"/"+asset.id+"-"+asset.sha256.slice(0,12)+".webp";
                staged.push({asset,bytes,approvedKey});
              }
              const hashes=staged.map(({asset})=>asset.id+":"+asset.sha256).join("|");
              const manifestHash=[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(hashes)))].map(x=>x.toString(16).padStart(2,"0")).join("");
              try{
                await publishVisualAssets(env.VISUALS,staged,async()=>{
                  for(const item of staged)await db.prepare("UPDATE study_room_visual_assets SET approved_r2_key=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(item.approvedKey,item.asset.id).run();
                  await db.prepare("UPDATE study_room_visuals SET status='approved',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(visual.id).run();
                  await db.prepare("INSERT INTO study_room_visual_reviews(id,visual_id,version,reviewer_user_id,decision,notes,manifest_sha256) VALUES(?,?,?,?,?,?,?)").bind(crypto.randomUUID(),visual.id,visual.version,auth.user.id,"approved",String(body?.notes||"").slice(0,2000),manifestHash).run();
                  await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,?,'approved',?)").bind(crypto.randomUUID(),visual.id,auth.user.id,JSON.stringify({version:visual.version,manifestSha256:manifestHash})).run();
                });
              }catch(error){
                await db.prepare("UPDATE study_room_visual_assets SET approved_r2_key=NULL WHERE visual_id=?").bind(visual.id).run();
                await db.prepare("UPDATE study_room_visuals SET status='needs_review',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(visual.id).run();
                return json({error:"approval_publish_failed"},503);
              }
              return json({status:"approved",manifestSha256:manifestHash});
            }
            if(decision==="revoked"){
              await revokeVisualAssets(db,env.VISUALS,visual.id,assets,async(key)=>{
                const cachedUrl=new URL("/api/study-room/visual-assets/approved/"+encodeURIComponent(key),url.origin);
                return await (caches as unknown as {default:Cache}).default.delete(new Request(cachedUrl.toString()));
              });
            }else{
              await db.prepare("UPDATE study_room_visuals SET status='needs_review',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(visual.id).run();
            }
            const hash=[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(assets.map((a:any)=>a.id+":"+a.sha256).join("|"))))].map(x=>x.toString(16).padStart(2,"0")).join("");
            await db.prepare("INSERT INTO study_room_visual_reviews(id,visual_id,version,reviewer_user_id,decision,notes,manifest_sha256) VALUES(?,?,?,?,?,?,?)").bind(crypto.randomUUID(),visual.id,visual.version,auth.user.id,decision,String(body?.notes||"").slice(0,2000),hash).run();
            await db.prepare("INSERT INTO study_room_visual_audit_log(id,visual_id,actor_user_id,action,details_json) VALUES(?,?,? ,?,?)").bind(crypto.randomUUID(),visual.id,auth.user.id,decision,JSON.stringify({version:visual.version})).run();
            return json({status:decision});
          }
          const studentVisualMatch=url.pathname==="/api/study-room/visuals"&&request.method==="GET";
          if(studentVisualMatch){
            const lessonId=(url.searchParams.get("lessonId")||"").slice(0,160);
            const questionId=(url.searchParams.get("questionId")||"").slice(0,160);
            if(!lessonId&&!questionId)return json({error:"lesson_or_question_id_required"},400);
            const rows=(await db.prepare("SELECT * FROM study_room_visuals WHERE status='approved' AND ((?<>'' AND lesson_id=?) OR (?<>'' AND question_id=?)) ORDER BY placement,id").bind(lessonId,lessonId,questionId,questionId).all<any>()).results||[];
            const visuals=[];
            for(const row of rows){
              const assets=(await db.prepare("SELECT * FROM study_room_visual_assets WHERE visual_id=? AND approved_r2_key IS NOT NULL ORDER BY sort_order").bind(row.id).all<any>()).results||[];
              const hotspots=(await db.prepare("SELECT * FROM study_room_visual_hotspots WHERE visual_id=? ORDER BY sort_order").bind(row.id).all<any>()).results||[];
              const approval=await db.prepare("SELECT reviewer_user_id,reviewed_at,manifest_sha256 FROM study_room_visual_reviews WHERE visual_id=? AND decision='approved' ORDER BY reviewed_at DESC LIMIT 1").bind(row.id).first<any>();
              visuals.push({id:row.id,lessonId:row.lesson_id,sectionId:row.section_id,questionId:row.question_id,placement:row.placement,category:row.category,mode:row.mode,title:safeJson(row.title_json)||{},caption:safeJson(row.caption_json),learningObjective:safeJson(row.objective_json),reviewStatus:"approved",provenance:row.provenance,sourceIds:safeJson(row.source_ids_json)||[],version:String(row.version),approval:approval?{reviewerId:approval.reviewer_user_id,reviewedAt:new Date(String(approval.reviewed_at).replace(" ","T")+"Z").toISOString(),assetVersion:String(row.version),assetSha256ByAssetId:Object.fromEntries(assets.map((asset:any)=>[asset.id,asset.sha256]))}:null,assets:assets.map((a:any)=>({assetId:a.id,role:a.role,sortOrder:a.sort_order,srcWebp:"/api/study-room/visual-assets/approved/"+encodeURIComponent(a.approved_r2_key),width:a.width,height:a.height,alt:safeJson(a.alt_json)||{},label:safeJson(a.label_json),description:safeJson(a.description_json),defaultVisible:!!a.default_visible,isAiGenerated:!!a.is_ai_generated,assetVersion:String(row.version),sha256:a.sha256})),hotspots:hotspots.map((h:any)=>({id:h.id,assetId:h.asset_id,xPercent:h.x_percent,yPercent:h.y_percent,emphasis:h.emphasis,label:safeJson(h.label_json)||{},description:safeJson(h.description_json)||{},clinicalPearl:safeJson(h.pearl_json)}))});
            }
            const response=json({visuals}); response.headers.set("cache-control","private, no-store, max-age=0"); response.headers.set("vary","Cookie, Accept-Encoding"); return response;
          }
          const approvedAssetMatch=url.pathname.match(/^\/api\/study-room\/visual-assets\/approved\/(.+)$/);
          if(approvedAssetMatch&&request.method==="GET"){
            if(!env.VISUALS)return json({error:"not_found"},404);
            let key:string;try{key=decodeURIComponent(approvedAssetMatch[1])}catch{return json({error:"not_found"},404)}
            if(!key.startsWith("approved/")||key.includes("..")||key.includes("\\\\")||key.includes("\0"))return json({error:"not_found"},404);
            // Resolve the opaque URL key against D1 on every request. Revoked records
            // are denied even if a stale URL is replayed after a prior approval.
            const approved=await db.prepare("SELECT a.sha256 FROM study_room_visual_assets a JOIN study_room_visuals v ON v.id=a.visual_id WHERE a.approved_r2_key=? AND v.status='approved' LIMIT 1").bind(key).first<{sha256:string}>();
            if(!approved)return json({error:"not_found"},404);
            const etag='"'+approved.sha256+'"';
            const responseHeaders={"content-type":"image/webp","cache-control":"private, no-cache","etag":etag,"x-content-type-options":"nosniff","vary":"Cookie"};
            const ifNoneMatch=request.headers.get("if-none-match");
            if(ifNoneMatch&&ifNoneMatch.split(",").map(value=>value.trim()).some(value=>value==="*"||value===etag||value==="W/"+etag))return new Response(null,{status:304,headers:responseHeaders});
            const object=await env.VISUALS.get(key);if(!object)return json({error:"not_found"},404);
            return new Response(object.body,{headers:responseHeaders});
          }
          return json({error:"not_found"},404);
        }
  return null;
}
