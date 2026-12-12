import { useEffect, useState, type ComponentType } from 'react';

type PilotProps = { onComplete: () => void };
type PilotComponent = ComponentType<PilotProps>;
type PilotModule = { default: PilotComponent };
type PilotLoader = () => Promise<PilotModule>;

/**
 * Single registration point for source-reviewed interactive pilot lessons.
 * Literal dynamic imports keep every pilot out of the initial Study Room chunk.
 */
const pilotLessonCatalog: Record<string, PilotLoader> = {

};

export function isPilotLessonTopic(topic: string): boolean {
  return Object.prototype.hasOwnProperty.call(pilotLessonCatalog, topic);
}

export function PilotLessonHost({ topic, onComplete }: { topic: string; onComplete: () => void }) {
  const [Lesson, setLesson] = useState<PilotComponent | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    setLesson(null);
    setFailed(false);
    const loader = pilotLessonCatalog[topic];
    if (!loader) return () => { active = false; };
    void loader().then(module => {
      if (active) setLesson(() => module.default);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [topic]);
  if (failed) return <section className="exam-empty" role="alert">Interactive lesson could not be loaded. Please try again.</section>;
  if (!Lesson) return <div className="module-loading" role="status" aria-live="polite">Loading interactive lesson…</div>;
  return <Lesson onComplete={onComplete}/>;
}
