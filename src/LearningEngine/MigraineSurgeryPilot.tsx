import LessonRenderer from './LessonRenderer';
import { migraineSurgeryLessonScaffold } from './lessonSchema';

export default function MigraineSurgeryPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={migraineSurgeryLessonScaffold} onComplete={onComplete} />;
}
