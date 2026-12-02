import LessonRenderer from './LessonRenderer';
import { burnsLessonScaffold } from './lessonSchema';

export default function BurnsPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={burnsLessonScaffold} onComplete={onComplete} />;
}
