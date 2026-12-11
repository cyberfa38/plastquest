import ServerCaseBossExam from './ServerCaseBossExam';

type RematchQuestion = { title: string; question: string; options: string[]; correct: number; feedback: string; source: string };
type ExamResult = { score: number; maxScore: number; missed: RematchQuestion[] };
type VerifiedReward = { attemptId: string; awardedXP: number };
type Props = { onComplete?: (result: ExamResult, verifiedReward: VerifiedReward) => void };

export default function PanfacialBossExam({ onComplete }: Props) {
  return <ServerCaseBossExam
    worldId="panfacial-boss"
    examTitle="Panfacial Trauma"
    successMessage="Excellent sequencing and safety priorities."
    reviewMessage="Review the missed decision points, then repeat the exam."
    coreRecall="ATLS first → reliable reference and occlusion → mandible as stable base → restore zygomatic projection and facial dimensions → midface sequence → recheck occlusion → never delay vision-saving intervention."
    onComplete={onComplete}
  />;
}
