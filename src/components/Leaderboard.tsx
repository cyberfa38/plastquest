import { useEffect, useState } from 'react';
import { AvatarPreview, type AvatarConfig } from './AvatarBuilder';
import { Trophy, Users, Globe, CalendarDays, RefreshCw, UserPlus, Eye, EyeOff, ShieldAlert, Ban, X } from 'lucide-react';

type Entry = { rank: number; userId: string; displayName: string; avatar?: AvatarConfig|null; xp: number; isYou: boolean; isPro?: boolean };
type Board = { period: string; league?:League; season: { startsAt: string | null; endsAt: string | null }; you: { userId: string; xp: number; rank: number | null }; leaderboard: Entry[] };
type FriendRequest = { user_id: string; display_name: string; created_at: string };
type MemberResult = { userId:string; displayName:string; friendStatus:string };
type PublicProfile = {displayName:string;avatar:AvatarConfig|null;lifetimeXP:number;weeklyXP:number;monthlyXP:number;league:string;friendCount:number;completedChallenges:number;isYou:boolean;friendStatus:string;requestSent:boolean};
type League={name:string;icon:string;minXP:number;next:string|null;nextXP:number|null};
const LEAGUES:League[]=[{name:'Bronze',icon:'🥉',minXP:0,next:'Silver',nextXP:500},{name:'Silver',icon:'🥈',minXP:500,next:'Gold',nextXP:1500},{name:'Gold',icon:'🥇',minXP:1500,next:'Platinum',nextXP:3500},{name:'Platinum',icon:'💎',minXP:3500,next:'Diamond',nextXP:7500},{name:'Diamond',icon:'🏆',minXP:7500,next:'Master',nextXP:15000},{name:'Master',icon:'👑',minXP:15000,next:null,nextXP:null}];
function getLeague(xp:number){return [...LEAGUES].reverse().find(l=>xp>=l.minXP)||LEAGUES[0];}

