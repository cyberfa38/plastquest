import { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, CreditCard, Crown, RefreshCw, Users, Zap, Search, ChevronLeft, ChevronRight, BarChart3 } from 'lucide-react';

type Member = { id:string; name:string; email:string; joinedAt:string; displayName:string|null; role:string|null; plan:string; membershipStatus:string; lastSignInAt:string|null };
type DirectoryPayload = { total:number; offset:number; limit:number; members:Member[] };
type MembershipOverviewPayload = {
  generatedAt:string; today:string; members:{total:number;free:number;pro:number};
  entitlements:Array<{status:string;count:number}>;
  aiUsage:Array<{feature:string;users:number;used:number;reserved:number}>;
  subscriptionEvents:{last7Days:number;unprocessed:number;latestReceivedAt:string|null;byType:Array<{event_type:string;count:number}>};
  issues:{proNotEntitled:number;expiredProPeriods:number}; billing:{providerConfigured:boolean};
  analytics:{optedInMembers:number;activeMembersLast7Days:number;completedTopics:number;xpEarned:number;bossExamAttempts:number};
};
const numberFormat=new Intl.NumberFormat();
const featureNames:Record<string,string>={ai_oral_exam:'AI Oral Exam',ai_evaluator:'AI Evaluator',ai_tutor:'AI Mentor'};
const dateFormat=(value:string|null)=>value?new Date(value.endsWith('Z')?value:value+'Z').toLocaleString():'—';

