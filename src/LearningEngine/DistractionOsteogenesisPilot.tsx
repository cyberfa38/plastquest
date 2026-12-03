import LessonRenderer from './LessonRenderer';
import { distractionOsteogenesisLessonScaffold } from './distractionOsteogenesisLesson';

export default function DistractionOsteogenesisPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={distractionOsteogenesisLessonScaffold} onComplete={onComplete} />;
}
