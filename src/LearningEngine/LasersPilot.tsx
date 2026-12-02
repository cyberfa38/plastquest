import LessonRenderer from './LessonRenderer';
import { lasersLessonScaffold } from './lessonSchema';

export default function LasersPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={lasersLessonScaffold} onComplete={onComplete} />;
}
