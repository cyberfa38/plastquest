import LessonRenderer from './LessonRenderer';
import { prominentEarLessonScaffold } from './prominentEarLesson';

export default function ProminentEarPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={prominentEarLessonScaffold} onComplete={onComplete} />;
}
