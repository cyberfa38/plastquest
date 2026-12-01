import { useState } from 'react';
import { ChevronRight, Image, Stethoscope, ArrowLeft } from 'lucide-react';
import UniversalCase from './UniversalCase';
import GustiloCase from './GustiloCase';
import RadialHumerusCase from './RadialHumerusCase';
import DetailedTraumaCase from './DetailedTraumaCase';
import FacialTraumaBossExam from './FacialTraumaBossExam';
import PanfacialBossExam from './PanfacialBossExam';

import { cases, type CaseItem } from './data/caseCatalog';
type RematchQuestion={title:string;question:string;options:string[];correct:number;feedback:string;source:string};
type ExamResult={score:number;maxScore:number;missed:RematchQuestion[]};
type Props={onExamComplete?:(caseId:string,result:ExamResult)=>void;initialCaseId?:string;onChallengeScore?:(score:number,maxScore:number)=>void};
export default function CaseArena({onExamComplete,initialCaseId,onChallengeScore}:Props){
 const [selected,setSelected]=useState<CaseItem|null>(()=>cases.find(c=>c.id===initialCaseId)||null);const [filter,setFilter]=useState('All');
 const worlds=['All',...Array.from(new Set(cases.map(c=>c.world)))];
 const visible=cases.filter(c=>filter==='All'||c.world===filter);
 if(selected?.id==='trauma-ankle-3c')return <GustiloCase onBack={()=>setSelected(null)}/>;
 if(selected?.id==='trauma-humerus')return <RadialHumerusCase onBack={()=>setSelected(null)}/>;
 if(selected?.id==='facial-trauma')return <><button className="back-link" onClick={()=>setSelected(null)}><ArrowLeft size={16}/> Case Arena</button><FacialTraumaBossExam onComplete={result=>{onExamComplete?.('facial-trauma',result);onChallengeScore?.(result.score,result.maxScore)}}/></>;
 if(selected?.id==='panfacial-trauma')return <><button className="back-link" onClick={()=>setSelected(null)}><ArrowLeft size={16}/> Case Arena</button><PanfacialBossExam onComplete={result=>{onExamComplete?.('panfacial-trauma',result);onChallengeScore?.(result.score,result.maxScore)}}/></>;
 if(['trauma-tibia-3c','trauma-leg-middle','trauma-leg-distal','trauma-plantar-crush','hand-degloving','facial-trauma','panfacial-trauma','facial-trauma-nerve','hand-metacarpal','hand-jersey','nasal-amputation','burn-electrical','burn-hot-water','burn-hand-necrosis','burn-escharotomy','burn-scalp','breast-reduction','breast-radiation','breast-tubular','breast-gynecomastia','cleft-lip','syndactyly','giant-nevus','haemangioma-eye','poland','oral-scc','dfsp-back','melanoma','massive-weight-loss','abdominoplasty-fdl','sternum-defect','scalp-radiation','blepharoplasty','rhinoplasty','case-review-lip-cancer','hand-degloving-2','hand-flexor-tendon','hand-tendon-transfer','hand-combined-median-ulnar','hand-peripheral-nerve-repair','brachial-plexus-trauma','obstetric-brachial-plexus-palsy','hand-opponensplasty','hand-ulnar-claw','hand-extensor-tendon','hand-digital-nerve','hand-arterial-injury','facial-palsy'].includes(selected?.id||''))return <DetailedTraumaCase caseId={selected!.id} onBack={()=>setSelected(null)} onExamComplete={result=>{onExamComplete?.(selected!.id,result as ExamResult);onChallengeScore?.((result as ExamResult).score,(result as ExamResult).maxScore)}}/>;
 if(!selected)return <div className="page case-arena"><section className="curriculum-intro"><div className="eyebrow"><Stethoscope size={14}/> IMAGE-FIRST CLINICAL REASONING</div><h1>Case Arena</h1><p>Train your mind to build a complete clinical answer from the first image.</p></section><div className="case-filter">{worlds.map(w=><button className={filter===w?'active':''} key={w} onClick={()=>setFilter(w)}>{w}</button>)}</div><div className="case-grid">{visible.map(c=><button className="case-card" key={c.id} onClick={()=>{setSelected(c)}}><div className="case-card-top"><span>{c.world}</span><span className="case-image-icon"><Image size={16}/></span></div><h3>{c.title}</h3><p>{c.prompt}</p><div className="case-tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div><div className="case-card-bottom">Start case <ChevronRight size={15}/></div></button>)}</div></div>;
 return <UniversalCase selected={selected} onBack={()=>{setSelected(null)}} onChallengeScore={onChallengeScore}/>;
}