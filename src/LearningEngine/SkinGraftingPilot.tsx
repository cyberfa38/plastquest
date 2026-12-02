import LessonRenderer from './LessonRenderer';
import { skinGraftingLessonScaffold } from './lessonSchema';

export default function SkinGraftingPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={skinGraftingLessonScaffold} onComplete={onComplete} />;
}
