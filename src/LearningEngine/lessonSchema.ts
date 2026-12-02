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
  summary: 'A source-based lesson on the overlapping phases of wound repair, cellular response, matrix formation, epithelialisation, contraction, remodelling and clinical implications.',
  objectives: [
    'Explain the phases of wound healing and how they overlap.',
    'Describe the main cellular and extracellular matrix events in repair.',
    'Identify local and systemic factors that impair healing.',
    'Recognise common abnormal healing outcomes and their clinical implications.',
  ],
  prerequisites: ['Skin anatomy', 'Basic cell biology'],
  tags: ['wound', 'healing', 'biology', 'scar', 'foundations'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 46,
  uemsCompetencies: [],
  sourceReviewStatus: 'inspected',
  sources: [{ sourceId: 'essentials-2022-ch1', title: 'Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 1: Wound Healing', pageRange: '3–11', mappingVerified: true, contentInspected: true }, { sourceId: 'essentials-qa-2023-ch1', title: 'Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 1: Wound Healing', pageRange: '3–12', mappingVerified: true, contentInspected: true }],
  sections: [
    {
      id: 'orientation', title: 'Why wound biology matters', kind: 'text', estimatedMinutes: 3,
      content: 'Wound healing is a coordinated biological response that restores tissue continuity and the skin barrier. In plastic surgery, it affects the timing and method of closure, the choice of suture, postoperative activity, graft behaviour and scar quality. The phases overlap; they are a framework for understanding events, not isolated compartments.',
      bullets: [
        'Think in terms of haemostasis, inflammation, fibroplasia and matrix remodelling.',
        'A wound that remains in prolonged inflammation may fail to progress normally.',
        'Clinical decisions must also account for local tissue quality and patient-related factors.'
      ],
      checkpoint: { question: 'Are the phases of wound healing separate, non-overlapping stages?', expectedAnswer: 'No. They overlap in time.', explanation: 'The Essentials chapter explicitly highlights overlapping phases and their different durations.' }
    },
    {
      id: 'phases', title: 'The three phases and their timeline', kind: 'comparison', estimatedMinutes: 5,
      content: 'Essentials describes three overlapping phases. The inflammatory phase extends from day 1 to day 6. The fibroproliferative phase begins around day 4 and continues to week 3. The maturation or remodelling phase begins around week 3 and may continue to 1 year. These ranges overlap and should not be memorised as rigid boundaries.',
      table: {
        headers: ['Phase', 'Approximate timing', 'Main events'],
        rows: [
          ['Inflammatory', 'Days 1–6', 'Vascular response, clot, inflammatory cell recruitment'],
          ['Fibroproliferative', 'Day 4–week 3', 'Fibroblasts, matrix production, angiogenesis, epithelialisation'],
          ['Maturation / remodelling', 'Week 3–1 year', 'Collagen reorganisation, cross-linking and changing tissue strength']
        ]
      },
      checkpoint: { question: 'A wound is on day 5. Which phases may be active?', expectedAnswer: 'The inflammatory and fibroproliferative phases overlap at this time.', explanation: 'The stated timelines overlap from approximately day 4 to day 6.' }
    },
    {
      id: 'inflammation', title: 'Haemostasis and inflammatory response', kind: 'anatomy', estimatedMinutes: 6,
      content: 'Immediately after injury, injured vessels constrict for approximately 5–10 minutes. Platelets and fibrin form a clot. The clot provides an initial matrix and carries signals that initiate repair. Vasodilation and increased vascular permeability follow; histamine, serotonin and nitric oxide are listed mediators. Chemotactic signals include platelet products, coagulation products, complement C5a, tissue products and bacterial products.',
      bullets: [
        'Margination: leukocytes increase adhesion to the vessel wall.',
        'Diapedesis: cells pass through the vessel wall into tissue.',
        'Neutrophils: arrive at about 24–48 hours; phagocytosis and inflammatory activity; the chapter states they are not critical to wound healing.',
        'Macrophages: about 48–96 hours; become the dominant population and are described as the most critical coordinators of growth-factor signalling.',
        'Lymphocytes: about days 5–7; their role is less clearly defined in the chapter.'
      ],
      checkpoint: { question: 'Which cell population becomes dominant at approximately 48–96 hours?', expectedAnswer: 'Macrophages.', explanation: 'They coordinate the transition toward fibroproliferation through growth-factor signalling.' }
    },
    {
      id: 'fibroproliferation', title: 'Fibroplasia, matrix and angiogenesis', kind: 'text', estimatedMinutes: 6,
      content: 'Fibroblasts enter the wound around days 2–3, become the dominant cell population at approximately day 7, and produce collagen at a high rate from day 5 to week 3. Matrix production includes glycosaminoglycans: hyaluronic acid appears first, followed by chondroitin-4 sulfate, dermatan sulfate and heparan sulfate. Tensile strength begins to rise around days 4–5. Angiogenesis is stimulated by low oxygen tension and high lactate, with VEGF and PDGF-B identified in the chapter.',
      bullets: [
        'Angiogenesis means new vessels arise from existing vessels.',
        'Vasculogenesis means vessels form de novo.',
        'FGF: fibroblast and keratinocyte proliferation; fibroblast chemotaxis.',
        'VEGF: endothelial proliferation and migration, supporting angiogenesis.',
        'TGF-β: fibroblast migration and proliferation.',
        'PDGF: proliferation and chemotaxis of several cell types and production of extracellular matrix proteins.',
        'EGF: keratinocyte and fibroblast division and migration.'
      ],
      checkpoint: { question: 'Which growth factor is paired with angiogenesis in the source table?', expectedAnswer: 'VEGF.', explanation: 'The source links VEGF to endothelial-cell proliferation and migration.' }
    },
    {
      id: 'epithelialization-contraction', title: 'Epithelialisation and wound contraction', kind: 'text', estimatedMinutes: 5,
      content: 'Epithelialisation includes mobilisation, migration, mitosis and differentiation. Loss of contact inhibition allows cells at the wound edge, and cells from appendages in partial-thickness wounds, to flatten and migrate. Basal cells behind the advancing edge proliferate to replace cells. Differentiation and restoration of epithelial layers follow when migration stops.',
      bullets: [
        'Myofibroblasts are specialised contractile fibroblasts distributed through granulation tissue.',
        'They appear around day 3, are most active around days 10–21, and disappear as contraction is completed.',
        'More dermis in the wound is associated with less contraction.',
        'The chapter notes less secondary contraction with full-thickness than split-thickness skin grafts.',
        'Myofibroblasts are also implicated in Dupuytren contracture.'
      ],
      checkpoint: { question: 'Which cell is chiefly responsible for reducing the surface area of a granulating wound?', expectedAnswer: 'The myofibroblast.', explanation: 'Its contractile elements help contract the wound bed.' }
    },
    {
      id: 'remodelling-strength', title: 'Collagen remodelling and tensile strength', kind: 'comparison', estimatedMinutes: 6,
      content: 'During maturation, collagen synthesis and breakdown reach equilibrium after approximately 3–5 weeks. Collagen fibres become better organised and develop stronger cross-links. Type III collagen is replaced by type I, restoring the normal 4:1 ratio described in the chapter. Glycosaminoglycans, water content, vascularity and cellularity decrease. The wound does not regain the full tensile strength of uninjured skin.',
      table: {
        headers: ['Time after injury', 'Approximate tensile strength'],
        rows: [['1 week', '3%'], ['3 weeks', '30%'], ['3 months', '80%']]
      },
      bullets: [
        'Type I collagen is the most abundant collagen type in the body and is dominant in skin, tendon and bone.',
        'Type III collagen is found in vessel and bowel walls, uterus and skin.',
        'The chapter links matrix remodelling and collagen deposition to postoperative activity and suture selection.'
      ],
      checkpoint: { question: 'What tensile strength does the chapter give at approximately 3 months?', expectedAnswer: 'Approximately 80% of pre-injury strength.', explanation: 'The chapter states that tensile strength never returns to 100%.' }
    },
    {
      id: 'healing-types', title: 'Primary, secondary and delayed primary healing', kind: 'comparison', estimatedMinutes: 4,
      content: 'Primary healing occurs when wound edges are re-approximated and the wound is closed within hours of creation. Secondary healing occurs when the wound is left to heal through contraction and epithelialisation. Delayed primary healing converts a subacute or chronic wound into an acute wound by sharp debridement, followed by primary closure; the chapter describes healing as comparable to primary closure.',
      table: {
        headers: ['Type', 'Defining feature'],
        rows: [
          ['Primary', 'Early closure by re-approximating wound edges'],
          ['Secondary', 'Healing by contraction and epithelialisation'],
          ['Delayed primary', 'Debridement of a subacute/chronic wound, then primary closure']
        ]
      },
      checkpoint: { question: 'What determines whether a cutaneous wound heals primarily or secondarily in the Q&A Companion question?', expectedAnswer: 'How closely the wound edges are apposed.', explanation: 'The Q&A Companion tests edge approximation rather than mechanism of injury.' }
    },
    {
      id: 'clinical-factors', title: 'Factors affecting healing and clinical translation', kind: 'key-points', estimatedMinutes: 7,
      content: 'The Essentials chapter discusses genetic and patient-related factors, skin characteristics and age. It identifies predisposition to hypertrophic or keloid scarring and describes inherited connective-tissue conditions. Age affects all stages of healing. The chapter also discusses prolonged inflammation in chronic wounds; debridement aims to remove inflammatory mediators and senescent cells and help reset the wound-healing process.',
      bullets: [
        'Assess scar predisposition, skin pigmentation, elasticity, thickness, sebaceous quality and anatomical location.',
        'The source table describes Ehlers–Danlos syndrome with hyperflexible joints, stretchy fragile skin and easy bruising; surgical intervention is listed as not recommended.',
        'For chronic wounds, the chapter highlights prolonged, unresolved inflammation and the role of debridement in removing inflammatory mediators and senescent cells.',
        'The source material also discusses local and systemic modifiers; the specific implications should be considered in the relevant clinical context rather than reduced to a single universal rule.'
      ],
      checkpoint: { question: 'What is the stated biological aim of debridement in a chronic wound in Chapter 1?', expectedAnswer: 'To remove inflammatory mediators and senescent cells and help convert the chronic wound environment toward an acute healing response.', explanation: 'This is the chapter’s “resetting” concept.' }
    },
    {
      id: 'exam-synthesis', title: 'EBOPRAS synthesis: explain the process', kind: 'recall', estimatedMinutes: 4,
      content: 'A concise oral answer should move from the timeline to the dominant cells, matrix events and functional consequences. State that the phases overlap. Then explain early clot formation and macrophage coordination, fibroblast-driven matrix production and angiogenesis, epithelialisation and myofibroblast contraction, and finally collagen remodelling with incomplete recovery of tensile strength.',
      bullets: [
        'Do not confuse angiogenesis with vasculogenesis.',
        'Do not describe neutrophils as the key orchestrators; the source identifies macrophages as most critical.',
        'Do not claim that a healed wound reaches 100% of normal tensile strength.',
        'Use the three tensile-strength figures accurately: 3% at 1 week, 30% at 3 weeks and 80% at 3 months.'
      ],
      checkpoint: { question: 'Give the three phases, their timing and one key event in each.', expectedAnswer: 'Inflammatory (days 1–6): clot and inflammatory cells; fibroproliferative (day 4–week 3): fibroblasts and matrix; maturation/remodelling (week 3–1 year): collagen organisation and cross-linking.', explanation: 'The time ranges overlap.' }
    }
  ],
  knowledgeCheck: [
    {"id":"wh-q1","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"phases","weakPointTags":["phases","timing"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which statement about normal wound healing is correct?","options":["It consists of five distinct phases","The phases overlap and vary in duration","Vasodilation is the initial vascular response","Fetal wound healing differs from adult healing"],"correctIndex":1,"answer":"The phases overlap and have different durations.","explanation":"Wound healing is a continuous, overlapping process; phases are not distinct or equal in duration."},
    {"id":"wh-q2","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"inflammation","weakPointTags":["inflammation","cellular-response"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which cell type is dominant in the first 24 hours after a soft-tissue injury?","options":["Macrophage","Fibroblast","Neutrophil","Myofibroblast"],"correctIndex":2,"answer":"Neutrophil.","explanation":"Neutrophils are the early dominant leukocytes; macrophages become dominant after roughly 48 hours and coordinate repair."},
    {"id":"wh-q3","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"collagen","weakPointTags":["collagen","skin-matrix"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which collagen type makes up the largest proportion of collagen in normal skin?","options":["Type II","Type III","Type IV","Type I"],"correctIndex":3,"answer":"Type I collagen.","explanation":"Type I is the major collagen type in skin and constitutes most collagen in the body."},
    {"id":"wh-q4","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"remodeling","weakPointTags":["remodeling","matrix-turnover"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"At around six weeks after injury, which remodeling feature is expected?","options":["Collagen synthesis greatly exceeds breakdown","Net collagen amount is approximately stable while fibers remodel","Vascularity and cellularity continue to rise","Glycosaminoglycan production reaches its peak"],"correctIndex":1,"answer":"Net collagen amount is approximately stable while fibers remodel.","explanation":"Remodeling includes a balance of collagen synthesis and degradation, while organization and cross-linking continue."},
    {"id":"wh-q5","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"collagen","weakPointTags":["collagen","remodeling"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which collagen type is relatively predominant in an early healing wound around three weeks?","options":["Type I","Type III","Type IV","Type VII"],"correctIndex":1,"answer":"Type III collagen.","explanation":"Type III is produced early and is gradually replaced by type I during maturation."},
    {"id":"wh-q6","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"tensile-strength","weakPointTags":["tensile-strength","timeline"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"After 10 weeks of direct closure of a forearm wound, what proportion of pre-injury tensile strength can be expected across the scar?","options":["20%","40%","60%","80%"],"correctIndex":3,"answer":"Approximately 80% of pre-injury tensile strength at best.","explanation":"The Q&A Companion states that a completely healed wound may reach around 80% of pre-injury tensile strength, typically around 90 days (with a stated range of 60 days to 1 year). It cites animal data; this is an approximate teaching estimate, not a guarantee for an individual wound."},
    {"id":"wh-q7","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"growth-factors","weakPointTags":["growth-factors","cell-signaling"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which growth factor action is correctly paired?","options":["TGF-β — promotes fibroblast migration and proliferation","VEGF — suppresses endothelial proliferation","EGF — mainly stimulates endothelial cell division","PDGF — primarily stimulates keratinocyte proliferation"],"correctIndex":0,"answer":"TGF-β promotes fibroblast migration and proliferation.","explanation":"FGF supports fibroblast and keratinocyte proliferation; VEGF promotes endothelial growth; EGF supports epithelial/fibroblast activity; PDGF affects fibroblasts, endothelial and smooth-muscle cells."},
    {"id":"wh-q8","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"wound-contraction","weakPointTags":["wound-contraction","myofibroblast"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which cell is most directly responsible for contraction of a granulating wound?","options":["Keratinocyte","Neutrophil","Myofibroblast","Lymphocyte"],"correctIndex":2,"answer":"Myofibroblast.","explanation":"Myofibroblasts possess contractile elements and reduce wound surface area during repair."},
    {"id":"wh-q9","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"epithelialization","weakPointTags":["epithelialization","keratinocyte"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which cellular process facilitates keratinocyte mobilization during healing of a split-thickness skin-graft donor site?","options":["Permanent loss of basement membrane","Loss of contact inhibition","Leukocyte margination","Fibroblast apoptosis"],"correctIndex":1,"answer":"Loss of contact inhibition.","explanation":"Keratinocytes mobilize and migrate after contact inhibition is released; cells behind the migrating front proliferate."},
    {"id":"wh-q10","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"wound-closure","weakPointTags":["wound-closure","healing-types"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"What is the key feature that distinguishes primary from secondary healing in a skin wound?","options":["Whether the injury was caused by sharp trauma","Whether wound edges are closely approximated","Whether antibiotics were given","Whether the wound is on the limb"],"correctIndex":1,"answer":"The degree of wound-edge approximation.","explanation":"Close approximation permits primary healing; a gap is filled by secondary healing, involving contraction and epithelialization."},
    {"id":"wh-q11","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"connective-tissue-disorders","weakPointTags":["connective-tissue-disorders","healing"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which connective-tissue disorder is classically associated with lax skin but may have relatively normal wound healing?","options":["Ehlers–Danlos syndrome","Werner syndrome","Cutis laxa","Hutchinson–Gilford progeria"],"correctIndex":2,"answer":"Cutis laxa.","explanation":"The Q&A Companion states that wound healing is normal in cutis laxa, while it describes impaired healing in Ehlers–Danlos syndrome, progeria and Werner syndrome."},
    {"id":"wh-q12","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"steroids","weakPointTags":["steroids","vitamin-a","healing-factors"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"Which vitamin may help counter steroid-associated impairment of wound healing?","options":["Vitamin C","Vitamin D","Vitamin K","Vitamin A"],"correctIndex":3,"answer":"Vitamin A.","explanation":"Vitamin A may improve epithelialization and help reverse some steroid-related impairment; benefits are not expected in every patient."},
    {"id":"wh-q13","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"smoking-cessation","weakPointTags":["smoking-cessation","cotinine"],"difficulty":"core","reviewStatus":"content-inspected","prompt":"A patient reports stopping tobacco before elective surgery. Which test is most useful to assess recent tobacco exposure?","options":["Platelet count","Urine cotinine","Serum nicotine only","Exhaled carbon dioxide"],"correctIndex":1,"answer":"Urine cotinine.","explanation":"The Q&A Companion identifies urine cotinine as the gold-standard biomarker for smoking assessment and explains why it is more useful than nicotine itself. Clinical interpretation note: cotinine also reflects nicotine exposure from nicotine-replacement products, so it cannot by itself distinguish tobacco use from nicotine replacement."},
    {"id":"wh-q14","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"nicotine-effects","weakPointTags":["nicotine","perfusion"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which mechanism most directly links nicotine exposure to impaired skin-wound healing?","options":["Vasodilation with increased tissue perfusion","Reduced platelet adhesiveness","Vasoconstriction and reduced local blood supply","Increased collagen cross-linking"],"correctIndex":2,"answer":"Vasoconstriction and reduced local blood supply.","explanation":"Nicotine can constrict vessels and impair nutritive perfusion; tobacco smoke also has other harmful components."},
    {"id":"wh-q15","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"chemotherapy-timing","weakPointTags":["chemotherapy","timing"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"A patient requires chemotherapy after direct closure of a soft-tissue wound. What interval after closure is generally suggested to reduce the risk of impairing early wound healing?","options":["Within 24 hours","After approximately 10–14 days","Only after 3 months","Only after complete scar maturation"],"correctIndex":1,"answer":"After about 10–14 days, when clinically appropriate.","explanation":"The Q&A Companion states that chemotherapy is unlikely to significantly affect wound healing when delayed for 10–14 days after wound closure. This is a source-specific teaching point, not a universal instruction: wound status, regimen, cancer urgency and the oncology team’s plan must guide an individual decision."},
    {"id":"wh-q16","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"biofilm","weakPointTags":["biofilm","implant-infection"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which statement best describes a property of an implant-associated biofilm?","options":["It is always visible on routine imaging","It reliably responds to systemic antibiotics alone","It can evade the host immune response","It forms only in sterile tissue"],"correctIndex":2,"answer":"It can evade host immunity and recur after treatment.","explanation":"Biofilms are difficult to detect and treat, may resist systemic antimicrobials, and can recur after debridement."},
    {"id":"wh-q17","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"abnormal-scarring","weakPointTags":["keloid","hypertrophic-scar"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"A raised scar progressively extends onto skin beyond the original injury. Which diagnosis best fits this behavior?","options":["Hypertrophic scar","Keloid","Atrophic scar","Widened mature scar"],"correctIndex":1,"answer":"Keloid.","explanation":"Extension beyond the original wound boundary is the defining clinical distinction from a hypertrophic scar."},
    {"id":"wh-q18","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"keloid-treatment","weakPointTags":["keloid","recurrence","multimodal-treatment"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"For an auricular keloid, which general treatment approach is recommended to reduce recurrence?","options":["Excision alone in every case","Combination or multimodal treatment","Observation only regardless of symptoms","Immediate silicone before epithelialization"],"correctIndex":1,"answer":"Combination or multimodality treatment.","explanation":"The Q&A Companion states that recurrence is high with many individual treatments and that combination or multimodality therapy is generally accepted as best practice. It gives examples including steroid injection with excision/debulking, silicone or pressure, and selected excision with radiotherapy."},
    {"id":"wh-q19","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"failure-to-heal","weakPointTags":["hypoxia","perfusion","chronic-wound"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"Which factor is the single most common reason for a wound to fail to heal?","options":["Tissue hypoxia","A moist wound environment","Mild sensory loss alone","Normal collagen turnover"],"correctIndex":0,"answer":"Tissue hypoxia.","explanation":"Poor oxygen delivery can result from inadequate perfusion, smoking, prior injury, radiation, or other causes and impairs repair."},
    {"id":"wh-q20","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"smoking-impact","weakPointTags":["smoking","oxygenation","collagen-synthesis"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"A patient continues to smoke after surgery. Which combination of effects most directly explains the increased risk of impaired wound healing?","options":["Improved tissue oxygenation and accelerated collagen deposition","Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity","Increased angiogenesis without cellular effects","No measurable effect after a single exposure"],"correctIndex":1,"answer":"Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity.","explanation":"Smoking is associated with reduced tissue oxygenation and impaired healing; cessation before surgery can reverse some, but not all, effects."}
  ],
  caseLinks: [],
  oralChallenge: 'Explain wound healing and discuss factors that may impair it.',
  version: '0.1.0',
};


/** Source-inspected wound-closure lesson. XP remains locked until independent clinical review. */
export const woundClosureLessonScaffold: PlasticSurgeryLesson = {
  id: 'foundations-wound-closure',
  topic: 'Wound Closure',
  world: 'Foundations',
  summary: 'A source-based resident lesson covering wound assessment, wound-bed preparation, closure strategies, suture principles and techniques, staples and tissue adhesives.',
  objectives: [
    'Assess wound condition, contamination, tissue viability and patient factors before closure.',
    'Choose between primary, delayed primary and secondary healing.',
    'Apply principles of atraumatic, tension-conscious, layered closure and skin eversion.',
    'Select suture techniques and alternative closure materials for the wound and anatomical site.',
    'Explain debridement, irrigation and closure-specific complications.'
  ],
  prerequisites: ['Wound healing', 'Skin anatomy', 'Basic suture and needle knowledge'],
  tags: ['wound', 'closure', 'suturing', 'debridement', 'irrigation', 'foundations'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 55,
  uemsCompetencies: ['Wound assessment and management', 'Surgical techniques', 'Clinical decision-making'],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch17', title: 'Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery: Wound Closure', pageRange: '225–237', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch17', title: 'Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pageRange: '158–167', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'closure-assessment', title: '1. Wound assessment and closure goals', kind: 'text', estimatedMinutes: 7,
      content: 'The source chapter frames closure as a decision based on wound tension, desired haemostasis, repair type, patient selection, and wound location and characteristics. Before definitive closure, examine the wound for contamination, foreign bodies and devitalised tissue. Optimise systemic and local factors. The ideal closure provides precise edge apposition and eversion, adequate haemostasis, low tension, minimal tissue trauma and an acceptable scar.',
      bullets: [
        'Assess mechanism, time since injury, wound dimensions, depth, tissue loss and anatomical structures at risk.',
        'Inspect for contamination, foreign material, devitalised tissue, inflammation and oedema.',
        'Consider vascularity, tissue laxity, local tension, anatomical site and cosmetic/functional priorities.',
        'Avoid crushing tissue with forceps and repeated unnecessary needle passes.',
        'Do not close simply because the skin edges can be brought together: assess whether closure threatens perfusion or seals an unsuitable wound.'
      ],
      checkpoint: { question: 'Name the main wound-specific factors that influence closure material and technique.', expectedAnswer: 'Tension, haemostasis requirement, repair type, wound location and characteristics, plus patient selection.', explanation: 'These are the decision factors highlighted in the Essentials chapter.' }
    },
    {
      id: 'wound-bed', title: '2. Wound-bed preparation: debridement and irrigation', kind: 'algorithm', estimatedMinutes: 8,
      content: 'Definitive closure should follow adequate wound-bed preparation. The source describes debridement as removal of nonviable tissue and foreign material to return the wound to a healthy bed suitable for closure. Use sharp, progressive removal so tissue viability can be reassessed as you proceed. The chapter advises against monopolar diathermy as the debridement instrument because it obscures bleeding that helps assess viability and may add thermal injury. Haemostasis can be achieved after the debridement assessment.',
      bullets: [
        'Source-described endpoints: healthy bleeding skin edges with dense dermis; viable soft yellow fat; solid tendon; red bleeding muscle; hard healthy bone with pinpoint bleeding (“paprika sign”).',
        'If viability remains uncertain, further excision or delayed reconstruction may be needed to allow demarcation.',
        'The Q&A Companion advises conservative margins in the face when viability is uncertain, reflecting its rich vascularity and the value of preserving specialised tissue.',
        'Irrigation removes gross contamination and foreign bodies; the source emphasises adequate technique and volume rather than a proven superior fluid.',
        'Irrigation does not replace debridement when necrotic tissue or biofilm is present.'
      ],
      checkpoint: { question: 'Why does the Q&A Companion advise avoiding monopolar diathermy during the debridement assessment?', expectedAnswer: 'It can obscure wound-edge bleeding used to assess viability and cause additional thermal tissue injury.', explanation: 'The source recommends sharp progressive debridement and using cautery for haemostasis after viability assessment.' }
    },
    {
      id: 'closure-strategies', title: '3. Primary, delayed primary and secondary closure', kind: 'comparison', estimatedMinutes: 7,
      content: 'Primary closure reapproximates wound edges at the initial treatment when the wound and tissues are suitable. Delayed primary closure leaves the wound open initially, then converts it to an acute wound by sharp debridement back to viable tissue and closes it directly when oedema, contamination or infection has improved and tissue laxity permits. Secondary intention allows granulation, contraction and epithelialisation without direct skin closure.',
      table: {
        headers: ['Strategy', 'Source-described concept', 'Important consideration'],
        rows: [
          ['Primary closure', 'Immediate wound-edge reapproximation', 'Requires suitable tissue and a closure that does not compromise edge viability.'],
          ['Delayed primary closure', 'Initial open management, later sharp debridement and direct closure', 'May be useful after oedema reduces or contamination/recent infection has settled; NPWT may temporise selected larger wounds.'],
          ['Secondary intention', 'Granulation, contraction and epithelialisation', 'Avoids early closure and donor site, but can cause prolonged healing, contraction and distortion.']
        ]
      },
      bullets: [
        'The Q&A Companion describes delayed primary healing outcomes as comparable to primary closure when appropriately selected.',
        'Secondary intention may give a good contour in selected defects, including a paramedian forehead-flap donor site.',
        'Beware distortion in anatomically sensitive areas: the source gives lower-eyelid ectropion and nasal alar/nostril distortion as examples.',
        'The source advises explaining that secondary healing may take at least 6–8 weeks, depending on site and size.'
      ],
      checkpoint: { question: 'A contaminated wound is swollen at presentation. What closure strategy may be considered after debridement and reassessment?', expectedAnswer: 'Delayed primary closure, if contamination/infection has settled, tissues are viable and sufficiently lax, and direct closure is safe.', explanation: 'The source includes oedematous, contaminated and recently infected wounds among potential delayed-primary-closure situations.' }
    },
    {
      id: 'suture-principles', title: '4. Suture principles and material selection', kind: 'text', estimatedMinutes: 8,
      content: 'Sutures should provide adequate support for the required duration while avoiding tissue strangulation. There is no fixed number of sutures per unit wound length. The Q&A Companion gives 5–10 mm as a usual spacing guide for delicate facial areas and notes that trunk and limb sutures may be slightly farther apart. Excessive numbers, close placement or overtightening can compromise wound-edge perfusion. Use the smallest calibre that maintains the necessary strength. The parent text emphasises matching material tensile-strength retention to the healing interval and placing absorbable support in deeper layers before epidermal closure.',
      bullets: [
        'Offset tension sufficiently, but do not strangulate the edges.',
        'Avoid excessive bites and repeated needle passes; protect corners and flap tips where perfusion is vulnerable.',
        'Layered closure can obliterate dead space and transfer tension away from dermis and epidermis.',
        'The source advises absorbable sutures for buried skin and superficial fascial layers; deep fascia, tendon, cartilage and periosteum are frequently repaired with nonabsorbable material.',
        'Avoid braided sutures in contaminated wounds according to the parent chapter; monofilament material may be preferred in that context.',
        'The Q&A Companion notes that deep sutures support the wound while superficial sutures are removed according to site and clinical context.'
      ],
      checkpoint: { question: 'What is the governing principle when setting suture tension?', expectedAnswer: 'Provide enough support to offset tension while avoiding strangulation and perfusion compromise.', explanation: 'More sutures or tighter sutures are not automatically better.' }
    },
    {
      id: 'suture-techniques', title: '5. Suture techniques, eversion and special patterns', kind: 'comparison', estimatedMinutes: 8,
      content: 'The source describes simple interrupted and running sutures, mattress techniques, figure-of-eight, three-point, purse-string and progressive-tension sutures. Technique should match tissue, wound geometry, tension and the desired edge position. Skin eversion increases dermal contact by taking a larger bite at depth than at the surface. The early ridge is expected to settle and is associated in the source with reduced dehiscence, scar widening and improved cosmesis.',
      table: {
        headers: ['Technique', 'Source-described use / principle'],
        rows: [
          ['Vertical or horizontal mattress', 'Useful when eversion is required; can compromise perfusion or cut through tissue if too tight.'],
          ['Running horizontal mattress', 'Distributes coaptive tension along a longer wound length; useful for friable edges.'],
          ['Figure-of-eight', 'Fascia, muscle or tendon approximation and haemostasis; not a skin-closure technique.'],
          ['Purse-string', 'Reduces a circular defect before grafting or secondary healing.'],
          ['Progressive-tension sutures', 'Distribute tension and obliterate dead space in large subcutaneous flaps, e.g. abdominoplasty.'],
          ['Three-point suture', 'Useful as a corner stitch in selected closure patterns.']
        ]
      },
      bullets: [
        'Eversion: capture more dermis at depth than superficially.',
        'Inversion may be deliberately selected when a deeper scar line is desired in a natural concavity, as described in the parent text.',
        'Avoid excessive mattress-suture compression and tissue strangulation.',
        'A figure-of-eight suture can secure fascia, muscle or tendon and help haemostasis, but the source says it is not appropriate for skin closure.'
      ],
      checkpoint: { question: 'Which suture pattern is described for reducing a circular defect before grafting or secondary healing?', expectedAnswer: 'Purse-string suture.', explanation: 'It reduces the defect circumference before definitive coverage or secondary healing.' }
    },
    {
      id: 'staples-adhesives', title: '6. Staples, tissue adhesives and strips', kind: 'comparison', estimatedMinutes: 6,
      content: 'The parent chapter describes nonabsorbable skin staples as rapid, reliable closure devices with high tensile strength, low reactivity and good eversion. They are commonly used for long or high-tension wounds and scalp wounds. Their removal can be uncomfortable and prolonged retention may leave track marks; the Q&A Companion specifically notes that staples do not accommodate postoperative swelling. Absorbable dermal staples can shorten closure time but have limitations including a learning curve and unsuitability for thin/friable dermis, narrow wounds and tissue oedema.',
      bullets: [
        'Tissue adhesives may close short, low-tension incisions or lacerations after adequate deep dermal approximation.',
        'Adhesive is not a substitute for deep approximation in deep wounds, high-tension areas or cosmetically critical sites.',
        'Keep glue on the skin surface; seepage into the wound can cause discomfort and hold wound edges apart.',
        'The source describes waterproofing and reduced wound-care burden as advantages; local hypersensitivity reactions are uncommon but reported.',
        'Surgical strips can support a sutured wound or close selected low-tension wounds.'
      ],
      checkpoint: { question: 'Can tissue adhesive replace deep dermal approximation in a high-tension wound?', expectedAnswer: 'No. The source says it is not a substitute for good suture approximation in deep or high-tension wounds.', explanation: 'Adhesives are for appropriately selected superficial, well-approximated low-tension wounds.' }
    },
    {
      id: 'suture-removal-complications', title: '7. Suture removal, complications and final checklist', kind: 'key-points', estimatedMinutes: 6,
      content: 'Suture removal timing depends on wound and patient factors, the location and vascularity, wound tension, and whether deeper support has been placed. The Q&A Companion gives typical site-based timings but these are guides rather than rules. Closure complications in the parent chapter include seroma, infection, dehiscence, necrosis and scar problems.',
      table: {
        headers: ['Site', 'Q&A Companion timing guide'],
        rows: [
          ['Face', '4–7 days'],
          ['Scalp', 'About 7–10 days in the explanatory text; table gives 1–2 weeks'],
          ['Trunk', 'About 2 weeks'],
          ['Extremities', 'About 2 weeks']
        ]
      },
      bullets: [
        'The source text contains slightly different scalp timing descriptions (7–10 days in prose; 1–2 weeks in its table); use clinical context and local practice rather than treating either as absolute.',
        'Early facial removal is supported by high vascularity and cosmetic concerns; deeper absorbable support may be important.',
        'Check for haematoma/seroma, infection, edge ischaemia or necrosis, dehiscence and evolving scar problems.',
        'Reassess the patient, wound and closure choice rather than applying a fixed rule to every anatomical site.'
      ],
      checkpoint: { question: 'What are the main complications listed in the parent chapter?', expectedAnswer: 'Seroma, infection, dehiscence, necrosis and scar problems.', explanation: 'These are listed among the chapter’s wound-closure complications.' }
    }
  ],
  knowledgeCheck: [
    {id:'wc-q1',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'hemostasis',weakPointTags:['hemostasis','tissue-trauma'],difficulty:'core',reviewStatus:'content-inspected',prompt:'A small, tension-free wound has mild dermal-edge oozing. What is the most appropriate initial approach?',options:['Extensive bipolar cautery of the dermal edges','Reapproximate the edges with standard sutures','Apply monopolar cautery repeatedly','Leave the wound open in every case'],correctIndex:1,answer:'Wound closure with standard sutures.',explanation:'The source explains that dermal-edge bleeding usually stops after edge reapproximation; excessive cautery may damage tissue.'},
    {id:'wc-q2',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'inflamed-tissue',weakPointTags:['inflammation','closure-selection'],difficulty:'core',reviewStatus:'content-inspected',prompt:'The soft tissues around an open wound are markedly inflamed and oedematous. Which closure strategy is most appropriate?',options:['Tight direct closure with mattress sutures','Immediate tissue adhesive closure','Avoid or postpone direct closure; allow secondary healing when appropriate','Close under maximal tension to reduce dead space'],correctIndex:2,answer:'Avoid or postpone direct closure; secondary healing may be appropriate.',explanation:'Inflamed and oedematous tissues are fragile; local oedema can impair cell signalling and migration.'},
    {id:'wc-q3',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'suture-tension',weakPointTags:['suture','perfusion'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the correct principle for setting suture tension?',options:['Use maximal tension to prevent gaping','Use enough tension for support but avoid strangulation','Place as many sutures as possible','Use the same fixed number of sutures per centimetre'],correctIndex:1,answer:'Offset tension while avoiding strangulation.',explanation:'The source warns that overtightening and excessive sutures may compromise wound-edge perfusion.'},
    {id:'wc-q4',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'suture-removal',weakPointTags:['suture-removal','facial-wounds'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'Following elective plastic surgery, which site generally permits the earliest suture removal?',options:['Back','Thigh','Face','Trunk'],correctIndex:2,answer:'Face.',explanation:'The Q&A Companion gives 4–7 days for facial sites such as periorbital skin, cheek, lip and chin, depending on wound context and support.'},
    {id:'wc-q5',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'tensile-strength',weakPointTags:['wound-strength','healing'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'What peak tensile strength can a directly closed wound generally achieve during remodelling?',options:['50%','60%','70%','80%'],correctIndex:3,answer:'Approximately 80%.',explanation:'The source states peak tensile strength is reached at about 90 days and does not return to 100%.'},
    {id:'wc-q6',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'cat-bite',weakPointTags:['bite-injury','hand','infection'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'A patient presents three hours after a cat bite to the hand. What is the most appropriate initial management?',options:['Primary tight closure after a brief rinse','Early formal debridement and copious irrigation, then leave open with daily review, wound irrigation and antibiotics','Immediate skin grafting','No antibiotics are required if the wound is small'],correctIndex:1,answer:'Early formal debridement and copious irrigation, followed by open management with daily review, wound irrigation and continued antibiotics.',explanation:'The Q&A Companion describes cat bites as small but deeply penetrating injuries with high infection risk. It recommends early intervention, open management, daily review, wound irrigation and continued antibiotics; it does not specify multiple washouts per day.'},
    {id:'wc-q7',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'delayed-primary-closure',weakPointTags:['delayed-closure','debridement'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which statement best describes delayed primary closure?',options:['Immediate closure without wound preparation','Sharp debridement back to viable tissue followed by direct closure at a later stage','Healing only by granulation and epithelialisation','Closure exclusively with a skin graft'],correctIndex:1,answer:'Delayed sharp debridement followed by direct closure when suitable.',explanation:'The source describes converting a subacute or chronic wound to an acute wound by debriding to healthy viable tissue.'},
    {id:'wc-q8',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'secondary-intention',weakPointTags:['secondary-healing','contracture'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which outcome is an important disadvantage of healing by secondary intention?',options:['It always requires a skin graft','It cannot occur in surgical wounds','Contraction may distort adjacent structures','It prevents granulation tissue formation'],correctIndex:2,answer:'Contraction may distort adjacent structures.',explanation:'The source gives lower-eyelid ectropion and nasal alar/nostril distortion as examples.'},
    {id:'wc-q9',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'debridement-site',weakPointTags:['debridement','facial-trauma'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'After facial trauma, where should the surgeon be more conservative with debridement margins if tissue viability is uncertain?',options:['Face','Lower leg','Dorsum of foot','Scalp only'],correctIndex:0,answer:'Face.',explanation:'The source emphasises rich vascularity and preservation of specialised facial tissue.'},
    {id:'wc-q10',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'irrigation',weakPointTags:['irrigation','open-fracture'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'During irrigation of an open limb fracture wound, what is the most important factor for effective wound cleansing?',options:['The brand of saline','The overall irrigation technique and sufficient volume','Using the highest possible pressure in every wound','Using hydrogen peroxide as the routine fluid'],correctIndex:1,answer:'The overall technique and sufficient irrigation volume.',explanation:'The source says there is little evidence that one lavage fluid is superior; adequate technique and volume to remove gross contamination are emphasised.'},
    {id:'wc-q11',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'debridement-tool',weakPointTags:['debridement','electrosurgery'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which instrument should be avoided while assessing tissue viability during debridement?',options:['Scalpel','Scissors','Curette','Monopolar diathermy'],correctIndex:3,answer:'Monopolar diathermy.',explanation:'It can obscure bleeding used to judge viability and cause thermal injury; sharp progressive debridement is recommended.'},
    {id:'wc-q12',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'skin-eversion',weakPointTags:['eversion','scar-quality'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the principal reason for everting skin edges during closure?',options:['To reduce dermal contact','To increase the dermal contact surface area','To create permanent skin redundancy','To reduce the need for deep sutures'],correctIndex:1,answer:'To increase dermal contact surface area.',explanation:'The source explains that deeper bites capture more dermis and create a temporary ridge that settles.'},
    {id:'wc-q13',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'suture-patterns',weakPointTags:['suture-pattern','friable-edges'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which running suture pattern distributes coaptive tension along a greater length and is indicated for friable wound edges?',options:['Running horizontal mattress','Figure-of-eight','Purse-string','Three-point corner stitch'],correctIndex:0,answer:'Running horizontal mattress.',explanation:'The source specifically describes this tension-distributing use for friable edges.'},
    {id:'wc-q14',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'figure-of-eight',weakPointTags:['suture-pattern','deep-tissue'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which structure is an appropriate target for a figure-of-eight suture?',options:['Epidermis','Skin edge only','Fascia, muscle or tendon','Subcuticular skin closure'],correctIndex:2,answer:'Fascia, muscle or tendon.',explanation:'The parent chapter describes figure-of-eight sutures for deep tissue approximation and haemostasis, not skin closure.'},
    {id:'wc-q15',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'purse-string',weakPointTags:['suture-pattern','circular-defect'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which suture is useful to reduce a circular defect before skin grafting or secondary healing?',options:['Three-point','Purse-string','Figure-of-eight','Progressive-tension'],correctIndex:1,answer:'Purse-string suture.',explanation:'A continuous subcuticular suture around the defect reduces its circumference.'},
    {id:'wc-q16',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'progressive-tension',weakPointTags:['progressive-tension','dead-space'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'What is the principal role of progressive-tension sutures in abdominoplasty?',options:['Close the epidermis rapidly','Distribute tension across multiple points and obliterate dead space','Replace fascial plication','Prevent all postoperative seromas'],correctIndex:1,answer:'Distribute tension across multiple points and obliterate dead space.',explanation:'This is the specific use described in the Q&A Companion and parent chapter.'},
    {id:'wc-q17',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'braided-monofilament',weakPointTags:['suture-material','contamination'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'In which setting should braided sutures generally be avoided?',options:['Clean elective skin closure','Contaminated wounds','Deep fascial repair in a clean field','Securing a temporary traction suture'],correctIndex:1,answer:'Contaminated wounds.',explanation:'The parent chapter notes braided sutures may increase local inflammatory response and harbour bacteria on their surface.'},
    {id:'wc-q18',type:'single-best-answer',sourceId:'essentials-2022-ch17',sourceTopic:'tissue-adhesive',weakPointTags:['adhesive','wound-selection'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which wound is most suitable for closure with tissue adhesive alone?',options:['Deep high-tension wound','Short, well-approximated, low-tension incision','Wound with persistent gaping','Wound requiring deep structural repair'],correctIndex:1,answer:'A short, well-approximated, low-tension incision.',explanation:'The source says adhesives are not a substitute for deep suture approximation in deep or high-tension wounds.'},
    {id:'wc-q19',type:'single-best-answer',sourceId:'essentials-qa-2023-ch17',sourceTopic:'staples',weakPointTags:['staples','closure-material'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is a key advantage of external skin staples in long wounds such as abdominoplasty?',options:['They accommodate postoperative swelling','They reduce operating time','They eliminate the need for deep closure','They always improve cosmesis over sutures'],correctIndex:1,answer:'They reduce operating time.',explanation:'The Q&A Companion identifies speed as the key advantage; staples do not accommodate swelling and may leave track marks if retained too long.'},
    {id:'wc-q20',type:'single-best-answer',sourceId:'essentials-2022-ch17',sourceTopic:'tissue-adhesive-technique',weakPointTags:['adhesive','technical-error'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'What can happen if liquid tissue adhesive seeps into the wound between the skin edges?',options:['It improves deep dermal apposition','It may cause discomfort and hold the edges apart','It increases tensile strength of deep fascia','It prevents all scar formation'],correctIndex:1,answer:'It may cause discomfort and hold the edges apart.',explanation:'The parent chapter advises using forceps to evert and seal the edges and keeping adhesive on the surface.'}
  ],
  caseLinks: [],
  oralChallenge: 'A patient presents with a contaminated wound and local oedema. Assess the wound, prepare the wound bed, choose a closure strategy, justify your technique and discuss complications.',
  version: '0.1.0'
};


/** Source-inspected lesson scaffold; educational content is not a substitute for clinical review. */
export const scarManagementLessonScaffold: PlasticSurgeryLesson = {
  id: 'skin-soft-tissue-scar-management',
  topic: 'Scar Management',
  world: 'Skin & Soft Tissue',
  summary: 'Assessment and treatment of normal, hypertrophic and keloid scars, with prevention strategies and multimodal treatment selection.',
  objectives: [
    'Differentiate hypertrophic scars from keloids clinically and histologically.',
    'Assess scar quality using VSS and POSAS.',
    'Select evidence-supported preventive and therapeutic options.',
    'Explain keloid recurrence risk and the rationale for multimodal treatment.',
    'Counsel patients about scar maturation, massage and photoprotection.'
  ],
  prerequisites: ['Wound healing', 'Wound closure', 'Skin anatomy'],
  tags: ['scar', 'hypertrophic-scar', 'keloid', 'silicone', 'laser', 'skin'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 52,
  uemsCompetencies: [],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch18', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 18: Scars and Scar Management', pageRange: 'pp. 238–245', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch18', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 18: Scars and Scar Management', pageRange: 'pp. 170–174', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    { id:'scar-spectrum', title:'Scar biology and the scar spectrum', kind:'text', estimatedMinutes:6,
      content:'Scarring follows injury when adult skin repairs by fibrosis rather than complete regeneration. The chapter contrasts fetal wound healing, which is associated with minimal inflammation and a higher relative concentration of TGF-β3, with adult healing, in which TGF-β1 and TGF-β2 are higher and TGF-β3 is lower. These mechanisms help explain scar formation but do not provide a routine clinical treatment target.',
      bullets:['Scar problems include thickening or thinning, stretch, pigment change, pain and pruritus.','Hypertrophic scars remain within the original wound boundary.','Keloids extend beyond the original wound and may continue growing for months or years.'],
      checkpoint:{question:'A raised scar grows beyond the original incision and continues to enlarge. Which diagnosis is most likely?',expectedAnswer:'Keloid.',explanation:'Extension beyond the original wound border is the key clinical distinction.'}
    },
    { id:'hypertrophic-keloid', title:'Hypertrophic scar versus keloid', kind:'comparison', estimatedMinutes:7,
      content:'The source describes hypertrophic scars as containing relatively well-organised collagen fibres and myofibroblasts. Keloids contain disorganised, thick collagen fibres and are described as lacking myofibroblasts. Hypertrophic scars are common in high-tension regions such as knees and ankles and after burn wounds; keloids are common on the sternum, earlobes and upper arms.',
      table:{headers:['Feature','Hypertrophic scar','Keloid'],rows:[
        ['Relation to wound','Within wound borders','Extends beyond wound borders'],
        ['Collagen','Well-organised fibres','Disorganised, thick fibres'],
        ['Myofibroblasts','Present','Absent in source description'],
        ['Typical sites','Knees, ankles, high-tension areas, burns','Chest/sternum, earlobes, upper arms'],
        ['Natural history','May mature and regress','May continue to grow over time']
      ]},
      checkpoint:{question:'What is the single most useful clinical feature to distinguish a keloid from a hypertrophic scar?',expectedAnswer:'Whether the scar extends beyond the original wound boundary.',explanation:'The source emphasises this as the key differentiating feature.'}
    },
    { id:'scar-assessment', title:'Structured scar assessment', kind:'comparison', estimatedMinutes:6,
      content:'The Vancouver Scar Scale (VSS) is clinician-rated and assesses vascularity, pigmentation, pliability and height. POSAS combines observer assessment with the patient’s perspective. The patient component includes symptoms such as pain and itching as well as colour, stiffness, thickness, irregularity and overall opinion. The patient perspective is the important additional feature of POSAS.',
      table:{headers:['Tool','What it assesses','Distinctive point'],rows:[
        ['Vancouver Scar Scale','Vascularity, pigmentation, pliability, height','Clinician assessment'],
        ['POSAS','Observer scar features plus patient-reported symptoms and opinion','Includes the patient’s perspective']
      ]},
      checkpoint:{question:'Why may POSAS be preferable when evaluating a symptomatic scar?',expectedAnswer:'It includes the patient’s own assessment, including pain, itching and overall opinion.',explanation:'VSS is clinician-focused; POSAS adds patient-reported assessment.'}
    },
    { id:'prevention', title:'Prevention and early scar optimisation', kind:'algorithm', estimatedMinutes:8,
      content:'The source emphasises prevention at the time of wound closure: reduce closure tension and evert wound edges. After surgery, silicone can be started once the wound has epithelialised, approximately 1–2 weeks postoperatively, and continued for at least 3 months. Scar massage is described from around 2 weeks in Essentials and 2–3 weeks in the Q&A Companion; begin only after epithelialisation and when the wound is safe to massage. Protect immature scars from ultraviolet exposure. The source advises sunscreen from 2–3 weeks after surgery for 18 months. Pressure therapy is mainly used for burn scars and selected earlobe keloids, and requires near-continuous daily compliance.',
      bullets:['Silicone: sheet or gel; start after epithelialisation, around 1–2 weeks; continue at least 3 months.','Massage: firm, regular massage several times daily after the wound has healed sufficiently; source timing is approximately 2–3 weeks.','Photoprotection: clothing/physical protection and sunscreen; UV exposure can cause hyperpigmentation in immature scars.','Pressure garments: selected burn scars and earlobe keloids; compliance is demanding.'],
      checkpoint:{question:'A patient asks when to start silicone gel on a fresh surgical scar. What do you advise?',expectedAnswer:'After complete epithelialisation, usually around 1–2 weeks after surgery, and continue for at least 3 months.',explanation:'This timing and duration are stated in the Essentials chapter.'}
    },
    { id:'topical-injectable', title:'Topical and injectable treatment options', kind:'comparison', estimatedMinutes:8,
      content:'The source reports evidence for silicone, sunscreen and pressure among topical or external measures. Evidence for onion extract is mixed or weak, and vitamin E has not shown convincing clinical benefit. Intralesional corticosteroids, 5-fluorouracil and bleomycin are described as effective options for hypertrophic scars and keloids. Treatment choice must consider scar type, site, skin characteristics, symptoms and adverse effects.',
      table:{headers:['Treatment','Source-described role','Important adverse effect / limitation'],rows:[
        ['Silicone','Prevention and improvement of hypertrophic scars','Use after epithelialisation; sustained application required'],
        ['Pressure','Selected burn scars and earlobe keloids','Requires 24-hour compliance'],
        ['Corticosteroid injection','Hypertrophic scars and keloids','Can cause depigmentation, particularly in darker skin'],
        ['5-Fluorouracil','Inhibits fibroblast proliferation; used for hypertrophic scars/keloids','Pain and skin ulceration'],
        ['Bleomycin','Intralesional option for hypertrophic scars/keloids','Excessive doses may cause skin and pulmonary fibrosis'],
        ['Onion extract / vitamin E','Not reliable first-line evidence-based choices','Evidence mixed/weak for onion; no convincing benefit for vitamin E']
      ]},
      checkpoint:{question:'Which intralesional agents are described as effective options for hypertrophic scars and keloids?',expectedAnswer:'Corticosteroids, 5-fluorouracil and bleomycin.',explanation:'The chapter lists all three, with distinct adverse-effect profiles.'}
    },
    { id:'energy-fat', title:'Energy-based treatments and fat grafting', kind:'comparison', estimatedMinutes:7,
      content:'Pulsed dye laser (PDL) is described as useful for established hypertrophic scars, particularly scars less than one year old. Evidence for using PDL early to prevent hypertrophic scarring is mixed. CO₂ and Er:YAG ablative lasers can thin thick hypertrophic scars and improve pliability through collagen remodelling. Intense pulsed light (IPL) can improve scar dyschromia. Fat grafting may improve depressed scar volume and pliability, including in irradiated tissue; the chapter also discusses neoangiogenesis.',
      bullets:['PDL: established, relatively immature hypertrophic scars; prevention evidence in fresh scars is mixed.','CO₂ / Er:YAG: thinning and remodelling of thick scars.','IPL: dyschromia.','Fat grafting: volume restoration and potential improvement in pliability.'],
      checkpoint:{question:'A red, raised hypertrophic scar is 8 months old. Which laser modality is highlighted for established hypertrophic scars?',expectedAnswer:'Pulsed dye laser.',explanation:'The source notes particular effectiveness in hypertrophic scars less than one year old.'}
    },
    { id:'keloid-surgery', title:'Keloid treatment and recurrence prevention', kind:'algorithm', estimatedMinutes:8,
      content:'Keloids have a high recurrence risk after excision alone. The Essentials chapter reports recurrence of 50–80% after excision alone, 40–50% after excision with steroid injection, and 10–30% after excision with postoperative radiotherapy. The Q&A Companion emphasises multimodality treatment and realistic counselling. Its described postoperative radiation approach is commonly started within 3 days, often on postoperative day 2, in three fractions totalling 15–30 Gy. These are source-reported protocols and recurrence ranges, not a substitute for local radiation oncology protocols or individual risk assessment.',
      bullets:['Avoid presenting excision alone as definitive treatment for a keloid.','Discuss combination strategies, including excision with steroid or postoperative radiotherapy.','Counsel clearly about recurrence, treatment burden, risks and realistic expectations.','Coordinate radiotherapy planning with the relevant specialist team.'],
      checkpoint:{question:'Why should excision alone generally be avoided as the only treatment for a keloid?',expectedAnswer:'Because recurrence is high; the chapter reports 50–80% after excision alone.',explanation:'Combination treatment is associated with lower reported recurrence in the source.'}
    }
  ],
  knowledgeCheck: [
    {id:'sc-q1',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'scar-diagnosis',difficulty:'foundational',reviewStatus:'content-inspected',prompt:'A raised scar extends beyond the margins of the original surgical incision. What is the most likely diagnosis?',options:['Mature normotrophic scar','Hypertrophic scar','Keloid','Atrophic scar'],correctIndex:2,answer:'Keloid.',explanation:'A keloid extends beyond the original wound boundary; a hypertrophic scar remains within it.'},
    {id:'sc-q2',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'histology',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which histological description is associated with a hypertrophic scar?',options:['Disorganised thick collagen with no myofibroblasts','Well-organised collagen fibres with myofibroblasts','Complete absence of collagen','Normal dermis with no fibroblast activity'],correctIndex:1,answer:'Well-organised collagen fibres with myofibroblasts.',explanation:'This is the source-described distinction from keloid histology.'},
    {id:'sc-q3',type:'single-best-answer',sourceId:'essentials-qa-2023-ch18',sourceTopic:'scar-assessment',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which feature distinguishes POSAS from the Vancouver Scar Scale?',options:['It measures scar height only','It includes the patient’s own assessment','It excludes symptoms','It is based only on histology'],correctIndex:1,answer:'It includes the patient’s own assessment.',explanation:'POSAS combines observer assessment with patient-reported symptoms and overall opinion.'},
    {id:'sc-q4',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'silicone',difficulty:'foundational',reviewStatus:'content-inspected',prompt:'When is it appropriate to start silicone treatment on a postoperative scar?',options:['Immediately over an open wound','After epithelialisation, usually around 1–2 weeks after surgery','Only after one year','Only after complete scar maturation'],correctIndex:1,answer:'After epithelialisation, usually around 1–2 weeks after surgery.',explanation:'The chapter advises starting silicone once the wound has epithelialised and continuing for at least 3 months.'},
    {id:'sc-q5',type:'single-best-answer',sourceId:'essentials-qa-2023-ch18',sourceTopic:'massage',difficulty:'core',reviewStatus:'content-inspected',prompt:'A patient asks how to improve scar pliability after uncomplicated surgery. When should regular firm scar massage generally begin?',options:['On the day of surgery','After epithelialisation, around 2–3 weeks postoperatively','Only after 6 months','Only after the scar becomes pale'],correctIndex:1,answer:'After epithelialisation, around 2–3 weeks postoperatively.',explanation:'The Q&A Companion recommends regular firm massage several times daily from around 2–3 weeks, once safe to do so.'},
    {id:'sc-q6',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'photoprotection',difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the main reason to protect an immature surgical scar from ultraviolet exposure?',options:['To prevent wound dehiscence','To reduce the risk of hyperpigmentation','To prevent bacterial colonisation','To increase scar vascularity'],correctIndex:1,answer:'To reduce the risk of hyperpigmentation.',explanation:'UV exposure of immature scars can lead to hyperpigmentation.'},
    {id:'sc-q7',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'topical-evidence',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which topical product has the strongest source-supported role in prevention and improvement of hypertrophic scars?',options:['Vitamin E','Onion extract alone','Medical silicone','Topical antibiotic ointment'],correctIndex:2,answer:'Medical silicone.',explanation:'The chapter identifies silicone as an evidence-supported option; onion extract evidence is mixed and vitamin E lacks convincing benefit.'},
    {id:'sc-q8',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'intralesional-therapy',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which intralesional agent may cause depigmentation and is used to treat hypertrophic scars and keloids?',options:['Corticosteroid','Hyaluronic acid','Botulinum toxin','Saline'],correctIndex:0,answer:'Corticosteroid.',explanation:'The chapter describes corticosteroids as effective but notes depigmentation as a potential adverse effect.'},
    {id:'sc-q9',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'5fu',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which adverse effect should be discussed when using intralesional 5-fluorouracil for a problematic scar?',options:['Permanent hair growth','Skin ulceration and pain','Pulmonary embolism','Tendon rupture'],correctIndex:1,answer:'Skin ulceration and pain.',explanation:'These are the adverse effects listed in the source chapter.'},
    {id:'sc-q10',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'laser',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which laser is particularly useful for an established, relatively immature hypertrophic scar?',options:['Pulsed dye laser','Alexandrite laser','Nd:YAG hair-removal protocol','Fractional ablative laser only'],correctIndex:0,answer:'Pulsed dye laser.',explanation:'PDL is described as effective for established hypertrophic scars, particularly those less than one year old.'},
    {id:'sc-q11',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'laser-prevention',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'What does the source evidence indicate about pulsed dye laser used very early to prevent hypertrophic scarring?',options:['Prevention is definitively proven','Studies show mixed results','It always worsens scar quality','It is only effective after 5 years'],correctIndex:1,answer:'Studies show mixed results.',explanation:'The chapter distinguishes mixed prevention evidence from effectiveness in established hypertrophic scars.'},
    {id:'sc-q12',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'ablative-laser',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'A thick hypertrophic scar is stiff and raised. Which laser approach can thin the scar and improve pliability through collagen remodelling?',options:['CO₂ or Er:YAG ablative laser','Intense pulsed light alone','Alexandrite laser','No laser modality has this role'],correctIndex:0,answer:'CO₂ or Er:YAG ablative laser.',explanation:'Both ablative lasers are described as options to thin hypertrophic scars and improve pliability.'},
    {id:'sc-q13',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'keloid-recurrence',difficulty:'core',reviewStatus:'content-inspected',prompt:'What recurrence range is reported after keloid excision alone in the chapter?',options:['0–5%','10–20%','50–80%','90–100%'],correctIndex:2,answer:'50–80%.',explanation:'The chapter reports high recurrence after excision alone.'},
    {id:'sc-q14',type:'single-best-answer',sourceId:'essentials-qa-2023-ch18',sourceTopic:'keloid-radiotherapy',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'When postoperative radiotherapy is selected as part of keloid treatment, when is it generally commenced in the described protocol?',options:['Six months after excision','Within approximately 3 days after surgery','Only after complete scar maturation','At least 1 year after surgery'],correctIndex:1,answer:'Within approximately 3 days after surgery.',explanation:'The Q&A Companion describes radiotherapy ideally within 3 days, often starting on postoperative day 2; local protocols and specialist planning apply.'},
    {id:'sc-q15',type:'single-best-answer',sourceId:'essentials-2022-ch18',sourceTopic:'pressure',difficulty:'core',reviewStatus:'content-inspected',prompt:'In which setting is pressure therapy most commonly used for scar management?',options:['Every uncomplicated surgical incision','Burn scars and selected earlobe keloids','Fresh open wounds','Atrophic acne scars'],correctIndex:1,answer:'Burn scars and selected earlobe keloids.',explanation:'The source describes pressure garments mainly for burn-related hypertrophic scarring and selected keloids, especially earlobes.'}
  ],
  caseLinks: [],
  oralChallenge: 'A 24-year-old patient presents with a symptomatic anterior chest scar that has enlarged beyond the original incision. Assess and classify the scar, discuss treatment options, recurrence risk and how you would counsel the patient.',
  version: '0.1.0'
};


/** Source-inspected lesson scaffold; not clinically approved. */
export const complexWoundManagementLessonScaffold: PlasticSurgeryLesson = {
 id:'foundations-complex-wound-management',
 topic:'Complex wound management',
 world:'Foundations',
 summary:'Comprehensive evaluation and optimisation of the patient and wound, diagnostic work-up, wound-bed preparation, reconstruction planning and adjunctive wound therapies.',
 objectives:[
  'Perform a systematic assessment of the patient and complex wound.',
  'Identify systemic and local factors that impair healing and optimise modifiable risks.',
  'Select and interpret laboratory tests, imaging and vascular investigations.',
  'Assess wound viability, obtain appropriate cultures and plan debridement.',
  'Select a reconstructive strategy based on defect, patient, donor-site morbidity and available resources.',
  'Explain the role, benefits and contraindications of NPWT, dermal matrices and wound adjuncts.'
 ],
 prerequisites:['Wound healing','Skin and soft-tissue anatomy'],
 tags:['complex-wounds','chronic-wounds','wound-assessment','debridement','NPWT','reconstruction'],
 levels:['beginner','core-resident','advanced','specialist-board'],
 estimatedMinutes:68,
 uemsCompetencies:[],
 sourceReviewStatus:'inspected',
 sources:[
  {sourceId:'essentials-2022-ch2',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 2: General Management of Complex Wounds',pageRange:'pp. 12–19',mappingVerified:true,contentInspected:true},
  {sourceId:'essentials-qa-2023-ch2',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 2: General Management of Complex Wounds',pageRange:'pp. 13–19',mappingVerified:true,contentInspected:true}
 ],
 sections:[
  {id:'cwm-framework',title:'A systematic framework for complex wounds',kind:'algorithm',estimatedMinutes:5,
   content:'Complex wound management begins with a comprehensive evaluation of the patient, followed by examination of the wound, targeted laboratory tests and imaging, and then a working diagnosis, treatment plan and execution. A technically successful closure can still fail if the underlying cause, perfusion, nutrition, glycaemic control or functional needs are ignored. Establish the goal of treatment before choosing a dressing or reconstructive procedure.',
   bullets:['Evaluate the patient and comorbidities.','Define wound cause, chronicity, extent and tissue involvement.','Investigate perfusion, infection, bone involvement and systemic optimisation needs.','Set measurable goals and monitoring parameters before reconstruction.'],
   checkpoint:{question:'A chronic wound is being considered for flap coverage. What should precede selection of the flap?',expectedAnswer:'Comprehensive patient evaluation, wound examination and appropriate investigations, followed by a working diagnosis and treatment goals.',explanation:'Definitive reconstruction follows evaluation and planning rather than replacing them.'}},
  {id:'cwm-patient',title:'Patient history and systemic optimisation',kind:'key-points',estimatedMinutes:8,
   content:'History should include age, general health, comorbidities, baseline function and ambulatory capacity, wound duration, previous healing problems, investigations and treatments. Important associated conditions include diabetes, end-stage renal disease, cardiac disease, peripheral vascular disease, tobacco use, vasculitis, malnutrition, steroid therapy, prior radiation and haemophilia. Ask how the wound affects mobility, work, self-care and quality of life. Review medications, nutrition, smoking and the patient’s ability to manage prolonged treatment or staged reconstruction.',
   bullets:['Diabetes: assess current glucose and longer-term control; hyperglycaemia impairs protein/enzyme function, oxygen delivery and immune function.','Nutrition: assess albumin and prealbumin in context; albumin has a long half-life, while prealbumin changes more rapidly but is affected by inflammation and recent trauma.','Renal and cardiac disease influence perioperative risk and treatment tolerance.','Smoking, vasculitis, steroids and radiation may impair tissue perfusion or repair.','For haemophilia, plan perioperative factor replacement with haematology; the chapter highlights factor VIII optimisation.'],
   checkpoint:{question:'Name six systemic or patient-related factors that may influence complex wound healing.',expectedAnswer:'Examples include diabetes, renal disease, cardiac disease, peripheral vascular disease, smoking, vasculitis, malnutrition, steroid therapy, radiation and haemophilia.',explanation:'Identifying these factors helps explain delayed healing and directs optimisation.'}},
  {id:'cwm-examination',title:'Vascular, neurosensory and wound examination',kind:'anatomy',estimatedMinutes:8,
   content:'Examine the vascular system by assessing palpable pulses, skin temperature, hair growth and trophic skin changes. Assess neurosensory function using reflexes, two-point discrimination and vibratory testing with a 128-Hz tuning fork. Then document the wound: cause and circumstances, chronicity, location, length, width, depth and area. State the deepest tissue involved—skin, subcutaneous tissue, muscle, tendon, nerve or bone. Describe the surrounding skin and margins for colour, pigmentation, inflammation, induration, satellite lesions and oedema. Inspect the bed for odour, necrosis, granulation tissue, exposed structures, fibrin, exudate, eschar, foreign bodies, infection, tunnels and sinuses.',
   bullets:['Do not describe a wound only as “clean” or “dirty”; record its dimensions and tissue composition.','Identify exposed tendon, nerve, vessel, bone, joint or hardware because these alter coverage options.','Look for undermining, sinus tracts and satellite lesions.','Document baseline function and sensation, particularly in neuropathic or pressure-related wounds.'],
   checkpoint:{question:'Which components should be recorded when documenting the wound itself?',expectedAnswer:'Location, length, width, depth, area, deepest tissue involved, wound margins/periwound skin and wound-bed characteristics including necrosis, granulation, exudate, exposed structures and tunnels.',explanation:'A reproducible description supports diagnosis, planning and serial monitoring.'}},
  {id:'cwm-labs',title:'Laboratory assessment and optimisation',kind:'comparison',estimatedMinutes:8,
   content:'Laboratory tests should answer a clinical question. CBC assesses white-cell count and possible left shift. BUN and creatinine assess renal function and hydration. Glucose and HbA1c assess current and longer-term glycaemic control; HbA1c reflects average glycaemia over roughly 120 days. Hyperglycaemia is associated with impaired immune function, reduced oxygen delivery in diabetic microvascular and macrovascular disease, and increased infection and dehiscence risk. Albumin and prealbumin contribute to nutritional assessment but must be interpreted in context: albumin has an approximate 20-day half-life, while prealbumin has an approximate 3-day half-life and is an acute-phase reactant. ESR and CRP are nonspecific inflammatory markers; establish a baseline and use serial values when monitoring suspected or recurrent osteomyelitis.',
   table:{headers:['Investigation','Clinical use / interpretation'],rows:[
    ['CBC','Leukocytosis and left shift in the appropriate clinical context'],
    ['BUN / creatinine','Renal function and hydration status'],
    ['Glucose / HbA1c','Current glucose and longer-term glycaemic trend; HbA1c reflects about 120 days'],
    ['Albumin','Longer-term nutritional marker; approximate half-life 20 days'],
    ['Prealbumin','Shorter-term marker; approximate half-life 3 days; affected by inflammation and recent trauma'],
    ['ESR / CRP','Nonspecific inflammation; baseline and serial monitoring where appropriate']
   ]},
   bullets:['The Essentials chapter recommends careful perioperative glucose management; avoid translating historical numeric targets into universal current protocols.','Preoperative albumin is an important risk marker, but it is not a stand-alone nutritional diagnosis.','Interpret laboratory values alongside clinical status, renal function and inflammatory state.'],
   checkpoint:{question:'Why should a low prealbumin level be interpreted cautiously in a patient with an acute infected wound?',expectedAnswer:'Prealbumin is an acute-phase reactant and may fall with inflammation or recent trauma, independently of nutritional intake.',explanation:'Its shorter half-life makes it responsive to change, but also sensitive to acute illness.'}},
  {id:'cwm-imaging',title:'Imaging and vascular investigations',kind:'comparison',estimatedMinutes:9,
   content:'Choose imaging according to the suspected pathology. Plain radiographs can identify fractures and foreign bodies and may provide an initial assessment for osteomyelitis, although sensitivity is limited. CT is useful for abscesses, defining wound extent and identifying tracking or tunnelling. MRI is more sensitive for osteomyelitis and provides detailed soft-tissue assessment; MRA evaluates vascular anatomy. Angiography can also assess vascular status. Handheld Doppler and clinical pulse examination remain useful bedside assessments. Normal preoperative imaging does not guarantee that a suitable vessel will be found for microvascular anastomosis.',
   table:{headers:['Test','Main role'],rows:[
    ['Plain radiograph','Fracture, foreign body, initial assessment for osteomyelitis'],
    ['CT','Abscess, wound extent, tracking and tunnelling'],
    ['MRI','Osteomyelitis and soft-tissue definition'],
    ['MRA / angiography','Assessment of vascular status and planning'],
    ['Handheld Doppler','Bedside assessment of arterial signals'],
    ['ABI','>1.2 noncompressible/calcified; 0.9–1.2 normal; 0.5–0.9 mixed arterial/venous disease; <0.5 critical stenosis; <0.2 ischaemic gangrene likely'],
    ['Toe-brachial index','Useful when ankle vessels are noncompressible; the chapter notes a value below 30 mmHg as poor healing potential for foot ulcers'],
    ['TcPO₂','Assesses response to oxygen as a surrogate for reversible hypoxia; >40 mmHg normal and <30 mmHg abnormal in the chapter']
   ]},
   bullets:['In diabetes, a falsely elevated ABI may reflect calcified, noncompressible vessels; use toe pressure/index assessment.','The Essentials chapter reports MRI as more sensitive than plain radiographs for osteomyelitis.','Lower-limb vascular imaging before free-flap reconstruction is individualised; clinical examination and Doppler remain important.'],
   checkpoint:{question:'A patient with diabetes has an ABI of 1.35 and a chronic foot ulcer. What does the ABI suggest, and what test is useful next?',expectedAnswer:'The ankle vessels may be noncompressible due to calcification; assess toe pressure or toe-brachial index.',explanation:'An ABI above 1.2 may be falsely elevated in calcified vessels.'}},
  {id:'cwm-culture-biopsy',title:'Cultures, biopsy and diagnostic pitfalls',kind:'key-points',estimatedMinutes:6,
   content:'Cultures identify organisms and antimicrobial sensitivities, but sampling technique matters. When operative microbiology is required, obtain excisional tissue or bone samples, preferably after debridement, using clean instruments. Superficial swabs are not diagnostically useful. Biofilm is not typically identified on routine culture, so a negative culture does not exclude biofilm. Biopsy is indicated when the differential includes vasculitis, malignancy in a chronic wound or burn scar (Marjolin ulcer), and pyogenic granuloma. A changing or atypical chronic wound requires a diagnostic explanation rather than repeated empirical dressing changes.',
   bullets:['Obtain deep tissue or bone samples when indicated; avoid relying on superficial swabs.','A negative routine culture does not rule out biofilm.','Biopsy atypical, changing or nonhealing wounds when malignancy or vasculitis is possible.','Consider Marjolin ulcer in longstanding scars and chronic inflammatory wounds.'],
   checkpoint:{question:'A superficial swab from a chronic ulcer is negative. Can this exclude deep infection or biofilm?',expectedAnswer:'No. Superficial swabs are not diagnostically useful for deep infection, and routine cultures do not reliably identify biofilm.',explanation:'Sampling depth and technique determine the usefulness of microbiology.'}},
  {id:'cwm-bed-prep',title:'Wound-bed preparation and surgical debridement',kind:'algorithm',estimatedMinutes:8,
   content:'Wound-bed preparation is essential before reconstruction. The aim of sharp debridement is to remove nonviable tissue while preserving viable structures. Debridement is performed progressively with a scalpel, scissors, curette or hydrosurgery until healthy bleeding tissue is visualised. Methylene blue can be used as an adjunct: apply it to the wound bed and peripheral edges, refresh the edges sharply and remove stained tissue. After debridement, healthy tissue colour cues are red muscle, white fascia and paratenon, and yellow fat and bone. These cues support, but do not replace, clinical judgement. Obtain cultures with clean instruments when indicated; microbiology results are not available rapidly enough to guide the immediate intraoperative endpoint.',
   bullets:['Remove devitalised tissue but preserve viable tendon, nerve, vessel, bone and other critical structures.','Methylene blue is an adjunct to improve debridement accuracy, not a substitute for surgical assessment.','Healthy colour cues: red muscle; white fascia/paratenon; yellow fat/bone.','ICG is primarily a perfusion assessment tool; it is not the routine substitute for methylene-blue-guided debridement.'],
   checkpoint:{question:'During methylene-blue-assisted debridement, which colour is expected from healthy fascia and paratenon?',expectedAnswer:'White.',explanation:'The described healthy tissue colour cues are red muscle, white fascia/paratenon and yellow fat/bone.'}},
  {id:'cwm-reconstruction',title:'Reconstructive planning: select the right solution',kind:'algorithm',estimatedMinutes:8,
   content:'After evaluation and wound-bed preparation, establish the working diagnosis, treatment goals and monitoring parameters. The traditional reconstructive ladder organises options from simpler to more complex: primary closure, secondary intention, negative-pressure wound therapy, skin graft, dermal matrix, local flap, regional flap, distant flap, tissue expansion and free tissue transfer. It is a framework for considering options—not a rule that every rung must be attempted. The reconstructive elevator allows the surgeon to select the best option directly for the patient, wound and available resources. The reconstructive triangle highlights tissue expansion, local flaps and microsurgery. The reconstructive matrix considers technological sophistication, surgical complexity and patient surgical risk. In modern microsurgical practice, free tissue transfer is not necessarily a last resort; a more complex reconstruction may provide a better functional and durable result.',
   bullets:['Consider defect size, depth, exposed structures, contamination, perfusion and required tissue components.','Consider donor-site morbidity, patient comorbidity, functional goals, appearance, durability and available expertise.','The simplest option is not automatically the best option.','Do not make the reconstructive solution more complicated than the problem.'],
   checkpoint:{question:'A defect has exposed critical structures and requires durable vascularised tissue. Must the surgeon attempt every simpler reconstructive option first?',expectedAnswer:'No. Select the most appropriate option directly, based on the defect, patient, donor-site morbidity and resources.',explanation:'The reconstructive elevator rejects a mandatory stepwise progression.'}},
  {id:'cwm-substitutes-adjuncts',title:'Dermal matrices, biologic dressings and wound adjuncts',kind:'comparison',estimatedMinutes:7,
   content:'Dermal matrices generally contain collagen and become vascularised from the recipient wound bed. Bilaminate constructs commonly combine an outer silicone layer with an inner collagen and glycosaminoglycan matrix. They can provide a neodermal layer over selected exposed structures, improve the quality of skin-graft reconstruction and simplify selected scalp reconstructions. Potential complications include seroma, haematoma and infection. Biologic dressings vary in composition: human-derived, animal-derived, synthetic or combined. Examples include cadaveric human acellular dermis (AlloDerm), porcine urinary bladder matrix (ACell), bovine collagen-based Integra, nylon/silicone/porcine collagen Biobrane, bilayer bovine collagen with human fibroblast and keratinocyte components (Apligraf), and autologous noncultured cell suspension (ReCell). Product choice must match the wound, intended use, availability and patient preferences.',
   table:{headers:['Product / class','Composition or key point'],rows:[
    ['AlloDerm','Cadaveric human acellular dermis'],
    ['ACell','Porcine urinary bladder matrix'],
    ['Integra bilayer','Outer silicone; inner bovine collagen and glycosaminoglycan matrix'],
    ['Biobrane','Nylon fibres embedded in silicone with bound porcine collagen'],
    ['Apligraf','Bovine collagen with human fibroblast matrix and keratinocytes'],
    ['ReCell','Autologous noncultured cell therapy delivered as a cellular suspension'],
    ['Matriderm','Acellular collagen matrix (types I, III and IV) with elastin']
   ]},
   bullets:['Hyperbaric oxygen may be helpful in selected diabetic foot wounds and osteoradionecrosis.','PRP and stem-cell approaches are discussed as promising but lack high-level evidence for routine wound-healing indications.','Honey has antibacterial and antibiofilm properties described in the chapter.','Select biologic dressings by composition and indication; do not assume products are interchangeable.'],
   checkpoint:{question:'A patient will only accept a human-derived acellular dermal matrix. Which listed product fits that requirement?',expectedAnswer:'AlloDerm.',explanation:'AlloDerm is derived from cadaveric human dermis.'}},
  {id:'cwm-npwt',title:'Negative-pressure wound therapy',kind:'complications',estimatedMinutes:7,
   content:'Negative-pressure wound therapy is used to manage acute, chronic, traumatic and dehisced wounds and to prepare selected wounds for grafting or definitive closure. It removes fluid exudate, increases local blood flow and granulation tissue production, and applies mechanical deformation to cells that may increase mitotic activity. It removes exudate but does not stop fluid production itself. It can be used after debridement when haemostasis is adequate. Avoid application over exposed vessels, in malignancy within the wound, untreated osteomyelitis, unexplored fistulas and grossly infected tissue. Protect critical structures and address the cause of infection before selecting the therapy.',
   bullets:['Potential roles: wound-bed preparation, granulation, exudate management and temporisation before closure.','Ensure haemostasis after debridement.','Contraindications include exposed vessels, malignancy, untreated osteomyelitis, unexplored fistulas and gross infection.','Incisional NPWT and NPWT with instillation are evolving applications with specific indications.'],
   checkpoint:{question:'A patient has a debrided wound with adequate haemostasis and no exposed vessels, malignancy, untreated osteomyelitis or fistula. What wound-bed effect can NPWT provide?',expectedAnswer:'It can increase local blood flow and granulation tissue formation while removing exudate.',explanation:'It is used as a bridge to closure or grafting in selected wounds.'}},
  {id:'cwm-orn-and-decisions',title:'Osteoradionecrosis and patient-centred treatment decisions',kind:'clinical-pearl',estimatedMinutes:6,
   content:'Osteoradionecrosis is bone necrosis following radiation injury, commonly affecting the mandible after head and neck cancer treatment. Clinical problems include chronic pain, nonhealing wounds, limited mouth opening and mucosal or cutaneous ulceration with exposed necrotic bone. Management may include hyperbaric oxygen and surgical removal of affected bone; access to hyperbaric treatment varies. A clinical diagnosis requires consideration of recurrent tumour, and biopsy or cultures may be useful to exclude recurrence or characterise infection. For all complex wounds, the final plan must account for functional impact, durability, appearance, donor-site morbidity, socioeconomic burden, hospital stay, staged procedures and the patient’s priorities.',
   bullets:['In a previously irradiated field, consider osteoradionecrosis when necrotic bone is exposed and symptoms are compatible.','Exclude recurrent malignancy where clinically indicated.','Discuss the burden and realistic benefits of staged treatment, reconstruction and adjunctive therapy.','Ensure the solution is proportionate to the problem and the patient’s goals.'],
   checkpoint:{question:'A patient with prior mandibular radiotherapy presents with pain, trismus and exposed sequestrated bone. What major diagnosis should be considered?',expectedAnswer:'Mandibular osteoradionecrosis, while excluding recurrent malignancy.',explanation:'Radiation-related vascular injury can lead to chronic bone necrosis and nonhealing wounds.'}}
 ],
 knowledgeCheck:[
  {id:'cwm-q1',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'systematic-assessment',difficulty:'foundational',reviewStatus:'content-inspected',prompt:'A patient with a chronic lower-limb wound is being considered for reconstruction. Which step should come first?',options:['Choose a free flap based on defect size','Perform comprehensive patient and wound evaluation','Apply NPWT without further assessment','Obtain a superficial swab and proceed to closure'],correctIndex:1,answer:'Perform comprehensive patient and wound evaluation.',explanation:'Define the patient’s comorbidities, wound cause, extent and goals before choosing treatment.'},
  {id:'cwm-q2',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'vascular-examination',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which finding belongs to the vascular examination of a patient with a chronic foot wound?',options:['128-Hz vibration testing','Two-point discrimination','Skin temperature and palpable pulses','Deep tendon reflexes alone'],correctIndex:2,answer:'Skin temperature and palpable pulses.',explanation:'Vascular examination includes pulses, temperature, hair growth and skin changes; sensory testing is assessed separately.'},
  {id:'cwm-q3',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'glycaemic-control',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'A patient with diabetes has poor perioperative glycaemic control. Which mechanism contributes to increased wound complication risk?',options:['Improved collagenase function','Reduced microvascular and macrovascular oxygen delivery','Increased neutrophil effectiveness','Reduced risk of surgical-site infection'],correctIndex:1,answer:'Reduced microvascular and macrovascular oxygen delivery.',explanation:'Diabetic vascular disease reduces oxygen delivery; hyperglycaemia also impairs immune function and protein/enzyme activity.'},
  {id:'cwm-q4',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'nutrition',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'A patient with an infected chronic wound has a low prealbumin level. Which interpretation is most appropriate?',options:['It proves isolated protein-calorie malnutrition','It is unaffected by acute inflammation','It may be reduced by inflammation or recent trauma','It reflects average glucose over 120 days'],correctIndex:2,answer:'It may be reduced by inflammation or recent trauma.',explanation:'Prealbumin is an acute-phase reactant and should be interpreted alongside the clinical context.'},
  {id:'cwm-q5',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'vascular-testing',difficulty:'core',reviewStatus:'content-inspected',prompt:'A diabetic patient with a foot ulcer has an ABI of 1.35. What is the most appropriate interpretation?',options:['Normal arterial perfusion','Noncompressible calcified ankle vessels','Critical stenosis','Definite venous insufficiency'],correctIndex:1,answer:'Noncompressible calcified ankle vessels.',explanation:'An ABI above 1.2 may be falsely elevated; toe pressure or toe-brachial index is useful.'},
  {id:'cwm-q6',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'microbiology',difficulty:'core',reviewStatus:'content-inspected',prompt:'When operative cultures are required for a chronic wound with suspected osteomyelitis, which sample is most appropriate?',options:['Superficial swab before cleansing','Excisional tissue or bone sample obtained with clean instruments','A swab of surrounding intact skin','No sample because cultures are never useful'],correctIndex:1,answer:'Excisional tissue or bone sample obtained with clean instruments.',explanation:'Deep tissue or bone sampling, preferably after debridement, is more useful than superficial swabs.'},
  {id:'cwm-q7',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'debridement',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'During debridement of a chronic pressure wound, which adjunct can help identify tissue requiring removal?',options:['Methylene blue applied to the wound bed','Routine topical antibiotic ointment','Indocyanine green in every case','A superficial swab culture'],correctIndex:0,answer:'Methylene blue applied to the wound bed.',explanation:'Methylene blue can assist debridement; healthy tissue colour cues include red muscle, white fascia/paratenon and yellow fat/bone.'},
  {id:'cwm-q8',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'reconstruction',difficulty:'core',reviewStatus:'content-inspected',prompt:'A patient has a complex defect for which a free flap offers the most reliable functional reconstruction. What is the key principle of the reconstructive elevator?',options:['Every simpler option must first be attempted','The surgeon may proceed directly to the best option for the patient and wound','Free flaps should only be used after all local flaps fail','The least complex option is always preferred regardless of outcome'],correctIndex:1,answer:'The surgeon may proceed directly to the best option for the patient and wound.',explanation:'The reconstructive elevator removes the requirement for a mandatory stepwise progression.'},
  {id:'cwm-q9',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'npwt',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which effect is associated with negative-pressure wound therapy?',options:['It stops production of wound fluid','It increases local blood flow and granulation tissue formation','It is contraindicated after every debridement','It eliminates the need for haemostasis'],correctIndex:1,answer:'It increases local blood flow and granulation tissue formation.',explanation:'NPWT removes exudate and promotes granulation; adequate haemostasis is required.'},
  {id:'cwm-q10',type:'single-best-answer',sourceId:'essentials-2022-ch2',sourceTopic:'npwt-contraindication',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which wound feature is a contraindication to routine negative-pressure wound therapy?',options:['A clean granulating wound awaiting grafting','Exposed major blood vessels','A dehisced wound with adequate haemostasis','A chronic ulcer without listed contraindications'],correctIndex:1,answer:'Exposed major blood vessels.',explanation:'NPWT should be avoided over exposed vessels; other listed contraindications include malignancy, untreated osteomyelitis, unexplored fistulas and gross infection.'},
  {id:'cwm-q11',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'skin-substitutes',difficulty:'core',reviewStatus:'content-inspected',prompt:'A patient will only consent to a human-derived acellular dermal matrix. Which product is suitable?',options:['Biobrane','ACell','AlloDerm','Integra'],correctIndex:2,answer:'AlloDerm.',explanation:'AlloDerm is derived from cadaveric human dermis; the other listed products contain animal-derived components.'},
  {id:'cwm-q12',type:'single-best-answer',sourceId:'essentials-qa-2023-ch2',sourceTopic:'osteoradionecrosis',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'A patient previously treated with mandibular radiotherapy presents with chronic pain, trismus and exposed necrotic bone. Which diagnosis should be considered?',options:['Acute bacterial parotitis','Osteoradionecrosis','Simple hypertrophic scar','Acute osteomyelitis from a recent fracture'],correctIndex:1,answer:'Osteoradionecrosis.',explanation:'Radiation-related bone injury can cause chronic pain, nonhealing wounds, trismus and exposed sequestra; recurrent tumour should be excluded.'}
 ],
 caseLinks:[],
 oralChallenge:'A 62-year-old patient with diabetes and peripheral arterial disease presents with a chronic plantar foot ulcer, exposed tendon and surrounding oedema. Give a structured presentation: patient history and optimisation, vascular and neurosensory examination, wound description, investigations, wound-bed preparation, reconstructive options, NPWT suitability and follow-up goals.',
 version:'0.2.0'
};

export const suturesAndNeedlesLessonScaffold: PlasticSurgeryLesson = {
 id:'foundations-sutures-and-needles',topic:'Sutures and needles',world:'Foundations',
 summary:'Selection of suture material and needles: physical properties, absorbable and nonabsorbable materials, needle geometry, microsutures and closure adjuncts.',
 objectives:['Explain suture properties and their clinical implications.','Compare commonly used absorbable and nonabsorbable materials.','Select needle point and curvature for different tissues.','Interpret USP suture sizing and curved-needle measurements.','Choose sutures for contaminated wounds and microsurgical repair.'],
 prerequisites:['Wound healing','Wound closure'],
 tags:['sutures','needles','wound-closure','microsurgery'],levels:['beginner','core-resident','advanced','specialist-board'],estimatedMinutes:55,uemsCompetencies:[],sourceReviewStatus:'inspected',
 sources:[
 {sourceId:'essentials-2022-ch3',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 3: Sutures and Needles',pageRange:'pp. 21–31',mappingVerified:true,contentInspected:true},
 {sourceId:'essentials-qa-2023-ch3',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 3: Sutures and Needles',pageRange:'pp. 20–27',mappingVerified:true,contentInspected:true}],
 sections:[
 {id:'selection',title:'Principles of suture selection',kind:'algorithm',estimatedMinutes:5,content:'Selection of closure material and technique depends on wound tension, desired haemostasis, repair type, patient selection, and wound location and characteristics. Optimise systemic and local factors and obtain a clean wound bed. Use the smallest calibre that provides the required strength. Avoid excessive tissue handling and repeated needle passes. Precise apposition and deliberate eversion are desired; capture more tissue at depth than at the surface. Layered closure helps obliterate dead space and distribute tension.',bullets:['Match material strength and duration to the healing tissue.','Minimise tissue trauma and unnecessary needle passes.','Aim for precise apposition, eversion and tension distribution.'],checkpoint:{question:'Name four factors that guide suture material and technique selection.',expectedAnswer:'Wound tension, desired haemostasis, repair type, patient selection, and wound location/characteristics.',explanation:'These are the factors listed in the source chapter.'}},
 {id:'properties',title:'Suture properties and handling',kind:'comparison',estimatedMinutes:9,content:'Knot security is the force needed to make a knot slip. Braided sutures generally have better knot security than monofilaments. Elasticity is the tendency to return to original length after stretching; this can help accommodate postoperative swelling. Memory is the tendency to return to the original shape; greater memory means less pliability, more difficult handling and lower knot security. Fluid absorption is the amount retained; capillarity is fluid movement along the suture and correlates with bacterial adhesion and infection.',table:{headers:['Property','Meaning / implication'],rows:[['Knot security','Resistance to knot slippage; generally higher with braided materials'],['Elasticity','Returns to original length after stretch; useful with swelling'],['Memory','Returns to original shape; more memory means less pliable and harder to handle'],['Fluid absorption','Amount of fluid retained by the suture'],['Capillarity','Fluid travels along suture; associated with bacterial adherence']]},checkpoint:{question:'How does high memory affect handling and knot security?',expectedAnswer:'It makes the suture less pliable and harder to handle, with less knot security.',explanation:'The chapter distinguishes memory from elasticity.'}},
 {id:'absorbable',title:'Absorbable suture materials',kind:'comparison',estimatedMinutes:10,content:'The source tables compare absorbable materials by composition, time to 50% strength, configuration, reactivity and memory. Gut has relatively high reactivity and unpredictable/rapid strength loss. Vicryl (polyglactin 910) is braided; Vicryl Rapide loses strength rapidly (about 5 days to 50% strength). Monocryl (poliglecaprone 25) is a low-reactivity monofilament used for buried skin closure. PDS (polydioxanone) is a low-reactivity monofilament retaining 50% strength for about 4 weeks and is used when longer support is needed. Dexon (polyglycolic acid) is unusual in being available in braided or monofilament forms.',table:{headers:['Material','Source-described features'],rows:[['Vicryl','Braided; 50% strength at about 2–3 weeks'],['Vicryl Rapide','Braided; 50% strength at about 5 days'],['Monocryl','Monofilament; 50% strength at about 7–10 days; buried skin closure'],['PDS','Monofilament; 50% strength at about 4 weeks; longer support'],['Dexon','Polyglycolic acid; braided or monofilament versions'],['Plain / chromic gut','High reactivity; plain 5–7 days, chromic 10–14 days to 50% strength']]},checkpoint:{question:'Which listed absorbable material is a monofilament that retains 50% strength for approximately four weeks?',expectedAnswer:'Polydioxanone (PDS).',explanation:'This is the source table value.'}},
 {id:'nonabsorbable',title:'Nonabsorbable materials and contamination',kind:'comparison',estimatedMinutes:8,content:'Nylon is commonly a monofilament with low reactivity and is used for external skin closure, including head and neck. Polypropylene is a permanent monofilament with low reactivity. Polyester is a braided synthetic with moderate reactivity and may be coated or uncoated; it is used for tendon or ligament repair and may be used for SMAS fixation. Silk is braided and loses strength over time despite being classified as nonabsorbable. In wounds at high risk of infection, the Q&A Companion favours monofilament over braided alternatives because bacteria are less likely to adhere.',bullets:['Monofilament: lower capillarity and bacterial adherence in the source discussion.','Braided materials generally provide better knot security.','Polyester: braided synthetic; coated and uncoated forms.'],checkpoint:{question:'For a debrided bite wound at high risk of infection, which configuration is generally preferred in the source discussion?',expectedAnswer:'A monofilament suture.',explanation:'The Q&A Companion describes lower bacterial adherence compared with braided alternatives.'}},
 {id:'needle',title:'Needle points and tissue selection',kind:'anatomy',estimatedMinutes:9,content:'The source describes five main needle types. Standard cutting needles have the cutting edge on the inner curve and may cheese-wire through tissue under tension. Reverse cutting needles place the cutting edge on the outer curve and are less likely to cut through. Side-cutting (spatula) needles are used in skin, cornea and microsurgery. Taper-point needles have a sharp tip without a cutting edge; tissue spreads around the needle, making them a standard choice for tendon and deep tissue closure. Blunt-tip needles are used for intra-abdominal surgery and some high-risk patients.',table:{headers:['Needle','Source-described use / feature'],rows:[['Standard cutting','Skin; cutting edge on inner curve'],['Reverse cutting','Skin, oral/nasal mucosa, ophthalmic surgery, fascia, tendon/ligament, pharynx, cartilage; cutting edge outer curve'],['Side-cutting / spatula','Skin, cornea and microsurgery'],['Taper point','Abdominal organs, myocardium, peritoneum, dura, fascia, subcutaneous tissue, tendon repair'],['Blunt tip','Liver, kidney, gynaecologic/obstetric surgery and some high-risk patients']]},checkpoint:{question:'Which needle point is the standard choice for tendon repair in the source?',expectedAnswer:'Taper-point (round-bodied) needle.',explanation:'It spreads tissue rather than cutting through tendon fibres.'}},
 {id:'geometry',title:'Needle geometry and USP sizing',kind:'text',estimatedMinutes:6,content:'A curved needle has a point, swage, body, radius, diameter, needle length and chord length. Needle length is measured along the curved body from swage to point. Chord length is the direct shortest distance between swage and point, so it is shorter than needle length. The source describes curvature from one-quarter to five-eighths circle, with three-eighths most common in plastic surgery; chord length varies with curvature and is greatest with a half-circle needle. USP #-0 values refer to breaking-strength rating, not a direct diameter measurement. As the #-0 number increases, diameter and breaking strength decrease for a given suture type.',bullets:['Chord length is a straight-line distance; needle length follows the curve.','Three-eighths circle is the most common curvature described for plastic surgery.','USP sizing is a breaking-strength rating, not a direct diameter measurement.'],checkpoint:{question:'What is chord length?',expectedAnswer:'The shortest direct distance between the needle point and the swage.',explanation:'It is shorter than the needle length in a curved needle.'}},
 {id:'special',title:'Microsutures and closure adjuncts',kind:'clinical-pearl',estimatedMinutes:8,content:'The Q&A Companion describes microsurgical sutures as commonly permanent monofilaments such as nylon and polypropylene. Suture size should match the vessel or structure: the source gives 8-0 nylon as satisfactory for radial artery repair and 10-0 as more appropriate for an adult digital vessel. Confirm needle size rather than assuming it changes uniformly with suture calibre. Closure adjuncts in the parent chapter include barbed and mesh sutures. Mesh suture distributes force over a broader area and is described for high-tension internal closure; barbed sutures may reduce operating time and suture bulk in selected closures. Apply these options according to the actual indication and evidence, not as universal replacements for conventional sutures.',bullets:['Radial artery example: 8-0 nylon in the Q&A Companion.','Adult digital vessel example: 10-0 is usually appropriate.','Mesh suture distributes force over a broader area.'],checkpoint:{question:'According to the Q&A Companion examples, which suture size is satisfactory for radial artery repair?',expectedAnswer:'8-0 nylon.',explanation:'The source contrasts this with 10-0, usually more appropriate for an adult digital vessel.'}}
 ],
 knowledgeCheck:[
 {id:'sn-q1',type:'single-best-answer',sourceId:'essentials-2022-ch3',sourceTopic:'properties',difficulty:'core',reviewStatus:'content-inspected',prompt:'A wound is expected to develop postoperative oedema. Which suture property allows the material to stretch and then return towards its original length?',options:['Memory','Elasticity','Capillarity','Fluid absorption'],correctIndex:1,answer:'Elasticity.',explanation:'Elasticity is the tendency to return to original length after stretching.'},
 {id:'sn-q2',type:'single-best-answer',sourceId:'essentials-2022-ch3',sourceTopic:'properties',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which suture configuration generally provides greater knot security?',options:['Monofilament','Braided','Both are always identical','Configuration does not affect knot security'],correctIndex:1,answer:'Braided.',explanation:'The source states braided sutures generally have better knot security than monofilaments.'},
 {id:'sn-q3',type:'single-best-answer',sourceId:'essentials-2022-ch3',sourceTopic:'capillarity',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Why may a braided suture be less desirable in a wound with a high infection risk?',options:['It has no tensile strength','Its capillarity and surface structure may favour bacterial adherence','It cannot be tied securely','It is always absorbable'],correctIndex:1,answer:'Its capillarity and surface structure may favour bacterial adherence.',explanation:'This is the source rationale for preferring monofilament in high-risk contaminated wounds.'},
 {id:'sn-q4',type:'single-best-answer',sourceId:'essentials-qa-2023-ch3',sourceTopic:'USP-size',difficulty:'core',reviewStatus:'content-inspected',prompt:'What does the 3-0 designation represent in a USP-rated nylon suture?',options:['A direct measurement of diameter','The USP breaking-strength rating','The needle curvature','The length of the suture'],correctIndex:1,answer:'The USP breaking-strength rating.',explanation:'The source cautions that #-0 values are not direct diameter measurements.'},
 {id:'sn-q5',type:'single-best-answer',sourceId:'essentials-qa-2023-ch3',sourceTopic:'needle-point',difficulty:'core',reviewStatus:'content-inspected',prompt:'Which needle point is preferred for tendon repair to reduce cutting through tendon fibres?',options:['Standard cutting','Taper point','Blunt tip','Side-cutting spatula'],correctIndex:1,answer:'Taper point.',explanation:'A taper needle spreads tissue rather than cutting it.'},
 {id:'sn-q6',type:'single-best-answer',sourceId:'essentials-qa-2023-ch3',sourceTopic:'needle-geometry',difficulty:'core',reviewStatus:'content-inspected',prompt:'When measuring a curved needle, what is the chord length?',options:['The distance along the curved needle body','The needle diameter','The shortest direct distance from point to swage','The radius of curvature'],correctIndex:2,answer:'The shortest direct distance from point to swage.',explanation:'Needle length follows the curve; chord length is the direct distance.'},
 {id:'sn-q7',type:'single-best-answer',sourceId:'essentials-qa-2023-ch3',sourceTopic:'absorbable-material',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which absorbable suture is available in both braided and monofilament forms in the source comparison?',options:['Vicryl','Monocryl','Dexon','PDS'],correctIndex:2,answer:'Dexon.',explanation:'The Q&A Companion identifies polyglycolic acid (Dexon) as unusual in having both configurations.'},
 {id:'sn-q8',type:'single-best-answer',sourceId:'essentials-qa-2023-ch3',sourceTopic:'microsurgery',difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which suture size does the source use as an example for satisfactory radial artery repair?',options:['10-0 nylon','8-0 nylon','6-0 silk','4-0 polypropylene'],correctIndex:1,answer:'8-0 nylon.',explanation:'The Q&A Companion gives 8-0 nylon for radial artery repair and 10-0 for adult digital vessels.'}
 ],
 caseLinks:[],oralChallenge:'You are repairing a flexor tendon and closing a contaminated facial laceration. Explain your choice of needle point and suture material for each task. Then describe the properties of elasticity, memory, knot security and capillarity in simple clinical terms.',
 version:'0.1.0'
};
