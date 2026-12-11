import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Clock3, Crown, Heart, RotateCcw, Share2, Shield, Skull, Swords, Trophy, Zap } from 'lucide-react';
import { errorHaptic, lightImpactHaptic, successHaptic } from './utils/haptics';
import { getBossWorldQuestionCounts, getBossWorlds, type BossLearnerLevel, type BossMode, type BossQuestion, type BossSession, type BossWorld } from './data/bossExamSources';
import './styles.boss-exam.css';

type RematchQuestion = Pick<BossQuestion, 'title' | 'question' | 'options' | 'correct' | 'feedback' | 'source'>;
type ExamResult = { score: number; maxScore: number; missed: RematchQuestion[] };
type ChallengeSessionResponse={attemptId:string;session:BossSession};
type Props = { onExamComplete?: (id: string, result: ExamResult, verifiedReward?:{attemptId:string;awardedXP:number}) => void; initialWorldId?:string; challengeId?:string; onChallengeComplete?:(score:number,maxScore:number,awardedXP:number)=>void };
type RunResult = { score: number; maxScore: number; missed: BossQuestion[]; bossDefeated: boolean; heartsRemaining: number; bestCombo: number; xpLabel: string };

const levels: { value: BossLearnerLevel; label: string; hint: string }[] = [
  { value: 'medical-student', label: 'Medical Student', hint: 'Foundations and core principles' },
  { value: 'junior-resident', label: 'Junior Resident', hint: 'Clinical assessment and decisions' },
  { value: 'board-candidate', label: 'Board Candidate', hint: 'Advanced and board-level reasoning' },
];
const modes: { value: BossMode; label: string; hint: string }[] = [
  { value: 'standard', label: 'Standard', hint: 'No timer' },
  { value: 'survival', label: 'Survival', hint: '45 seconds per question' },
  { value: 'blitz', label: 'Blitz', hint: '20 seconds per question' },
];
const phases = ['FOUNDATIONS', 'CLINICAL DECISION', 'COMPLICATION / BOARD TRAP'];
const timeForMode = (mode: BossMode) => mode === 'survival' ? 45 : mode === 'blitz' ? 20 : 0;
const bossMaxHp = (count: number) => Math.round(count * 8 * 0.85);
const damageForCombo = (combo: number) => Math.round(8 * (1 + Math.min(combo, 5) * 0.15));
const levelLabel = (level: BossLearnerLevel) => levels.find(item => item.value === level)?.label || 'Board Candidate';
const titleForScore = (score: number, max: number) => {
  const percent = max ? score / max * 100 : 0;
  if (percent >= 90) return 'Board Crusher';
  if (percent >= 80) return 'Senior Strategist';
  if (percent >= 70) return 'Clinical Tactician';
  if (percent >= 60) return 'Battle-Tested Resident';
  return 'Rising Surgeon';
};

async function shareScoreCard(result: RunResult, world: BossWorld, level: BossLearnerLevel, mode: BossMode) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Score card rendering is not supported on this device.');
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, '#090f1e'); gradient.addColorStop(1, '#172a43');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1080, 1350);
  ctx.strokeStyle = '#4fe0bb'; ctx.lineWidth = 8; ctx.strokeRect(38, 38, 1004, 1274);
  ctx.fillStyle = '#8ca4bf'; ctx.font = '700 34px Arial'; ctx.fillText('PLASTQUEST  /  BOSS ARENA', 88, 142);
  ctx.fillStyle = '#fff'; ctx.font = '800 82px Arial'; ctx.fillText(result.bossDefeated ? 'BOSS DEFEATED' : result.heartsRemaining <= 0 ? 'PLAYER DEFEATED' : 'BOSS SURVIVED', 88, 310);
  ctx.fillStyle = '#4fe0bb'; ctx.font = '700 48px Arial'; ctx.fillText(world.name.toUpperCase(), 92, 400);
  ctx.fillStyle = '#fff'; ctx.font = '800 190px Arial'; ctx.fillText(`${Math.round(result.score / Math.max(1, result.maxScore) * 100)}%`, 82, 690);
  ctx.fillStyle = '#b8c7d9'; ctx.font = '600 46px Arial'; ctx.fillText(`${result.score} / ${result.maxScore} correct decisions`, 92, 785);
  ctx.fillStyle = '#4fe0bb'; ctx.font = '700 54px Arial'; ctx.fillText(`BEST COMBO   x${result.bestCombo}`, 92, 930);
  ctx.fillStyle = '#fff'; ctx.font = '700 58px Arial'; ctx.fillText(result.xpLabel, 92, 1080);
  ctx.fillStyle = '#91a7bf'; ctx.font = '500 30px Arial'; ctx.fillText(`${levelLabel(level)}  ·  ${mode.toUpperCase()} MODE`, 92, 1190);
  ctx.fillText('Train your judgement. Defend your decisions.', 92, 1248);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not render the score card.');
  const file = new File([blob], 'plastquest-boss-result.png', { type: 'image/png' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: 'PLASTQUEST Boss Arena', text: `${world.name}: ${result.score}/${result.maxScore}` });
  } else {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'plastquest-boss-result.png'; anchor.click();
    URL.revokeObjectURL(url);
  }
}

