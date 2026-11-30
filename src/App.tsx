import { useEffect, useState } from 'react';
import { Activity, BookOpen, Brain, ChevronRight, Flame, House, Menu, Shield, Sparkles, Stethoscope, Target, Trophy, UserRound, Zap } from 'lucide-react';

const worlds = [
  {name:'Congenital',emoji:'🧬',color:'#8b7cf6',progress:12,topics:42,description:'Craniofacial, hand and genital anomalies'},
  {name:'Trauma',emoji:'🩹',color:'#f59e0b',progress:8,topics:38,description:'Facial, extremity and soft-tissue trauma'},
  {name:'Burns',emoji:'🔥',color:'#ef6b52',progress:0,topics:25,description:'Acute burn care and reconstruction'},
  {name:'Hand Surgery',emoji:'✋',color:'#4db6ac',progress:5,topics:44,description:'Anatomy, tendon, nerve and skeletal injury'},
  {name:'Tumours',emoji:'🔬',color:'#6ca5ff',progress:0,topics:36,description:'Skin cancer, sarcoma and reconstruction'},
  {name:'Reconstruction',emoji:'🧩',color:'#b38cf2',progress:0,topics:40,description:'Flaps, grafts and reconstructive planning'},
  {name:'Aesthetic',emoji:'✨',color:'#e78ab8',progress:0,topics:32,description:'Face, body and aesthetic principles'},
  {name:'Breast',emoji:'🫶',color:'#ff8d9e',progress:0,topics:34,description:'Oncoplastic, reconstruction and aesthetics'}
];
const quests = [
  {id:'learn',title:'Study a topic',desc:'Complete a focused learning session',xp:25,Icon:BookOpen},
  {id:'recall',title:'Active recall',desc:'Test your memory without notes',xp:25,Icon:Brain},
  {id:'case',title:'Clinical case',desc:'Build a diagnosis and treatment plan',xp:50,Icon:Stethoscope}
];
function loadState(){try{return JSON.parse(localStorage.getItem('plastquest-state')||'{}')}catch{return {}}}
export default function App(){
  const [state,setState]=useState(loadState);
  const [page,setPage]=useState('Dashboard');
  const [menu,setMenu]=useState(false);
  useEffect(()=>{localStorage.setItem('plastquest-state',JSON.stringify(state))},[state]);
  const done=state.done||[];
  const xp=state.xp||0;
  const level=Math.floor(xp/500)+1;
  const levelXp=xp%500;
  const complete=(id,points)=>{if(done.includes(id))return;setState({...state,done:[...done,id],xp:xp+points})};
  const nav=[['Dashboard',House],['Curriculum',BookOpen],['Study Room',Brain],['Case Arena',Target],['Examiner Mode',Shield],['My Progress',Trophy]];
  return <div className="app-shell">
    <aside className={menu?'sidebar open':'sidebar'}>
      <div className="brand"><div className="brand-mark"><Activity size={21}/></div><div><strong>PLASTQUEST</strong><small>PLASTIC SURGERY RPG</small></div></div>
      <div className="nav-label">YOUR TRAINING</div>
      {nav.map(([name,Icon])=><button key={name} className={'nav-item '+(page===name?'active':'')} onClick={()=>{setPage(name);setMenu(false)}}><Icon size={18}/><span>{name}</span>{name==='Case Arena'&&<span className="nav-badge">NEW</span>}</button>)}
      <div className="sidebar-bottom"><div className="mini-profile"><div className="avatar">F</div><div><b>Resident</b><small>Level {level} · {xp} XP</small></div><ChevronRight size={16}/></div><p className="sidebar-foot">Built for the pursuit of mastery.</p></div>
    </aside>
    <main className="main"><header className="topbar"><button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu size={20}/></button><div className="breadcrumb">PLASTQUEST <span>/</span> {page.toUpperCase()}</div><div className="top-actions"><div className="streak"><Flame size={17} color="#ff9b51"/><b>{state.streak||1}</b><span>day streak</span></div><button className="profile-button"><UserRound size={17}/></button></div></header>
    {page==='Dashboard'?<div className="page">
      <section className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> YOUR JOURNEY STARTS HERE</div><h1>Good evening, <span>Surgeon.</span></h1><p>Small deliberate steps. Exceptional surgical thinking.</p></div><div className="welcome-orb"><div className="orb-inner"><Stethoscope size={34}/><span>LEVEL {level}</span></div></div></section>
      <section className="stats-grid">
        <div className="stat-card"><div className="stat-icon purple"><Zap size={18}/></div><div className="stat-label">TOTAL XP</div><div className="stat-value">{xp.toLocaleString()}<small> XP</small></div><div className="stat-sub">Level {level} resident</div></div>
        <div className="stat-card"><div className="stat-icon orange"><Flame size={18}/></div><div className="stat-label">STREAK</div><div className="stat-value">{state.streak||1}<small> days</small></div><div className="stat-sub">Keep your momentum</div></div>
        <div className="stat-card"><div className="stat-icon blue"><Target size={18}/></div><div className="stat-label">MASTERY</div><div className="stat-value">0<small>%</small></div><div className="stat-sub">Across all worlds</div></div>
        <div className="stat-card"><div className="stat-icon green"><Trophy size={18}/></div><div className="stat-label">ACHIEVEMENTS</div><div className="stat-value">0<small> / 12</small></div><div className="stat-sub">First steps await</div></div>
      </section>
      <section className="level-card"><div className="level-row"><div><span className="level-pill">LEVEL {level}</span><strong>Resident</strong></div><span className="level-count">{levelXp} / 500 XP</span></div><div className="progress-track"><div className="progress-fill" style={{width:(levelXp/500*100)+'%'}}/></div><div className="level-bottom"><span>{500-levelXp} XP to next level</span><span>Chief Resident pathway</span></div></section>
      <div className="section-heading"><div><div className="eyebrow">DAILY OBJECTIVES</div><h2>Today's quests</h2></div><span className="quest-count">{done.length}/3 complete</span></div>
      <section className="quest-list">{quests.map(q=>{const Icon=q.Icon;const isDone=done.includes(q.id);return <div className={'quest-card '+(isDone?'completed':'')} key={q.id}><div className="quest-icon"><Icon size={19}/></div><div className="quest-content"><b>{q.title}</b><span>{q.desc}</span></div><div className="quest-xp"><Zap size={13}/>{q.xp} XP</div><button className="quest-action" onClick={()=>complete(q.id,q.xp)}>{isDone?'✓ Done':'Start'}</button></div>})}</section>
      <div className="section-heading worlds-heading"><div><div className="eyebrow">COMPETENCY MAP</div><h2>Your worlds</h2></div><button className="text-button" onClick={()=>setPage('Curriculum')}>View curriculum <ChevronRight size={16}/></button></div>
      <section className="world-grid">{worlds.map(w=><button className="world-card" key={w.name} onClick={()=>setPage('Curriculum')}><div className="world-top"><div className="world-emoji" style={{background:w.color+'20'}}>{w.emoji}</div><span className="world-percent">{w.progress}%</span></div><b>{w.name}</b><p>{w.description}</p><div className="world-progress"><div style={{width:w.progress+'%',background:w.color}}/></div><small>{Math.round(w.progress/100*w.topics)} / {w.topics} topics</small></button>)}</section>
      <footer>PLASTQUEST <span>·</span> Learn. Recall. Apply. Present. Defend.</footer>
    </div>:<div className="placeholder-page"><div className="placeholder-icon"><Activity size={30}/></div><div className="eyebrow">IN DEVELOPMENT</div><h1>{page}</h1><p>This module is on the PLASTQUEST roadmap. The foundation is being built first.</p><button onClick={()=>setPage('Dashboard')}>Back to dashboard</button></div>}
    </main>
  </div>
}