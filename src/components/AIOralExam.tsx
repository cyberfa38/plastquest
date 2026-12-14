import {useEffect,useRef,useState} from 'react';
import {Send,RotateCcw,Sparkles,ShieldAlert} from 'lucide-react';
import {useI18n} from '../i18n';
type Turn={question:string;answer:string};
type SavedExamSession={id:string;topic:string;examProfile:ExamProfile;status:'active'|'completed';turnCount:number;updatedAt:string};
type OralRecord={sessionId:string;date:string;topic:string;score:number;maxScore:number;xpAwarded:number;weakPoints:string[];rubricScores?:Record<string,number>};type ExamProfile='EBOPRAS'|'ABPS';type Entitlements={plan:'free'|'pro';features?:{ai_oral_exam?:{limit:number;used:number;remaining:number}};resetsAt?:string};type Props={onComplete?:(record:OralRecord)=>void;initialTopic?:string|null;initialCaseId?:string|null;onQuotaReached?:()=>void};type QuestionReview={question:string;candidateAnswer:string;missingPoints:string[];idealAnswer:string;expectedPoints:string[];whyItMatters:string};type OralExamResponse={sessionId?:string;caseSummary?:string;prioritizedAssessment?:string[];focusedHistoryAndExamination?:string[];investigations?:{test:string;purpose:string;expectedFinding:string}[];likelyDiagnosisAndClassification?:string;stepByStepManagement?:{step:string;action:string;rationale:string}[];biologicalOptimization?:string[];perioperativePlan?:string[];complicationsAndMonitoring?:{complication:string;monitoring:string;action:string}[];rehabilitationAndFollowUp?:string[];idealOralAnswer?:string;nextQuestion?:string;examinerFeedback?:string;finished?:boolean;summary?:string;score?:number;maxScore?:number;strengths?:string[];criticalOmissions?:string[];weakPointTags?:string[];rubricScores?:Record<string,number>;questionReviews?:QuestionReview[]};

const ORAL_EXAM_RUBRIC_KEYS = [
  'safety_and_prioritisation',
  'clinical_knowledge',
  'investigations_and_diagnosis',
  'management_and_reconstruction',
  'communication_and_structure',
] as const;

const VOICE_CAPTURE_BITRATE = 64_000;

function createVoiceRecorder(stream: MediaStream, mimeType: string): MediaRecorder {
  const preferredOptions: MediaRecorderOptions = { audioBitsPerSecond: VOICE_CAPTURE_BITRATE };
  if (mimeType) preferredOptions.mimeType = mimeType;
  try {
    return new MediaRecorder(stream, preferredOptions);
  } catch {
    // Older Safari/WebViews may reject bitrate options; preserve recording compatibility.
    return new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  }
}

function calculateOralExamXP(score: number | undefined, maxScore: number): number {
  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 10 || maxScore !== 10) return 0;
  return Math.max(25, Math.min(75, Math.round(25 + score / 10 * 50)));
}

