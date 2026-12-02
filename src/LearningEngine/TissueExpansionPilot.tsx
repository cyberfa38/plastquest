import LessonRenderer from './LessonRenderer';
import { tissueExpansionLessonScaffold } from './lessonSchema';

export default function TissueExpansionPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={tissueExpansionLessonScaffold} onComplete={onComplete} />;
}
