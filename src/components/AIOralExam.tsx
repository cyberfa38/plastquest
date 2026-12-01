import {useRef,useState} from 'react';
import {Send,RotateCcw,Sparkles,ShieldAlert} from 'lucide-react';
type Turn={question:string;answer:string};
type OralRecord={date:string;topic:string;score:number;maxScore:number;xpAwarded:number;weakPoints:string[]};type Props={onComplete?:(record:OralRecord)=>void;initialTopic?:string|null};type QuestionReview={question:string;candidateAnswer:string;missingPoints:string[];idealAnswer:string;expectedPoints:string[];whyItMatters:string};type OralExamResponse={caseSummary?:string;prioritizedAssessment?:string[];focusedHistoryAndExamination?:string[];investigations?:{test:string;purpose:string;expectedFinding:string}[];likelyDiagnosisAndClassification?:string;stepByStepManagement?:{step:string;action:string;rationale:string}[];biologicalOptimization?:string[];perioperativePlan?:string[];complicationsAndMonitoring?:{complication:string;monitoring:string;action:string}[];rehabilitationAndFollowUp?:string[];idealOralAnswer?:string;nextQuestion?:string;examinerFeedback?:string;finished?:boolean;summary?:string;score?:number;maxScore?:number;strengths?:string[];criticalOmissions?:string[];weakPointTags?:string[];questionReviews?:QuestionReview[]};
const topics=["Hand injury","Panfacial trauma","Breast reconstruction","Burns","Cleft lip and palate","Free flap complications","Peripheral nerve injury","Flexor tendon injury"];
export default function AIOralExam({onComplete,initialTopic}:Props){
 const availableTopics=initialTopic&&!topics.includes(initialTopic)?[initialTopic,...topics]:topics;
 const [topic,setTopic]=useState(initialTopic||topics[0]);
 const [started,setStarted]=useState(false);
 const [loading,setLoading]=useState(false);
 const [turns,setTurns]=useState<Turn[]>([]);
 const [draft,setDraft]=useState('');
 const [question,setQuestion]=useState('');
 const [feedback,setFeedback]=useState('');
 const [result,setResult]=useState<OralExamResponse|null>(null);
 const [earnedXP,setEarnedXP]=useState(0);
 const [error,setError]=useState('');
 const [listening,setListening]=useState(false);
 const [transcribing,setTranscribing]=useState(false);
 const mediaRecorderRef=useRef<MediaRecorder|null>(null);
 const audioChunksRef=useRef<Blob[]>([]);
 async function voiceInput(){
  if(listening){mediaRecorderRef.current?.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){setError('Audio recording is not supported in this browser.');return;}
  try{
   setError('');
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   const mimeType=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'';
   const recorder=new MediaRecorder(stream,mimeType?{mimeType}:undefined);
   mediaRecorderRef.current=recorder;
   audioChunksRef.current=[];
   const initialDraft=draft;
   recorder.ondataavailable=(event)=>{if(event.data.size>0)audioChunksRef.current.push(event.data)};
   recorder.onstop=async()=>{
    stream.getTracks().forEach(track=>track.stop());
    setListening(false);setTranscribing(true);
    const blob=new Blob(audioChunksRef.current,{type:recorder.mimeType||'audio/webm'});
    if(blob.size>12*1024*1024){setError('Recording too large. Keep your answer shorter than 3 minutes.');setTranscribing(false);return;}
    try{
     const form=new FormData();form.append('audio',blob,recorder.mimeType.includes('mp4')?'answer.mp4':'answer.webm');form.append('language','en');
     const response=await fetch('/api/audio/transcribe',{method:'POST',credentials:'include',body:form});
     const payload=await response.json();
     if(!response.ok)throw new Error(payload.message||payload.error||'Transcription failed');
     const transcript=String(payload.text||'').trim();
     if(transcript)setDraft(initialDraft+(initialDraft&&transcript?'\\n':'')+transcript);
     else setError('No speech was detected. Please try again.');
    }catch(error){setError(error instanceof Error?error.message:'Transcription failed');}
    finally{setTranscribing(false);audioChunksRef.current=[];}
   };
   recorder.start();setListening(true);
   window.setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},180000);
  }catch(e){setListening(false);setError('Microphone permission denied or unavailable. Please allow microphone access.')}
 }
 async function call(stage:string,history:Turn[]){
  setLoading(true);setError('');
  try{
   const r=await fetch('/api/ai/oral-exam',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({topic,stage,history})});
   const d=await r.json();
   if(!r.ok){
    if(r.status===401)throw new Error('Please sign in or create a PLASTQUEST account first. Your exam session requires an authenticated account.');
    if(r.status===503&&d.error==='auth_not_configured')throw new Error('Server authentication is not configured.');
    if(d.error==='ai_not_configured')throw new Error('Gemini API key is missing from Worker secrets.');
    if(d.error==='ai_provider_error')throw new Error('Gemini provider rejected the request (HTTP '+(d.providerStatus||'unknown')+'). Details: '+(d.providerDetail||'Check model access and quota in Google AI Studio.'));
    throw new Error('Oral exam unavailable: '+(d.message||d.error||r.status)+(d.providerStatus?' (provider HTTP '+d.providerStatus+')':''));
   }
   return d as OralExamResponse;
  }catch(e){setError(e instanceof Error?e.message:'Request failed');return null}
  finally{setLoading(false)}
 }
 async function begin(){const d=await call('start',[]);if(d?.nextQuestion){setQuestion(d.nextQuestion);setStarted(true);setTurns([]);setResult(null);setFeedback('')}}
 async function submit(){if(draft.trim().length<15)return;const h=[...turns,{question,answer:draft.trim()}];setTurns(h);setDraft('');const d=await call('continue',h);if(d){setFeedback(d.examinerFeedback||'');if(d.finished){setResult(d);const score=Number(d.score||0),maxScore=Number(d.maxScore||10);const xpAwarded=Math.max(25,Math.min(75,Math.round(25+score/Math.max(1,maxScore)*50)));setEarnedXP(xpAwarded);onComplete?.({date:new Date().toISOString(),topic,score,maxScore,xpAwarded,weakPoints:d.weakPointTags||[]});}else if(d.nextQuestion)setQuestion(d.nextQuestion)}}
 function reset(){setStarted(false);setTurns([]);setQuestion('');setDraft('');setFeedback('');setResult(null);setEarnedXP(0)}
 const setup=<><label className="ai-oral-label">Choose examination topic</label><select value={topic} onChange={e=>setTopic(e.target.value)}>{availableTopics.map(t=><option key={t}>{t}</option>)}</select><div className="ai-oral-rules"><b>Exam format</b><ul><li>English oral-exam style</li><li>Five question / follow-up turns</li><li>Examiner challenges your reasoning</li><li>Final score, omissions and weak points</li></ul></div><button className="ai-oral-start" onClick={begin} disabled={loading}>{loading?'Examiner preparing…':'Start oral exam'}</button></>;
 const exam=<><div className="ai-oral-progress"><span>QUESTION {turns.length+1} / 5</span><div><i style={{width:`${turns.length/5*100}%`}}/></div></div><div className="ai-oral-question"><b>EXAMINER</b><p>{question}</p></div>{feedback&&<div className="ai-oral-feedback"><b>Examiner feedback</b><p>{feedback}</p></div>}<label className="ai-oral-label">Your answer</label><div className="oral-answer-tools"><button type="button" className="oral-voice-button" onClick={voiceInput} disabled={transcribing}>{listening?"⏹ Stop recording":transcribing?"✨ Transcribing…":"🎙️ Whisper AI Dictation"}</button><span>{listening?"Speak clearly in English. Recording stops automatically after 3 minutes.":transcribing?"Whisper is converting your speech…":"Whisper Large V3 Turbo • AI transcription • free quota"}</span></div><textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={4} placeholder="Say your answer in English, or type only key points…"/><div className="oral-quick-structure"><button type="button" onClick={()=>setDraft(v=>v+(v?"\\n":"")+"Assessment: ")}>Assessment</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\\n":"")+"Investigations: ")}>Investigations</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\\n":"")+"Management: ")}>Management</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\\n":"")+"Complications: ")}>Complications</button></div><button className="ai-oral-start" onClick={submit} disabled={loading||draft.trim().length<15}>{loading?'Examiner reviewing…':<><Send size={16}/> Submit answer</>}</button><button className="ai-oral-reset" onClick={reset}>End exam</button></>;
 const report=<div className="ai-oral-final">
  <div className="ai-oral-final-score"><span>FINAL SCORE</span><strong>{result?.score??'—'}<small>/{result?.maxScore??10}</small></strong></div>
  <h3>Examiner report</h3><div className="ai-oral-xp-earned">⚡ +{earnedXP} XP earned and saved to your PLASTQUEST progress</div><p>{result?.summary}</p>
  {result?.strengths?.length ? <div><h4>Strengths</h4><ul>{result.strengths.map((x,i)=><li key={i}>{x}</li>)}</ul></div> : null}
  {result?.criticalOmissions?.length ? <div><h4>Critical omissions</h4><ul>{result.criticalOmissions.map((x,i)=><li key={i}>{x}</li>)}</ul></div> : null}
  {result?.weakPointTags?.length ? <div className="ai-eval-tags">Weak points: {result.weakPointTags.map(t=><span key={t}>{t}</span>)}</div> : null}
  {result?.caseSummary&&<section className="case-solution"><h3>🩺 Complete case analysis</h3><div className="case-solution-section"><h4>Case summary</h4><p>{result.caseSummary}</p></div>{result.prioritizedAssessment&&result.prioritizedAssessment.length>0&&<div className="case-solution-section"><h4>Prioritized assessment</h4><ul>{result.prioritizedAssessment.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.focusedHistoryAndExamination&&result.focusedHistoryAndExamination.length>0&&<div className="case-solution-section"><h4>History & examination</h4><ul>{result.focusedHistoryAndExamination.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.investigations&&result.investigations.length>0&&<div className="case-solution-section"><h4>Investigations</h4>{result.investigations.map((x:any,i)=><div key={i}><b>{x.test}</b><p><strong>Purpose:</strong> {x.purpose} <strong>Expected:</strong> {x.expectedFinding}</p></div>)}</div>}{result.likelyDiagnosisAndClassification&&<div className="case-solution-section"><h4>Diagnosis & classification</h4><p>{result.likelyDiagnosisAndClassification}</p></div>}{result.stepByStepManagement&&result.stepByStepManagement.length>0&&<div className="case-solution-section"><h4>Step-by-step management</h4>{result.stepByStepManagement.map((x:any,i)=><div className="case-management-step" key={i}><b>{i+1}. {x.step}</b><p>{x.action}</p><small>{x.rationale}</small></div>)}</div>}{result.biologicalOptimization&&result.biologicalOptimization.length>0&&<div className="case-solution-section"><h4>Biological optimization</h4><ul>{result.biologicalOptimization.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.perioperativePlan&&result.perioperativePlan.length>0&&<div className="case-solution-section"><h4>Perioperative plan</h4><ul>{result.perioperativePlan.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.complicationsAndMonitoring&&result.complicationsAndMonitoring.length>0&&<div className="case-solution-section"><h4>Complications & monitoring</h4>{result.complicationsAndMonitoring.map((x:any,i)=><div key={i}><b>{x.complication}</b><p>{x.monitoring}</p><small>{x.action}</small></div>)}</div>}{result.rehabilitationAndFollowUp&&result.rehabilitationAndFollowUp.length>0&&<div className="case-solution-section"><h4>Rehabilitation & follow-up</h4><ul>{result.rehabilitationAndFollowUp.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.idealOralAnswer&&<div className="case-solution-section ideal-case-answer"><h4>🎓 Ideal complete oral answer</h4><p>{result.idealOralAnswer}</p></div>}</section>}{result?.questionReviews?.length ? <section className="oral-review-section"><h3>Question-by-question learning review</h3><p className="oral-review-intro">Review your own answer, the missing points, and a model answer you can use in your next oral exam.</p>{result.questionReviews.map((review,i)=><article className="oral-review-card" key={i}><header><span>QUESTION {i+1}</span><h4>{review.question}</h4></header><div className="oral-review-block your-answer"><b>Your answer</b><p>{review.candidateAnswer||'Not captured'}</p></div>{review.missingPoints?.length>0&&<div className="oral-review-block missed"><b>What you missed</b><ul>{review.missingPoints.map((x,j)=><li key={j}>{x}</li>)}</ul></div>}<div className="oral-review-block rationale"><b>Why it matters</b><p>{review.whyItMatters}</p></div><div className="oral-review-block ideal"><b>Ideal EBOPRAS answer</b><p>{review.idealAnswer}</p></div>{review.expectedPoints?.length>0&&<div className="oral-review-block expected"><b>Examiner expected points</b><ul>{review.expectedPoints.map((x,j)=><li key={j}>{x}</li>)}</ul></div>}</article>)}</section> : <div className="oral-review-fallback"><h3>Model answer</h3><p>The AI examiner did not return question-by-question model answers this time. Use the omissions above to review, then retry the exam for a full learning report.</p></div>}
  <button className="ai-oral-start" onClick={reset}><RotateCcw size={16}/> New exam</button>
 </div>;
 return <div className="page ai-oral-page"><section className="curriculum-intro"><div className="eyebrow"><Sparkles size={14}/> LIVE AI EXAMINER</div><h1>Oral Exam Arena</h1><p>One question at a time. Give your answer, face follow-up challenges, and receive a final examiner report.</p></section><section className="ai-oral-card">{!started?setup:result?report:exam}</section>{error&&<div className="ai-eval-error"><ShieldAlert size={16}/>{error}</div>}</div>;
}
