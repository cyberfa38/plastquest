import LessonRenderer from './LessonRenderer';
import { biomaterialsLessonScaffold } from './lessonSchema';

export default function BiomaterialsPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={biomaterialsLessonScaffold} onComplete={onComplete} />;
}
