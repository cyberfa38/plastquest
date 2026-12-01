import { useEffect, useState } from 'react';
import { Trophy, Users, Globe, CalendarDays, RefreshCw, UserPlus, Eye, EyeOff } from 'lucide-react';

type Entry = { rank: number; userId: string; displayName: string; xp: number; isYou: boolean };
type Board = { period: string; season: { startsAt: string | null; endsAt: string | null }; you: { userId: string; xp: number; rank: number | null }; leaderboard: Entry[] };
type FriendRequest = { user_id: string; display_name: string; created_at: string };
type MemberResult = { userId:string; displayName:string; friendStatus:string };
type League = { name:string; icon:string; minXP:number; next:string|null; nextXP:number|null };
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

  const load = async () => {
    setLoading(true); setError('');
    try {
      const endpoint = mode === 'global' ? '/api/ranking/global' : mode === 'friends' ? '/api/ranking/friends' : `/api/ranking/season?period=${period}`;
      const response = await fetch(endpoint, { credentials: 'include' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error === 'unauthorized' ? 'Sign in to view your ranking.' : data.error || 'Ranking request failed');
      setBoard(data);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load leaderboard'); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [mode, period]);
  useEffect(() => {
    void fetch('/api/ranking/friends/requests', { credentials: 'include' })
      .then(r => r.json()).then(d => setRequests(d.requests || [])).catch(() => {});
    void fetch('/api/ranking/visibility', { credentials: 'include' })
      .then(r => r.json()).then(d => setVisible(!!d.public)).catch(() => {});
  }, []);

  const toggleVisibility = async () => {
    try {
      const response = await fetch('/api/ranking/visibility', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ public: !visible }) });
      if (!response.ok) throw new Error();
      setVisible(!visible);
    } catch { setFriendMsg('Could not update ranking visibility.'); }
  };
  const requestFriendName = async (name:string) => {
    setFriendMsg('');
    try {
      const response = await fetch('/api/ranking/friends/request', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ displayName: name }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setFriendMsg(data.status === 'accepted' ? 'Friend request accepted!' : 'Request sent.');
      setFriendName('');
      setMembers(prev=>prev.map(m=>m.displayName===name?{...m,friendStatus:data.status==='accepted'?'accepted':'pending'}:m));
      if (mode === 'friends') void load();
    } catch (e) { setFriendMsg(e instanceof Error ? e.message : 'Request failed'); }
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

    {mode==='season' && (()=>{const xp=board?.you.xp||0;const league=getLeague(xp);const progress=league.nextXP?Math.max(0,Math.min(100,((xp-league.minXP)/(league.nextXP-league.minXP))*100)):100;return <section className="league-card"><div className="league-icon">{league.icon}</div><div className="league-content"><small>YOUR SEASON LEAGUE</small><h2>{league.name} League</h2><p>{league.next?Math.max(0,league.nextXP!-xp).toLocaleString()+' XP to '+league.next:'Top league achieved!'}</p>{league.nextXP!==null&&<div className="league-progress"><span style={{width:progress+'%'}}/></div>}</div></section>})()}
    <section className="curriculum-intro"><div className="eyebrow"><Trophy size={14}/> COMPETITIVE PROGRESSION</div><h1>Leaderboard</h1><p>Compete through learning, recall, cases, oral practice and review. Seasonal XP resets; lifetime progression stays.</p></section>
    <section className="ranking-hero"><div className="rank-emblem">🏅</div><div><div className="ranking-kicker">YOUR RANK</div><h2>{board?.you.rank ? `#${board.you.rank}` : 'Unranked'} · {(board?.you.xp || 0).toLocaleString()} XP</h2><p>{mode === 'global' ? 'Lifetime ranking' : mode === 'friends' ? 'Friends ranking' : period + ' season ranking'}</p></div><button className="secondary-action" onClick={() => void load()}><RefreshCw size={16}/></button></section>
    {mode==='season'&&<section className="league-card"><div className="league-icon">{getLeague(board?.you.xp||0).icon}</div><div className="league-content"><small>YOUR SEASON LEAGUE</small><h2>{getLeague(board?.you.xp||0).name} League</h2><p>{getLeague(board?.you.xp||0).next?((getLeague(board?.you.xp||0).nextXP||0)-(board?.you.xp||0)).toLocaleString()+' XP to '+getLeague(board?.you.xp||0).next:'Top league achieved!'}</p>{getLeague(board?.you.xp||0).nextXP&&<div className="league-progress"><span style={{width:Math.min(100,Math.max(0,((board?.you.xp||0)-getLeague(board?.you.xp||0).minXP)/((getLeague(board?.you.xp||0).nextXP||1)-getLeague(board?.you.xp||0).minXP))*100))+'%'}}/></div>}</div></section>}
    {mode==='season'&&<section className="season-rewards"><header><div><small>SEASON MILESTONES</small><h3>Earn rewards through learning</h3></div><span>{board?.you.xp||0} XP</span></header><div className="reward-track">{[{xp:500,name:'Silver Badge',icon:'🥈'},{xp:1500,name:'Gold Badge',icon:'🥇'},{xp:3500,name:'Platinum Badge',icon:'💎'},{xp:7500,name:'Diamond Badge',icon:'🏆'},{xp:15000,name:'Master Badge',icon:'👑'}].map(r=><div className={'reward-node '+((board?.you.xp||0)>=r.xp?'earned':'')} key={r.xp}><span>{r.icon}</span><b>{r.name}</b><small>{r.xp.toLocaleString()} XP</small></div>)}</div></section>}
    <div className="ranking-controls"><button className={mode === 'season' ? 'active' : ''} onClick={() => setMode('season')}><CalendarDays size={15}/>Season</button><button className={mode === 'global' ? 'active' : ''} onClick={() => setMode('global')}><Globe size={15}/>Global</button><button className={mode === 'friends' ? 'active' : ''} onClick={() => setMode('friends')}><Users size={15}/>Friends</button>{mode === 'season' && <select value={period} onChange={e => setPeriod(e.target.value as 'weekly' | 'monthly')}><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select>}</div>
    {error ? <div className="exam-empty">{error}</div> : loading ? <div className="exam-empty">Loading rankings…</div> : <section className="ranking-list">{(board?.leaderboard || []).map(entry => <article className={'ranking-row ' + (entry.isYou ? 'ranking-you' : '')} key={entry.userId}><span className="ranking-position">{entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : entry.rank}</span><div className="ranking-person"><b>{entry.displayName}{entry.isYou ? ' (You)' : ''}</b><small>{entry.rank <= 3 ? 'Top competitor' : 'Ranked player'}</small></div><strong>{entry.xp.toLocaleString()} XP</strong></article>)}</section>}
    <section className="ranking-note"><b>Friends & privacy</b><p>Member rankings are visible by default. You can hide your name and XP from all rankings at any time.</p><button className="secondary-action" onClick={() => void toggleVisibility()}>{visible ? <Eye size={16}/> : <EyeOff size={16}/>} {visible ? 'Visible to members · hide me' : 'Hidden from rankings · show me'}</button><div className="member-discovery"><b>Find members</b><input placeholder="Search member name…" value={memberQuery} onChange={e=>void searchMembers(e.target.value)}/>{memberLoading&&<small>Searching…</small>}{members.map(m=><div className="member-result" key={m.userId}><span>{m.displayName}</span>{m.friendStatus==='accepted'?<small>Friends</small>:m.friendStatus==='pending'?<small>Request pending</small>:<button className="secondary-action" onClick={()=>{void requestFriendName(m.displayName);}}>Add friend</button>}</div>)}{memberQuery.trim().length>=2&&!memberLoading&&!members.length&&<small>No members found.</small>}</div><div className="friend-add"><input placeholder="Exact display name" value={friendName} onChange={e => setFriendName(e.target.value)}/><button className="complete-topic" onClick={() => void addFriend()} disabled={!friendName.trim()}><UserPlus size={15}/> Add friend</button></div>{friendMsg && <small>{friendMsg}</small>}{requests.length > 0 && <div className="friend-requests"><b>Incoming requests ({requests.length})</b>{requests.map(req => <div key={req.user_id}><span>{req.display_name}</span><button className="secondary-action" onClick={() => void acceptFriend(req.user_id)}>Accept</button></div>)}</div>}</section>
  </div>;
}
