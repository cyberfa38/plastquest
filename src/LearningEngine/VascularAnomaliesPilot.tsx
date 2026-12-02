import LessonRenderer from './LessonRenderer';
import { vascularAnomaliesLessonScaffold } from './lessonSchema';

export default function VascularAnomaliesPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={vascularAnomaliesLessonScaffold} onComplete={onComplete} />;
}
