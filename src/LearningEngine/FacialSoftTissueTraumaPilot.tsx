import LessonRenderer from './LessonRenderer';
import { facialSoftTissueTraumaLessonScaffold } from './facialSoftTissueTraumaLesson';

export default function FacialSoftTissueTraumaPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={facialSoftTissueTraumaLessonScaffold} onComplete={onComplete} />;
}
