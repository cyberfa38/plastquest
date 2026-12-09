import { useEffect, useState } from 'react';
import { createAuthClient } from 'better-auth/react';
import { ShieldCheck, Cloud, UserRound, LogOut, RefreshCw, DownloadCloud, CheckCircle2, Trash2, FileText, Stethoscope } from 'lucide-react';
import { ThemeSwitcher } from './contexts/ThemeContext';
import LegalDocuments, { type LegalDocument } from './components/LegalDocuments';
import { AvatarPreview, DEFAULT_AVATAR, type AvatarConfig } from './components/AvatarBuilder';

const authClient = createAuthClient({ baseURL: window.location.origin });
type LocalProgress = Record<string, unknown> & { done?: string[]; completedTopics?: string[]; xp?: number; exams?: Record<string, any>; memberName?: string };
type Props={localName:string;onNameChange:(name:string)=>void;xp:number;level:number;attempts:number;localProgress:LocalProgress;onRestore:(progress:LocalProgress)=>void;initialMode?:'signin'|'signup'};
type LessonReviewRecord={lessonId:string;questionId:string;topic:string;tags:string[];prompt:string;misses:number;correctStreak:number;dueAt:string;lastAttemptAt:string;intervalDays:number;mastered:boolean};
const LESSON_REVIEW_KEY='plastquest-spaced-review-v1';
function readLocalLessonReviews():LessonReviewRecord[]{try{return JSON.parse(localStorage.getItem(LESSON_REVIEW_KEY)||'[]')}catch{return []}}
function mergeLessonReviews(local:LessonReviewRecord[],cloud:LessonReviewRecord[]):LessonReviewRecord[]{
 const records=new Map<string,LessonReviewRecord>();
 for(const item of [...cloud,...local]){
  const key=item.lessonId+'|'+item.questionId,prior=records.get(key);
  if(!prior){records.set(key,item);continue;}
  const latest=Date.parse(item.lastAttemptAt)>=Date.parse(prior.lastAttemptAt)?item:prior;
  records.set(key,{...latest,misses:Math.max(prior.misses||0,item.misses||0),tags:[...new Set([...(prior.tags||[]),...(item.tags||[])])]});
 }
 return [...records.values()];
}
function restoreLessonReviews(progress:LocalProgress){
 const records=progress.lessonReviewQueue;
 if(Array.isArray(records))try{localStorage.setItem(LESSON_REVIEW_KEY,JSON.stringify(records))}catch{}
}

