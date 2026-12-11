import type { PlasticSurgeryLesson, LessonQuestion } from '../LearningEngine/lessonSchema';
import { caseRegistry, type CaseRegistryEntry } from './caseRegistry';
import { facialTraumaBossQuestions } from './facialTraumaBossQuestions';
import { panfacialBossQuestions } from './panfacialBossQuestions';

type LessonLoader = () => Promise<PlasticSurgeryLesson>;
type BossWorldDefinition = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  sources: LessonLoader[];
  caseMatches: (item: CaseRegistryEntry) => boolean;
};

export type BossLearnerLevel = 'medical-student' | 'junior-resident' | 'board-candidate';
export type BossMode = 'standard' | 'survival' | 'blitz';

export type BossQuestion = {
  id: string;
  topic: string;
  title: string;
  question: string;
  options: string[];
  correct: number;
  feedback: string;
  source: string;
  difficulty: string;
  criticalSafety: boolean;
};

export type BossCaseBrief = Pick<CaseRegistryEntry, 'id' | 'title' | 'world' | 'prompt' | 'tags' | 'challenge'>;
export type BossWorld = Omit<BossWorldDefinition, 'sources' | 'caseMatches'> & {
  sourceCount: number;
  caseCount: number;
};

export type BossSession = {
  world: BossWorld;
  level: BossLearnerLevel;
  questions: BossQuestion[];
  caseBrief: BossCaseBrief | null;
};

