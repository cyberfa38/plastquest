import LessonRenderer from './LessonRenderer';
import { skinCancerMelanomaLessonScaffold } from './lessonSchema';

export default function SkinCancerMelanomaPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={skinCancerMelanomaLessonScaffold} onComplete={onComplete} />;
}
