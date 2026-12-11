import { useEffect, useState } from 'react';
import { ChevronRight, RotateCcw, ShieldAlert, Trophy } from 'lucide-react';
import { errorHaptic, lightImpactHaptic, successHaptic } from './utils/haptics';

type Question = {
  id: string;
  title: string;
  question: string;
  options: string[];
  correct: number;
  feedback: string;
  source: string;
};
type ExamResult = { score: number; maxScore: number; missed: Question[] };
type VerifiedReward = { attemptId: string; awardedXP: number };
type Props = {
  worldId: 'facial-trauma-boss' | 'panfacial-boss';
  examTitle: string;
  successMessage: string;
  reviewMessage: string;
  coreRecall: string;
  onComplete?: (result: ExamResult, verifiedReward: VerifiedReward) => void;
};

export default function ServerCaseBossExam({ worldId, examTitle, successMessage, reviewMessage, coreRecall, onComplete }: Props) {
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const current = questions[step];

  const startExam = async () => {
    setLoading(true); setError(''); setFinished(false); setStep(0); setChoice(null);
    setAnswered(false); setScore(0); setMissed([]); setAnswers([]); setQuestions([]); setAttemptId(null);
    try {
      const response = await fetch('/api/boss-exams/start', {
        method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ worldId, level: 'board-candidate' }),
      });
      const data = await response.json() as { attemptId?: string; session?: { questions?: Question[] }; error?: string };
      if (!response.ok || !data.attemptId || !Array.isArray(data.session?.questions)) throw new Error(data.error || 'Could not start the verified exam.');
      setAttemptId(data.attemptId);
      setQuestions(data.session.questions);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not start the verified exam.');
    } finally { setLoading(false); }
  };

  useEffect(() => { void startExam(); }, []);

  const submit = async () => {
    if (choice === null || answered || !attemptId || submitting) return;
    setSubmitting(true); setError('');
    try {
      const response = await fetch('/api/boss-exams/' + attemptId + '/answer', {
        method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ index: step, answer: choice }),
      });
      const data = await response.json() as { correct?: boolean; correctIndex?: number; feedback?: string; error?: string };
      if (!response.ok || typeof data.correct !== 'boolean' || !Number.isInteger(data.correctIndex)) throw new Error(data.error || 'Could not record this answer.');
      const resolved = { ...current, correct: Number(data.correctIndex), feedback: String(data.feedback || '') };
      setQuestions(previous => previous.map((question, index) => index === step ? resolved : question));
      setAnswers(previous => [...previous, choice]);
      setAnswered(true);
      if (data.correct) { setScore(previous => previous + 1); void successHaptic(); }
      else { setMissed(previous => [...previous, resolved]); void errorHaptic(); }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not record this answer.');
    } finally { setSubmitting(false); }
  };

  const next = async () => {
    if (!answered || !attemptId || submitting) return;
    if (step < questions.length - 1) {
      setStep(previous => previous + 1); setChoice(null); setAnswered(false); void lightImpactHaptic(); return;
    }
    setSubmitting(true); setError('');
    try {
      const response = await fetch('/api/boss-exams/' + attemptId + '/submit', {
        method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({}),
      });
      const data = await response.json() as { score?: number; maxScore?: number; awardedXP?: number; error?: string };
      if (!response.ok || !Number.isFinite(data.score) || !Number.isFinite(data.maxScore)) throw new Error(data.error || 'Could not complete the verified exam.');
      const verifiedResult = { score: Number(data.score), maxScore: Number(data.maxScore), missed };
      setScore(verifiedResult.score); setFinished(true);
      onComplete?.(verifiedResult, { attemptId, awardedXP: Math.max(0, Math.floor(Number(data.awardedXP) || 0)) });
      if (verifiedResult.score >= Math.ceil(verifiedResult.maxScore * 0.7)) void successHaptic(); else void errorHaptic();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not complete the verified exam.');
    } finally { setSubmitting(false); }
  };

  if (loading) return <article className="module-content"><div className="eyebrow">VERIFIED BOSS EXAM</div><h2>Preparing {examTitle}…</h2><p>Creating a secure exam session.</p></article>;
  if (error && !questions.length) return <article className="module-content"><div className="eyebrow">VERIFIED BOSS EXAM</div><h2>Exam unavailable</h2><p>{error}</p><button className="complete-topic" onClick={() => void startExam()}><RotateCcw size={16}/> Try again</button></article>;
  if (finished) return <article className="module-content"><div className="eyebrow">{examTitle.toUpperCase()} COMPLETE</div><Trophy size={32}/><h2>Score: {score}/{questions.length}</h2><p>{score >= Math.ceil(questions.length * 0.8) ? successMessage : reviewMessage}</p><div className="decision-note"><b>Core recall</b><p>{coreRecall}</p></div><button className="complete-topic" onClick={() => void startExam()}><RotateCcw size={16}/> Restart Boss Exam</button></article>;
  if (!current) return <article className="module-content"><p>No verified questions are available.</p><button className="complete-topic" onClick={() => void startExam()}>Try again</button></article>;

  return <article className="module-content">
    <div className="eyebrow">BOSS EXAM · {examTitle.toUpperCase()} · {step + 1}/{questions.length}</div>
    <div className="case-card-top"><span>{current.title}</span><span className="case-number">Score {score}</span></div>
    <h2>{current.question}</h2>
    <div className="boss-options">{current.options.map((option, index) => <button key={index} className={`boss-option ${choice === index ? 'selected' : ''} ${answered && index === current.correct ? 'correct' : ''} ${answered && choice === index && index !== current.correct ? 'incorrect' : ''}`} disabled={answered || submitting} onClick={() => { void lightImpactHaptic(); setChoice(index); }}>{option}</button>)}</div>
    {answered && <div className={choice === current.correct ? 'decision-note' : 'exam-answer'}><b>{choice === current.correct ? 'Correct' : 'Review this decision'}</b><p>{current.feedback}</p><small>Source: {current.source}</small></div>}
    {error && <p className="exam-error" role="alert">{error}</p>}
    <div className="case-nav-actions">{!answered
      ? <button className="complete-topic" disabled={choice === null || submitting} onClick={() => void submit()}>{submitting ? 'Checking…' : 'Lock answer'} <ShieldAlert size={16}/></button>
      : <button className="complete-topic" disabled={submitting} onClick={() => void next()}>{submitting ? 'Saving…' : step === questions.length - 1 ? 'Finish Boss Exam' : 'Next decision'} <ChevronRight size={16}/></button>}
    </div>
    <small>Answers and scoring are verified by the server. One decision at a time.</small>
  </article>;
}
