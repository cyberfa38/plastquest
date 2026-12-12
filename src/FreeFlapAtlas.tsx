import {useMemo,useState} from 'react';
import {useI18n} from './i18n';
import {Activity,ArrowLeft,ArrowRight,CheckCircle2,Filter,Flame,Search,Shuffle,Sparkles,Target,Zap} from 'lucide-react';
import {filterFreeFlaps,freeFlaps,type FlapRegion,type FlapSpec,type FlapTissue} from './data/freeFlapAtlas';
import {createFreeFlapDrills} from './engines/freeFlapDrillEngine';
import {mediaManifest} from './data/mediaManifest';
import MedicalFigure from './components/MedicalFigure';
import MathesNahaiDiagram from './components/MathesNahaiDiagram';
import TranslateButton from './components/TranslateButton';
import {errorHaptic,selectionHaptic,successHaptic} from './utils/haptics';
import './styles.free-flap-atlas.css';
type Props={signedIn?:boolean;onAward?:(xp:number,verification?:{verified:boolean;sessionId?:string})=>void};
const createSessionSeed=()=>`${Date.now()}-${Math.random().toString(36).slice(2)}`;
const regionLabels:Record<FlapRegion,string>={'Head & Neck':'flapAtlas.region.headNeck','Breast & Trunk':'flapAtlas.region.breastTrunk','Upper Limb':'flapAtlas.region.upperLimb','Lower Limb':'flapAtlas.region.lowerLimb'};
const tissueLabels:Record<FlapTissue,string>={Fasciocutaneous:'flapAtlas.tissue.fasciocutaneous',Muscle:'flapAtlas.tissue.muscle',Osteocutaneous:'flapAtlas.tissue.osteocutaneous'};

