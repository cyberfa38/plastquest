import LessonRenderer from './LessonRenderer';
import { negativePressureWoundTherapyLessonScaffold } from './lessonSchema';

export default function NegativePressureWoundTherapyPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={negativePressureWoundTherapyLessonScaffold} onComplete={onComplete} />;
}
