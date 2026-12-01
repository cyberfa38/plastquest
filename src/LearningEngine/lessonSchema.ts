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
  sourceReviewStatus: 'inspected',
  sources: [{ sourceId: 'essentials-2022-ch1', title: 'Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 1: Wound Healing', pageRange: '3–11', mappingVerified: true, contentInspected: true }],
  sections: [
    { id: 'orientation', title: 'Why wound healing matters', kind: 'text', estimatedMinutes: 2, content: 'Wound repair is commonly described in three overlapping phases. The timing is a high-yield examination point. Inflammation begins immediately; fibroproliferation overlaps from approximately day 4; remodeling begins around week 3 and continues for months.' },
    { id: 'phases', title: 'Phases of healing', kind: 'anatomy', estimatedMinutes: 6, content: 'During the inflammatory phase, injured vessels constrict briefly, platelets and fibrin form a clot, and vasodilation/permeability allow inflammatory cells to enter. Neutrophils arrive early (24–48 h) and phagocytose, but are not critical to healing. Macrophages become dominant around 48–96 h and are the most important orchestrators through growth-factor signaling. Persistent inflammation can prevent progression and contribute to chronic wounds.' },
    { id: 'cells-matrix', title: 'Cells and extracellular matrix', kind: 'text', estimatedMinutes: 5, content: 'Fibroblasts enter around days 2–3 and become prominent around day 7. Collagen synthesis is high from day 5 to week 3. Hyaluronic acid and other glycosaminoglycans form matrix; angiogenesis is stimulated by low oxygen tension, lactate, VEGF and PDGF-B. Epithelial cells migrate after loss of contact inhibition, then proliferate behind the migrating front and differentiate after migration stops.' },
    { id: 'factors', title: 'Factors that influence healing', kind: 'key-points', estimatedMinutes: 5, content: 'Remodeling begins around week 3. After 3–5 weeks, collagen synthesis and breakdown reach equilibrium; collagen is reorganized and cross-linked. Type III is gradually replaced by type I, restoring the approximate 4:1 type I:type III ratio. Vascularity, water, GAGs and cellularity decrease. Tensile strength is approximately 3% at week 1, 30% at week 3 and 80% at 3 months; wounds do not regain full original strength.' },
    { id: 'abnormal', title: 'Abnormal healing and complications', kind: 'complications', estimatedMinutes: 4, content: 'Growth-factor roles: FGF supports fibroblast/keratinocyte proliferation and fibroblast chemotaxis; VEGF promotes angiogenesis; TGF-β supports fibroblast migration/proliferation; PDGF attracts and stimulates multiple cells and matrix production; EGF supports keratinocyte and fibroblast division/migration. Myofibroblasts drive contraction, appear around day 3 and are most active days 10–21. More dermis means less secondary contraction.' },
    { id: 'clinical', title: 'Clinical application', kind: 'case', estimatedMinutes: 3, content: 'Healing can occur by primary closure, secondary healing (contraction and epithelialization), or delayed primary closure after wound preparation. Important systemic factors include diabetes, vascular disease, renal failure, immunodeficiency, nutrition, smoking, steroids and age. Local factors include perfusion/oxygen delivery, infection and biofilm, radiation, moisture and temperature. Optimize modifiable factors and address the wound environment.' },
  ],
  knowledgeCheck: [
    { id: 'wh-q1', type: 'single-best-answer', prompt: 'Which cell is the most critical orchestrator of wound healing during the inflammatory phase?', options: ['Neutrophil', 'Macrophage', 'Lymphocyte', 'Keratinocyte'], correctIndex: 1, answer: 'Macrophages.', explanation: 'They become dominant around 48–96 hours and orchestrate growth-factor signaling and transition to proliferation.' },
    { id: 'wh-q2', type: 'single-best-answer', prompt: 'At approximately 3 weeks, what tensile strength has a healing wound regained?', options: ['3%', '10%', '30%', '80%'], correctIndex: 2, answer: 'Approximately 30%.', explanation: 'The source gives about 3% at 1 week, 30% at 3 weeks, and 80% at 3 months.' },
    { id: 'wh-q3', type: 'single-best-answer', prompt: 'Which scar extends beyond the boundaries of the original wound?', options: ['Hypertrophic scar', 'Widened scar', 'Keloid', 'Atrophic scar'], correctIndex: 2, answer: 'Keloid.', explanation: 'Hypertrophic scars remain within the original wound borders; keloids extend beyond them.' },
    { id: 'wh-q4', type: 'short-answer', prompt: 'Name the three phases of wound healing and their approximate timing.', answer: 'Inflammatory: days 1–6; fibroproliferative: day 4 to week 3; maturation/remodeling: week 3 to 1 year.', explanation: 'The phases overlap; timing is a common exam point.' },
    { id: 'wh-q5', type: 'short-answer', prompt: 'List four systemic and four local factors that can impair wound healing.', answer: 'Systemic: diabetes, vascular disease, renal failure, immunodeficiency, nutritional deficiency, smoking, steroids, age. Local: poor perfusion/oxygen, infection/biofilm, radiation, edema, excessive tension, moisture/temperature imbalance.', explanation: 'A complete answer separates patient factors from wound-bed factors.' }
  ],
  caseLinks: [],
  oralChallenge: 'Explain wound healing and discuss factors that may impair it.',
  version: '0.1.0',
};
