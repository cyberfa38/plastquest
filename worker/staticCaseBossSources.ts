import type { BossLearnerLevel, BossQuestion, BossSession, BossWorld } from "../src/data/bossExamSources";
import { caseRegistry } from "../src/data/caseRegistry";
import { facialTraumaBossQuestions } from "../src/data/facialTraumaBossQuestions";
import { panfacialBossQuestions } from "../src/data/panfacialBossQuestions";

const staticCaseBosses = {
  "facial-trauma-boss": {
    name: "Facial Trauma", emoji: "🧠",
    description: "ATLS, vision threats, facial fracture assessment and functional reconstruction",
    caseId: "facial-trauma", questions: facialTraumaBossQuestions,
  },
  "panfacial-boss": {
    name: "Panfacial Trauma", emoji: "🧩",
    description: "Source-based panfacial reconstruction sequencing and safety decisions",
    caseId: "panfacial-trauma", questions: panfacialBossQuestions,
  },
} as const;

export function isStaticCaseBossWorld(worldId: string): boolean {
  return Object.prototype.hasOwnProperty.call(staticCaseBosses, worldId);
}

export function buildStaticCaseBossSession(worldId: string, level: BossLearnerLevel): BossSession {
  const definition = staticCaseBosses[worldId as keyof typeof staticCaseBosses];
  if (!definition) throw new Error("Static case Boss Exam not found.");
  const caseItem = caseRegistry.find(item => item.id === definition.caseId);
  const world: BossWorld = {
    id: worldId,
    name: definition.name,
    emoji: definition.emoji,
    description: definition.description,
    sourceCount: 1,
    caseCount: caseItem ? 1 : 0,
  };
  const questions: BossQuestion[] = definition.questions.map((question, index) => ({
    id: worldId + ":" + (index + 1),
    topic: definition.name,
    title: question.title,
    question: question.question,
    options: [...question.options],
    correct: question.correct,
    feedback: question.feedback,
    source: question.source,
    difficulty: "board",
    criticalSafety: false,
  }));
  const caseBrief = caseItem ? {
    id: caseItem.id,
    title: caseItem.title,
    world: caseItem.world,
    prompt: caseItem.prompt,
    tags: caseItem.tags,
    challenge: caseItem.challenge,
  } : null;
  return { world, level, questions, caseBrief };
}