const worlds: BossWorldDefinition[] = [
  {
    id: 'head-neck', name: 'Head & Neck', emoji: '🧠',
    description: 'Facial trauma, head and neck oncology, lip and nasal reconstruction',
    sources: [
      () => import('../LearningEngine/headNeckCancerLesson').then(m => m.headNeckCancerLesson),
      () => import('../LearningEngine/softTissueSarcomaLesson').then(m => m.softTissueSarcomaLesson),
      () => import('../LearningEngine/giantHairyNevusLesson').then(m => m.giantHairyNevusLesson),
      () => import('../LearningEngine/facialTraumaLesson').then(m => m.facialTraumaLesson),
      () => import('../LearningEngine/facialFracturesLesson').then(m => m.facialFracturesLesson),
      () => import('../LearningEngine/mandibularFracturesLesson').then(m => m.mandibularFracturesLesson),
    ],
    caseMatches: item => /face|head|neck|lip|nose|oral|cancer|mandible|maxilla|zygoma|le fort|orbital fracture|facial fracture|facial trauma/i.test(item.tags.join(' ') + ' ' + item.title) || item.world === 'Face Cancer' || item.world === 'Facial Trauma',
  },
  {
    id: 'breast', name: 'Breast', emoji: '🎗️',
    description: 'Assessment, aesthetic surgery and autologous reconstruction',
    sources: [
      () => import('../LearningEngine/breastAssessmentLesson').then(m => m.breastAssessmentLesson),
      () => import('../LearningEngine/breastReductionLesson').then(m => m.breastReductionLesson),
      () => import('../LearningEngine/autologousBreastReconstructionLesson').then(m => m.autologousBreastReconstructionLesson),
    ],
    caseMatches: item => item.world === 'Breast' || item.tags.some(tag => /breast|gynecomastia/i.test(tag)),
  },
  {
    id: 'hand-surgery', name: 'Hand Surgery', emoji: '✋',
    description: 'Hand anatomy, examination, biomechanics and acute injury decisions',
    sources: [
      () => import('../LearningEngine/basicHandExaminationLesson').then(m => m.basicHandExaminationLesson),
      () => import('../LearningEngine/handAnatomyBiomechanicsLesson').then(m => m.handAnatomyBiomechanicsLesson),
    ],
    caseMatches: item => item.world === 'Hand' || item.world === 'Hand Surgery' || item.tags.some(tag => /hand|tendon|nerve|digit/i.test(tag)),
  },
  {
    id: 'trauma', name: 'Trauma', emoji: '🩹',
    description: 'Resuscitation, soft-tissue injury, vascular threats and orthoplastic care',
    sources: [
      () => import('../LearningEngine/initialAssessmentResuscitationLesson').then(m => m.initialAssessmentResuscitationLesson),
      () => import('../LearningEngine/softTissueTraumaLesson').then(m => m.softTissueTraumaLesson),
      () => import('../LearningEngine/openFracturesOrthoplasticCareLesson').then(m => m.openFracturesOrthoplasticCareLesson),
      () => import('../LearningEngine/mangledExtremitySalvageLesson').then(m => m.mangledExtremitySalvageLesson),
      () => import('../LearningEngine/compartmentSyndromeLesson').then(m => m.compartmentSyndromeLesson),
      () => import('../LearningEngine/vascularInjuryLesson').then(m => m.vascularInjuryLesson),
    ],
    caseMatches: item => item.world === 'Trauma' || item.tags.some(tag => /trauma|open fracture|vascular|crush|limb salvage/i.test(tag)),
  },
  {
    id: 'burns', name: 'Burns', emoji: '🔥',
    description: 'Burn assessment, resuscitation, early surgery and rehabilitation',
    sources: [
      () => import('../LearningEngine/lessonSchema').then(m => m.burnsLessonScaffold),
    ],
    caseMatches: item => item.world === 'Burns' || item.tags.some(tag => /burn|electrical|thermal/i.test(tag)),
  },
  {
    id: 'aesthetic', name: 'Aesthetic Surgery', emoji: '✨',
    description: 'Facial anatomy, rhinoplasty, periorbital surgery and patient selection',
    sources: [
      () => import('../LearningEngine/aestheticFacialAnatomyLesson').then(m => m.aestheticFacialAnatomyLesson),
      () => import('../LearningEngine/rhinoplastyLesson').then(m => m.rhinoplastyLesson),
      () => import('../LearningEngine/blepharoplastyLesson').then(m => m.blepharoplastyLesson),
    ],
    caseMatches: item => item.world === 'Aesthetic' || item.tags.some(tag => /aesthetic|rhinoplasty|blepharoplasty|body contouring/i.test(tag)),
  },
  {
    id: 'reconstruction', name: 'Reconstruction', emoji: '🧩',
    description: 'Defect analysis, flap selection, lower-limb and pressure sore reconstruction',
    sources: [
      () => import('../LearningEngine/lessonSchema').then(m => m.basicsOfFlapsLessonScaffold),
      () => import('../LearningEngine/lowerExtremityReconstructionLesson').then(m => m.lowerExtremityReconstructionLesson),
      () => import('../LearningEngine/pressureSoresLesson').then(m => m.pressureSoresLesson),
    ],
    caseMatches: item => item.world === 'Reconstruction' || item.tags.some(tag => /reconstruction|free flap|flap|coverage|defect/i.test(tag)),
  },
  {
    id: 'congenital', name: 'Congenital', emoji: '🧬',
    description: 'Craniofacial, auricular and congenital reconstructive principles',
    sources: [
      () => import('../LearningEngine/cleftLipLesson').then(m => m.cleftLipLessonScaffold),
      () => import('../LearningEngine/pierreRobinSequenceLesson').then(m => m.pierreRobinSequenceLesson),
      () => import('../LearningEngine/microtiaLesson').then(m => m.microtiaLessonScaffold),
    ],
    caseMatches: item => /congenital/i.test(item.world) || item.tags.some(tag => /congenital|paediatric|pediatric|cleft|microtia/i.test(tag)),
  },
  {
    id: 'tumours', name: 'Tumours', emoji: '🔬',
    description: 'Skin and soft-tissue oncology, staging and reconstruction planning',
    sources: [
      () => import('../LearningEngine/headNeckCancerLesson').then(m => m.headNeckCancerLesson),
      () => import('../LearningEngine/softTissueSarcomaLesson').then(m => m.softTissueSarcomaLesson),
      () => import('../LearningEngine/giantHairyNevusLesson').then(m => m.giantHairyNevusLesson),
    ],
    caseMatches: item => item.world === 'Tumours' || item.world === 'Face Cancer' || item.tags.some(tag => /tumou?r|cancer|melanoma|oncology|sarcoma/i.test(tag)),
  },
];

