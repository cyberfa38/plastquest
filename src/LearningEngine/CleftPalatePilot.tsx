import LessonRenderer from './LessonRenderer';
import { cleftPalateLessonScaffold } from './cleftPalateLesson';

export default function CleftPalatePilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={cleftPalateLessonScaffold} onComplete={onComplete} />;
}
