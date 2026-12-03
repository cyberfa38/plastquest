import LessonRenderer from './LessonRenderer';
import { headAndNeckEmbryologyLessonScaffold } from './lessonSchema';

export default function HeadAndNeckEmbryologyPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={headAndNeckEmbryologyLessonScaffold} onComplete={onComplete} />;
}