export default function FreeFlapAtlas({signedIn=false,onAward}:Props){
 const {t}=useI18n();
 const [drills,setDrills]=useState(()=>createFreeFlapDrills(freeFlaps,createSessionSeed()));
 const [query,setQuery]=useState('');const [region,setRegion]=useState('All');const [tissue,setTissue]=useState('All');const [mathes,setMathes]=useState('All');const [selected,setSelected]=useState('alt');const [drill,setDrill]=useState(false);const [index,setIndex]=useState(0);const [choice,setChoice]=useState<string|null>(null);const [streak,setStreak]=useState(0);const [answered,setAnswered]=useState(0);const [earned,setEarned]=useState(0);const [serverSessionId,setServerSessionId]=useState<string|null>(null);const [serverMode,setServerMode]=useState(false);const [serverFeedback,setServerFeedback]=useState<{correct:boolean;correctOptionId:string;explanation:string;awardedXP:number;duplicate:boolean;dailyCapReached:boolean;completed:boolean}|null>(null);const [submitting,setSubmitting]=useState(false);const [starting,setStarting]=useState(false);const [drillError,setDrillError]=useState<string|null>(null);
 const visible=useMemo(()=>filterFreeFlaps(freeFlaps,{query,region,tissue,mathes}),[query,region,tissue,mathes]);
 const flap=visible.find(f=>f.id===selected)||visible[0];const current=drills[index%drills.length];
 async function answer(optionId:string){
  if(choice!==null||submitting)return;
  if(serverMode&&serverSessionId){
   setSubmitting(true);setDrillError(null);
   try{
    const response=await fetch('/api/flap-drills/'+serverSessionId+'/answer',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({index,optionId})});
    const result=await response.json().catch(()=>({}));
    if(!response.ok){const messages:Record<string,string>={flap_drill_answer_too_fast:t('flapAtlas.error.tooFast'),flap_drill_session_expired:t('flapAtlas.error.sessionExpired'),flap_drill_answer_conflict:t('flapAtlas.error.answerConflict'),flap_drill_session_not_active:t('flapAtlas.error.sessionInactive')};setDrillError(messages[result.error]||result.error||t('flapAtlas.error.couldNotSubmit'));return;}
    const feedback={correct:!!result.correct,correctOptionId:String(result.correctOptionId||''),explanation:String(result.explanation||''),awardedXP:Math.max(0,Number(result.awardedXP)||0),duplicate:!!result.duplicate,dailyCapReached:!!result.dailyCapReached,completed:!!result.completed};
    setServerFeedback(feedback);setChoice(optionId);setAnswered(n=>n+1);
    onAward?.(feedback.awardedXP,{verified:true,sessionId:serverSessionId});
    if(feedback.correct){setStreak(n=>n+1);if(feedback.awardedXP>0)setEarned(n=>n+feedback.awardedXP);void successHaptic()}else{setStreak(0);void errorHaptic()}
   }catch{setDrillError(t('flapAtlas.error.networkVerified'));}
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
   setDrillError(result.error==='flap_drill_daily_limit'?t('flapAtlas.error.dailyLimit'):t('flapAtlas.error.verifiedUnavailable'));
  }catch{setDrillError(t('flapAtlas.error.networkOffline'));}
  finally{setStarting(false);}
 }
 function toggleDrill(){if(!drill){setDrill(true);void startNewDrill()}else{setDrill(false);setServerSessionId(null);setServerMode(false);setStarting(false)}setChoice(null);void selectionHaptic()}
 function restartDrill(){void startNewDrill();void selectionHaptic()}
 const revealedCorrectOptionId=serverFeedback?.correctOptionId||current?.correctOptionId;
 const revealedExplanation=serverFeedback?.explanation||current?.explanation||'';
 const summary=(f:FlapSpec)=>[`Pedicle: ${f.pedicle}`,`Minor pedicle: ${f.minorPedicle}`,`Diameter: ${f.diameter}`,`Length: ${f.length}`,`Indications: ${f.indications.join('; ')}`].join('\n');
 return <div className="page flap-atlas-page"><header className="flap-atlas-hero"><div className="flap-atlas-kicker"><Activity size={14}/> {t('flapAtlas.kicker')}</div><div className="flap-atlas-hero-row"><div><h1>{t('flapAtlas.title')}</h1><p>{t('flapAtlas.subtitle')}</p></div><button className={drill?'flap-secondary':'flap-primary'} onClick={toggleDrill}>{drill?<ArrowLeft size={16}/>:<Zap size={16}/>} {drill?t('flapAtlas.backToAtlas'):t('flapAtlas.startDrill')}</button></div><div className="flap-atlas-stats"><span><b>{freeFlaps.length}</b> {t('flapAtlas.flapFamilies')}</span><span><b>{earned}</b> {t('flapAtlas.xpEarned')}</span><span><b>{streak}</b> {t('flapAtlas.currentStreak')}</span></div></header>
 {drill?<section className="flap-drill-card"><div className="flap-section-kicker"><Target size={15}/> {t('flapAtlas.quickRecall')} · {t('flapAtlas.question')} {answered+1}<button className="flap-secondary" disabled={starting||submitting} onClick={restartDrill}><Shuffle size={14}/>{t('flapAtlas.restart')}</button></div><div className="flap-drill-progress"><span style={{width:`${(answered%drills.length+1)/drills.length*100}%`}}/></div><h2>{current.question}</h2><div className="flap-drill-options">{current.options.map((option,i)=><button key={option.id} disabled={choice!==null||submitting||starting} className={choice===option.id?(option.id===revealedCorrectOptionId?'correct':'incorrect'):choice!==null&&option.id===revealedCorrectOptionId?'correct':''} onClick={()=>void answer(option.id)}>{String.fromCharCode(65+i)}<span>{option.text}</span>{choice!==null&&option.id===revealedCorrectOptionId&&<CheckCircle2 size={17}/>}</button>)}</div>{starting&&<p className="flap-muted" role="status">{t('flapAtlas.preparing')}</p>}{submitting&&<p className="flap-muted" role="status">{t('flapAtlas.verifying')}</p>}{drillError&&<p className="flap-muted" role="alert">{drillError}</p>}{choice!==null&&<div className="flap-drill-feedback"><b>{serverFeedback?.correct?(serverFeedback.awardedXP>0?t('flapAtlas.correct')+' · +'+serverFeedback.awardedXP+' XP':serverFeedback.duplicate?t('flapAtlas.correctDailyClaimed'):serverFeedback.dailyCapReached?t('flapAtlas.correctDailyCap'):t('flapAtlas.correctNoXP')):choice===current.correctOptionId?t('flapAtlas.correct')+' · +10 XP':t('flapAtlas.reviewPoint')}</b><p>{revealedExplanation}</p>{serverFeedback?.completed?<button className="flap-primary" onClick={restartDrill}>{t('flapAtlas.startAnother')} <Shuffle size={16}/></button>:<button className="flap-primary" onClick={next}>{t('flapAtlas.nextQuestion')} <ArrowRight size={16}/></button>}</div>}</section>:<><section className="flap-filter-panel"><label className="flap-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('flapAtlas.searchPlaceholder')}/></label><div className="flap-filter-row"><label><span>{t('flapAtlas.region')}</span><select value={region} onChange={e=>setRegion(e.target.value)}><option value="All">{t('flapAtlas.all')}</option>{[{value:'Head & Neck',label:t('flapAtlas.region.headNeck')},{value:'Breast & Trunk',label:t('flapAtlas.region.breastTrunk')},{value:'Upper Limb',label:t('flapAtlas.region.upperLimb')},{value:'Lower Limb',label:t('flapAtlas.region.lowerLimb')}].map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select></label><label><span>{t('flapAtlas.tissue')}</span><select value={tissue} onChange={e=>setTissue(e.target.value)}><option value="All">{t('flapAtlas.all')}</option>{[{value:'Fasciocutaneous',label:t('flapAtlas.tissue.fasciocutaneous')},{value:'Muscle',label:t('flapAtlas.tissue.muscle')},{value:'Osteocutaneous',label:t('flapAtlas.tissue.osteocutaneous')}].map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select></label><label><span>{t('flapAtlas.mathesNahai')}</span><select value={mathes} onChange={e=>setMathes(e.target.value)}><option value="All">{t('flapAtlas.allTypes')}</option>{[1,2,3,4,5].map(v=><option key={v} value={String(v)}>{t('flapAtlas.type')} {v}</option>)}</select></label></div><div className="flap-result-count"><Filter size={13}/>{visible.length} {t('flapAtlas.flaps')}</div></section><div className="flap-atlas-layout"><aside className="flap-list">{visible.map(f=><button key={f.id} className={flap?.id===f.id?'active':''} onClick={()=>{setSelected(f.id);void selectionHaptic()}}><span>{f.short}</span><b>{f.name}</b><small>{f.types.map(type=>t(tissueLabels[type])).join(' · ')}</small></button>)}{!visible.length&&<p className="flap-empty">{t('flapAtlas.noMatches')}</p>}</aside>{flap&&<article className="flap-detail"><header className="flap-detail-heading"><div><div className="flap-section-kicker">{t('flapAtlas.profile')}</div><h2>{flap.name}</h2><div className="flap-tags">{flap.region.map(r=><span key={r}>{t(regionLabels[r])}</span>)}{flap.types.map(type=><span key={type}>{t(tissueLabels[type])}</span>)}</div></div><span className="flap-number">{String(freeFlaps.findIndex(x=>x.id===flap.id)+1).padStart(2,'0')}</span></header><div className="flap-spec-band"><div><small>{t('flapAtlas.dominantPedicle')}</small><b>{flap.pedicle}</b></div><div><small>{t('flapAtlas.secondaryPedicle')}</small><b>{flap.minorPedicle}</b></div><div><small>{t('flapAtlas.vesselDiameter')}</small><b>{flap.diameter}</b></div><div><small>{t('flapAtlas.pedicleLength')}</small><b>{flap.length}</b></div></div><MedicalFigure asset={flap.figureKey?mediaManifest[flap.figureKey]:undefined}/><div className="flap-detail-grid"><section className="flap-info-card"><h3>{t('flapAtlas.mathesPattern')}</h3>{flap.mathes?<><MathesNahaiDiagram type={flap.mathes}/></>:<p className="flap-muted">{t('flapAtlas.notApplicable')}</p>}</section><section className="flap-info-card"><h3>{t('flapAtlas.innervation')}</h3><div className="flap-info-row"><small>{t('flapAtlas.motor')}</small><p>{flap.motor}</p></div><div className="flap-info-row"><small>{t('flapAtlas.sensory')}</small><p>{flap.sensory}</p></div></section><section className="flap-info-card"><h3>{t('flapAtlas.indications')}</h3><ul>{flap.indications.map(x=><li key={x}>{x}</li>)}</ul></section><section className="flap-info-card"><h3>{t('flapAtlas.donorMorbidity')}</h3><ul>{flap.morbidity.map(x=><li key={x}>{x}</li>)}</ul></section><section className="flap-info-card flap-pearl-card"><h3><Sparkles size={16}/> {t('flapAtlas.boardPearls')}</h3><ul>{flap.pearls.map(x=><li key={x}>{x}</li>)}</ul></section></div><div className="flap-translate"><TranslateButton contentType="lesson" contentId={`free-flap-${flap.id}`} sourceText={summary(flap)}/></div></article>}</div></>}
 </div>;
}
