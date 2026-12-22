import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent } from 'react';

const GlobalAITutor = lazy(() => import('./GlobalAITutor'));

type Props = {
  page: string;
  studyTopic: string | null;
  sectionId: string | null;
  onOpenMembership: () => void;
};

function loadPosition(): { x: number; y: number } | null {
  try {
    const saved = localStorage.getItem('plastquest-mentor-position');
    if (!saved) return null;
    const value = JSON.parse(saved);
    if (Number.isFinite(value?.x) && Number.isFinite(value?.y)) return { x: value.x, y: value.y };
  } catch {}
  return null;
}

const flapPrompt = (name: string) =>
  'Teach me the surgical anatomy, indications, operative steps, key complications and EBOPRAS oral-exam points for ' + name + '. Distinguish established facts from uncertainty and cite reliable references where possible.';

export default function GlobalAITutorGate(props: Props) {
  const [loaded, setLoaded] = useState(false);
  const [openRequestId, setOpenRequestId] = useState(0);
  const [openPrompt, setOpenPrompt] = useState('');
  const [position, setPosition] = useState<{ x: number; y: number } | null>(loadPosition);
  const positionRef = useRef(position);
  const dragOffset = useRef<{ x: number; y: number } | null>(null);
  const didDrag = useRef(false);

  useEffect(() => {
    const openFromEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ topic?: string }>).detail;
      const topic = detail?.topic?.trim();
      if (!topic) return;
      setOpenPrompt(flapPrompt(topic));
      setOpenRequestId(current => current + 1);
      setLoaded(true);
    };
    window.addEventListener('plastquest:open-ai-tutor', openFromEvent);
    return () => window.removeEventListener('plastquest:open-ai-tutor', openFromEvent);
  }, []);

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    didDrag.current = false;
    dragOffset.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!dragOffset.current) return;
    didDrag.current = true;
    const next = {
      x: Math.max(8, Math.min(window.innerWidth - 66, event.clientX - dragOffset.current.x)),
      y: Math.max(8, Math.min(window.innerHeight - 66, event.clientY - dragOffset.current.y)),
    };
    positionRef.current = next;
    setPosition(next);
  };
  const stopDrag = () => {
    dragOffset.current = null;
    if (positionRef.current) {
      try { localStorage.setItem('plastquest-mentor-position', JSON.stringify(positionRef.current)); } catch {}
    }
  };
  const openFromTap = () => {
    if (didDrag.current) {
      didDrag.current = false;
      return;
    }
    setOpenPrompt('');
    setOpenRequestId(current => current + 1);
    setLoaded(true);
  };

  if (loaded) {
    return (
      <Suspense fallback={
        <div className="pq-mentor-launcher" style={position ? { left: position.x, top: position.y, right: 'auto', bottom: 'auto' } : undefined}>
          <button className="pq-mentor-fab" type="button" disabled aria-label="Loading PLASTQUEST Mentor">
            <img className="pq-mentor-fab-image" src="/images/ai-tutor-avatar.webp" alt="" />
          </button>
        </div>
      }>
        <GlobalAITutor {...props} openRequestId={openRequestId} openPrompt={openPrompt} />
      </Suspense>
    );
  }

  return (
    <div className="pq-mentor-launcher" style={position ? { left: position.x, top: position.y, right: 'auto', bottom: 'auto' } : undefined}>
      <button
        className="pq-mentor-fab"
        type="button"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onClick={openFromTap}
        aria-label="Open PLASTQUEST Mentor"
        aria-expanded={false}
        title="Drag to move · Tap to open"
      >
        <img className="pq-mentor-fab-image" src="/images/ai-tutor-avatar.webp" alt="" loading="lazy" decoding="async" />
      </button>
      <span className="pq-mentor-tooltip">Ask Mentor</span>
    </div>
  );
}
