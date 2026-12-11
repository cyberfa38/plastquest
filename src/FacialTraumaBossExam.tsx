import ServerCaseBossExam from './ServerCaseBossExam';

type RematchQuestion = { title: string; question: string; options: string[]; correct: number; feedback: string; source: string };
type ExamResult = { score: number; maxScore: number; missed: RematchQuestion[] };
type VerifiedReward = { attemptId: string; awardedXP: number };
type Props = { onComplete?: (result: ExamResult, verifiedReward: VerifiedReward) => void };

export default function FacialTraumaBossExam({ onComplete }: Props) {
  return <ServerCaseBossExam
    worldId="facial-trauma-boss"
    examTitle="Facial Trauma"
    successMessage="Excellent. You prioritised emergencies and restored facial function."
    reviewMessage="Review the missed decisions, then repeat the source-based exam."
    coreRecall="ATLS → identify airway, bleeding and vision threats → CT pattern → reconstruct facial framework and occlusion → check function and complications."
    onComplete={onComplete}
  />;
}
