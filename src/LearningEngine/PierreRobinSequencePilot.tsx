import LessonRenderer from './LessonRenderer';
import { pierreRobinSequenceLesson } from './pierreRobinSequenceLesson';
import type { PlasticSurgeryLesson } from './lessonSchema';

type Props = { onComplete: () => void };

export default function PierreRobinSequencePilot({ onComplete }: Props) {
  return <LessonRenderer lesson={pierreRobinSequenceLesson as PlasticSurgeryLesson} onComplete={onComplete} />;
}
