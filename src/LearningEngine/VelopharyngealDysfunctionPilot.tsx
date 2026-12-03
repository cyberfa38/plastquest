import LessonRenderer from './LessonRenderer';
import { velopharyngealDysfunctionLessonScaffold } from './velopharyngealDysfunctionLesson';

export default function VelopharyngealDysfunctionPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={velopharyngealDysfunctionLessonScaffold} onComplete={onComplete} />;
}
