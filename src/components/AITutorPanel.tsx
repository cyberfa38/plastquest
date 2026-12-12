import { useState } from 'react';
import { Sparkles, Brain, GraduationCap, Swords, MessageCircle, Zap, BookOpen, RotateCcw } from 'lucide-react';
import PaywallModal from './PaywallModal';
import {useI18n} from '../i18n';

type Props = { topic: string; context?: string };
type TutorResponse = {
 answer: string; keyPoints?: string[]; examPearls?: string[]; memoryHook?: string;
 miniRecall?: string[]; clinicalApplication?: string; sourceBasis?: string; followUpQuestion?: string;
};
const modes = [
 { id: 'teach', label: 'Teach', icon: GraduationCap },
 { id: 'challenge', label: 'Challenge', icon: Swords },
 { id: 'clinical', label: 'Clinical', icon: Brain },
 { id: 'explain', label: 'Simple', icon: MessageCircle },
 { id: 'recall', label: 'Recall', icon: RotateCcw },
];
const quickPrompts = ['Give me a 60-second overview', 'Create a step-by-step algorithm', 'Compare the main techniques', 'What are the common mistakes?'];

export default function AITutorPanel({ topic, context = '' }: Props) {
 const {t}=useI18n();
 const [mode, setMode] = useState('teach');
 const [question, setQuestion] = useState('');
 const [busy, setBusy] = useState(false);
 const [result, setResult] = useState<TutorResponse | null>(null);
 const [error, setError] = useState('');
 const [paywallOpen,setPaywallOpen]=useState(false);
 const [accountRequired,setAccountRequired]=useState(false);
 async function ask(q = question) {
  if (!q.trim()) return;
  setBusy(true); setError(''); setAccountRequired(false);
  try {
   const response = await fetch('/api/ai/tutor', {
    method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ topic, mode, question: q, context }),
   });
   let payload: any = null;
   try { payload = await response.json(); } catch { payload = null; }
   if (!response.ok) {
    if (response.status === 401) { setAccountRequired(true); throw new Error('unauthorized'); }
    if (response.status === 429 && payload?.error === 'ai_quota_exceeded') { setPaywallOpen(true); throw new Error('ai_quota_exceeded'); }
    if (response.status === 503 && payload?.error === 'ai_capacity_temporarily_paused') throw new Error('ai_capacity_temporarily_paused');
    if (response.status === 502 || response.status === 503) throw new Error('ai_temporarily_unavailable');
    throw new Error('ai_request_failed');
   }
   if (typeof payload?.response?.answer !== 'string' || !payload.response.answer.trim()) throw new Error('ai_invalid_response');
   setResult(payload.response); setQuestion('');
  } catch (e) {
   const code = e instanceof Error ? e.message : '';
   const needsAccount = code === 'unauthorized';
   if (needsAccount) setAccountRequired(true);
   setError(code === 'ai_capacity_temporarily_paused' ? t('ai.capacityPaused') : code === 'ai_quota_exceeded' ? 'You have reached today’s AI Tutor limit.' : needsAccount ? 'Create a free PLASTQUEST account to use AI Tutor.' : 'AI Tutor is temporarily unavailable. Your question is still here—please try again shortly.');
  }
  finally { setBusy(false); }
 }
 return (
  <><section className="ai-tutor-panel ai-tutor-v2">
   <header className="ai-tutor-header"><div className="ai-tutor-mark"><img src="/images/ai-tutor-mascot.webp" alt="" loading="lazy" decoding="async"/></div><div><strong>PLASTQUEST AI TUTOR</strong><small>Learn · understand · recall · apply</small></div></header>
   <div className="ai-tutor-modes">
    {modes.map((m) => { const Icon = m.icon; return <button key={m.id} className={mode === m.id ? 'active' : ''} onClick={() => setMode(m.id)}><Icon size={15}/>{m.label}</button>; })}
   </div>
   <div className="ai-tutor-quick-prompts">
    {quickPrompts.map((prompt, i) => <button key={prompt} onClick={() => { setMode(i === 0 ? 'explain' : i === 1 ? 'teach' : 'clinical'); setQuestion(prompt); }}>{prompt}</button>)}
   </div>
   <textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={mode === 'challenge' ? 'Give me a difficult question and challenge my reasoning…' : mode === 'recall' ? 'Test my recall. Ask one question at a time…' : 'Ask about this topic, request an algorithm, compare techniques, or explain a concept…'} rows={3}/>
   <button className="ai-tutor-submit" disabled={busy || !question.trim()} onClick={() => ask()}><Sparkles size={16}/>{busy ? 'Building your learning response…' : 'Ask AI tutor'}</button>
   {error && <div className="ai-tutor-error" role="status"><p>{error}</p>{accountRequired && <><small>Free: 6 AI Tutor questions per day. Pro: 40 per day.</small><button type="button" onClick={()=>window.dispatchEvent(new Event('plastquest:open-membership'))}>Create free account</button></>}</div>}
   {result && <div className="ai-tutor-result">
    <h3>Learning response</h3><div className="ai-tutor-answer">{result.answer}</div>
    {result.sourceBasis && <div className="ai-tutor-source-note"><BookOpen size={15}/><span>{result.sourceBasis}</span></div>}
    {result.keyPoints && result.keyPoints.length > 0 && <section className="ai-tutor-section"><h4><Zap size={15}/> High-yield points</h4><ul>{result.keyPoints.map((point, i) => <li key={i}>{point}</li>)}</ul></section>}
    {result.examPearls && result.examPearls.length > 0 && <section className="ai-tutor-section"><h4>💎 Clinical / exam pearls</h4><ul>{result.examPearls.map((point, i) => <li key={i}>{point}</li>)}</ul></section>}
    {result.memoryHook && <div className="ai-tutor-memory"><b>🧠 Memory hook</b><p>{result.memoryHook}</p></div>}
    {result.clinicalApplication && <section className="ai-tutor-section"><h4>Apply it</h4><p>{result.clinicalApplication}</p></section>}
    {result.miniRecall && result.miniRecall.length > 0 && <section className="ai-tutor-recall"><h4>Active recall</h4>{result.miniRecall.map((item, i) => { const parts = item.split('|'); return <details key={i}><summary>Question {i + 1}: {parts[0]}</summary><p>{parts.slice(1).join('|') || 'Try to answer before revealing the explanation.'}</p></details>; })}</section>}
    {result.followUpQuestion && <div className="ai-tutor-followup"><b>Next challenge</b><p>{result.followUpQuestion}</p><button onClick={() => { setMode('challenge'); setQuestion(result.followUpQuestion || ''); }}>Try this question</button></div>}
   </div>}
  </section><PaywallModal open={paywallOpen} onClose={()=>setPaywallOpen(false)}/></>
 );
}
