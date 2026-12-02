import LessonRenderer from './LessonRenderer';
import { microsurgeryLessonScaffold } from './lessonSchema';

export default function MicrosurgeryPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={microsurgeryLessonScaffold} onComplete={onComplete} />;
}
