import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { ChevronDown, MessageCircle, Minimize2, Send, X } from 'lucide-react';
const PaywallModal = lazy(() => import('./PaywallModal'));
import {useI18n} from '../i18n';

type Props = { page: string; studyTopic: string | null; sectionId: string | null; onOpenMembership: () => void };
type Message = { id: string; role: 'user' | 'assistant'; text: string; keyPoints?: string[]; examPearls?: string[]; sourceBasis?: string; followUpQuestion?: string };
const modes = [{ id: 'teach', label: 'Teach' }, { id: 'clinical', label: 'Clinical' }, { id: 'challenge', label: 'Challenge' }, { id: 'explain', label: 'Simple' }, { id: 'recall', label: 'Recall' }];

export default function GlobalAITutor({ page, studyTopic, sectionId, onOpenMembership }: Props) {
  const {t}=useI18n();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('teach');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [failedQuestion, setFailedQuestion] = useState('');
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [accountRequired, setAccountRequired] = useState(false);
  const [launcherPosition, setLauncherPosition] = useState<{x:number;y:number}|null>(null);
  const dragOffset = useRef<{x:number;y:number}|null>(null);
  const didDrag = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);
  const topic = studyTopic ? studyTopic.split('::').slice(1).join(' · ') : 'Plastic Surgery';
  const learningContext = studyTopic
    ? 'Active Study Room lesson: ' + studyTopic.replace('::', ' · ') + (sectionId ? '. Current section: ' + sectionId : '') + '. Answer in relation to this lesson. Do not pretend the full lesson text was supplied.'
    : 'Current app area: ' + page + '. The learner is using the global PLASTQUEST Mentor.';

  useEffect(() => { if (open) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, busy, open]);
  useEffect(() => {
    const openForFlap = (event: Event) => {
      const detail = (event as CustomEvent<{topic?:string}>).detail;
      const name = detail?.topic?.trim();
      if (!name) return;
      setMode('clinical');
      setDraft('Teach me the surgical anatomy, indications, operative steps, key complications and EBOPRAS oral-exam points for ' + name + '. Distinguish established facts from uncertainty and cite reliable references where possible.');
      setOpen(true);
    };
    window.addEventListener('plastquest:open-ai-tutor', openForFlap);
    return () => window.removeEventListener('plastquest:open-ai-tutor', openForFlap);
  }, []);
  useEffect(() => { try { const saved=localStorage.getItem('plastquest-mentor-position'); if(saved){const p=JSON.parse(saved);if(Number.isFinite(p.x)&&Number.isFinite(p.y))setLauncherPosition({x:p.x,y:p.y});} } catch {} }, []);
  // Keep the floating Mentor inside the actually visible Safari viewport,
  // which shrinks and may shift when the iOS keyboard opens.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => {
      const root = document.documentElement;
      root.style.setProperty('--pq-visual-viewport-height', viewport.height + 'px');
      root.style.setProperty('--pq-visual-viewport-top', viewport.offsetTop + 'px');
    };
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    window.addEventListener('orientationchange', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      window.removeEventListener('orientationchange', update);
      document.documentElement.style.removeProperty('--pq-visual-viewport-height');
      document.documentElement.style.removeProperty('--pq-visual-viewport-top');
    };
  }, []);
  useEffect(() => {
    const clamp = () => {
      // Do not reposition the launcher while Safari's on-screen keyboard
      // is changing the visual viewport for a focused form control.
      const active = document.activeElement;
      if (active instanceof HTMLElement && (
        active.isContentEditable ||
        active.matches('input, textarea, select')
      )) return;
      setLauncherPosition(current => {
      if (!current) return current;
      const maxX = Math.max(8, window.innerWidth - 66);
      const maxY = Math.max(8, window.innerHeight - 66);
      const next = { x: Math.min(current.x, maxX), y: Math.min(current.y, maxY) };
      if (next.x !== current.x || next.y !== current.y) {
        try { localStorage.setItem('plastquest-mentor-position', JSON.stringify(next)); } catch {}
      }
      return next;
      });
    };
    window.addEventListener('resize', clamp);
    window.addEventListener('orientationchange', clamp);
    return () => {
      window.removeEventListener('resize', clamp);
      window.removeEventListener('orientationchange', clamp);
    };
  }, []);

  const startDrag=(event:PointerEvent<HTMLButtonElement>)=>{if(event.button!==0)return;const rect=event.currentTarget.getBoundingClientRect();didDrag.current=false;dragOffset.current={x:event.clientX-rect.left,y:event.clientY-rect.top};event.currentTarget.setPointerCapture(event.pointerId);};
  const moveDrag=(event:PointerEvent<HTMLButtonElement>)=>{if(!dragOffset.current)return;didDrag.current=true;const x=Math.max(8,Math.min(window.innerWidth-66,event.clientX-dragOffset.current.x));const y=Math.max(8,Math.min(window.innerHeight-66,event.clientY-dragOffset.current.y));setLauncherPosition({x,y});};
  const stopDrag=()=>{const current=launcherPosition;dragOffset.current=null;if(current){try{localStorage.setItem('plastquest-mentor-position',JSON.stringify(current));}catch{}}};

  async function sendMessage(event?: FormEvent, retryQuestion?: string) {
    event?.preventDefault();
    const question = retryQuestion || draft.trim();
    if (!question || busy) return;
    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', text: question };
    const prior = messages.slice(-8).map(m => (m.role === 'user' ? 'Learner: ' : 'Mentor: ') + m.text).join('\n\n');
    if (!retryQuestion) setMessages(current => [...current, userMessage]);
    setDraft('');
    setError('');
    setAccountRequired(false);
    setBusy(true);
    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ topic, mode, question, context: [learningContext, prior ? 'Recent conversation (for continuity only):\n' + prior : ''].filter(Boolean).join('\n\n').slice(0, 6000) }),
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
      const result = payload?.response;
      if (!result || typeof result.answer !== 'string' || !result.answer.trim()) throw new Error('ai_invalid_response');
      const text = result.answer;
      setMessages(current => [...current, { id: crypto.randomUUID(), role: 'assistant', text, keyPoints: result.keyPoints, examPearls: result.examPearls, sourceBasis: result.sourceBasis, followUpQuestion: result.followUpQuestion }]);
      setFailedQuestion('');
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      const needsAccount = message === 'unauthorized';
      if (needsAccount) setAccountRequired(true);
      setError(message === 'ai_capacity_temporarily_paused' ? t('ai.capacityPaused') : message === 'ai_quota_exceeded' ? 'You have used your 5 free AI Tutor questions for today. Upgrade to Pro for unlimited AI Tutor access.' : needsAccount ? 'Create a free PLASTQUEST account to start learning with Mentor.' : 'Mentor is having a brief connection issue. Your message is saved—please try again.');
      setFailedQuestion(message === 'ai_quota_exceeded' || needsAccount ? '' : question);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <div className="pq-mentor-launcher" style={launcherPosition?{left:launcherPosition.x,top:launcherPosition.y,right:"auto",bottom:"auto"}:undefined}>
      <button className={'pq-mentor-fab' + (open ? ' is-open' : '')} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} onClick={() => {if(!didDrag.current)setOpen(value => !value);didDrag.current=false;}} aria-label={open ? 'Close PLASTQUEST Mentor' : 'Open PLASTQUEST Mentor'} aria-expanded={open} title="Drag to move · Tap to open">
        {open ? <X size={23}/> : <img className="pq-mentor-fab-image" src="/images/ai-tutor-avatar.webp" alt="" loading="lazy" decoding="async"/>}
      </button>
      {!open && <span className="pq-mentor-tooltip">Ask Mentor</span>}
    </div>
    {open && <section className="pq-mentor-window" role="dialog" aria-label="PLASTQUEST Mentor chat">
      <header className="pq-mentor-header">
        <div className="pq-mentor-avatar"><img src="/images/ai-tutor-avatar.webp" alt="" loading="lazy" decoding="async"/><span/></div>
        <div className="pq-mentor-heading"><strong>PLASTQUEST Mentor</strong><small>{studyTopic ? 'Lesson-aware · ' + topic : 'Your plastic surgery learning companion'}</small></div>
        <button onClick={() => setOpen(false)} aria-label="Minimize Mentor"><Minimize2 size={17}/></button>
        <button onClick={() => setOpen(false)} aria-label="Close Mentor"><X size={18}/></button>
      </header>
      <div className="pq-mentor-modebar" aria-label="Tutor mode">
        {modes.map(item => <button key={item.id} className={mode === item.id ? 'active' : ''} onClick={() => setMode(item.id)}>{item.label}</button>)}
      </div>
      <div className="pq-mentor-messages" aria-live="polite">
        {messages.length === 0 && <div className="pq-mentor-welcome">
          <img className="pq-mentor-welcome-mascot" src="/images/ai-tutor-mascot.webp" alt="PLASTQUEST AI Mentor" loading="lazy" decoding="async"/>
          <h3>What are we learning today?</h3>
          <p>{studyTopic ? 'I am ready to help with ' + topic + '. Ask about a concept, technique or clinical decision.' : 'Ask me anything about plastic surgery, reconstructive principles or exam preparation.'}</p>
          <div className="pq-mentor-suggestions">
            {['Explain the key principles', 'Give me a clinical approach', 'Ask me an exam question'].map((q, i) => <button key={q} onClick={() => { setMode(i === 1 ? 'clinical' : i === 2 ? 'challenge' : 'teach'); setDraft(q); }}>{q}</button>)}
          </div>
        </div>}
        {messages.map(message => <article key={message.id} className={'pq-mentor-message ' + message.role}>
          <div className="pq-mentor-bubble">{message.text}</div>
          {message.keyPoints?.length ? <div className="pq-mentor-extra"><b>Key points</b><ul>{message.keyPoints.map((point, i) => <li key={i}>{point}</li>)}</ul></div> : null}
          {message.examPearls?.length ? <div className="pq-mentor-extra"><b>Exam pearls</b><ul>{message.examPearls.map((point, i) => <li key={i}>{point}</li>)}</ul></div> : null}
          {message.sourceBasis && <small className="pq-mentor-source">{message.sourceBasis}</small>}
          {message.followUpQuestion && <button className="pq-mentor-followup" onClick={() => { setMode('challenge'); setDraft(message.followUpQuestion || ''); }}>{message.followUpQuestion} <ChevronDown size={13}/></button>}
        </article>)}
        {busy && <div className="pq-mentor-typing"><span/><span/><span/> Mentor is thinking…</div>}
        {error && <div className="pq-mentor-error" role="status"><span>{error}</span>{accountRequired && <div className="pq-mentor-signup-cta"><small>{t('ai.tutorQuotaPitch')}</small><button type="button" onClick={() => { setOpen(false); onOpenMembership(); }}>Create free account</button></div>}{failedQuestion && <button type="button" onClick={() => { setError(''); void sendMessage(undefined, failedQuestion); }}>Try again</button>}<button type="button" onClick={() => setError('')}>Dismiss</button></div>}
        <div ref={endRef}/>
      </div>
      <form className="pq-mentor-composer" onSubmit={sendMessage}>
        <textarea value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void sendMessage(); } }} placeholder="Ask your Mentor…" rows={2} disabled={busy}/>
        <button type="submit" disabled={busy || !draft.trim()} aria-label="Send message"><Send size={17}/></button>
      </form>
      <footer className="pq-mentor-footnote"><MessageCircle size={12}/> Educational support · Verify clinical decisions with trusted sources</footer>
    </section>}
    {paywallOpen && <Suspense fallback={null}><PaywallModal open={paywallOpen} onClose={() => setPaywallOpen(false)}/></Suspense>}
  </>;
}
