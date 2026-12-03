import LessonRenderer from './LessonRenderer';
import { craniofacialCleftsLessonScaffold } from './lessonSchema';

export default function CraniofacialCleftsPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={craniofacialCleftsLessonScaffold} onComplete={onComplete} />;
}
