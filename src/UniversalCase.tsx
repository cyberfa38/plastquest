import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, ShieldAlert, Brain } from 'lucide-react';
import type { CaseItem } from './data/caseCatalog';
import type { UniversalCaseContent } from './data/caseContent';
import AITutorPanel from './components/AITutorPanel';
import TranslateButton from './components/TranslateButton';
import { useI18n } from './i18n';
import { selectionHaptic } from './utils/haptics';

type Props = { selected: CaseItem; onBack: () => void; onChallengeScore?: (score:number,maxScore:number)=>void };
const modes = ['LEARN', 'RECALL', 'APPLY', 'PRESENT', 'DRAW', 'EXAMINER'] as const;
export default function UniversalCase({ selected, onBack, onChallengeScore }: Props) {
  const { t } = useI18n();
  const [content, setContent] = useState<UniversalCaseContent | null>(null);
  const [contentLoading, setContentLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setContent(null);
    setContentLoading(true);
    void import('./data/caseContent')
      .then(({ traumaCaseContent }) => {
        if (active) setContent(traumaCaseContent[selected.id] ?? null);
      })
      .catch(() => {
        if (active) setContent(null);
      })
      .finally(() => {
        if (active) setContentLoading(false);
      });
    return () => { active = false; };
  }, [selected.id]);
  const [mode, setMode] = useState<typeof modes[number]>('LEARN');
  const [section, setSection] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [revealedQuestion, setRevealedQuestion] = useState<number | null>(null);
  const [answer, setAnswer] = useState('');
  const [aiEvaluation,setAiEvaluation]=useState<any>(null);
  const [evaluating,setEvaluating]=useState(false);
  const [evaluationError,setEvaluationError]=useState('');
  const sections = content?.sections ?? [];
  const current = sections[section];
  const modelAnswer = sections.map((s,i)=>`${i+1}. ${s.title}: ${s.bullets.slice(0,2).join(' ')}`).join('\n\n');
  const drawingSteps = selected.id.includes('tibia') || selected.id.includes('leg-') || selected.id==='trauma-ankle-3c' ? ['Draw the defect and label exposed bone, soft-tissue loss, zone of injury and fracture.','Sketch vascular assessment and recipient-vessel options.','Draw the sequence: debridement → stabilisation → vascular repair if needed → definitive flap coverage.','Compare local muscle flap with free ALT/latissimus and explain how defect size/location changes your choice.'] : selected.id==='hand-degloving' ? ['Draw the dorsal hand and outline the degloving defect.','Label exposed extensor tendons, stripped paratenon, bone/joints and tendon gap.','Sketch coverage and explain why a skin graft alone is unsuitable.','Show reconstruction sequence and protected rehabilitation.'] : selected.id==='facial-trauma-nerve' ? ['Draw facial nerve branches and mark wound/possible injury level.','Map examination: forehead, eye closure, smile, lip movement and platysma.','Sketch corneal protection and nerve repair/graft decision pathway.','Add delayed reanimation options if function does not recover.'] : ['Draw the defect and identify missing tissue layers/structures.','Label key anatomy and structures to protect/reconstruct.','Sketch your chosen reconstruction and one alternative.','Write operative sequence and two major complications.'];
  if (contentLoading) return <div className="page case-arena"><p>Loading case content…</p></div>;
  if (!content) return <div className="page case-arena"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> {t('caseArena.library')}</button><section className="case-workspace"><h1>{selected.title}</h1><p>This case is queued for detailed source-based content. The universal case framework is ready.</p></section></div>;
  return <div className="page case-arena">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Case library</button>
    <section className="case-workspace">
      <div className="case-workspace-head"><div><div className="eyebrow">UNIVERSAL CASE ENGINE · {selected.world.toUpperCase()}</div><h1>{selected.title}</h1></div><span className="case-number">{section+1} / {sections.length}</span></div>
      <div className="case-photo-placeholder"><Eye size={30}/><strong>Image-first case prompt</strong><p>{selected.prompt}</p><small>Case-specific visual asset is pending. This prompt is the clinical anchor; no unrelated image will be used.</small></div>
      <div className="case-stage-nav">{modes.map(m=><button key={m} className={mode===m?'active':''} onClick={()=>{void selectionHaptic();setMode(m);setRevealed(false);setRevealedQuestion(null)}}><span>{m[0]}</span><small>{m}</small></button>)}</div>
      {mode==='LEARN'&&<article className="case-stage"><div className="case-stage-title"><span>SECTION {section+1}</span><h2>{current.title}</h2></div><TranslateButton contentType="case" contentId={selected.id+'-'+section} sourceText={[selected.prompt,current.title,...current.bullets].join('\n\n')} /><ul>{current.bullets.map((b,i)=><li key={i}>{b}</li>)}</ul><div className="case-challenge"><ShieldAlert size={17}/><div><b>Oral board pearl</b><p>State the priority first. Then give your patient-specific plan and justify each decision.</p></div></div><div className="case-nav-actions">{section>0&&<button className="secondary-action" onClick={()=>{void selectionHaptic();setSection(section-1)}}><ChevronLeft/>Previous</button>}{section<sections.length-1?<button className="complete-topic" onClick={()=>{void selectionHaptic();setSection(section+1)}}>Next section<ChevronRight/></button>:<button className="complete-topic" onClick={()=>{void selectionHaptic();setMode('RECALL')}}>Start recall<Brain/></button>}</div></article>}
      {mode==='RECALL'&&<article className="case-stage"><div className="case-stage-title"><span>ACTIVE RECALL</span><h2>Close the notes. Rebuild your plan.</h2></div><p>Answer aloud or type a short outline: image description → immediate priorities → examination → investigations → diagnosis → definitive plan → complications.</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Your answer / key points…" rows={6}/><button className="reveal-answer" onClick={()=>setRevealed(!revealed)}><Eye size={16}/>{revealed?'Hide self-check':'Reveal self-check'}</button>{revealed&&<ul>{sections.flatMap(s=>s.bullets.slice(0,2)).map((b,i)=><li key={i}>{b}</li>)}</ul>}<button className="complete-topic" onClick={()=>{void selectionHaptic();setMode('APPLY')}}>Move to application<ChevronRight/></button></article>}
      {mode==='APPLY'&&<article className="case-stage"><div className="case-stage-title"><span>APPLY</span><h2>Commit to a patient-specific decision</h2></div><p>Choose your management and explain why. Do not list options without selecting one.</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="My diagnosis and plan…" rows={6}/><button className="complete-topic" onClick={()=>{void selectionHaptic();setMode('PRESENT')}}>Prepare oral answer<ChevronRight/></button></article>}
      {mode==='PRESENT'&&<article className="case-stage"><div className="case-stage-title"><span>6-MINUTE ORAL</span><h2>Present in simple, clear English</h2></div><p>Use this structure: “This is… My first priority is… I will examine… I will investigate… My diagnosis is… I recommend… The main complications are…”</p><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Draft your 6-minute answer…" rows={7}/><button className="reveal-answer" onClick={()=>setRevealed(!revealed)}><Eye/>{revealed?'Hide model structure':'Show model structure'}</button>{revealed&&<><ol><li>Problem representation</li><li>Safety / urgent issues</li><li>Focused history and examination</li><li>Investigations and classification</li><li>Definitive treatment with rationale</li><li>Complications and follow-up</li></ol><h3>{content.oralAnswer?'Memorisable model oral answer':'Model answer framework'}</h3><pre>{content.oralAnswer||modelAnswer}</pre><small>Practise this aloud. Keep the sequence clear and justify your main decision.</small></>}<button className="complete-topic" onClick={()=>{void selectionHaptic();setMode('EXAMINER')}}>Examiner challenge<ChevronRight/></button><button className="complete-topic" disabled={evaluating||answer.trim().length<15} onClick={async()=>{setEvaluating(true);setEvaluationError('');try{const r=await fetch('/api/ai/evaluate',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({topic:selected.title,question:selected.prompt+'\\n\\nPresent your diagnosis, priorities, investigations, treatment and complications.',answer,rubric:'Assess clinical safety, completeness, reasoning, prioritisation and clear oral presentation. Score 0-10.',referenceAnswer:content.oralAnswer||modelAnswer,sourceContext:sections.map(s=>s.title+': '+s.bullets.join(' ')).join('\\n')})});const j=await r.json();if(!r.ok)throw new Error(j.message||j.error||'Evaluation failed');setAiEvaluation(j.evaluation)}catch(e){setEvaluationError(e instanceof Error?e.message:'AI evaluation failed')}finally{setEvaluating(false)}}}><Sparkles size={16}/>{evaluating?'Evaluating…':'AI evaluate answer'}</button>{aiEvaluation&&<div className="case-challenge"><b>AI Score: {aiEvaluation.score}/10</b><p>{aiEvaluation.overall}</p><strong>Critical omissions</strong><ul>{(aiEvaluation.criticalOmissions||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul><strong>Improved answer</strong><pre>{aiEvaluation.improvedAnswer}</pre></div>}{evaluationError&&<p className="challenge-message">{evaluationError}</p>}</article>}
      {mode==='DRAW'&&<article className="case-stage"><div className="case-stage-title"><span>DRAWING EXERCISE</span><h2>Sketch the anatomy and operative plan</h2></div><p>Draw on paper, then use this checklist to verify your diagram.</p><ol>{drawingSteps.map((step,i)=><li key={i}>{step}</li>)}</ol><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Describe the labels and steps in your drawing…" rows={5}/><button className="complete-topic" onClick={()=>setMode('EXAMINER')}>Continue to examiner questions<ChevronRight/></button></article>}
      {mode==='EXAMINER'&&<article className="case-stage"><div className="case-stage-title"><span>EXAMINER</span><h2>Challenge questions</h2></div>{content.examinerQuestions.map((q,i)=><div className="case-challenge" key={i}><div><b>{i+1}. {q.question}</b><button className="reveal-answer" onClick={()=>setRevealedQuestion(revealedQuestion===i?null:i)}>Reveal key points</button>{revealedQuestion===i&&<ul>{q.keyPoints.map((p,j)=><li key={j}>{p}</li>)}</ul>}</div></div>)}<div className="case-nav-actions"><button className="secondary-action" onClick={()=>{setMode('LEARN');setSection(0)}}>Review case</button><button className="complete-topic" onClick={()=>{if(aiEvaluation)onChallengeScore?.(aiEvaluation.score,10);onBack()}}>Finish case</button></div></article>}
      <AITutorPanel topic={selected.title} context={JSON.stringify(content)} />
    </section>
  </div>;
}
