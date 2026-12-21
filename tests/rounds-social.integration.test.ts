import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";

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
    const postRow=await env.DB.prepare("SELECT rowid FROM social_posts WHERE id=?").bind(postId).first<{rowid:number}>();
    const fts=await env.DB.prepare("SELECT rowid FROM social_posts_fts WHERE social_posts_fts MATCH ?").bind('"fixation"').all<{rowid:number}>();
    expect(fts.results?.some(row=>row.rowid===postRow?.rowid)).toBe(true);
    const feed=await request("/api/rounds/feed?q=fixation","GET",author.cookie);
    expect(feed.status).toBe(200);
    const payload=await feed.json() as {posts:Array<{id:string}>};
    expect(payload.posts.some(item=>item.id===postId)).toBe(true);
  });
  it("reuses the ensured social profile status for posting, commenting and poll voting",async()=>{
    const author=await createUser("Profile Status Author");
    const member=await createUser("Profile Status Member");
    const postId=await createPost(author,{postType:"question",poll:{question:"Which reconstructive option is preferred?",options:["Option A","Option B"],allowsMultiple:false}});
    await request("/api/rounds/profile","GET",member.cookie);
    await env.DB.prepare("UPDATE social_profiles SET account_status='suspended' WHERE user_id=?").bind(member.userId).run();

    const post=await request("/api/rounds/posts","POST",member.cookie,postBody());
    expect(post.status).toBe(403);
    expect(await post.json()).toMatchObject({error:"posting_restricted"});

    const comment=await request(`/api/rounds/posts/${postId}/comments`,"POST",member.cookie,{body:"This suspended member cannot comment.",privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(comment.status).toBe(403);
    expect(await comment.json()).toMatchObject({error:"posting_restricted"});

    const poll=await env.DB.prepare("SELECT id FROM post_polls WHERE post_id=?").bind(postId).first<{id:string}>();
    const option=await env.DB.prepare("SELECT id FROM post_poll_options WHERE poll_id=? ORDER BY position LIMIT 1").bind(poll!.id).first<{id:string}>();
    const vote=await request(`/api/rounds/polls/${poll!.id}/vote`,"POST",member.cookie,{optionIds:[option!.id]});
    expect(vote.status).toBe(403);
    expect(await vote.json()).toMatchObject({error:"voting_restricted"});
  });

  it("requires the privacy attestation and blocks likely patient identifiers",async()=>{
    const author=await createUser("Privacy Test");
    const missing=await request("/api/rounds/posts","POST",author.cookie,postBody({privacyAttested:false}));
    expect(missing.status).toBe(400);
    const samples=["email: person@example.test","national id "+"12345"+"678901","surgery date 14.11.2025","The case MRN: AB123456 was recorded in the chart."];
    for(const sample of samples){
      const response=await request("/api/rounds/posts","POST",author.cookie,postBody({clinicalSummary:sample}));
      expect(response.status).toBe(422);
      expect(await response.json()).toMatchObject({error:"possible_patient_identifiers"});
    }
    const abusive=await request("/api/rounds/posts","POST",author.cookie,postBody({clinicalSummary:"This is shit and should not be posted in a professional clinical forum."}));
    expect(abusive.status).toBe(422);
    expect(await abusive.json()).toMatchObject({error:"content_not_allowed"});
    const spam=await request("/api/rounds/posts","POST",author.cookie,postBody({clinicalSummary:"Clinical discussion with links https://a.test https://b.test https://c.test"}));
    expect(spam.status).toBe(422);
    expect(await spam.json()).toMatchObject({error:"content_not_allowed"});
    const falsePositive=await request("/api/rounds/posts","POST",author.cookie,postBody({clinicalSummary:"This is an epic reconstructive case with a clear clinical question."}));
    expect(falsePositive.status).toBe(201);
    const nullBody=await request("/api/rounds/posts","POST",author.cookie,null);
    expect(nullBody.status).toBe(400);
  });
  it("enforces same-post parent comments and a maximum of two discussion levels",async()=>{
    const author=await createUser("Post Author");
    const responder=await createUser("Responder");
    const outsider=await createUser("Outsider");
    const postId=await createPost(author);
    const otherPostId=await createPost(author,{title:"Another reconstructive case"});
    const root=await request(`/api/rounds/posts/${postId}/comments`,"POST",responder.cookie,{body:"I would assess recipient vessel quality first.",privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(root.status).toBe(201);
    const rootId=(await root.json() as {id:string}).id;
    const reply=await request(`/api/rounds/posts/${postId}/comments`,"POST",author.cookie,{body:"Agreed. I would also plan a backup recipient vessel.",parentCommentId:rootId,privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(reply.status).toBe(201);
    const replyId=(await reply.json() as {id:string}).id;
    const replyNotification=await env.DB.prepare("SELECT recipient_id,kind,comment_id FROM notifications WHERE comment_id=?").bind(replyId).first<{recipient_id:string;kind:string;comment_id:string}>();
    expect(replyNotification).toMatchObject({recipient_id:responder.userId,kind:"reply",comment_id:replyId});
    const tooDeep=await request(`/api/rounds/posts/${postId}/comments`,"POST",outsider.cookie,{body:"Third level should not be allowed.",parentCommentId:replyId,privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(tooDeep.status).toBe(400);
    const crossPost=await request(`/api/rounds/posts/${otherPostId}/comments`,"POST",outsider.cookie,{body:"Cannot reply across posts.",parentCommentId:rootId,privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(crossPost.status).toBe(404);
    await expect(env.DB.prepare("INSERT INTO post_comments(id,post_id,author_id,parent_comment_id,body,privacy_attestation_version) VALUES(?,?,?,?,?,?)")
      .bind(crypto.randomUUID(),otherPostId,outsider.userId,rootId,"Direct cross-post parent attempt.",privacyVersion).run()).rejects.toThrow();
  });

  it("hides blocked users from feed and removes mutual follow edges",async()=>{
    const author=await createUser("Blocked Author");
    const reader=await createUser("Reader");
    const postId=await createPost(author);
    await request("/api/rounds/follows","POST",reader.cookie,{userId:author.userId,action:"follow"});
    const blocked=await request("/api/rounds/blocks","POST",reader.cookie,{userId:author.userId,action:"block"});
    expect(blocked.status).toBe(200);
    const feed=await request("/api/rounds/feed","GET",reader.cookie);
    const payload=await feed.json() as {posts:Array<{id:string}>};
    expect(payload.posts.some(item=>item.id===postId)).toBe(false);
    expect((await request(`/api/rounds/posts/${postId}`,"GET",reader.cookie)).status).toBe(404);
    const follows=await env.DB.prepare("SELECT COUNT(*) AS count FROM user_follows WHERE (follower_id=? AND followed_id=?) OR (follower_id=? AND followed_id=?)").bind(reader.userId,author.userId,author.userId,reader.userId).first<{count:number}>();
    expect(follows?.count).toBe(0);
    const blockedFollow=await request("/api/rounds/follows","POST",reader.cookie,{userId:author.userId,action:"follow"});
    expect(blockedFollow.status).toBe(403);
    expect(await blockedFollow.json()).toMatchObject({error:"user_blocked"});
    const blockedComment=await request(`/api/rounds/posts/${postId}/comments`,"POST",reader.cookie,{body:"This comment must remain unavailable.",privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(blockedComment.status).toBe(404);
    expect(await blockedComment.json()).toMatchObject({error:"post_not_found"});
  });

  it("preserves reaction notification behavior while reading prior reactions with the target",async()=>{
    const author=await createUser("Reaction Author");
    const viewer=await createUser("Reaction Viewer");
    const postId=await createPost(author);
    const first=await request("/api/rounds/reactions","POST",viewer.cookie,{targetType:"post",targetId:postId,reactionType:"like"});
    expect(first.status).toBe(200);
    const repeated=await request("/api/rounds/reactions","POST",viewer.cookie,{targetType:"post",targetId:postId,reactionType:"like"});
    expect(repeated.status).toBe(200);
    let notifications=await env.DB.prepare("SELECT COUNT(*) AS count FROM notifications WHERE recipient_id=? AND actor_id=? AND kind='reaction' AND post_id=?").bind(author.userId,viewer.userId,postId).first<{count:number}>();
    expect(notifications?.count).toBe(1);
    const changed=await request("/api/rounds/reactions","POST",viewer.cookie,{targetType:"post",targetId:postId,reactionType:"insightful"});
    expect(changed.status).toBe(200);
    notifications=await env.DB.prepare("SELECT COUNT(*) AS count FROM notifications WHERE recipient_id=? AND actor_id=? AND kind='reaction' AND post_id=?").bind(author.userId,viewer.userId,postId).first<{count:number}>();
    expect(notifications?.count).toBe(2);
  });
  it("keeps blocked post and comment targets unavailable to reactions and bookmarks",async()=>{
    const author=await createUser("Blocked Content Author");
    const viewer=await createUser("Blocked Content Viewer");
    const postId=await createPost(author);
    const comment=await request(`/api/rounds/posts/${postId}/comments`,"POST",author.cookie,{body:"A useful clinical discussion comment.",privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(comment.status).toBe(201);
    const commentId=(await comment.json() as {id:string}).id;
    const blocked=await request("/api/rounds/blocks","POST",viewer.cookie,{userId:author.userId,action:"block"});
    expect(blocked.status).toBe(200);

    const postReaction=await request("/api/rounds/reactions","POST",viewer.cookie,{targetType:"post",targetId:postId,reactionType:"like"});
    const commentReaction=await request("/api/rounds/reactions","POST",viewer.cookie,{targetType:"comment",targetId:commentId,reactionType:"insightful"});
    const bookmark=await request("/api/rounds/bookmarks","POST",viewer.cookie,{postId});
    expect(postReaction.status).toBe(404);
    expect(commentReaction.status).toBe(404);
    expect(bookmark.status).toBe(404);

    const counts=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS count FROM post_reactions WHERE post_id=? AND user_id=?").bind(postId,viewer.userId).first<{count:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM comment_reactions WHERE comment_id=? AND user_id=?").bind(commentId,viewer.userId).first<{count:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM post_bookmarks WHERE post_id=? AND user_id=?").bind(postId,viewer.userId).first<{count:number}>(),
    ]);
    expect(counts.map(row=>row?.count||0)).toEqual([0,0,0]);
  });

  it("auto-hides after three independent reports and allows a moderator to restore content",async()=>{
    const author=await createUser("Reported Author");
    const reporters=await Promise.all([createUser("Reporter One"),createUser("Reporter Two"),createUser("Reporter Three")]);
    const postId=await createPost(author);
    for(const reporter of reporters){
      const response=await request("/api/rounds/reports","POST",reporter.cookie,{targetType:"post",targetId:postId,reason:"patient_information",details:"Potentially identifying case details."});
      expect(response.status).toBe(200);
      if(reporter===reporters[0]){
        const duplicate=await request("/api/rounds/reports","POST",reporter.cookie,{targetType:"post",targetId:postId,reason:"patient_information",details:"Duplicate report."});
        expect(duplicate.status).toBe(409);
      }
    }
    const row=await env.DB.prepare("SELECT moderation_status FROM social_posts WHERE id=?").bind(postId).first<{moderation_status:string}>();
    expect(row?.moderation_status).toBe("hidden");
    const admin=await createUser("Rounds Admin","plastquest-admin@example.test");
    const list=await request("/api/admin/rounds/reports?status=open","GET",admin.cookie);
    expect(list.status).toBe(200);
    const reports=await list.json() as {reports:Array<{id:string}>};
    const targetReport=reports.reports.find(item=>item.id);
    expect(targetReport).toBeTruthy();
    const action=await request(`/api/admin/rounds/reports/${targetReport!.id}`,"POST",admin.cookie,{action:"restore"});
    expect(action.status).toBe(200);
    const restored=await env.DB.prepare("SELECT moderation_status FROM social_posts WHERE id=?").bind(postId).first<{moderation_status:string}>();
    expect(restored?.moderation_status).toBe("visible");
    const suggestionOwner=await createUser("Institution Suggestion Author");
    const submitted=await request("/api/institutions/suggest","POST",suggestionOwner.cookie,{type:"hospital",name:"Verified Country Hospital",countryName:"Türkiye",countryCode:"TR"});
    expect(submitted.status).toBe(201);
    const suggestionId=(await submitted.json() as {suggestionId:string}).suggestionId;
    const approved=await request("/api/admin/institutions/suggestions","POST",admin.cookie,{id:suggestionId,action:"approve"});
    expect(approved.status).toBe(200);
    const approvedInstitution=await env.DB.prepare("SELECT country_code FROM institutions WHERE source_name='admin-reviewed' AND source_record_id=?").bind(suggestionId).first<{country_code:string|null}>();
    expect(approvedInstitution?.country_code).toBe("TR");
  });

  it("seeds Turkish universities and keeps SBÜ faculty-to-hospital affiliations distinct",async()=>{
    const universities=await env.DB.prepare("SELECT COUNT(*) AS count FROM institutions WHERE country_code='TR' AND institution_type='university' AND source_name IN ('ULAKBIM','official-curated')").first<{count:number}>();
    const hospitals=await env.DB.prepare("SELECT COUNT(*) AS count FROM institutions WHERE country_code='TR' AND institution_type='hospital' AND source_name='SBÜ'").first<{count:number}>();
    const affiliations=await env.DB.prepare("SELECT COUNT(*) AS count FROM institution_affiliations WHERE source_name='SBÜ' AND verification_status='verified'").first<{count:number}>();
    expect(universities?.count).toBeGreaterThanOrEqual(11);
    expect(hospitals?.count).toBeGreaterThanOrEqual(24);
    expect(affiliations?.count).toBeGreaterThanOrEqual(68);
    const bursa=await env.DB.prepare("SELECT u.unit_name,i.official_name FROM institution_affiliations a JOIN institution_academic_units u ON u.id=a.academic_unit_id JOIN institutions i ON i.id=a.institution_id WHERE a.source_record_id='003'").first<{unit_name:string;official_name:string}>();
    expect(bursa).toEqual({unit_name:"Bursa Tıp Fakültesi",official_name:"Bursa Şehir Hastanesi"});
  });

  it("preserves a report when its reporter deletes the account and cascades author content",async()=>{
    const reporter=await createUser("Reporter To Delete");
    const author=await createUser("Author To Delete");
    const postId=await createPost(author);
    const postRow=await env.DB.prepare("SELECT rowid FROM social_posts WHERE id=?").bind(postId).first<{rowid:number}>();
    const report=await request("/api/rounds/reports","POST",reporter.cookie,{targetType:"user",targetId:author.userId,reason:"other",details:"Impersonation concern."});
    expect(report.status).toBe(200);
    const reportId=(await report.json() as {id:string}).id;
    expect((await request("/api/account","DELETE",reporter.cookie)).status).toBe(200);
    const preserved=await env.DB.prepare("SELECT reporter_id,reported_user_id FROM post_reports WHERE id=?").bind(reportId).first<{reporter_id:string|null;reported_user_id:string}>();
    expect(preserved?.reporter_id).toBeNull();
    expect(preserved?.reported_user_id).toBe(author.userId);
    expect((await request("/api/account","DELETE",author.cookie)).status).toBe(200);
    const counts=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS count FROM social_profiles WHERE user_id=?").bind(author.userId).first<{count:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM social_posts WHERE author_id=?").bind(author.userId).first<{count:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM post_comments WHERE author_id=?").bind(author.userId).first<{count:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM social_posts_fts WHERE rowid=?").bind(postRow?.rowid).first<{count:number}>(),
    ]);
    expect(counts.every(result=>result?.count===0)).toBe(true);
  });

  it("creates clinical decision polls, enforces single-choice voting and hides blocked polls",async()=>{
    const author=await createUser("Poll Author");
    const voter=await createUser("Poll Voter");
    const postId=await createPost(author,{postType:"question",poll:{question:"Which flap would you choose for distal tibia coverage?",options:["Free ALT flap","Free gracilis flap","Reverse sural flap"],allowsMultiple:false}});
    const pollRow=await env.DB.prepare("SELECT id FROM post_polls WHERE post_id=?").bind(postId).first<{id:string}>();
    expect(pollRow?.id).toBeTruthy();
    const feed=await request("/api/rounds/feed","GET",voter.cookie);
    const feedData=await feed.json() as {posts:Array<{id:string;pollId:string|null}>};
    expect(feedData.posts.find(post=>post.id===postId)?.pollId).toBe(pollRow!.id);
    const pollResponse=await request("/api/rounds/polls/"+pollRow!.id,"GET",voter.cookie);
    expect(pollResponse.status).toBe(200);
    const pollData=await pollResponse.json() as {poll:{options:Array<{id:string;voteCount:number}>;totalVotes:number;myVotes:string[]}};
    expect(pollData.poll.options).toHaveLength(3);
    expect(pollData.poll.totalVotes).toBe(0);
    const vote=await request("/api/rounds/polls/"+pollRow!.id+"/vote","POST",voter.cookie,{optionIds:[pollData.poll.options[0].id]});
    expect(vote.status).toBe(200);
    const secondChoice=await request("/api/rounds/polls/"+pollRow!.id+"/vote","POST",voter.cookie,{optionIds:[pollData.poll.options[0].id,pollData.poll.options[1].id]});
    expect(secondChoice.status).toBe(400);
    const refreshed=await request("/api/rounds/polls/"+pollRow!.id,"GET",voter.cookie);
    const refreshedData=await refreshed.json() as {poll:{totalVotes:number;myVotes:string[];options:Array<{voteCount:number}>}};
    expect(refreshedData.poll.totalVotes).toBe(1);
    expect(refreshedData.poll.myVotes).toHaveLength(1);
    expect(refreshedData.poll.options[0].voteCount).toBe(1);
    await request("/api/rounds/blocks","POST",voter.cookie,{userId:author.userId,action:"block"});
    const hidden=await request("/api/rounds/polls/"+pollRow!.id,"GET",voter.cookie);
    expect(hidden.status).toBe(404);    const blockedVote=await request("/api/rounds/polls/"+pollRow!.id+"/vote","POST",voter.cookie,{optionIds:[pollData.poll.options[0].id]});
    expect(blockedVote.status).toBe(404);
    const blockedVoteCount=await env.DB.prepare("SELECT COUNT(*) AS count FROM post_poll_votes WHERE poll_id=? AND user_id=?").bind(pollRow!.id,voter.userId).first<{count:number}>();
    expect(blockedVoteCount?.count).toBe(1);
  });

  it("rejects patient identifiers inside clinical poll questions and options",async()=>{
    const author=await createUser("Poll Privacy Author");
    const response=await request("/api/rounds/posts","POST",author.cookie,postBody({postType:"question",poll:{question:"Which option for patient 12345678901?",options:["Free ALT","Free gracilis"],allowsMultiple:false}}));
    expect(response.status).toBe(422);
    const rows=await env.DB.prepare("SELECT COUNT(*) AS count FROM social_posts WHERE author_id=?").bind(author.userId).first<{count:number}>();
    const polls=await env.DB.prepare("SELECT COUNT(*) AS count FROM post_polls pp JOIN social_posts p ON p.id=pp.post_id WHERE p.author_id=?").bind(author.userId).first<{count:number}>();
    expect(rows?.count).toBe(0);
    expect(polls?.count).toBe(0);
  });

  it("supports member discovery, saved cases and server-backed notifications",async()=>{
    const author=await createUser("Discovery Author");
    const follower=await createUser("Discovery Follower");
    const firstPost=await createPost(author);
    await request("/api/rounds/follows","POST",follower.cookie,{userId:author.userId,action:"follow"});
    await request("/api/rounds/follows","POST",author.cookie,{userId:follower.userId,action:"follow"});
    await request("/api/rounds/bookmarks","POST",follower.cookie,{postId:firstPost});
    const feed=await request("/api/rounds/feed","GET",follower.cookie);
    const feedData=await feed.json() as {posts:Array<{id:string;isFollowing:number;isBookmarked:number}>};
    const feedPost=feedData.posts.find(post=>post.id===firstPost);
    expect(feedPost?.isFollowing).toBe(1);
    expect(feedPost?.isBookmarked).toBe(1);
    const saved=await request("/api/rounds/bookmarks","GET",follower.cookie);
    const savedData=await saved.json() as {posts:Array<{id:string;isBookmarked:number}>};
    expect(savedData.posts.some(post=>post.id===firstPost&&post.isBookmarked===1)).toBe(true);
    const members=await request("/api/rounds/members?q=Discovery%20Author","GET",follower.cookie);
    const memberData=await members.json() as {members:Array<{userId:string;isFollowing:number}>};
    expect(memberData.members.some(member=>member.userId===author.userId&&member.isFollowing===1)).toBe(true);
    await createPost(author,{title:"A second reconstructive discussion"});
    await request("/api/rounds/reactions","POST",follower.cookie,{targetType:"post",targetId:firstPost,reactionType:"insightful"});
    const notifications=await request("/api/rounds/notifications","GET",follower.cookie);
    const notificationData=await notifications.json() as {notifications:Array<{id:string;kind:string;readAt:string|null}>;unreadCount:number};
    expect(notificationData.notifications.some(item=>item.kind==="new_post")).toBe(true);
    expect(notificationData.notifications.some(item=>item.kind==="new_follower")).toBe(true);
    expect(notificationData.unreadCount).toBeGreaterThan(0);
    const firstNotification=notificationData.notifications[0];
    const marked=await request("/api/rounds/notifications/read","POST",follower.cookie,{notificationId:firstNotification.id});
    expect(marked.status).toBe(200);
    const afterRead=await env.DB.prepare("SELECT read_at FROM notifications WHERE id=? AND recipient_id=?").bind(firstNotification.id,follower.userId).first<{read_at:string|null}>();
    expect(afterRead?.read_at).toBeTruthy();
    const blockResponse=await request("/api/rounds/blocks","POST",follower.cookie,{userId:author.userId,action:"block"});
    expect(blockResponse.status).toBe(200);
    const blockRow=await env.DB.prepare("SELECT COUNT(*) AS count FROM user_blocks WHERE blocker_id=? AND blocked_id=?").bind(follower.userId,author.userId).first<{count:number}>();
    expect(blockRow?.count).toBe(1);
    const directVisible=await env.DB.prepare("SELECT n.actor_id FROM notifications n WHERE n.recipient_id=? AND (n.actor_id IS NULL OR NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=n.actor_id) OR (b.blocker_id=n.actor_id AND b.blocked_id=?)))").bind(follower.userId,follower.userId,follower.userId).all<{actor_id:string|null}>();
    expect(directVisible.results?.every(item=>item.actor_id!==author.userId)).toBe(true);
    const afterBlock=await request("/api/rounds/notifications","GET",follower.cookie);
    const blockedNotifications=await afterBlock.json() as {notifications:Array<{actorId:string|null}>;unreadCount:number};
    expect(blockedNotifications.notifications.every(item=>item.actorId!==author.userId)).toBe(true);
    const expectedUnread=await env.DB.prepare("SELECT COUNT(*) AS count FROM notifications n WHERE n.recipient_id=? AND n.read_at IS NULL AND (n.actor_id IS NULL OR NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=n.actor_id) OR (b.blocker_id=n.actor_id AND b.blocked_id=?)))").bind(follower.userId,follower.userId,follower.userId).first<{count:number}>();
    expect(blockedNotifications.unreadCount).toBe(expectedUnread?.count||0);
  });


  it("publishes everyday and exam forum discussions without case-only demographics",async()=>{
    const author=await createUser("Forum Member");
    const general=await createPost(author,{postType:"discussion",discussionCategory:"general",title:"What are you reading this week?",clinicalSummary:"I am revising flap physiology and would love to hear what everyone is studying this week.",anatomicalRegion:"General",ageRange:null,sex:null});
    const exam=await createPost(author,{postType:"discussion",discussionCategory:"exam",title:"EBOPRAS oral exam practice group",clinicalSummary:"Would anyone be interested in a short daily oral examination question exchange?",anatomicalRegion:"General",ageRange:null,sex:null});
    const rows=await env.DB.prepare("SELECT id,post_type,discussion_category,age_range,sex FROM social_posts WHERE id IN (?,?)").bind(general,exam).all<{id:string;post_type:string;discussion_category:string;age_range:string|null;sex:string|null}>();
    expect(rows.results?.find(row=>row.id===general)).toMatchObject({post_type:"question",discussion_category:"general",age_range:null,sex:null});
    expect(rows.results?.find(row=>row.id===exam)).toMatchObject({post_type:"question",discussion_category:"exam",age_range:null,sex:null});
    const feed=await request("/api/rounds/feed","GET",author.cookie);
    const data=await feed.json() as {posts:Array<{id:string;discussionCategory:string}>};
    expect(data.posts.some(post=>post.id===general&&post.discussionCategory==="general")).toBe(true);
    expect(data.posts.some(post=>post.id===exam&&post.discussionCategory==="exam")).toBe(true);
  });

  it("creates a clinical poll and records one member vote",async()=>{
    const author=await createUser("Poll Author");
    const voter=await createUser("Poll Voter");
    const postId=await createPost(author,{postType:"question",discussionCategory:"exam",title:"Quick flap anatomy question",clinicalSummary:"Which structure provides the dominant blood supply to the selected flap in this short revision question?",anatomicalRegion:"General",poll:{question:"Which answer is correct?",options:["Option A","Option B","Option C"],allowsMultiple:false}});
    const poll=await env.DB.prepare("SELECT id FROM post_polls WHERE post_id=?").bind(postId).first<{id:string}>();
    expect(poll?.id).toBeTruthy();
    const pollData=await request("/api/rounds/polls/"+poll!.id,"GET",voter.cookie);
    expect(pollData.status).toBe(200);
    const payload=await pollData.json() as {poll:{options:Array<{id:string}>}};
    const vote=await request("/api/rounds/polls/"+poll!.id+"/vote","POST",voter.cookie,{optionIds:[payload.poll.options[0]!.id]});
    expect(vote.status).toBe(200);
    const count=await env.DB.prepare("SELECT COUNT(*) AS count FROM post_poll_votes WHERE poll_id=? AND user_id=?").bind(poll!.id,voter.userId).first<{count:number}>();
    expect(count?.count).toBe(1);
  });

  it("creates readable handles without opaque user-id suffixes",async()=>{
    const member=await createUser("Readable Surgeon");
    const response=await request("/api/rounds/profile","GET",member.cookie);
    expect(response.status).toBe(200);
    const payload=await response.json() as {profile:{handle:string}};
    expect(payload.profile.handle).toBe("readable_surgeon");
    expect(payload.profile.handle).not.toMatch(/_[a-f0-9]{6}$/i);
  });

  it("keeps admin-only deletion endpoints protected from ordinary members",async()=>{
    const author=await createUser("Non Admin Author");
    const postId=await createPost(author);
    const postDelete=await request("/api/admin/rounds/posts/"+postId,"DELETE",author.cookie);
    expect(postDelete.status).toBe(403);
    const comment=await request("/api/rounds/posts/"+postId+"/comments","POST",author.cookie,{body:"A useful discussion comment.",privacyAttested:true,privacyAttestationVersion:privacyVersion});
    expect(comment.status).toBe(201);
    const commentData=await comment.json() as {id:string};
    const commentDelete=await request("/api/admin/rounds/comments/"+commentData.id,"DELETE",author.cookie);
    expect(commentDelete.status).toBe(403);
    const remaining=await env.DB.prepare("SELECT deleted_at FROM post_comments WHERE id=?").bind(commentData.id).first<{deleted_at:string|null}>();
    expect(remaining?.deleted_at).toBeNull();
  });

  it("stores optional professional details privately and exposes only opted-in fields",async()=>{
    const visible=await createUser("Network Surgeon");
    const hidden=await createUser("Private Surgeon");
    const saved=await request("/api/member/professional-profile","POST",visible.cookie,{countryName:"Türkiye",universityName:"Ankara University",currentInstitutionName:"Ankara City Hospital",professionalProfilePublic:true,showCountry:true,showUniversity:true,showInstitution:false});
    expect(saved.status).toBe(200);
    const privateSave=await request("/api/member/professional-profile","POST",hidden.cookie,{countryName:"Germany",universityName:"Berlin University",currentInstitutionName:"Berlin Hospital",professionalProfilePublic:false,showCountry:true,showUniversity:true,showInstitution:true});
    expect(privateSave.status).toBe(200);
    const result=await request("/api/community/people?country=Türkiye&university=Ankara","GET",visible.cookie);
    expect(result.status).toBe(200);
    const payload=await result.json() as {people:Array<{userId:string;country:string|null;university:string|null;institution:string|null}>};
    const found=payload.people.find(person=>person.userId===visible.userId);
    expect(found).toMatchObject({country:"Türkiye",university:"Ankara University",institution:null});
    expect(payload.people.some(person=>person.userId===hidden.userId)).toBe(false);
    const requestFriend=await request("/api/ranking/friends/request","POST",hidden.cookie,{displayName:"Network Surgeon"});
    expect(requestFriend.status).toBe(200);
    expect(await requestFriend.json()).toMatchObject({status:"pending"});
  });


  it("supports private direct messages only between accepted, unblocked colleagues",async()=>{
    const sender=await createUser("Message Sender");
    const recipient=await createUser("Message Recipient");
    await env.DB.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,?),(?,?)").bind(sender.userId,"Message Sender",recipient.userId,"Message Recipient").run();
    await env.DB.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'accepted',?),(?,?, 'accepted',?)")
      .bind(sender.userId,recipient.userId,sender.userId,recipient.userId,sender.userId,recipient.userId).run();
    const start=await request("/api/messages/start","POST",sender.cookie,{userId:recipient.userId});
    expect(start.status).toBe(201);
    const {conversationId}=await start.json() as {conversationId:string};
    const sent=await request("/api/messages/"+conversationId,"POST",sender.cookie,{body:"Hello, colleague. Would you like to discuss this case?"});
    expect(sent.status).toBe(201);
    expect(await sent.json()).toMatchObject({sent:true,message:{senderId:sender.userId,recipientId:recipient.userId}});
    const inbox=await request("/api/messages/conversations","GET",recipient.cookie);
    expect(inbox.status).toBe(200);
    expect(await inbox.json()).toMatchObject({conversations:[{otherUserId:sender.userId,unreadCount:1}]});
    const thread=await request("/api/messages/"+conversationId,"GET",recipient.cookie);
    expect(thread.status).toBe(200);
    expect(await thread.json()).toMatchObject({messages:[{body:"Hello, colleague. Would you like to discuss this case?",senderId:sender.userId}]});
    const read=await env.DB.prepare("SELECT read_at FROM direct_messages WHERE conversation_id=?").bind(conversationId).first<{read_at:string|null}>();
    expect(read?.read_at).toBeTruthy();
    await env.DB.prepare("UPDATE member_friends SET status='blocked' WHERE user_id=? AND friend_user_id=?").bind(sender.userId,recipient.userId).run();
    const blockedSend=await request("/api/messages/"+conversationId,"POST",sender.cookie,{body:"This should be blocked."});
    expect(blockedSend.status).toBe(404);
    const blockedRead=await request("/api/messages/"+conversationId,"GET",recipient.cookie);
    expect(blockedRead.status).toBe(404);
  });

  it("does not allow direct messages before a mutual connection is accepted",async()=>{
    const sender=await createUser("Unconnected Sender");
    const recipient=await createUser("Unconnected Recipient");
    const start=await request("/api/messages/start","POST",sender.cookie,{userId:recipient.userId});
    expect(start.status).toBe(403);
    expect(await start.json()).toMatchObject({error:"connection_required"});
  });

  it("matches ROR organizations using the selected country across all listed locations",async()=>{
    const member=await createUser("Global Institution Searcher");
    const originalFetch=globalThis.fetch;
    const rorFetch=vi.spyOn(globalThis,"fetch").mockImplementation(async (input,init)=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        const parsed=new URL(requestUrl);
        expect(parsed.searchParams.get("filter")).toBe("types:education,country.country_code:US");
        return new Response(JSON.stringify({items:[{
          id:"https://ror.org/01abc1234",
          status:"active",
          types:["education"],
          names:[
            {value:"Global University United States",types:["ror_display"]},
            {value:"GUUS",types:["acronym"],lang:"en"}
          ],
          locations:[
            {geonames_details:{country_code:"CA",country_name:"Canada"}},
            {geonames_details:{country_code:"US",country_name:"United States"}}
          ]
        }]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input,init);
    });
    try{
      const response=await request("/api/institutions/search?q=Global&type=university&country=US","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string;countryCode:string;countryName:string;source:string}>};
      expect(payload.institutions).toContainEqual(expect.objectContaining({
        name:"Global University United States",countryCode:"US",countryName:"United States",source:"ROR"
      }));
    }finally{rorFetch.mockRestore();}
  });

  it("continues ROR discovery when matching local results already include a ROR record",async()=>{
    const member=await createUser("Repeated ROR Searcher");
    await env.DB.prepare("INSERT INTO institutions(id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at) VALUES(?,?,?,?,?,?,?,?,?,'verified',CURRENT_TIMESTAMP)")
      .bind("ror-existing-new","university","TR","Türkiye","University of New York","university of new york","ROR","https://ror.org/01existing","https://ror.org/01existing").run();
    await env.DB.prepare("DELETE FROM institution_search_cache WHERE cache_key=?").bind("ROR:TR:university:new").run();
    const originalFetch=globalThis.fetch;
    let rorCalls=0;
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async input=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        rorCalls++;
        const parsed=new URL(requestUrl);
        expect(parsed.searchParams.get("filter")).toBe("types:education,country.country_code:TR");
        return new Response(JSON.stringify({items:[{
          id:"https://ror.org/01newuni123",status:"active",types:["education"],
          names:[{value:"New University of Türkiye",types:["ror_display"]}],
          locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]
        }]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input);
    });
    try{
      const response=await request("/api/institutions/search?q=New&type=university&country=TR","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string;source:string}>};
      expect(payload.institutions).toContainEqual(expect.objectContaining({name:"New University of Türkiye",source:"ROR"}));
      expect(rorCalls).toBeGreaterThan(0);
    }finally{upstream.mockRestore();}
  });

  it("finds university hospitals through ROR education records when users type the full hospital name",async()=>{
    const member=await createUser("University Hospital Searcher");
    await env.DB.prepare("DELETE FROM institution_search_cache WHERE cache_key=?").bind("ROR:TR:hospital:zonguldak bülent ecevit university hospital").run();
    await env.DB.prepare("DELETE FROM institutions WHERE source_name='ROR' AND source_record_id=?").bind("https://ror.org/01zbeu123").run();
    const originalFetch=globalThis.fetch;
    const requested:Array<{query:string;filter:string}>=[];
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async input=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        const parsed=new URL(requestUrl);
        const query=parsed.searchParams.get("query")||"";
        const filter=parsed.searchParams.get("filter")||"";
        requested.push({query,filter});
        const match=filter.startsWith("types:education")&&query==="Zonguldak Bülent Ecevit University";
        return new Response(JSON.stringify({items:match?[{
          id:"https://ror.org/01zbeu123",
          status:"active",
          types:["education"],
          names:[{value:"Zonguldak Bülent Ecevit University",types:["ror_display"]}],
          locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]
        }]:[]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input);
    });
    try{
      const response=await request("/api/institutions/search?q=Zonguldak%20Bülent%20Ecevit%20University%20Hospital&type=hospital&country=TR","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string;type:string;countryCode:string;source:string}>};
      expect(payload.institutions).toContainEqual(expect.objectContaining({
        name:"Zonguldak Bülent Ecevit University Hospital",type:"hospital",countryCode:"TR",source:"official-curated"
      }));
      expect(requested).toContainEqual(expect.objectContaining({query:"Zonguldak Bülent Ecevit University",filter:"types:education,country.country_code:TR"}));
    }finally{upstream.mockRestore();}
  });

  it("uses the official NHS ODS register for UK hospital search and caches upstream lookups",async()=>{
    const member=await createUser("UK Institution Searcher");
    const originalFetch=globalThis.fetch;
    let rorCalls=0;
    let odsCalls=0;
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async (input,init)=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        rorCalls++;
        return new Response(JSON.stringify({items:[]}),{status:200,headers:{"content-type":"application/json"}});
      }
      if(requestUrl.startsWith("https://directory.spineservices.nhs.uk/ORD/2-0-0/organisations?")){
        odsCalls++;
        const parsed=new URL(requestUrl);
        expect(parsed.searchParams.get("Name")).toBe("Royal");
        expect(parsed.searchParams.get("Status")).toBe("Active");
        expect(parsed.searchParams.get("OrgRecordClass")).toBe("RC2");
        return new Response(JSON.stringify({Organisations:[{
          Name:"ROYAL LONDON HOSPITAL",
          OrgId:"R1ABC",
          Status:"Active",
          OrgRecordClass:"RC2",
          PrimaryRoleDescription:"HOSPITAL SITE"
        }]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input,init);
    });
    try{
      const first=await request("/api/institutions/search?q=Royal&type=hospital&country=GB","GET",member.cookie);
      expect(first.status).toBe(200);
      const payload=await first.json() as {institutions:Array<{name:string;countryCode:string;source:string}>};
      expect(payload.institutions).toContainEqual(expect.objectContaining({
        name:"ROYAL LONDON HOSPITAL",countryCode:"GB",source:"NHS-ODS"
      }));
      const second=await request("/api/institutions/search?q=Royal&type=hospital&country=GB","GET",member.cookie);
      expect(second.status).toBe(200);
      expect(rorCalls).toBe(3);
      expect(odsCalls).toBe(1);
    }finally{upstream.mockRestore();}
  });

  it("does not show education-only ROR organisations as hospitals",async()=>{
    const member=await createUser("Hospital Type Searcher");
    const originalFetch=globalThis.fetch;
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async(input,init)=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        const parsed=new URL(requestUrl);
        const filter=parsed.searchParams.get("filter")||"";
        if(filter.startsWith("types:healthcare"))return new Response(JSON.stringify({items:[]}),{status:200,headers:{"content-type":"application/json"}});
        if(filter.startsWith("types:education"))return new Response(JSON.stringify({items:[
          {id:"https://ror.org/01universityonly",status:"active",types:["education"],names:[{value:"Zonguldak Bülent Ecevit University",types:["ror_display"]}],locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]},
          {id:"https://ror.org/01universityhospital",status:"active",types:["education"],names:[{value:"Zonguldak Bülent Ecevit University Hospital",types:["ror_display"]}],locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]}
        ]}),{status:200,headers:{"content-type":"application/json"}});
        return new Response(JSON.stringify({items:[]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input,init);
    });
    try{
      const response=await request("/api/institutions/search?q=Zongu&type=hospital&country=TR","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string;source:string}>};
      expect(payload.institutions.map(item=>item.name)).toEqual(["Zonguldak Bülent Ecevit University Hospital"]);
      expect(payload.institutions[0].source).toBe("ROR");
    }finally{upstream.mockRestore();}
  });

  it("imports only official Spanish REGCESS hospital records during typeahead",async()=>{
    const member=await createUser("Spain REGCESS Searcher");
    const originalFetch=globalThis.fetch;
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async(input,init)=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        return new Response(JSON.stringify({items:[]}),{status:200,headers:{"content-type":"application/json"}});
      }
      if(requestUrl==="https://regcess.mscbs.es/regcessWeb/inicioBuscarCentrosAction.do"&&(!init||init.method!=="POST")){
        return new Response('<html><form action="/regcessWeb/buscar.do"><input name="org.apache.struts.taglib.html.TOKEN" value="test-token"></form></html>',{status:200,headers:{"set-cookie":"JSESSIONID=test-session; Path=/","content-type":"text/html"}});
      }
      if(requestUrl==="https://regcess.mscbs.es/regcessWeb/buscar.do"&&init?.method==="POST"){
        const body=String(init.body||"");
        expect(body).toContain("org.apache.struts.taglib.html.TOKEN=test-token");
        expect(body).toContain("alTipoCentros=C11");
        return new Response('<html><div>listadoCentros.jsp</div><table><tr><td>12345678</td><td>Hospital Universitario Ejemplo</td><td>Publico</td><td>Andalucia</td><td>Sevilla</td><td>Sevilla</td><td>Hospitales generales</td></tr></table><div>CCN</div></html>',{status:200,headers:{"content-type":"text/html"}});
      }
      return originalFetch(input,init);
    });
    try{
      const response=await request("/api/institutions/search?q=Hospital%20Universitario%20Ejemplo&type=hospital&country=ES","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string;countryCode:string;source:string;sourceRecordId?:string}>};
      expect(payload.institutions).toContainEqual(expect.objectContaining({
        name:"Hospital Universitario Ejemplo",countryCode:"ES",source:"REGCESS"
      }));
      expect(payload.institutions).toContainEqual(expect.objectContaining({
        name:"Hospital Universitario Ejemplo",sourceRecordId:"12345678"
      }));
      const saved=await env.DB.prepare("SELECT COUNT(*) AS count FROM institutions WHERE source_name='REGCESS' AND source_record_id='12345678'").first<{count:number}>();
      expect(saved?.count).toBe(0);
    }finally{upstream.mockRestore();}
  });

  it("returns Mersin and İstanbul Üniversitesi-Cerrahpaşa first for short Turkish prefixes",async()=>{
    const member=await createUser("Turkish Prefix Searcher");
    const mersin=await request("/api/institutions/search?q=Mer&type=university&country=TR","GET",member.cookie);
    expect(mersin.status).toBe(200);
    const mersinPayload=await mersin.json() as {institutions:Array<{name:string}>};
    expect(mersinPayload.institutions[0]?.name).toBe("Mersin Üniversitesi");

    const cerrahpasa=await request("/api/institutions/search?q=Cer&type=university&country=TR","GET",member.cookie);
    expect(cerrahpasa.status).toBe(200);
    const cerrahpasaPayload=await cerrahpasa.json() as {institutions:Array<{name:string}>};
    expect(cerrahpasaPayload.institutions[0]?.name).toBe("İstanbul Üniversitesi-Cerrahpaşa");

    const hospital=await request("/api/institutions/search?q=Cer&type=hospital&country=TR","GET",member.cookie);
    expect(hospital.status).toBe(200);
    const hospitalPayload=await hospital.json() as {institutions:Array<{name:string}>};
    expect(hospitalPayload.institutions[0]?.name).toBe("Cerrahpaşa Tıp Fakültesi Hastanesi");

    const unaccented=await request("/api/institutions/search?q=Cerrahpasa&type=university&country=TR","GET",member.cookie);
    const unaccentedPayload=await unaccented.json() as {institutions:Array<{name:string}>};
    expect(unaccentedPayload.institutions[0]?.name).toBe("İstanbul Üniversitesi-Cerrahpaşa");
  });

  it("searches only verified institutions and accepts user suggestions for review",async()=>{
    const member=await createUser("Institution Searcher");
    const shortSearch=await request("/api/institutions/search?q=BE&type=university&country=TR","GET",member.cookie);
    expect(shortSearch.status).toBe(200);
    const shortPayload=await shortSearch.json() as {institutions:Array<{name:string}>};
    expect(shortPayload.institutions.map(item=>item.name)).toContain("Zonguldak Bülent Ecevit University");
    const hospitalSearch=await request("/api/institutions/search?q=BEÜ&type=hospital&country=TR","GET",member.cookie);
    const hospitalPayload=await hospitalSearch.json() as {institutions:Array<{name:string}>};
    expect(hospitalPayload.institutions.map(item=>item.name)).toContain("Zonguldak Bülent Ecevit University Hospital");
    const unaccentedAlias=await request("/api/institutions/search?q=BEU&type=university&country=TR","GET",member.cookie);
    const unaccentedAliasPayload=await unaccentedAlias.json() as {institutions:Array<{name:string}>};
    expect(unaccentedAliasPayload.institutions.map(item=>item.name)).toContain("Zonguldak Bülent Ecevit University");
    const unaccentedName=await request("/api/institutions/search?q=Zonguldak%20Bulent%20Ecevit&type=university&country=TR","GET",member.cookie);
    const unaccentedNamePayload=await unaccentedName.json() as {institutions:Array<{name:string}>};
    expect(unaccentedNamePayload.institutions.map(item=>item.name)).toContain("Zonguldak Bülent Ecevit University");
    const search=await request("/api/institutions/search?q=Ankara&type=university","GET",member.cookie);
    expect(search.status).toBe(200);
    const payload=await search.json() as {institutions:Array<{name:string;countryCode:string}>};
    expect(payload.institutions).toContainEqual(expect.objectContaining({
      name:"Ankara Üniversitesi",countryCode:"TR"
    }));
    expect(payload.institutions.filter(item=>item.name==="Ankara Üniversitesi"&&item.countryCode==="TR")).toHaveLength(1);

    expect(payload.institutions.map(item=>item.name)).not.toContain("Unverified Example University");
    const countryFiltered=await request("/api/institutions/search?q=Ankara&type=university&country=DE","GET",member.cookie);
    const countryPayload=await countryFiltered.json() as {institutions:Array<{name:string}>};
    expect(countryPayload.institutions.map(item=>item.name)).not.toContain("Ankara Üniversitesi");
    const suggestion=await request("/api/institutions/suggest","POST",member.cookie,{type:"hospital",name:"Example Teaching Hospital",countryName:"Türkiye",countryCode:"TR"});
    expect(suggestion.status).toBe(201);
    const count=await env.DB.prepare("SELECT COUNT(*) AS count FROM institution_suggestions WHERE suggested_by=? AND institution_name=?").bind(member.userId,"Example Teaching Hospital").first<{count:number}>();
    expect(count?.count).toBe(1);
    const suggestionCountry=await env.DB.prepare("SELECT country_code FROM institution_suggestions WHERE suggested_by=? AND institution_name=?").bind(member.userId,"Example Teaching Hospital").first<{country_code:string|null}>();
    expect(suggestionCountry?.country_code).toBe("TR");
  });

  it("filters fuzzy ROR matches and ranks the typed institution first",async()=>{
    const member=await createUser("Institution Relevance Searcher");
    const originalFetch=globalThis.fetch;
    const upstream=vi.spyOn(globalThis,"fetch").mockImplementation(async(input,init)=>{
      const requestUrl=String(input);
      if(requestUrl.startsWith("https://api.ror.org/v2/organizations?")){
        return new Response(JSON.stringify({items:[
          {id:"https://ror.org/01abc0001",status:"active",types:["education"],names:[{value:"Acibadem University",types:["ror_display"]}],locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]},
          {id:"https://ror.org/01abc0002",status:"active",types:["education"],names:[{value:"Zonguldak Bülent Ecevit University",types:["ror_display"]}],locations:[{geonames_details:{country_code:"TR",country_name:"Türkiye"}}]}
        ]}),{status:200,headers:{"content-type":"application/json"}});
      }
      return originalFetch(input,init);
    });
    try{
      const response=await request("/api/institutions/search?q=Zongu&type=university&country=TR","GET",member.cookie);
      expect(response.status).toBe(200);
      const payload=await response.json() as {institutions:Array<{name:string}>};
      expect(payload.institutions.map(item=>item.name)).toEqual(["Zonguldak Bülent Ecevit University"]);
      const unrelated=await env.DB.prepare("SELECT COUNT(*) AS count FROM institutions WHERE source_name='ROR' AND source_record_id='https://ror.org/01abc0001'").first<{count:number}>();
      expect(unrelated?.count).toBe(0);
    }finally{upstream.mockRestore();}
  });

});
