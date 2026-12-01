/**
 * PLASTQUEST reusable lesson model.
 * Content must remain marked as scaffold until the source mapping and medical review are completed.
 */
export type LearnerLevel = 'beginner' | 'core-resident' | 'advanced' | 'specialist-board';
export type LessonSectionKind =
  | 'text' | 'key-points' | 'anatomy' | 'algorithm' | 'comparison'
  | 'clinical-pearl' | 'pitfall' | 'complications' | 'case' | 'visual' | 'recall';
export type SourceReviewStatus = 'unmapped' | 'mapped' | 'inspected' | 'reviewed' | 'approved';

export interface LessonSource {
  sourceId: string;
  title: string;
  chapter?: string;
  pageRange?: string;
  mappingVerified: boolean;
  contentInspected: boolean;
}

export interface LessonSection {
  id: string;
  title: string;
  kind: LessonSectionKind;
  estimatedMinutes?: number;
  /** Original educational prose; do not paste large copyrighted excerpts. */
  content: string;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  diagramPrompt?: string;
  checkpoint?: { question: string; expectedAnswer: string; explanation?: string };
}

export interface LessonQuestion { id:string; type:'single-best-answer'|'short-answer'; prompt:string; options?:string[]; correctIndex?:number; answer:string; explanation:string; previewOnly?:boolean; }

export interface PlasticSurgeryLesson {
  id: string;
  topic: string;
  world: string;
  summary: string;
  objectives: string[];
  prerequisites: string[];
  tags: string[];
  levels: LearnerLevel[];
  estimatedMinutes: number;
  uemsCompetencies?: string[];
  sourceReviewStatus: SourceReviewStatus;
  sources: LessonSource[];
  sections: LessonSection[];
  knowledgeCheck?: LessonQuestion[];
  caseLinks?: string[];
  oralChallenge?: string;
  version: string;
  lastReviewed?: string;
}

export const learnerLevelLabels: Record<LearnerLevel, string> = {
  beginner: 'Beginner',
  'core-resident': 'Core Resident',
  advanced: 'Advanced / Fellow',
  'specialist-board': 'Specialist / Board',
};

export function lessonCompletionEligible(lesson: PlasticSurgeryLesson): boolean {
  return lesson.sourceReviewStatus === 'reviewed' || lesson.sourceReviewStatus === 'approved';
}

/** Placeholder lesson record: intentionally not eligible for XP or mastery completion. */
export const woundHealingLessonScaffold: PlasticSurgeryLesson = {
  id: 'foundations-wound-healing',
  topic: 'Wound Healing',
  world: 'Foundations',
  summary: 'A structured lesson covering the biology and clinical factors that influence wound repair.',
  objectives: [
    'Explain the phases of wound healing and how they overlap.',
    'Describe the main cellular and extracellular matrix events in repair.',
    'Identify local and systemic factors that impair healing.',
    'Recognise common abnormal healing outcomes and their clinical implications.',
  ],
  prerequisites: ['Skin anatomy', 'Basic cell biology'],
  tags: ['wound', 'healing', 'biology', 'scar', 'foundations'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 25,
  uemsCompetencies: [],
  sourceReviewStatus: 'unmapped',
  sources: [],
  sections: [
    { id: 'orientation', title: 'Why wound healing matters', kind: 'text', estimatedMinutes: 2, content: 'Content awaiting source review.' },
    { id: 'phases', title: 'Phases of healing', kind: 'anatomy', estimatedMinutes: 6, content: 'Content awaiting source review.' },
    { id: 'cells-matrix', title: 'Cells and extracellular matrix', kind: 'text', estimatedMinutes: 5, content: 'Content awaiting source review.' },
    { id: 'factors', title: 'Factors that influence healing', kind: 'key-points', estimatedMinutes: 5, content: 'Content awaiting source review.' },
    { id: 'abnormal', title: 'Abnormal healing and complications', kind: 'complications', estimatedMinutes: 4, content: 'Content awaiting source review.' },
    { id: 'clinical', title: 'Clinical application', kind: 'case', estimatedMinutes: 3, content: 'Content awaiting source review.' },
  ],
  knowledgeCheck: [],
  caseLinks: [],
  oralChallenge: 'Explain wound healing and discuss factors that may impair it.',
  version: '0.1.0',
};
