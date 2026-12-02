import LessonRenderer from './LessonRenderer';
import { skinAnatomyLessonScaffold } from './lessonSchema';

export default function SkinAnatomyPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={skinAnatomyLessonScaffold} onComplete={onComplete} />;
}
