import LessonRenderer from './LessonRenderer';
import { microtiaLessonScaffold } from './microtiaLesson';

export default function MicrotiaPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={microtiaLessonScaffold} onComplete={onComplete} />;
}