export default function WorldBossExam({ onExamComplete,initialWorldId,challengeId,onChallengeComplete }: Props) {
  const worlds = useMemo(() => getBossWorlds(), []);
  const [level, setLevel] = useState<BossLearnerLevel>('board-candidate');
  const [mode, setMode] = useState<BossMode>('standard');
  const [session, setSession] = useState<BossSession | null>(null);
  const [loadingWorld, setLoadingWorld] = useState<string | null>(null);
  const [questionCounts, setQuestionCounts] = useState<Record<string, number>>({});
  const [loadError, setLoadError] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<BossQuestion[]>([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [bossHp, setBossHp] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [sharing, setSharing] = useState(false);
  const [challengeAttemptId,setChallengeAttemptId]=useState<string|null>(null);
  const [bossAttemptId,setBossAttemptId]=useState<string|null>(null);
  const [lastAnswerCorrect,setLastAnswerCorrect]=useState<boolean|null>(null);
  const [lastAnswerFeedback,setLastAnswerFeedback]=useState('');
  const [answerSubmitting,setAnswerSubmitting]=useState(false);
  const [challengeSubmitting,setChallengeSubmitting]=useState(false);

  useEffect(() => {
    let active = true;
    setQuestionCounts({});
    void getBossWorldQuestionCounts(level).then(counts => {
      if (active) setQuestionCounts(counts);
    }).catch(() => {
      if (active) setQuestionCounts({});
    });
    return () => { active = false; };
  }, [level]);

  const question = session?.questions[questionIndex] || null;
  const totalQuestions = session?.questions.length || 0;
  const phaseIndex = totalQuestions ? Math.min(2, Math.floor(questionIndex / (totalQuestions / 3))) : 0;
  const maxHp = totalQuestions ? bossMaxHp(totalQuestions) : 0;
  const timerLimit = timeForMode(mode);

  const finishRun = (nextScore: number, nextMissed: BossQuestion[], nextHp: number, nextHearts: number, nextBestCombo: number) => {
    if (!session || result) return;
    const run: RunResult = {
      score: nextScore, maxScore: totalQuestions, missed: nextMissed,
      bossDefeated: nextHp <= 0, heartsRemaining: nextHearts,
      bestCombo: nextBestCombo, xpLabel: titleForScore(nextScore, totalQuestions),
    };
    setResult(run);
    if(!challengeId&&bossAttemptId){
      setChallengeSubmitting(true);
      void fetch('/api/boss-exams/'+bossAttemptId+'/submit',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({earlyTermination:nextHearts<=0})})
        .then(async response=>{const data=await response.json();if(!response.ok)throw new Error(data.error||'Could not submit verified Boss Exam');onExamComplete?.('boss-'+session.world.id,{score:Number(data.score),maxScore:Number(data.maxScore),missed:nextMissed.map(item=>({title:item.title,question:item.question,options:item.options,correct:item.correct,feedback:item.feedback,source:item.source}))},{attemptId:bossAttemptId,awardedXP:Number(data.awardedXP)||0});})
        .catch(error=>setLoadError(error instanceof Error?error.message:'Could not submit verified Boss Exam'))
        .finally(()=>setChallengeSubmitting(false));
    }
    if(challengeId&&challengeAttemptId){
      setChallengeSubmitting(true);
      void fetch('/api/challenges/'+challengeId+'/submit',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({attemptId:challengeAttemptId})})
       .then(async response=>{const data=await response.json();if(!response.ok)throw new Error(data.error||'Could not submit verified challenge');onChallengeComplete?.(Number(data.score),Number(data.maxScore),Number(data.awardedXP)||0);})
       .catch(error=>setLoadError(error instanceof Error?error.message:'Could not submit verified challenge'))
       .finally(()=>setChallengeSubmitting(false));
    }
    if (run.bossDefeated) void successHaptic(); else void errorHaptic();
  };

  const resolveAnswer = async (selected: number | null, timeout = false) => {
    if (!session || !question || answered || answerSubmitting || result) return;
    setAnswerSubmitting(true);
    let isCorrect=selected!==null&&selected===question.correct;
    let resolvedQuestion=question;
    if(challengeId&&challengeAttemptId){
      try{
        const response=await fetch('/api/challenges/'+challengeId+'/answer',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({attemptId:challengeAttemptId,index:questionIndex,answer:selected===null?-1:selected})});
        const data=await response.json();if(!response.ok)throw new Error(data.error||'Could not record challenge answer');
        isCorrect=!!data.correct;resolvedQuestion={...question,correct:Number(data.correctIndex),feedback:String(data.feedback||'')};setLastAnswerFeedback(String(data.feedback||''));
      }catch(error){setLoadError(error instanceof Error?error.message:'Could not record challenge answer');setAnswerSubmitting(false);return;}
    }else if(bossAttemptId){
      try{
        const response=await fetch('/api/boss-exams/'+bossAttemptId+'/answer',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({index:questionIndex,answer:selected===null?-1:selected})});
        const data=await response.json();if(!response.ok)throw new Error(data.error||'Could not record verified answer');
        isCorrect=!!data.correct;setLastAnswerFeedback(String(data.feedback||''));
      }catch(error){setLoadError(error instanceof Error?error.message:'Could not record verified answer');setAnswerSubmitting(false);return;}
    }
    setAnswerSubmitting(false);setLastAnswerCorrect(isCorrect);setAnswered(true);setTimedOut(timeout);
    if (isCorrect) {
      void successHaptic();
      const nextCombo = combo + 1;
      setScore(value => value + 1); setCombo(nextCombo); setBestCombo(value => Math.max(value, nextCombo));
      setBossHp(value => Math.max(0, value - damageForCombo(nextCombo)));
    } else {
      void errorHaptic();
      const nextMissed = [...missed, resolvedQuestion];
      const nextHearts = hearts - (question.criticalSafety ? 1 : 0);
      setMissed(nextMissed); setCombo(0);
      if (question.criticalSafety) setHearts(nextHearts);
      if (nextHearts <= 0) finishRun(score, nextMissed, bossHp, nextHearts, bestCombo);
    }
  };

  useEffect(() => {
    if (!session || result || answered || mode === 'standard') return;
    if (secondsLeft <= 0) { resolveAnswer(null, true); return; }
    const timer = window.setTimeout(() => setSecondsLeft(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [session, result, answered, mode, secondsLeft, questionIndex]);

  const start = async (world: BossWorld) => {
    setLoadingWorld(world.id); setLoadError('');
    try {
      let nextSession:BossSession;
      if(challengeId){
        const response=await fetch('/api/challenges/'+challengeId+'/start',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({})});
        const data=await response.json() as ChallengeSessionResponse;if(!response.ok)throw new Error((data as any).error||'Could not start verified challenge');
        setChallengeAttemptId(data.attemptId);setBossAttemptId(null);nextSession=data.session;
      }else{
        const response=await fetch('/api/boss-exams/start',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({worldId:world.id,level})});
        const data=await response.json() as {attemptId:string;session:BossSession};if(!response.ok)throw new Error((data as any).error||'Could not start verified Boss Exam');
        setBossAttemptId(data.attemptId);setChallengeAttemptId(null);nextSession=data.session;
      }
      setSession(nextSession); setQuestionIndex(0); setChoice(null); setAnswered(false);setLastAnswerCorrect(null);setLastAnswerFeedback('');
      setScore(0); setMissed([]); setCombo(0); setBestCombo(0); setHearts(3);
      setBossHp(bossMaxHp(nextSession.questions.length)); setSecondsLeft(timeForMode(mode));
      setTimedOut(false); setResult(null); void lightImpactHaptic();
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not build this Boss Exam.');
    } finally { setLoadingWorld(null); }
  };

  const nextQuestion = () => {
    if (!session || !question || !answered || result) return;
    if (questionIndex + 1 >= totalQuestions) { finishRun(score, missed, bossHp, hearts, bestCombo); return; }
    setQuestionIndex(value => value + 1); setChoice(null); setAnswered(false);setLastAnswerCorrect(null);setLastAnswerFeedback(''); setTimedOut(false); setSecondsLeft(timerLimit);
  };

  useEffect(()=>{if(!initialWorldId||!challengeId)return;const world=worlds.find(item=>item.id===initialWorldId);if(world&&!session)void start(world);},[initialWorldId,challengeId]);
  const backToArena = () => { setSession(null); setResult(null); setQuestionIndex(0); setLoadError('');setChallengeAttemptId(null);setBossAttemptId(null); };
  const share = async () => {
    if (!result || !session) return;
    setSharing(true);
    try { await shareScoreCard(result, session.world, level, mode); }
    catch (error) { setLoadError(error instanceof Error ? error.message : 'Sharing is unavailable.'); }
    finally { setSharing(false); }
  };

  if (!session) return <div className="page examiner-page boss-arena-page">
    <section className="boss-arena-hero">
      <div className="boss-arena-kicker"><Swords size={15}/> PLASTQUEST · BOSS ARENA</div>
      <h1>Choose your boss.</h1>
      <p>Every run is built from reviewed Study Room questions and a clinical case from the existing case library. No question repeats inside a session.</p>
      <div className="boss-arena-settings">
        <label>Training level<select value={level} onChange={event => setLevel(event.target.value as BossLearnerLevel)}>{levels.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
        <label>Battle mode<select value={mode} onChange={event => setMode(event.target.value as BossMode)}>{modes.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
      </div>
      <div className="boss-level-hint">{levels.find(item => item.value === level)?.hint} <span>·</span> {modes.find(item => item.value === mode)?.hint}</div>
    </section>
    {loadError && <div className="boss-error" role="alert">{loadError}</div>}
    <div className="boss-world-grid">{(initialWorldId?worlds.filter(world=>world.id===initialWorldId):worlds).map(world => <button className="boss-world-card" key={world.id} onClick={() => void start(world)} disabled={loadingWorld !== null || questionCounts[world.id] === 0}>
      <div className="boss-world-card-top"><span className="boss-world-emoji">{world.emoji}</span><span className="boss-world-count">{questionCounts[world.id] === undefined ? "CHECKING…" : `${questionCounts[world.id]} QUESTIONS`}</span></div>
      <h2>{world.name}</h2><p>{world.description}</p>
      <div className="boss-world-meta"><span>{world.sourceCount} Study Room sources</span><span>{world.caseCount} case files</span></div>
      <div className="boss-world-cta">{loadingWorld === world.id ? 'Building your arena…' : questionCounts[world.id] === 0 ? 'Questions coming soon' : 'Enter arena'} <span>→</span></div>
    </button>)}</div>
  </div>;

  if (result) {
    const percent = Math.round(result.score / Math.max(1, result.maxScore) * 100);
    return <div className="page examiner-page boss-arena-page">
      <button className="back-link" onClick={backToArena}><ArrowLeft size={15}/> All Bosses</button>
      <section className={'boss-result-card ' + (result.bossDefeated ? 'boss-result-victory' : 'boss-result-survival')}>
        <div className="boss-result-kicker">{session.world.emoji} {session.world.name.toUpperCase()} · RUN COMPLETE</div>
        <div className="boss-result-icon">{result.bossDefeated ? <Trophy size={42}/> : <Skull size={42}/>}</div>
        <div className="boss-result-status">{result.bossDefeated ? 'BOSS DEFEATED' : result.heartsRemaining <= 0 ? 'PLAYER DEFEATED' : 'BOSS SURVIVED'}</div>
        <div className="boss-result-score">{percent}<small>%</small></div>
        <div className="boss-result-fraction">{result.score} / {result.maxScore} correct decisions</div>
        <div className="boss-result-stats"><div><b>x{result.bestCombo}</b><small>Best combo</small></div><div><b>{result.heartsRemaining}/3</b><small>Hearts left</small></div><div><b>{result.missed.length}</b><small>Weak points</small></div></div>
        <div className="boss-result-title"><Crown size={17}/> {result.xpLabel}</div>
        <div className="boss-result-footer">PLASTQUEST · Train your judgement. Defend your decisions.</div>
      </section>
      <div className="boss-result-actions">
        <button className="complete-topic" onClick={share} disabled={sharing}><Share2 size={16}/> {sharing ? 'Preparing card…' : 'Share score card'}</button>
        <button className="secondary-action" onClick={() => void start(session.world)}><RotateCcw size={15}/> Rematch</button>
        <button className="secondary-action" onClick={backToArena}>Choose another boss</button>
      </div>
      {loadError && <div className="boss-error" role="alert">{loadError}</div>}
      {result.missed.length > 0 && <section className="boss-weak-points"><h2>Weak points to rematch</h2>{result.missed.map(item => <article key={item.id}><span>{item.topic}</span><b>{item.title}</b><p>{item.question}</p></article>)}</section>}
    </div>;
  }

  const brief = session.caseBrief;
  const hpPercent = maxHp ? Math.max(0, bossHp / maxHp * 100) : 0;
  return <div className="page examiner-page boss-arena-page">
    <button className="back-link" onClick={backToArena}><ArrowLeft size={15}/> Leave arena</button>
    <header className="boss-battle-header">
      <div className="boss-battle-heading"><span>{session.world.emoji} {session.world.name.toUpperCase()} BOSS</span><b>{levelLabel(level)} · {mode.toUpperCase()}</b></div>
      <div className="boss-phase-label">PHASE {phaseIndex + 1} / 3 · {phases[phaseIndex]}</div>
      <div className="boss-phase-track"><span style={{ width: ((questionIndex + 1) / totalQuestions * 100) + '%' }}/></div>
    </header>
    <section className="boss-health-panel">
      <div className="boss-health-top"><div><Skull size={17}/> <b>THE BOSS</b></div><span>{Math.ceil(Math.max(0, bossHp))} / {maxHp} HP</span></div>
      <div className="boss-health-track"><span style={{ width: hpPercent + '%' }}/></div>
      <div className="boss-player-stats">
        <div className="boss-hearts">{[0,1,2].map(item => <Heart key={item} size={22} fill={item < hearts ? 'currentColor' : 'transparent'} className={item < hearts ? 'heart-active' : 'heart-empty'}/>)}</div>
        <div className="boss-combo"><Zap size={16}/> COMBO <b>x{combo}</b></div>
        <div className="boss-question-count">QUESTION {questionIndex + 1} / {totalQuestions}</div>
        {mode !== 'standard' && <div className={'boss-timer ' + (secondsLeft <= 8 ? 'boss-timer-danger' : '')}><Clock3 size={15}/> {secondsLeft}s</div>}
      </div>
    </section>
    {brief && <section className="boss-case-brief">
      <div className="boss-case-kicker"><Shield size={14}/> CLINICAL CASE FILE · {brief.world.toUpperCase()}</div>
      <h2>{brief.title}</h2><p>{brief.prompt}</p><small>Board challenge: {brief.challenge}</small>
      <div className="boss-case-tags">{brief.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </section>}
    {question && <section className="boss-question-card">
      <div className="boss-question-top"><span>{question.topic}</span><span>{question.difficulty.toUpperCase()}{question.criticalSafety ? ' · CRITICAL SAFETY' : ''}</span></div>
      <h2>{question.question}</h2>
      <div className="boss-answer-options">{question.options.map((option, index) => <button key={index} className={'boss-answer-option ' + (choice === index ? 'selected' : '') + (answered && (challengeId ? lastAnswerCorrect && choice === index : index === question.correct) ? ' correct' : '') + (answered && choice === index && (challengeId ? !lastAnswerCorrect : index !== question.correct) ? ' incorrect' : '')} disabled={answered} onClick={() => { void lightImpactHaptic(); setChoice(index); }}>{option}</button>)}</div>
      {answered && <div className={'boss-answer-feedback ' + ((challengeId?lastAnswerCorrect:choice === question.correct) && !timedOut ? 'is-correct' : 'is-wrong')}>
        <b>{timedOut ? 'TIME EXPIRED' : (challengeId?lastAnswerCorrect:choice === question.correct) ? 'DIRECT HIT' : question.criticalSafety ? 'CRITICAL SAFETY ERROR · HEART LOST' : 'BOSS BLOCKED THE ATTACK'}</b>
        <p>{challengeId?lastAnswerFeedback:question.feedback}</p>
      </div>}
      <div className="boss-question-actions">{!answered
        ? <button className="complete-topic" disabled={choice === null||answerSubmitting} onClick={() => void resolveAnswer(choice)}><Shield size={15}/> Lock decision</button>
        : <button className="complete-topic" onClick={nextQuestion}>{questionIndex + 1 === totalQuestions || hearts <= 0 ? 'View battle result' : 'Next question'} <ArrowLeft size={15}/></button>}
      </div>
      <div className="boss-question-foot"><span>{phases[phaseIndex]}</span><span>{totalQuestions - questionIndex - 1} questions after this</span></div>
    </section>}
  </div>;
}