const staticCaseBosses: Record<string, { name: string; emoji: string; description: string; caseId: string; questions: Array<{title:string;question:string;options:string[];correct:number;feedback:string;source:string}> }> = {
  'facial-trauma-boss': {
    name: 'Facial Trauma', emoji: '🧠',
    description: 'ATLS, vision threats, facial fracture assessment and functional reconstruction',
    caseId: 'facial-trauma', questions: facialTraumaBossQuestions,
  },
  'panfacial-boss': {
    name: 'Panfacial Trauma', emoji: '🧩',
    description: 'Source-based panfacial reconstruction sequencing and safety decisions',
    caseId: 'panfacial-trauma', questions: panfacialBossQuestions,
  },
};

export function isStaticCaseBossWorld(worldId: string): boolean {
  return Object.prototype.hasOwnProperty.call(staticCaseBosses, worldId);
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function isReviewedQuestion(question: LessonQuestion): boolean {
  return !question.previewOnly &&
    question.type === 'single-best-answer' &&
    question.options.length >= 3 &&
    Number.isInteger(question.correctIndex) &&
    question.correctIndex >= 0 &&
    question.correctIndex < question.options.length &&
    ['content-inspected', 'clinically-reviewed', 'approved'].includes(question.reviewStatus || '');
}

/** Heart-loss penalties require an explicit clinician-reviewed source flag. */
function isCriticalSafetyQuestion(question: LessonQuestion): boolean {
  // Heart-loss penalties require explicit clinical curation. Keyword matching can
  // miss dangerous omissions or misclassify context, so it must never decide this.
  return question.criticalSafety === true;
}

function cleanBoardText(value: string): string {
  return value
    .replace(/\bAccording to (?:the )?source,?\s*/gi, '')
    .replace(/\bBased on UEMS(?:\s+\d{4})?,?\s*/gi, '')
    .replace(/\bIn this chapter,?\s*/gi, '')
    .replace(/\bAccording to our curriculum,?\s*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function adaptQuestion(lesson: PlasticSurgeryLesson, question: LessonQuestion): BossQuestion {
  return {
    id: lesson.id + ':' + question.id,
    topic: lesson.topic,
    title: cleanBoardText(question.sourceTopic || lesson.topic),
    question: cleanBoardText(question.prompt),
    options: question.options.map(cleanBoardText),
    correct: question.correctIndex,
    feedback: [question.answer, question.explanation].filter(Boolean).map(cleanBoardText).join('\n\n'),
    source: '',
    difficulty: question.difficulty || 'core',
    criticalSafety: isCriticalSafetyQuestion(question),
  };
}

function levelFilter(level: BossLearnerLevel, question: BossQuestion): boolean {
  if (level === 'medical-student') return ['foundational', 'core'].includes(question.difficulty);
  if (level === 'junior-resident') return ['core', 'advanced'].includes(question.difficulty);
  return ['core', 'advanced', 'board'].includes(question.difficulty);
}

async function loadEligibleQuestions(world: BossWorldDefinition, level: BossLearnerLevel): Promise<BossQuestion[]> {
  const loaded = await Promise.all(world.sources.map(async load => {
    try { return await load(); } catch { return null; }
  }));
  const lessons = loaded.filter((lesson): lesson is PlasticSurgeryLesson => !!lesson);
  const pool = lessons.flatMap(lesson =>
    (lesson.knowledgeCheck || [])
      .filter(isReviewedQuestion)
      .map(question => adaptQuestion(lesson, question))
  );
  return [...new Map(pool.map(question => [question.id, question])).values()].filter(question => levelFilter(level, question));
}

export async function getBossWorldQuestionCounts(level: BossLearnerLevel): Promise<Record<string, number>> {
  const entries = await Promise.all(worlds.map(async world => [world.id, (await loadEligibleQuestions(world, level)).length] as const));
  return Object.fromEntries(entries);
}

function targetQuestionCount(level: BossLearnerLevel): number {
  if (level === 'medical-student') return 15;
  if (level === 'junior-resident') return 18;
  return 20;
}

function pickCase(world: BossWorldDefinition): BossCaseBrief | null {
  const matching = caseRegistry.filter(world.caseMatches);
  if (!matching.length) return null;
  const selected = matching[Math.floor(Math.random() * matching.length)];
  return {
    id: selected.id,
    title: selected.title,
    world: selected.world,
    prompt: selected.prompt,
    tags: selected.tags,
    challenge: selected.challenge,
  };
}

export function getBossWorlds(): BossWorld[] {
  return worlds.map(world => ({
    id: world.id,
    name: world.name,
    emoji: world.emoji,
    description: world.description,
    sourceCount: world.sources.length,
    caseCount: caseRegistry.filter(world.caseMatches).length,
  }));
}

export async function buildBossSession(worldId: string, level: BossLearnerLevel): Promise<BossSession> {
  const staticCase = staticCaseBosses[worldId];
  if (staticCase) {
    const caseItem = caseRegistry.find(item => item.id === staticCase.caseId);
    const world: BossWorld = {
      id: worldId, name: staticCase.name, emoji: staticCase.emoji,
      description: staticCase.description, sourceCount: 1, caseCount: caseItem ? 1 : 0,
    };
    const questions: BossQuestion[] = staticCase.questions.map((question, index) => ({
      id: worldId + ':' + (index + 1),
      topic: staticCase.name,
      title: question.title,
      question: question.question,
      options: [...question.options],
      correct: question.correct,
      feedback: question.feedback,
      source: question.source,
      difficulty: 'board',
      criticalSafety: false,
    }));
    const caseBrief: BossCaseBrief | null = caseItem ? {
      id: caseItem.id, title: caseItem.title, world: caseItem.world,
      prompt: caseItem.prompt, tags: caseItem.tags, challenge: caseItem.challenge,
    } : null;
    return { world, level, questions, caseBrief };
  }

  const definition = worlds.find(world => world.id === worldId);
  if (!definition) throw new Error('Boss world not found.');

  const filtered = await loadEligibleQuestions(definition, level);
  // Never silently mix lower-level questions into a higher-level session.
  // Use the full eligible pool when it is smaller than the target; never borrow questions from another level.
  if (filtered.length === 0) {
    throw new Error(`No reviewed questions are currently available for ${definition.name} at ${level.replace('-', ' ')} level.`);
  }

  const eligible = filtered;
  const count = Math.min(targetQuestionCount(level), eligible.length, 20);
  const difficultyRanks: Record<string, number> = { foundational: 0, core: 1, advanced: 2, board: 3 };
  const difficultyRank = (question: BossQuestion) => difficultyRanks[question.difficulty] ?? 1;
  const ordered = shuffle(eligible).sort((a, b) => difficultyRank(a) - difficultyRank(b));
  const firstCut = Math.ceil(ordered.length / 3);
  const secondCut = Math.ceil(ordered.length * 2 / 3);
  const phasePools = [ordered.slice(0, firstCut), ordered.slice(firstCut, secondCut), ordered.slice(secondCut)];
  const basePerPhase = Math.floor(count / 3);
  const phaseTargets = [basePerPhase, basePerPhase, basePerPhase];
  for (let i = 0; i < count % 3; i++) phaseTargets[i] += 1;
  const questions = phasePools.flatMap((pool, index) => shuffle(pool).slice(0, phaseTargets[index]));
  const world: BossWorld = {
    id: definition.id,
    name: definition.name,
    emoji: definition.emoji,
    description: definition.description,
    sourceCount: definition.sources.length,
    caseCount: caseRegistry.filter(definition.caseMatches).length,
  };

  return { world, level, questions, caseBrief: pickCase(definition) };
}
