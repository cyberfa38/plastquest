import {useState} from 'react';
import {Sparkles,CheckCircle2,AlertTriangle,Target} from 'lucide-react';
import PaywallModal from './PaywallModal';
type Evaluation={score:number;maxScore:number;overall:string;strengths:string[];missingPoints:string[];criticalOmissions:string[];clinicalReasoning:string;communication:string;improvedAnswer:string;nextDrill:string;weakPointTags:string[]};
type Props={topic:string;question:string;answer:string;rubric?:string;referenceAnswer?:string;sourceContext?:string};
export default function AIEvaluator({topic,question,answer,rubric,referenceAnswer,sourceContext}:Props){
 const [loading,setLoading]=useState(false);
 const [result,setResult]=useState<Evaluation|null>(null);
 const [model,setModel]=useState('');
 const [error,setError]=useState('');
 const [paywallOpen,setPaywallOpen]=useState(false);
 async function evaluate(){
  setLoading(true);setError('');setResult(null);
  try{
   const r=await fetch('/api/ai/evaluate',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({topic,question,answer,rubric,referenceAnswer,sourceContext})});
   const data=await r.json();
   if(!r.ok){if(r.status===429&&data.error==='ai_quota_exceeded')setPaywallOpen(true);throw new Error(data.message||data.error||'Evaluation failed')}
   setResult(data.evaluation);setModel(typeof data.usage?.model==='string'?data.usage.model:'');
  }catch(e){setError(e instanceof Error?e.message:'Unable to evaluate answer');}
  finally{setLoading(false);}
 }
 return <><div className="ai-evaluator">
  <button className="ai-evaluate-button" onClick={evaluate} disabled={loading||answer.trim().length<15}>
   <Sparkles size={17}/>{loading?'AI Examiner is evaluating…':'Evaluate my answer with AI'}
  </button>
  {error&&<div className="ai-eval-error"><AlertTriangle size={16}/>{error}</div>}
  {result&&<section className="ai-eval-result">
   <header className="ai-eval-score"><div><span>AI EXAMINER SCORE</span><strong>{result.score.toFixed(1)}<small> / {result.maxScore}</small></strong></div><p>{result.overall}</p></header>
   {model&&<small className="ai-eval-disclaimer">AI model: {model}</small>}
   {result.strengths?.length>0&&<div className="ai-eval-section positive"><h4><CheckCircle2 size={16}/> What you did well</h4><ul>{result.strengths.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
   {result.criticalOmissions?.length>0&&<div className="ai-eval-section critical"><h4><AlertTriangle size={16}/> Critical omissions</h4><ul>{result.criticalOmissions.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
   {result.missingPoints?.length>0&&<div className="ai-eval-section missing"><h4><Target size={16}/> Points to add</h4><ul>{result.missingPoints.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
   <div className="ai-eval-section reasoning"><h4>Clinical reasoning</h4><p>{result.clinicalReasoning}</p></div>
   <div className="ai-eval-section communication"><h4>Communication</h4><p>{result.communication}</p></div>
   <div className="ai-eval-improved"><h4>Improved EBOPRAS answer</h4><p>{result.improvedAnswer}</p></div>
   {result.nextDrill&&<div className="ai-eval-next"><b>Next drill:</b> {result.nextDrill}</div>}
   {result.weakPointTags?.length>0&&<div className="ai-eval-tags"><b>Weak points detected:</b>{result.weakPointTags.map(tag=><span key={tag}>{tag}</span>)}</div>}
   <small className="ai-eval-disclaimer">AI feedback is a learning aid. Verify medical content against the approved source and curriculum.</small>
  </section>}
 </div><PaywallModal open={paywallOpen} onClose={()=>setPaywallOpen(false)}/></>;
}
