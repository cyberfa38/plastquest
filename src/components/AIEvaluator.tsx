import {useRef,useState} from 'react';
import {Sparkles,CheckCircle2,AlertTriangle,Target} from 'lucide-react';
import PaywallModal from './PaywallModal';
import {useI18n} from '../i18n';
type Evaluation={score:number;maxScore:number;overall:string;strengths:string[];missingPoints:string[];criticalOmissions:string[];clinicalReasoning:string;communication:string;improvedAnswer:string;nextDrill:string;weakPointTags:string[]};
type Props={topic:string;question:string;answer:string;rubric?:string;referenceAnswer?:string;sourceContext?:string};
export default function AIEvaluator({topic,question,answer,rubric,referenceAnswer,sourceContext}:Props){
 const {t}=useI18n();
 const [loading,setLoading]=useState(false);
 const [result,setResult]=useState<Evaluation|null>(null);
 const [error,setError]=useState('');
 const [paywallOpen,setPaywallOpen]=useState(false);
 const requestIdentity=useRef<{fingerprint:string;key:string}|null>(null);
 async function evaluate(){
  setLoading(true);setError('');
  try{
   const payload={topic,question,answer,rubric,referenceAnswer,sourceContext};
   const fingerprint=JSON.stringify(payload);
   if(!requestIdentity.current||requestIdentity.current.fingerprint!==fingerprint){
    requestIdentity.current={fingerprint,key:crypto.randomUUID()};
   }
   const r=await fetch('/api/ai/evaluate',{method:'POST',credentials:'include',headers:{'content-type':'application/json','Idempotency-Key':requestIdentity.current.key},body:JSON.stringify(payload)});
   let data:any=null;
   try{data=await r.json()}catch{data=null}
   if(!r.ok){
    if(r.status===429&&data?.error==='ai_quota_exceeded'){setPaywallOpen(true);throw new Error('You have used your 1 free AI Evaluator review for this week. Upgrade to Pro for unlimited evaluations.')}
    if(r.status===503&&data?.error==='ai_capacity_temporarily_paused')throw new Error('ai_capacity_temporarily_paused');
    if(r.status===401)throw new Error('Please sign in to use AI Examiner.');
    if(r.status===502||r.status===503)throw new Error('AI Examiner is temporarily unavailable. Your answer is safe—please try again shortly.');
    if(typeof data?.message==='string'&&data.message.trim()&&r.status<500)throw new Error(data.message);
    throw new Error('We could not complete this evaluation. Your answer is safe—please try again.');
   }
   if(!data?.evaluation||typeof data.evaluation.score!=='number')throw new Error('The evaluation could not be displayed. Your answer is safe—please try again.');
   requestIdentity.current=null;
   setResult(data.evaluation);
  }catch(e){
   const message=e instanceof Error?e.message:'';
   setError(message==='ai_capacity_temporarily_paused'?t('ai.capacityPaused'):message.startsWith('You have used your 1 free AI Evaluator review')||message.startsWith('Please sign in')||message.startsWith('AI Examiner is temporarily')||message.startsWith('We could not complete')||message.startsWith('The evaluation could not be displayed')?message:'AI Examiner is temporarily unavailable. Your answer is safe—please try again shortly.');
  }
  finally{setLoading(false);}
 }
 return <><div className="ai-evaluator">
  <button className="ai-evaluate-button" onClick={evaluate} disabled={loading||answer.trim().length<15}>
   <Sparkles size={17}/>{loading?'AI Examiner is evaluating…':'Evaluate my answer with AI'}
  </button>
  {error&&<div className="ai-eval-error"><AlertTriangle size={16}/>{error}</div>}
  {result&&<section className="ai-eval-result">
   <header className="ai-eval-score"><div><span>AI EXAMINER SCORE</span><strong>{result.score.toFixed(1)}<small> / {result.maxScore}</small></strong></div><p>{result.overall}</p></header>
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
