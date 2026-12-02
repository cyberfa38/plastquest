import LessonRenderer from './LessonRenderer';
import { vcaTransplantImmunologyLessonScaffold } from './lessonSchema';

export default function VcaTransplantImmunologyPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={vcaTransplantImmunologyLessonScaffold} onComplete={onComplete} />;
}
