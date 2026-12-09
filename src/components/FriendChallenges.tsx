import {useEffect,useState} from 'react';
import {Swords,RefreshCw,Users,CheckCircle2,Clock,Send,Trophy,Play} from 'lucide-react';

type Props={onStartCase?:(caseId:string,challengeId:string)=>void};
type Friend={user_id:string;display_name:string};
type BossWorld={id:string;name:string;emoji:string;questionCount:number;description:string};
type Challenge={id:string;challenger_id:string;challenged_id:string;challenge_type:'case'|'boss';title:string;case_id:string|null;status:string;expires_at:string;challenger_score:number|null;challenger_max:number|null;challenged_score:number|null;challenged_max:number|null;challenger_name:string;challenged_name:string;is_incoming:number};

const ERROR_MESSAGES:Record<string,string>={
  challenge_not_found:'This challenge is no longer available. Refresh the list and try again.',
  cannot_accept:'This invitation can no longer be accepted.',
  challenge_expired:'This challenge has expired.',
  challenge_not_active:'This challenge is no longer active.',
  challenge_attempt_not_found_or_expired:'Your exam session has expired. Please start the challenge again.',
  attempt_already_submitted:'Your score has already been submitted.',
  score_already_submitted:'Your score has already been submitted.',
  friendship_required:'You can only challenge an accepted friend.',
  member_blocked:'This challenge is unavailable.',
  unsupported_or_unavailable_boss_world:'This topic is not currently available for challenges.',
  verified_boss_exam_required:'This challenge requires a supported verified Boss Exam.',
  invalid_json:'The request could not be processed. Please try again.',
  invalid_or_out_of_order_answer:'The answer could not be saved. Please continue from the current question.',
  answer_already_recorded:'This answer has already been saved.',
  no_recorded_answers:'Answer at least one question before submitting.',
  invalid_exam_answers:'The submitted answers are not valid. Please try again.',
  unknown_action:'This action is not available.'
};

async function readPayload(response:Response):Promise<any>{
  const raw=await response.text();
  if(!raw)return {};
  try{return JSON.parse(raw)}catch{return {}}
}
function safeError(payload:any,fallback:string):string{
  const code=typeof payload?.error==='string'?payload.error:'';
  return ERROR_MESSAGES[code]||fallback;
}

