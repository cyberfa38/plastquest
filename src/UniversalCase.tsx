import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, ShieldAlert, Brain } from 'lucide-react';
import type { CaseItem } from './data/caseCatalog';
import { traumaCaseContent } from './data/caseContent';

type Props = { selected: CaseItem; onBack: () => void };
const modes = ['LEARN', 'RECALL', 'APPLY', 'PRESENT', 'EXAMINER'] as const;
export default function UniversalCase({ selected, onBack }: Props) {
  const content = traumaCaseContent[selected.id];
  const [mode, setMode] = useState<typeof modes[number]>('LEARN');
  const [section, setSection] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [revealedQuestion, setRevealedQuestion] = useState<number | null>(null);
  const [answer, setAnswer] = useState('');
  const sections = content?.sections ?? [];
  const current = sections[section];
  if (!content) return <div className="page case-arena"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Case library</button><section className="case-workspace"><h1>{selected.title}</h1><p>This case is queued for detailed source-based content. The universal case framework is ready.</p></section></div>;
  return <div className="page case-arena">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Case library</button>
    <section className="case-workspace">
      <div className="case-workspace-head"><div><div className="eyebrow">UNIVERSAL CASE ENGINE · {selected.world.toUpperCase()}</div><h1>{selected.title}</h1></div><span className="case-number">{section+1} / {sections.length}</span></div>
      <div className="case-photo-placeholder"><Eye size={30}/><strong>Image-first case prompt</strong><p>{selected.prompt}</p><small>Case-specific visual asset is pending. This prompt is the clinical anchor; no unrelated image will be used.</small></div>
      <div className="case-stage-nav">{modes.map(m=><button key={m} className={mode===m?'active':''} onClick={()=>{setMode(m);setRevealed(false);setRevealedQuestion(null)}}><span>{m[0]}</span><small>{m}</small></button>)}</div>
      {mode==='LEARN'&&<article className="case-stage"><div className="case-stage-title"><span>SECTION {section+1}</span><h2>{current.title}</h2></div><ul>{current.bullets.map((b,i)=><li key={i}>{b}</li>)}</ul><div className="case-challenge"><ShieldAlert size={17}/><div><b>Oral board pearl</b><p>State the priority first. Then give your patient-specific plan and justify each decision.</p></div></div><div className="case-nav-actions">{section>0&&<button className="secondary-action" onClick={()=>setSection(section-1)}><ChevronLeft/>Previous</button>}{section<sections.length-1?<button className="complete-topic" onClick={()=>setSection(section+1)}>Next section<ChevronRight/></button>:<button className="complete-topic" onClick={()=>setMode('RECALL')}>Start recall<Brain/></button>}</div></article>}
      {mode==='RECALL'&&<article className="case-stage"><div className="case-stage-title"><span>ACTIVE RECALL</span><h2>Close the notes. Rebuild your plan.</h2></div><p>Answer aloud or type a short outline: image description → immediate priorities → examination → investigations → diagnosis → definitive plan → complications.</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Your answer / key points…" rows={6}/><button className="reveal-answer" onClick={()=>setRevealed(!revealed)}><Eye size={16}/>{revealed?'Hide self-check':'Reveal self-check'}</button>{revealed&&<ul>{sections.flatMap(s=>s.bullets.slice(0,2)).map((b,i)=><li key={i}>{b}</li>)}</ul>}<button className="complete-topic" onClick={()=>setMode('APPLY')}>Move to application<ChevronRight/></button></article>}
      {mode==='APPLY'&&<article className="case-stage"><div className="case-stage-title"><span>APPLY</span><h2>Commit to a patient-specific decision</h2></div><p>Choose your management and explain why. Do not list options without selecting one.</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="My diagnosis and plan…" rows={6}/><button className="complete-topic" onClick={()=>setMode('PRESENT')}>Prepare oral answer<ChevronRight/></button></article>}
      {mode==='PRESENT'&&<article className="case-stage"><div className="case-stage-title"><span>6-MINUTE ORAL</span><h2>Present in simple, clear English</h2></div><p>Use this structure: “This is… My first priority is… I will examine… I will investigate… My diagnosis is… I recommend… The main complications are…”</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Draft your 6-minute answer…" rows={7}/><button className="reveal-answer" onClick={()=>setRevealed(!revealed)}><Eye/>{revealed?'Hide model structure':'Show model structure'}</button>{revealed&&<ol><li>Problem representation</li><li>Safety / urgent issues</li><li>Focused history and examination</li><li>Investigations and classification</li><li>Definitive treatment with rationale</li><li>Complications and follow-up</li></ol>}<button className="complete-topic" onClick={()=>setMode('EXAMINER')}>Examiner challenge<ChevronRight/></button></article>}
      {mode==='EXAMINER'&&<article className="case-stage"><div className="case-stage-title"><span>EXAMINER</span><h2>Challenge questions</h2></div>{content.examinerQuestions.map((q,i)=><div className="case-challenge" key={i}><div><b>{i+1}. {q.question}</b><button className="reveal-answer" onClick={()=>setRevealedQuestion(revealedQuestion===i?null:i)}>Reveal key points</button>{revealedQuestion===i&&<ul>{q.keyPoints.map((p,j)=><li key={j}>{p}</li>)}</ul>}</div></div>)}<small>{content.sourceNote}</small><div className="case-nav-actions"><button className="secondary-action" onClick={()=>{setMode('LEARN');setSection(0)}}>Review case</button><button className="complete-topic" onClick={onBack}>Finish case</button></div></article>}
    </section>
  </div>;
}
