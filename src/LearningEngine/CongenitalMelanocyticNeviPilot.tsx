import LessonRenderer from './LessonRenderer';
import { congenitalMelanocyticNeviLessonScaffold } from './lessonSchema';

export default function CongenitalMelanocyticNeviPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={congenitalMelanocyticNeviLessonScaffold} onComplete={onComplete} />;
}
