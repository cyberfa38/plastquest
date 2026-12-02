import LessonRenderer from './LessonRenderer';
import { scarManagementLessonScaffold } from './lessonSchema';

export default function ScarManagementPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={scarManagementLessonScaffold} onComplete={onComplete} />;
}