export default function AdminMembershipOverview(){
 const [data,setData]=useState<MembershipOverviewPayload|null>(null);
 const [directory,setDirectory]=useState<DirectoryPayload|null>(null);
 const [loading,setLoading]=useState(true);const [directoryLoading,setDirectoryLoading]=useState(true);
 const [error,setError]=useState('');const [directoryError,setDirectoryError]=useState('');
 const [search,setSearch]=useState('');const [appliedSearch,setAppliedSearch]=useState('');const [offset,setOffset]=useState(0);
 const load=useCallback(async()=>{setLoading(true);setError('');try{const r=await fetch('/api/admin/membership-overview',{credentials:'include',cache:'no-store'});const p=await r.json();if(!r.ok)throw new Error(p.error||'Membership overview could not be loaded.');setData(p as MembershipOverviewPayload);}catch(e){setError(e instanceof Error?e.message:'Membership overview could not be loaded.');}finally{setLoading(false);}},[]);
 const loadDirectory=useCallback(async()=>{setDirectoryLoading(true);setDirectoryError('');try{const params=new URLSearchParams({offset:String(offset)});if(appliedSearch)params.set('q',appliedSearch);const r=await fetch('/api/admin/members?'+params.toString(),{credentials:'include',cache:'no-store'});const p=await r.json();if(!r.ok)throw new Error(p.error||'Member directory could not be loaded.');setDirectory(p as DirectoryPayload);}catch(e){setDirectoryError(e instanceof Error?e.message:'Member directory could not be loaded.');}finally{setDirectoryLoading(false);}},[offset,appliedSearch]);
 useEffect(()=>{void load();},[load]);useEffect(()=>{void loadDirectory();},[loadDirectory]);
 const applySearch=(e:React.FormEvent)=>{e.preventDefault();setOffset(0);setAppliedSearch(search.trim());};
 if(loading&&!data)return <div className="exam-empty">Loading membership overview…</div>;
 if(error&&!data)return <div className="exam-empty" role="alert">{error}<button type="button" onClick={()=>void load()}>Retry</button></div>;
 if(!data)return null;
 return <div className="page translation-metrics-page membership-overview-page">
  <section className="curriculum-intro"><div className="eyebrow"><Users size={14}/> ADMIN CENTER · MEMBERSHIP</div><h1>User & Membership Overview</h1><p>Account directory, subscription health and consent-based product analytics. Personal account details are visible only to authorised administrators.</p></section>
  {error&&<div className="exam-empty" role="alert">{error}</div>}
  <div className="section-heading"><div><div className="eyebrow">ACCOUNT DISTRIBUTION</div><h2>Membership snapshot</h2></div><button type="button" onClick={()=>{void load();void loadDirectory();}} disabled={loading||directoryLoading}><RefreshCw size={15}/> Refresh</button></div>
  <section className="stats-grid translation-metrics-stats">
   <div className="stat-card"><div className="stat-label"><Users size={13}/> TOTAL MEMBERS</div><div className="stat-value">{numberFormat.format(data.members.total)}</div><small>Registered accounts</small></div>
   <div className="stat-card"><div className="stat-label"><Users size={13}/> FREE</div><div className="stat-value">{numberFormat.format(data.members.free)}</div><small>{data.members.total?Math.round(data.members.free/data.members.total*100):0}% of members</small></div>
   <div className="stat-card"><div className="stat-label"><Crown size={13}/> EFFECTIVE PRO</div><div className="stat-value">{numberFormat.format(data.members.pro)}</div><small>Active paid or entitled access</small></div>
   <div className="stat-card"><div className="stat-label"><CreditCard size={13}/> BILLING PROVIDER</div><div className="stat-value">{data.billing.providerConfigured?'Ready':'Not configured'}</div><small>RevenueCat webhook and entitlement configuration</small></div>
  </section>

  <section className="section-heading"><div><div className="eyebrow">MEMBER DIRECTORY</div><h2>Registered users</h2></div></section>
  <form className="admin-member-search" onSubmit={applySearch}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, display name or email" aria-label="Search members"/><button type="submit"><Search size={15}/> Search</button></form>
  {directoryError&&<div className="exam-empty" role="alert">{directoryError}</div>}
  {directoryLoading?<div className="exam-empty">Loading members…</div>:<div className="admin-member-list">
   {(directory?.members||[]).map(member=><article className="admin-member-card" key={member.id}>
    <div className="admin-member-identity"><span className="admin-member-avatar">{(member.displayName||member.name||'U').slice(0,1).toUpperCase()}</span><div><strong>{member.displayName||member.name||'PLASTQUEST member'}</strong><small>{member.email}</small></div></div>
    <div className="admin-member-meta"><span className={'admin-member-plan '+(member.plan==='pro'?'pro':'')}>{member.plan.toUpperCase()}</span><span>{member.membershipStatus.replace(/_/g,' ')}</span><span>Joined {dateFormat(member.joinedAt)}</span><span>Last sign-in {dateFormat(member.lastSignInAt)}</span>{member.role&&member.role!=='member'&&<span>{member.role}</span>}</div>
   </article>)}
   {!directory?.members.length&&<div className="exam-empty">No matching members found.</div>}
  </div>}
  <div className="admin-member-pagination"><span>{directory?numberFormat.format(directory.total)+' members · '+(directory.total?directory.offset+1:0)+'–'+Math.min(directory.offset+(directory.limit||50),directory.total):'—'}</span><div><button type="button" disabled={!directory||directory.offset===0||directoryLoading} onClick={()=>setOffset(Math.max(0,offset-50))}><ChevronLeft size={15}/> Previous</button><button type="button" disabled={!directory||directory.offset+directory.limit>=directory.total||directoryLoading} onClick={()=>setOffset(offset+50)}>Next <ChevronRight size={15}/></button></div></div>
  <p className="translation-metrics-note">The directory shows account details needed for support and membership administration. It does not expose passwords, session tokens, IP addresses or raw learning answers.</p>

  <section className="section-heading"><div><div className="eyebrow"><BarChart3 size={13}/> OPTIONAL PRODUCT ANALYTICS</div><h2>Learning engagement</h2></div></section>
  <p className="translation-metrics-note">Only accounts that actively enable “Help improve PLASTQUEST” in Account settings contribute to these aggregate figures. No individual learning history is shown here. Consent can be withdrawn at any time.</p>
  <section className="stats-grid translation-metrics-stats">
   <div className="stat-card"><div className="stat-label">OPTED-IN MEMBERS</div><div className="stat-value">{numberFormat.format(data.analytics.optedInMembers)}</div><small>Voluntary analytics participation</small></div>
   <div className="stat-card"><div className="stat-label">NEW SIGN-INS · 7 DAYS</div><div className="stat-value">{numberFormat.format(data.analytics.activeMembersLast7Days)}</div><small>Session created during the last 7 days</small></div>
   <div className="stat-card"><div className="stat-label">COMPLETED TOPICS</div><div className="stat-value">{numberFormat.format(data.analytics.completedTopics)}</div><small>Aggregate completed topics</small></div>
   <div className="stat-card"><div className="stat-label">XP EARNED</div><div className="stat-value">{numberFormat.format(data.analytics.xpEarned)}</div><small>Aggregate XP ledger total</small></div>
   <div className="stat-card"><div className="stat-label">BOSS EXAM ATTEMPTS</div><div className="stat-value">{numberFormat.format(data.analytics.bossExamAttempts)}</div><small>Aggregate attempts</small></div>
  </section>

  <section className="section-heading"><div><div className="eyebrow">ENTITLEMENT HEALTH</div><h2>Membership status</h2></div></section>
  <div className="membership-data-grid">{data.entitlements.map(item=><article className="membership-data-card" key={item.status}><span>{item.status.replace(/_/g,' ')}</span><strong>{numberFormat.format(item.count)}</strong></article>)}{data.entitlements.length===0&&<p className="exam-empty">No entitlement records yet.</p>}</div>
  <section className="section-heading"><div><div className="eyebrow">AI QUOTA CONSUMPTION · {data.today} UTC</div><h2>Daily AI usage</h2></div></section>
  <div className="membership-ai-grid">{data.aiUsage.map(item=><article className="membership-ai-card" key={item.feature}><header><Zap size={15}/><strong>{featureNames[item.feature]||item.feature}</strong></header><div className="membership-ai-stats"><div><strong>{numberFormat.format(item.users)}</strong><small>Active users</small></div><div><strong>{numberFormat.format(item.used)}</strong><small>Used today</small></div><div><strong>{numberFormat.format(item.reserved)}</strong><small>Reserved</small></div></div></article>)}</div>
  <section className="section-heading"><div><div className="eyebrow">SUBSCRIPTION EVENT PIPELINE</div><h2>RevenueCat events</h2></div></section>
  <section className="stats-grid translation-metrics-stats"><div className="stat-card"><div className="stat-label"><CreditCard size={13}/> EVENTS · 7 DAYS</div><div className="stat-value">{numberFormat.format(data.subscriptionEvents.last7Days)}</div><small>Webhook events received</small></div><div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> UNPROCESSED</div><div className="stat-value">{numberFormat.format(data.subscriptionEvents.unprocessed)}</div><small>Events awaiting processing</small></div></section>
  <div className="membership-data-grid">{data.subscriptionEvents.byType.map(item=><article className="membership-data-card" key={item.event_type}><span>{item.event_type.replace(/_/g,' ')}</span><strong>{numberFormat.format(item.count)}</strong></article>)}{data.subscriptionEvents.byType.length===0&&<p className="exam-empty">No recent subscription events.</p>}</div>
  <p className="translation-metrics-note">Latest webhook received: {dateFormat(data.subscriptionEvents.latestReceivedAt)}. Event payloads and app-user identifiers are excluded.</p>
  <section className="section-heading"><div><div className="eyebrow">DATA QUALITY</div><h2>Potential entitlement issues</h2></div></section>
  <section className="stats-grid translation-metrics-stats"><div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> PRO WITHOUT EFFECTIVE ACCESS</div><div className="stat-value">{numberFormat.format(data.issues.proNotEntitled)}</div><small>Pro records with inactive or invalid status</small></div><div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> EXPIRED PRO PERIODS</div><div className="stat-value">{numberFormat.format(data.issues.expiredProPeriods)}</div><small>Pro records past their period end</small></div></section>
  <p className="translation-metrics-note">Read-only administration. No plan changes, cancellations or account modifications are available here.</p>
 </div>;
}