function normalizeOralExamResponse(value: unknown): OralExamResponse | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const raw = value as Record<string, any>;
  const strings = (v: unknown): string[] => Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  const objects = (v: unknown): Record<string, any>[] => Array.isArray(v) ? v.filter(x => !!x && typeof x === 'object' && !Array.isArray(x)) : [];
  const rubricRaw = raw.rubricScores && typeof raw.rubricScores === 'object' && !Array.isArray(raw.rubricScores) ? raw.rubricScores : {};
  const rubricScores = Object.fromEntries(ORAL_EXAM_RUBRIC_KEYS
    .filter(key => typeof rubricRaw[key] === 'number' && Number.isFinite(rubricRaw[key]) && rubricRaw[key] >= 0 && rubricRaw[key] <= 10)
    .map(key => [key, rubricRaw[key]])) as Record<string, number>;
  const hasCompleteRubric = ORAL_EXAM_RUBRIC_KEYS.every(key => typeof rubricScores[key] === 'number');
  const rubricDerivedScore = hasCompleteRubric
    ? Math.round(ORAL_EXAM_RUBRIC_KEYS.reduce((sum, key) => sum + rubricScores[key], 0) / ORAL_EXAM_RUBRIC_KEYS.length * 10) / 10
    : undefined;
  const legacyScore = raw.maxScore === 10 && typeof raw.score === 'number' && Number.isFinite(raw.score) && raw.score >= 0 && raw.score <= 10
    ? Math.round(raw.score * 10) / 10
    : undefined;
  return {
    ...raw,
    score: rubricDerivedScore ?? legacyScore,
    maxScore: 10,
    strengths: strings(raw.strengths),
    criticalOmissions: strings(raw.criticalOmissions),
    weakPointTags: strings(raw.weakPointTags),
    prioritizedAssessment: strings(raw.prioritizedAssessment),
    focusedHistoryAndExamination: strings(raw.focusedHistoryAndExamination),
    biologicalOptimization: strings(raw.biologicalOptimization),
    perioperativePlan: strings(raw.perioperativePlan),
    rehabilitationAndFollowUp: strings(raw.rehabilitationAndFollowUp),
    investigations: objects(raw.investigations).map(x => ({ test: String(x.test || ''), purpose: String(x.purpose || ''), expectedFinding: String(x.expectedFinding || '') })),
    stepByStepManagement: objects(raw.stepByStepManagement).map(x => ({ step: String(x.step || ''), action: String(x.action || ''), rationale: String(x.rationale || '') })),
    complicationsAndMonitoring: objects(raw.complicationsAndMonitoring).map(x => ({ complication: String(x.complication || ''), monitoring: String(x.monitoring || ''), action: String(x.action || '') })),
    questionReviews: objects(raw.questionReviews).map(x => ({
      question: String(x.question || ''),
      candidateAnswer: String(x.candidateAnswer || ''),
      missingPoints: strings(x.missingPoints),
      idealAnswer: String(x.idealAnswer || ''),
      expectedPoints: strings(x.expectedPoints),
      whyItMatters: String(x.whyItMatters || ''),
    })),
    rubricScores,
  } as OralExamResponse;
}
const topics=["Hand injury","Panfacial trauma","Breast reconstruction","Burns","Cleft lip and palate","Free flap complications","Peripheral nerve injury","Flexor tendon injury"];
export default function AIOralExam({onComplete,initialTopic,initialCaseId,onQuotaReached}:Props){
 const {t}=useI18n();
 const [topic,setTopic]=useState(initialTopic||topics[0]);
 const [examProfile,setExamProfile]=useState<ExamProfile>('EBOPRAS');
 const availableTopics=topics;

 const [entitlements,setEntitlements]=useState<Entitlements|null>(null);
 const [sessionId,setSessionId]=useState<string|null>(null);
 const [savedSessions,setSavedSessions]=useState<SavedExamSession[]>([]);
 const [showAllSavedExams,setShowAllSavedExams]=useState(false);
 const [examStartedAt,setExamStartedAt]=useState<number|null>(null);
 const [questionStartedAt,setQuestionStartedAt]=useState<number|null>(null);
 const [elapsedSeconds,setElapsedSeconds]=useState(0);
 const [questionSeconds,setQuestionSeconds]=useState(0);
 const [started,setStarted]=useState(false);
 const [loading,setLoading]=useState(false);
 const actionInFlightRef=useRef(false);
 const [loadingMessage,setLoadingMessage]=useState('');
 const [turns,setTurns]=useState<Turn[]>([]);
 const [draft,setDraft]=useState('');
 const [question,setQuestion]=useState('');
 const [feedback,setFeedback]=useState('');
 const [result,setResult]=useState<OralExamResponse|null>(null);
 const [recoverableReport,setRecoverableReport]=useState(false);
 const [earnedXP,setEarnedXP]=useState(0);
 const [error,setError]=useState('');
 const [listening,setListening]=useState(false);
 const [transcribing,setTranscribing]=useState(false);
 const [transcriptionUsage,setTranscriptionUsage]=useState<{used:number;limit:number;remaining:number;resetsAt?:string}|null>(null);
 useEffect(()=>{fetch('/api/entitlements',{credentials:'include'}).then(async r=>r.ok?await r.json():null).then(d=>{if(d)setEntitlements(d)}).catch(()=>{});fetch('/api/audio/transcription-usage',{credentials:'include'}).then(async r=>r.ok?await r.json():null).then(d=>{if(d&&typeof d.remaining==='number')setTranscriptionUsage(d)}).catch(()=>{});fetch('/api/ai/oral-exam/sessions',{credentials:'include'}).then(async r=>r.ok?await r.json():null).then(d=>{if(d&&Array.isArray(d.sessions))setSavedSessions(d.sessions)}).catch(()=>{});},[]);
 useEffect(()=>{if(!started||result||!examStartedAt)return;const timer=window.setInterval(()=>{const now=Date.now();setElapsedSeconds(Math.floor((now-examStartedAt)/1000));setQuestionSeconds(questionStartedAt?Math.floor((now-questionStartedAt)/1000):0)},1000);return()=>window.clearInterval(timer)},[started,result,examStartedAt,questionStartedAt]);
 const MAX_RECORDING_DURATION_MS = 6 * 60 * 1000;
 const mediaRecorderRef=useRef<MediaRecorder|null>(null);
 const audioChunksRef=useRef<Blob[]>([]);const speechRecognitionRef=useRef<any>(null);
 async function voiceInput(){
  if(listening){if(speechRecognitionRef.current){speechRecognitionRef.current.stop();speechRecognitionRef.current=null;setListening(false);return;}mediaRecorderRef.current?.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){setError('Speech recognition and audio recording are not supported in this browser.');return;}
  let acquiredStream:MediaStream|null=null;
  try{setError('');acquiredStream=await navigator.mediaDevices.getUserMedia({audio:true});const mimeType=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'';const recorder=createVoiceRecorder(acquiredStream,mimeType);mediaRecorderRef.current=recorder;audioChunksRef.current=[];const initialDraft=draft;
   recorder.ondataavailable=(event)=>{if(event.data.size>0)audioChunksRef.current.push(event.data)};
   recorder.onstop=async()=>{acquiredStream?.getTracks().forEach(track=>track.stop());mediaRecorderRef.current=null;setListening(false);setTranscribing(true);const blob=new Blob(audioChunksRef.current,{type:recorder.mimeType||'audio/webm'});if(blob.size>12*1024*1024){setError('Recording too large. Keep recordings under 6 minutes.');setTranscribing(false);audioChunksRef.current=[];return;}
    try{const form=new FormData();form.append('audio',blob,recorder.mimeType.includes('mp4')?'answer.mp4':'answer.webm');form.append('language','en');const response=await fetch('/api/audio/transcribe',{method:'POST',credentials:'include',body:form});let payload:any=null;try{payload=await response.json()}catch{payload=null}if(!response.ok){if(response.status===401)throw new Error('Please sign in to use AI dictation.');if(response.status===429&&payload?.error==='daily_transcription_limit'){onQuotaReached?.();throw new Error(entitlements?.plan==='pro'?'Voice dictation is temporarily unavailable. Please try again later.':'You have reached this week’s dictation limit. Upgrade to Pro for unlimited voice dictation.');}if(response.status===413)throw new Error('Recording too large. Keep recordings under 6 minutes.');if(response.status===422)throw new Error('No speech was detected. Please try again.');throw new Error('AI dictation is temporarily unavailable. Your recording is safe—please try again shortly.')}const transcript=String(payload?.text||'').trim();if(transcript){setDraft(initialDraft+(initialDraft&&transcript?'\n':'')+transcript);setTranscriptionUsage(prev=>prev?{...prev,used:Math.min(prev.limit,prev.used+1),remaining:Math.max(0,prev.remaining-1)}:prev);}else setError('No speech was detected. Please try again.');}
    catch(error){const message=error instanceof Error?error.message:'';setError(message.startsWith('Please sign in')||message.startsWith('You have reached this week')||message.startsWith('Recording too large')||message.startsWith('No speech')||message.startsWith('AI dictation is temporarily')?message:'AI dictation is temporarily unavailable. Your recording is safe—please try again shortly.');}finally{setTranscribing(false);audioChunksRef.current=[];}};
   recorder.start();setListening(true);window.setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},MAX_RECORDING_DURATION_MS);
  }catch{acquiredStream?.getTracks().forEach(track=>track.stop());mediaRecorderRef.current=null;setListening(false);setError('Microphone permission denied or unavailable. Please allow microphone access.')}
 }
 async function call(stage:string,history:Turn[]){
  if(actionInFlightRef.current)return null;
  actionInFlightRef.current=true;
  setLoading(true);setError('');setLoadingMessage(stage==='start'?'Preparing your first clinical question…':history.length>=5?'Scoring your exam and preparing the final report…':'Reviewing your answer and preparing the next question…');
  try{
   const r=await fetch('/api/ai/oral-exam',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({topic,caseId:initialCaseId||topic,stage,history,examProfile,sessionId:stage==='start'?null:sessionId})});
   let d:any=null;try{d=await r.json()}catch{d=null}
   if(!r.ok){
    if(r.status===429&&(d?.error==='ai_quota_exceeded'||d?.error==='quota_exceeded')){onQuotaReached?.();throw new Error(entitlements?.plan==='pro'?'The examiner is temporarily unavailable. Please try again later.':'Your weekly AI Oral Exam allowance is used up. Upgrade options are available in PLASTQUEST Pro.')}
    if(r.status===503&&d?.error==='ai_capacity_temporarily_paused')throw new Error('ai_capacity_temporarily_paused');
    if(r.status===401)throw new Error('Please sign in or create a PLASTQUEST account first. Your exam session requires an authenticated account.');
    if(r.status===409&&d?.error==='oral_exam_session_conflict')throw new Error('This exam session has changed. Reload the saved session and try again.');
    if(r.status===409&&d?.error==='oral_exam_session_busy')throw new Error('This exam step is already processing. Please wait a moment, then reload your saved exam.');
    if(r.status===502||r.status===503)throw new Error('The oral examination is temporarily unavailable. Your saved session is safe—please try again shortly.');
    throw new Error('We could not continue this exam step. Your answer is safe—please try again.');
   }
   fetch('/api/entitlements',{credentials:'include'}).then(x=>x.ok?x.json():null).then(x=>{if(x)setEntitlements(x)}).catch(()=>{});
   return d as OralExamResponse;
  }catch(e){const message=e instanceof Error?e.message:'';const safeMessages=['Your weekly AI Oral Exam','The examiner is temporarily','Your daily AI Oral Exam','Please sign in','This exam session has changed','This exam step is already processing','The oral examination is temporarily','We could not continue'];setError(message==='ai_capacity_temporarily_paused'?t('ai.capacityPaused'):safeMessages.some(prefix=>message.startsWith(prefix))?message:'The oral examination is temporarily unavailable. Your saved session is safe—please try again shortly.');return null}
  finally{if(stage!=='start')void refreshSavedSessions();actionInFlightRef.current=false;setLoading(false);setLoadingMessage('')}
 }
 async function refreshSavedSessions(){try{const r=await fetch('/api/ai/oral-exam/sessions',{credentials:'include'});const d=await r.json();if(r.ok&&Array.isArray(d.sessions))setSavedSessions(d.sessions)}catch{}}
 async function openSavedSession(id:string){try{const r=await fetch('/api/ai/oral-exam/session?id='+encodeURIComponent(id),{credentials:'include'});let d:any=null;try{d=await r.json()}catch{d=null}if(!r.ok||!d?.session){if(r.status===401)throw new Error('Please sign in to open your saved exam.');if(r.status===404)throw new Error('This saved exam could not be found.');throw new Error('We could not open this saved exam. Please try again shortly.')}const s=d.session;setSessionId(s.id);setTopic(s.topic);setExamProfile(s.examProfile);setTurns(Array.isArray(s.turns)?s.turns:[]);setQuestion(s.currentQuestion||'');setFeedback(s.feedback||'');setDraft(s.pendingAnswer||'');setResult(normalizeOralExamResponse(s.result));setRecoverableReport(s.status==='completed'&&!s.result&&Array.isArray(s.turns)&&s.turns.length===5);setStarted(true);setExamStartedAt(Date.now());setQuestionStartedAt(Date.now());setElapsedSeconds(0);setQuestionSeconds(0);setEarnedXP(0);setError('')}catch(e){const message=e instanceof Error?e.message:'';setError(message.startsWith('Please sign in')||message.startsWith('This saved exam')||message.startsWith('We could not open')?message:'We could not open this saved exam. Please try again shortly.')}}
 async function begin(){const d=await call('start',[]);if(d?.nextQuestion){setEntitlements(prev=>{const q=prev?.features?.ai_oral_exam;if(!prev||!q)return prev;return{...prev,features:{...prev.features,ai_oral_exam:{...q,used:q.used+1,remaining:Math.max(0,q.remaining-1)}}}});const now=Date.now();setSessionId(d.sessionId||null);setExamStartedAt(now);setQuestionStartedAt(now);setElapsedSeconds(0);setQuestionSeconds(0);setQuestion(d.nextQuestion);setStarted(true);setTurns([]);setResult(null);setFeedback('');void refreshSavedSessions()}}
 async function submit(){if(draft.trim().length<15)return;const h=[...turns,{question,answer:draft.trim()}];const d=await call('continue',h);if(d){setTurns(h);setDraft('');if(d.sessionId)setSessionId(d.sessionId);setFeedback(d.examinerFeedback||'');if(d.finished || (h.length>=5 && typeof d.score==="number")){const safeResult=normalizeOralExamResponse(d);if(!safeResult){setError('The examiner report could not be displayed. Your completed exam is saved; please reopen it from Saved Oral Exams.');void refreshSavedSessions();return;}setResult({...safeResult,finished:true});const score=safeResult.score,maxScore=10;const xpAwarded=calculateOralExamXP(score,maxScore);setEarnedXP(xpAwarded);const completedSessionId=safeResult.sessionId||sessionId;if(xpAwarded>0&&typeof score==='number'&&completedSessionId)onComplete?.({sessionId:completedSessionId,date:new Date().toISOString(),topic,score,maxScore,xpAwarded,weakPoints:safeResult.weakPointTags||[],rubricScores:safeResult.rubricScores||{}});}else if(d.nextQuestion){setQuestion(d.nextQuestion);setQuestionStartedAt(Date.now());setQuestionSeconds(0)}void refreshSavedSessions()}}
 async function recoverSavedReport(){
  if(!sessionId||turns.length!==5||actionInFlightRef.current)return;
  actionInFlightRef.current=true;
  setLoading(true);setError('');setLoadingMessage('Recovering your saved examiner report…');
  try{
   const response=await fetch('/api/ai/oral-exam',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({topic,caseId:initialCaseId||topic,stage:'recover',history:turns,examProfile,sessionId})});
   let payload:any=null;try{payload=await response.json()}catch{}
   if(!response.ok)throw new Error('We could not recover this report yet. Your five answers remain saved.');
   const safe=normalizeOralExamResponse(payload);
   if(!safe)throw new Error('The examiner report is still unavailable. Your saved answers are safe.');
   setResult({...safe,finished:true});setRecoverableReport(false);
   const score=safe.score,maxScore=10;
   const xpAwarded=calculateOralExamXP(score,maxScore);
   setEarnedXP(xpAwarded);
   const completedSessionId=safe.sessionId||sessionId;
   if(xpAwarded>0&&typeof score==='number'&&completedSessionId)onComplete?.({sessionId:completedSessionId,date:new Date().toISOString(),topic,score,maxScore,xpAwarded,weakPoints:safe.weakPointTags||[],rubricScores:safe.rubricScores||{}});
   void refreshSavedSessions();
  }catch(e){setError(e instanceof Error?e.message:'We could not recover this report yet. Your five answers remain saved.')}
  finally{void refreshSavedSessions();actionInFlightRef.current=false;setLoading(false);setLoadingMessage('')}
 }
 function reset(){if(actionInFlightRef.current)return;setStarted(false);setSessionId(null);setTurns([]);setQuestion('');setDraft('');setFeedback('');setResult(null);setRecoverableReport(false);setEarnedXP(0);setExamStartedAt(null);setQuestionStartedAt(null);setElapsedSeconds(0);setQuestionSeconds(0)}
 const formatTime=(seconds:number)=>{const m=Math.floor(seconds/60),sec=seconds%60;return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0')};
 const oralQuota=entitlements?.features?.ai_oral_exam;
 const visibleSavedSessions=showAllSavedExams?savedSessions:savedSessions.slice(0,1);
 const setup=<>{savedSessions.length>0&&<section className="oral-saved-sessions"><div className="oral-saved-heading"><div><span className="oral-saved-kicker">YOUR EXAM HISTORY</span><h3>Saved oral exams</h3><p>Pick up where you left off or revisit a completed examiner report.</p></div><span className="oral-saved-count">{savedSessions.length} {savedSessions.length===1?'EXAM':'EXAMS'}</span></div><div className="oral-saved-list">{visibleSavedSessions.map(s=><article className="oral-saved-card" key={s.id}><div className="oral-saved-card-main"><div className="oral-saved-card-top"><span className="oral-saved-profile">{s.examProfile}</span><span className={s.status==='completed'?'oral-saved-status is-complete':'oral-saved-status is-active'}>{s.status==='completed'?'Completed':'In progress'}</span></div><b className="oral-saved-topic">{s.topic}</b><div className="oral-saved-meta"><span><b>{s.turnCount}</b>/5 answers</span><span>{new Date(s.updatedAt).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}</span><span>{new Date(s.updatedAt).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}</span></div><div className="oral-saved-progress"><i style={{width:(Math.max(0,Math.min(5,s.turnCount))/5*100)+'%'}}/></div></div><button className="oral-saved-open" type="button" onClick={()=>openSavedSession(s.id)}>{s.status==='completed'?'Review report':'Resume exam'} <span aria-hidden="true">→</span></button></article>)}</div>{savedSessions.length>1&&<button type="button" className="oral-saved-toggle" onClick={()=>setShowAllSavedExams(value=>!value)}>{showAllSavedExams?'Show less':`Show all ${savedSessions.length} exams`} <span aria-hidden="true">{showAllSavedExams?'↑':'↓'}</span></button>}</section>}<label className="ai-oral-label">Choose examination profile</label><div className="oral-profile-picker" role="group" aria-label="Examination profile"><button type="button" className={examProfile==='EBOPRAS'?'active':''} onClick={()=>setExamProfile('EBOPRAS')}><b>EBOPRAS</b><small>European Board · UEMS-oriented</small></button><button type="button" className={examProfile==='ABPS'?'active':''} onClick={()=>setExamProfile('ABPS')}><b>ABPS</b><small>US Board · safety and operative judgement</small></button></div><label className="ai-oral-label">Choose examination topic</label><select value={topic} onChange={e=>setTopic(e.target.value)}>{availableTopics.map(t=><option key={t}>{t}</option>)}</select><div className="ai-oral-rules"><b>Exam format</b><ul><li>English oral-exam style</li><li>Five question / follow-up turns</li><li>Examiner challenges your reasoning</li><li>Final score, omissions and weak points</li></ul></div><button className="ai-oral-start lesson-primary-action" onClick={begin} disabled={loading}>{loading?loadingMessage:'Start oral exam'}</button></>;
 const exam=<><div className="oral-timer-bar"><div><small>EXAM TIME</small><strong>{formatTime(elapsedSeconds)}</strong></div><div><small>QUESTION TIME</small><strong>{formatTime(questionSeconds)}</strong></div><span>{examProfile} PROFILE</span></div><div className="ai-oral-progress"><span>QUESTION {turns.length+1} / 5</span><div><i style={{width:`${turns.length/5*100}%`}}/></div></div><div className="ai-oral-question"><b>EXAMINER</b><p>{question}</p></div>{feedback&&<div className="ai-oral-feedback"><b>Examiner feedback</b><p>{feedback}</p></div>}<label className="ai-oral-label">Your answer</label><div className="oral-answer-tools"><button type="button" className="oral-voice-button" onClick={voiceInput} disabled={transcribing}>{listening?"⏹ Stop recording":transcribing?"✨ Whisper transcribing…":"🎙️ Whisper AI Dictation"}</button><span>{listening?"Recording… Speak in English, then tap to stop.":transcribing?"Whisper AI is transcribing your recording…":"Whisper AI transcription · Up to 6 minutes per answer"}</span>{transcriptionUsage&&entitlements?.plan==='free'&&<div className="whisper-usage"><div className="whisper-usage-row"><span>Weekly free Whisper quota</span><strong>{transcriptionUsage.remaining} / {transcriptionUsage.limit} remaining</strong></div><div className="whisper-usage-track"><i style={{width:`${Math.max(0,Math.min(100,transcriptionUsage.used/transcriptionUsage.limit*100))}%`}}/></div><small>{transcriptionUsage.used} used this week · resets Monday at 00:00 UTC</small></div>}</div><textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={4} placeholder="Say your answer in English, or type only key points…"/><div className="oral-quick-structure"><button type="button" onClick={()=>setDraft(v=>v+(v?"\n":"")+"Assessment: ")}>Assessment</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\n":"")+"Investigations: ")}>Investigations</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\n":"")+"Management: ")}>Management</button><button type="button" onClick={()=>setDraft(v=>v+(v?"\n":"")+"Complications: ")}>Complications</button></div><button className="ai-oral-start lesson-primary-action" onClick={submit} disabled={loading||draft.trim().length<15}>{loading?loadingMessage:<><Send size={16}/> Submit answer</>}</button><button className="ai-oral-reset" onClick={reset} disabled={loading}>End exam</button></>;
 const missingReport=<div className="ai-oral-final"><div className="ai-oral-final-score"><span>EXAM COMPLETED</span><strong>—</strong></div><h3>Report temporarily unavailable</h3><p>Your five answers are still saved, but a complete examiner report could not be recovered for this session. You do not need to repeat the exam.</p><section className="oral-review-section"><h3>Your saved answers</h3>{turns.map((turn,i)=><article className="oral-review-card" key={i}><header><span>QUESTION {i+1}</span><h4>{turn.question}</h4></header><div className="oral-review-block your-answer"><b>Your answer</b><p>{turn.answer}</p></div></article>)}</section>{recoverableReport&&<button className="ai-oral-start lesson-primary-action" onClick={recoverSavedReport} disabled={loading}>{loading?loadingMessage:'Retry AI evaluation and recover report'}</button>}<button className="ai-oral-start lesson-primary-action" onClick={reset} disabled={loading}><RotateCcw size={16}/> Back to Oral Exam</button></div>;
 const report=<div className="ai-oral-final">
  <div className="ai-oral-final-score"><span>FINAL SCORE</span><strong>{result?.score??'—'}<small>/{result?.maxScore??10}</small></strong></div>
  <h3>Examiner report</h3>{earnedXP>0&&<div className="ai-oral-xp-earned">⚡ +{earnedXP} XP earned and saved to your PLASTQUEST progress</div>}<p>{result?.summary}</p>
  {result?.strengths?.length ? <div><h4>Strengths</h4><ul>{result.strengths.map((x,i)=><li key={i}>{x}</li>)}</ul></div> : null}
  <section className="oral-critical-omissions"><h3>Critical Omissions</h3>{result?.criticalOmissions?.length?<ul>{result.criticalOmissions.map((x,i)=><li key={i}>{x}</li>)}</ul>:<p>No critical omissions were recorded by the examiner.</p>}</section>
  {result?.weakPointTags?.length ? <div className="ai-eval-tags">Weak points: {result.weakPointTags.map(t=><span key={t}>{t}</span>)}</div> : null}
  <section className="oral-scorecard"><header><div><span>JURY SCORECARD</span><h3>Five-domain assessment</h3></div><b>{result?.score??'—'}<small>/{result?.maxScore??10}</small></b></header>{[{key:'safety_and_prioritisation',label:'Safety & prioritisation',detail:'Recognises immediate threats and prioritises safely'},{key:'clinical_knowledge',label:'Clinical knowledge',detail:'Demonstrates accurate and relevant knowledge'},{key:'investigations_and_diagnosis',label:'Investigations & diagnosis',detail:'Selects appropriate tests and reaches a reasoned diagnosis'},{key:'management_and_reconstruction',label:'Management & reconstruction',detail:'Presents a safe, structured treatment plan'},{key:'communication_and_structure',label:'Communication & structure',detail:'Communicates clearly and logically'}].map(item=>{const value=Number(result?.rubricScores?.[item.key]);const score=Number.isFinite(value)?Math.max(0,Math.min(10,value)):null;return <article className="oral-scorecard-row" key={item.key}><div><b>{item.label}</b><small>{item.detail}</small></div><strong>{score===null?'—':score+'/10'}</strong><div className="oral-rubric-track"><i style={{width:(score??0)*10+'%'}}/></div></article>})}</section>
  {result?.caseSummary&&<section className="case-solution"><h3>🩺 Complete case analysis</h3><div className="case-solution-section"><h4>Case summary</h4><p>{result.caseSummary}</p></div>{result.prioritizedAssessment&&result.prioritizedAssessment.length>0&&<div className="case-solution-section"><h4>Prioritized assessment</h4><ul>{result.prioritizedAssessment.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.focusedHistoryAndExamination&&result.focusedHistoryAndExamination.length>0&&<div className="case-solution-section"><h4>History & examination</h4><ul>{result.focusedHistoryAndExamination.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.investigations&&result.investigations.length>0&&<div className="case-solution-section"><h4>Investigations</h4>{result.investigations.map((x:any,i)=><div key={i}><b>{x.test}</b><p><strong>Purpose:</strong> {x.purpose} <strong>Expected:</strong> {x.expectedFinding}</p></div>)}</div>}{result.likelyDiagnosisAndClassification&&<div className="case-solution-section"><h4>Diagnosis & classification</h4><p>{result.likelyDiagnosisAndClassification}</p></div>}{result.stepByStepManagement&&result.stepByStepManagement.length>0&&<div className="case-solution-section"><h4>Step-by-step management</h4>{result.stepByStepManagement.map((x:any,i)=><div className="case-management-step" key={i}><b>{i+1}. {x.step}</b><p>{x.action}</p><small>{x.rationale}</small></div>)}</div>}{result.biologicalOptimization&&result.biologicalOptimization.length>0&&<div className="case-solution-section"><h4>Biological optimization</h4><ul>{result.biologicalOptimization.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.perioperativePlan&&result.perioperativePlan.length>0&&<div className="case-solution-section"><h4>Perioperative plan</h4><ul>{result.perioperativePlan.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.complicationsAndMonitoring&&result.complicationsAndMonitoring.length>0&&<div className="case-solution-section"><h4>Complications & monitoring</h4>{result.complicationsAndMonitoring.map((x:any,i)=><div key={i}><b>{x.complication}</b><p>{x.monitoring}</p><small>{x.action}</small></div>)}</div>}{result.rehabilitationAndFollowUp&&result.rehabilitationAndFollowUp.length>0&&<div className="case-solution-section"><h4>Rehabilitation & follow-up</h4><ul>{result.rehabilitationAndFollowUp.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{result.idealOralAnswer&&<div className="case-solution-section ideal-case-answer"><h4>🎓 Ideal complete oral answer</h4><p>{result.idealOralAnswer}</p></div>}</section>}{result?.questionReviews?.length ? <section className="oral-review-section"><h3>Question-by-question learning review</h3><p className="oral-review-intro">Review your own answer, the missing points, and a model answer you can use in your next oral exam.</p>{result.questionReviews.map((review,i)=><article className="oral-review-card" key={i}><header><span>QUESTION {i+1}</span><h4>{review.question}</h4></header><div className="oral-review-block your-answer"><b>Your answer</b><p>{turns[i]?.answer||review.candidateAnswer||'Not captured'}</p></div>{review.missingPoints?.length>0&&<div className="oral-review-block missed"><b>What you missed</b><ul>{review.missingPoints.map((x,j)=><li key={j}>{x}</li>)}</ul></div>}<div className="oral-review-block rationale"><b>Why it matters</b><p>{review.whyItMatters}</p></div><div className="oral-review-block ideal"><b>Ideal EBOPRAS / ABPS answer</b><p>{review.idealAnswer}</p></div>{review.expectedPoints?.length>0&&<div className="oral-review-block expected"><b>Examiner expected points</b><ul>{review.expectedPoints.map((x,j)=><li key={j}>{x}</li>)}</ul></div>}</article>)}</section> : <div className="oral-review-fallback"><h3>Model answer</h3><p>The AI examiner did not return question-by-question model answers this time. Use the omissions above to review, then retry the exam for a full learning report.</p></div>}
  <button className="ai-oral-start lesson-primary-action" onClick={reset} disabled={loading}><RotateCcw size={16}/> New exam</button>
 </div>;
 return <div className="page ai-oral-page"><section className="curriculum-intro"><div className="eyebrow"><Sparkles size={14}/> LIVE AI EXAMINER</div><h1>Oral Exam Arena</h1><p>One question at a time. Give your answer, face follow-up challenges, and receive a final examiner report.</p></section><section className="ai-oral-card"><div className="oral-quota-header"><span className="oral-profile-pill">{examProfile} ORAL EXAM</span>{entitlements?.plan==='pro'?<span className="oral-quota-pill">Unlimited AI Oral Exam</span>:oralQuota&&<span className="oral-quota-pill">{oralQuota.remaining} / {oralQuota.limit} full exams remaining this week</span>}</div>{!started?setup:result?report:started&&!question?missingReport:exam}</section>{error&&<div className="ai-eval-error"><ShieldAlert size={16}/>{error}</div>}</div>;
}
