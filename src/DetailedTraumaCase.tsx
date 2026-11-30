import {useState} from 'react';
import {ArrowLeft,BookOpen,ChevronRight,Mic,Pencil,HelpCircle,ClipboardList,Layers,ShieldAlert} from 'lucide-react';
import {detailedTraumaCases} from './data/detailedTraumaCases';
import {electricalBurnCase} from './data/electricalBurnCase';
import {additionalBurnHandCases} from './data/additionalBurnHandCases';
import {breastCases} from './data/breastCases';
import {congenitalCases} from './data/congenitalCases';
import {tumourCases} from './data/tumourCases';
import {handDegloving2} from './data/handDegloving2';
import {flexorTendonCase} from './data/flexorTendonCase';
import {digitalNerveCase} from './data/digitalNerveCase';
import {handArterialInjuryCase} from './data/handArterialInjuryCase';
import {extensorTendonCase} from './data/extensorTendonCase';
import {tendonTransferCase} from './data/tendonTransferCase';
import {ulnarClawCase} from './data/ulnarClawCase';
import {opponensplastyCase} from './data/opponensplastyCase';
import {combinedMedianUlnarCase} from './data/combinedMedianUlnarCase';
import {peripheralNerveRepairCase} from './data/peripheralNerveRepairCase';
import {brachialPlexusCase} from './data/brachialPlexusCase';
import {obstetricBrachialPlexusCase} from './data/obstetricBrachialPlexusCase';
import {facialPalsyCase} from './data/facialPalsyCase';
import {facialTraumaCase} from './data/facialTraumaCase';
import {panfacialTraumaCase} from './data/panfacialTraumaCase';
import {reconstructionCases} from './data/reconstructionCases';
import {aestheticCases} from './data/aestheticCases';
import {caseReviewLipCancerCases} from './data/caseReviewLipCancer';
import {cleftLipDeepCase} from './data/cleftLipDeep';
import PanfacialBossExam from './PanfacialBossExam';
import FacialTraumaBossExam from './FacialTraumaBossExam';
type RematchQuestion={title:string;question:string;options:string[];correct:number;feedback:string;source:string};
type ExamResult={score:number;maxScore:number;missed:RematchQuestion[]};
type Props={caseId:string;onBack:()=>void;onExamComplete?:(caseId:string,result:ExamResult)=>void};
export default function DetailedTraumaCase({caseId,onBack,onExamComplete}:Props){
 const d=detailedTraumaCases[caseId]||(caseId==='burn-electrical'?electricalBurnCase:additionalBurnHandCases[caseId]||breastCases[caseId]||congenitalCases[caseId]||tumourCases[caseId]||reconstructionCases[caseId]||aestheticCases[caseId]||(caseId==='hand-degloving-2'?handDegloving2:caseId==='hand-flexor-tendon'?flexorTendonCase:caseId==='hand-digital-nerve'?digitalNerveCase:caseId==='hand-arterial-injury'?handArterialInjuryCase:caseId==='hand-extensor-tendon'?extensorTendonCase:caseId==='hand-tendon-transfer'?tendonTransferCase:caseId==='hand-ulnar-claw'?ulnarClawCase:caseId==='hand-opponensplasty'?opponensplastyCase:caseId==='hand-combined-median-ulnar'?combinedMedianUlnarCase:caseId==='hand-peripheral-nerve-repair'?peripheralNerveRepairCase:caseId==='brachial-plexus-trauma'?brachialPlexusCase:caseId==='obstetric-brachial-plexus-palsy'?obstetricBrachialPlexusCase:caseId==='cleft-lip'?cleftLipDeepCase:caseId==='facial-palsy'?facialPalsyCase:caseId==='facial-trauma'?facialTraumaCase:caseId==='panfacial-trauma'?panfacialTraumaCase:undefined));const [tab,setTab]=useState('learn'),[section,setSection]=useState(0),[q,setQ]=useState(0),[show,setShow]=useState(false);
 if(!d)return <div className="page case-arena"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Case library</button><p>Detailed module unavailable.</p></div>;
 const s=d.sections[section];
 return <div className="page case-arena"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Case library</button><section className="case-workspace">
 <header className="case-workspace-head"><div><div className="eyebrow">SOURCE-SYNTHESISED FULL CASE · TRAUMA</div><h1>{d.title}</h1><p className="case-subtitle">{d.subtitle}</p></div><span className="case-number">DETAILED</span></header>
 <div className="case-photo-placeholder"><Layers size={30}/><strong>Case-specific image interpretation</strong><p>{d.imageDescription}</p><small>Clinical image asset is pending. This description is specific to the case and guides your systematic interpretation.</small></div>
 <nav className="module-tabs">{[['learn','Learn',BookOpen],['oral','Oral answer',Mic],['draw','Drawing',Pencil],['examiner','Examiner',HelpCircle],...(['panfacial-trauma','facial-trauma'].includes(caseId)?[['boss','Boss Exam',ShieldAlert]]:[]),['sources','Sources',ClipboardList]].map(([id,label,Icon]:any)=><button key={id} className={tab===id?'active':''} onClick={()=>{setTab(id);setShow(false)}}><Icon size={15}/>{label}</button>)}</nav>
 {tab==='learn'&&<><div className="module-section-nav">{d.sections.map((x,i)=><button key={i} className={i===section?'active':''} title={x.title} onClick={()=>setSection(i)}>{i+1}</button>)}</div><article className="module-content"><div className="eyebrow">CASE-SPECIFIC TEACHING · {section+1}/{d.sections.length}</div><h2>{s.title}</h2><ul className="learning-points">{s.keyPoints.map((x,i)=><li key={i}><ClipboardList size={15}/><span>{x}</span></li>)}</ul>{s.decision&&<div className="decision-note"><b>Decision principle</b><p>{s.decision}</p></div>}{s.oralPhrase&&<div className="oral-phrase"><b>Oral exam phrase</b><p>{s.oralPhrase}</p></div>}<div className="case-nav-actions">{section>0&&<button className="secondary-action" onClick={()=>setSection(section-1)}>Previous</button>}{section<d.sections.length-1?<button className="complete-topic" onClick={()=>setSection(section+1)}>Next <ChevronRight size={16}/></button>:<button className="complete-topic" onClick={()=>setTab('oral')}>Practice presentation <Mic size={16}/></button>}</div></article></>}
 {tab==='oral'&&<article className="module-content"><div className="eyebrow">MODEL · 5–6 MINUTE PRESENTATION</div><h2>Structured oral answer</h2>{d.modelAnswer.map((p,i)=><p className="model-paragraph" key={i}>{p}</p>)}<button className="complete-topic" onClick={()=>{setTab('examiner');setQ(0)}}>Defend your plan <ChevronRight size={16}/></button></article>}
 {tab==='draw'&&<article className="module-content"><div className="eyebrow">DRAWING EXERCISE</div><h2>Operative anatomy & plan</h2><ol className="drawing-steps">{d.drawingSteps.map((x,i)=><li key={i}>{x}</li>)}</ol><div className="decision-note"><b>Exam expectation</b><p>Draw clearly, label anatomy and demonstrate your decision-making sequence. Focus on a diagram that supports the oral answer.</p></div></article>}
 {tab==='examiner'&&<article className="module-content"><div className="eyebrow">EXAMINER MODE · {q+1}/{d.examinerQuestions.length}</div><h2>Challenge question</h2><div className="exam-question"><h3>{d.examinerQuestions[q].question}</h3><button className="reveal-answer" onClick={()=>setShow(!show)}>{show?'Hide model answer':'Reveal model answer'}</button>{show&&<div className="exam-answer"><b>Key answer</b><p>{d.examinerQuestions[q].answer}</p></div>}</div><div className="case-nav-actions">{q>0&&<button className="secondary-action" onClick={()=>{setQ(q-1);setShow(false)}}>Previous question</button>}{q<d.examinerQuestions.length-1?<button className="complete-topic" onClick={()=>{setQ(q+1);setShow(false)}}>Next question <ChevronRight size={16}/></button>:<button className="complete-topic" onClick={()=>setTab('sources')}>Review sources <ChevronRight size={16}/></button>}</div></article>}
 {tab==='boss'&&caseId==='panfacial-trauma'&&<PanfacialBossExam onComplete={(result)=>onExamComplete?.(caseId,result)}/>}
 {tab==='boss'&&caseId==='facial-trauma'&&<FacialTraumaBossExam onComplete={(result)=>onExamComplete?.(caseId,result)}/>}
 {tab==='sources'&&<article className="module-content"><div className="eyebrow">SOURCE SYNTHESIS & LIMITATIONS</div><h2>References used</h2><ul className="learning-points">{d.sourceNotes.map((x,i)=><li key={i}><ClipboardList size={15}/><span>{x}</span></li>)}</ul><div className="decision-note"><b>Transparency</b><p>The original case facts are retained when available. Teaching synthesis is labelled as synthesis; recommendations should be checked against current local protocols and the complete source text.</p></div></article>}
 </section></div>;
}
