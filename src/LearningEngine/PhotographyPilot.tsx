import LessonRenderer from './LessonRenderer';
import { photographyLessonScaffold } from './lessonSchema';

export default function PhotographyPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={photographyLessonScaffold} onComplete={onComplete} />;
}
