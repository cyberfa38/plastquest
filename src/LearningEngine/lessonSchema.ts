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
    { id: 'orientation', title: 'Why wound healing matters', kind: 'text', estimatedMinutes: 2, content: 'Healing restores barrier and tissue integrity. Plastic surgery decisions depend on wound biology: when to close, how to prepare the wound bed, how long tissues remain weak, and which patient or local factors may lead to infection, dehiscence, delayed healing or abnormal scars.' },
    { id: 'phases', title: 'Phases of healing', kind: 'anatomy', estimatedMinutes: 6, content: 'Three overlapping phases: inflammatory (days 1–6), fibroproliferative (day 4 to week 3), and maturation/remodeling (week 3 to 1 year). The timing is a high-yield examination point.' },
    { id: 'cells-matrix', title: 'Cells and extracellular matrix', kind: 'text', estimatedMinutes: 5, content: 'Inflammation: injured vessels constrict for 5–10 minutes; platelets and fibrin create a clot and signal repair. Vasodilation and permeability follow. Neutrophils arrive at 24–48 hours but are not critical to healing. Macrophages dominate around 48–96 hours and are the most critical orchestrators. Fibroblasts enter on days 2–3, become dominant around day 7, and synthesize collagen from day 5 to week 3. Hyaluronic acid and other GAGs form the matrix. Low oxygen and lactate, VEGF and PDGF-B stimulate angiogenesis.' },
    { id: 'factors', title: 'Factors that influence healing', kind: 'key-points', estimatedMinutes: 5, content: 'Epithelialization: loss of contact inhibition mobilizes edge/appendage cells; they migrate across the wound, basal cells proliferate behind them, then cells differentiate after migration stops. Myofibroblasts appear around day 3, are most active days 10–21, and contract the wound. More dermis means less secondary contraction. Growth factors: FGF—fibroblast/keratinocyte proliferation and fibroblast chemotaxis; VEGF—angiogenesis; TGF-β—fibroblast migration/proliferation; PDGF—cell proliferation/chemotaxis and matrix production; EGF—keratinocyte/fibroblast division and migration.' },
    { id: 'abnormal', title: 'Abnormal healing and complications', kind: 'complications', estimatedMinutes: 4, content: 'Remodeling starts around week 3. After 3–5 weeks collagen synthesis and breakdown reach equilibrium; collagen organization and cross-linking improve. Type III is replaced by type I, restoring the approximate 4:1 ratio. GAGs, water, vascularity and cell numbers decrease. Tensile strength: ~3% at 1 week, ~30% at 3 weeks, ~80% at 3 months; never fully returns to normal. Hypertrophic scars stay within the wound boundary; keloids extend beyond it and have high recurrence, so multimodal treatment is generally needed.' },
    { id: 'clinical', title: 'Clinical application', kind: 'case', estimatedMinutes: 3, content: 'Primary healing: edges closed soon after injury. Secondary healing: contraction and epithelialization. Delayed primary closure: wound is prepared/debrided and closed later. Systemic factors include diabetes, vascular disease, renal failure, immunodeficiency, nutrition, smoking, steroids and age. Local factors include oxygen/perfusion, infection and biofilm, radiation, edema, moisture and warmth. Optimize comorbidities and correct local wound conditions. Chronic wounds may have persistent inflammation; debridement removes devitalized tissue and inflammatory mediators to encourage progression.' },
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
