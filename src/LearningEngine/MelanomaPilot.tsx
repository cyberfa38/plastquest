import LessonRenderer from './LessonRenderer';
import { melanomaFocusedLessonScaffold } from './lessonSchema';

export default function MelanomaPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={melanomaFocusedLessonScaffold} onComplete={onComplete} />;
}
