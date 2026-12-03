import LessonRenderer from './LessonRenderer';
import { giantHairyNevusLesson } from './giantHairyNevusLesson';

export default function GiantHairyNevusPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={giantHairyNevusLesson} onComplete={onComplete} />;
}
