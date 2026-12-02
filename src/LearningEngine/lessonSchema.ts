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
    {"id":"wh-q15","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"chemotherapy-timing","weakPointTags":["chemotherapy","timing"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"After direct closure of a soft-tissue wound, when does the Q&A Companion suggest starting chemotherapy to avoid detrimental effects on early healing?","options":["Within 24 hours","After 14 days","Only after 3 months","Timing has no relevance"],"correctIndex":1,"answer":"After about 10–14 days, when clinically appropriate.","explanation":"The Q&A Companion states that chemotherapy is unlikely to significantly affect wound healing when delayed for 10–14 days after wound closure. This is a source-specific teaching point, not a universal instruction: wound status, regimen, cancer urgency and the oncology team’s plan must guide an individual decision."},
    {"id":"wh-q16","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"biofilm","weakPointTags":["biofilm","implant-infection"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which statement best describes a property of an implant-associated biofilm?","options":["It is always visible on routine imaging","It reliably responds to systemic antibiotics alone","It can evade the host immune response","It forms only in sterile tissue"],"correctIndex":2,"answer":"It can evade host immunity and recur after treatment.","explanation":"Biofilms are difficult to detect and treat, may resist systemic antimicrobials, and can recur after debridement."},
    {"id":"wh-q17","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"abnormal-scarring","weakPointTags":["keloid","hypertrophic-scar"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"A raised scar progressively extends onto skin beyond the original injury. Which diagnosis best fits this behavior?","options":["Hypertrophic scar","Keloid","Atrophic scar","Widened mature scar"],"correctIndex":1,"answer":"Keloid.","explanation":"Extension beyond the original wound boundary is the defining clinical distinction from a hypertrophic scar."},
    {"id":"wh-q18","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"keloid-treatment","weakPointTags":["keloid","recurrence","multimodal-treatment"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"For an auricular keloid, which general treatment approach is recommended to reduce recurrence?","options":["Excision alone in every case","Combination or multimodal treatment","Observation only regardless of symptoms","Immediate silicone before epithelialization"],"correctIndex":1,"answer":"Combination or multimodality treatment.","explanation":"The Q&A Companion states that recurrence is high with many individual treatments and that combination or multimodality therapy is generally accepted as best practice. It gives examples including steroid injection with excision/debulking, silicone or pressure, and selected excision with radiotherapy."},
    {"id":"wh-q19","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"failure-to-heal","weakPointTags":["hypoxia","perfusion","chronic-wound"],"difficulty":"foundational","reviewStatus":"content-inspected","prompt":"According to the Q&A Companion, what is the single most common reason for a wound not to heal?","options":["Tissue hypoxia","A moist wound environment","Mild sensory loss alone","Normal collagen turnover"],"correctIndex":0,"answer":"Tissue hypoxia.","explanation":"Poor oxygen delivery can result from inadequate perfusion, smoking, prior injury, radiation, or other causes and impairs repair."},
    {"id":"wh-q20","type":"single-best-answer","sourceId":"essentials-qa-2023-ch1","sourceTopic":"smoking-impact","weakPointTags":["smoking","oxygenation","collagen-synthesis"],"difficulty":"advanced","reviewStatus":"content-inspected","prompt":"Which combination best summarizes the effects of smoking on wound healing described in the Q&A Companion?","options":["Improved tissue oxygenation and accelerated collagen deposition","Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity","Increased angiogenesis without cellular effects","No measurable effect after a single exposure"],"correctIndex":1,"answer":"Reduced tissue oxygenation with attenuation of inflammatory and proliferative activity.","explanation":"Smoking is associated with reduced tissue oxygenation and impaired healing; cessation before surgery can reverse some, but not all, effects."}
  ],
  caseLinks: [],
  oralChallenge: 'Explain wound healing and discuss factors that may impair it.',
  version: '0.1.0',
};
