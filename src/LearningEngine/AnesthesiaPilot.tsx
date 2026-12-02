import LessonRenderer from './LessonRenderer';
import { anesthesiaLessonScaffold } from './lessonSchema';

export default function AnesthesiaPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={anesthesiaLessonScaffold} onComplete={onComplete} />;
}
