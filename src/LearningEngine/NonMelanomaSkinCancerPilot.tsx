import LessonRenderer from './LessonRenderer';
import { nonMelanomaSkinCancerLessonScaffold } from './lessonSchema';

export default function NonMelanomaSkinCancerPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={nonMelanomaSkinCancerLessonScaffold} onComplete={onComplete} />;
}