type LessonProgressSnapshot={completed:string[];answers:Record<string,number|string|undefined>;checked:Record<string,boolean>;finished:boolean;updatedAt?:string};
const LESSON_PROGRESS_PREFIX='plastquest-lesson-progress:';
function readLocalLessonProgress():Record<string,LessonProgressSnapshot>{
 const snapshots:Record<string,LessonProgressSnapshot>={};
 try{for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!key?.startsWith(LESSON_PROGRESS_PREFIX))continue;const id=key.slice(LESSON_PROGRESS_PREFIX.length);if(!id||id.includes('\\\\'))continue;const raw=localStorage.getItem(key);if(!raw)continue;const parsed=JSON.parse(raw);if(parsed&&Array.isArray(parsed.completed)&&parsed.answers&&parsed.checked)snapshots[id]=parsed as LessonProgressSnapshot;}}catch{}
 return snapshots;
}
function mergeLessonProgress(local:Record<string,LessonProgressSnapshot>,cloud:Record<string,LessonProgressSnapshot>):Record<string,LessonProgressSnapshot>{
 const merged:Record<string,LessonProgressSnapshot>={};
 for(const id of new Set([...Object.keys(local),...Object.keys(cloud)])){
  const a=cloud[id],b=local[id];if(!a){merged[id]=b;continue;}if(!b){merged[id]=a;continue;}
  const aTime=Date.parse(a.updatedAt||'')||0,bTime=Date.parse(b.updatedAt||'')||0;
  const latest=bTime>=aTime?b:a,answers:LessonProgressSnapshot['answers']={},checked:LessonProgressSnapshot['checked']={};
  for(const qid of new Set([...Object.keys(a.answers||{}),...Object.keys(b.answers||{})])){
   const ac=!!a.checked?.[qid],bc=!!b.checked?.[qid];const source=ac&&!bc?a:bc&&!ac?b:latest;
   if(source.answers?.[qid]!==undefined)answers[qid]=source.answers[qid];
   if(ac||bc)checked[qid]=true;
  }
  merged[id]={...latest,completed:[...new Set([...(a.completed||[]),...(b.completed||[])])],answers,checked,finished:!!(a.finished||b.finished),updatedAt:new Date(Math.max(aTime,bTime)||Date.now()).toISOString()};
 }
 return merged;
}
function restoreLessonProgress(progress:LocalProgress){
 const snapshots=progress.lessonProgress;if(!snapshots||typeof snapshots!=='object')return;
 try{for(const [id,snapshot] of Object.entries(snapshots as Record<string,LessonProgressSnapshot>)){if(!id||id.includes('\\\\'))continue;localStorage.setItem(LESSON_PROGRESS_PREFIX+id,JSON.stringify(snapshot));}}catch{}
}
function mergeProgress(local:LocalProgress,cloud:LocalProgress):LocalProgress {
  const merged:LocalProgress={...cloud,...local};
  merged.done=[...new Set([...(cloud.done||[]),...(local.done||[])])];
  merged.completedTopics=[...new Set([...(cloud.completedTopics||[]),...(local.completedTopics||[])])];
  merged.xp=Math.max(Number(cloud.xp||0),Number(local.xp||0));
  const exams:Record<string,any>={};
  for(const id of new Set([...Object.keys(cloud.exams||{}),...Object.keys(local.exams||{})])){
    const a=cloud.exams?.[id]||{},b=local.exams?.[id]||{};
    const history=[...(a.history||[]),...(b.history||[])];
    const unique=new Map(history.map((h:any)=>[h.date+'|'+h.score+'|'+h.maxScore,h]));
    const weakMap=new Map<string,any>();
    for(const w of [...(a.weakPoints||[]),...(b.weakPoints||[])]) {
      const old=weakMap.get(w.key);
      weakMap.set(w.key,old?{...old,...w,misses:Math.max(old.misses||0,w.misses||0),correctStreak:Math.max(old.correctStreak||0,w.correctStreak||0),mastered:old.mastered||w.mastered}:w);
    }
    exams[id]={...a,...b,attempts:Math.max(a.attempts||0,b.attempts||0),bestScore:Math.max(a.bestScore||0,b.bestScore||0),maxScore:Math.max(a.maxScore||0,b.maxScore||0),lastScore:b.lastScore??a.lastScore,xpEarned:Math.max(a.xpEarned||0,b.xpEarned||0),history:[...unique.values()].sort((x:any,y:any)=>String(y.date).localeCompare(String(x.date))).slice(0,10),weakPoints:[...weakMap.values()].sort((x:any,y:any)=>(y.misses||0)-(x.misses||0))};
  }
  merged.exams=exams;
  merged.lessonReviewQueue=mergeLessonReviews(
    readLocalLessonReviews(),
    Array.isArray(cloud.lessonReviewQueue)?cloud.lessonReviewQueue as LessonReviewRecord[]:[]
  );
  merged.lessonProgress=mergeLessonProgress(readLocalLessonProgress(),(cloud.lessonProgress&&typeof cloud.lessonProgress==='object'?cloud.lessonProgress:{}) as Record<string,LessonProgressSnapshot>);
  const flashcards:Record<string,any>={...(cloud.flashcardProgress as Record<string,any>||{})};
  for(const [id,value] of Object.entries(local.flashcardProgress as Record<string,any>||{})){
    const prior=flashcards[id];
    if(!prior||String(value?.lastReviewedAt||'')>=String(prior.lastReviewedAt||''))flashcards[id]=value;
  }
  merged.flashcardProgress=flashcards;
  const mergeUniqueStrings=(key:'rewardLedger'|'earnedAchievementIds'|'completedQuestIds')=>{
    merged[key]=[...new Set([...(Array.isArray(cloud[key])?cloud[key] as string[]:[]),...(Array.isArray(local[key])?local[key] as string[]:[])])];
  };
  mergeUniqueStrings('rewardLedger');mergeUniqueStrings('earnedAchievementIds');mergeUniqueStrings('completedQuestIds');
  merged.streak=Math.max(Number(cloud.streak||0),Number(local.streak||0));
  merged.reviewCount=Math.max(Number(cloud.reviewCount||0),Number(local.reviewCount||0));
  const oral=[...(Array.isArray(cloud.aiOralHistory)?cloud.aiOralHistory as any[]:[]),...(Array.isArray(local.aiOralHistory)?local.aiOralHistory as any[]:[])];
  const oralUnique=new Map<string,any>();
  for(const item of oral){const key=String(item.date||'')+'|'+String(item.topic||'')+'|'+String(item.score||'')+'|'+String(item.maxScore||'');if(!oralUnique.has(key))oralUnique.set(key,item);}
  merged.aiOralHistory=[...oralUnique.values()].sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))).slice(0,50);
  const mastery:Record<string,any>={...(cloud.masteryRecords as Record<string,any>||{})};
  for(const [key,value] of Object.entries(local.masteryRecords as Record<string,any>||{})){
    const prior=mastery[key];
    const activities:Record<string,number>={...(prior?.activityScores||{})};
    for(const [activity,score] of Object.entries(value?.activityScores||{}))activities[activity]=Math.max(activities[activity]||0,Number(score)||0);
    mastery[key]=!prior?value:{...prior,...value,score:Math.max(Number(prior.score||0),Number(value.score||0)),activityScores:activities,lastActivity:String(value.lastActivity||'')>=String(prior.lastActivity||'')?value.lastActivity:prior.lastActivity};
  }
  merged.masteryRecords=mastery;
  const study:Record<string,any>={...(cloud.studyProgress as Record<string,any>||{})};
  for(const [key,value] of Object.entries(local.studyProgress as Record<string,any>||{})){
    const prior=study[key];
    if(!prior){study[key]=value;continue;}
    const latest=String(value.lastStudied||'')>=String(prior.lastStudied||'')?value:prior;
    study[key]={...prior,...value,...latest,completedStages:[...new Set([...(prior.completedStages||[]),...(value.completedStages||[])])].sort((x:number,y:number)=>x-y),attempts:Math.max(Number(prior.attempts||0),Number(value.attempts||0)),mastery:Math.max(Number(prior.mastery||0),Number(value.mastery||0)),recallRating:Math.max(Number(prior.recallRating||0),Number(value.recallRating||0))||undefined,applyRating:Math.max(Number(prior.applyRating||0),Number(value.applyRating||0))||undefined};
  }
  merged.studyProgress=study;
  if(cloud.dailyQuest||local.dailyQuest){
    const a=cloud.dailyQuest as any||{},b=local.dailyQuest as any||{};
    const latest=String(b.date||'')>=String(a.date||'')?b:a;
    merged.dailyQuest={...a,...b,...latest,counts:{learn:Math.max(a.counts?.learn||0,b.counts?.learn||0),case:Math.max(a.counts?.case||0,b.counts?.case||0),review:Math.max(a.counts?.review||0,b.counts?.review||0)},claimed:!!(a.claimed||b.claimed),reviewTags:[...new Set([...(a.reviewTags||[]),...(b.reviewTags||[])])]};
  }
  return merged;
}
export default function AccountPanel({localName,onNameChange,xp,level,attempts,localProgress,onRestore,initialMode='signin'}:Props){
 const [mode,setMode]=useState<'signin'|'signup'>(initialMode);
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [name,setName]=useState(localName);
 const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const [isError,setIsError]=useState(false);
 const [syncStatus,setSyncStatus]=useState<'idle'|'synced'|'pending'|'error'>('idle');
 const [deleteConfirmOpen,setDeleteConfirmOpen]=useState(false);const [deletePhrase,setDeletePhrase]=useState('');
 const [legalDocument,setLegalDocument]=useState<LegalDocument|null>(null);
 const [analyticsConsent,setAnalyticsConsent]=useState(false);const [analyticsConsentLoaded,setAnalyticsConsentLoaded]=useState(false);const [analyticsConsentBusy,setAnalyticsConsentBusy]=useState(false);
 const [accountAvatar,setAccountAvatar]=useState<AvatarConfig>(()=>{try{const raw=localStorage.getItem('plastquest-avatar-v1');return raw?JSON.parse(raw) as AvatarConfig:DEFAULT_AVATAR}catch{return DEFAULT_AVATAR}});
 const [accountDisplayName,setAccountDisplayName]=useState(localName);
 const [nameChangeAvailable,setNameChangeAvailable]=useState(false);const [nameDraft,setNameDraft]=useState('');const [nameChangeBusy,setNameChangeBusy]=useState(false);
 const sessionQuery=authClient.useSession();const session=sessionQuery.data?.session;const user=sessionQuery.data?.user;
 useEffect(()=>{if(user&&!localName){const displayName=(user.name||user.email?.split('@')[0]||'PLASTQUEST Resident').trim();if(displayName)onNameChange(displayName)}},[user?.id]);
 useEffect(()=>{if(!user?.id)return;let cancelled=false;fetch('/api/account/avatar',{credentials:'include',cache:'no-store'}).then(async r=>r.ok?await r.json():null).then(data=>{if(cancelled)return;if(data?.avatar&&typeof data.avatar==='object'){setAccountAvatar(data.avatar as AvatarConfig);try{localStorage.setItem('plastquest-avatar-v1',JSON.stringify(data.avatar))}catch{}}}).catch(()=>{});return()=>{cancelled=true}},[user?.id]);
 useEffect(()=>{if(!user?.id)return;let cancelled=false;fetch('/api/account/display-name',{credentials:'include',cache:'no-store'}).then(async r=>{const p=await r.json();if(!r.ok)throw new Error(p.error||'Profile unavailable');return p}).then(p=>{if(cancelled)return;const display=String(p.displayName||user.name||localName||'').trim();setAccountDisplayName(display);setNameDraft(display);setNameChangeAvailable(!!p.canChangeName);if(display&&display!==localName)onNameChange(display)}).catch(()=>{if(!cancelled){const display=localName||user.name||'';setAccountDisplayName(display);setNameDraft(display)}});return()=>{cancelled=true}},[user?.id]);
 useEffect(()=>{let cancelled=false;if(!user?.id){setAnalyticsConsent(false);setAnalyticsConsentLoaded(false);return;}setAnalyticsConsentLoaded(false);fetch('/api/account/analytics-consent',{credentials:'include',cache:'no-store'}).then(async r=>{const p=await r.json();if(!r.ok)throw new Error(p.error||'Consent setting unavailable');if(!cancelled)setAnalyticsConsent(!!p.consent)}).catch(()=>{if(!cancelled)setAnalyticsConsent(false)}).finally(()=>{if(!cancelled)setAnalyticsConsentLoaded(true)});return()=>{cancelled=true}},[user?.id]);
 const updateAnalyticsConsent=async(next:boolean)=>{setAnalyticsConsentBusy(true);try{const r=await fetch('/api/account/analytics-consent',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({consent:next})});const p=await r.json();if(!r.ok)throw new Error(p.error||'Could not update analytics preference');setAnalyticsConsent(!!p.consent);setMessage(next?'Thanks — optional product analytics enabled.':'Optional product analytics disabled.');setIsError(false)}catch(e){setMessage(e instanceof Error?e.message:'Could not update analytics preference');setIsError(true)}finally{setAnalyticsConsentBusy(false)}};

 const submit=async(e:React.FormEvent)=>{e.preventDefault();setMessage('');setIsError(false);setBusy(true);try{
  const result=mode==='signup'?await authClient.signUp.email({name:name.trim()||localName||'PLASTQUEST Resident',email,password}):await authClient.signIn.email({email,password});
  if(result.error){setMessage(result.error.message||'Authentication failed.');setIsError(true);}else setMessage(mode==='signup'?'Account created. Check your email if verification is required.':'Signed in successfully.');
 }catch{setMessage('Authentication service is not available yet. Please try again later.');setIsError(true);}finally{setBusy(false)}};
 const verifySession=async()=>{setBusy(true);setMessage('Checking authentication and session…');setIsError(false);try{const configRes=await fetch('/api/auth-status',{cache:'no-store',credentials:'include'});const config=await configRes.json();const rawRes=await fetch('/api/auth/get-session',{cache:'no-store',credentials:'include'});const rawText=await rawRes.text();let rawData:any;try{rawData=JSON.parse(rawText)}catch{};const result=await authClient.getSession();console.log('[PLASTQUEST auth diagnostics]',{config,statusEndpoint:rawRes.status,rawData,rawText:rawData?undefined:rawText,result});if(result?.data?.user||rawData?.user){const activeUser=result?.data?.user||rawData.user;setMessage('✅ Signed in as '+(activeUser.email||activeUser.name||'PLASTQUEST member'));setIsError(false)}else{const missing=[!config.databaseConfigured?'D1 database':null,!config.secretConfigured?'BETTER_AUTH_SECRET':null,!config.googleConfigured?'Google OAuth Client ID/Secret':null].filter(Boolean);setMessage('No active session. Session endpoint HTTP '+rawRes.status+'. '+(rawData?.error||rawData?.message||rawText.slice(0,180)||'Empty response')+'. '+(missing.length?'Missing: '+missing.join(', '):'Server settings appear configured')+'. Cookies received: '+(config.cookiePresent?'YES ('+(config.cookieNames||[]).join(', ')+')':'NO')+'. Server session: '+(config.sessionFound?'FOUND':'NOT FOUND')+(config.sessionError?' Error: '+config.sessionError:'')+'. Origin: '+config.requestOrigin+'. Auth URL: '+config.canonicalAuthUrl+'.');setIsError(true)}}catch(e){setMessage(e instanceof Error?e.message:'Session check failed');setIsError(true)}finally{setBusy(false)}};
 const googleLogin=async()=>{setBusy(true);setMessage('Connecting to Google…');setIsError(false);try{const result=await authClient.signIn.social({provider:'google',callbackURL:window.location.origin});if(result?.error){setMessage('Google OAuth error: '+(result.error.message||'Sign-in failed'));setIsError(true)}else if(result?.data?.url){window.location.assign(result.data.url)}}catch(e){setMessage(e instanceof Error?e.message:'Google sign-in failed');setIsError(true)}finally{setBusy(false)}};
 const logout=async()=>{setBusy(true);try{await authClient.signOut();setMessage('Signed out.');setSyncStatus('idle')}catch{setMessage('Sign-out failed.');setIsError(true)}finally{setBusy(false)}};
 const cloudGet=async()=>{const res=await fetch('/api/progress',{credentials:'include'});if(!res.ok)throw new Error(res.status===401?'Please sign in again.':'Cloud progress request failed.');return await res.json()};
 useEffect(()=>{if(!user?.id)return;let cancelled=false;(async()=>{try{const data=await cloudGet();if(!cancelled&&data.synced&&data.progress?.progress){restoreLessonReviews(data.progress.progress);restoreLessonProgress(data.progress.progress);onRestore(data.progress.progress);setSyncStatus('synced');setMessage('Account progress loaded from cloud.');setIsError(false)}}catch(e){if(!cancelled){setSyncStatus('error');setMessage(e instanceof Error?e.message:'Cloud restore failed');setIsError(true)}}})();return()=>{cancelled=true}},[user?.id]);
 const sync=async()=>{setBusy(true);setSyncStatus('pending');setMessage('');try{
  let combined:LocalProgress|undefined;
  let synced=false;
  for(let attempt=0;attempt<3;attempt++){
   const current=await cloudGet();
   combined=mergeProgress(localProgress,current.synced&&current.progress?.progress?current.progress.progress:{});
   const payload={schemaVersion:1,snapshotId:crypto.randomUUID?.()||('pq-'+Date.now()+'-'+Math.random().toString(36).slice(2)),updatedAt:new Date().toISOString(),baseSnapshotId:current.synced?current.snapshot?.id||null:null,progress:combined};
   const res=await fetch('/api/progress/sync',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
   const body=await res.json();
   if(res.status===409&&attempt<2)continue;
   if(!res.ok)throw new Error(body.error||'Sync failed');
   synced=true;break;
  }
  if(!synced||!combined)throw new Error('Sync changed on another device repeatedly. Please retry.');
  restoreLessonReviews(combined);restoreLessonProgress(combined);onRestore(combined);setSyncStatus('synced');setMessage('Lesson progress and spaced reviews synced safely across devices.');setIsError(false);
 }catch(e){setSyncStatus('error');setMessage(e instanceof Error?e.message:'Sync failed.');setIsError(true)}finally{setBusy(false)}};
 const restore=async()=>{setBusy(true);setMessage('');try{const data=await cloudGet();if(!data.synced||!data.progress?.progress){setMessage('No cloud snapshot exists yet. Use Sync Progress to create one.');return;}const combined=data.progress.progress;restoreLessonReviews(combined);onRestore(combined);setMessage('Cloud lesson progress and spaced reviews restored to this account/device.');setSyncStatus('synced');setIsError(false);}catch(e){setMessage(e instanceof Error?e.message:'Restore failed.');setSyncStatus('error');setIsError(true)}finally{setBusy(false)}};
 const deleteAccount=async()=>{
  if(deletePhrase!=='DELETE')return;
  setBusy(true);setMessage('');setIsError(false);
  try{
   const response=await fetch('/api/account',{method:'DELETE',credentials:'include'});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(result.error||'Account deletion failed.');
   try{
    const keys:string[]=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&(key.startsWith('plastquest-state:')||key.startsWith('plastquest-lesson-progress:')||key==='plastquest-spaced-review-v1'))keys.push(key);}
    keys.forEach(key=>localStorage.removeItem(key));
   }catch{}
   onRestore({done:[],completedTopics:[],xp:0,exams:{},aiOralHistory:[],flashcardProgress:{},studyProgress:{},masteryRecords:{},rewardLedger:[],earnedAchievementIds:[],completedQuestIds:[],lessonReviewQueue:[],lessonProgress:{}});onNameChange('');
   try{await authClient.signOut()}catch{}
   setDeleteConfirmOpen(false);setDeletePhrase('');setSyncStatus('idle');
   setMessage('Your account and linked PLASTQUEST records have been deleted.');setIsError(false);
  }catch(error){setMessage(error instanceof Error?error.message:'Account deletion failed.');setIsError(true)}
  finally{setBusy(false)}
 };

 return <><section className="account-card account-theme-card"><div><div className="eyebrow">PERSONAL PREFERENCE</div><h2>Appearance</h2><p>Choose light, dark or follow your device setting.</p></div><ThemeSwitcher/></section><div className="account-grid"><section className="account-card"><div className="eyebrow"><ShieldCheck size={14}/> SECURE ACCOUNT</div>
  {user?<><div className="account-user"><AvatarPreview value={accountAvatar} size={64}/><div><b>{accountDisplayName||user.name||'PLASTQUEST member'}</b><small>{user.email}</small></div></div><p>Your authenticated session is active. Cloud progress is scoped to your account.</p>{nameChangeAvailable?<div className="account-name-change"><label htmlFor="account-display-name">Display name · one-time change</label><div><input id="account-display-name" value={nameDraft} maxLength={40} onChange={e=>setNameDraft(e.target.value)} placeholder="Your display name"/><button type="button" className="secondary-action" disabled={nameChangeBusy||nameDraft.trim().length<2||nameDraft.trim()===accountDisplayName} onClick={async()=>{setNameChangeBusy(true);setMessage('');setIsError(false);try{const response=await fetch('/api/account/display-name',{method:'PATCH',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({displayName:nameDraft.trim()})});const result=await response.json();if(!response.ok)throw new Error(result.error||'Could not update display name');const updated=String(result.displayName||nameDraft.trim());setAccountDisplayName(updated);setNameDraft(updated);setNameChangeAvailable(false);onNameChange(updated);setMessage('Display name updated. Your one-time change has been used.')}catch(error){setMessage(error instanceof Error?error.message:'Could not update display name');setIsError(true)}finally{setNameChangeBusy(false)}}}>{nameChangeBusy?'Saving…':'Save name'}</button></div><small>You can change this once. This cannot be undone.</small></div>:<div className="account-name-change account-name-locked"><b>Display name locked</b><small>Your one-time name change has already been used.</small></div>}<div className="account-analytics-consent"><label><input type="checkbox" checked={analyticsConsent} disabled={!analyticsConsentLoaded||analyticsConsentBusy} onChange={e=>void updateAnalyticsConsent(e.target.checked)}/><span><b>Help improve PLASTQUEST</b><small>Optional. Allow anonymous, aggregate learning-usage statistics (such as completed topics and total XP) to help us improve the app. Your individual answers are not shown in analytics reports. You can turn this off at any time.</small></span></label></div><button className="account-primary" onClick={logout} disabled={busy}><LogOut size={14} style={{verticalAlign:'-2px',marginRight:7}}/>{busy?'Please wait…':'Sign out'}</button><button type="button" className="account-delete-trigger" onClick={()=>{setDeleteConfirmOpen(true);setDeletePhrase('')}} disabled={busy}><Trash2 size={14}/> Delete Account</button>{deleteConfirmOpen&&<div className="account-delete-confirm" role="group" aria-label="Confirm account deletion"><b>Delete your PLASTQUEST account permanently?</b><p>This removes your account, cloud learning progress, AI evaluation history and Pro entitlement records. This action cannot be undone. Your Apple subscription must be cancelled separately in Apple account settings.</p><label>Type DELETE to confirm<input value={deletePhrase} onChange={e=>setDeletePhrase(e.target.value)} autoComplete="off" /></label><div><button type="button" className="secondary-action" onClick={()=>{setDeleteConfirmOpen(false);setDeletePhrase('')}} disabled={busy}>Cancel</button><button type="button" className="account-delete-confirm-button" onClick={deleteAccount} disabled={busy||deletePhrase!=='DELETE'}>{busy?'Deleting…':'Permanently delete account'}</button></div></div>}</>
  :<><div className="account-tabs"><button className={mode==='signin'?'active':''} onClick={()=>{setMode('signin');setMessage('')}}>Sign in</button><button className={mode==='signup'?'active':''} onClick={()=>{setMode('signup');setMessage('')}}>Create account</button></div><form className="account-form" onSubmit={submit}>{mode==='signup'&&<input value={name} onChange={e=>{setName(e.target.value);onNameChange(e.target.value)}} placeholder="Display name" autoComplete="name"/>}<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" autoComplete="email"/><input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (min. 8 characters)" autoComplete={mode==='signup'?'new-password':'current-password'}/><button className="account-primary" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create account':'Sign in'}</button></form><div className="auth-actions" style={{display:"flex",flexDirection:"column",gap:12,width:"100%",marginTop:12}}><button type="button" className="account-primary google-signin" onClick={googleLogin} disabled={busy} style={{width:"100%",margin:0}}>Continue with Google</button><button type="button" className="secondary-action" onClick={verifySession} disabled={busy} style={{width:"100%",margin:0}}>Verify sign-in status</button></div><p className="account-auth-status"><b>Session status:</b> {sessionQuery.data?"Signed in. Your session is active.":"Not signed in. Use Google or email, then verify your session here."}</p></>}
  {mode==='signup'&&!user&&<div className="account-auth-status"><b>Start free with PLASTQUEST</b><br/>10 AI Mentor questions per day on Free. Upgrade to Pro for 300 daily questions, plus expanded AI Oral Exam and Evaluator allowances.</div>}
  {message&&<p className={'account-message '+(isError?'error':'success')}>{message}</p>}</section>
 <section className="account-card"><div className="eyebrow"><Cloud size={14}/> LOCAL PROGRESS</div><h2>Current journey</h2><p>Local save remains available offline. Sync merges records with the cloud snapshot.</p><div className="account-summary"><div><b>{xp}</b><small>Total XP</small></div><div><b>Level {level}</b><small>Current level</small></div><div><b>{attempts}</b><small>Boss attempts</small></div></div>
  {user&&<div className="cloud-actions"><button className="account-primary" disabled={busy} onClick={sync}><RefreshCw size={15} style={{verticalAlign:'-2px',marginRight:6}}/>{busy?'Working…':'Sync Progress'}</button><button className="secondary-action" disabled={busy} onClick={restore}><DownloadCloud size={15} style={{verticalAlign:'-2px',marginRight:6}}/>Merge Cloud Save</button><div className="sync-indicator">{syncStatus==='synced'?<><CheckCircle2 size={14}/> Synced</>:syncStatus==='pending'?<>Sync pending…</>:syncStatus==='error'?'Sync error':'Not synced yet'}</div></div>}
 </section></div>
 <section className="account-card account-legal-links"><div className="eyebrow">LEGAL & SAFETY</div><h2>Policies and notices</h2><div><button type="button" onClick={()=>setLegalDocument('privacy')}><ShieldCheck size={15}/> Privacy Policy</button><button type="button" onClick={()=>setLegalDocument('terms')}><FileText size={15}/> Terms of Use</button><button type="button" onClick={()=>setLegalDocument('medical')}><Stethoscope size={15}/> Medical Disclaimer</button></div></section>
 <LegalDocuments open={legalDocument} onClose={()=>setLegalDocument(null)}/>
 <section className="account-card account-roadmap"><div className="eyebrow">MEMBER EXPERIENCE</div><h2>Cloud progress v1</h2><div className="account-roadmap-item"><ShieldCheck size={18}/><div><b>Authentication & session protection</b><small>Better Auth session required for cloud endpoints</small></div></div><div className="account-roadmap-item"><Cloud size={18}/><div><b>Versioned snapshots</b><small>Snapshot idempotency · account-scoped D1 storage · merge-on-sync</small></div></div><div className="account-roadmap-item"><UserRound size={18}/><div><b>Membership tiers</b><small>Entitlements and payment integration remain future work</small></div></div><p className="account-message">Cloud snapshots are backups of the current client progression model. Server-authoritative XP event validation will be a later hardening step.</p></section></>;
}