export default function Leaderboard() {
  const [mode, setMode] = useState<'global' | 'friends' | 'season'>('season');
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');
  const [board, setBoard] = useState<Board | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [friendName, setFriendName] = useState('');
  const [friendMsg, setFriendMsg] = useState('');
  const [memberQuery,setMemberQuery]=useState('');
  const [members,setMembers]=useState<MemberResult[]>([]);
  const [memberLoading,setMemberLoading]=useState(false); 
  const [reportTarget,setReportTarget]=useState<Entry|null>(null); 
  const [reportReason,setReportReason]=useState('harassment'); 
  const [reportDetails,setReportDetails]=useState(''); 
  const [safetyMessage,setSafetyMessage]=useState(''); 
  const [safetyBusy,setSafetyBusy]=useState(false); 
  const [profileTarget,setProfileTarget]=useState<{userId:string;displayName:string}|null>(null); 
  const [profile,setProfile]=useState<PublicProfile|null>(null); 
  const [profileLoading,setProfileLoading]=useState(false);

  const load = async () => {
    setLoading(true); setError('');
    try {
      const endpoint = mode === 'global' ? '/api/ranking/global' : mode === 'friends' ? '/api/ranking/friends' : `/api/ranking/season?period=${period}`;
      const response = await fetch(endpoint, { credentials: 'include' });
      const contentType = response.headers.get('content-type') || '';
      const responseText = await response.text();
      let data: any;
      try {
        if (!contentType.toLowerCase().includes('application/json')) throw new Error('non_json_response');
        data = JSON.parse(responseText);
      } catch {
        const detail = response.status === 404
          ? 'Ranking service endpoint was not found (404).'
          : response.status >= 500
            ? 'Ranking service is temporarily unavailable. Please try again.'
            : 'Ranking service returned an invalid response.';
        throw new Error(detail);
      }
      if (!response.ok) throw new Error(data.error === 'unauthorized' ? 'Sign in to view your ranking.' : data.error || 'Ranking request failed');
      setBoard(data);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load leaderboard'); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [mode, period]);
  useEffect(() => {
    void fetch('/api/ranking/friends/requests', { credentials: 'include' })
      .then(r => r.json()).then(d => setRequests(d.requests || [])).catch(() => {});
    const pending = localStorage.getItem('plastquest-ranking-opt-in-pending');
    if (pending) {
      void fetch('/api/ranking/visibility', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ public: pending === 'join' }) })
        .then(r => { if (r.ok) { localStorage.removeItem('plastquest-ranking-opt-in-pending'); setVisible(pending === 'join'); } })
        .catch(() => {});
    } else {
      void fetch('/api/ranking/visibility', { credentials: 'include' })
        .then(r => r.json()).then(d => setVisible(!!d.public)).catch(() => {});
    }
  }, []);

  const toggleVisibility = async () => {
    try {
      const response = await fetch('/api/ranking/visibility', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ public: !visible }) });
      if (!response.ok) throw new Error();
      setVisible(!visible);
    } catch { setFriendMsg('Could not update ranking visibility.'); }
  };
  const requestFriendName = async (name:string):Promise<string> => {
    setFriendMsg('');
    try {
      const response = await fetch('/api/ranking/friends/request', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ displayName: name }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setFriendMsg(data.status === 'accepted' ? 'Friend request accepted!' : 'Request sent.');
      setFriendName('');
      setMembers(prev=>prev.map(m=>m.displayName===name?{...m,friendStatus:data.status==='accepted'?'accepted':'pending'}:m));
      if (mode === 'friends') void load();
      return data.status||'pending';
    } catch (e) { setFriendMsg(e instanceof Error ? e.message : 'Request failed'); return 'none'; }
  };
  const addFriend = async () => requestFriendName(friendName);
  const searchMembers=async (q:string)=>{
    setMemberQuery(q); if(q.trim().length<2){setMembers([]);return;}
    setMemberLoading(true);
    try{const res=await fetch('/api/ranking/members?q='+encodeURIComponent(q.trim()),{credentials:'include'});const data=await res.json();setMembers(data.members||[]);}
    catch{setMembers([]);}finally{setMemberLoading(false);}
  };
  const acceptFriend = async (userId: string) => {
    try {
      const response = await fetch('/api/ranking/friends/accept', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId }) });
      if (response.ok) { setRequests(prev => prev.filter(r => r.user_id !== userId)); setFriendMsg('Friend request accepted.'); if (mode === 'friends') void load(); }
    } catch { setFriendMsg('Could not accept request.'); }
  };

  const openProfile = async (target:{userId:string;displayName:string}) => {
    setProfileTarget(target);setProfile(null);setProfileLoading(true);
    try{const r=await fetch('/api/ranking/profile?userId='+encodeURIComponent(target.userId),{credentials:'include'});const d=await r.json();if(!r.ok)throw new Error(d.error||'Profile unavailable');setProfile(d.profile);}
    catch(e){setSafetyMessage(e instanceof Error?e.message:'Profile unavailable');setProfileTarget(null);}
    finally{setProfileLoading(false);}
  };
  const removeFriend = async () => {
    if(!profileTarget)return;
    setSafetyBusy(true);
    try{const r=await fetch('/api/ranking/friends/remove',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({userId:profileTarget.userId})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not remove friend');setProfile((p)=>p?{...p,friendStatus:'none',requestSent:false}:p);setSafetyMessage('Friend connection removed.');if(mode==='friends')void load();}
    catch(e){setSafetyMessage(e instanceof Error?e.message:'Could not remove friend');}finally{setSafetyBusy(false);}
  };
  const addProfileFriend = async () => {
    if(!profileTarget)return;
    const status=await requestFriendName(profileTarget.displayName);
    setProfile((p)=>p?{...p,friendStatus:status,requestSent:status==='pending'}:p);
  };

  const blockMember = async (entry:Entry) => {
    if(!window.confirm('Block '+entry.displayName+'? You will no longer see each other in rankings or member search.')) return;
    setSafetyBusy(true);setSafetyMessage('');
    try{
      const r=await fetch('/api/ranking/members/block',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({userId:entry.userId})});
      const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not block member');
      setSafetyMessage(entry.displayName+' has been blocked.');setMembers(prev=>prev.filter(m=>m.userId!==entry.userId));await load();
    }catch(e){setSafetyMessage(e instanceof Error?e.message:'Could not block member');}finally{setSafetyBusy(false);}
  };
  const submitReport = async () => {
    if(!reportTarget)return;setSafetyBusy(true);setSafetyMessage('');
    try{
      const r=await fetch('/api/ranking/members/report',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({userId:reportTarget.userId,reason:reportReason,details:reportDetails})});
      const d=await r.json();if(!r.ok)throw new Error(d.error==='report_limit_reached'?'Daily report limit reached.':d.error||'Could not submit report');
      setSafetyMessage('Report submitted privately. Thank you.');setReportTarget(null);setReportDetails('');
    }catch(e){setSafetyMessage(e instanceof Error?e.message:'Could not submit report');}finally{setSafetyBusy(false);}
  };

  const league=board?.league||getLeague(board?.you.xp||0);
  const leagueProgress=league.nextXP?Math.min(100,Math.max(0,((board?.you.xp||0)-league.minXP)/(league.nextXP-league.minXP)*100)):100;
  return <div className="page leaderboard-page">
    <section className="curriculum-intro"><div className="eyebrow"><Trophy size={14}/> COMPETITIVE PROGRESSION</div><h1>Leaderboard</h1><p>Compete through learning, recall, cases, oral practice and review. Seasonal XP resets; lifetime progression stays.</p></section>
    {requests.length>0&&<section className="friend-requests-highlight" aria-label="Incoming friend requests"><header><div><b>Friend requests</b><span>{requests.length} waiting for your response</span></div><span className="friend-request-count">{requests.length}</span></header><div className="friend-request-list">{requests.map(req=><article key={req.user_id}><div><strong>{req.display_name}</strong><small>Wants to connect with you</small></div><button className="complete-topic" onClick={()=>void acceptFriend(req.user_id)}><UserPlus size={14}/> Accept</button></article>)}</div></section>}
    <section className="ranking-hero"><div className="rank-emblem">🏅</div><div><div className="ranking-kicker">YOUR RANK</div><h2>{board?.you.rank ? `#${board.you.rank}` : 'Unranked'} · {(board?.you.xp || 0).toLocaleString()} XP</h2><p>{mode === 'global' ? 'Lifetime ranking' : mode === 'friends' ? 'Friends ranking' : period + ' season ranking'}</p></div><button className="secondary-action" onClick={() => void load()}><RefreshCw size={16}/></button></section>

    {mode==='season'&&<section className="league-card"><div className="league-icon">{league.icon}</div><div className="league-content"><small>{period==='weekly'?'WEEKLY LEAGUE':'SEASON LEAGUE'}</small><h2>{league.name} League</h2><p>{league.next?Math.max(0,(league.nextXP||0)-(board?.you.xp||0)).toLocaleString()+' XP to '+league.next:'Top league achieved!'}</p>{league.nextXP!==null&&<div className="league-progress"><span style={{width:leagueProgress+'%'}}/></div>}<small>{period==='weekly'?'League placement is based on this week’s XP. Resets every Monday at 00:00 UTC.':''}</small></div></section>}
    {mode==='season'&&<section className="season-rewards"><header><div><small>WEEKLY LEAGUE MILESTONES</small><h3>Unlock progression badges</h3></div><span>{board?.you.xp||0} XP</span></header><div className="reward-track">{LEAGUES.slice(1).map(r=><div className={'reward-node '+((board?.you.xp||0)>=r.minXP?'earned':'')} key={r.minXP}><span>{r.icon}</span><b>{r.name} Badge</b><small>{r.minXP.toLocaleString()} XP</small></div>)}</div></section>}
    <div className="ranking-controls"><button className={mode === 'season' ? 'active' : ''} onClick={() => setMode('season')}><CalendarDays size={15}/>Season</button><button className={mode === 'global' ? 'active' : ''} onClick={() => setMode('global')}><Globe size={15}/>Global</button><button className={mode === 'friends' ? 'active' : ''} onClick={() => setMode('friends')}><Users size={15}/>Friends</button>{mode === 'season' && <select value={period} onChange={e => setPeriod(e.target.value as 'weekly' | 'monthly')}><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select>}</div>
    {error ? <div className="exam-empty">{error}</div> : loading ? <div className="exam-empty">Loading rankings…</div> : <section className="ranking-list">{(board?.leaderboard || []).map(entry => <article className={'ranking-row ' + (entry.isYou ? 'ranking-you' : '')} key={entry.userId}><span className="ranking-position">{entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : entry.rank}</span><div className="ranking-person"><span className="ranking-avatar-wrap">{entry.avatar?<AvatarPreview value={entry.avatar} size={42}/>:<span className="ranking-avatar-fallback">{entry.displayName.slice(0,1).toUpperCase()}</span>}{entry.isPro&&<span className="ranking-pro-badge" title="Pro member">PRO</span>}</span><div><b>{entry.displayName}{entry.isYou ? ' (You)' : ''}</b><small>{entry.rank <= 3 ? 'Top competitor' : 'Ranked player'}</small></div></div><strong>{entry.xp.toLocaleString()} XP</strong>{!entry.isYou?<div className="ranking-safety-actions"><button className="secondary-action" title="View profile" aria-label={'View '+entry.displayName+' profile'} onClick={()=>void openProfile(entry)}><Users size={14}/></button><button className="secondary-action" title="Report member" aria-label={'Report '+entry.displayName} onClick={()=>{setReportTarget(entry);setReportReason('harassment');setReportDetails('');}}><ShieldAlert size={14}/></button><button className="secondary-action" title="Block member" aria-label={'Block '+entry.displayName} disabled={safetyBusy} onClick={()=>void blockMember(entry)}><Ban size={14}/></button></div>:<span className="ranking-safety-actions ranking-safety-placeholder" aria-hidden="true"/>}</article>)}</section>}
    {profileTarget&&<div className="pq-report-backdrop" role="presentation" onClick={e=>{if(e.target===e.currentTarget)setProfileTarget(null);}}><section className="pq-member-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="pq-member-profile-title"><header><div><small>PLASTQUEST MEMBER</small><h2 id="pq-member-profile-title">Surgeon profile</h2></div><button className="secondary-action" onClick={()=>setProfileTarget(null)} aria-label="Close"><X size={16}/></button></header>{profileLoading?<div className="exam-empty">Loading profile…</div>:profile&&<><div className="pq-member-profile-hero">{profile.avatar?<AvatarPreview value={profile.avatar} size={88}/>:<span className="ranking-avatar-fallback">{profile.displayName.slice(0,1).toUpperCase()}</span>}<div><h3>{profile.displayName}{profile.isYou?' (You)':''}</h3><span>{getLeague(profile.lifetimeXP).icon} {profile.league} League</span></div></div><div className="pq-member-profile-stats"><div><b>{profile.lifetimeXP.toLocaleString()}</b><small>Lifetime XP</small></div><div><b>{profile.weeklyXP.toLocaleString()}</b><small>Weekly XP</small></div><div><b>{profile.monthlyXP.toLocaleString()}</b><small>Monthly XP</small></div><div><b>{profile.friendCount}</b><small>Friends</small></div><div><b>{profile.completedChallenges}</b><small>Completed challenges</small></div></div>{!profile.isYou&&<footer>{profile.friendStatus==='accepted'?<><span className="pq-member-friend-state">✓ Friends</span><button className="secondary-action" disabled={safetyBusy} onClick={()=>void removeFriend()}>Remove friend</button></>:profile.requestSent?<span className="pq-member-friend-state">Request pending</span>:<button className="complete-topic" disabled={safetyBusy} onClick={()=>void addProfileFriend()}><UserPlus size={15}/> Add friend</button>}<button className="secondary-action" onClick={()=>{setReportTarget({rank:0,userId:profileTarget.userId,displayName:profile.displayName,xp:profile.lifetimeXP,isYou:false});setProfileTarget(null);setReportReason('harassment');setReportDetails('');}}><ShieldAlert size={14}/> Report</button><button className="secondary-action" disabled={safetyBusy} onClick={()=>{void blockMember({rank:0,userId:profileTarget.userId,displayName:profile.displayName,xp:profile.lifetimeXP,isYou:false});setProfileTarget(null);}}><Ban size={14}/> Block</button></footer>}</>}</section></div>}
    {reportTarget&&<div className="pq-report-backdrop" role="presentation" onClick={e=>{if(e.target===e.currentTarget)setReportTarget(null);}}><section className="pq-report-dialog" role="dialog" aria-modal="true" aria-labelledby="pq-report-title"><header><div><small>COMMUNITY SAFETY</small><h2 id="pq-report-title">Report {reportTarget.displayName}</h2></div><button className="secondary-action" onClick={()=>setReportTarget(null)} aria-label="Close"><X size={16}/></button></header><p>Your report is private. The reported member will not see who submitted it.</p><label>Reason<select value={reportReason} onChange={e=>setReportReason(e.target.value)}><option value="harassment">Harassment or bullying</option><option value="impersonation">Impersonation</option><option value="inappropriate_name">Inappropriate display name</option><option value="spam">Spam</option><option value="other">Other safety concern</option></select></label><label>Additional details (optional)<textarea value={reportDetails} onChange={e=>setReportDetails(e.target.value)} maxLength={500} rows={4} placeholder="Share relevant context…"/></label><footer><button className="secondary-action" onClick={()=>setReportTarget(null)}>Cancel</button><button className="complete-topic" disabled={safetyBusy} onClick={()=>void submitReport()}><ShieldAlert size={15}/> Submit report</button></footer></section></div>}
    {safetyMessage&&<div className="ranking-safety-message" role="status">{safetyMessage}<button onClick={()=>setSafetyMessage('')} aria-label="Dismiss"><X size={13}/></button></div>}
    <section className="ranking-note"><b>Friends & privacy</b><p>Your profile is private by default. If you opt in, your display name and learning XP appear in member rankings. You can opt out at any time.</p><button className="secondary-action" onClick={() => void toggleVisibility()}>{visible ? <Eye size={16}/> : <EyeOff size={16}/>} {visible ? 'Visible to members · opt out' : 'Private · join rankings'}</button><div className="member-discovery"><b>Find members</b><input placeholder="Search member name…" value={memberQuery} onChange={e=>void searchMembers(e.target.value)}/>{memberLoading&&<small>Searching…</small>}{members.map(m=><div className="member-result" key={m.userId}><button className="member-profile-link" onClick={()=>void openProfile(m)}>{m.displayName}</button>{m.friendStatus==='accepted'?<small>Friends</small>:m.friendStatus==='pending'?<small>Request pending</small>:<button className="secondary-action" onClick={()=>{void requestFriendName(m.displayName);}}>Add friend</button>}</div>)}{memberQuery.trim().length>=2&&!memberLoading&&!members.length&&<small>No members found.</small>}</div><div className="friend-add"><input placeholder="Exact display name" value={friendName} onChange={e => setFriendName(e.target.value)}/><button className="complete-topic" onClick={() => void addFriend()} disabled={!friendName.trim()}><UserPlus size={15}/> Add friend</button></div>{friendMsg && <small>{friendMsg}</small>}</section>
  </div>;
}
