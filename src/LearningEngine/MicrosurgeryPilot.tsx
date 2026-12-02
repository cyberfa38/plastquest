import { useState } from 'react';
import { microsurgeryLessonScaffold } from './lessonSchema';
import { LessonPilotShell } from './LessonPilotShell';

export default function MicrosurgeryPilot({ onComplete }: { onComplete: () => void }) {
  const [lesson] = useState(() => microsurgeryLessonScaffold);
  return <LessonPilotShell lesson={lesson} onComplete={onComplete} />;
}
