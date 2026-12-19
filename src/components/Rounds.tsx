import { useCallback, useEffect, useMemo, useState, useRef, type FormEvent } from "react";
import {
  Activity, Bookmark, Check, ChevronDown, CircleAlert, FileText, Heart, UserPlus, Megaphone, ExternalLink,
  MessageCircle, Search, Send, ShieldAlert, Sparkles, Stethoscope,
  ThumbsUp, UserMinus, Users, X, BarChart3,
} from "lucide-react";
import "./Rounds.css";
import { useI18n } from "../i18n";
import { AvatarPreview, DEFAULT_AVATAR, type AvatarConfig } from "./AvatarBuilder";

type Announcement={id:string;title:string;body:string;imageUrl:string|null;linkUrl:string|null;createdAt:string;authorName:string|null};
type AnnouncementComment={id:string;body:string;createdAt:string;displayName:string;avatarJson?:string|null};
type Profile={userId:string;handle:string;bio:string;countryCode:string|null;seniority:string;accountStatus:string;specialtyCategoryId:string|null;specialtyLabel:string|null;displayName:string;avatar:AvatarConfig|null;isAdmin:boolean};
type DiscoveryProfile={country_name:string|null;university_name:string|null;current_institution_name:string|null;professional_profile_public:number;show_country:number;show_university:number;show_institution:number};
type Category={id:string;slug:string;label:string;curriculumDomainId:string|null};
type Member={userId:string;handle:string;bio:string;seniority:string;countryCode:string|null;specialtyLabel:string|null;displayName:string;avatar:AvatarConfig|null;followerCount:number;isFollowing:number};
type Post={
  id:string;authorId:string;postType:string;discussionCategory?:string;title:string;clinicalSummary:string;approach:string;outcome:string;
  clinicalQuestion:string;anatomicalRegion:string;pathology:string;flapMethod:string;
  ageRange:string|null;sex:string|null;createdAt:string;handle:string;displayName:string;avatar:AvatarConfig|null;
  seniority:string;countryCode:string|null;specialtyLabel:string|null;likes:number;
  insightful:number;clinicalPearls:number;commentCount:number;myReaction:string|null;isFollowing:number;isBookmarked:number;pollId?:string|null;
};
type ModerationReport={id:string;postId:string|null;commentId:string|null;reportedUserId:string|null;reason:string;details:string;status:string;postTitle:string|null;commentBody:string|null;reporterHandle:string|null;createdAt:string};
type Comment={id:string;postId:string;authorId:string;parentCommentId:string|null;body:string;createdAt:string;handle:string;displayName:string;avatar:AvatarConfig|null;insightful:number;myReaction:string|null};
type Props={signedIn:boolean;onSignIn:()=>void;onOpenAtlas:()=>void;onOpenStudyRoom:()=>void;initialTab?:'messages'|null};
const PRIVACY_VERSION="rounds-case-privacy-v1";
const emptyDraft={
  postType:"case",discussionCategory:"general",title:"",clinicalSummary:"",approach:"",outcome:"",clinicalQuestion:"",
  anatomicalRegion:"",pathology:"",flapMethod:"",specialtyCategoryId:"",
  ageRange:"",sex:"",
};
const errorText=(payload:any,fallback:string)=>payload?.message||payload?.error||fallback;
function parseAvatar(value:unknown):AvatarConfig|null{try{const parsed=typeof value==="string"?JSON.parse(value):value;if(!parsed||typeof parsed!=="object")return null;const v=parsed as Record<string,unknown>;if(!["masculine","feminine"].includes(String(v.presentation))||!Number.isFinite(Number(v.characterId))||typeof v.skinTone!=="string"||typeof v.hairColor!=="string"||typeof v.clothingColor!=="string")return null;return {...DEFAULT_AVATAR,...v} as AvatarConfig;}catch{return null;}}