export default function FriendChallenges({onStartCase}:Props){
 const [friends,setFriends]=useState<Friend[]>([]);const [items,setItems]=useState<Challenge[]>([]);const [worlds,setWorlds]=useState<BossWorld[]>([]);const [target,setTarget]=useState('');const [title,setTitle]=useState('Boss Exam challenge');const [worldId,setWorldId]=useState('');const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');
 const load=async()=>{
  setBusy(true);
  try{
   const [f,c,w]=await Promise.all([fetch('/api/challenges/friends',{credentials:'include'}),fetch('/api/challenges',{credentials:'include'}),fetch('/api/challenges/worlds',{credentials:'include'})]);
   const [fj,cj,wj]=await Promise.all([readPayload(f),readPayload(c),readPayload(w)]);
   if(!f.ok||!c.ok||!w.ok)throw new Error('Challenges could not be loaded. Please refresh and try again.');
   const nextFriends=Array.isArray(fj.friends)?fj.friends:[];const nextChallenges=Array.isArray(cj.challenges)?cj.challenges:[];const available=(Array.isArray(wj.worlds)?wj.worlds:[]) as BossWorld[];
   setFriends(nextFriends);setItems(nextChallenges);setWorlds(available);
   if(!worldId&&available.some(x=>x.questionCount>0))setWorldId(available.find(x=>x.questionCount>0)!.id);
   setMessage('');
  }catch{setMessage('Challenges could not be loaded. Check your connection and try again.')}
  finally{setBusy(false)}
 };
 useEffect(()=>{void load()},[]);
 const act=async(id:string,action:string,body?:unknown)=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch('/api/challenges/'+encodeURIComponent(id)+'/'+action,{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})});
   const j=await readPayload(r);
   if(!r.ok){setMessage(safeError(j,'We could not complete that action. Please try again.'));return}
   setMessage(action==='accept'?'Challenge accepted!':action==='submit'?'Score submitted!':'Done');
   await load();
  }catch{setMessage('Connection problem. Please try again.')}
  finally{setBusy(false)}
 };
 const create=async()=>{
  if(!target||title.trim().length<3)return;
  setBusy(true);setMessage('');
  try{
   const r=await fetch('/api/challenges',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({friendUserId:target,challengeType:'boss',title:title.trim(),worldId})});
   const j=await readPayload(r);
   if(!r.ok){setMessage(safeError(j,'We could not send the invitation. Please try again.'));return}
   setMessage('Challenge invitation sent!');setTarget('');await load();
  }catch{setMessage('Connection problem. Please try again.')}
  finally{setBusy(false)}
 };
 const pct=(s:number|null,m:number|null)=>s===null||!m?'—':Math.round(s/m*100)+'%';
 return <div className="page friend-challenges"><section className="curriculum-intro"><div className="eyebrow"><Swords size={14}/> SOCIAL COMPETITION</div><h1>Friend Challenges</h1><p>Challenge a friend to a verified Boss Exam. The server checks your submitted answers and calculates the score.</p></section>
 <section className="challenge-create"><h2><Send size={17}/> Send a verified challenge</h2><div className="challenge-form"><label>Friend<select value={target} onChange={e=>setTarget(e.target.value)}><option value="">Select friend</option>{friends.map(f=><option key={f.user_id} value={f.user_id}>{f.display_name}</option>)}</select></label><label>Challenge type<input value="Verified Boss Exam" readOnly/></label><label>Challenge title<input value={title} onChange={e=>setTitle(e.target.value)} maxLength={100}/></label><label>Boss Exam topic<select value={worldId} onChange={e=>setWorldId(e.target.value)}><option value="">Choose a topic</option>{worlds.map(w=><option key={w.id} value={w.id} disabled={w.questionCount===0}>{w.emoji} {w.name} · {w.questionCount} reviewed questions{w.questionCount===0?' · Coming soon':''}</option>)}</select></label><button className="complete-topic" disabled={busy||!target||!worldId||!worlds.some(w=>w.id===worldId&&w.questionCount>0)||title.trim().length<3} onClick={()=>void create()}>Send invitation</button></div>{friends.length===0&&<small>Make friends from the Leaderboard first. Challenges require accepted friendship.</small>}</section>
 <section className="challenge-list-section"><header><h2>Your challenges</h2><button className="secondary-action" onClick={()=>void load()} disabled={busy}><RefreshCw size={15}/> Refresh</button></header>{busy&&items.length===0?<div className="exam-empty">Loading…</div>:items.length===0?<div className="exam-empty">No challenges yet. Invite a friend to start competing.</div>:<div className="challenge-list">{items.map(c=>{const mine=c.challenger_score!==null;const theirs=c.challenged_score!==null;return <article className="challenge-card" key={c.id}><div className="challenge-card-top"><span className={'challenge-status status-'+c.status}>{c.status}</span><span>{c.challenge_type==='boss'?'🏆 Boss Exam':'🩺 Clinical Case'}</span></div><h3>{c.title}</h3>{c.case_id?.startsWith('boss-world:')&&<small>{worlds.find(w=>w.id===c.case_id!.slice('boss-world:'.length))?.name||'Boss Exam'} · reviewed question pool</small>}<p className="challenge-versus">{c.challenger_name} <b>VS</b> {c.challenged_name}</p><small><Clock size={13}/> Expires {new Date(c.expires_at).toLocaleDateString()}</small>{c.status==='pending'&&c.is_incoming===1&&<button className="complete-topic" disabled={busy} onClick={()=>void act(c.id,'accept')}>Accept challenge</button>}{c.status==='active'&&c.case_id&&onStartCase&&(c.case_id.startsWith('boss-world:')||['facial-trauma','panfacial-trauma'].includes(c.case_id))&&<button className="complete-topic" onClick={()=>onStartCase(c.case_id!,c.id)}><Play size={15}/> Play assigned Boss Exam</button>}{c.status==='active'&&c.case_id&&!c.case_id.startsWith('boss-world:')&&!['facial-trauma','panfacial-trauma'].includes(c.case_id)&&<p className="challenge-message">This older challenge uses a case without verified scoring and cannot accept a competitive result.</p>}{(c.status==='completed'||mine||theirs)&&<div className="challenge-results"><div><span>{c.challenger_name}</span><b>{pct(c.challenger_score,c.challenger_max)}</b></div><div><span>{c.challenged_name}</span><b>{pct(c.challenged_score,c.challenged_max)}</b></div>{c.status==='active'&&<strong className="challenge-winner">Waiting for both scores</strong>}{c.status==='completed'&&<strong className="challenge-winner">{(c.challenger_score||0)/(c.challenger_max||1)===(c.challenged_score||0)/(c.challenged_max||1)?'🤝 Draw':'🏆 Winner: '+((c.challenger_score||0)/(c.challenger_max||1)>(c.challenged_score||0)/(c.challenged_max||1)?c.challenger_name:c.challenged_name)}</strong>}</div>}</article>})}</div>}{message&&<p className="challenge-message" role="status" aria-live="polite">{message}</p>}</section></div>
}
