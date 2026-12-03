import LessonRenderer from './LessonRenderer';
import { basicOralSurgeryLesson } from './basicOralSurgeryLesson';

export default function BasicOralSurgeryPilot({ onComplete }: { onComplete: () => void }) {
  return <LessonRenderer lesson={basicOralSurgeryLesson} onComplete={onComplete} />;
}
