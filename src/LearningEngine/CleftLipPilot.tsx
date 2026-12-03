import { LessonRenderer } from './LessonRenderer';
import { cleftLipLessonScaffold } from './cleftLipLesson';

type Props = { onComplete: () => void };

export default function CleftLipPilot({ onComplete }: Props) {
  return <LessonRenderer lesson={cleftLipLessonScaffold} onComplete={onComplete} />;
}
