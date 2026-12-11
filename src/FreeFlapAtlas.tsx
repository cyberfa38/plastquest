import {useMemo,useState} from 'react';
import {Activity,ArrowLeft,ArrowRight,CheckCircle2,Filter,Flame,Search,Shuffle,Sparkles,Target,Zap} from 'lucide-react';
import {freeFlaps,type FlapSpec,type FlapTissue} from './data/freeFlapAtlas';
import {createFreeFlapDrills} from './engines/freeFlapDrillEngine';
import {mediaManifest} from './data/mediaManifest';
import MedicalFigure from './components/MedicalFigure';
import MathesNahaiDiagram from './components/MathesNahaiDiagram';
import TranslateButton from './components/TranslateButton';
import {errorHaptic,selectionHaptic,successHaptic} from './utils/haptics';
import './styles.free-flap-atlas.css';
type Props={signedIn?:boolean;onAward?:(xp:number,verification?:{verified:boolean;sessionId?:string})=>void};
const createSessionSeed=()=>`${Date.now()}-${Math.random().toString(36).slice(2)}`;

export default function FreeFlapAtlas({signedIn=false,onAward}:Props){
 const [drills,setDrills]=useState(()=>createFreeFlapDrills(freeFlaps,createSessionSeed()));
 const [query,setQuery]=useState('');const [region,setRegion]=useState('All');const [tissue,setTissue]=useState('All');const [mathes,setMathes]=useState('All');const [selected,setSelected]=useState('alt');const [drill,setDrill]=useState(false);const [index,setIndex]=useState(0);const [choice,setChoice]=useState<string|null>(null);const [streak,setStreak]=useState(0);const [answered,setAnswered]=useState(0);const [earned,setEarned]=useState(0);const [serverSessionId,setServerSessionId]=useState<string|null>(null);const [serverMode,setServerMode]=useState(false);const [serverFeedback,setServerFeedback]=useState<{correct:boolean;correctOptionId:string;explanation:string;awardedXP:number;duplicate:boolean;dailyCapReached:boolean;completed:boolean}|null>(null);const [submitting,setSubmitting]=useState(false);const [starting,setStarting]=useState(false);const [drillError,setDrillError]=useState<string|null>(null);
 const visible=useMemo(()=>freeFlaps.filter(f=>(!query||[f.name,f.short,...f.indications].join(' ').toLowerCase().includes(query.toLowerCase()))&&(region==='All'||f.region.includes(region as any))&&(tissue==='All'||f.types.includes(tissue as FlapTissue))&&(mathes==='All'||String(f.mathes||'')===mathes)),[query,region,tissue,mathes]);
 const flap=visible.find(f=>f.id===selected)||visible[0];const current=drills[index%drills.length];
 async function answer(optionId:string){
  if(choice!==null||submitting)return;
  if(serverMode&&serverSessionId){
   setSubmitting(true);setDrillError(null);
   try{
    const response=await fetch('/api/flap-drills/'+serverSessionId+'/answer',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({index,optionId})});
    const result=await response.json().catch(()=>({}));
    if(!response.ok){const messages:Record<string,string>={flap_drill_answer_too_fast:'Please wait two seconds before answering.',flap_drill_session_expired:'This drill session expired. Restart to continue.',flap_drill_answer_conflict:'This answer was already submitted. Restart the drill to continue.',flap_drill_session_not_active:'This drill is complete. Restart to practice again.'};setDrillError(messages[result.error]||result.error||'Could not submit your answer. Please try again.');return;}
    const feedback={correct:!!result.correct,correctOptionId:String(result.correctOptionId||''),explanation:String(result.explanation||''),awardedXP:Math.max(0,Number(result.awardedXP)||0),duplicate:!!result.duplicate,dailyCapReached:!!result.dailyCapReached,completed:!!result.completed};
    setServerFeedback(feedback);setChoice(optionId);setAnswered(n=>n+1);
    onAward?.(feedback.awardedXP,{verified:true,sessionId:serverSessionId});
    if(feedback.correct){setStreak(n=>n+1);if(feedback.awardedXP>0)setEarned(n=>n+feedback.awardedXP);void successHaptic()}else{setStreak(0);void errorHaptic()}
   }catch{setDrillError('Network unavailable. Your signed-in drill could not be verified. Retry this answer or restart in offline practice.');}
   finally{setSubmitting(false);}
   return;
  }
  setChoice(optionId);setAnswered(n=>n+1);
  if(optionId===current.correctOptionId){setStreak(n=>n+1);setEarned(n=>n+10);onAward?.(10,{verified:false});void successHaptic()}else{setStreak(0);void errorHaptic()}
 }
 function next(){setIndex(n=>n+1);setChoice(null);setServerFeedback(null);setDrillError(null);void selectionHaptic()}
 async function startNewDrill(){
  const local=createFreeFlapDrills(freeFlaps,createSessionSeed());
  setDrills(local);setIndex(0);setChoice(null);setAnswered(0);setStreak(0);setServerFeedback(null);setServerSessionId(null);setServerMode(false);setDrillError(null);
  if(!signedIn){setStarting(false);return;}
  setStarting(true);
  try{
   const response=await fetch('/api/flap-drills/start',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({})});
   const result=await response.json().catch(()=>({}));
   if(response.ok&&result.sessionId&&Array.isArray(result.questions)){setDrills(result.questions);setServerSessionId(String(result.sessionId));setServerMode(true);return;}
   setDrillError(result.error==='flap_drill_daily_limit'?'Daily verified drill-session limit reached. You can continue with offline practice.':'Verified drill unavailable. Continuing with offline practice; XP will not enter the leaderboard.');
  }catch{setDrillError('Network unavailable. Continuing with offline practice; XP will not enter the leaderboard.');}
  finally{setStarting(false);}
 }
 function toggleDrill(){if(!drill){setDrill(true);void startNewDrill()}else{setDrill(false);setServerSessionId(null);setServerMode(false);setStarting(false)}setChoice(null);void selectionHaptic()}
 function restartDrill(){void startNewDrill();void selectionHaptic()}
 const revealedCorrectOptionId=serverFeedback?.correctOptionId||current?.correctOptionId;
 const revealedExplanation=serverFeedback?.explanation||current?.explanation||'';
 const summary=(f:FlapSpec)=>[`Pedicle: ${f.pedicle}`,`Minor pedicle: ${f.minorPedicle}`,`Diameter: ${f.diameter}`,`Length: ${f.length}`,`Indications: ${f.indications.join('; ')}`].join('\n');
 return <div className="page flap-atlas-page"><header className="flap-atlas-hero"><div className="flap-atlas-kicker"><Activity size={14}/> MICROSURGERY · KNOWLEDGE ATLAS</div><div className="flap-atlas-hero-row"><div><h1>Free Flap Atlas</h1><p>Compare workhorse flaps, review vascular anatomy and train rapid clinical recall.</p></div><button className={drill?'flap-secondary':'flap-primary'} onClick={toggleDrill}>{drill?<ArrowLeft size={16}/>:<Zap size={16}/>} {drill?'Back to atlas':'Start Flap Drill'}</button></div><div className="flap-atlas-stats"><span><b>12</b> flap families</span><span><b>{earned}</b> XP earned</span><span><b>{streak}</b> current streak</span></div></header>
 {drill?<section className="flap-drill-card"><div className="flap-section-kicker"><Target size={15}/> QUICK RECALL · QUESTION {answered+1}<button className="flap-secondary" disabled={starting||submitting} onClick={restartDrill}><Shuffle size={14}/> Restart</button></div><div className="flap-drill-progress"><span style={{width:`${(answered%12+1)/12*100}%`}}/></div><h2>{current.question}</h2><div className="flap-drill-options">{current.options.map((option,i)=><button key={option.id} disabled={choice!==null||submitting||starting} className={choice===option.id?(option.id===revealedCorrectOptionId?'correct':'incorrect'):choice!==null&&option.id===revealedCorrectOptionId?'correct':''} onClick={()=>void answer(option.id)}>{String.fromCharCode(65+i)}<span>{option.text}</span>{choice!==null&&option.id===revealedCorrectOptionId&&<CheckCircle2 size={17}/>}</button>)}</div>{starting&&<p className="flap-muted" role="status">Preparing verified drill…</p>}{submitting&&<p className="flap-muted" role="status">Verifying answer…</p>}{drillError&&<p className="flap-muted" role="alert">{drillError}</p>}{choice!==null&&<div className="flap-drill-feedback"><b>{serverFeedback?.correct?(serverFeedback.awardedXP>0?'Correct · +'+serverFeedback.awardedXP+' XP':serverFeedback.duplicate?'Correct · Daily reward already claimed':serverFeedback.dailyCapReached?'Correct · Daily drill XP cap reached':'Correct · No XP awarded'):choice===current.correctOptionId?'Correct · +10 XP':'Review this point'}</b><p>{revealedExplanation}</p>{serverFeedback?.completed?<button className="flap-primary" onClick={restartDrill}>Start another drill <Shuffle size={16}/></button>:<button className="flap-primary" onClick={next}>Next question <ArrowRight size={16}/></button>}</div>}</section>:<><section className="flap-filter-panel"><label className="flap-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search flap, pedicle or indication…"/></label><div className="flap-filter-row"><label><span>Region</span><select value={region} onChange={e=>setRegion(e.target.value)}><option>All</option>{['Head & Neck','Breast & Trunk','Upper Limb','Lower Limb'].map(v=><option key={v}>{v}</option>)}</select></label><label><span>Tissue</span><select value={tissue} onChange={e=>setTissue(e.target.value)}><option>All</option>{['Fasciocutaneous','Muscle','Osteocutaneous'].map(v=><option key={v}>{v}</option>)}</select></label><label><span>Mathes–Nahai</span><select value={mathes} onChange={e=>setMathes(e.target.value)}><option value="All">All types</option>{[1,2,3,4,5].map(v=><option key={v} value={String(v)}>Type {v}</option>)}</select></label></div><div className="flap-result-count"><Filter size={13}/>{visible.length} flaps</div></section><div className="flap-atlas-layout"><aside className="flap-list">{visible.map(f=><button key={f.id} className={flap?.id===f.id?'active':''} onClick={()=>{setSelected(f.id);void selectionHaptic()}}><span>{f.short}</span><b>{f.name}</b><small>{f.types.join(' · ')}</small></button>)}{!visible.length&&<p className="flap-empty">No flaps match these filters.</p>}</aside>{flap&&<article className="flap-detail"><header className="flap-detail-heading"><div><div className="flap-section-kicker">FLAP PROFILE</div><h2>{flap.name}</h2><div className="flap-tags">{flap.region.map(r=><span key={r}>{r}</span>)}{flap.types.map(t=><span key={t}>{t}</span>)}</div></div><span className="flap-number">{String(freeFlaps.findIndex(x=>x.id===flap.id)+1).padStart(2,'0')}</span></header><div className="flap-spec-band"><div><small>DOMINANT PEDICLE</small><b>{flap.pedicle}</b></div><div><small>MINOR / SECONDARY PEDICLE</small><b>{flap.minorPedicle}</b></div><div><small>VESSEL DIAMETER</small><b>{flap.diameter}</b></div><div><small>PEDICLE LENGTH</small><b>{flap.length}</b></div></div><MedicalFigure asset={flap.figureKey?mediaManifest[flap.figureKey]:undefined}/><div className="flap-detail-grid"><section className="flap-info-card"><h3>Mathes–Nahai pattern</h3>{flap.mathes?<><MathesNahaiDiagram type={flap.mathes}/></>:<p className="flap-muted">Not applicable to this fasciocutaneous / osteocutaneous flap.</p>}</section><section className="flap-info-card"><h3>Innervation</h3><div className="flap-info-row"><small>Motor</small><p>{flap.motor}</p></div><div className="flap-info-row"><small>Sensory</small><p>{flap.sensory}</p></div></section><section className="flap-info-card"><h3>Ideal defects & indications</h3><ul>{flap.indications.map(x=><li key={x}>{x}</li>)}</ul></section><section className="flap-info-card"><h3>Donor-site morbidity</h3><ul>{flap.morbidity.map(x=><li key={x}>{x}</li>)}</ul></section><section className="flap-info-card flap-pearl-card"><h3><Sparkles size={16}/> Board pearls</h3><ul>{flap.pearls.map(x=><li key={x}>{x}</li>)}</ul></section></div><div className="flap-translate"><TranslateButton contentType="lesson" contentId={`free-flap-${flap.id}`} sourceText={summary(flap)}/></div></article>}</div></>}
 </div>;
}
