import LessonRenderer from './LessonRenderer';
import { complicationPreventionLessonScaffold } from './lessonSchema';

export default function ComplicationPreventionPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={complicationPreventionLessonScaffold} onComplete={onComplete} />;
}
