import {useMemo} from 'react';
import {Activity,ArrowRight,BookOpen,Brain,Flame,Hand,HeartPulse,Microscope,Scissors,Shield,Target,TrendingUp} from 'lucide-react';
import './styles.board-readiness.css';
export type ReadinessState={
 completedTopics?:string[];studyProgress?:Record<string,{topic:string;completedStages:number[];mastery:number;attempts:number}>;
 flashcardProgress?:Record<string,{lastRating:'again'|'hard'|'good'|'easy';lastReviewedAt:string;repetitions:number}>;
 exams?:Record<string,{attempts:number;bestScore:number;maxScore:number;lastScore:number;weakPoints:{title:string;misses:number;mastered:boolean}[]}>;
 aiOralHistory?:{topic:string;score:number;maxScore:number;weakPoints:string[];rubricScores?:Record<string,number>}[];
 done?:string[];
};
type Category={id:string;name:string;keywords:string[];worlds:string[];icon:any};
const categories:Category[]=[
{id:'congenital',name:'Congenital',icon:Brain,worlds:['Head & Neck','Breast','Hand & Upper Extremity'],keywords:['cleft','craniosynostosis','congenital','microtia','hypospadias','pierre robin','craniofacial','tuberous breast','poland syndrome']},
{id:'trauma',name:'Trauma',icon:Shield,worlds:['Trauma & Emergency','Trauma'],keywords:['trauma','fracture','injury','degloving','mangled','open fracture','resuscitation','vascular injury','burn injury']},
{id:'burns',name:'Burns',icon:Flame,worlds:['Skin & Soft Tissue'],keywords:['burn','thermal injury','inhalation injury','scar contracture']},
{id:'hand',name:'Hand Surgery',icon:Hand,worlds:['Hand & Upper Extremity','Hand Surgery'],keywords:['hand','finger','tendon','brachial plexus','carpal','metacarp','phalan','dupuytren','nerve transfer','replantation']},
{id:'tumours',name:'Tumours',icon:Microscope,worlds:['Skin & Soft Tissue','Head & Neck'],keywords:['tumour','tumor','cancer','melanoma','sarcoma','oncology','neoplasm','basal cell','squamous cell','mass']},
{id:'reconstruction',name:'Reconstruction',icon:Scissors,worlds:['Foundations','Trunk & Lower Extremity','Head & Neck'],keywords:['reconstruction','flap','graft','microsurgery','wound','pressure sore','perineal','abdominal wall','chest wall','lower extremity','free tissue']},
{id:'aesthetic',name:'Aesthetic',icon:Activity,worlds:['Aesthetic Surgery'],keywords:['aesthetic','rhinoplasty','blepharoplasty','facelift','face lift','neck lift','liposuction','abdominoplasty','augmentation','mastopexy','neurotoxin','filler']},
{id:'breast',name:'Breast',icon:HeartPulse,worlds:['Breast'],keywords:['breast','gynecomastia','mammary','nipple','oncoplastic']}
];
function matches(category:Category,value:string){const v=value.toLowerCase();return category.worlds.some(w=>v.includes(w.toLowerCase()))||category.keywords.some(k=>v.includes(k));}
export type ReadinessResult={id:string;name:string;score:number|null;confidence:'Low confidence'|'Moderate confidence'|'High confidence'|'Insufficient data';samples:number;weakest:string;action:'Study Room'|'AI Oral Exam'|'Case Arena';sources:{study:number;flashcards:number;cases:number;boss:number;oral:number}};
export function calculateBoardReadiness(state:ReadinessState):ReadinessResult[]{
 const completed=state.completedTopics||[],study=Object.entries(state.studyProgress||{}),flash=Object.entries(state.flashcardProgress||{}),exam=Object.entries(state.exams||{}),oral=state.aiOralHistory||[],done=state.done||[];
 return categories.map(cat=>{
  const topicKeys=[...new Set([...completed,...study.map(([k])=>k)])].filter(k=>matches(cat,k));
  const studyVals=topicKeys.map(k=>{const rec=study.find(([key])=>key===k)?.[1];return rec?Math.min(100,Math.max(0,rec.mastery)):completed.includes(k)?100:0;});
  const flashVals=flash.filter(([id])=>matches(cat,id)).map(([,v])=>({score:v.lastRating==='easy'?100:v.lastRating==='good'?80:v.lastRating==='hard'?50:0,weight:1}));
  const caseIds=done.filter(id=>{const c=caseRegistryLite[id];return !!c&&matches(cat,c);});
  const bossVals=exam.filter(([id])=>matches(cat,id)).map(([,e])=>e.maxScore>0?Math.max(0,Math.min(100,e.bestScore/e.maxScore*100)):null).filter((v):v is number=>v!==null);
  const oralVals=oral.filter(r=>matches(cat,r.topic)).map(r=>r.maxScore>0?Math.max(0,Math.min(100,r.score/r.maxScore*100)):null).filter((v):v is number=>v!==null);
  const sources={study:studyVals.length,flashcards:flashVals.length,cases:caseIds.length,boss:bossVals.length,oral:oralVals.length};
  const values=[...studyVals,...flashVals.map(v=>v.score),...bossVals,...oralVals];
  const weighted=values.length?values.reduce((a,b)=>a+b,0)/values.length:null;
  const samples=values.length+caseIds.length;
  const score=samples<3?null:Math.round(weighted??0);
  const confidence:samples extends never?never: 'Insufficient data'|'Low confidence'|'Moderate confidence'|'High confidence'=samples<3?'Insufficient data':samples<6?'Low confidence':samples<12?'Moderate confidence':'High confidence';
  const weakestSource=[{n:'Study Room',count:studyVals.length,avg:studyVals.length?studyVals.reduce((a,b)=>a+b,0)/studyVals.length:101},{n:'Flashcards',count:flashVals.length,avg:flashVals.length?flashVals.reduce((a,b)=>a+b.score,0)/flashVals.length:101},{n:'Boss Arena',count:bossVals.length,avg:bossVals.length?bossVals.reduce((a,b)=>a+b,0)/bossVals.length:101},{n:'AI Oral Exam',count:oralVals.length,avg:oralVals.length?oralVals.reduce((a,b)=>a+b,0)/oralVals.length:101}].filter(x=>x.count>0).sort((a,b)=>a.avg-b.avg)[0];
  const weakOral=oral.filter(r=>matches(cat,r.topic)).flatMap(r=>r.weakPoints||[])[0];
  const weakStudy=topicKeys.find(k=>{const v=study.find(([key])=>key===k)?.[1];return !completed.includes(k)||((v?.mastery??100)<100);});
  const weakest=weakOral||weakStudy?.replace(/^study::/,'').replace(/::/g,' · ')||weakestSource?.n||cat.name+' fundamentals';
  const action:ReadinessResult['action']=weakestSource?.n==='AI Oral Exam'?'AI Oral Exam':weakestSource?.n==='Boss Arena'?'Case Arena':'Study Room';
  return {id:cat.id,name:cat.name,score,confidence,samples,weakest,action,sources};
 });
}
const caseRegistryLite:Record<string,string>={'trauma-humerus':'Trauma','trauma-ankle-3c':'Trauma','trauma-tibia-3c':'Trauma','trauma-leg-middle':'Trauma','trauma-leg-distal':'Trauma','hand-degloving':'Trauma Hand Surgery','hand-metacarpal':'Hand Surgery','hand-jersey':'Hand Surgery','hand-degloving-2':'Hand Surgery','facial-trauma':'Trauma','panfacial-trauma':'Trauma'};
export default function BoardReadinessMap({state,onNavigate}:{state:ReadinessState;onNavigate:(action:string,topic:string)=>void}){
 const results=useMemo(()=>calculateBoardReadiness(state),[state]);
 return <div className="page board-readiness-page"><header className="readiness-hero"><div className="readiness-eyebrow"><Target size={15}/> BOARD PREPARATION · PERFORMANCE MAP</div><h1>Board Readiness Map</h1><p>Eight domains. Evidence from your own learning and assessment history. No score is displayed when the available data is insufficient.</p><div className="readiness-summary"><strong>{results.filter(r=>r.score!==null).length}<small>/8</small></strong><span>domains with enough data to estimate readiness</span></div></header><section className="readiness-grid">{results.map(r=>{const cat=categories.find(c=>c.id===r.id)!;const Icon=cat.icon;return <article className="readiness-card" key={r.id}><div className="readiness-card-top"><span className="readiness-icon"><Icon size={19}/></span><span className={'readiness-confidence '+r.confidence.toLowerCase().replaceAll(' ','-')}>{r.confidence}</span></div><h2>{r.name}</h2><div className="readiness-score-row">{r.score===null?<strong className="readiness-no-score">—</strong>:<strong>{r.score}<small>%</small></strong>}<span>{r.score===null?'Not enough evidence':'Estimated readiness'}</span></div>{r.score!==null&&<div className="readiness-meter"><span style={{width:r.score+'%'}}/></div>}<div className="readiness-evidence"><span>{r.samples} performance signals</span><span>{r.sources.study} study · {r.sources.flashcards} recall · {r.sources.cases} cases · {r.sources.boss+r.sources.oral} exams</span></div><div className="readiness-weak"><small>PRIORITY TO IMPROVE</small><b>{r.weakest}</b></div><button onClick={()=>onNavigate(r.action,r.weakest)}><span>{r.action==='AI Oral Exam'?'Practice with AI':r.action==='Case Arena'?'Open clinical cases':'Study weakest topic'}</span><ArrowRight size={16}/></button></article>})}</section><p className="readiness-footnote">Readiness is an estimate from recorded activity, not a prediction of examination outcome. Categories with fewer than three recorded performance signals are shown without a percentage.</p></div>;
}
