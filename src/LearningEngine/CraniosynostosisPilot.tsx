import LessonRenderer from './LessonRenderer';
import { craniosynostosisLessonScaffold } from './lessonSchema';

export default function CraniosynostosisPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={craniosynostosisLessonScaffold} onComplete={onComplete} />;
}