type PollOption={id:string;optionText:string;position:number;voteCount:number;selected:number};
type PollPayload={id:string;question:string;allowsMultiple:number;closesAt:string|null;isClosed:number;totalVotes:number;options:PollOption[];myVotes:string[]};
function ClinicalPoll({pollId}:{pollId:string}){
  const [poll,setPoll]=useState<PollPayload|null>(null);
  const [selection,setSelection]=useState<string[]>([]);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const load=useCallback(async()=>{
    try{
      const response=await fetch("/api/rounds/polls/"+encodeURIComponent(pollId),{credentials:"include",cache:"no-store"});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(payload?.error||"Poll unavailable");
      setPoll(payload.poll);setSelection(payload.poll?.myVotes||[]);
    }catch(e){setError(e instanceof Error?e.message:"Poll unavailable");}
    finally{setLoading(false);}
  },[pollId]);
  useEffect(()=>{void load();},[load]);
  const vote=async()=>{
    if(!selection.length)return;
    setSaving(true);setError("");
    try{
      const response=await fetch("/api/rounds/polls/"+encodeURIComponent(pollId)+"/vote",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({optionIds:selection})});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(payload?.error||"Could not submit vote");
      await load();
    }catch(e){setError(e instanceof Error?e.message:"Could not submit vote");}
    finally{setSaving(false);}
  };
  if(loading)return <section className="rounds-clinical-poll"><span className="rounds-poll-muted">Loading clinical poll…</span></section>;
  if(error&&!poll)return <section className="rounds-clinical-poll"><span className="rounds-poll-muted">{error}</span></section>;
  if(!poll)return null;
  const hasVoted=poll.myVotes.length>0;
  return <section className="rounds-clinical-poll">
    <div className="rounds-clinical-poll-heading"><b><BarChart3 size={16}/> Clinical decision poll</b><small>{poll.totalVotes} vote{poll.totalVotes===1?"":"s"}{poll.allowsMultiple?" · Multiple choice":" · Single choice"}</small></div>
    <h3>{poll.question}</h3>
    <div className="rounds-clinical-poll-options">{poll.options.map(option=>{
      const selected=selection.includes(option.id);
      const percentage=poll.totalVotes?Math.round(option.voteCount/poll.totalVotes*100):0;
      return <button type="button" key={option.id} className={"rounds-poll-choice"+(selected?" selected":"")} disabled={Boolean(poll.isClosed)||saving||hasVoted} onClick={()=>setSelection(current=>poll.allowsMultiple?(selected?current.filter(id=>id!==option.id):[...current,option.id]):[option.id])}>
        <span className="rounds-poll-choice-label">{hasVoted||poll.isClosed?<span>{option.optionText}</span>:<><i className={selected?"checked":""}/><span>{option.optionText}</span></>}</span>
        {(hasVoted||poll.isClosed)&&<span className="rounds-poll-result"><span><i style={{width:percentage+"%"}}/></span><b>{percentage}%</b><small>{option.voteCount}</small></span>}
      </button>;
    })}</div>
    {!hasVoted&&!poll.isClosed&&<button type="button" className="rounds-primary rounds-poll-submit" disabled={!selection.length||saving} onClick={()=>void vote()}>{saving?"Submitting…":"Submit vote"}</button>}
    {hasVoted&&<p className="rounds-poll-muted">Your vote is recorded. Results are visible to members.</p>}
    {poll.isClosed&&!hasVoted&&<p className="rounds-poll-muted">This poll is closed.</p>}
    {error&&<p className="rounds-poll-error">{error}</p>}
  </section>;
}
export default function Rounds({signedIn,onSignIn,onOpenAtlas,onOpenStudyRoom,initialTab}:Props){
  const {t}=useI18n();
  const [profile,setProfile]=useState<Profile|null>(null);
  const [categories,setCategories]=useState<Category[]>([]);
  const [posts,setPosts]=useState<Post[]>([]);
  const [members,setMembers]=useState<Member[]>([]);
  const [networkPeople,setNetworkPeople]=useState<any[]>([]);
  const [conversations,setConversations]=useState<any[]>([]);
  const unreadMessageTotal=conversations.reduce((total,item)=>total+Math.max(0,Number(item.unreadCount)||0),0);
  const [activeConversation,setActiveConversation]=useState<any>(null);
  const [directMessages,setDirectMessages]=useState<any[]>([]);
  const [messageDraft,setMessageDraft]=useState("");
  const [messageLoading,setMessageLoading]=useState(false);
  const [countryFilter,setCountryFilter]=useState("");
  const [institutionFilter,setInstitutionFilter]=useState("");
  const [universityFilter,setUniversityFilter]=useState("");
  const [discoveryProfile,setDiscoveryProfile]=useState<DiscoveryProfile|null>(null);
  const [tab,setTab]=useState<"for_you"|"following"|"explore"|"network"|"messages"|"saved">(initialTab||"for_you");
  const [query,setQuery]=useState("");
  const [appliedQuery,setAppliedQuery]=useState("");
  const [region,setRegion]=useState("");
  const [specialty,setSpecialty]=useState("");
  const [contentFilter,setContentFilter]=useState("all");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [composerOpen,setComposerOpen]=useState(false);
  const [draft,setDraft]=useState(emptyDraft);
  const [privacyAttested,setPrivacyAttested]=useState(false);
  const [pollEnabled,setPollEnabled]=useState(false);
  const [pollQuestion,setPollQuestion]=useState("");
  const [pollOptions,setPollOptions]=useState(["",""]);
  const [pollAllowsMultiple,setPollAllowsMultiple]=useState(false);
  const [saving,setSaving]=useState(false);
  const [commentsFor,setCommentsFor]=useState<string|null>(null);
  const [comments,setComments]=useState<Record<string,Comment[]>>({});
  const [commentDraft,setCommentDraft]=useState("");
  const [commentAttested,setCommentAttested]=useState(false);
  const [replyingTo,setReplyingTo]=useState<string|null>(null);
  const [replyDraft,setReplyDraft]=useState("");
  const [replyAttested,setReplyAttested]=useState(false);
  const [busy,setBusy]=useState("");
  const [notice,setNotice]=useState("");
  const [moderationReports,setModerationReports]=useState<ModerationReport[]|null>(null);
  const [moderationOpen,setModerationOpen]=useState(false);
  const [announcements,setAnnouncements]=useState<any[]>([]);
  const [announcementTitle,setAnnouncementTitle]=useState("");
  const [announcementBody,setAnnouncementBody]=useState("");
  const [announcementImageUrl,setAnnouncementImageUrl]=useState("");
  const [announcementLinkUrl,setAnnouncementLinkUrl]=useState("");
  const [announcementOpen,setAnnouncementOpen]=useState(false);
  const [selectedAnnouncement,setSelectedAnnouncement]=useState<Announcement|null>(null);
  const announcementDialogRef=useRef<HTMLElement>(null);
  useEffect(()=>{
    if(!selectedAnnouncement)return;
    const dialog=announcementDialogRef.current;
    const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
    const focusable=()=>Array.from(dialog?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')||[]).filter(el=>el.offsetParent!==null);
    const first=focusable()[0];
    (first||dialog)?.focus();
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){event.preventDefault();setSelectedAnnouncement(null);return;}
      if(event.key!=='Tab')return;
      const elements=focusable();
      if(!elements.length){event.preventDefault();dialog?.focus();return;}
      const firstElement=elements[0],lastElement=elements[elements.length-1];
      if(event.shiftKey&&(document.activeElement===firstElement||!dialog?.contains(document.activeElement))){event.preventDefault();lastElement.focus();}
      else if(!event.shiftKey&&(document.activeElement===lastElement||!dialog?.contains(document.activeElement))){event.preventDefault();firstElement.focus();}
    };
    document.addEventListener('keydown',onKeyDown);
    return()=>{document.removeEventListener('keydown',onKeyDown);if(previous?.isConnected)previous.focus();};
  },[selectedAnnouncement?.id]);
  const [announcementComments,setAnnouncementComments]=useState<AnnouncementComment[]>([]);
  const [announcementCommentDraft,setAnnouncementCommentDraft]=useState("");
  const [announcementCommentAttested,setAnnouncementCommentAttested]=useState(false);
  const [announcementCommentBusy,setAnnouncementCommentBusy]=useState(false);
  const [announcementCommentError,setAnnouncementCommentError]=useState("");


  useEffect(()=>{if(!selectedAnnouncement)return;let cancelled=false;setAnnouncementComments([]);setAnnouncementCommentDraft("");setAnnouncementCommentAttested(false);setAnnouncementCommentError("");fetch("/api/rounds/announcements/"+encodeURIComponent(selectedAnnouncement.id)+"/comments",{credentials:"include",cache:"no-store"}).then(async r=>{const p=await r.json();if(!r.ok)throw new Error(p.error||"Comments unavailable");return p}).then(p=>{if(!cancelled)setAnnouncementComments(p.comments||[])}).catch(e=>{if(!cancelled)setAnnouncementCommentError(e instanceof Error?e.message:"Comments unavailable")});return()=>{cancelled=true}},[selectedAnnouncement?.id]);
  const submitAnnouncementComment=async()=>{if(!selectedAnnouncement||!announcementCommentDraft.trim()||!announcementCommentAttested)return;setAnnouncementCommentBusy(true);setAnnouncementCommentError("");try{const r=await fetch("/api/rounds/announcements/"+encodeURIComponent(selectedAnnouncement.id)+"/comments",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({body:announcementCommentDraft.trim()})});const p=await r.json();if(!r.ok)throw new Error(p.message||p.error||"Could not add comment");setAnnouncementComments(current=>[...current,p.comment]);setAnnouncementCommentDraft("");setAnnouncementCommentAttested(false)}catch(e){setAnnouncementCommentError(e instanceof Error?e.message:"Could not add comment")}finally{setAnnouncementCommentBusy(false)}};
  useEffect(()=>{if(!signedIn){setDiscoveryProfile(null);return;}let active=true;fetch("/api/member/professional-profile",{credentials:"include",cache:"no-store"}).then(r=>r.ok?r.json():null).then(p=>{if(active)setDiscoveryProfile(p?.profile||null);}).catch(()=>{if(active)setDiscoveryProfile(null);});return()=>{active=false;};},[signedIn]);
  const loadProfile=useCallback(async()=>{
    const response=await fetch("/api/rounds/profile",{credentials:"include",cache:"no-store"});
    const payload=await response.json().catch(()=>null);
    if(!response.ok)throw new Error(errorText(payload,"Profile unavailable"));
    setProfile(payload.profile?{...payload.profile,avatar:parseAvatar(payload.profile.avatarJson)}:null);
  },[]);
  const loadFeed=useCallback(async()=>{
    if(!signedIn){setPosts([]);setMembers([]);setLoading(false);return;}
    setLoading(true);setError("");
    try{
      if(tab==="messages"){
        const response=await fetch("/api/messages/conversations",{credentials:"include",cache:"no-store"});
        const payload=await response.json().catch(()=>null);
        if(!response.ok)throw new Error(errorText(payload,"Could not load messages"));
        setConversations(payload.conversations||[]);setPosts([]);setMembers([]);return;
      }
      if(tab==="network"){
        const params=new URLSearchParams();
        if(appliedQuery)params.set("q",appliedQuery);
        if(countryFilter)params.set("country",countryFilter);
        if(universityFilter)params.set("university",universityFilter);
        if(institutionFilter)params.set("institution",institutionFilter);
        const response=await fetch("/api/community/people?"+params.toString(),{credentials:"include",cache:"no-store"});
        const payload=await response.json().catch(()=>null);
        if(!response.ok)throw new Error(errorText(payload,"Could not load professional network"));
        setNetworkPeople(payload.people||[]);setMembers([]);setPosts([]);return;
      }
      if(tab==="explore"){
        const params=new URLSearchParams({limit:"30"});
        if(appliedQuery)params.set("q",appliedQuery);
        if(specialty)params.set("specialty",specialty);
        const response=await fetch("/api/rounds/members?"+params.toString(),{credentials:"include",cache:"no-store"});
        const payload=await response.json().catch(()=>null);
        if(!response.ok)throw new Error(errorText(payload,"Could not load members"));
        setMembers((payload.members||[]).map((member:any)=>({...member,avatar:parseAvatar(member.avatarJson)})));setPosts([]);return;
      }
      const endpoint=tab==="saved"?"/api/rounds/bookmarks?limit=25":"/api/rounds/feed?"+new URLSearchParams({limit:"25",tab:tab==="following"?"following":"all",...(appliedQuery?{q:appliedQuery}:{}),...(region?{region}:{}),...(specialty?{specialty}:{})}).toString();
      const response=await fetch(endpoint,{credentials:"include",cache:"no-store"});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(errorText(payload,"Could not load Rounds"));
      setPosts((payload.posts||[]).map((post:any)=>({...post,avatar:parseAvatar(post.avatarJson)})));setMembers([]);
    }catch(e){setError(e instanceof Error?e.message:"Could not load Rounds");}
    finally{setLoading(false);}
  },[signedIn,tab,appliedQuery,region,specialty,countryFilter,universityFilter,institutionFilter]);

  useEffect(()=>{
    if(!signedIn)return;
    let active=true;
    Promise.all([
      fetch("/api/rounds/categories",{credentials:"include"}).then(r=>r.json()),
      loadProfile(),
      fetch("/api/admin/rounds/reports",{credentials:"include",cache:"no-store"}).then(async response=>response.ok?await response.json():null),
      fetch("/api/rounds/announcements",{credentials:"include",cache:"no-store"}).then(async response=>response.ok?await response.json():null),
    ]).then(([taxonomy,,moderation,announcementData])=>{
      if(active){setCategories(taxonomy.categories||[]);setAnnouncements(announcementData?.announcements||[]);if(moderation)setModerationReports((moderation.reports||[]).filter((report:ModerationReport)=>report.status==="open"||report.status==="reviewing"));}
    }).catch(e=>{if(active)setError(e instanceof Error?e.message:"Rounds is unavailable");});
    return()=>{active=false;};
  },[signedIn,loadProfile]);
  useEffect(()=>{const timer=window.setTimeout(()=>void loadFeed(),tab==="network"?350:0);return()=>window.clearTimeout(timer);},[loadFeed,tab]);

  const updateDraft=(key:keyof typeof emptyDraft,value:string)=>setDraft(current=>({...current,[key]:value}));
  const submitPost=async(e:FormEvent)=>{
    e.preventDefault();setSaving(true);setError("");setNotice("");
    try{
      const response=await fetch("/api/rounds/posts",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({...draft,postType:draft.postType==="discussion"?"discussion":draft.postType,discussionCategory:(draft.postType==="discussion"||pollEnabled)?draft.discussionCategory:"clinical",anatomicalRegion:draft.postType==="discussion"?"General":draft.anatomicalRegion,ageRange:draft.postType==="discussion"?null:(draft.ageRange||null),sex:draft.postType==="discussion"?null:(draft.sex||null),specialtyCategoryId:draft.specialtyCategoryId||null,poll:pollEnabled?{question:pollQuestion,options:pollOptions,allowsMultiple:pollAllowsMultiple}:null,privacyAttested,privacyAttestationVersion:PRIVACY_VERSION})});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(errorText(payload,"Could not publish the case"));
      setDraft(emptyDraft);setPrivacyAttested(false);setPollEnabled(false);setPollQuestion("");setPollOptions(["",""]);setPollAllowsMultiple(false);setComposerOpen(false);setNotice("Your post has been published.");
      await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Could not publish the case");}
    finally{setSaving(false);}
  };
  const publishAnnouncement=async(e:FormEvent)=>{e.preventDefault();setBusy("announcement");setError("");try{const response=await fetch("/api/admin/rounds/announcements",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({title:announcementTitle,body:announcementBody,imageUrl:announcementImageUrl,linkUrl:announcementLinkUrl})});const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(errorText(payload,"Could not publish announcement"));setAnnouncementTitle("");setAnnouncementBody("");setAnnouncementImageUrl("");setAnnouncementLinkUrl("");setAnnouncementOpen(false);const refreshed=await fetch("/api/rounds/announcements",{credentials:"include",cache:"no-store"});const data=await refreshed.json();setAnnouncements(data.announcements||[]);setNotice("Official announcement published.");}catch(e){setError(e instanceof Error?e.message:"Could not publish announcement");}finally{setBusy("");}};
  const deleteAnnouncement=async(id:string)=>{if(!window.confirm("Delete this official announcement?"))return;try{const response=await fetch("/api/admin/rounds/announcements/"+encodeURIComponent(id),{method:"DELETE",credentials:"include"});if(!response.ok)throw new Error("Could not delete announcement");setAnnouncements(current=>current.filter(item=>item.id!==id));}catch(e){setError(e instanceof Error?e.message:"Could not delete announcement");}};
  const loadComments=async(postId:string)=>{
    if(commentsFor===postId){setCommentsFor(null);return;}
    setCommentsFor(postId);
    if(comments[postId])return;
    try{
      const response=await fetch("/api/rounds/posts/"+encodeURIComponent(postId)+"/comments",{credentials:"include"});
      const payload=await response.json();
      if(!response.ok)throw new Error(payload.error||"Comments unavailable");
      setComments(current=>({...current,[postId]:(payload.comments||[]).map((comment:any)=>({...comment,avatar:parseAvatar(comment.avatarJson)}))}));
    }catch(e){setError(e instanceof Error?e.message:"Comments unavailable");}
  };
  const submitComment=async(postId:string)=>{
    if(!commentDraft.trim()||!commentAttested)return;
    setBusy("comment:"+postId);setError("");
    try{
      const response=await fetch("/api/rounds/posts/"+encodeURIComponent(postId)+"/comments",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({body:commentDraft,privacyAttested:true,privacyAttestationVersion:PRIVACY_VERSION})});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(errorText(payload,"Could not add comment"));
      setCommentDraft("");setCommentAttested(false);
      const refreshed=await fetch("/api/rounds/posts/"+encodeURIComponent(postId)+"/comments",{credentials:"include"});
      const data=await refreshed.json();setComments(current=>({...current,[postId]:(data.comments||[]).map((comment:any)=>({...comment,avatar:parseAvatar(comment.avatarJson)}))}));
      await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Could not add comment");}
    finally{setBusy("");}
  };
  const submitReply=async(postId:string,parentCommentId:string)=>{
    if(!replyDraft.trim()||!replyAttested)return;
    setBusy("reply:"+parentCommentId);setError("");
    try{
      const response=await fetch("/api/rounds/posts/"+encodeURIComponent(postId)+"/comments",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({body:replyDraft,parentCommentId,privacyAttested:true,privacyAttestationVersion:PRIVACY_VERSION})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not add reply");
      setReplyDraft("");setReplyAttested(false);setReplyingTo(null);
      const refreshed=await fetch("/api/rounds/posts/"+encodeURIComponent(postId)+"/comments",{credentials:"include"});
      const data=await refreshed.json();setComments(current=>({...current,[postId]:data.comments||[]}));await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Could not add reply");}
    finally{setBusy("");}
  };
  const react=async(post:Post,reactionType:string)=>{
    setBusy("reaction:"+post.id);
    try{
      const response=await fetch("/api/rounds/reactions",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({targetType:"post",targetId:post.id,reactionType})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Reaction failed");
      await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Reaction failed");}
    finally{setBusy("");}
  };
  const bookmark=async(post:Post)=>{
    setBusy("bookmark:"+post.id);
    try{
      const action=post.isBookmarked?"remove":"save";
      const response=await fetch("/api/rounds/bookmarks",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({postId:post.id,action})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not update saved case");
      setNotice(action==="save"?"Case saved to your bookmarks.":"Case removed from your bookmarks.");
      await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Could not update saved case");}
    finally{setBusy("");}
  };
  const connectFromNetwork=async(userId:string)=>{
    setBusy("friend:"+userId);
    try{const response=await fetch("/api/ranking/friends/request",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({userId})});const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not send friend request");setNotice(payload.status==="accepted"?"You are now connected.":"Friend request sent.");await loadFeed();}
    catch(e){setError(e instanceof Error?e.message:"Could not send friend request");}
    finally{setBusy("");}
  };
  const openDirectMessage=async(userId:string)=>{
    setBusy("message:"+userId);setError("");
    try{
      const response=await fetch("/api/messages/start",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({userId})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.message||payload?.error||"Could not open conversation");
      setActiveConversation({id:payload.conversationId,otherUserId:userId});
      const thread=await fetch("/api/messages/"+payload.conversationId,{credentials:"include",cache:"no-store"});
      const data=await thread.json().catch(()=>null);if(!thread.ok)throw new Error(data?.error||"Could not load conversation");
      setActiveConversation(data.conversation);setDirectMessages(data.messages||[]);setTab("messages");
    }catch(e){setError(e instanceof Error?e.message:"Could not open conversation");}
    finally{setBusy("");}
  };
  useEffect(()=>{if(initialTab==='messages')setTab('messages');},[initialTab]);
  const loadDirectThread=async(conversation:any)=>{
    setMessageLoading(true);setActiveConversation(conversation);
    try{const response=await fetch("/api/messages/"+conversation.id,{credentials:"include",cache:"no-store"});const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not load conversation");setActiveConversation(payload.conversation);setDirectMessages(payload.messages||[]);setConversations(current=>current.map(item=>item.id===conversation.id?{...item,unreadCount:0}:item));}
    catch(e){setError(e instanceof Error?e.message:"Could not load conversation");}
    finally{setMessageLoading(false);}
  };
  const sendDirectMessage=async(e:FormEvent)=>{
    e.preventDefault();if(!activeConversation||!messageDraft.trim())return;
    const body=messageDraft.trim();setBusy("send-message");
    try{const response=await fetch("/api/messages/"+activeConversation.id,{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({body})});const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.message||payload?.error||"Could not send message");setDirectMessages(current=>[...current,payload.message]);setMessageDraft("");}
    catch(e){setError(e instanceof Error?e.message:"Could not send message");}
    finally{setBusy("");}
  };
  const follow=async(userId:string,isFollowing=false)=>{
    setBusy("follow:"+userId);
    try{
      const action=isFollowing?"unfollow":"follow";
      const response=await fetch("/api/rounds/follows",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({userId,action})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not update follow");
      setNotice(action==="follow"?"You are now following this surgeon.":"You unfollowed this surgeon.");
      await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Could not update follow");}
    finally{setBusy("");}
  };
  const reportComment=async(comment:Comment)=>{
    if(!window.confirm("Report this comment for moderator review?"))return;
    try{
      const response=await fetch("/api/rounds/reports",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({targetType:"comment",targetId:comment.id,reason:"other",details:""})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Report failed");
      setNotice("Comment report sent to the moderation team.");
    }catch(e){setError(e instanceof Error?e.message:"Report failed");}
  };
  const blockMember=async(userId:string,handle:string)=>{
    if(!window.confirm("Block @"+handle+"? Their content will no longer appear to you, and yours will be hidden from them."))return;
    try{
      const response=await fetch("/api/rounds/blocks",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({userId,action:"block"})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Block failed");
      setNotice("Member blocked.");await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Block failed");}
  };
  const report=async(post:Post)=>{
    if(!window.confirm("Report this clinical discussion for moderator review?"))return;
    try{
      const response=await fetch("/api/rounds/reports",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({targetType:"post",targetId:post.id,reason:"other",details:""})});
      const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Report failed");
      setNotice("Report sent to the moderation team.");
    }catch(e){setError(e instanceof Error?e.message:"Report failed");}
  };
  const block=async(post:Post)=>blockMember(post.authorId,post.handle);
  const adminDelete=async(kind:"post"|"comment",id:string)=>{if(!profile?.isAdmin||!window.confirm(kind==="post"?"Remove this discussion from the community feed?":"Remove this comment from the discussion?"))return;setBusy("admin-delete:"+id);try{const response=await fetch("/api/admin/rounds/"+(kind==="post"?"posts/":"comments/")+encodeURIComponent(id),{method:"DELETE",credentials:"include"});const payload=await response.json().catch(()=>null);if(!response.ok)throw new Error(payload?.error||"Could not remove content");setNotice(kind==="post"?"Discussion removed.":"Comment removed.");if(kind==="post"){setPosts(current=>current.filter(item=>item.id!==id));setCommentsFor(current=>current===id?null:current);}else{setComments(current=>Object.fromEntries(Object.entries(current).map(([postId,items])=>[postId,items.filter(item=>item.id!==id)])));}await loadFeed();}catch(e){setError(e instanceof Error?e.message:"Could not remove content");}finally{setBusy("");}};
  const refreshModeration=async()=>{
    const response=await fetch("/api/admin/rounds/reports",{credentials:"include",cache:"no-store"});
    if(response.ok){const payload=await response.json();setModerationReports((payload.reports||[]).filter((report:ModerationReport)=>report.status==="open"||report.status==="reviewing"));}
  };
  const moderate=async(report:ModerationReport,action:string)=>{
    setBusy("moderate:"+report.id);
    try{
      const response=await fetch("/api/admin/rounds/reports/"+encodeURIComponent(report.id),{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({action})});
      const payload=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(payload?.error||"Moderation action failed");
      setNotice("Moderation action saved.");await refreshModeration();await loadFeed();
    }catch(e){setError(e instanceof Error?e.message:"Moderation action failed");}
    finally{setBusy("");}
  };
  const dateLabel=(value:string)=>{const date=new Date(value.replace(" ","T")+"Z");return Number.isNaN(date.getTime())?"Recently":date.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});};
  const filteredPosts=useMemo(()=>posts.filter(post=>{
    if(contentFilter==="all")return true;
    if(contentFilter==="cases")return post.postType!=="question"||!post.discussionCategory||post.discussionCategory==="clinical";
    return post.postType==="question"&&post.discussionCategory===contentFilter;
  }),[posts,contentFilter]);

  if(!signedIn)return <div className="page rounds-page"><section className="rounds-welcome"><div className="rounds-kicker"><Activity size={15}/> PLASTQUEST COMMUNITY</div><h1>{t('nav.community')}</h1><p>Connect with colleagues, share experience and join professional discussions.</p><button className="rounds-primary" onClick={onSignIn}>Sign in to join Community</button></section></div>;

  return <div className="page rounds-page">
    <header className="rounds-hero">
      <div><div className="rounds-kicker"><Activity size={15}/> PLASTQUEST COMMUNITY</div><h1>{t('nav.community')}</h1><p>Daily conversations, exam preparation, clinical cases and peer-to-peer learning.</p></div>
      <div className="rounds-profile-chip">{profile?.avatar?<AvatarPreview value={profile.avatar} size={44}/>:<span>{profile?.displayName?.slice(0,1)||"S"}</span>}<div><b>{profile?.displayName||"Surgeon"}</b></div></div>
    </header>
    <section className="rounds-announcements"><div className="rounds-announcements-heading"><div><span className="rounds-kicker"><Megaphone size={14}/> {t("rounds.official")}</span><h2>{t("rounds.announcements")}</h2><p>{t("rounds.announcementIntro")}</p></div>{profile?.isAdmin&&<button type="button" className="rounds-announcement-create" onClick={()=>setAnnouncementOpen(v=>!v)}><Megaphone size={15}/>{announcementOpen?t("rounds.close"):t("rounds.newAnnouncement")}</button>}</div>
      {announcementOpen&&profile?.isAdmin&&<form className="rounds-announcement-form" onSubmit={publishAnnouncement}><label>Title<input required minLength={5} maxLength={160} value={announcementTitle} onChange={e=>setAnnouncementTitle(e.target.value)} placeholder="e.g. International Plastic Surgery Congress 2027"/></label><label>Announcement<textarea required minLength={10} maxLength={4000} rows={3} value={announcementBody} onChange={e=>setAnnouncementBody(e.target.value)} placeholder="Share dates, registration information and key details."/></label><label>Poster image URL (HTTPS)<input type="url" value={announcementImageUrl} onChange={e=>setAnnouncementImageUrl(e.target.value)} placeholder="https://…"/></label><label>Event / registration link (optional)<input type="url" value={announcementLinkUrl} onChange={e=>setAnnouncementLinkUrl(e.target.value)} placeholder="https://…"/></label><small>Only admins can publish or delete. Image links must use HTTPS; member image uploads remain disabled.</small><button className="rounds-primary" type="submit" disabled={busy==="announcement"||!announcementTitle.trim()||!announcementBody.trim()}>{busy==="announcement"?"Publishing…":"Publish announcement"}<Send size={14}/></button></form>}
      {announcements.length===0?<p className="rounds-announcements-empty">{t("rounds.noAnnouncements")}</p>:<div className="rounds-announcement-list">{announcements.map(item=><article className="rounds-announcement-card" key={item.id} onClick={()=>setSelectedAnnouncement(item)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelectedAnnouncement(item)}}}>{item.imageUrl&&<img src={item.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer"/>}<div className="rounds-announcement-copy"><span className="rounds-announcement-label">{t("rounds.officialAnnouncement")}</span><h3>{item.title}</h3><small>{item.authorName||"PLASTQUEST Team"} · {dateLabel(item.createdAt)}</small><span className="rounds-announcement-open">{t("rounds.viewDetails")} <ExternalLink size={13}/></span></div>{profile?.isAdmin&&<button type="button" className="rounds-announcement-delete" onClick={e=>{e.stopPropagation();void deleteAnnouncement(item.id)}} aria-label={t("rounds.deleteAnnouncement")}><X size={16}/></button>}</article>)}</div>}
    </section>
    {selectedAnnouncement&&<div className="rounds-announcement-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedAnnouncement(null)}}><section ref={announcementDialogRef} tabIndex={-1} className="rounds-announcement-detail" role="dialog" aria-modal="true" aria-labelledby="rounds-announcement-detail-title"><button type="button" className="rounds-announcement-detail-close" onClick={()=>setSelectedAnnouncement(null)} aria-label={t("rounds.close")}><X size={19}/></button><span className="rounds-announcement-label">{t("rounds.officialAnnouncement")}</span>{selectedAnnouncement.imageUrl&&<img className="rounds-announcement-detail-image" src={selectedAnnouncement.imageUrl} alt="" referrerPolicy="no-referrer"/>}<h2 id="rounds-announcement-detail-title">{selectedAnnouncement.title}</h2><small>{selectedAnnouncement.authorName||"PLASTQUEST Team"} · {dateLabel(selectedAnnouncement.createdAt)}</small><p>{selectedAnnouncement.body}</p>{selectedAnnouncement.linkUrl&&<a className="rounds-primary" href={selectedAnnouncement.linkUrl} target="_blank" rel="noopener noreferrer">{t("rounds.eventRegistration")} <ExternalLink size={14}/></a>}<div className="rounds-announcement-discussion"><h3>{t("rounds.discussion")} ({announcementComments.length})</h3>{announcementComments.map(comment=><article className="rounds-announcement-comment" key={comment.id}><b>{comment.displayName}</b><small>{dateLabel(comment.createdAt)}</small><p>{comment.body}</p></article>)}<textarea value={announcementCommentDraft} onChange={e=>setAnnouncementCommentDraft(e.target.value)} rows={3} maxLength={2000} placeholder={t("rounds.writeComment")}/><label className="rounds-attestation compact"><input type="checkbox" checked={announcementCommentAttested} onChange={e=>setAnnouncementCommentAttested(e.target.checked)}/><span>{t("rounds.privacyConfirm")}</span></label><button type="button" className="rounds-primary" disabled={!announcementCommentDraft.trim()||!announcementCommentAttested||announcementCommentBusy} onClick={()=>void submitAnnouncementComment()}>{announcementCommentBusy?t("rounds.posting"):t("rounds.addComment")} <Send size={14}/></button>{announcementCommentError&&<p className="rounds-poll-error">{announcementCommentError}</p>}</div></section></div>}
    <div className="rounds-safety-note"><ShieldAlert size={17}/><span><b>Text-only clinical discussion.</b> Never share patient names, exact dates, record numbers or details that could identify a patient. Photo and video uploads are not available.</span></div>
    {notice&&<div className="rounds-notice"><Check size={15}/>{notice}<button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={14}/></button></div>}
    {error&&<div className="rounds-error" role="alert"><CircleAlert size={15}/>{error}<button onClick={()=>setError("")} aria-label="Dismiss"><X size={14}/></button></div>}
    <div className="rounds-toolbar">
      <div className="rounds-tabs"><button className={tab==="for_you"?"active":""} onClick={()=>setTab("for_you")}>For you</button><button className={tab==="following"?"active":""} onClick={()=>setTab("following")}>Following</button><button className={tab==="explore"?"active":""} onClick={()=>setTab("explore")}>Explore</button><button className={tab==="network"?"active":""} onClick={()=>{setActiveConversation(null);setTab("network")}}>{t("rounds.peopleTab")}</button><button className={tab==="messages"?"active":""} onClick={()=>{setActiveConversation(null);setTab("messages")}}>{t("rounds.messagesTab")}{unreadMessageTotal>0&&<span className="rounds-unread-tab-count" aria-label={`${unreadMessageTotal} unread messages`}>{unreadMessageTotal>99?"99+":unreadMessageTotal}</span>}</button><button className={tab==="saved"?"active":""} onClick={()=>setTab("saved")}>Saved</button></div>
      <button className="rounds-daily-chat-cta" type="button" onClick={()=>{setTab("for_you");setContentFilter("general");setAppliedQuery("");setQuery("");setRegion("");setSpecialty("");setDraft({...emptyDraft,postType:"discussion",discussionCategory:"general"});setPrivacyAttested(false);setPollEnabled(false);setComposerOpen(true);}}><MessageCircle size={18}/><span><b>Create Daily conversation</b><small>Start a general community discussion</small></span><ChevronDown size={16}/></button>
      <button className="rounds-compose-trigger" onClick={()=>setComposerOpen(v=>!v)}><FileText size={16}/>{composerOpen?"Close composer":"Create a post"}</button>
    </div>
    {composerOpen&&<form className="rounds-composer" onSubmit={submitPost}>
      <div className="rounds-composer-heading"><div><span className="rounds-kicker">PLASTQUEST COMMUNITY</span><h2>What’s on your mind?</h2></div><button type="button" className="rounds-icon-button" onClick={()=>setComposerOpen(false)} aria-label="Close"><X size={18}/></button></div>
      <div className="rounds-form-grid">
        <label>Post type<select value={draft.postType} onChange={e=>{updateDraft("postType",e.target.value);if(e.target.value==="discussion")updateDraft("discussionCategory","general");}}><option value="discussion">Community discussion</option><option value="case">Clinical case</option><option value="technique">Surgical technique</option><option value="complication">Complication / salvage</option><option value="question">Clinical question</option></select></label>
        {draft.postType==="discussion"?<label>Topic<select value={draft.discussionCategory} onChange={e=>updateDraft("discussionCategory",e.target.value)}><option value="general">Daily conversation</option><option value="exam">Exam preparation</option><option value="career">Career & residency</option><option value="education">Courses & education</option><option value="conference">Congress & events</option><option value="clinical">Clinical discussion</option></select></label>:<label>Specialty<select value={draft.specialtyCategoryId} onChange={e=>updateDraft("specialtyCategoryId",e.target.value)}><option value="">Select specialty</option>{categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>}
        <label className="rounds-field-wide">Title<input required minLength={5} maxLength={160} value={draft.title} onChange={e=>updateDraft("title",e.target.value)} placeholder={draft.postType==="discussion"?"e.g. What are you studying this week?":"e.g. Distal third leg defect with exposed hardware"}/></label>
        {draft.postType==="discussion"?<label className="rounds-field-wide">Your post<textarea required minLength={20} maxLength={4000} rows={5} value={draft.clinicalSummary} onChange={e=>updateDraft("clinicalSummary",e.target.value)} placeholder="Share a thought, ask a question, discuss an exam topic, a course, a difficult day at work…"/></label>:<>
        <label>Anatomical region<input required maxLength={80} value={draft.anatomicalRegion} onChange={e=>updateDraft("anatomicalRegion",e.target.value)} placeholder="e.g. Distal lower limb"/></label>
        <label>Defect / pathology<input maxLength={120} value={draft.pathology} onChange={e=>updateDraft("pathology",e.target.value)} placeholder="e.g. Traumatic soft tissue defect"/></label>
        <label>Flap / method<input maxLength={120} value={draft.flapMethod} onChange={e=>updateDraft("flapMethod",e.target.value)} placeholder="e.g. Free ALT flap"/></label>
        <label>Patient age band<select value={draft.ageRange} onChange={e=>updateDraft("ageRange",e.target.value)}><option value="">Not specified</option><option value="0-17">0–17</option><option value="18-29">18–29</option><option value="30-49">30–49</option><option value="50-69">50–69</option><option value="70+">70+</option></select></label>
        <label>Sex (optional)<select value={draft.sex} onChange={e=>updateDraft("sex",e.target.value)}><option value="">Not specified</option><option value="female">Female</option><option value="male">Male</option><option value="intersex">Intersex</option><option value="unknown">Unknown</option></select></label>
        <label className="rounds-field-wide">Clinical summary<textarea required minLength={20} maxLength={4000} rows={3} value={draft.clinicalSummary} onChange={e=>updateDraft("clinicalSummary",e.target.value)} placeholder="Describe the clinical problem without identifying details."/></label>
        <label className="rounds-field-wide">Plan / approach<textarea maxLength={4000} rows={3} value={draft.approach} onChange={e=>updateDraft("approach",e.target.value)} placeholder="Assessment, options and your chosen approach."/></label>
        <label className="rounds-field-wide">Outcome / follow-up<textarea maxLength={2000} rows={2} value={draft.outcome} onChange={e=>updateDraft("outcome",e.target.value)} placeholder="Use relative timing only, e.g. postoperative week 2."/></label>
        <label className="rounds-field-wide">Clinical question<textarea maxLength={1200} rows={2} value={draft.clinicalQuestion} onChange={e=>updateDraft("clinicalQuestion",e.target.value)} placeholder="What would you like colleagues to discuss?"/></label></>}
      </div>
      <section className="rounds-poll-builder">
        <label className="rounds-poll-enable"><input type="checkbox" disabled={draft.postType!=="discussion"&&draft.postType!=="question"} checked={pollEnabled} onChange={e=>setPollEnabled(e.target.checked)}/><span><b>Add a quick poll</b><small>{draft.postType==="discussion"||draft.postType==="question"?"Get fast opinions on clinical choices, exam questions or everyday topics.":"Choose Community discussion or Clinical question to add a poll."}</small></span></label>
        {pollEnabled&&<div className="rounds-poll-fields">
          <label>Poll question<input required minLength={8} maxLength={300} value={pollQuestion} onChange={e=>setPollQuestion(e.target.value)} placeholder="Which reconstructive option would you choose?"/></label>
          {pollOptions.map((option,index)=><label key={index}>Option {index+1}<div className="rounds-poll-option"><input required maxLength={100} value={option} onChange={e=>setPollOptions(current=>current.map((value,i)=>i===index?e.target.value:value))} placeholder={index===0?"Free ALT flap":"Free gracilis flap"}/>{pollOptions.length>2&&<button type="button" onClick={()=>setPollOptions(current=>current.filter((_,i)=>i!==index))} aria-label="Remove option"><X size={14}/></button>}</div></label>)}
          {pollOptions.length<6&&<button type="button" className="rounds-poll-add" onClick={()=>setPollOptions(current=>[...current,""])}>+ Add option</button>}
          <label className="rounds-poll-multiple"><input type="checkbox" checked={pollAllowsMultiple} onChange={e=>setPollAllowsMultiple(e.target.checked)}/> Allow multiple selections</label>
        </div>}
      </section>
      <label className="rounds-attestation"><input type="checkbox" checked={privacyAttested} onChange={e=>setPrivacyAttested(e.target.checked)}/><span>I confirm this text contains no patient name, exact date, record number, contact details, institution identifier or indirect identifier that could reasonably identify a patient.</span></label>
      <div className="rounds-composer-footer"><small>Text only · No images or videos · Your post is visible to signed-in members.</small><button className="rounds-primary" type="submit" disabled={saving||!privacyAttested}>{saving?"Publishing…":"Publish discussion"}<Send size={15}/></button></div>
    </form>}
    {moderationReports!==null&&<section className="rounds-moderation">
      <button className="rounds-moderation-toggle" onClick={()=>setModerationOpen(v=>!v)}><ShieldAlert size={16}/> Moderation queue <span>{moderationReports.length}</span><ChevronDown size={15}/></button>
      {moderationOpen&&<div className="rounds-moderation-list">{moderationReports.length===0?<p>No open reports.</p>:moderationReports.map(report=><article key={report.id}>
        <div><b>{report.postTitle||report.commentBody||("Reported member "+(report.reportedUserId||""))}</b><small>{report.reason.replace(/_/g," ")} · {report.reporterHandle?"@"+report.reporterHandle:"Deleted reporter"} · {dateLabel(report.createdAt)}</small>{report.details&&<p>{report.details}</p>}</div>
        <div className="rounds-moderation-actions"><button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"reviewing")}>Review</button>{report.reportedUserId?<button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"suspend_user")}>Suspend member</button>:<><button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"hide")}>Hide</button><button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"remove")}>Remove</button><button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"restore")}>Restore</button></>}<button disabled={busy==="moderate:"+report.id} onClick={()=>void moderate(report,"dismiss")}>Dismiss</button></div>
      </article>)}</div>}
    </section>}
    {tab!=="network"&&tab!=="messages"&&<div className="rounds-content-filters" aria-label="Filter community posts">
      {[["all","All posts"],["cases","Clinical cases"],["general","Daily conversation"],["exam","Exam prep"],["career","Career"],["education","Education"],["conference","Events"]].map(([value,label])=><button type="button" key={value} className={contentFilter===value?"active":""} onClick={()=>setContentFilter(value)}>{label}</button>)}
    </div>}
    {tab!=="messages"&&<div className="rounds-search-row">
      <form onSubmit={e=>{e.preventDefault();setAppliedQuery(query.trim());}}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={tab==="network"?t("rounds.peopleSearchPlaceholder"):"Search discussions, exam topics, anatomy or flaps…"}/><button type="submit">Search</button></form>
      {tab==="network"?<><input value={countryFilter} onChange={e=>setCountryFilter(e.target.value)} placeholder={t("rounds.countryFilter")}/><input value={universityFilter} onChange={e=>setUniversityFilter(e.target.value)} placeholder="University"/><input value={institutionFilter} onChange={e=>setInstitutionFilter(e.target.value)} placeholder={t("rounds.institutionFilter")}/></>:<><select value={region} onChange={e=>setRegion(e.target.value)} aria-label="Filter by anatomical region"><option value="">All regions</option>{["Head & neck","Breast","Hand","Trunk","Upper limb","Lower limb","Perineum"].map(x=><option key={x}>{x}</option>)}</select><select value={specialty} onChange={e=>setSpecialty(e.target.value)} aria-label="Filter by specialty"><option value="">All specialties</option>{categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></>}
    </div>}
    {tab==="network"&&discoveryProfile?.professional_profile_public===1&&<div className="rounds-discovery-shortcuts" aria-label="Find colleagues">
      {discoveryProfile.show_country===1&&discoveryProfile.country_name&&<button type="button" className={countryFilter===discoveryProfile.country_name?"active":""} onClick={()=>{setCountryFilter(countryFilter===discoveryProfile.country_name?"":discoveryProfile.country_name!);setUniversityFilter("");setInstitutionFilter("");}}>My country</button>}
      {discoveryProfile.show_university===1&&discoveryProfile.university_name&&<button type="button" className={universityFilter===discoveryProfile.university_name?"active":""} onClick={()=>{setUniversityFilter(universityFilter===discoveryProfile.university_name?"":discoveryProfile.university_name!);setCountryFilter("");setInstitutionFilter("");}}>My university</button>}
      {discoveryProfile.show_institution===1&&discoveryProfile.current_institution_name&&<button type="button" className={institutionFilter===discoveryProfile.current_institution_name?"active":""} onClick={()=>{setInstitutionFilter(institutionFilter===discoveryProfile.current_institution_name?"":discoveryProfile.current_institution_name!);setCountryFilter("");setUniversityFilter("");}}>My institution</button>}
    </div>}
    {loading?<div className="rounds-empty"><Sparkles size={22}/><b>Loading clinical discussions…</b></div>:
      tab==="messages"?<div className="rounds-messages-layout"><aside className="rounds-conversation-list"><h3>{t("rounds.messagesTitle")}</h3>{conversations.length===0?<p className="rounds-muted">{t("rounds.messageEmpty")}</p>:conversations.map(item=><button type="button" key={item.id} className={"rounds-conversation-item"+(activeConversation?.id===item.id?" active":"")} onClick={()=>void loadDirectThread(item)}><b>{item.otherDisplayName}</b><span>{item.lastMessage||"Start a conversation"}</span>{item.unreadCount>0&&<i>{item.unreadCount}</i>}</button>)}</aside><section className="rounds-message-thread">{activeConversation?<><header><button type="button" onClick={()=>setActiveConversation(null)}>{t("rounds.backMessages")}</button><b>{activeConversation.otherDisplayName||conversations.find(x=>x.id===activeConversation.id)?.otherDisplayName||"Colleague"}</b></header><div className="rounds-message-history">{messageLoading?<p>Loading…</p>:directMessages.map(message=><article key={message.id} className={message.senderId===profile?.userId?"mine":""}><p>{message.body}</p><small>{new Date(message.createdAt).toLocaleString()}</small></article>)}</div><form className="rounds-message-compose" onSubmit={sendDirectMessage}><textarea value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} maxLength={2000} placeholder={t("rounds.writeMessage")} rows={2}/><button type="submit" disabled={!messageDraft.trim()||busy==="send-message"}><Send size={16}/> {t("rounds.sendMessage")}</button></form></>:<div className="rounds-empty"><MessageCircle size={24}/><b>Your professional conversations</b><p>{t("rounds.messageSelect")}</p></div>}</section></div>:tab==="network"?networkPeople.length===0?<div className="rounds-empty"><Users size={24}/><b>{t("rounds.peopleEmptyTitle")}</b><p>{t("rounds.peopleEmptyDescription")}</p></div>:<div className="rounds-members rounds-network-members">{networkPeople.map(person=><article className="rounds-member-card" key={person.userId}><div className="rounds-author-avatar">{(person.displayName||"S").slice(0,1).toUpperCase()}</div><div className="rounds-member-copy"><b>{person.displayName||"Surgeon"}{person.isYou?" · "+t("rounds.you"):""}</b>{person.country&&<small>{person.country}</small>}{person.university&&<span>{person.university}</span>}{person.institution&&<span>{person.institution}</span>}</div>{!person.isYou&&person.friendStatus!=="accepted"&&<button className="rounds-follow-button" disabled={busy==="friend:"+person.userId||person.friendStatus==="pending"} onClick={()=>void connectFromNetwork(person.userId)}><UserPlus size={14}/>{person.friendStatus==="pending"?t("rounds.pending"):t("rounds.connect")}</button>}{!person.isYou&&person.friendStatus==="accepted"&&<button className="rounds-follow-button" disabled={busy==="message:"+person.userId} onClick={()=>void openDirectMessage(person.userId)}><MessageCircle size={14}/> Message</button>}</article>)}</div>:tab==="explore"?members.length===0?<div className="rounds-empty"><Users size={24}/><b>No surgeons found.</b><p>Try another name or specialty.</p></div>:<div className="rounds-members">{members.map(member=><article className="rounds-member-card" key={member.userId}>{member.avatar?<AvatarPreview value={member.avatar} size={42}/>:<div className="rounds-author-avatar">{(member.displayName||"S").slice(0,1).toUpperCase()}</div>}<div className="rounds-member-copy"><b>{member.displayName||"Surgeon"}</b><small>{member.seniority}{member.countryCode?" · "+member.countryCode:""}</small>{member.specialtyLabel&&<span>{member.specialtyLabel}</span>}{member.bio&&<p>{member.bio}</p>}<small>{member.followerCount} followers</small></div><button className="rounds-follow-button" disabled={busy==="follow:"+member.userId} onClick={()=>void follow(member.userId,Boolean(member.isFollowing))}><UserPlus size={14}/>{member.isFollowing?"Following":"Follow"}</button></article>)}</div>:
      filteredPosts.length===0?<div className="rounds-empty"><Stethoscope size={24}/><b>{tab==="following"?"No posts from followed surgeons yet.":tab==="saved"?"You have no saved discussions yet.":"Start the conversation."}</b><p>{tab==="saved"?"Save useful discussions to revisit them.":"Share a thought, ask an exam question, post a case or start a quick poll."}</p>{tab!=="saved"&&<button className="rounds-primary" onClick={()=>setComposerOpen(true)}>Create the first discussion</button>}</div>:
      <div className="rounds-feed">{filteredPosts.map(post=><article className="rounds-post" key={post.id}>
        <div className="rounds-post-head">{post.avatar?<AvatarPreview value={post.avatar} size={42}/>:<div className="rounds-author-avatar">{(post.displayName||"S").slice(0,1).toUpperCase()}</div>}<div className="rounds-author"><b>{post.displayName||"Surgeon"}</b><small>{post.seniority} · {dateLabel(post.createdAt)}</small></div>{profile?.userId!==post.authorId&&<button className="rounds-follow-button" disabled={busy==="follow:"+post.authorId} onClick={()=>void follow(post.authorId,Boolean(post.isFollowing))} title={post.isFollowing?"Unfollow surgeon":"Follow surgeon"}><UserPlus size={14}/>{post.isFollowing?"Following":"Follow"}</button>}<span className="rounds-post-type">{post.discussionCategory&&post.discussionCategory!=="clinical"?post.discussionCategory.replace(/_/g," "):post.postType}</span><button className="rounds-more" title="Report discussion" onClick={()=>void report(post)}><ShieldAlert size={16}/></button><button className="rounds-more" title="Block member" onClick={()=>void block(post)}><UserMinus size={16}/></button>{profile?.isAdmin&&<button className="rounds-more rounds-admin-delete" title="Delete discussion (admin)" disabled={busy==="admin-delete:"+post.id} onClick={()=>void adminDelete("post",post.id)}><X size={16}/></button>}</div>
        {post.postType==="question"&&post.discussionCategory&&post.discussionCategory!=="clinical"?<div className="rounds-post-tags"><span>{post.discussionCategory==="exam"?"Exam preparation":post.discussionCategory==="general"?"Daily conversation":post.discussionCategory==="career"?"Career & residency":post.discussionCategory==="education"?"Courses & education":"Congress & events"}</span>{post.specialtyLabel&&<span>{post.specialtyLabel}</span>}</div>:<div className="rounds-post-tags"><span>{post.anatomicalRegion}</span>{post.specialtyLabel&&<span>{post.specialtyLabel}</span>}{post.pathology&&<span>{post.pathology}</span>}{post.flapMethod&&<span className="highlight">{post.flapMethod}</span>}</div>}
        <h2>{post.title}</h2><div className="rounds-post-section"><b>{post.postType==="question"&&post.discussionCategory!=="clinical"?"": "Clinical summary"}</b><p>{post.clinicalSummary}</p></div>
        {post.approach&&<div className="rounds-post-section"><b>Plan / approach</b><p>{post.approach}</p></div>}
        {post.outcome&&<div className="rounds-post-section"><b>Outcome</b><p>{post.outcome}</p></div>}
        {post.clinicalQuestion&&<div className="rounds-question"><Sparkles size={15}/><span>{post.clinicalQuestion}</span></div>}
        {post.pollId&&<ClinicalPoll pollId={post.pollId}/>}
        {(post.ageRange||post.sex)&&<div className="rounds-demographics">{post.ageRange&&<span>Age band: {post.ageRange}</span>}{post.sex&&<span>Sex: {post.sex}</span>}</div>}
        <div className="rounds-post-actions">
          <button disabled={busy==="reaction:"+post.id} onClick={()=>void react(post,"like")} className={post.myReaction==="like"?"selected":""}><Heart size={15}/>{post.likes||0}</button>
          <button disabled={busy==="reaction:"+post.id} onClick={()=>void react(post,"insightful")} className={post.myReaction==="insightful"?"selected":""}><ThumbsUp size={15}/>{post.insightful||0}</button>
          <button disabled={busy==="reaction:"+post.id} onClick={()=>void react(post,"clinical_pearl")} className={post.myReaction==="clinical_pearl"?"selected":""}><Sparkles size={15}/>{post.clinicalPearls||0}</button>
          <button onClick={()=>void loadComments(post.id)}><MessageCircle size={15}/>{post.commentCount||0} Comments</button>
          <button disabled={busy==="bookmark:"+post.id} onClick={()=>void bookmark(post)}><Bookmark size={15}/>{post.isBookmarked?"Saved":"Save"}</button>
        </div>
        {(post.flapMethod||post.approach)&&<div className="rounds-learning-links"><button onClick={onOpenAtlas}><Activity size={14}/> Open Free Flap Atlas</button><button onClick={onOpenStudyRoom}><FileText size={14}/> Continue in Study Room</button></div>}
        {commentsFor===post.id&&<section className="rounds-comments"><h3>Case discussion</h3>{(comments[post.id]||[]).map(comment=><div className={"rounds-comment "+(comment.parentCommentId?"nested":"")} key={comment.id}><div className="rounds-comment-head"><span className="rounds-comment-author">{comment.avatar?<AvatarPreview value={comment.avatar} size={30}/>:<span className="rounds-author-avatar">{(comment.displayName||"S").slice(0,1).toUpperCase()}</span>}<span><b>{comment.displayName||"Surgeon"}</b><small>{dateLabel(comment.createdAt)}</small></span></span><span className="rounds-comment-safety">{!comment.parentCommentId&&<button onClick={()=>{setReplyingTo(replyingTo===comment.id?null:comment.id);setReplyDraft("");setReplyAttested(false)}} title="Reply"><MessageCircle size={13}/></button>}{profile?.userId!==comment.authorId&&<><button onClick={()=>void reportComment(comment)} title="Report comment"><ShieldAlert size={13}/></button><button onClick={()=>void blockMember(comment.authorId,comment.handle)} title="Block member"><UserMinus size={13}/></button></>}</span></div><p>{comment.body}</p>{profile?.isAdmin&&<button type="button" className="rounds-admin-comment-delete" disabled={busy==="admin-delete:"+comment.id} onClick={()=>void adminDelete("comment",comment.id)}>Delete comment</button>}{replyingTo===comment.id&&<div className="rounds-reply-box"><textarea value={replyDraft} onChange={e=>setReplyDraft(e.target.value)} rows={2} maxLength={2000} placeholder="Write a focused reply…"/><label className="rounds-attestation compact"><input type="checkbox" checked={replyAttested} onChange={e=>setReplyAttested(e.target.checked)}/><span>No patient-identifying information.</span></label><button className="rounds-primary" disabled={!replyDraft.trim()||!replyAttested||busy==="reply:"+comment.id} onClick={()=>void submitReply(post.id,comment.id)}>Reply<Send size={13}/></button></div>}</div>)}<textarea value={commentDraft} onChange={e=>setCommentDraft(e.target.value)} maxLength={2000} rows={2} placeholder="Add a clinical insight or question…"/><label className="rounds-attestation compact"><input type="checkbox" checked={commentAttested} onChange={e=>setCommentAttested(e.target.checked)}/><span>I confirm this comment contains no patient-identifying information.</span></label><button className="rounds-primary" disabled={!commentDraft.trim()||!commentAttested||busy==="comment:"+post.id} onClick={()=>void submitComment(post.id)}>Add comment<Send size={14}/></button></section>}
      </article>)}</div>}
  </div>;
}
