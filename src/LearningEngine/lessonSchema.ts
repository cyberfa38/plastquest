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
  levelContent?: Partial<Record<LearnerLevel,{content?:string;bullets?:string[]}>>;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  diagramPrompt?: string;
  checkpoint?: { question: string; expectedAnswer: string; explanation?: string };
}

export interface LessonQuestion { id:string; type:'single-best-answer'; prompt:string; options:string[]; correctIndex:number; answer:string; explanation:string; sourceTopic?:string; previewOnly?:boolean; weakPointTags?:string[]; difficulty?:'foundational'|'core'|'advanced'|'board'; reviewStatus?:'draft'|'source-mapped'|'content-inspected'|'clinically-reviewed'|'approved'; clinicalReviewer?:string; sourceId?:string; }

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
  sources: [{ sourceId: 'essentials-2022-ch1', title: 'Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 1: Wound Healing', pageRange: '3–11', mappingVerified: true, contentInspected: true }, { sourceId: 'essentials-qa-2023-ch1', title: 'Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 1: Wound Healing', pageRange: '3–9', mappingVerified: true, contentInspected: true }],
  sections: [
    { id: 'orientation', title: 'Why wound healing matters', kind: 'text', estimatedMinutes: 2, content: 'Healing restores barrier and tissue integrity. Plastic surgery decisions depend on wound biology: when to close, how to prepare the wound bed, how long tissues remain weak, and which patient or local factors may lead to infection, dehiscence, delayed healing or abnormal scars.', levelContent: { beginner: {content:'Wound healing is the body’s process of repairing injured tissue. It restores the skin barrier and helps protect the body. In plastic surgery, we use this knowledge to decide when and how to close wounds and how to reduce problems such as infection or wound separation.'}, 'core-resident': {content:'Wound repair guides closure timing, wound-bed preparation and postoperative care. Assess patient factors and local conditions that may impair healing, and anticipate infection, dehiscence, delayed healing and abnormal scarring.'}, advanced: {content:'Apply wound biology to reconstructive decisions: optimise the wound bed, account for tissue perfusion and systemic modifiers, and balance closure strategy against infection, dehiscence, delayed repair and scar risk. Explain how the biological phase influences timing and intervention.'}, 'specialist-board': {content:'At board level, synthesise wound biology, patient risk and local tissue quality to justify timing and method of closure or reconstruction. Prioritise modifiable factors, identify when the wound is not ready for definitive closure, and defend a plan while anticipating failure modes and scar outcomes.'}} },
    { id: 'phases', title: 'Phases of healing', kind: 'anatomy', estimatedMinutes: 6, content: 'Three overlapping phases: inflammatory (days 1–6), fibroproliferative (day 4 to week 3), and maturation/remodeling (week 3 to 1 year). The timing is a high-yield examination point.' },
    { id: 'cells-matrix', title: 'Cells and extracellular matrix', kind: 'text', estimatedMinutes: 5, content: 'Inflammation: injured vessels constrict for 5–10 minutes; platelets and fibrin create a clot and signal repair. Vasodilation and permeability follow. Neutrophils arrive at 24–48 hours but are not critical to healing. Macrophages dominate around 48–96 hours and are the most critical orchestrators. Fibroblasts enter on days 2–3, become dominant around day 7, and synthesize collagen from day 5 to week 3. Hyaluronic acid and other GAGs form the matrix. Low oxygen and lactate, VEGF and PDGF-B stimulate angiogenesis.' },
    { id: 'factors', title: 'Factors that influence healing', kind: 'key-points', estimatedMinutes: 5, content: 'Epithelialization: loss of contact inhibition mobilizes edge/appendage cells; they migrate across the wound, basal cells proliferate behind them, then cells differentiate after migration stops. Myofibroblasts appear around day 3, are most active days 10–21, and contract the wound. More dermis means less secondary contraction. Growth factors: FGF—fibroblast/keratinocyte proliferation and fibroblast chemotaxis; VEGF—angiogenesis; TGF-β—fibroblast migration/proliferation; PDGF—cell proliferation/chemotaxis and matrix production; EGF—keratinocyte/fibroblast division and migration.' },
    { id: 'abnormal', title: 'Abnormal healing and complications', kind: 'complications', estimatedMinutes: 4, content: 'Remodeling starts around week 3. After 3–5 weeks collagen synthesis and breakdown reach equilibrium; collagen organization and cross-linking improve. Type III is replaced by type I, restoring the approximate 4:1 ratio. GAGs, water, vascularity and cell numbers decrease. Tensile strength: ~3% at 1 week, ~30% at 3 weeks, ~80% at 3 months; never fully returns to normal. Hypertrophic scars stay within the wound boundary; keloids extend beyond it and have high recurrence, so multimodal treatment is generally needed.' },
    { id: 'clinical', title: 'Clinical application', kind: 'case', estimatedMinutes: 3, content: 'Primary healing: edges closed soon after injury. Secondary healing: contraction and epithelialization. Delayed primary closure: wound is prepared/debrided and closed later. Systemic factors include diabetes, vascular disease, renal failure, immunodeficiency, nutrition, smoking, steroids and age. Local factors include oxygen/perfusion, infection and biofilm, radiation, edema, moisture and warmth. Optimize comorbidities and correct local wound conditions. Chronic wounds may have persistent inflammation; debridement removes devitalized tissue and inflammatory mediators to encourage progression.' },
  ],
  knowledgeCheck: [
    {"id":"wh-q1","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"phases","weakPointTags":["phases","timing"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which statement about normal wound healing is correct?","options":["It consists of five distinct phases","The phases overlap and vary in duration","Vasodilation is the initial vascular response","Fetal wound healing differs from adult healing"],"correctIndex":1,"answer":"The phases overlap and have different durations.","explanation":"Wound healing is a continuous, overlapping process; phases are not distinct or equal in duration."},
    {"id":"wh-q2","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"inflammation","weakPointTags":["inflammation","cellular-response"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which inflammatory cell predominates during the first day after soft-tissue injury?","options":["Macrophage","Fibroblast","Neutrophil","Myofibroblast"],"correctIndex":2,"answer":"Neutrophil.","explanation":"Neutrophils are the early dominant leukocytes; macrophages become dominant after roughly 48 hours and coordinate repair."},
    {"id":"wh-q3","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"collagen","weakPointTags":["collagen","skin-matrix"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which collagen type makes up the largest proportion of collagen in normal skin?","options":["Type II","Type III","Type IV","Type I"],"correctIndex":3,"answer":"Type I collagen.","explanation":"Type I is the major collagen type in skin and constitutes most collagen in the body."},
    {"id":"wh-q4","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"remodeling","weakPointTags":["remodeling","matrix-turnover"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"At around six weeks after injury, which remodeling feature is expected?","options":["Collagen synthesis greatly exceeds breakdown","Net collagen amount is approximately stable while fibers remodel","Vascularity and cellularity continue to rise","Glycosaminoglycan production reaches its peak"],"correctIndex":1,"answer":"Net collagen amount is approximately stable while fibers remodel.","explanation":"Remodeling includes a balance of collagen synthesis and degradation, while organization and cross-linking continue."},
    {"id":"wh-q5","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"collagen","weakPointTags":["collagen","remodeling"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which collagen type is relatively predominant in an early healing wound around three weeks?","options":["Type I","Type III","Type IV","Type VII"],"correctIndex":1,"answer":"Type III collagen.","explanation":"Type III is produced early and is gradually replaced by type I during maturation."},
    {"id":"wh-q6","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"tensile-strength","weakPointTags":["tensile-strength","timeline"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"A closed wound is assessed approximately ten weeks after repair. What is the approximate upper tensile strength expected during healing?","options":["20%","40%","60%","80%"],"correctIndex":3,"answer":"Approximately 80% of original strength at best.","explanation":"Healed tissue does not regain full preinjury strength; around 80% is a commonly cited maximum reached over months."},
    {"id":"wh-q7","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"growth-factors","weakPointTags":["growth-factors","cell-signaling"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which growth factor action is correctly paired?","options":["TGF-β — promotes fibroblast migration and proliferation","VEGF — suppresses endothelial proliferation","EGF — mainly stimulates endothelial cell division","PDGF — primarily stimulates keratinocyte proliferation"],"correctIndex":0,"answer":"TGF-β promotes fibroblast migration and proliferation.","explanation":"FGF supports fibroblast and keratinocyte proliferation; VEGF promotes endothelial growth; EGF supports epithelial/fibroblast activity; PDGF affects fibroblasts, endothelial and smooth-muscle cells."},
    {"id":"wh-q8","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"wound-contraction","weakPointTags":["wound-contraction","myofibroblast"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which cell is most directly responsible for contraction of a granulating wound?","options":["Keratinocyte","Neutrophil","Myofibroblast","Lymphocyte"],"correctIndex":2,"answer":"Myofibroblast.","explanation":"Myofibroblasts possess contractile elements and reduce wound surface area during repair."},
    {"id":"wh-q9","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"epithelialization","weakPointTags":["epithelialization","keratinocyte"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which cellular process facilitates keratinocyte mobilization during healing of a split-thickness skin-graft donor site?","options":["Permanent loss of basement membrane","Loss of contact inhibition","Leukocyte margination","Fibroblast apoptosis"],"correctIndex":1,"answer":"Loss of contact inhibition.","explanation":"Keratinocytes mobilize and migrate after contact inhibition is released; cells behind the migrating front proliferate."},
    {"id":"wh-q10","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"wound-closure","weakPointTags":["wound-closure","healing-types"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"What is the key feature that distinguishes primary from secondary healing in a skin wound?","options":["Whether the injury was caused by sharp trauma","Whether wound edges are closely approximated","Whether antibiotics were given","Whether the wound is on the limb"],"correctIndex":1,"answer":"The degree of wound-edge approximation.","explanation":"Close approximation permits primary healing; a gap is filled by secondary healing, involving contraction and epithelialization."},
    {"id":"wh-q11","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"connective-tissue-disorders","weakPointTags":["connective-tissue-disorders","healing"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which connective-tissue disorder is classically associated with lax skin but may have relatively normal wound healing?","options":["Ehlers–Danlos syndrome","Werner syndrome","Cutis laxa","Hutchinson–Gilford progeria"],"correctIndex":2,"answer":"Cutis laxa.","explanation":"The source chapter contrasts cutis laxa with disorders associated with impaired healing, including Ehlers–Danlos and progeroid syndromes."},
    {"id":"wh-q12","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"steroids","weakPointTags":["steroids","vitamin-a","healing-factors"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which vitamin may help counter steroid-associated impairment of wound healing?","options":["Vitamin C","Vitamin D","Vitamin K","Vitamin A"],"correctIndex":3,"answer":"Vitamin A.","explanation":"Vitamin A may improve epithelialization and help reverse some steroid-related impairment; benefits are not expected in every patient."},
    {"id":"wh-q13","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"smoking-cessation","weakPointTags":["smoking-cessation","cotinine"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"A patient reports stopping tobacco before elective surgery. Which test is most useful to assess recent tobacco exposure?","options":["Platelet count","Urine cotinine","Serum nicotine only","Exhaled carbon dioxide"],"correctIndex":1,"answer":"Urine cotinine.","explanation":"Cotinine is a nicotine metabolite and is commonly used to assess recent tobacco exposure. It can also be positive with nicotine replacement, so interpret it in context."},
    {"id":"wh-q14","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"nicotine-effects","weakPointTags":["nicotine","perfusion"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which mechanism most directly links nicotine exposure to impaired skin-wound healing?","options":["Vasodilation with increased tissue perfusion","Reduced platelet adhesiveness","Vasoconstriction and reduced local blood supply","Increased collagen cross-linking"],"correctIndex":2,"answer":"Vasoconstriction and reduced local blood supply.","explanation":"Nicotine can constrict vessels and impair nutritive perfusion; tobacco smoke also has other harmful components."},
    {"id":"wh-q15","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"chemotherapy-timing","weakPointTags":["chemotherapy","timing"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"After direct closure of a soft-tissue wound, when does the Q&A Companion suggest starting chemotherapy to avoid detrimental effects on early healing?","options":["Within 24 hours","After 14 days","Only after 3 months","Timing has no relevance"],"correctIndex":1,"answer":"After about 10–14 days, when clinically appropriate.","explanation":"The source chapter discusses delaying chemotherapy for roughly 10–14 days after closure to allow early wound healing; individual oncology decisions require coordination."},
    {"id":"wh-q16","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"biofilm","weakPointTags":["biofilm","implant-infection"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which statement best describes a property of an implant-associated biofilm?","options":["It is always visible on routine imaging","It reliably responds to systemic antibiotics alone","It can evade the host immune response","It forms only in sterile tissue"],"correctIndex":2,"answer":"It can evade host immunity and recur after treatment.","explanation":"Biofilms are difficult to detect and treat, may resist systemic antimicrobials, and can recur after debridement."},
    {"id":"wh-q17","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"abnormal-scarring","weakPointTags":["keloid","hypertrophic-scar"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"A raised scar progressively extends onto skin beyond the original injury. Which diagnosis best fits this behavior?","options":["Hypertrophic scar","Keloid","Atrophic scar","Widened mature scar"],"correctIndex":1,"answer":"Keloid.","explanation":"Extension beyond the original wound boundary is the defining clinical distinction from a hypertrophic scar."},
    {"id":"wh-q18","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"keloid-treatment","weakPointTags":["keloid","recurrence","multimodal-treatment"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"For an auricular keloid, which approach is associated with scar reduction and the least recurrence risk in the chapter's treatment framework?","options":["Excision alone in every case","Combination or multimodal treatment","Observation only regardless of symptoms","Immediate silicone before epithelialization"],"correctIndex":1,"answer":"Combination or multimodal treatment.","explanation":"Keloids have substantial recurrence risk; treatment may combine modalities such as corticosteroid therapy, excision, pressure/silicone, or selected radiotherapy according to case and local protocol."},
    {"id":"wh-q19","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"failure-to-heal","weakPointTags":["hypoxia","perfusion","chronic-wound"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"Which underlying factor is most commonly identified as a major driver of failure of a wound to heal?","options":["Tissue hypoxia","A moist wound environment","Mild sensory loss alone","Normal collagen turnover"],"correctIndex":0,"answer":"Tissue hypoxia.","explanation":"Poor oxygen delivery can result from inadequate perfusion, smoking, prior injury, radiation, or other causes and impairs repair."},
    {"id":"wh-q20","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"smoking-impact","weakPointTags":["smoking","oxygenation","collagen-synthesis"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which combination best summarizes the effects of smoking on wound healing?","options":["Improved tissue oxygenation and accelerated collagen deposition","Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity","Increased angiogenesis without cellular effects","No measurable effect after a single exposure"],"correctIndex":1,"answer":"Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity.","explanation":"Smoking is associated with reduced tissue oxygenation and impaired healing; cessation before surgery can reverse some, but not all, effects."}
  ],
  caseLinks: [],
  oralChallenge: 'Explain wound healing and discuss factors that may impair it.',
  version: '0.1.0',
};
