import LessonRenderer from './LessonRenderer';
import { woundClosureLessonScaffold } from './lessonSchema';

export default function WoundClosurePilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={woundClosureLessonScaffold} onComplete={onComplete} />;
}
