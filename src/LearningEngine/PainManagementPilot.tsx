import LessonRenderer from './LessonRenderer';
import { painManagementLessonScaffold } from './lessonSchema';

export default function PainManagementPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={painManagementLessonScaffold} onComplete={onComplete} />;
}
