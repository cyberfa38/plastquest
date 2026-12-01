import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, ShieldAlert, Lightbulb, Brain, LockKeyhole } from 'lucide-react';
import type { PlasticSurgeryLesson, LearnerLevel, LessonSection } from './lessonSchema';
import { learnerLevelLabels, lessonCompletionEligible } from './lessonSchema';

type Props={lesson:PlasticSurgeryLesson;onComplete?:()=>void;onExit?:()=>void};
const sectionIcon=(kind:LessonSection['kind'])=>kind==='clinical-pearl'?Lightbulb:kind==='pitfall'||kind==='complications'?ShieldAlert:kind==='recall'?Brain:BookOpen;
export default function LessonRenderer({lesson,onComplete,onExit}:Props){
 const [index,setIndex]=useState(0);const [level,setLevel]=useState<LearnerLevel>('core-resident');const [revealed,setRevealed]=useState(false);const [completed,setCompleted]=useState<string[]>([]);
 const section=lesson.sections[index];const Icon=sectionIcon(section.kind);const pct=Math.round((completed.length/lesson.sections.length)*100);
 const finish=()=>{if(!lessonCompletionEligible(lesson)){return;}onComplete?.();};
 return <div className="lesson-engine">
  <div className="lesson-engine-top"><button className="back-link" onClick={onExit}><ArrowLeft size={15}/> Exit lesson</button><div className="lesson-level-switch">{lesson.levels.map(l=><button key={l} className={level===l?'active':''} onClick={()=>setLevel(l)}>{learnerLevelLabels[l]}</button>)}</div></div>
  <header className="lesson-hero"><div className="eyebrow"><BookOpen size={14}/> STRUCTURED LESSON · {lesson.sourceReviewStatus.toUpperCase()}</div><h1>{lesson.topic}</h1><p>{lesson.summary}</p><div className="lesson-meta"><span><Clock3 size={14}/> {lesson.estimatedMinutes} min</span><span>{lesson.sections.length} sections</span><span>{pct}% complete</span></div><div className="progress-track"><div className="progress-fill" style={{width:pct+'%'}}/></div></header>
  <div className="lesson-layout"><aside className="lesson-outline"><b>LESSON CONTENT</b>{lesson.sections.map((s,i)=><button key={s.id} className={i===index?'active':''} onClick={()=>{setIndex(i);setRevealed(false)}}><span>{completed.includes(s.id)?'✓':String(i+1).padStart(2,'0')}</span>{s.title}</button>)}</aside>
  <article className="lesson-section-card"><div className="lesson-section-label">SECTION {index+1} OF {lesson.sections.length}</div><h2>{section.title}</h2><div className="lesson-section-type"><Icon size={15}/>{section.kind.replace(/-/g,' ')}</div><p>{section.content}</p>{section.bullets?.length&&<ul>{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{section.table&&<table className="lesson-table"><thead><tr>{section.table.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table>}{section.checkpoint&&<div className="lesson-checkpoint"><b>Knowledge checkpoint</b><p>{section.checkpoint.question}</p><button onClick={()=>setRevealed(!revealed)}>{revealed?'Hide answer':'Reveal answer'}</button>{revealed&&<div className="lesson-answer">{section.checkpoint.expectedAnswer}{section.checkpoint.explanation&&<small>{section.checkpoint.explanation}</small>}</div>}</div>}
  <div className="lesson-section-footer"><button className="secondary-action" disabled={index===0} onClick={()=>{setIndex(index-1);setRevealed(false)}}>Previous</button><button className="complete-topic" onClick={()=>{setCompleted(prev=>prev.includes(section.id)?prev:[...prev,section.id]);if(index<lesson.sections.length-1){setIndex(index+1);setRevealed(false)}else finish()}}>{index===lesson.sections.length-1?'Finish lesson':'Mark section complete & continue'} <ArrowRight size={15}/></button></div>
  {index===lesson.sections.length-1&&!lessonCompletionEligible(lesson)&&<div className="lesson-review-warning"><LockKeyhole size={16}/> Completion rewards are disabled until this lesson has been source-reviewed.</div>}
  </article></div>
  <div className="lesson-source-panel"><b>Source & quality status</b><span>{lesson.sources.length?lesson.sources.map(s=>s.title+(s.mappingVerified?' · mapping verified':' · mapping pending')).join(' / '):'No source mapping verified yet.'}</span></div>
 </div>
}
