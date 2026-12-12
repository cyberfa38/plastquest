// CI refresh: validate Perineal Reconstruction source mapping.
// CI refresh: validate Posterior Trunk Reconstruction source mapping.
// CI refresh: validate Chest Wall Reconstruction source mapping.
// CI refresh: validate Breast Assessment mapping against Janis Chapter 56 and Q&A Companion Chapter 56; Chapter 49 is anatomical prerequisite/context only.
// CI refresh: validate Nipple-Areolar Reconstruction source mapping.
// CI refresh: validate current Secondary Breast Reconstruction source mapping.
// CI refresh: validate current Gynecomastia source mapping.
// CI refresh: validate the current curriculum source crosswalk.
/**
 * PLASTQUEST source crosswalk and curriculum registry.
 * Mapping fields intentionally remain "unmapped" until checked against the actual
 * Essentials of Plastic Surgery edition and UEMS 2024 curriculum documents.
 */
export type SourceMappingStatus = 'unmapped' | 'source-mapped' | 'reviewed' | 'learning-ready';
export type CurriculumSource = {
  sourceId: 'essentials' | 'uems-2024' | 'case-bank' | 'guideline' | 'external-review' | 'pearls-2016' | 'case-review-2014';
  title: string;
  editionOrVersion?: string;
  chapter?: string;
  section?: string;
  pages?: string;
  url?: string;
  verified: boolean;
  note?: string;
};
export type CurriculumNode = {
  id: string;
  domain: string;
  part: string;
  topic: string;
  objectives: string[];
  prerequisites: string[];
  sourceStatus: SourceMappingStatus;
  sources: CurriculumSource[];
  uemsCompetencies: string[];
  contentChecklist: {
    coreKnowledge: boolean;
    anatomy: boolean;
    assessmentAndClassification: boolean;
    principlesAndOptions: boolean;
    operativePrinciples: boolean;
    complications: boolean;
    outcomesAndFollowUp: boolean;
    case: boolean;
    recall: boolean;
    oralPresentation: boolean;
    examinerDefence: boolean;
    spacedReview: boolean;
  };
};

// Essentials-first topic registry. Book parts are the navigation spine;
// Trauma & Emergency is a cross-cutting clinical pathway, not a book part.
const topicSeed: { domain: string; part: string; topics: string[] }[] = [
 {domain:'Foundations',part:'Part I — Foundations',topics:['Wound healing','Complex wound management','Sutures and needles','Basics of flaps','Perforator flaps','Tissue expansion','Vascularized composite allografts and transplant immunology','Microsurgery','Biomaterials','Negative Pressure Wound Therapy','Lasers','Anesthesia','Pain management in plastic surgery','Photography','Complication prevention','Reconstructive ladder']},
 {domain:'Skin & Soft Tissue',part:'Part II — Skin & Soft Tissue',topics:['Skin anatomy','Wound closure','Scar management','Skin grafting','Benign and Premalignant Skin Lesions','Melanoma','Non-melanoma skin cancer','Burns','Vascular anomalies','Congenital melanocytic nevi','Soft-tissue sarcoma','DFSP','Margins and reconstruction']},
 {domain:'Head & Neck',part:'Part III — Head & Neck',topics:['Head and neck embryology','Surgical treatment of migraine headaches','Craniosynostosis','Craniofacial clefts','Distraction osteogenesis','Cleft lip','Cleft palate','Velopharyngeal dysfunction','Pierre Robin sequence','Microtia','Prominent ear','Facial trauma','Facial soft-tissue trauma','Facial fractures','Mandibular fractures','Basic oral surgery','Nasal reconstruction','Eyelid reconstruction','Ear reconstruction','Lip reconstruction','Mandibular reconstruction','Pharyngeal and oesophageal reconstruction','Facial reanimation','Nasal trauma','Principles of head and neck cancer: staging and management','Scalp and calvarial reconstruction','Cheek reconstruction','Face transplantation']},
 {domain:'Breast',part:'Part IV — Breast',topics:['Breast anatomy and embryology','Congenital breast deformities','Breast assessment','Breast augmentation','Mastopexy','Augmentation-mastopexy','Breast reduction','Gynecomastia','Breast cancer','Autologous reconstruction','Implant reconstruction','Secondary reconstruction','Nipple-areola reconstruction','Oncoplastic techniques']},
 {domain:'Trunk & Lower Extremity',part:'Part V — Trunk & Lower Extremity',topics:['Chest wall reconstruction','Abdominal wall reconstruction','Posterior trunk reconstruction','Perineal reconstruction','Genitourinary reconstruction','Pressure sores','Lower extremity reconstruction','Foot ulcers','Lymphedema']},
 {domain:'Hand Surgery',part:'Part VI — Hand, Wrist & Upper Extremity',topics:['Hand anatomy and biomechanics','Basic hand examination','Congenital hand anomalies','Carpal fractures','Carpal instability and dislocations','Distal radius fractures','Metacarpal and phalangeal fractures','Fingertip and nail-bed injuries','Flexor tendon injuries','Extensor tendon injuries','Peripheral nerve reconstruction','Nerve transfers','Brachial plexus','Hand and finger amputations','Replantation','Hand transplantation','Targeted muscle reinnervation','Hand rehabilitation','Thumb reconstruction','Soft-tissue coverage of the hand and upper extremity','Dupuytren disease','Compression neuropathies','Tendon transfers','Hand infections','Benign and malignant masses of the hand','Rheumatoid arthritis of the hand','Osteoarthritis of the hand','Upper-extremity vascular disorders']},
 {domain:'Aesthetic',part:'Part VII — Aesthetic Surgery',topics:['Aesthetic facial anatomy','Facial analysis','Skin care','Neurotoxins','Soft-tissue fillers','Chemical peels','Rhinoplasty','Secondary Rhinoplasty','Brow Lift','Blepharoplasty','Blepharoptosis','Face Lift','Neck Lift','Perioral rejuvenation','Genioplasty','Fat grafting','Hair transplantation','Otoplasty','Liposuction','Brachioplasty','Abdominoplasty','Medial thigh lift','Body contouring after massive weight loss','Buttock augmentation','Male aesthetic plastic surgery','Female aesthetic genital surgery','Gender affirmation surgery','Noninvasive body contouring']},
 {domain:'Trauma',part:'Cross-cutting — Trauma & Emergency',topics:['Initial assessment and resuscitation','Soft-tissue trauma','Open fractures and orthoplastic care','Mangled extremity and salvage decisions','Vascular injury','Facial soft-tissue trauma','Nasal and ear trauma','Eyelid and ocular emergencies','Hand trauma','Compartment syndrome','Crush and degloving','Tetanus and rabies considerations']},
];
const emptyChecklist = {
  coreKnowledge: false, anatomy: false, assessmentAndClassification: false,
  principlesAndOptions: false, operativePrinciples: false, complications: false,
  outcomesAndFollowUp: false, case: false, recall: false,
  oralPresentation: false, examinerDefence: false, spacedReview: false,
};

export const curriculumRegistry: CurriculumNode[] = topicSeed.flatMap(({domain, part, topics}) =>
  topics.map((topic) => ({
    id: domain.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '--' + topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    domain,
    part,
    topic,
    objectives: [],
    prerequisites: [],
    sourceStatus: 'unmapped' as const,
    sources: [],
    uemsCompetencies: [],
    contentChecklist: { ...emptyChecklist },
  }))
);

export const sourceMappingStatusOrder: SourceMappingStatus[] = [
  'unmapped', 'source-mapped', 'reviewed', 'learning-ready',
];

export function getCurriculumNode(domain: string, topic: string): CurriculumNode | undefined {
  return curriculumRegistry.find((node) => node.domain === domain && node.topic === topic);
}

export function getCurriculumCoverage() {
  const total = curriculumRegistry.length;
  const counts = sourceMappingStatusOrder.reduce((acc, status) => {
    acc[status] = curriculumRegistry.filter((node) => node.sourceStatus === status).length;
    return acc;
  }, {} as Record<SourceMappingStatus, number>);
  return { total, counts, mapped: total - counts.unmapped, learningReady: counts['learning-ready'] };
}

export function isLearningReady(node: CurriculumNode): boolean {
  return node.sourceStatus === 'learning-ready'
    && node.sources.some((source) => source.sourceId === 'essentials' && source.verified)
    && Object.values(node.contentChecklist).every(Boolean);
}


// Complex wound management: directly inspected Janis Chapter 2 source mapping.
const complexWoundNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Complex wound management');
if (complexWoundNode) {
  complexWoundNode.sourceStatus = 'source-mapped';
  complexWoundNode.objectives = [
    'Perform a structured patient and wound assessment',
    'Select laboratory, imaging and vascular investigations',
    'Prepare the wound bed and plan debridement',
    'Recognise indications and contraindications for NPWT',
    'Build a patient-specific reconstructive plan and monitoring strategy',
  ];
  complexWoundNode.prerequisites = ['Wound healing', 'Basic skin and soft-tissue anatomy'];
  complexWoundNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'pp. 12–20', verified: true, note: 'Directly inspected for systematic assessment, examination, wound evaluation, investigations, vascular testing, wound-bed preparation and reconstruction planning.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'pp. 13–19', verified: true, note: 'Directly inspected for NPWT, methylene-blue-assisted debridement, osteoradionecrosis and skin substitute questions.' },
  ];
}

// Basics of Flaps: chapter mapping and UEMS competency statements directly inspected.
// The node remains source-mapped; this is not independent clinical approval.
const basicsOfFlapsNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Basics of flaps');
if (basicsOfFlapsNode) {
  basicsOfFlapsNode.sourceStatus = 'source-mapped';
  basicsOfFlapsNode.objectives = [
    'Explain cutaneous vascular plexuses, angiosomes and choke vessels',
    'Classify flaps by vascular supply, perforator anatomy, tissue composition and movement',
    'Compare the indications, advantages and limitations of local, regional and free flaps',
    'Explain flap physiology, surgical delay and factors influencing survival',
    'Recognise arterial insufficiency and venous congestion and outline postoperative monitoring',
    'Select a flap using defect requirements, patient factors, donor-site morbidity and reconstructive goals',
  ];
  basicsOfFlapsNode.prerequisites = ['Wound healing', 'Complex wound management', 'Sutures and needles'];
  basicsOfFlapsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 4: Basics of Flaps', pages: 'pp. 33–55', verified: true, note: 'Directly inspected for cutaneous circulation, angiosomes, vascular and tissue classification, local flap design, flap physiology, delay, selection, survival and monitoring.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 4: Basics of Flaps', pages: 'pp. 29–45', verified: true, note: 'Directly inspected for vascular classification, perforator and venous flaps, Mathes–Nahai, flap selection, Z-plasty, physiology, delay, antithrombotic strategy and monitoring.' },
    { sourceId: 'uems-2024', title: 'UEMS 2024.31 Revised ETR: Plastic, Reconstructive and Aesthetic Surgery', chapter: 'Reconstructive techniques for skin and soft tissue surgery; techniques for reconstruction of the head and neck', pages: 'pp. 104–105, 134–135', verified: true, note: 'Directly inspected for flap classification, perforator and angiosome anatomy, local/regional/free flap selection, donor-site considerations, factors affecting outcome and postoperative monitoring.' },
  ];
  basicsOfFlapsNode.uemsCompetencies = [];
}

// Wound closure: directly inspected source mapping; full lesson is content-inspected, not clinically approved.
const woundClosureNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Wound closure');
if (woundClosureNode) {
  woundClosureNode.sourceStatus = 'source-mapped';
  woundClosureNode.objectives = [
    'Assess wound contamination, foreign material, tissue viability and patient-specific factors',
    'Select primary, delayed primary or secondary closure',
    'Apply layered closure, tension control and skin eversion principles',
    'Select suture patterns, staples, tissue adhesives and strips',
    'Prepare the wound bed with appropriate debridement and irrigation',
  ];
  woundClosureNode.prerequisites = ['Wound healing', 'Sutures and needles', 'Basic skin anatomy'];
  woundClosureNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
  woundClosureNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery: Wound Closure', pages: 'pp. 225–237', verified: true, note: 'Directly inspected in the uploaded source: wound assessment, debridement, irrigation, closure principles, suture materials and techniques, staples, adhesives, complications and key points.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pages: 'pp. 158–167', verified: true, note: 'Directly inspected for source-aligned question and explanation coverage; source mapping is not formal clinical approval.' },
  ];
}

// Scar management: directly inspected chapter mapping; lesson is source-inspected, not clinically approved.
const scarManagementNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Scar management');
if (scarManagementNode) {
  scarManagementNode.sourceStatus = 'source-mapped';
  scarManagementNode.objectives = [
    'Differentiate hypertrophic scars from keloids clinically and histologically',
    'Assess scar quality using VSS and POSAS',
    'Select prevention and treatment options for problematic scars',
    'Discuss multimodal keloid treatment and recurrence risk',
  ];
  scarManagementNode.prerequisites = ['Wound healing', 'Wound closure', 'Skin anatomy'];
  scarManagementNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, recall: true };
  scarManagementNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 18: Scars and Scar Management', pages: 'pp. 238–245', verified: true, note: 'Directly inspected for scar biology, assessment scales, prevention, topical and injectable therapies, lasers, massage, photoprotection and keloid treatment.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 18: Scars and Scar Management', pages: 'pp. 168–174', verified: true, note: 'Directly inspected for POSAS, scar massage, photoprotection, pressure therapy and keloid multimodality treatment.' },
  ];
}


 
// Skin grafting: chapter and page mapping directly inspected; lesson remains source-inspected, not clinically approved.
const skinGraftingNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Skin grafting');
if (skinGraftingNode) {
  skinGraftingNode.sourceStatus = 'source-mapped';
  skinGraftingNode.objectives = [
    'Classify grafts by tissue composition and donor relationship',
    'Select STSG or FTSG for a clinical defect',
    'Assess recipient-bed suitability and contraindications',
    'Explain graft adherence and revascularisation in sequence',
    'Plan harvest, fixation, dressings and donor-site care',
    'Recognise causes of graft failure',
  ];
  skinGraftingNode.prerequisites = ['Skin anatomy', 'Wound healing', 'Wound closure'];
  skinGraftingNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
  skinGraftingNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 19: Skin Grafting', pages: 'pp. 246–253', verified: true, note: 'Directly inspected for graft classification, indications and contraindications, graft take, STSG/FTSG selection, contraction, harvest, meshing, dressings, donor-site care and graft failure.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 19: Skin Grafting', pages: 'pp. 175–179', verified: true, note: 'Directly inspected for recipient-bed suitability, graft take sequence, postoperative immobilisation, meshing, donor sites and graft selection.' },
  ];
}

// Benign and premalignant skin lesions: Chapter 20 mapping and UEMS skin competencies inspected.
// This lesson is source-inspected, not independently clinically approved.
const benignPremalignantSkinNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Benign and Premalignant Skin Lesions');
if (benignPremalignantSkinNode) {
  benignPremalignantSkinNode.sourceStatus = 'source-mapped';
  benignPremalignantSkinNode.objectives = [
    'Assess benign and suspicious skin lesions using a structured history and examination',
    'Recognise common melanocytic naevi and benign pigmented mimics',
    'Differentiate common benign cutaneous and subcutaneous lesions',
    'Recognise actinic keratosis, Bowen disease and other lesions with malignant potential',
    'Select appropriate diagnostic biopsy and avoid destructive treatment before diagnosis',
    'Plan safe treatment, histopathology review and follow-up',
  ];
  benignPremalignantSkinNode.prerequisites = ['Skin anatomy', 'Wound healing', 'Wound closure'];
  benignPremalignantSkinNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
  benignPremalignantSkinNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma — benign pigmented mimics and premalignant lesions', pages: 'pp. 255–265', verified: true, note: 'Directly inspected for benign pigmented lesions, melanocytic naevus patterns, actinic keratosis, Bowen disease, keratoacanthoma and diagnostic cautions.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 181–192', verified: true, note: 'Inspected for chapter-aligned premalignant lesion and diagnostic reasoning coverage; learner-facing questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery — Basic Sciences and Skin Assessment', pages: 'pp. 127–128', verified: true, note: 'Inspected for benign pigmented and non-pigmented lesions, cysts, lipomas, dermatofibroma, pilomatrixoma, pyogenic granuloma, premalignant lesions and biopsy competencies.' },
  ];
}

// Pilot metadata: the uploaded Janis Essentials of Plastic Surgery, 3rd ed. (2022),
// has been directly inspected and chapter/page mapping is verified for this pilot.
// UEMS competency mapping remains pending.
// Reconstructive ladder: directly inspected Janis Chapters 2 and 4 and Q&A Chapter 2.
const reconstructivePilot = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Reconstructive ladder');
if (reconstructivePilot) {
  reconstructivePilot.sourceStatus = 'reviewed';
  reconstructivePilot.objectives = [
    'Analyse the defect after debridement and define the required tissue components',
    'Explain the traditional and modified reconstructive ladder',
    'Distinguish the ladder, elevator, triangle and matrix',
    'Select reconstruction using patient, local, flap and donor-site factors',
    'Defend a patient-centred reconstructive plan',
  ];
  reconstructivePilot.prerequisites = ['Wound healing', 'Complex wound management', 'Basics of flaps'];
  reconstructivePilot.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'pp. 16–18', verified: true, note: 'Directly inspected for the traditional and modified ladder, reconstructive triangle, elevator, matrix and dermal matrices.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 4: Basics of Flaps', pages: 'pp. 47–49', verified: true, note: 'Directly inspected for defect analysis, patient/local/flap factors and the updated reconstructive options.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'p. 17', verified: true, note: 'Directly inspected for assessment of the original ladder limitation and the reconstructive elevator.' },
  ];
  reconstructivePilot.uemsCompetencies = [];
  reconstructivePilot.contentChecklist = { ...emptyChecklist, coreKnowledge: true, principlesAndOptions: true, assessmentAndClassification: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}

// Peripheral nerve injuries — Janis Chapter 94 and UEMS Hand Surgery competencies.
const peripheralNerveNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Peripheral nerve injuries');
if (peripheralNerveNode) {
 peripheralNerveNode.sourceStatus = 'reviewed';
 peripheralNerveNode.objectives = [
  'Describe peripheral nerve microanatomy, blood supply and anomalous nerve communications',
  'Classify injuries using Seddon, Sunderland and Mackinnon–Dellon systems and relate structure to prognosis',
  'Perform and document a systematic motor and sensory examination, including autonomous zones and sensory grading',
  'Select imaging and electrodiagnostic investigations and explain their timing limitations',
  'Decide when to explore open and closed injuries and select primary or delayed repair',
  'Explain tension-free epineurial or fascicular repair and choose an appropriate nerve-gap strategy',
  'Plan postoperative protection, rehabilitation, sensory re-education and objective follow-up',
  'Recognise neuroma and persistent deficit and select appropriate secondary procedures',
 ];
 peripheralNerveNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Flexor tendon injuries','Extensor tendon injuries'];
 peripheralNerveNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 94: Nerve Injuries',pages:'pp. 1303–1315',verified:true,note:'Inspected nerve microanatomy, anomalous communications, Wallerian degeneration, Seddon/Sunderland classification, denervation, clinical examination, sensory grading, electrodiagnostic timing, exploration, repair, grafting, rehabilitation, neuroma and secondary procedures.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 94: Nerve Injuries',pages:'pp. 823–830',verified:true,note:'Inspected the nerve injury question set and explanatory answers covering anatomy, classification, sensory testing, primary repair, nerve gaps, repair technique and outcome assessment. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'PRAS Syllabus — Hand Surgery',pages:'pp. 84–87',verified:true,note:'Mapped the Hand Surgery competency framework for assessment, management, reconstruction and rehabilitation of peripheral nerve injuries; detailed operative techniques are mapped to Janis Chapter 94.'},
 ];
 peripheralNerveNode.uemsCompetencies = [
  'BASIC: recognise peripheral nerve injury, document motor and sensory deficit, assess associated injury and initiate appropriate management',
  'INTERMEDIATE: select investigations and plan repair or reconstruction with microsurgical and rehabilitation principles',
  'ADVANCED: manage complex nerve injury, interpret recovery and plan secondary functional reconstruction within a multidisciplinary pathway',
 ];
 peripheralNerveNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Brachial plexus — Janis Chapter 93, Q&A Chapter 93 and UEMS nerve-related competencies.
const brachialPlexusNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Brachial plexus');
if (brachialPlexusNode) {
 brachialPlexusNode.sourceStatus = 'reviewed';
 brachialPlexusNode.objectives = [
  'Map roots, trunks, divisions, cords and terminal branches and identify clinically important proximal branches',
  'Localise adult traumatic plexus injuries from motor, sensory and associated root-level findings',
  'Distinguish preganglionic root avulsion from postganglionic rupture using SNAPs, examination and imaging',
  'Select and interpret electrodiagnostic tests and imaging with appropriate timing',
  'Classify obstetric brachial plexus palsy and assess recovery with age-appropriate clinical scales',
  'Choose observation, exploration, neurolysis, grafting or neurotisation according to lesion pattern and timing',
  'Plan functional priorities and secondary shoulder, tendon, muscle and joint reconstruction',
 ];
 brachialPlexusNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Peripheral nerve injuries','Peripheral nerve reconstruction','Nerve transfers'];
 brachialPlexusNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 93: Brachial Plexus',pages:'pp. 1287–1302',verified:true,note:'Inspected plexus anatomy, root and trunk patterns, preganglionic versus postganglionic injury, clinical examination, MRC grading, electrodiagnostics, imaging, obstetric palsy, Narakas classification, timing, reconstruction, functional priorities, secondary shoulder deformity and outcomes.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 93: Brachial Plexus',pages:'pp. 812–822',verified:true,note:'Inspected clinical questions and explanations on anatomy, proximal branches, root avulsion, examination, obstetric palsy, shoulder management, adult injury mechanisms, investigations, reconstruction and functional priorities. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Nerve and Nerve-related Disorders; Microsurgical Repair of the Nerves',pages:'pp. 91–92, 122–123',verified:true,note:'Mapped BASIC topographic anatomy and clinical assessment including brachial plexus; INTERMEDIATE injury mechanisms, patterns and treatment options; ADVANCED assessment of adult and obstetric plexus injury, acute and interval treatment, plexus exploration, nerve grafting and neurotisation.'},
 ];
 brachialPlexusNode.uemsCompetencies = [
  'BASIC: demonstrate topographic anatomy of the peripheral nerves including the brachial plexus; clinically assess nerve-related disorders including brachial plexus; select specialist imaging such as electrophysiological investigation and ultrasound',
  'INTERMEDIATE: understand mechanisms and patterns of brachial plexus injury and treatment options; apply clinical assessment and management algorithms',
  'ADVANCED: clinically assess adult and obstetric brachial plexus injury including acute and interval treatment; manage brachial plexus exploration, nerve grafting and neurotisation',
 ];
 brachialPlexusNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Targeted muscle reinnervation — Janis Chapter 87 and relevant UEMS competencies.
const targetedMuscleReinnervationNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Targeted muscle reinnervation');
if (targetedMuscleReinnervationNode) {
 targetedMuscleReinnervationNode.sourceStatus = 'reviewed';
 targetedMuscleReinnervationNode.objectives = [
  'Explain the rationale of targeted muscle reinnervation and its role in myoelectric prosthetic control and neuroma-related pain',
  'Distinguish primary TMR at amputation from secondary TMR for established symptomatic neuroma',
  'Assess residual-limb pain using history, examination, Tinel sign, ultrasound and diagnostic local anaesthetic block',
  'Select donor nerves and recipient motor targets according to the amputation level',
  'Describe motor-branch identification, denervation and tension-free end-to-end epineurial coaptation',
  'Counsel patients about pain outcomes, phantom limb sensation, prosthetic use and multidisciplinary rehabilitation',
 ];
 targetedMuscleReinnervationNode.prerequisites = ['Peripheral nerve injuries','Peripheral nerve reconstruction','Nerve transfers','Brachial plexus'];
 targetedMuscleReinnervationNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 87: Targeted Muscle Reinnervation',pages:'pp. 1209–1215',verified:true,note:'Inspected rationale, anatomy and amputation levels, primary and secondary indications, contraindications, preoperative assessment, ultrasound and diagnostic block, operative technique, donor-to-target combinations for below-knee, above-knee, forequarter, transhumeral and transradial amputation, postoperative care and outcomes.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 87: Targeted Muscle Reinnervation',pages:'pp. 766–770',verified:true,note:'Inspected clinical questions and explanations on indications, preoperative block, operative technique, outcomes and below-knee target selection. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Nerve and Nerve-related Disorders; Lower Limb Assessment and Primary Management; Microsurgical Repair of the Nerves',pages:'pp. 14–15, 91–92, 122–123',verified:true,note:'Mapped relevant competencies in nerve-related pain, nerve reconstruction/neurotisation, amputation care, specialist assessment, ultrasound, functional rehabilitation and multidisciplinary management. TMR is not named as a separate UEMS procedure.'},
 ];
 targetedMuscleReinnervationNode.uemsCompetencies = [
  'BASIC: assess nerve-related disorders and select relevant specialist imaging, including ultrasound',
  'INTERMEDIATE: apply clinical assessment and management principles to neuropathic pain and nerve-related conditions',
  'ADVANCED: understand nerve reconstruction and neurotisation principles and integrate them into functional reconstruction',
  'CROSS-CUTTING: contribute to multidisciplinary amputation care, rehabilitation and prosthetic planning',
 ];
 targetedMuscleReinnervationNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

 
// Replantation — Janis Chapter 85 and UEMS hand surgery/microsurgery competencies.
const replantationNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Replantation');
if (replantationNode) {
 replantationNode.sourceStatus = 'reviewed';
 replantationNode.objectives = [
  'Distinguish complete amputation requiring replantation from incomplete amputation requiring revascularisation',
  'Select candidates using injury-specific, patient-specific and functional factors',
  'Apply Tamai, Chung and Urbaniak classifications accurately',
  'Explain amputated-part preservation, transfer, warm and cold ischemia and preoperative assessment',
  'Describe the operative sequence, vessel assessment, microsurgical repair and special replantation strategies',
  'Recognise arterial insufficiency, venous congestion and the need for urgent re-exploration',
  'Counsel about survival, function, rehabilitation, complications and secondary procedures',
 ];
 replantationNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Microsurgery'];
 replantationNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 85: Replantation',pages:'pp. 1183–1198',verified:true,note:'Inspected indications and contraindications, digital replant levels and classification systems, ring avulsion, paediatric replantation, transfer and preservation, ischemia, preoperative assessment, operative sequence, vessel injury signs, microsurgical repair, postoperative monitoring, pharmacological adjuncts, vascular compromise, outcomes and secondary procedures.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 85: Replantation',pages:'pp. 751–758',verified:true,note:'Inspected examinable themes and explanations covering indications, Tamai classification, amputated-part preservation, preoperative workup, proximal limb replantation, operative sequence, vessel injury, pharmacological adjuncts, outcomes and secondary procedures. PLASTQUEST questions are original.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery',pages:'pp. 84–85',verified:true,note:'Mapped knowledge and clinical competencies in amputation levels, principles of replantation, major replantation, patient assessment, ischemia/reperfusion injury and operative planning; advanced technical skills include revascularisation and replantation of a digit or upper-limb segment.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Microsurgery — Microsurgical Repair of the Vessels',pages:'pp. 121–122',verified:true,note:'Mapped transfer of the amputated part, microvascular principles, ischemia/reperfusion injury, thrombosis, clean-cut single-digit replantation, complicated replantations and vessel repair competencies.'},
 ];
 replantationNode.uemsCompetencies = [
  'BASIC: perform targeted hand history and examination, prepare a patient for microsurgery and manage transfer of the amputated part',
  'INTERMEDIATE: understand microvascular surgery, ischemia/reperfusion injury, amputation types and principles of clean-cut single-digit replantation',
  'ADVANCED: manage complicated replantations, persistent thrombosis and no-reflow; perform or manage revascularisation and replantation of a digit or upper-limb segment',
  'CROSS-CUTTING: make structured surgical plans, recognise complications and coordinate postoperative rehabilitation',
 ];
 replantationNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

 
// Hand and finger amputations — Janis Chapter 84 and UEMS Hand Surgery competencies.
const handFingerAmputationsNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Hand and finger amputations');
if (handFingerAmputationsNode) {
 handFingerAmputationsNode.sourceStatus = 'reviewed';
 handFingerAmputationsNode.objectives = [
  'Choose between salvage, replantation and amputation using injury-specific, patient-specific and functional factors',
  'Perform structured assessment of traumatic and elective hand amputation patients',
  'Describe general principles of digital amputation including bone contouring, tendon management, nerve handling and flap design',
  'Select digital amputation levels and recognise when MCP disarticulation or ray resection is preferable',
  'Explain ray amputation technique, central-ray gap closure and functional trade-offs',
  'Recognise neuroma, cold intolerance, lumbrical-plus deformity, quadriga and stump-related complications',
  'Plan wrist and forearm levels with attention to joint preservation, prosthetic fitting and future TMR or transplantation',
 ];
 handFingerAmputationsNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Replantation','Targeted muscle reinnervation'];
 handFingerAmputationsNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 84: Hand and Finger Amputations',pages:'pp. 1175–1182',verified:true,note:'Inspected initial assessment, goals, injury/patient/disease-specific indications, general digital amputation technique, fish-mouth flaps, nail-matrix ablation, digital levels, FDP management, quadriga, lumbrical plus, thumb and multiple-digit loss, spare-parts surgery, ray amputation technique, central-ray gap closure, outcomes, wrist disarticulation, forearm levels and future TMR planning.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 84: Hand and Finger Amputations',pages:'pp. 745–749',verified:true,note:'Inspected question themes and explanations for digital terminalisation, fish-mouth flap design, neuroma, ray amputation benefits and level, metacarpal transposition, wrist/forearm amputation, lumbrical-plus deformity and quadriga. PLASTQUEST questions are original.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — All Aspects of Skin and Soft Tissue Disorders / Microsurgery / Dupuytren’s Disease',pages:'pp. 84–85',verified:true,note:'Mapped upper-limb amputation levels as INTERMEDIATE knowledge, assessment and non-operative management of the acute surgical patient, targeted hand history and examination, management algorithms, diagnostic synthesis, judgement and surgical planning.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Microsurgery — Microsurgical Repair of the Vessels',pages:'pp. 121–122',verified:true,note:'Mapped BASIC knowledge of amputated-part transfer and hand examination, INTERMEDIATE knowledge of amputation types and ability to manage minor amputations, and related principles of microvascular surgery and replantation.'},
 ];
 handFingerAmputationsNode.uemsCompetencies = [
  'BASIC: perform a targeted hand history and examination, assess the acute surgical patient and understand transfer of an amputated part',
  'INTERMEDIATE: understand upper-limb amputation levels, indications and operative principles; manage minor amputations and postoperative hand therapy',
  'ADVANCED: synthesise mutilating hand injuries, exercise judgement in salvage-versus-amputation decisions and plan functional levels and reconstruction',
  'CROSS-CUTTING: coordinate rehabilitation and prosthetic planning; preserve suitable nerves and viable muscle when future TMR may be considered',
 ];
 handFingerAmputationsNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Hand transplantation — Janis Chapter 86; UEMS mapping is limited to general hand-surgery and microsurgery competencies.
const handTransplantationNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Hand transplantation');
if (handTransplantationNode) {
 handTransplantationNode.sourceStatus = 'reviewed';
 handTransplantationNode.objectives = [
  'Explain the role of hand transplantation and compare it with prosthetic rehabilitation and reconstructive alternatives',
  'Identify appropriate candidates and medical or psychosocial contraindications',
  'Plan medical, immunologic, psychiatric, functional and imaging assessment',
  'Describe donor-recipient matching and the principles of donor and recipient operations',
  'Explain level-specific reconstruction, revascularization priorities and tendon balance',
  'Outline immunosuppression, graft monitoring, rejection management and long-term rehabilitation',
 ];
 handTransplantationNode.prerequisites = ['Hand anatomy and biomechanics','Hand and finger amputations','Replantation','Hand rehabilitation','Vascularized Composite Allografts and Transplant Immunology'];
 handTransplantationNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 86: Hand Transplantation',pages:'pp. 1199–1208',verified:true,note:'Inspected disability by amputation level, indications and contraindications, medical and psychosocial clearance, immunologic matching, donor procurement, recipient preparation, level-specific operative sequence, tendon balance, vascular and nerve repair, immunosuppression, monitoring, rehabilitation, outcomes and complications.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 86: Hand Transplantation',pages:'pp. 759–764',verified:true,note:'Inspected clinical question themes on prosthetic levels, indications, contraindications, donor matching, operative sequence, immunosuppression, antigenicity, functional outcomes, Banff biopsy and rejection management. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery',pages:'pp. 84–85',verified:true,note:'Mapped general competencies in assessment of traumatic loss, psychosocial suitability, microsurgery principles, hand therapy, postoperative complications, management algorithms, diagnostic synthesis, judgement and surgical planning. UEMS does not specify hand transplantation as a separate procedure.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Microsurgery',pages:'pp. 121–122',verified:true,note:'Mapped general microsurgical vascular repair principles only; this is not a transplant-specific competency.'},
 ];
 handTransplantationNode.uemsCompetencies = [
  'Hand Surgery (pp. 84–85): general assessment of traumatic loss, psychosocial suitability, microsurgery principles, hand therapy, complications, management algorithms and surgical planning; hand transplantation is not a separately listed UEMS procedure',
  'Microsurgery (pp. 121–122): relevant general principles of microsurgical vascular repair and multidisciplinary operative planning',
 ];
 handTransplantationNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Compartment syndrome — Janis Chapter 91; cross-cutting Trauma & Emergency topic.
const compartmentSyndromeNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Compartment syndrome');
if (compartmentSyndromeNode) {
 compartmentSyndromeNode.sourceStatus = 'reviewed';
 compartmentSyndromeNode.objectives = [
  'Explain the pathophysiology and causes of acute compartment syndrome',
  'Recognise early clinical findings and distinguish them from late signs',
  'Interpret intracompartmental pressure and delta pressure in the clinical context',
  'Identify compartments of the arm, forearm, hand, thigh, leg and foot',
  'Plan urgent fasciotomy and postoperative management',
  'Recognise rhabdomyolysis, delayed presentation and Volkmann ischaemic contracture',
  'Differentiate acute compartment syndrome from chronic exertional compartment syndrome'
 ];
 compartmentSyndromeNode.prerequisites = ['Initial assessment and resuscitation','Hand anatomy and biomechanics','Basic hand examination','Open fractures and orthoplastic care','Vascular injury','Crush and degloving','Burns','Wound healing'];
 compartmentSyndromeNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 91: Compartment Syndrome',pages:'pp. 1260–1271',verified:true,note:'Inspected definition, pathophysiology, causes, upper- and lower-extremity compartment anatomy, serial examination, pressure measurement, investigations, ATLS priorities, fasciotomy principles and approaches, rhabdomyolysis, wound closure, delayed presentation and Volkmann contracture.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 91: Compartment Syndrome',pages:'pp. 796–802',verified:true,note:'Inspected questions on pressure thresholds, lower-leg and forearm compartments, clinical assessment, indications for fasciotomy, delayed presentation and fasciotomy approaches. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Lower Limb — Debridement, Stabilisation and Compartment Syndrome',pages:'pp. 110–112',verified:true,note:'Directly specifies compartment syndrome pathophysiology, raised-pressure monitoring, measurement of compartment pressures and release of the four leg compartments.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — acute surgical assessment and clinical decision-making',pages:'pp. 84–85',verified:true,note:'Supporting acute hand assessment and clinical decision-making.'}
 ];
 compartmentSyndromeNode.uemsCompetencies = [
  'UEMS Lower Limb directly specifies compartment syndrome management, pathophysiology, monitoring and interpretation of raised compartment pressures, pressure measurement and four-compartment leg release',
  'Hand Surgery and Microsurgery sections support acute upper-limb assessment and vascular/reperfusion context'
 ];
 compartmentSyndromeNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };

}

// Hand infections — Janis Chapter 95, Q&A Companion Chapter 95 and mapped UEMS Hand Surgery competencies.
const handInfectionsNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Hand infections');
if (handInfectionsNode) {
  handInfectionsNode.sourceStatus = 'reviewed';
  handInfectionsNode.objectives = [
    'Identify patient and injury factors that increase the risk and severity of hand infection',
    'Perform a structured history, examination and investigation plan for an infected hand',
    'Distinguish superficial infection from tendon-sheath, deep-space, joint, bone and necrotising infection',
    'Recognise paronychia, felon, herpetic whitlow, Kanavel signs, horseshoe abscess and collar-button abscess',
    'Plan source control, cultures, antimicrobial treatment, wound care and early rehabilitation',
    'Recognise complications including tendon damage, joint destruction, osteomyelitis, stiffness and amputation'
  ];
  handInfectionsNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Flexor tendon injuries','Hand rehabilitation'];
  handInfectionsNode.sources = [
    {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 95: Hand Infections',pages:'pp. 1316–1336',verified:true,note:'Inspected risk factors, history, examination, radiology, surgical principles, cellulitis, paronychia, felon, herpetic whitlow, deep-space abscesses, flexor tenosynovitis, bite wounds, septic arthritis, osteomyelitis, atypical infections and necrotising infection.'},
    {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 95: Hand Infections',pages:'pp. 834–836',verified:true,note:'Inspected surgical principles, paronychia, herpetic whitlow, deep-space abscesses, horseshoe abscess, Kanavel signs and flexor tenosynovitis. All PLASTQUEST questions are newly written.'},
    {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Skin and Soft Tissue Disorders; Osteoarthritis and Inflammatory Arthritis',pages:'pp. 84–85, 88',verified:true,note:'Mapped indirectly, not as a separately named hand-infection competency: BASIC knowledge includes organisms causing soft-tissue infection, microbiology, surgical pathology and spread; BASIC clinical skills include acute patient assessment and targeted hand examination; INTERMEDIATE clinical skills include management algorithms; ADVANCED knowledge includes ancillary investigations for limb- or life-threatening infection. Page 88 includes septic arthritis pathophysiology.'}
  ];
  handInfectionsNode.uemsCompetencies = [
    'UEMS pp. 84–85 — BASIC knowledge: organisms causing soft-tissue infection, microbiology, surgical pathology and spread of infection',
    'UEMS p. 85 — BASIC clinical skill: acute surgical assessment with targeted hand history and examination',
    'UEMS p. 85 — INTERMEDIATE clinical skill: devise management algorithms for conditions covered in Hand Surgery',
    'UEMS p. 84 — ADVANCED knowledge: ancillary investigations pertinent to limb- or life-threatening infections',
    'UEMS p. 88 — BASIC knowledge: pathophysiology of septic arthritis, within Osteoarthritis and Inflammatory Arthritis'
  ];
  handInfectionsNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

 
// Benign and malignant masses of the hand — Janis Chapter 96 and UEMS Hand Surgery tumour competencies.
const handMassesNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Benign and malignant masses of the hand');
if (handMassesNode) {
  handMassesNode.sourceStatus = 'reviewed';
  handMassesNode.objectives = [
    'Classify hand masses by tissue of origin, anatomical location and clinical behaviour',
    'Recognise common ganglia, tendon-sheath tumours, inclusion cysts, glomus tumours and vascular lesions',
    'Interpret key clinical and radiological patterns of benign and malignant bone tumours',
    'Identify soft-tissue sarcoma red flags and plan safe imaging and biopsy',
    'Describe oncologic treatment principles for skin malignancy, soft-tissue sarcoma and malignant bone tumours',
    'Plan functional reconstruction after tumour excision without compromising oncologic clearance'
  ];
  handMassesNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Benign and Premalignant Skin Lesions','Upper-extremity vascular disorders'];
  handMassesNode.sources = [
    {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 96: Benign and Malignant Masses of the Hand',pages:'pp. 1337–1353',verified:true,note:'Inspected benign soft-tissue tumours (ganglia, GCTTS, epidermal inclusion cyst), vascular lesions, glomus tumour, ulnar artery aneurysm, peripheral nerve tumours, cutaneous malignancies, soft-tissue sarcoma, benign bone tumours and malignant bone tumours.'},
    {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 96: Benign and Malignant Masses of the Hand',pages:'pp. 841–849',verified:true,note:'Inspected questions and explanations on ganglia, GCTTS, fingertip lesions, mucous cyst, ulnar artery aneurysm, glomus tumour, sarcoma red flags, core biopsy, imaging, biopsy tract, bone tumours and chondrosarcoma. PLASTQUEST questions are newly written.'},
    {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Congenital Hand, Vascular Disorders and Tumours',pages:'pp. 93–95',verified:true,note:'Direct mapping: BASIC knowledge includes common hand swellings, soft-tissue and bony tumour principles, biopsy, margins, regional nodes and formal amputation; INTERMEDIATE includes tumour management, reconstruction and skin cancer principles; ADVANCED includes classification/histopathology, treatment options, margins, reconstruction and adjuvant treatment. Technical skills include safe biopsy, ganglion excision, GCTTS excision, enchondroma curettage, nerve tumour excision and advanced malignant tumour excision with compartmentectomy and reconstruction.'}
  ];
  handMassesNode.uemsCompetencies = [
    'UEMS pp. 93–94 — BASIC: principles of soft-tissue and bony tumours and common hand swellings; biopsy techniques, excision margins, regional nodes and formal amputation',
    'UEMS p. 93 — INTERMEDIATE: management of soft-tissue and bony tumours, formal amputation and reconstruction; upper-limb skin cancer and regional node management',
    'UEMS p. 94 — ADVANCED: classification and histopathology of upper-limb skin cancer, sarcoma and bone tumours; treatment options, margins, reconstruction and adjuvant treatment',
    'UEMS p. 94 — BASIC technical skill: safe biopsy of suspected upper-limb tumours and ganglion excision',
    'UEMS p. 95 — INTERMEDIATE technical skills: GCTTS excision, enchondroma curettage, schwannoma/nerve tumour excision and other benign tumour excision',
    'UEMS p. 95 — ADVANCED technical skill: malignant bone and soft-tissue tumour excision, including compartmentectomy and reconstruction'
  ];
  handMassesNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:false, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Tendon transfers — Janis Chapter 82, Q&A Companion Chapter 82 and UEMS Hand Surgery tendon competencies.
const tendonTransfersNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Tendon transfers');
if (tendonTransfersNode) {
  tendonTransfersNode.sourceStatus = 'reviewed';
  tendonTransfersNode.objectives = [
    'Explain the purpose of tendon transfer and distinguish restoration of function from restoration of movement alone',
    'Apply the SPEEPS principles of single function, power, expendability, excursion, pull and synergy',
    'Identify indications, contraindications and prerequisites for immediate or delayed tendon transfer',
    'Assess donor availability, joint mobility, soft-tissue readiness, sensation and nerve recovery',
    'Plan tendon transfers for median, ulnar and radial nerve palsy according to the specific functional deficit',
    'Describe postoperative immobilisation, muscle retraining, complications and outcome counselling'
  ];
  tendonTransfersNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Flexor tendon injuries','Extensor tendon injuries','Peripheral nerve reconstruction'];
  tendonTransfersNode.sources = [
    {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 82: Tendon Transfers',pages:'pp. 1153–1162',verified:true,note:'Inspected definition and goals, prerequisites, donor principles, excursion and power, synergy, alternatives, indications and contraindications, preoperative assessment, immediate/delayed timing, median/ulnar/radial nerve distribution transfers, named radial nerve combinations, postoperative protocol, complications and outcomes.'},
    {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 82: Tendon Transfers',pages:'pp. 728–734',verified:true,note:'Inspected SPEEPS donor selection, indications and contraindications, immediate versus delayed transfer, median and ulnar palsy procedures, Bouvier test, radial nerve recovery timeline, donor morbidity, combined palsy, complications and EIP-to-EPL reconstruction. PLASTQUEST questions are newly written.'},
    {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Tendon and Tendon-related Disorders',pages:'pp. 90–91',verified:true,note:'Direct mapping: INTERMEDIATE knowledge includes principles of tendon transfer; ADVANCED clinical skills include individualised tendon transfers for tendon loss and nerve palsy; INTERMEDIATE technical procedure explicitly includes EIP–EPL transfer; ADVANCED procedures include radial nerve set, opponensplasty, intrinsic replacement for claw hand and adductorplasty for key pinch.'}
  ];
  tendonTransfersNode.uemsCompetencies = [
    'INTERMEDIATE knowledge: principles of tendon transfer and tendon biomechanics',
    'ADVANCED clinical skill: assess complex tendon loss and nerve palsy and plan individualised tendon transfers',
    'INTERMEDIATE technical procedure: tendon transfer (EIP–EPL)',
    'ADVANCED technical procedures: radial nerve set, opponensplasty, intrinsic replacement for claw hand and adductorplasty for key pinch'
  ];
  tendonTransfersNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Dupuytren disease — Janis Chapter 97 and explicit UEMS Hand Surgery competency.
const dupuytrenNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Dupuytren disease');
if (dupuytrenNode) {
  dupuytrenNode.sourceStatus = 'reviewed';
  dupuytrenNode.objectives = [
    'Explain the natural history, pathological phases and recognised associations of Dupuytren disease',
    'Identify the palmar and digital fascial structures that form pathological cords',
    'Recognise spiral cord displacement of the digital neurovascular bundle',
    'Perform a structured examination and document MCP, PIP and DIP contractures',
    'Select observation, percutaneous release, collagenase treatment, fasciectomy or dermofasciectomy',
    'Plan safe correction of PIP contractures and manage skin deficiency',
    'Counsel about recurrence, complications, rehabilitation and realistic outcomes'
  ];
  dupuytrenNode.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Hand rehabilitation'];
  dupuytrenNode.sources = [
    {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 97: Dupuytren’s Disease',pages:'pp. 1353–1362',verified:true,note:'Inspected definition and natural history, epidemiology and associations, Dupuytren diathesis, pathological phases, palmar and digital fascial anatomy, pathological cords, spiral cord displacement, clinical examination, indications, nonoperative and operative treatment, PIP correction limits, complications, recurrence and outcomes.'},
    {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 97: Dupuytren’s Disease',pages:'pp. 853–856',verified:true,note:'Inspected questions on PIP contracture and neurovascular bundle tolerance, treatment selection, recurrence trade-offs, safe fasciectomy dissection, skin and wound management, and postoperative flare. PLASTQUEST questions are newly written.'},
    {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery: All aspects of skin and soft tissue disorders / microsurgery / Dupuytren’s disease',pages:'pp. 84–85',verified:true,note:'Direct explicit competency: acquire competence in all aspects of care of Dupuytren’s disease. BASIC knowledge includes surgical and pathological anatomy in palm and digits and assessment of eligibility for surgery; INTERMEDIATE knowledge includes pathogenesis, indications and principles of operations, postoperative complications and their management.'}
  ];
  dupuytrenNode.uemsCompetencies = [
    'UEMS objective: acquire competence in all aspects of care of Dupuytren’s disease',
    'BASIC knowledge: surgical and pathological anatomy of Dupuytren disease in the palm and digits',
    'BASIC knowledge: assess eligibility for surgery, including general and psychosocial health and contraindications',
    'INTERMEDIATE knowledge: pathogenesis of Dupuytren disease',
    'INTERMEDIATE knowledge: indications and principles of operations and postoperative complications and their management'
  ];
  dupuytrenNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Upper-extremity compression neuropathies — Janis Chapter 92 and UEMS nerve-related disorders competencies.
const compressionNeuropathiesNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Compression neuropathies');
if (compressionNeuropathiesNode) {
  compressionNeuropathiesNode.sourceStatus = 'reviewed';
  compressionNeuropathiesNode.objectives = [
    'Localise median, radial and ulnar nerve compression using sensory and motor findings',
    'Differentiate carpal tunnel, proximal median nerve compression and anterior interosseous neuropathy',
    'Distinguish radial tunnel pain, posterior interosseous motor palsy and superficial radial sensory neuropathy',
    'Assess cubital tunnel and Guyon canal syndromes, including the three Guyon canal zones',
    'Select electrodiagnostic and imaging investigations and interpret them in clinical context',
    'Choose appropriate nonoperative treatment or surgical decompression and protect vulnerable nerve branches',
    'Recognise persistent or recurrent compression and common diagnostic mimics'
  ];
  compressionNeuropathiesNode.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Peripheral nerve injuries'];
  compressionNeuropathiesNode.sources = [
    {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 92: Upper Extremity Compression Syndromes',pages:'pp. 1272–1286',verified:true,note:'Directly inspected median nerve anatomy and carpal tunnel syndrome; pronator and anterior interosseous syndromes; radial tunnel, posterior interosseous and superficial radial nerve compression; cubital tunnel and Guyon canal syndromes, diagnostic tests, imaging, nonoperative care, decompression options and complications.'},
    {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 92: Upper Extremity Compression Syndromes',pages:'pp. 810–811',verified:true,note:'Inspected question coverage on median nerve localisation, radial nerve compression, ulnar motor testing, nerve compression physiology, Wartenberg syndrome versus sign, cubital tunnel decompression and Guyon canal zones. PLASTQUEST questions are newly written.'},
    {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Nerve and Nerve-related Disorders; Microsurgical Repair of the Nerves',pages:'pp. 91–93, 122–123',verified:true,note:'Direct mapping to diagnosis and management of nerve compression, knowledge of compressive pathophysiology, clinical assessment and specialist imaging including electrophysiological investigation and ultrasound; basic procedures include carpal tunnel release and simple cubital tunnel decompression.'}
  ];
  compressionNeuropathiesNode.uemsCompetencies = [
    'BASIC knowledge: topographic peripheral nerve anatomy and pathophysiology of nerve compressive disorders',
    'BASIC clinical skills: assess nerve-related disorders and use electrophysiological investigation and ultrasound where indicated',
    'BASIC technical skills: perform or manage carpal tunnel release and simple cubital tunnel decompression',
    'INTERMEDIATE clinical skills: apply clinical assessment and management algorithms and assess nerve function with Semmes-Weinstein filaments'
  ];
  compressionNeuropathiesNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Soft-tissue coverage of the hand and upper extremity — Janis Chapter 90 and UEMS hand/microsurgery competencies.
const handSoftTissueCoverageNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Soft-tissue coverage of the hand and upper extremity');
if (handSoftTissueCoverageNode) {
 handSoftTissueCoverageNode.sourceStatus = 'reviewed';
 handSoftTissueCoverageNode.objectives = [
  'Describe the functional requirements of dorsal and volar upper-extremity skin',
  'Assess complex wounds and identify prerequisites for definitive soft-tissue reconstruction',
  'Select secondary healing, skin graft, dermal matrix, local flap, regional flap or free tissue transfer',
  'Explain the indications, vascular anatomy, design and limitations of key hand and forearm flaps',
  'Compare radial forearm, reverse radial forearm, posterior interosseous, lateral arm and groin flaps',
  'Select thin, pliable and composite free flaps for complex upper-extremity defects',
  'Recognise flap complications and plan postoperative monitoring and rehabilitation'
 ];
 handSoftTissueCoverageNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Hand and finger amputations','Replantation','Hand rehabilitation','Thumb reconstruction','Wound healing','Basics of flaps','Skin grafting'];
 handSoftTissueCoverageNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 90: Soft-Tissue Coverage of the Hand and Upper Extremity',pages:'pp. 1246–1259',verified:true,note:'Inspected functional dorsal and volar skin, prerequisites for coverage, secondary healing, NPWT, skin grafts, dermal matrices, tissue expansion, local digital flaps, Quaba and Kite flaps, radial forearm and reverse radial forearm flaps, reverse posterior interosseous flap, elbow flaps, lateral arm, groin and free tissue transfer options.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 90: Soft-Tissue Coverage of the Hand and Upper Extremity',pages:'pp. 788–795',verified:true,note:'Inspected questions and explanations on hand skin grafting, local finger and thumb flaps, dorsal hand coverage, radial forearm flap, reverse posterior interosseous flap, elbow coverage and free-flap vascular anatomy. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — skin and soft-tissue disorders; Microsurgery — microsurgical vessel repair and free tissue transfer',pages:'pp. 84–85, 121–122',verified:true,note:'Mapped hand wound assessment, wound healing, VAC, flap planning and execution, distant and free tissue transfer, recipient-vessel preparation and microsurgical transfer competencies.'}
 ];
 handSoftTissueCoverageNode.uemsCompetencies = [
  'BASIC: assess acute hand wounds, skin blood supply, wound healing and infection',
  'INTERMEDIATE: select grafts and local flaps, manage complex wounds and postoperative complications',
  'ADVANCED: plan and execute flap reconstruction, distant flaps, free tissue transfer and microsurgical free tissue transfer'
 ];
 handSoftTissueCoverageNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Thumb reconstruction — Janis Chapter 89 and UEMS advanced hand microsurgery competencies.
const thumbReconstructionNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Thumb reconstruction');
if (thumbReconstructionNode) {
 thumbReconstructionNode.sourceStatus = 'reviewed';
 thumbReconstructionNode.objectives = [
  'Classify thumb loss by distal, middle and proximal thirds and select a reconstructive pathway',
  'Choose local and regional coverage according to defect size, depth, sensibility and exposed structures',
  'Plan first-web-space deepening and skeletal lengthening when effective or absolute thumb length is inadequate',
  'Compare heterotopic digit transfer, osteoplastic reconstruction, pollicization and free toe transfer',
  'Select great-toe, second-toe, trimmed-toe or wraparound transfer according to defect and patient priorities',
  'Counsel patients about donor-site morbidity, rehabilitation, function and aesthetic outcomes',
 ];
 thumbReconstructionNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries','Replantation','Hand and finger amputations','Hand rehabilitation','Soft-tissue coverage of the hand and upper extremity'];
 thumbReconstructionNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 89: Thumb Reconstruction',pages:'pp. 1230–1245',verified:true,note:'Inspected thumb function and goals, classification by thirds, replantation, distal pulp coverage, secondary healing and grafting, Moberg flap, homodigital and heterodigital flaps, Littler flap, dorsal metacarpal artery flap, first-web-space deepening, skeletal lengthening, on-top plasty, osteoplastic reconstruction, toe transfers, pollicization and outcomes.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 89: Thumb Reconstruction',pages:'pp. 781–787',verified:true,note:'Inspected questions on thumb amputation, local flaps, Moberg advancement, first-web-space release, heterotopic digit transfer, metacarpal lengthening, pollicization, free toe transfer and transfer selection. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — clinical and advanced technical skills',pages:'pp. 84–85',verified:true,note:'Mapped assessment and surgical planning for traumatic thumb loss, microsurgical free tissue transfer and advanced technical skills including second-toe transfer. UEMS lists these as general competencies rather than a specific thumb reconstruction algorithm.'},
 ];
 thumbReconstructionNode.uemsCompetencies = [
  'BASIC/INTERMEDIATE: assess traumatic thumb loss, define functional requirements and plan reconstruction and rehabilitation',
  'ADVANCED technical skills: elevation of free tissue transfers including second-toe transfer; microsurgical free tissue transfer and revascularisation'
 ];
 thumbReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Hand rehabilitation — Janis Chapter 88 and UEMS Hand Surgery therapy competencies.
const handRehabilitationNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Hand rehabilitation');
if (handRehabilitationNode) {
 handRehabilitationNode.sourceStatus = 'reviewed';
 handRehabilitationNode.objectives = [
  'Explain the goals and principles of hand rehabilitation and individualised protocols',
  'Select static, dynamic and injury-specific orthoses including the intrinsic-plus safe position',
  'Measure range of motion, oedema, sensation, muscle strength, grip and pinch strength',
  'Plan rehabilitation after wrist, hand, tendon, nerve and soft-tissue injuries',
  'Relate tendon repair strength and fixation stability to safe mobilisation',
  'Adapt rehabilitation after nerve transfer, amputation, replantation and hand transplantation',
  'Use functional outcome measures and plan return to work',
 ];
 handRehabilitationNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Flexor tendon injuries','Extensor tendon injuries','Hand and finger amputations','Replantation','Hand transplantation'];
 handRehabilitationNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 88: Hand Rehabilitation',pages:'pp. 1216–1229',verified:true,note:'Inspected general principles, splinting, intrinsic-plus position, finger/hand/forearm orthoses, functional assessment, goniometry, sensory testing, grip and pinch strength, return-to-work planning, wrist and fracture protocols, flexor and extensor tendon rehabilitation, nerve transfers, amputation, replantation, transplantation, arthritis and soft-tissue rehabilitation.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 88: Hand Rehabilitation',pages:'pp. 773–779',verified:true,note:'Inspected questions on intrinsic-plus splinting, orthosis selection, flexor and extensor tendon protocols, scaphoid and distal-radius rehabilitation, functional assessment, dynamometry, pinch strength and return to work. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Clinical Skills and Attitudes; hand therapy interventions',pages:'pp. 84–85',verified:true,note:'Mapped intermediate knowledge of hand therapy interventions for wound and scar management, reduction of swelling and management of stiffness, alongside postoperative complications and management algorithms.'},
 ];
 handRehabilitationNode.uemsCompetencies = [
  'INTERMEDIATE knowledge: hand therapy interventions for wound and scar management, reduction of swelling and management of stiffness; postoperative complications and their management',
  'BASIC/INTERMEDIATE clinical skills: assess the hand, apply structured management algorithms and coordinate postoperative care'
 ];
 handRehabilitationNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Nerve transfers — Janis Chapter 83 and UEMS advanced nerve reconstruction competencies.
const nerveTransfersNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Nerve transfers');
if (nerveTransfersNode) {
 nerveTransfersNode.sourceStatus = 'reviewed';
 nerveTransfersNode.objectives = [
  'Explain the biological rationale and indications for motor and sensory nerve transfers',
  'Select a healthy, strong, synergistic and expendable donor with adequate axon supply',
  'Choose end-to-end, end-to-side or reverse end-to-side coaptation according to recipient continuity and target',
  'Plan transfers for shoulder function, elbow flexion, wrist and finger extension and intrinsic hand function',
  'Describe sensory transfer goals and the role of protective sensation',
  'Plan motor and sensory re-education and assess recovery objectively',
 ];
 nerveTransfersNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Peripheral nerve injuries','Peripheral nerve reconstruction'];
 nerveTransfersNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 83: Nerve Transfers',pages:'pp. 1163–1174',verified:true,note:'Inspected indications, donor selection, coaptation types, shoulder, elbow, wrist/digit and intrinsic hand transfers, sensory transfers, rehabilitation and outcomes.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 83: Nerve Transfers',pages:'pp. 737–744',verified:true,note:'Inspected clinical questions and explanations on donor selection, timing, coaptation, shoulder, elbow and distal upper-limb transfers. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Microsurgical Repair of the Nerves',pages:'pp. 122–123',verified:true,note:'Mapped advanced knowledge of nerve reconstruction, neurotisation and muscle transfers for upper-limb reanimation.'},
 ];
 nerveTransfersNode.uemsCompetencies = [
  'ADVANCED: demonstrate knowledge of techniques of nerve reconstruction, neurotisation and muscle transfers for reanimation of the upper limb',
  'BASIC–INTERMEDIATE: assess peripheral nerve function and understand nerve regeneration, microsurgical principles and the problems of nerve recovery',
 ];
 nerveTransfersNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Peripheral nerve reconstruction — focused operative source mapping.
const peripheralNerveReconstructionNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Peripheral nerve reconstruction');
if (peripheralNerveReconstructionNode) {
 peripheralNerveReconstructionNode.sourceStatus = 'reviewed';
 peripheralNerveReconstructionNode.objectives = [
  'Select direct repair or grafting according to tension, nerve function, defect and recipient bed',
  'Compare autograft, processed allograft, vein graft and synthetic conduit indications and limitations',
  'Choose and harvest an appropriate sensory donor nerve while minimising morbidity',
  'Plan cable graft reconstruction for large mixed nerves',
  'Recognise indications for vascularised nerve grafting in compromised recipient beds',
  'Perform atraumatic microsurgical inset and tension-free coaptation',
  'Identify failure mechanisms and plan rehabilitation and follow-up',
 ];
 peripheralNerveReconstructionNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Peripheral nerve injuries'];
 peripheralNerveReconstructionNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 94: Nerve Injuries — Nerve Grafting and Nerve Gap Options',pages:'pp. 1311–1312',verified:true,note:'Inspected autograft donor selection, sural/lateral and medial antebrachial cutaneous/PIN donors, vascularised nerve grafts, vein grafts, processed nerve allografts and synthetic conduits.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 94: Nerve Injuries — Nerve Repair Techniques',pages:'pp. 823–830',verified:true,note:'Inspected nerve-gap and graft-selection scenarios. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Microsurgical Repair of the Nerves',pages:'pp. 122–123',verified:true,note:'Mapped BASIC nerve graft harvest, INTERMEDIATE segmental nerve grafting and ADVANCED use of nerve grafts/conduits and reconstruction techniques.'},
 ];
 peripheralNerveReconstructionNode.uemsCompetencies = [
  'BASIC: understand peripheral nerve anatomy and repair principles; perform or manage nerve graft harvest',
  'INTERMEDIATE: select and perform or manage grafting for segmental nerve defects',
  'ADVANCED: select appropriate grafts and conduits and plan complex nerve reconstruction in compromised recipient beds',
 ];
 peripheralNerveReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}

// Extensor tendon pilot: source content directly inspected in Janis Chapter 81.
const extensorPilot = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Extensor tendon injuries');
if (extensorPilot) {
  extensorPilot.sourceStatus = 'reviewed';
  extensorPilot.objectives = [
    'Describe extensor compartments, extensor mechanism and tendon zones',
    'Perform focused extensor tendon examination including Elson test and sagittal band assessment',
    'Recognise zone-specific injuries including mallet, boutonniere and fight bite',
    'Choose splinting, repair and rehabilitation according to zone and injury extent',
    'Discuss complications and secondary reconstruction',
  ];
  extensorPilot.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Flexor tendon injuries', 'Tendon healing principles'];
  extensorPilot.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 81: Extensor Tendon Injuries', pages: 'pp. 1142–1152', verified: true, note: 'Directly inspected in uploaded Markdown: anatomy, zones I–IX and thumb zones, examination, zone-specific treatment, mallet, central slip, sagittal band, fight bite, tendon transfer, complications and outcomes.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery / tendon injuries', pages: 'Hand Surgery syllabus, pp. 84–87', verified: true, note: 'Competency-level crosswalk, not chapter-specific mapping for every extensor technique.' },
  ];
  extensorPilot.uemsCompetencies = ['Hand surgery: clinical assessment, tendon injury treatment, associated injury management and rehabilitation (UEMS 2024 Hand Surgery syllabus, pp. 84–87).'];
  extensorPilot.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

// Flexor tendon injury pilot: source content directly inspected in Janis Chapter 80.
const flexorPilot = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Flexor tendon injuries');
if (flexorPilot) {
  flexorPilot.sourceStatus = 'reviewed';
  flexorPilot.objectives = [
    'Describe flexor tendon anatomy, pulley system and Verdan zones',
    'Assess tendon injury and associated neurovascular, skeletal and soft-tissue injuries',
    'Choose repair timing and zone-specific treatment principles',
    'Explain repair strength, rehabilitation and complications',
    'Defend a structured flexor tendon injury plan in an oral examination',
  ];
  flexorPilot.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Tendon healing and basic suturing principles'];
  flexorPilot.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 80: Flexor Tendon Injuries', pages: 'pp. 1125–1138', verified: true, note: 'Directly inspected in the uploaded Markdown: anatomy, pulley system, zones, evaluation, timing, repair strength, partial injuries, zone-specific management, rehabilitation, complications, reconstruction and pulley repair.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery / tendon injuries and rehabilitation', pages: 'Hand Surgery syllabus, pp. 84–87', verified: true, note: 'Competency crosswalk at hand-surgery level; this is not a chapter-level source mapping for every flexor tendon technique.' },
  ];
  flexorPilot.uemsCompetencies = ['Hand surgery: assessment and management of tendon injuries; operative principles and rehabilitation; associated nerve, vascular and skeletal injuries (UEMS 2024 Hand Surgery syllabus, pp. 84–87).'];
  flexorPilot.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

// Hand Examination pilot: primary source content directly inspected in uploaded Janis 3rd ed.
const handPilot = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Basic hand examination');
if (handPilot) {
  handPilot.sourceStatus = 'reviewed';
  handPilot.objectives = [
    'Perform a systematic, safety-first hand examination',
    'Isolate key flexor and extensor tendons and intrinsic motor functions',
    'Map sensory territories and use bedside sensory tests',
    'Assess vascular status and select targeted investigations',
    'Present findings clearly in an oral examination',
  ];
  handPilot.prerequisites = ['Hand anatomy', 'Basic tendon and nerve anatomy'];
  handPilot.uemsCompetencies = ['Basic: targeted hand-related history and hand examination; assess fractures, dislocations and ligament injuries; imaging knowledge including ultrasound for selected hand/wrist questions (UEMS 2024 pp. 85–86).'];
  handPilot.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 71: Basic Hand Examination', pages: 'pp. 975–986', verified: true, note: 'Directly checked against uploaded Markdown: history, safety priorities, overview examination, individual tendon/motor tests, sensory examination, vascular tests, radiographs and provocative tests.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery: All aspects of skin and soft tissue disorders / microsurgery / Dupuytren’s disease; fractures and joint injuries including wrist instability', pages: 'pp. 84–87', verified: true, note: 'Mapped to basic targeted hand-related history and hand examination, clinical assessment, and knowledge of imaging including plain/stress radiographs and the role of MRI, bone scan, ultrasound, arthrography and arthroscopy.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 92: Upper Extremity Compression Syndromes', pages: 'pp. 1277–1286', verified: true, note: 'Cross-reference for sensory tests, ultrasound/MRI and electrodiagnostic investigations in compression neuropathy; not used to imply all hand-trauma ultrasound indications.' },
  ];
  handPilot.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

const metacarpalPhalangealNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Metacarpal and phalangeal fractures');
if (metacarpalPhalangealNode) {
  metacarpalPhalangealNode.sourceStatus = 'reviewed';
  metacarpalPhalangealNode.objectives = [
    'Assess open injury, rotation, shortening, tendon function and neurovascular status in metacarpal and phalangeal fractures',
    'Interpret AP, lateral and oblique hand radiographs and request dedicated finger views',
    'Classify fracture morphology and recognise Bennett, Rolando, boxer and phalangeal fracture patterns',
    'Select nonoperative care or fixation according to fracture geometry, stability, deformity and patient factors',
    'Plan safe immobilisation, early protected motion and hand therapy',
    'Recognise infection, malunion, nonunion, tendon adhesions and stiffness',
  ];
  metacarpalPhalangealNode.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Principles of fracture healing'];
  metacarpalPhalangealNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 76: Metacarpal and Phalangeal Fractures', pages: 'pp. 1068–1087', verified: true, note: 'Directly inspected for fracture terminology, clinical assessment, radiographs, metacarpal and phalangeal patterns, fixation, rehabilitation and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 76: Metacarpal and Phalangeal Fractures', pages: 'pp. 671–681', verified: true, note: 'Question themes and explanations inspected for fracture stability, deforming forces, fracture-specific management and fixation choices. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Fractures and Joint Injuries including Wrist Instability', pages: 'pp. 86–87', verified: true, note: 'Directly inspected for fracture diagnosis and management objectives, BASIC/INTERMEDIATE/ADVANCED knowledge and clinical competencies, and fixation procedures.' },
  ];
  metacarpalPhalangealNode.uemsCompetencies = [
    'BASIC knowledge: fracture healing including nonunion and malunion; operative and non-operative principles; MCP/PIP/DIP and thumb CMC anatomy; hand imaging including plain and stress radiographs and selected roles of MRI, bone scan, ultrasound, arthrography and arthroscopy.',
    'BASIC clinical skills: assess hand fractures and dislocations, manage common fractures and apply plaster splints.',
    'INTERMEDIATE knowledge and skills: detailed management of hand fractures; closed K-wiring for phalangeal/metacarpal fractures and open fixation of metacarpal fractures.',
    'ADVANCED skills: open fixation of phalangeal fractures, operative treatment of intra-articular PIP fractures, and management of phalangeal malunion and nonunion.',
  ];
  metacarpalPhalangealNode.contentChecklist = {
    ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true,
    operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true,
    oralPresentation:true, examinerDefence:true, spacedReview:true,
  };
}

// Tissue expansion: directly inspected Janis Essentials Chapter 6 and Q&A Companion Chapter 6.
const tissueExpansionNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Tissue expansion');
if (tissueExpansionNode) {
  tissueExpansionNode.sourceStatus = 'source-mapped';
  tissueExpansionNode.objectives = [
    'Explain creep, stress relaxation and the biological tissue changes associated with expansion',
    'Select expander design, size, shape, port and anatomical plane',
    'Plan incision orientation, pocket creation and initial inflation',
    'Describe safe expansion timing, filling endpoints and tissue-gain estimation',
    'Select appropriate clinical applications and recognise contraindications and complications',
  ];
  tissueExpansionNode.prerequisites = ['Wound healing', 'Basics of flaps', 'Perforator flaps', 'Reconstructive ladder'];
  tissueExpansionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 6: Tissue Expansion', pages: 'pp. 69–81', verified: true, note: 'Directly inspected for tissue response, expander design, operative placement, expansion process, tissue estimation, clinical applications and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 6: Tissue Expansion', pages: 'pp. 54–62', verified: true, note: 'Directly inspected for tissue changes, expander subtypes, breast and scalp applications, planning, filling endpoints, tissue estimation and complications.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Head and Neck — Technical Skills and Procedures; Ear — Knowledge', pages: 'pp. 67, 76', verified: true, note: 'Directly mapped to the intermediate technical skill of managing tissue expansion in the head and neck and the basic knowledge objective of understanding tissue-expansion principles.' },
  ];
  tissueExpansionNode.uemsCompetencies = [
    'Basic knowledge: principles of tissue expansion',
    'Intermediate technical skill: perform or manage tissue expansion in the head and neck',
  ];
  tissueExpansionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}



// NPWT: directly inspected Janis Chapter 10 and Q&A Companion Chapter 10.
const npwtNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Negative Pressure Wound Therapy');
if (npwtNode) {
  npwtNode.sourceStatus = 'source-mapped';
  npwtNode.objectives = [
    'Define NPWT and explain fluid-based and mechanical mechanisms',
    'Differentiate macrostrain and microstrain',
    'Describe dressing components, pressure modes and pressure selection',
    'Recognise indications and contraindications',
    'Explain applications in extremity wounds, sternal infection and open abdomen',
    'Describe graft bolstering, closed-incision NPWT and complications',
  ];
  npwtNode.prerequisites = ['Wound healing', 'Wound closure', 'Complex wound management', 'Skin grafting'];
  npwtNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 10: Negative Pressure Wound Therapy', pages: 'pp. 121–130', verified: true, note: 'Chapter and page mapping verified; content inspected for definition, mechanisms, application, pressure, instillation, ciNPWT, indications, contraindications, extremity and sternal applications, abdominal wall, grafting and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 10: Negative Pressure Wound Therapy', pages: 'pp. 88–94', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for mechanisms, macrostrain, microstrain, foam, pressure selection, dressing intervals and clinical application.' },
  ];
  npwtNode.uemsCompetencies = [];
  npwtNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

// Biomaterials: directly inspected Janis Chapter 9 and Q&A Companion Chapter 9.
const biomaterialsNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Biomaterials');
if (biomaterialsNode) {
  biomaterialsNode.sourceStatus = 'source-mapped';
  biomaterialsNode.objectives = [
    'Classify autografts, allografts, xenografts and alloplasts',
    'Explain biocompatibility and the foreign body reaction',
    'Compare skin substitutes, dermal scaffolds and acellular dermal matrices',
    'Describe bone graft mechanisms and synthetic bone substitutes',
    'Compare permanent and resorbable implants and meshes',
    'Recognise red breast syndrome and investigate late peri-implant seroma for BIA-ALCL',
  ];
  biomaterialsNode.prerequisites = ['Wound healing', 'Wound closure', 'Skin grafting', 'Basics of flaps'];
  biomaterialsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 9: Biomaterials', pages: 'pp. 104–117', verified: true, note: 'Chapter and page mapping verified; content inspected for graft definitions, biocompatibility, foreign body response, skin substitutes, ADM, bone substitutes, permanent implants, resorbable polymers, mesh and BIA-ALCL.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 9: Biomaterials', pages: 'pp. 79–87', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for biomaterial classes, foreign body reaction, red breast syndrome, ADM, Integra, bone repair, synthetic substitutes, mesh and BIA-ALCL.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for Plastic, Reconstructive and Aesthetic Surgery, Version 2/2024', chapter: 'Theoretical knowledge', pages: 'p. 12', verified: true, note: 'The general theoretical-knowledge statement explicitly includes prosthetics and biomaterials within reconstructive practice. No separate Biomaterials syllabus competency or numeric competency code was identified; none is assigned.' },
  ];
  biomaterialsNode.uemsCompetencies = [];
  biomaterialsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

// Microsurgery: directly inspected Janis Chapter 8 and Q&A Companion Chapter 8.
const microsurgeryNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Microsurgery');
if (microsurgeryNode) {
  microsurgeryNode.sourceStatus = 'source-mapped';
  microsurgeryNode.objectives = [
    'Select patients for free tissue transfer and recognise relative contraindications',
    'Describe microsurgical equipment, vessel handling and anastomotic tests',
    'Choose end-to-end or end-to-side anastomosis and manage vessel size discrepancy',
    'Monitor free flaps and recognise arterial or venous compromise',
    'Explain urgent flap salvage, anticoagulation and tension-free nerve repair',
  ];
  microsurgeryNode.prerequisites = ['Basics of flaps', 'Perforator flaps', 'Reconstructive ladder'];
  microsurgeryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 8: Basics of Microsurgery', pages: 'pp. 88–104', verified: true, note: 'Chapter and page mapping verified; content inspected for indications, patient selection, equipment, vessel handling, anastomosis, vein grafts, size discrepancy, postoperative monitoring, flap failure, anticoagulation and microneural repair.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 8: Basics of Microsurgery', pages: 'pp. 69–78', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for patient selection, equipment, technical considerations, anastomotic options, monitoring, flap failure, anticoagulation and nerve repair.' },
  ];
  microsurgeryNode.uemsCompetencies = ['Basic knowledge: microcirculation, coagulation pathophysiology, microsurgical suture materials, magnification systems and amputated-part transfer','Intermediate knowledge: microvascular surgery principles, suture selection, operating-room setup, microscope/loupe optics, ischaemia-reperfusion injury, thrombosis and thrombolytic agents, amputation types and replantation','Advanced knowledge: no-reflow management, complicated replantation and free tissue transfer techniques','Basic clinical skill: prepare a patient for free tissue transfer','Intermediate clinical skill: manage thrombosis and use thrombolytic agents when indicated'];
  microsurgeryNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}

// VCA and transplant immunology: directly inspected Janis Chapter 7 and Q&A Companion Chapter 7.
const vcaNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Vascularized composite allografts and transplant immunology');
if (vcaNode) {
  vcaNode.sourceStatus = 'reviewed';
  vcaNode.objectives = [
    'Define transplant tissue types and vascularized composite allografts',
    'Explain HLA/MHC class I and class II antigen presentation',
    'Compare innate and adaptive immunity and donor recognition pathways',
    'Recognise rejection patterns and explain their mechanisms and timing',
    'Apply Banff grading to skin-containing VCA rejection',
    'Describe induction, maintenance and rescue immunosuppression and complications',
  ];
  vcaNode.prerequisites = ['Wound healing', 'Basics of flaps', 'Microsurgery', 'Reconstructive ladder'];
  vcaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 7: Vascularized Composite Allografts and Transplant Immunology', pages: 'pp. 82–87', verified: true, note: 'Chapter and page mapping verified; content inspected for graft definitions, HLA/MHC, innate/adaptive immunity, rejection pathways, VCA rejection, Banff grading and immunosuppression.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 7: Vascularized Composite Allografts and Transplant Immunology', pages: 'pp. 63–67', verified: true, note: 'Chapter and page mapping verified; content inspected for graft types, HLA, rejection, VCA antigenicity, Banff grading, maintenance therapy and immunosuppression complications.' },
  ];
  vcaNode.uemsCompetencies = [];
  vcaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Lasers: directly inspected Janis Chapter 11, Q&A Companion Chapter 11 and UEMS 2024 Technology domain.
const lasersNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Lasers');
if (lasersNode) {
  lasersNode.sourceStatus = 'source-mapped';
  lasersNode.objectives = [
    'Explain laser physics, selective photothermolysis and the parameters governing tissue interaction',
    'Select laser platforms by wavelength, chromophore, target depth and skin phototype',
    'Apply eye, fire, room and plume safety precautions',
    'Plan treatment for vascular and pigmented lesions, hair, tattoos and scars',
    'Compare ablative, non-ablative, fractional and full-field resurfacing',
    'Recognise complications and counsel patients about recovery and follow-up',
  ];
  lasersNode.prerequisites = ['Skin anatomy', 'Wound healing', 'Scar management'];
  lasersNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 11: Lasers in Plastic Surgery', pages: 'pp. 131–142', verified: true, note: 'Chapter and page mapping verified; content inspected for laser physics, selective photothermolysis, settings, safety, vascular and pigmented lesions, hair and tattoo removal, scar treatment, resurfacing, laser-assisted liposuction and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 11: Lasers in Plastic Surgery', verified: true, note: 'Chapter mapping verified; assessment concepts inspected for laser physics, target chromophores, common wavelengths, laser safety and tissue cooling.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'PRAS syllabus: Technology', pages: 'pp. 14–15', verified: true, note: 'Directly inspected; energy-based devices explicitly include lasers, radiofrequency, HIFU and plasma.' },
  ];
  lasersNode.uemsCompetencies = ['Technology: energy-based devices (lasers, radiofrequency, HIFU and plasma)','Aesthetic surgery: patient assessment, treatment selection, risks, benefits and complications'];
  lasersNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Anesthesia: directly inspected Janis Chapter 12 and Q&A Companion Chapter 12.
const anesthesiaNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Anesthesia');
if (anesthesiaNode) {
  anesthesiaNode.sourceStatus = 'source-mapped';
  anesthesiaNode.objectives = [
    'Assess perioperative risk and interpret ASA physical status',
    'Describe general anesthesia, airway management and emergence',
    'Compare local infiltration, peripheral nerve blocks, Bier block and neuraxial techniques',
    'Explain local anesthetic classes, additives, topical agents and sustained-release formulations',
    'Calculate local anesthetic doses and recognise and manage LAST, including methemoglobinaemia',
    'Apply epinephrine safety principles, malignant-hyperthermia precautions and postoperative monitoring',
  ];
  anesthesiaNode.prerequisites = ['Basic physiology', 'Pharmacology', 'Patient assessment'];
  anesthesiaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 12: Anesthesia', pages: 'pp. 143–158', verified: true, note: 'Chapter and page mapping verified; content inspected for preoperative assessment, ASA classification, general anesthesia, airway and induction agents, local anesthetic pharmacology, epinephrine, Bier block, neuraxial and topical techniques, liposomal bupivacaine, toxicity and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 12: Anesthesia', pages: 'pp. 105–117', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for ASA status, induction agents, malignant hyperthermia, local anesthetic action and pharmacology, dose calculations, additives and epinephrine, toxicity, Bier block, neuraxial techniques, conscious sedation, topical agents and fasting.' },
  ];
  anesthesiaNode.uemsCompetencies = [];
  anesthesiaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Pain management in plastic surgery: directly inspected Janis Chapter 13 and Q&A Companion Chapter 13.
const painManagementNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Pain management in plastic surgery');
if (painManagementNode) {
  painManagementNode.sourceStatus = 'source-mapped';
  painManagementNode.objectives = [
    'Differentiate acute pain from chronic persistent postsurgical pain',
    'Recognise consequences of inadequate analgesia and opioid adverse effects',
    'Identify risk factors for persistent opioid use and apply opioid stewardship',
    'Construct multimodal analgesic plans using local, regional and systemic agents',
    'Apply ERAS principles and safe discharge counselling',
  ];
  painManagementNode.prerequisites = ['Pain physiology', 'Pharmacology', 'Anesthesia'];
  painManagementNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 13: Pain Management in Plastic Surgery', pages: 'pp. 159–167', verified: true, note: 'Chapter and page mapping verified; content inspected for pain physiology, consequences of inadequate pain control, opioid stewardship and persistent use, safe storage/diversion, multimodal analgesia, paracetamol and NSAIDs, ketamine, gabapentinoids, local/regional techniques including TAP block and liposomal bupivacaine, and ERAS principles for breast reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 13: Pain Management in Plastic Surgery', pages: 'pp. 118–125', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for postoperative opioid prescribing, persistent use and risk factors, opioid-related complications, oral versus intravenous paracetamol, NSAID cautions, ketamine, gabapentinoid safety, ERAS elements for breast reconstruction and multimodal analgesia.' },
  ];
  painManagementNode.uemsCompetencies = [];
  painManagementNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Photography: directly inspected Janis Chapter 14 and Q&A Companion Chapter 14.
const photographyNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Photography');
if (photographyNode) {
  photographyNode.sourceStatus = 'source-mapped';
  photographyNode.objectives = [
    'Explain the clinical, educational, communication and medicolegal roles of clinical photography',
    'Standardise photographic views, scale, camera position, focal length, lighting and colour',
    'Explain aperture, shutter speed, depth of field, resolution and image formats',
    'Select reproducible facial, lip, nasal, breast and body photographic series',
    'Apply consent, privacy, secure storage and metadata principles',
    'Describe three-dimensional imaging and its limitations',
  ];
  photographyNode.prerequisites = ['Basic clinical documentation', 'Patient consent and confidentiality', 'Basic digital imaging'];
  photographyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 14: Photography for the Plastic Surgeon', pages: 'pp. 170–193', verified: true, note: 'Chapter and page mapping verified; content inspected for standardised photography, camera terminology, focal length and lens selection, lighting and colour, face/neck, rhinoplasty, lip, body and breast series, operating-room infection control, 3D imaging, consent, privacy, secure storage and metadata.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 14: Photography for the Plastic Surgeon', pages: 'pp. 125–135', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for standardisation, optical versus digital zoom, focal length, depth of field, image resolution, facial positioning, dynamic rhinoplasty views, body and breast series, consent, storage and metadata.' },
  ];
  photographyNode.uemsCompetencies = [];
  photographyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Complication prevention: Chapter 15 source mapping.
const complicationPreventionNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Complication prevention');
if (complicationPreventionNode) {
  complicationPreventionNode.sourceStatus = 'source-mapped';
  complicationPreventionNode.objectives = [
    'Identify patient, procedure and system factors that increase perioperative risk',
    'Optimise comorbidities, smoking status, nutrition, medications and expectations',
    'Apply infection prevention, antibiotic timing and VTE risk assessment',
    'Use the WHO surgical safety checklist and structured team communication',
    'Anticipate procedure-specific complications and plan risk-reduction measures',
  ];
  complicationPreventionNode.prerequisites = ['Wound healing', 'Perioperative assessment', 'Basic surgical principles'];
  complicationPreventionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 15: Decreasing Complications in Plastic Surgery', pages: 'pp. 194–211', verified: true, note: 'Chapter and page mapping verified; content inspected for comorbidity optimisation, communication, smoking and cotinine testing, nutrition, decolonisation and skin antisepsis, antibiotic timing and stewardship, VTE risk, WHO checklist, positioning, normothermia, scar management, postoperative adjuncts and procedure-specific risk reduction. Revalidated against the compiled 10-section lesson and 18-question bank.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 15: Decreasing Complications in Plastic Surgery', pages: 'pp. 136–150', verified: true, note: 'Chapter and page mapping verified; questions and explanations inspected for optimisation, smoking cessation, MRSA decolonisation, skin antisepsis, Caprini risk, WHO checklist, antibiotic administration and stewardship, prone positioning, postoperative steroids, scar management and normothermia.' },
  ];
  complicationPreventionNode.uemsCompetencies = [];
  complicationPreventionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true };
}


// Skin anatomy: Chapter 16 source mapping and UEMS 2024 basic-science alignment.
const skinAnatomyNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Skin anatomy');
if (skinAnatomyNode) {
  skinAnatomyNode.sourceStatus = 'source-mapped';
  skinAnatomyNode.objectives = [
    'Describe the development, anatomy and physiology of the epidermis, dermis and skin appendages',
    'Identify epidermal strata and the principal cellular components of skin',
    'Explain dermal collagen, elastin, ground substance and their histological distribution',
    'Describe cutaneous sensory receptors and the organisation of cutaneous vascular plexuses',
    'Recognise histological changes of intrinsic ageing, photoageing and selected inherited connective-tissue disorders',
    'Relate skin thickness, tissue quality and vascularity to plastic-surgical planning',
  ];
  skinAnatomyNode.prerequisites = ['Basic cell biology', 'Wound healing'];
  skinAnatomyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 16: The Basics of Skin', pages: 'pp. 215–222', verified: true, note: 'Chapter and page mapping verified; content inspected for skin functions, embryology, epidermal strata and cells, papillary/reticular dermis, extracellular matrix, appendages, sensory receptors, cutaneous vascular plexuses, ageing and inherited connective-tissue disorders.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 16: The Basics of Skin', pages: 'pp. 151–157', verified: true, note: 'Chapter and page mapping verified; questions and answer explanations inspected for epidermal cells, strata, sensory receptors, dermal structure, collagen types and connective-tissue disorders.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery — Basic Sciences and Skin Assessment', pages: 'p. 127', verified: true, note: 'Directly inspected; curriculum requires skin development, anatomy and physiology, epidermal/dermal layers, appendages, histopathology, body-surface anatomy and vascular, neuronal and lymphatic supply/drainage. Regional vascular, neuronal and lymphatic maps remain assigned to relevant regional anatomy topics.' },
  ];
  skinAnatomyNode.uemsCompetencies = [
    'Skin and Soft Tissue Surgery: Basic Sciences and Skin Assessment — development, anatomy and physiology of skin',
    'Skin and Soft Tissue Surgery: Basic Sciences and Skin Assessment — epidermal and dermal layers, appendageal structures and histopathology',
    'Skin and Soft Tissue Surgery: Basic Sciences and Skin Assessment — vascular, neuronal and lymphatic supply/drainage (regional detail addressed in regional anatomy topics)',
  ];
  skinAnatomyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, case: true, recall: true, oralPresentation: true };
}


// Benign and Premalignant Skin Lesions: Chapter 20 mapping directly inspected; lesson is source-inspected, not clinically approved.
const skinCancerNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Benign and Premalignant Skin Lesions');
if (skinCancerNode) {
  skinCancerNode.sourceStatus = 'source-mapped';
  skinCancerNode.objectives = [
    'Assess benign and suspicious skin lesions using focused history and systematic examination',
    'Recognise common melanocytic naevi and benign pigmented mimics of melanoma',
    'Differentiate common benign non-pigmented lesions including cysts, lipomas and dermatofibroma',
    'Recognise actinic keratosis, Bowen disease and lesions with malignant potential',
    'Select appropriate diagnostic assessment, biopsy and follow-up for uncertain lesions',
  ];
  skinCancerNode.prerequisites = ['Skin anatomy', 'Wound closure', 'Scar management', 'Skin grafting'];
  skinCancerNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma — benign pigmented mimics and premalignant lesions', pages: 'pp. 255–265', verified: true, note: 'Content inspected for benign pigmented lesions that may mimic melanoma and the premalignant keratinocytic lesion context; focused BCC/cSCC and melanoma management is covered in separate lessons.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 181–197', verified: true, note: 'Chapter mapping inspected for aligned clinical assessment and differential-diagnosis reinforcement; no source question text is reproduced.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery — Basic Sciences and Skin Assessment', pages: 'pp. 127–128', verified: true, note: 'Directly inspected for benign pigmented/non-pigmented lesions, naevi, epidermal cysts, lipomas, dermatofibroma, keratoacanthoma, pilomatrixoma, actinic keratosis, Bowen disease and pyogenic granuloma.' },
  ];
  skinCancerNode.uemsCompetencies = [
    'Focused history and diagnostic features of benign pigmented and non-pigmented skin lesions',
    'Clinical recognition of melanocytic naevi, lentigines and benign pigmented mimics',
    'Recognition of epidermal cysts, lipomas, dermatofibroma, keratoacanthoma and pilomatrixoma',
    'Recognition of actinic keratosis, Bowen disease and chronic lesions with malignant potential',
    'Appropriate use and limitations of dermoscopy, imaging and diagnostic biopsy',
  ];
  skinCancerNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

 
// Soft-tissue sarcoma: Janis Chapter 96 and UEMS 2024 Sarcoma syllabus directly inspected.
const softTissueSarcomaNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Soft-tissue sarcoma');
if (softTissueSarcomaNode) {
  softTissueSarcomaNode.sourceStatus = 'source-mapped';
  softTissueSarcomaNode.objectives = [
    'Recognise clinical warning features of soft-tissue sarcoma and distinguish suspicious masses from common benign mimics',
    'Plan focused history, examination and neurovascular assessment',
    'Select appropriate imaging and histological diagnostic methods',
    'Understand classification, grading, staging and patterns of spread',
    'Plan biopsy access so the tract can be removed with definitive resection',
    'Discuss marginal, wide and compartmental resection, limb preservation and MDT treatment',
    'Plan reconstruction and follow-up according to the defect and adjuvant treatment',
  ];
  softTissueSarcomaNode.prerequisites = ['Soft-tissue anatomy', 'Wound healing', 'Flap principles'];
  softTissueSarcomaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 96: Benign and Malignant Masses of the Hand', pages: 'pp. 1337–1353', verified: true, note: 'Content inspected for hand soft-tissue sarcoma presentation, imaging, biopsy principles, histological subtypes and management.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 96: Benign and Malignant Masses of the Hand', pages: 'pp. 846–848', verified: true, note: 'Answer explanations inspected for red flags, MRI, core needle biopsy, biopsy-tract planning and sarcoma treatment principles. Learner-facing questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Sarcoma', pages: 'pp. 142–144', verified: true, note: 'Directly inspected for sarcoma classification, grading, staging, imaging, biopsy access, resection options, limb preservation, radiotherapy, chemotherapy, reconstruction and follow-up.' },
  ];
  softTissueSarcomaNode.uemsCompetencies = [
    'Sarcoma: diagnosis and management of all forms of soft-tissue sarcoma',
    'Clinical features, differential diagnosis, classification, grading, staging and patterns of spread',
    'Imaging modalities and methods for obtaining histological diagnosis; correct positioning of biopsy access',
    'Resection options, limb-preserving surgery and adjuvant radiotherapy',
    'Reconstruction options according to anatomical site and defect analysis',
    'MDT management, systemic therapy and follow-up',
  ];
  softTissueSarcomaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// DFSP remains a crosswalk-only subtype node until a directly inspected Study Room source supports subtype-specific teaching.
const dfspNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'DFSP');
if (dfspNode) {
  dfspNode.sourceStatus = 'unmapped';
  dfspNode.prerequisites = ['Benign and Premalignant Skin Lesions', 'Soft-tissue sarcoma'];
  dfspNode.objectives = ['Subtype-specific DFSP teaching is deferred pending direct inspection of an approved Study Room source.'];
}


// Burns: Chapter 21 and UEMS 2024 pages 41–44 directly inspected; source-inspected, not clinically approved.
const burnsNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Burns');
if (burnsNode) {
  burnsNode.sourceStatus = 'source-mapped';
  burnsNode.objectives = [
    'Assess burn mechanism, depth, extent and associated life-threatening injury',
    'Apply an organised primary survey and recognise inhalation injury',
    'Estimate TBSA and plan goal-directed fluid resuscitation',
    'Recognise specialist transfer criteria and indications for escharotomy or fasciotomy',
    'Explain early excision, wound coverage, reconstruction and rehabilitation principles',
  ];
  burnsNode.prerequisites = ['Skin anatomy', 'Wound healing', 'Skin grafting', 'ATLS principles'];
  burnsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 21: Burns', pages: 'pp. 276–289', verified: true, note: 'Chapter and page mapping verified; content inspected for burn depth, TBSA, inhalation injury, electrical and chemical burns, fluid resuscitation, escharotomy, excision, coverage and reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 21: Burns', pages: 'pp. 201–207 and answer explanations', verified: true, note: 'Chapter mapping verified; question explanations inspected for the five Rs, burn depth, TBSA, resuscitation, nutrition, infection and critical care.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Burns: classification, primary management, transfer, resuscitation, critical care and early surgery', pages: 'pp. 41–44', verified: true, note: 'Directly inspected for initial management, adult/child assessment, transfer, inhalation/chemical/electrical injury, burn resuscitation, critical care, escharotomy/fasciotomy, early surgery, MDT and rehabilitation.' },
  ];
  burnsNode.uemsCompetencies = [
    'Burn classification, primary management and transfer: history, severity assessment, limb vascular status and compartment syndrome recognition',
    'Burns resuscitation and critical care: airway, burn shock, inhalation injury, wound management, nutrition and metabolic response',
    'Burns early surgery: excision, debridement, temporary and definitive coverage',
    'Technical skills: TBSA/depth assessment, dressings, escharotomy, fasciotomy and airway management',
    'MDT coordination, paediatric fluid regimes, antibiotic stewardship and rehabilitation',
  ];
  burnsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Vascular anomalies: Essentials Chapter 22 and UEMS 2024 pages 145–146 directly inspected.
const vascularAnomaliesNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Vascular anomalies');
if (vascularAnomaliesNode) {
  vascularAnomaliesNode.sourceStatus = 'source-mapped';
  vascularAnomaliesNode.objectives = [
    'Apply current ISSVA terminology to vascular tumours and malformations',
    'Distinguish infantile and congenital haemangiomas from vascular malformations',
    'Recognise associated syndromes, high-risk features and complications',
    'Select appropriate clinical and imaging investigations',
    'Plan medical, laser, interventional radiology and surgical treatment with the MDT',
  ];
  vascularAnomaliesNode.prerequisites = ['Skin anatomy', 'Paediatric assessment', 'Basic vascular anatomy'];
  vascularAnomaliesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 22: Vascular Anomalies', pages: 'pp. 291–300', verified: true, note: 'Chapter and page mapping verified; content inspected for ISSVA classification, infantile/congenital haemangiomas, capillary, venous, lymphatic and arteriovenous malformations, syndromes, imaging and treatment.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 22: Vascular Anomalies', pages: 'pp. 209–219', verified: true, note: 'Chapter mapping and question explanations inspected for haemangioma epidemiology, natural history, propranolol/timolol, complications, malformations and syndromic associations.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Vascular Anomalies', pages: 'pp. 145–146', verified: true, note: 'Directly inspected for classification, flow distinction, syndromes, imaging, pharmacological treatment, laser, sclerotherapy, embolisation, surgery, MDT and handheld Doppler skills.' },
  ];
  vascularAnomaliesNode.uemsCompetencies = [
    'Classification and natural history of common vascular tumours and malformations; distinguish high- and low-flow lesions',
    'Recognise PHACE, Kasabach–Merritt, Sturge–Weber, Klippel–Trenaunay, Parkes Weber and hereditary haemorrhagic telangiectasia',
    'Select ultrasound, MRI, CT and angiography and understand their safety considerations',
    'Explain pharmacological, laser, sclerotherapy, embolisation and surgical options and complications',
    'Use handheld Doppler and coordinate specialist multidisciplinary care',
  ];
  vascularAnomaliesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Congenital melanocytic nevi: Essentials Chapter 23 and UEMS skin requirements directly inspected.
const congenitalMelanocyticNeviNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Congenital melanocytic nevi');
if (congenitalMelanocyticNeviNode) {
  congenitalMelanocyticNeviNode.sourceStatus = 'source-mapped';
  congenitalMelanocyticNeviNode.objectives = [
    'Classify CMN by projected adult size, distribution and clinical phenotype',
    'Assess melanoma and neurocutaneous melanosis risk without overstating uncertain estimates',
    'Recognise suspicious change and plan appropriate biopsy and imaging',
    'Discuss surveillance, indications for treatment and reconstructive options',
    'Provide individualised counselling and coordinate multidisciplinary care',
  ];
  congenitalMelanocyticNeviNode.prerequisites = ['Skin anatomy', 'Benign and Premalignant Skin Lesions', 'Paediatric assessment'];
  congenitalMelanocyticNeviNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 23: Congenital Melanocytic Nevi', pages: 'pp. 301–306', verified: true, note: 'Chapter and page mapping verified; content inspected for classification, histology, natural history, neurocutaneous melanosis, melanoma risk, surveillance and surgical reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 23: Congenital Melanocytic Nevi', pages: 'pp. 217–220', verified: true, note: 'Chapter mapping and answer explanations inspected for giant CMN, histology, malignant transformation, surveillance, management and neurocutaneous melanosis.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery — Skin Assessment and Neoplasia', pages: 'pp. 127, 130–131', verified: true, note: 'Directly inspected for melanocytic naevi including giant lesions and risk of malignant transformation, alongside skin tumour assessment and management competencies.' },
  ];
  congenitalMelanocyticNeviNode.uemsCompetencies = [
    'Assess congenital and giant melanocytic naevi and recognise risk features for malignant transformation',
    'Select appropriate diagnostic assessment, imaging and biopsy for suspicious lesions',
    'Explain surveillance, excision and reconstructive options with their limitations',
    'Coordinate multidisciplinary care and counsel patients and families about uncertainty and residual risk',
  ];
  congenitalMelanocyticNeviNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Focused melanoma module: Chapter 20 and UEMS skin-neoplasia requirements directly inspected.
const melanomaFocusedNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Melanoma');
if (melanomaFocusedNode) {
  melanomaFocusedNode.sourceStatus = 'source-mapped';
  melanomaFocusedNode.objectives = [
    'Recognise melanoma subtypes and clinical warning signs',
    'Select an appropriate diagnostic biopsy and interpret prognostic histology',
    'Apply current melanoma staging and stage-appropriate investigations',
    'Explain wide local excision margins and sentinel lymph node biopsy',
    'Coordinate regional and advanced disease management with the melanoma MDT',
    'Plan reconstruction without compromising oncologic clearance',
  ];
  melanomaFocusedNode.prerequisites = ['Skin anatomy', 'Benign and Premalignant Skin Lesions', 'Congenital melanocytic nevi'];
  melanomaFocusedNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 255–275', verified: true, note: 'Chapter and page mapping verified; content inspected for melanoma biology, subtypes, diagnostic biopsy, Breslow thickness, staging, excision, SLNB, advanced disease and reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 181–197', verified: true, note: 'Chapter mapping and answer explanations inspected for melanoma subtypes, prognostic factors, AJCC staging, surgical margins, nodal staging, advanced therapy and follow-up.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery; Skin-related Neoplasia of the Head & Neck; Primary Treatment of Skin-related Neoplasia', pages: 'pp. 127–132', verified: true, note: 'Directly inspected for melanoma histological classification, staging, prognostic factors, melanoma biology, metastasis, adjuvant/neoadjuvant therapy, MDT and reconstructive options.' },
    { sourceId: 'guideline', title: 'Amaral et al., ESMO Clinical Practice Guideline: Cutaneous melanoma — diagnosis, treatment and follow-up (Annals of Oncology, 2025;36(1):10–30)', chapter: 'ESMO guideline update approved November 2024', pages: 'Recommendations for AJCC staging, excision margins, SLNB, nodal management, imaging and systemic treatment', verified: true, note: 'Used to reconcile older textbook recommendations with contemporary European practice, including AJCC 8 staging, current WLE margins, SLNB thresholds, no routine CLND after positive SLNB and stage-appropriate imaging/systemic treatment.' },
  ];
  melanomaFocusedNode.uemsCompetencies = [
    'Demonstrate knowledge of melanoma biology, staging and prognostic factors',
    'Assess suspicious lesions and regional lymph nodes and initiate appropriate investigations',
    'Explain surgical treatment, sentinel node staging and reconstructive options',
    'Understand current adjuvant and neoadjuvant systemic treatment principles and MDT care',
  ];
  melanomaFocusedNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Non-melanoma skin cancer: source-inspected BCC and cSCC mapping.
const nonMelanomaNode = curriculumRegistry.find(n => n.domain === 'Skin & Soft Tissue' && n.topic === 'Non-melanoma skin cancer');
if (nonMelanomaNode) {
  nonMelanomaNode.sourceStatus = 'source-mapped';
  nonMelanomaNode.objectives = [
    'Differentiate BCC and cSCC biology and clinical behaviour',
    'Stratify BCC and cSCC using site, size, histology, recurrence and host factors',
    'Select biopsy, imaging and nodal investigations appropriately',
    'Choose standard excision, Mohs or staged margin control',
    'Plan reconstruction without compromising oncologic clearance',
  ];
  nonMelanomaNode.prerequisites = ['Skin anatomy', 'Benign and Premalignant Skin Lesions', 'Wound closure', 'Skin grafting'];
  nonMelanomaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 255–275', verified: true, note: 'Chapter text inspected for BCC and cSCC biology, histological subtypes, recurrence risk, surgery, margin control, nodal assessment and reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 20: Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma', pages: 'pp. 181–197', verified: true, note: 'Question explanations inspected for BCC risk stratification, Mohs indications, excision and cSCC high-risk features. Original PLASTQUEST questions are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Skin and Soft Tissue Surgery; Primary Treatment of Skin-related Neoplasia', pages: 'pp. 127–132', verified: true, note: 'Competency requirements inspected for skin lesion assessment, histological classification, staging, prognostic factors, margins, imaging, nodal sampling, MDT and reconstruction.' },
  ];
  nonMelanomaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
  nonMelanomaNode.uemsCompetencies = [
    'Primary treatment of skin-related neoplasia: BCC and SCC histology, staging, prognostic factors and excision margins',
    'Focused skin history, examination and assessment of immunosuppression and exposure risks',
    'Interpretation of skin histopathology and cytological/histological nodal sampling',
    'Use of staged histological clearance and appropriate imaging',
    'MDT planning and reconstruction after oncologic excision',
  ];
}


// Head and neck embryology: Chapter 24 source and UEMS mapping.
const headNeckEmbryologyNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Head and neck embryology');
if (headNeckEmbryologyNode) {
  headNeckEmbryologyNode.sourceStatus = 'source-mapped';
  headNeckEmbryologyNode.objectives = [
    'Relate germ layers and neural crest to craniofacial development',
    'Describe pharyngeal arch derivatives and their nerve supply',
    'Differentiate pharyngeal grooves and pouches and explain branchial anomalies',
    'Explain facial prominence fusion and the embryological basis of clefts',
    'Describe palate, tongue, thyroid and external-ear development',
  ];
  headNeckEmbryologyNode.prerequisites = ['Basic anatomy', 'Basic cell biology'];
  headNeckEmbryologyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 24: Head and Neck Embryology', pages: 'pp. 309–314', verified: true, note: 'Chapter text inspected for germ-layer derivatives, pharyngeal arches/grooves/pouches, facial prominences, cleft embryology, palate, tongue and external ear.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 24: Head and Neck Embryology', pages: 'pp. 229–232', verified: true, note: 'Answer explanations inspected for pharyngeal groove and pouch derivatives, thyroid descent, tongue innervation, craniofacial bone formation and facial prominence fusion. PLASTQUEST questions are newly authored.' },
    { sourceId: 'external-review', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom, 3rd ed.', chapter: 'Chapter 49: Head and Neck Embryology', pages: 'pp. 475–481', verified: true, note: 'Directly inspected branchial apparatus and arch derivatives, branchial anomalies, facial prominence development, palate, auricle, tongue and thyroglossal duct content as a supporting board-review cross-check.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Head and Neck Surgery — Basic Sciences and Head & Neck Assessment; Craniofacial Surgery — General Principles', pages: 'pp. 60, 73', verified: true, note: 'Directly inspected requirements for head and neck embryology and pharyngeal arch development, including syndromes arising from developmental pathology.' },
  ];
  headNeckEmbryologyNode.uemsCompetencies = [
    'Demonstrate knowledge of head and neck embryology',
    'Demonstrate knowledge of pharyngeal arch development and syndromes arising from developmental pathology',
    'Describe the embryology of the craniofacial complex',
  ];
  headNeckEmbryologyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, recall: true };
}


// Surgical treatment of migraine headaches — Essentials Chapter 25 / UEMS 2024.
const migraineSurgeryNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Surgical treatment of migraine headaches');
if (migraineSurgeryNode) {
  migraineSurgeryNode.sourceStatus = 'source-mapped';
  migraineSurgeryNode.objectives = [
    'Describe migraine trigger-site anatomy involving trigeminal and upper cervical sensory nerves',
    'Explain neurologist-led candidate selection and multidisciplinary assessment',
    'Describe diagnostic localisation methods and principles of site-specific decompression',
    'Discuss outcomes, complications and limitations of the evidence',
  ];
  migraineSurgeryNode.prerequisites = ['Head and neck anatomy', 'Peripheral nerve anatomy'];
  migraineSurgeryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 25: Surgical Treatment of Migraine Headaches', pages: 'pp. 315–328', verified: true, note: 'Chapter text inspected for trigger-site anatomy, selection, work-up, procedures and outcomes.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 25: Surgical Treatment of Migraine Headaches', pages: 'pp. 233–239', verified: true, note: 'Chapter questions and answer explanations inspected; PLASTQUEST assessment items are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Hand Surgery — peripheral nerve knowledge', pages: 'p. 92', verified: true, note: 'UEMS explicitly includes principles of migraine surgery in the peripheral nerve knowledge syllabus.' },
    { sourceId: 'external-review', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom', chapter: 'Chapter 53: Surgical Management of Migraine Headaches', pages: 'pp. 518–519', verified: true, note: 'Used as a supporting board-review cross-check, not as a substitute for primary-source clinical guidance.' },
  ];
  migraineSurgeryNode.uemsCompetencies = ['Demonstrate knowledge of the principles of migraine surgery'];
  migraineSurgeryNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Craniosynostosis — Essentials Chapter 26 / UEMS 2024.
const craniosynostosisNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Craniosynostosis');
if (craniosynostosisNode) {
  craniosynostosisNode.sourceStatus = 'source-mapped';
  craniosynostosisNode.objectives = [
    'Explain cranial suture growth and the pathophysiology of premature fusion',
    'Recognise common single-suture head shapes and distinguish synostotic from deformational plagiocephaly',
    'Identify syndromic craniosynostosis patterns and associated functional risks',
    'Assess for raised intracranial pressure and select appropriate investigations',
    'Plan multidisciplinary treatment, timing and surgical options',
  ];
  craniosynostosisNode.prerequisites = ['Head and neck embryology', 'Craniofacial anatomy'];
  craniosynostosisNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 26: Craniosynostosis', pages: 'pp. 329–345', verified: true, note: 'Chapter text inspected for cranial growth, suture-specific morphology, syndromic patterns, raised ICP, diagnostic work-up, timing and operative options.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 26: Craniosynostosis', pages: 'pp. 241–253', verified: true, note: 'Question explanations inspected for pathophysiology, differential diagnosis, syndromes, raised ICP, surgical goals and perioperative blood-loss risk. PLASTQUEST questions are newly authored.' },
    { sourceId: 'external-review', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom, 3rd ed.', chapter: 'Chapter 60: Craniosynostosis', pages: 'pp. 583–590', verified: true, note: 'Directly inspected for Virchow principle, cranial morphology, synostotic versus deformational plagiocephaly, syndrome genetics and suture-specific head shapes.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniosynostosis', pages: 'pp. 63–64', verified: true, note: 'Directly inspected for single-suture and syndromic management, phenotypes, genetics, raised ICP, MDT care, airway and globe risks, distraction and craniofacial procedures.' },
  ];
  craniosynostosisNode.uemsCompetencies = [
    'Management of single-suture and syndromic craniosynostosis',
    'Recognise elevated intracranial pressure and compromised airway',
    'Formulate a multidisciplinary plan for surgical correction',
    'Understand indications for distraction osteogenesis and fronto-orbital and midface procedures',
  ];
  craniosynostosisNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Craniofacial clefts — Essentials Chapter 27 / UEMS 2024 tissue-deficiency module.
const craniofacialCleftsNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Craniofacial clefts');
if (craniofacialCleftsNode) {
  craniofacialCleftsNode.sourceStatus = 'source-mapped';
  craniofacialCleftsNode.objectives = [
    'Describe facial embryology and the main theories of cleft pathogenesis',
    'Use Tessier classification to locate and describe craniofacial clefts',
    'Recognise key clinical patterns and associated anomalies',
    'Assess airway, nutrition, vision, hearing, cranial and neurological risks',
    'Plan staged multidisciplinary reconstruction while respecting growth',
  ];
  craniofacialCleftsNode.prerequisites = ['Head and neck embryology', 'Craniofacial anatomy', 'Craniosynostosis'];
  craniofacialCleftsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 27: Craniofacial Clefts', pages: 'pp. 346–356', verified: true, note: 'Chapter text inspected for facial embryology, pathogenesis theories, Tessier classification, individual cleft patterns, reconstruction goals and staged timing.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 27: Craniofacial Clefts', pages: 'pp. 252–255', verified: true, note: 'Questions and explanations inspected for facial embryology, Tessier clefts, Treacher Collins, Goldenhar, cleft 7, cleft 14 and cleft 30. PLASTQUEST items are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniofacial Syndromes of Tissue Deficiency', pages: 'pp. 66–67', verified: true, note: 'Directly inspected for Tessier classification, developmental pathology, airway management, MDT assessment, growth-aware planning and secondary procedures.' },
  ];
  craniofacialCleftsNode.uemsCompetencies = [
    'Recognise and understand the developmental pathology and natural history of craniofacial clefts',
    'Demonstrate knowledge of Tessier classification',
    'Manage compromised airway and protect vital structures',
    'Plan staged treatment considering facial growth',
    'Formulate secondary-procedure plans within a multidisciplinary team',
  ];
  craniofacialCleftsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Distraction osteogenesis — Essentials Chapter 28 / UEMS 2024 craniofacial competencies.
const distractionOsteogenesisNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Distraction osteogenesis');
if (distractionOsteogenesisNode) {
  distractionOsteogenesisNode.sourceStatus = 'source-mapped';
  distractionOsteogenesisNode.objectives = [
    'Explain the biology and histological zones of the distraction regenerate',
    'Describe soft-tissue histogenesis and the phases of distraction',
    'Differentiate latency, rate, rhythm, activation and consolidation',
    'Compare external and internal distraction devices and their trade-offs',
    'Identify craniofacial indications and plan mandibular and midface distraction',
    'Prevent, recognise and manage technical errors and complications',
  ];
  distractionOsteogenesisNode.prerequisites = ['Craniofacial anatomy', 'Craniosynostosis', 'Craniofacial clefts', 'Bone healing'];
  distractionOsteogenesisNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 28: Distraction Osteogenesis', pages: 'pp. 357–362', verified: true, note: 'Chapter directly inspected for definition, regenerate histology, soft-tissue histogenesis, distraction protocol, indications, device comparison, mandibular and midface techniques, and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 28: Distraction Osteogenesis', pages: 'pp. 258–261', verified: true, note: 'Questions and explanations inspected for biological principle, regenerate zones, latency/rate/rhythm, device choice, mandibular indications and complications. PLASTQUEST items are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniofacial Surgery / Craniosynostosis', pages: 'pp. 63–64', verified: true, note: 'Directly inspected for distraction osteogenesis of the craniofacial skeleton, indications versus traditional techniques, device selection/application at all craniofacial levels and outcome-study knowledge.' },
  ];
  distractionOsteogenesisNode.uemsCompetencies = [
    'Explain distraction osteogenesis of the craniofacial skeleton',
    'Compare indications for distraction with traditional techniques',
    'Select and apply distraction devices at all levels of the craniofacial skeleton',
    'Demonstrate knowledge of outcomes and complications',
    'Understand distraction options in syndromic craniosynostosis and midface advancement',
  ];
  distractionOsteogenesisNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Lip reconstruction — Essentials Chapter 44 / Q&A Companion Chapter 44.
const lipReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Lip reconstruction');
if (lipReconstructionNode) {
  lipReconstructionNode.sourceStatus = 'source-mapped';
  lipReconstructionNode.objectives = [
    'Assess lip defects by site, width, depth, commissure involvement and functional impact',
    'Restore oral competence, sphincter continuity, sensation and aesthetic landmarks',
    'Select primary closure, vermilion flaps, Abbe, Estlander, Karapandzic and cheek advancement techniques',
    'Plan subtotal and total lip reconstruction, including free tissue transfer and sphincter support',
    'Recognise microstomia, oral incompetence and other complications',
  ];
  lipReconstructionNode.prerequisites = ['Facial anatomy', 'Local flap principles', 'Wound closure', 'Head and neck cancer principles'];
  lipReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 44: Lip Reconstruction', pages: 'pp. 590–604', verified: true, note: 'Inspected for lip anatomy, defect assessment, vermilion reconstruction, primary closure, Abbe, Estlander, Karapandzic, Bernard–Burow–Webster and large/total defects.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 44: Lip Reconstruction', pages: 'pp. 400–407', verified: true, note: 'Inspected for clinical decision-making, flap indications, staging, complications and case-based reconstruction choices.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck; Head and Neck Surgery', pages: 'pp. 19–21, 96–109', verified: true, note: 'Mapped to facial/lip assessment, reconstructive planning and head-and-neck soft-tissue reconstruction competencies; the specific lip flap algorithms are sourced to Janis Chapter 44.' },
  ];
  lipReconstructionNode.uemsCompetencies = [
    'Assess facial and perioral defects and formulate a patient-specific reconstructive plan',
    'Restore function and form using appropriate local, regional or free tissue transfer',
    'Manage complications and coordinate multidisciplinary care',
  ];
  lipReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Mandibular reconstruction — Essentials Chapter 45 / Q&A Companion Chapter 45.
const mandibularReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Mandibular reconstruction');
if (mandibularReconstructionNode) {
  mandibularReconstructionNode.sourceStatus = 'source-mapped';
  mandibularReconstructionNode.objectives = [
    'Assess mandibular defects by location, length, continuity, soft-tissue loss and expected adjuvant treatment',
    'Compare defect collapse, reconstruction plates, nonvascularised grafts and vascularised bone flaps',
    'Select fibula, iliac crest or scapular osseous free flaps according to bone and soft-tissue requirements',
    'Plan recipient vessels, composite reconstruction and dental rehabilitation',
    'Recognise flap, donor-site, bony union, hardware and functional complications',
    'Apply virtual planning and CAD/CAM to complex mandibular reconstruction',
  ];
  mandibularReconstructionNode.prerequisites = ['Head and neck anatomy', 'Basic oral surgery and occlusion', 'Microsurgery principles', 'Free flap monitoring', 'Head and neck oncology'];
  mandibularReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 45: Mandibular Reconstruction', pages: 'pp. 605–614', verified: true, note: 'Chapter directly inspected for defect assessment, collapse, plates, soft-tissue flaps, nonvascularised grafts, vascularised bone, fibula, DCIA, scapular and radial forearm flaps, CAD/CAM and key points.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 45: Mandibular Reconstruction', pages: 'pp. 408–415', verified: true, note: 'Question explanations inspected for principles, defect collapse, reconstruction plates, soft-tissue flaps, donor-flap comparison, fibula, DCIA, scapula and CAD/CAM. PLASTQUEST questions are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Head and Neck Surgery; Craniomaxillofacial and Orthognathic Surgery; Microsurgery', pages: 'pp. 68–74, 96–109, 121–124', verified: true, note: 'Mapped to head and neck assessment, diagnostic imaging, mandibular anatomy, reconstruction and microsurgical competencies; specific mandibular flap algorithms are grounded in Janis Chapter 45.' },
  ];
  mandibularReconstructionNode.uemsCompetencies = [
    'Assess head and neck disorders and select appropriate diagnostic imaging',
    'Plan reconstruction of complex head and neck defects using local, regional and free tissue transfer',
    'Demonstrate knowledge of vascularised bone transfer and microsurgical reconstruction',
    'Coordinate oncologic, dental, speech and swallowing rehabilitation',
  ];
  mandibularReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Cleft lip — Essentials Chapter 29 / UEMS 2024 Cleft Lip and Palate syllabus.
const cleftLipNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Cleft lip');
if (cleftLipNode) {
  cleftLipNode.sourceStatus = 'source-mapped';
  cleftLipNode.objectives = [
    'Classify cleft lip and describe normal upper-lip and cleft nasal anatomy',
    'Assess feeding, growth, associated anomalies and family needs',
    'Explain presurgical orthopedics and the timing of staged cleft care',
    'Compare unilateral and bilateral cleft lip repair principles',
    'Describe primary nasal correction, postoperative care and complications',
    'Assess secondary cleft lip and nasal deformity and plan within the cleft MDT',
  ];
  cleftLipNode.prerequisites = ['Head and neck embryology', 'Craniofacial anatomy'];
  cleftLipNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 29: Cleft Lip', pages: 'pp. 363–375', verified: true, note: 'Chapter inspected for normal and pathological lip/nasal anatomy, classification, feeding, presurgical preparation, timing, unilateral and bilateral repair, complications and secondary management.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 29: Cleft Lip', pages: 'pp. 262–267', verified: true, note: 'Questions and explanations inspected for demographics, anatomy, feeding, presurgical orthopedics, timing, Millard/Fisher principles and whistle deformity. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Cleft Lip / Palate — Primary and Secondary Management of Cleft Lip and Nose', pages: 'pp. 52–54', verified: true, note: 'Directly inspected for knowledge, parental counselling, cleft MDT planning, perioperative care, technical marking/repair sequence and secondary cleft lip/nose management.' },
  ];
  cleftLipNode.uemsCompetencies = [
    'Demonstrate knowledge of cleft anatomy, embryology, genetics and associated anomalies',
    'Counsel parents and plan treatment within the cleft MDT',
    'Manage preoperative and postoperative care of the child undergoing cleft surgery',
    'Mark and perform cleft lip and nose repair using accepted techniques',
    'Assess and plan secondary cleft lip and nasal correction within an integrated MDT',
  ];
  cleftLipNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}



// Pierre Robin sequence — Cleft palate / craniofacial airway and mandibular management.
const pierreRobinNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Pierre Robin sequence');
if (pierreRobinNode) {
  pierreRobinNode.sourceStatus = 'source-mapped';
  pierreRobinNode.objectives = [
    'Explain the sequence linking mandibular hypoplasia, glossoptosis and upper-airway obstruction',
    'Prioritise airway stabilisation and assess feeding, aspiration and growth',
    'Identify associated syndromes and additional causes of airway obstruction',
    'Select investigations to quantify severity and localise obstruction',
    'Compare positioning, nasopharyngeal airway, tongue–lip adhesion, mandibular distraction and tracheostomy',
    'Recognise complications and plan multidisciplinary longitudinal follow-up',
  ];
  pierreRobinNode.prerequisites = ['Head and neck embryology', 'Cleft palate', 'Craniofacial anatomy'];
  pierreRobinNode.sources = [
    { sourceId: 'external-review', title: 'Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 30 — Pierre Robin sequence', pages: 'p. 278', verified: true, note: 'Inspected for defining features, acute airway risk, positional care, nasopharyngeal airway and syndromic associations.' },
    { sourceId: 'case-bank', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Case 18: Pierre Robin Sequence', pages: 'pp. 72–74', verified: true, note: 'Inspected for airway work-up, polysomnography, endoscopy, feeding, positioning, nasopharyngeal airway, tongue–lip adhesion, mandibular distraction and complications.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Cleft Lip / Palate and Craniofacial Surgery', pages: 'pp. 52–67', verified: true, note: 'Mapped to congenital craniofacial assessment, airway/feeding function, multidisciplinary care and distraction principles.' },
  ];
  pierreRobinNode.uemsCompetencies = [
    'Assess congenital craniofacial deformity and associated functional impairment',
    'Recognise and manage airway and feeding problems in infants with craniofacial anomalies',
    'Plan mandibular distraction osteogenesis with multidisciplinary teams',
    'Recognise syndromic associations and arrange genetic assessment',
    'Manage perioperative complications and long-term growth-related follow-up',
  ];
  pierreRobinNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Cleft palate — Essentials Chapter 30 / UEMS 2024 primary repair and secondary speech surgery.
const cleftPalateNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Cleft palate');
if (cleftPalateNode) {
  cleftPalateNode.sourceStatus = 'source-mapped';
  cleftPalateNode.objectives = [
    'Explain primary and secondary palate development and classify cleft palate',
    'Describe normal and cleft palatal muscle anatomy and vascular supply',
    'Assess airway, feeding, growth, hearing and associated syndromes in an infant',
    'Compare timing and accepted techniques for primary palatoplasty',
    'Recognise postoperative complications and plan longitudinal surveillance',
    'Assess velopharyngeal dysfunction and outline secondary speech surgery options',
  ];
  cleftPalateNode.prerequisites = ['Head and neck embryology', 'Cleft lip', 'Craniofacial anatomy'];
  cleftPalateNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 30: Cleft Palate', pages: 'pp. 376–388', verified: true, note: 'Chapter inspected for embryology, normal and abnormal palatal anatomy, classification, initial assessment, feeding, airway, timing, primary repair techniques, postoperative care, complications and secondary speech management.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 30: Cleft Palate', pages: 'pp. 271–274', verified: true, note: 'Questions and explanations inspected for embryology, muscle anatomy, submucous cleft, feeding, Pierre Robin sequence, palatoplasty techniques, postoperative care and complications. PLASTQUEST items are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Primary Repair of Cleft Palate; Secondary Speech Surgery', pages: 'pp. 55–57', verified: true, note: 'Directly inspected for knowledge, pre/postoperative care, marking and technical repair, speech assessment, nasendoscopy, audiogram/tympanometry and secondary speech surgery competencies.' },
  ];
  cleftPalateNode.uemsCompetencies = [
    'Demonstrate knowledge of palate anatomy, embryology, genetics and sequencing of procedures',
    'Manage the preoperative and postoperative cleft palate patient including nasopharyngeal airway care',
    'Mark and perform palatal repair with safe muscle dissection and vascular pedicle awareness',
    'Elicit speech disorders and consult speech therapists',
    'Interpret nasendoscopy, audiogram and tympanometry and formulate a treatment plan',
    'Describe and manage secondary speech surgery including pharyngoplasty',
  ];
  cleftPalateNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Velopharyngeal dysfunction — Essentials Chapter 31 / UEMS 2024 Secondary Speech Surgery.
const vpdNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Velopharyngeal dysfunction');
if (vpdNode) {
  vpdNode.sourceStatus = 'source-mapped';
  vpdNode.objectives = [
    'Explain normal velopharyngeal function, closure patterns and terminology',
    'Differentiate structural insufficiency, neuromotor incompetence and speech mislearning',
    'Recognise perceptual speech features and compensatory articulation',
    'Perform structured clinical and perceptual speech assessment with the cleft MDT',
    'Select and interpret nasendoscopy and other instrumental investigations',
    'Choose nonoperative, prosthetic or surgical treatment according to anatomy, function and airway risk',
  ];
  vpdNode.prerequisites = ['Cleft palate', 'Palatal muscle anatomy', 'Speech development'];
  vpdNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 31: Velopharyngeal Dysfunction', pages: 'pp. 389–399', verified: true, note: 'Chapter inspected for terminology, dynamic anatomy, closure patterns, causes, speech assessment, investigations, prosthetic and surgical management, complications and follow-up.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 31: Velopharyngeal Dysfunction', pages: 'Chapter starts p. 281; questions inspected', verified: true, note: 'Questions and explanations inspected for terminology, speech errors, investigation, closure patterns and operative selection. PLASTQUEST items are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Secondary Speech Surgery', pages: 'pp. 56–57', verified: true, note: 'Directly inspected for knowledge, speech therapist consultation, nasendoscopy interpretation and performance, audiology, previously repaired palate dissection and pharyngoplasty competencies.' },
  ];
  vpdNode.uemsCompetencies = [
    'Elicit speech disorders and consult with speech therapists',
    'Interpret nasendoscopy findings and formulate a treatment plan',
    'Interpret audiogram and tympanometry and describe brainstem evoked response audiometry',
    'Perform nasendoscopy in the diagnosis of speech disorder',
    'Manage dissection of a previously repaired cleft palate and pharyngoplasty at advanced level',
  ];
  vpdNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Microtia — Essentials Chapter 32 / UEMS 2024 Ear Anomalies and Ear Reconstruction.
const microtiaNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Microtia');
if (microtiaNode) {
  microtiaNode.sourceStatus = 'source-mapped';
  microtiaNode.objectives = [
    'Describe external ear embryology, microtia pathoanatomy and classification',
    'Assess hearing, canal status, middle ear, mandible, facial nerve and syndromic features',
    'Plan timing and sequencing of hearing rehabilitation and auricular reconstruction',
    'Compare autologous costal cartilage, porous polyethylene and osseointegrated prosthetic reconstruction',
    'Plan skin envelope, tissue expansion, temporoparietal fascia and local/regional flap coverage',
    'Recognise complications and coordinate long-term multidisciplinary follow-up',
  ];
  microtiaNode.prerequisites = ['External ear anatomy', 'Craniofacial embryology', 'Local and regional flaps'];
  microtiaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 32: Microtia', pages: 'pp. 400–414', verified: true, note: 'Chapter mapping verified; lesson covers embryology, classification, hearing, timing, autologous and alloplastic reconstruction, prostheses and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 32: Microtia', pages: 'approximately pp. 289–292', verified: true, note: 'Demographics, embryology, classification, Nagata, porous polyethylene, hearing and complications reviewed; PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Ear Anomalies and Ear Reconstruction', pages: 'pp. 75–77', verified: true, note: 'Direct mapping to basic, intermediate and advanced knowledge, clinical skills, autologous/prosthetic selection, MDT planning and technical reconstruction skills.' },
  ];
  microtiaNode.uemsCompetencies = [
    'Assess ear deformities, classify anatomical deficiencies and identify syndromic features',
    'Assess facial nerve function, mandibular deformity and dental occlusion',
    'Assess suitability for autogenous versus prosthetic reconstruction',
    'Plan soft-tissue cover, tissue expansion and local/regional flaps',
    'Coordinate reconstruction timeline with the multidisciplinary team',
    'Harvest rib cartilage, carve framework and raise temporoparietal fascial and local cover flaps',
  ];
  microtiaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Prominent ear — Essentials Chapter 33 / UEMS 2024 Otoplasty and Ear Anomalies.
const prominentEarNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Prominent ear');
if (prominentEarNode) {
  prominentEarNode.sourceStatus = 'source-mapped';
  prominentEarNode.objectives = [
    'Describe external ear anatomy, growth, vascularity and sensory innervation relevant to otoplasty',
    'Analyse antihelical, conchal, lobular and associated deformities',
    'Perform clinical assessment, measurements, photography and psychosocial evaluation',
    'Explain neonatal ear moulding and individualised timing of otoplasty',
    'Select and combine Mustarde, Furnas, cartilage scoring, breaking and resection techniques',
    'Recognise early and late complications and plan revision when required',
  ];
  prominentEarNode.prerequisites = ['External ear anatomy', 'Microtia', 'Local anaesthesia and basic suturing'];
  prominentEarNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 33: Prominent Ear', pages: 'pp. 415–429', verified: true, note: 'Chapter inspected for anatomy, growth, deformity analysis, moulding, timing, technique selection, Mustarde, Furnas, scoring, resection, postoperative care and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 33: Prominent Ear', pages: 'pp. 296–303', verified: true, note: 'Questions and explanations inspected for anatomy, assessment, Mustarde/Furnas, Gibson principle, technique and complications. PLASTQUEST items are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Otoplasty; Ear Anomalies and Ear Reconstruction', pages: 'pp. 22–23, 75–76', verified: true, note: 'Direct mapping to anatomy, growth, vascularity, innervation, moulding, timing, prominent-ear classification, surgical techniques, dressings, complications, assessment, consent and primary/secondary otoplasty.' },
  ];
  prominentEarNode.uemsCompetencies = [
    'Assess the external ear and identify anatomical variations',
    'Classify prominent ears and recognise cup, lop and Stahl deformities',
    'Understand age-related timing, cartilage maturation and neonatal moulding',
    'Plan prominent ear correction using cartilage scoring and modified Mustarde techniques',
    'Select dressings and recognise infection, skin necrosis and cartilage necrosis',
    'Obtain consent and communicate appropriately with paediatric patients',
    'Plan primary and secondary otoplasty and manage postoperative complications',
  ];
  prominentEarNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Facial soft-tissue trauma — Essentials Chapter 34 / UEMS 2024 trauma assessment and technical skills.
// Deliberately excludes facial skeletal trauma and fracture management.
const facialSoftTissueNodes = curriculumRegistry.filter(n => (n.domain === 'Head & Neck' || n.domain === 'Trauma') && n.topic === 'Facial soft-tissue trauma');
for (const facialSoftTissueNode of facialSoftTissueNodes) {
  facialSoftTissueNode.sourceStatus = 'source-mapped';
  facialSoftTissueNode.objectives = [
    'Prioritise airway, haemorrhage control and associated injuries using ATLS principles',
    'Classify facial soft-tissue wounds and assess mechanism, contamination and tissue viability',
    'Document facial nerve, trigeminal, ocular, lacrimal, oral and salivary duct function before anaesthesia',
    'Perform irrigation, conservative debridement, haemostasis and anatomical layered repair',
    'Recognise and manage bite wounds, scalp avulsions and specialised facial structure injuries',
    'Plan follow-up and manage infection, scarring, functional deformity and nerve or duct complications',
  ];
  facialSoftTissueNode.prerequisites = ['ATLS and trauma assessment', 'Facial anatomy', 'Wound healing', 'Basic suturing'];
  facialSoftTissueNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pages: 'pp. 430–443', verified: true, note: 'Chapter inspected for wound classification, ATLS assessment, haemostasis, irrigation/debridement, repair, bites, specialised structures, scalp/ear/lip/eyelid wounds and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pages: 'pp. 305–311', verified: true, note: 'Questions and explanations inspected for wound care, human bites, scalp repair, perioral injury, lacrimal system, parotid duct, nerve blocks and clinical scenarios. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniomaxillofacial trauma: assessment and technical skills relevant to soft-tissue injuries', pages: 'pp. 72–73', verified: true, note: 'Mapped only to ATLS-based trauma assessment, facial soft-tissue examination and repair, nerve repair under magnification and duct stenting/repair. Facial skeletal trauma and fracture competencies are explicitly excluded from this lesson.' },
  ];
  facialSoftTissueNode.uemsCompetencies = [
    'Work within a trauma team using ATLS primary and secondary survey principles',
    'Assess facial soft-tissue wounds and examine cranial nerves and specialised structures',
    'Perform intraoral and extraoral soft-tissue handling and suturing',
    'Repair nerve injuries under magnification',
    'Recognise and arrange specialist management of lacrimal and salivary duct injuries',
    'Prioritise treatment and collaborate with ophthalmology, ENT, maxillofacial surgery and other teams',
  ];
  facialSoftTissueNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Mangled extremity and salvage decisions — patient-centred limb viability and function.
const mangledExtremityNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Mangled extremity and salvage decisions');
if (mangledExtremityNode) {
  mangledExtremityNode.sourceStatus = 'source-mapped';
  mangledExtremityNode.objectives = [
    'Assess the patient and the full extent of a mangled lower-limb injury',
    'Interpret limb injury severity scores as adjuncts rather than automatic amputation rules',
    'Identify clinical factors that influence salvage and amputation decisions',
    'Compare likely functional outcomes and treatment burden for both pathways',
    'Apply multidisciplinary and shared decision-making',
    'Plan amputation level, residual-limb goals, nerve management and spare-parts options',
    'Recognise failed salvage and indications for secondary amputation'
  ];
  mangledExtremityNode.prerequisites = ['Initial assessment and resuscitation', 'Open fractures and orthoplastic care', 'Vascular injury', 'Compartment syndrome'];
  mangledExtremityNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis and Casey T. Kraft, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 915–916', verified: true, note: 'Amputation considerations in severe lower-extremity injury, contributing injury factors and spare-parts reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 592–597', verified: true, note: 'Limb-threatening injury assessment, severity scoring and functional outcome considerations.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Complex trauma, reconstruction and outcome measures', pages: 'pp. 110–118', verified: true, note: 'Complex lower-limb trauma assessment, MDT management, advanced salvage or amputation following flap failure and outcome measures.' }
  ];
  mangledExtremityNode.uemsCompetencies = [
    'Assess complex lower-limb trauma and integrate vascular, skeletal and soft-tissue findings',
    'Use multidisciplinary judgement to advise on limb reconstruction and salvage',
    'Recognise when primary or secondary amputation should be considered',
    'Understand the role of functional outcome measures and their limitations',
    'Plan reconstruction or amputation in the context of rehabilitation and patient priorities'
  ];
  mangledExtremityNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Open fractures and orthoplastic care — integrated skeletal and soft-tissue pathway.
const openFracturesNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Open fractures and orthoplastic care');
if (openFracturesNode) {
  openFracturesNode.sourceStatus = 'source-mapped';
  openFracturesNode.objectives = [
    'Recognise priorities in initial management of open lower-limb fractures',
    'Classify open fractures using Gustilo-Anderson and understand limitations of early grading',
    'Explain early antibiotics, investigations and multidisciplinary assessment',
    'Describe systematic operative debridement and preservation of viable tissue',
    'Compare temporary and definitive skeletal stabilisation strategies',
    'Plan durable soft-tissue coverage with direct closure, grafts, local or free flaps',
    'Apply early orthoplastic planning and the fix-and-flap principle',
    'Recognise complications and plan rehabilitation and follow-up'
  ];
  openFracturesNode.prerequisites = ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Basic lower-limb anatomy', 'Wound healing'];
  openFracturesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis and Casey T. Kraft, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 902–916', verified: true, note: 'Open tibial fracture classification, prognostic factors, acute treatment sequence, debridement, reconstruction timing, amputation considerations and temporary wound management.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 592–597', verified: true, note: 'Gustilo classification, acute orthoplastic treatment, timing of soft-tissue reconstruction and tibial blood supply.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Assessment and Primary Management; Debridement and Stabilisation; Soft Tissue Reconstruction', pages: 'pp. 110–114', verified: true, note: 'Open-fracture assessment, antibiotics, debridement, fixation, MDT planning, flap selection and reconstruction of open tibial fractures.' }
  ];
  openFracturesNode.uemsCompetencies = [
    'Understand ATLS resuscitation principles and the mechanisms and applied anatomy of limb injury',
    'Classify open fractures and understand factors affecting fracture healing',
    'Understand antibiotic timing, initial debridement, investigations and the role of the MDT',
    'Assess vascular status and compartment syndrome',
    'Understand bone and soft-tissue debridement and temporary dressings',
    'Plan fixation and soft-tissue reconstruction with orthopaedic colleagues',
    'Select appropriate soft-tissue coverage and recognise injuries that may require primary amputation'
  ];
  openFracturesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Acute extremity soft-tissue trauma — distinct from facial wounds and open-fracture pathways.
const softTissueTraumaNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Soft-tissue trauma');
if (softTissueTraumaNode) {
  softTissueTraumaNode.sourceStatus = 'source-mapped';
  softTissueTraumaNode.objectives = [
    'Classify acute extremity soft-tissue wounds by mechanism, depth, contamination and tissue loss',
    'Assess the wound and the whole limb for associated tendon, nerve, vascular, joint and bone injury',
    'Judge tissue viability and preserve potentially viable structures',
    'Apply appropriate irrigation, foreign-body removal and debridement principles',
    'Choose primary, delayed primary, secondary, graft or flap management according to wound and patient factors',
    'Plan temporary wound care, reassessment and follow-up'
  ];
  softTissueTraumaNode.prerequisites = ['Initial assessment and resuscitation', 'Wound healing', 'Basic limb anatomy'];
  softTissueTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'pp. 12–19', verified: true, note: 'Patient and wound assessment, defect evaluation, reconstructive options and temporary wound management.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pages: 'pp. 225–228', verified: true, note: 'Acute wound assessment, irrigation, debridement, tissue viability and closure principles.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 2: General Management of Complex Wounds', pages: 'pp. 17–19', verified: true, note: 'Supporting review of temporary wound management and negative-pressure therapy.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pages: 'pp. 158–165', verified: true, note: 'Supporting review of traumatic wound debridement and closure strategy.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Assessment and Primary Management; Debridement, Stabilisation and Compartment Syndrome', pages: 'pp. 110–112', verified: true, note: 'Supports focused injury history, wound assessment, vascular and neurological examination, tissue preservation, debridement and temporary dressing competencies. Open-fracture-specific pathways remain in their dedicated topic.' }
  ];
  softTissueTraumaNode.uemsCompetencies = [
    'Take a focused history for lower-limb injury and clinically assess injury severity',
    'Assess vascular status and neurological function of the injured limb',
    'Apply appropriate emergency wound dressings',
    'Understand tissue viability, wound debridement and temporary wound management principles',
    'Plan acute soft-tissue management in a multidisciplinary setting'
  ];
  softTissueTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Initial trauma assessment and resuscitation — cross-cutting UEMS competencies.
const initialTraumaNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Initial assessment and resuscitation');
if (initialTraumaNode) {
  initialTraumaNode.sourceStatus = 'source-mapped';
  initialTraumaNode.objectives = [
    'Prioritise whole-patient assessment and life-threatening problems before definitive reconstruction',
    'Work within a trauma team using ATLS primary and secondary survey principles',
    'Recognise airway, breathing and circulation threats and initiate immediate escalation',
    'Select focused monitoring and investigations without delaying urgent treatment',
    'Perform a systematic secondary survey and document neurovascular findings',
    'Reassess after interventions and communicate a prioritised handover'
  ];
  initialTraumaNode.prerequisites = ['Basic clinical examination', 'Basic anatomy and physiology'];
  initialTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pages: 'pp. 430–443', verified: true, note: 'Used for ATLS-first prioritisation in facial trauma and the principle that detailed facial wound assessment follows initial stabilisation; not treated as a general ATLS manual.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pages: 'pp. 305–311', verified: true, note: 'Supporting questions and explanations for trauma assessment priorities and facial injury evaluation.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniomaxillofacial trauma — ATLS primary/secondary survey and immediate management', pages: 'pp. 72–73', verified: true, note: 'Directly supports trauma-team work, primary and secondary survey, airway management and immediate management.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Assessment and Primary Management of Injuries', pages: 'pp. 110–111', verified: true, note: 'Directly supports ATLS resuscitation principles, recognition of life-threatening injury, assessment of severity and combined emergency management.' }
  ];
  initialTraumaNode.uemsCompetencies = [
    'Work within a trauma team using ATLS primary and secondary survey principles',
    'Recognise and prioritise life-threatening injuries',
    'Understand ATLS resuscitation principles in the initial management of open lower-limb injuries',
    'Assess injury severity and communicate with the multidisciplinary trauma team'
  ];
  initialTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Basic oral surgery — Essentials Chapter 37.
const basicOralSurgeryNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Basic oral surgery');
if (basicOralSurgeryNode) {
  basicOralSurgeryNode.sourceStatus = 'source-mapped';
  basicOralSurgeryNode.objectives = [
    'Describe skull base foramina, oral cavity anatomy, cranial nerves and masticatory muscles',
    'Interpret dentition, eruption, tooth numbering and occlusal relationships',
    'Use cephalometric landmarks in dentofacial assessment',
    'Select sensory nerve blocks for common facial and oral territories',
    'Recognise odontogenic infection, fascial-space spread and airway warning signs',
    'Differentiate common odontogenic cysts and tumours and outline management',
    'Assess temporomandibular disorders and jaw osteonecrosis',
    'Understand basic principles of maxillomandibular fixation and multidisciplinary oral surgery care',
  ];
  basicOralSurgeryNode.prerequisites = ['Head and neck anatomy', 'Cranial nerve examination', 'Dental and oral cavity examination'];
  basicOralSurgeryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 37: Basic Oral Surgery', pages: 'pp. 486–504', verified: true, note: 'Chapter inspected for anatomy, dentition, occlusion, cephalometry, nerve blocks, odontogenic infection, cysts/tumours, TMJ, osteonecrosis and maxillomandibular fixation.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 37: Basic Oral Surgery', pages: 'pp. 332–343', verified: true, note: 'Question themes inspected for cranial nerve foramina, oral anatomy, dentition, occlusion, nerve blocks, odontogenic infection, jaw lesions and TMJ. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Head and neck clinical assessment and multidisciplinary management', verified: true, note: 'Curriculum mapping is limited to relevant oral examination, cranial nerve assessment, recognition of oral pathology and multidisciplinary surgical planning.' },
  ];
  basicOralSurgeryNode.uemsCompetencies = [
    'Perform a structured oral cavity, dental and cranial nerve examination',
    'Recognise common oral and maxillofacial pathology and identify urgent infection',
    'Identify indications for dental, oral surgery and maxillofacial specialist referral',
    'Contribute to multidisciplinary planning for dentofacial deformity and jaw pathology',
    'Recognise complications related to radiotherapy and antiresorptive medication',
  ];
  basicOralSurgeryNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Facial trauma — Essentials Chapter 35, initial assessment and prioritisation.
// Detailed fracture patterns remain in the following "Facial fractures" topic;
// facial soft-tissue wound repair is taught separately.
const facialTraumaNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Facial trauma');
if (facialTraumaNode) {
  facialTraumaNode.sourceStatus = 'source-mapped';
  facialTraumaNode.objectives = [
    'Prioritise life-threatening injuries using ATLS principles',
    'Recognise airway, haemorrhage, cervical spine and neurological threats',
    'Take a mechanism-focused history and identify symptoms that localise injury',
    'Perform systematic external, intraoral, ocular and cranial nerve examination',
    'Select appropriate imaging and coordinate multidisciplinary care',
    'Prevent secondary injury and individualise timing of definitive treatment',
  ];
  facialTraumaNode.prerequisites = ['ATLS and primary survey', 'Head and neck anatomy', 'Cranial nerve examination'];
  facialTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma', pages: 'pp. 444–449', verified: true, note: 'Directly inspected for clinical significance, polytrauma priorities, history, airway and haemorrhage threats, neurological risk, systematic examination, cranial nerves and CT imaging.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma', pages: 'pp. 315–324', verified: true, note: 'Question themes inspected for CSF leak confirmation, injury pattern recognition, temporal bone warning signs and ocular complications. PLASTQUEST questions are original.' },
  ];
  facialTraumaNode.uemsCompetencies = [
    'Assess and manage the injured patient using structured trauma principles',
    'Recognise life-threatening maxillofacial injury and associated systemic trauma',
    'Perform and document a systematic craniofacial examination',
    'Select and interpret appropriate imaging in the context of clinical findings',
    'Coordinate multidisciplinary care and prevent secondary injury',
  ];
  facialTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true };
}


// Facial fractures — Chapter 35 scope only. Mandibular fractures remain a separate Study Room topic.
const facialFracturesNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Facial fractures');
if (facialFracturesNode) {
  facialFracturesNode.sourceStatus = 'source-mapped';
  facialFracturesNode.objectives = [
    'Classify frontal sinus, NOE, nasal, orbital, zygomatic, maxillary, Le Fort and panfacial fractures',
    'Interpret CT findings and define displacement, comminution, orbital volume and occlusal disturbance',
    'Select observation, closed reduction, MMF or ORIF according to the fracture pattern',
    'Restore premorbid occlusion, orbital volume and three-dimensional facial form',
    'Plan fixation strategy, multidisciplinary care and follow-up',
    'Recognise and manage early and late complications of facial skeletal fractures',
  ];
  facialFracturesNode.prerequisites = ['Facial trauma: structured initial assessment', 'Craniofacial skeletal anatomy', 'Dental occlusion and basic fracture healing'];
  facialFracturesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma', pages: 'pp. 444–471', verified: true, note: 'Directly inspected for frontal sinus, NOE, nasal, orbital, ZMC, zygomatic arch, maxillary, Le Fort and panfacial fracture patterns, imaging, operative planning and complications. Chapter 36 mandibular fracture content is reserved for the separate Mandibular fractures topic.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma', pages: 'pp. 315–324', verified: true, note: 'Question themes inspected for facial fracture patterns, imaging, orbital injuries, Le Fort and zygomatic fracture management. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniomaxillofacial trauma', pages: 'pp. 70–72', verified: true, note: 'Directly inspected for midface and orbital fracture patterns, classification, investigations, orbital emergencies, fixation principles, operative skills, complications and referral competencies.' },
  ];
  facialFracturesNode.uemsCompetencies = [
    'Understand fracture patterns of the middle third of the face and orbits, including multiple fractures',
    'Classify craniofacial fractures and formulate an investigation and management plan',
    'Interpret relevant radiographic imaging of craniofacial fractures',
    'Understand principles of intermaxillary fixation, external fixation and plate osteosynthesis',
    'Manage time-critical orbital conditions and recognise changes in orbital volume',
  ];
  facialFracturesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Nasal reconstruction — Janis Chapter 41 and UEMS 2024 specific-site competencies directly inspected.
const nasalReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Nasal reconstruction');
if (nasalReconstructionNode) {
  nasalReconstructionNode.sourceStatus = 'source-mapped';
  nasalReconstructionNode.objectives = [
    'Assess nasal defects by subunit, size, depth and missing tissue layers',
    'Plan restoration of lining, structural support and external cover',
    'Select local, regional or free tissue options according to defect and patient factors',
    'Reconstruct dorsal, alar, tip, soft-triangle and columellar defects while protecting airway function',
    'Recognise complications, donor-site morbidity and the need for staged refinement',
  ];
  nasalReconstructionNode.prerequisites = ['Nasal and facial anatomy', 'Local and regional flap principles', 'Skin and cartilage grafting'];
  nasalReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 41: Nasal Reconstruction', pages: 'pp. 549–565', verified: true, note: 'Directly inspected for nasal anatomy, defect analysis, aesthetic subunits, lining, framework support, local and regional flaps, forehead flap, alar and soft-triangle reconstruction, total nasal reconstruction and rhinophyma. Lesson content is an original synthesis.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 41: Nasal Reconstruction', pages: 'pp. 375–381 and related case questions', verified: true, note: 'Directly inspected for nasal blood supply, sensory innervation, subunit debate, lining flaps, structural grafts, forehead flap staging and clinical defect scenarios. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Head and Neck Surgery — Reconstruction of specific head and neck sites', pages: 'pp. 106–107', verified: true, note: 'Directly inspected for specific-site defect assessment, local/regional/free flap selection, vascular anatomy, patient and adjuvant-treatment factors, investigations, complications, flap monitoring and multidisciplinary planning.' },
  ];
  nasalReconstructionNode.uemsCompetencies = [
    'Assess specific head and neck defects and plan reconstruction of the nose',
    'Understand the anatomy and vascular supply of tissues used for specific-site reconstruction',
    'Select appropriate local, regional and free flaps and explain their advantages and disadvantages',
    'Plan relevant investigations, informed consent and multidisciplinary treatment',
    'Recognise complications, monitor flaps and plan salvage or revision',
  ];
  nasalReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Eyelid reconstruction — Janis Chapter 40 and UEMS 2024 periocular competencies inspected.
const eyelidReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Eyelid reconstruction');
if (eyelidReconstructionNode) {
  eyelidReconstructionNode.sourceStatus = 'source-mapped';
  eyelidReconstructionNode.objectives = [
    'Assess eyelid defects by site, dimensions, lamellae, margin and canthal support',
    'Restore ocular protection, lid position and a stable eyelid margin',
    'Select grafts and local, regional or eyelid-sharing flaps for anterior and posterior lamellar defects',
    'Reconstruct upper and lower eyelids while protecting donor-lid function',
    'Recognise exposure keratopathy, lid malposition and other complications',
  ];
  eyelidReconstructionNode.prerequisites = ['Periorbital anatomy', 'Skin grafting', 'Local flap principles', 'Basic ophthalmic examination'];
  eyelidReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 40: Eyelid Reconstruction', pages: 'pp. 529–547', verified: true, note: 'Directly inspected for eyelid anatomy, lamellar defects, graft selection, primary closure, Tenzel, Cutler-Beard, Hughes, Tripier, Mustardé and canthal anchoring. Lesson content is an original synthesis.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 40: Eyelid Reconstruction', pages: 'pp. 364–371', verified: true, note: 'Directly inspected for clinical decision-making, upper and lower eyelid cases, flap indications and complication prevention. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–21', verified: true, note: 'Directly inspected for eyelid anatomy, blepharoplasty knowledge, periocular assessment, investigations, complication management and operative competencies.' },
  ];
  eyelidReconstructionNode.uemsCompetencies = [
    'Demonstrate detailed knowledge of eyelid anatomy and periocular function',
    'Assess the patient and plan safe periocular surgery',
    'Understand indications, limitations and complications of eyelid procedures',
    'Recognise ocular surface risks and coordinate multidisciplinary care',
  ];
  eyelidReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Ear reconstruction — Janis Chapters 32, 33 and 43, Q&A Companion Chapter 43 and UEMS 2024 inspected.
const earReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Ear reconstruction');
if (earReconstructionNode) {
  earReconstructionNode.sourceStatus = 'source-mapped';
  earReconstructionNode.objectives = [
    'Describe auricular anatomy, embryology, vascularity and aesthetic landmarks',
    'Classify congenital and acquired ear deformities and assess hearing and associated anomalies',
    'Plan acute auricular trauma management including replantation and secondary reconstruction',
    'Select local and regional flaps and cartilage grafts for partial auricular defects',
    'Compare autologous cartilage, alloplastic frameworks and prosthetic reconstruction',
    'Plan soft-tissue coverage, framework elevation and multidisciplinary follow-up',
  ];
  earReconstructionNode.prerequisites = ['Head and neck anatomy', 'Skin grafting', 'Local and regional flaps', 'Cartilage grafting', 'Microsurgery principles'];
  earReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 43: Ear Reconstruction', pages: 'pp. 577–589', verified: true, note: 'Inspected for auricular anatomy, vascularity, acquired deformities, partial defects, regional flaps, framework construction, total reconstruction and prosthetic options.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 32: Microtia', pages: 'pp. 400–414', verified: true, note: 'Inspected for microtia assessment, timing, hearing work-up, classification, autologous and alloplastic reconstruction.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 33: Prominent Ear', pages: 'pp. 415–429', verified: true, note: 'Inspected for prominent ear analysis and corrective techniques.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 43: Ear Reconstruction', pages: 'pp. 397–405', verified: true, note: 'Inspected for auricular amputation, replantation, venous drainage, cartilage banking and reconstructive decision-making.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Ear Anomalies and Ear Reconstruction', pages: 'pp. 76–77', verified: true, note: 'Inspected for deformity assessment, local/regional flaps, microtia reconstruction, framework carving, TPF coverage, prostheses and complication management.' },
  ];
  earReconstructionNode.uemsCompetencies = [
    'Diagnose and classify congenital and acquired auricular deformities',
    'Assess hearing, facial nerve function, mandibular development and associated syndromes',
    'Assess soft-tissue cover and select tissue expansion or local/regional flap coverage',
    'Assess suitability for autogenous versus prosthetic reconstruction',
    'Plan framework harvest, carving, coverage and staged reconstruction',
    'Manage complications and coordinate the multidisciplinary timeline',
  ];
  earReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Pharyngeal and oesophageal reconstruction — Janis Chapter 46 and UEMS 2024 head and neck reconstruction competencies inspected.
const pharyngealOesophagealNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Pharyngeal and oesophageal reconstruction');
if (pharyngealOesophagealNode) {
  pharyngealOesophagealNode.sourceStatus = 'source-mapped';
  pharyngealOesophagealNode.objectives = [
    'Assess pharyngeal, hypopharyngeal and cervical oesophageal defects by level, length, circumference and tissue quality',
    'Apply the Disa classification and select primary closure, patch or circumferential reconstruction',
    'Compare radial forearm, ALT, jejunal, regional, gastric and colonic conduit options',
    'Plan recipient vessels, airway, nutrition and multidisciplinary care',
    'Recognise fistula, stenosis, aspiration, flap compromise and long-term functional problems',
  ];
  pharyngealOesophagealNode.prerequisites = ['Head and neck anatomy', 'Head and neck oncology', 'Microsurgery', 'Airway management'];
  pharyngealOesophagealNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 46: Pharyngeal and Esophageal Reconstruction', pages: 'pp. 615–630', verified: true, note: 'Directly inspected for pharyngeal anatomy, defect classification, partial and circumferential reconstruction, radial forearm and ALT flaps, free jejunum, gastric pull-up, colon transposition, complications and rehabilitation. Lesson content is an original synthesis.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 46: Pharyngeal and Esophageal Reconstruction', pages: 'pp. 416–426', verified: true, note: 'Directly inspected for anatomy, vascular supply, clinical assessment, tumour work-up and reconstruction decisions. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Head and Neck Surgery — Techniques and reconstruction of specific head and neck sites; Microsurgery', pages: 'pp. 96–109, 121–124 (specific-site reconstruction competencies include pp. 103–107)', verified: true, note: 'Inspected for head and neck defect assessment, local/regional/free flap selection, vascular investigations, microsurgery, airway management, flap monitoring, salvage and MDT planning.' },
  ];
  pharyngealOesophagealNode.uemsCompetencies = [
    'Assess non-skin-related head and neck neoplasia and plan reconstruction of specific head and neck sites',
    'Plan and manage appropriate soft-tissue reconstruction using local, regional and free flaps',
    'Understand flap vascular anatomy, preoperative investigations and angiographic abnormalities',
    'Plan airway management and treatment within the head and neck MDT',
    'Monitor free flaps, assess outcomes and plan salvage following flap failure',
  ];
  pharyngealOesophagealNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Facial reanimation — Janis Chapter 47, Q&A Companion Chapter 47 and UEMS 2024 Facial Reanimation competency directly inspected.
const facialReanimationNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Facial reanimation');
if (facialReanimationNode) {
  facialReanimationNode.sourceStatus = 'source-mapped';
  facialReanimationNode.objectives = [
    'Localise facial nerve lesions using anatomy, history and focused examination',
    'Grade facial function and assess ocular, oral, nasal and emotional deficits',
    'Select CT, MRI, ENoG, EMG and nerve conduction studies according to cause and timing',
    'Choose direct nerve repair, interposition graft, cross-face nerve graft and cranial nerve transfer',
    'Compare regional muscle transfer, free functional gracilis transfer and static procedures',
    'Plan corneal protection, synkinesis treatment and long-term rehabilitation',
  ];
  facialReanimationNode.prerequisites = ['Facial nerve anatomy', 'Peripheral nerve repair', 'Microsurgery', 'Oculoplastic principles'];
  facialReanimationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 47: Facial Reanimation', pages: 'pp. 633–654', verified: true, note: 'Directly inspected for facial nerve anatomy and localisation, grading, investigations, prognosis, nerve repair and grafting, cross-face graft, hypoglossal and masseteric transfers, regional muscle transfer, gracilis free functional muscle transfer, static reconstruction, ocular protection and synkinesis.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 47: Facial Reanimation', pages: 'pp. 428–438', verified: true, note: 'Directly inspected for clinical grading, eye protection, brow and lower eyelid management, acute nerve repair, cable grafting, digastric transfer and gracilis indications. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Facial Reanimation', pages: 'pp. 108–109', verified: true, note: 'Directly inspected for static and dynamic procedures, non-surgical treatment, nerve repair and grafting, cross-face grafting, free muscle transfer, cranial nerve transfers, focused examination and CT/MRI/EMG/nerve conduction investigations.' },
  ];
  facialReanimationNode.uemsCompetencies = [
    'Diagnose facial palsy and manage using static, dynamic and non-surgical treatments',
    'Demonstrate knowledge of facial nerve anatomy, aetiology, prognosis and reconstructive options',
    'Take a focused history, perform facial nerve examination and initiate CT, MRI, EMG and nerve conduction studies',
    'Understand direct nerve repair, nerve grafting and cross-face nerve grafting',
    'Understand static slings, temporalis and masseter transfers, free functional muscle transfer and cranial nerve transfers',
    'Formulate and communicate a patient-centred treatment plan and discuss risks and alternatives',
  ];
  facialReanimationNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Nasal trauma — directly inspected Janis Chapter 35, Q&A Companion Chapter 35 and UEMS 2024 facial trauma competencies.
const nasalTraumaNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic === 'Nasal trauma');
if (nasalTraumaNode) {
  nasalTraumaNode.sourceStatus = 'source-mapped';
  nasalTraumaNode.objectives = [
    'Prioritise life-threatening injuries and apply ATLS principles in significant facial trauma',
    'Perform systematic external and internal nasal examination and identify septal haematoma',
    'Recognise isolated nasal fractures and injuries associated with naso-orbito-ethmoid trauma',
    'Select imaging appropriately and avoid unnecessary imaging for isolated nasal fractures',
    'Classify nasal injuries and choose observation, closed reduction or open treatment',
    'Reduce both nasal bones and septum and prevent secondary deformity',
  ];
  nasalTraumaNode.prerequisites = ['ATLS principles', 'Nasal anatomy', 'Facial skeletal anatomy', 'Wound assessment'];
  nasalTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma — Nasal Fractures', pages: 'pp. 455–456', verified: true, note: 'Directly inspected for nasal fracture presentation, internal examination, septal haematoma, imaging, classification and reduction algorithm.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma — Management of Nasal Fractures', pages: 'pp. 317–318', verified: true, note: 'Directly inspected for closed reduction timing, management of swelling, septal reduction and CT indications for suspected NOE injury.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Craniomaxillofacial and Orthognathic Surgery — facial trauma competencies and technical skills', pages: 'pp. 71–73', verified: true, note: 'Directly inspected for ATLS, nasal bone/cartilage/septum assessment, epistaxis and septal haematoma management, imaging selection, manipulation of nasal bones and septum, packing and splintage.' },
  ];
  nasalTraumaNode.uemsCompetencies = [
    'Work within a trauma team using ATLS primary and secondary survey principles',
    'Assess nasal bones, cartilages and septum after facial trauma',
    'Recognise and manage epistaxis and septal haematoma',
    'Select and interpret imaging for suspected craniofacial fractures',
    'Perform manipulation of nasal bones and septum, nasal packing and splintage',
    'Coordinate treatment with ENT, ophthalmology, neurosurgery and maxillofacial teams when indicated',
  ];
  nasalTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Breast anatomy and embryology — Janis Chapter 49, Q&A Companion Chapter 49 and UEMS 2024 Breast Surgery basic-sciences module directly inspected.
const breastAnatomyNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'breast anatomy and embryology');
if (breastAnatomyNode) {
  breastAnatomyNode.sourceStatus = 'source-mapped';
  breastAnatomyNode.objectives = [
    'Explain embryological development, the milk line and common developmental variants',
    'Describe breast surface anatomy, parenchyma, fascial support, Cooper ligaments and the inframammary fold',
    'Identify arterial supply, venous drainage and sensory innervation of the breast and nipple-areola complex',
    'Describe superficial and deep lymphatic drainage and axillary node levels',
    'Explain endocrine changes during puberty, the menstrual cycle, pregnancy, lactation and menopause',
    'Apply breast and chest-wall anatomy to surgical planning and complication prevention',
  ];
  breastAnatomyNode.prerequisites = ['Thoracic wall anatomy', 'Basic embryology', 'Endocrine physiology', 'Axillary anatomy'];
  breastAnatomyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 49: Breast Anatomy and Embryology', pages: 'pp. 667–677', verified: true, note: 'Directly inspected for embryology, Tanner development, adult breast anatomy, fascia, vascular and neural supply, lymphatic drainage and chest-wall anatomy.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 49: Breast Anatomy and Embryology', pages: 'pp. 447–455', verified: true, note: 'Directly inspected for embryology, developmental variants, breast anatomy, vascular supply, innervation, lymphatics and applied questions.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment', pages: 'p. 30', verified: true, note: 'Directly inspected for topographical, segmental, vascular, neural and lymphatic anatomy, embryology and endocrine physiology.' },
  ];
  breastAnatomyNode.uemsCompetencies = [
    'Demonstrate knowledge of topographical and segmental breast anatomy',
    'Describe vascular, neural and lymphatic supply and drainage of the breast',
    'Demonstrate knowledge of breast embryology and developmental abnormalities',
    'Understand endocrine effects during puberty, pregnancy, lactation and menopause',
    'Understand chest-wall, abdominal and axillary anatomy relevant to breast surgery',
  ];
  breastAnatomyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Breast Augmentation — Janis Chapter 51, Q&A Companion Chapter 51 and UEMS 2024 Breast Surgery pages 30–31 directly inspected.
const breastAugmentationNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'breast augmentation');
if (breastAugmentationNode) {
  breastAugmentationNode.sourceStatus = 'source-mapped';
  breastAugmentationNode.objectives = [
    'Assess motivation, psychological suitability, breast history, cancer risk and expectations before augmentation',
    'Perform and document breast, chest-wall and soft-tissue measurements that guide implant selection',
    'Compare implant fillers, surfaces, shapes, profiles and dimensions',
    'Select an incision and implant pocket based on anatomy, tissue coverage, activity and patient priorities',
    'Explain dual-plane I, II and III augmentation and the rationale for each',
    'Describe safe pocket creation, implant handling and postoperative care',
    'Recognise and manage capsular contracture, rupture, malposition, double bubble and BIA-ALCL warning symptoms',
  ];
  breastAugmentationNode.prerequisites = ['Breast anatomy and embryology', 'Congenital breast deformities', 'Breast assessment'];
  breastAugmentationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 51: Breast Augmentation', pages: 'pp. 686–709', verified: true, note: 'Directly inspected for indications, contraindications, assessment, measurements, implant selection, incision, pocket planes, dual plane, operative technique, postoperative care, complications, rupture, imaging and BIA-ALCL.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 51: Breast Augmentation', pages: 'pp. 462–465', verified: true, note: 'Directly inspected for 16 SBA themes covering implant history, assessment, implant and plane selection, incision, dual plane, operative approach, Baker grading, contracture, double bubble, rupture imaging, counselling and revision.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment; Surgery of the Breast', pages: 'pp. 30–31', verified: true, note: 'Mapped breast aesthetic analysis, measurements, breast history and examination, clinical judgement and surgical planning. UEMS does not specify a single augmentation implant/plane algorithm.' },
  ];
  breastAugmentationNode.uemsCompetencies = [
    'Apply breast aesthetic analysis and accurate breast measurements to clinical assessment and surgical planning',
    'Take a focused breast history and examine the breast and axilla, including aesthetic considerations',
    'Demonstrate judgement in patient selection, consent, operative planning and management of complications',
    'Understand psychological and psychosexual dimensions of aesthetic breast surgery, including features of body dysmorphic disorder',
    'UEMS provides broad breast assessment and surgical-planning competencies and does not prescribe a single implant, incision or pocket algorithm',
  ];
  breastAugmentationNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Augmentation-Mastopexy — Janis Chapter 53, Q&A Companion Chapter 53 and UEMS 2024 Breast Surgery pages 30–31 directly inspected.
const augmentationMastopexyNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'augmentation-mastopexy');
if (augmentationMastopexyNode) {
  augmentationMastopexyNode.sourceStatus = 'source-mapped';
  augmentationMastopexyNode.objectives = [
    'Explain the opposing mechanical effects of implant augmentation and mastopexy',
    'Select augmentation alone, mastopexy alone or a combined procedure from the patient’s deformity and goals',
    'Apply tissue-based assessment using skin stretch, nipple-to-IMF stretch, vertical excess and breast base diameter',
    'Identify patients who may benefit from a staged procedure',
    'Select periareolar, vertical or Wise-pattern skin excision according to NAC position and skin excess',
    'Describe implant choice, pocket planning and intraoperative sequencing',
    'Recognise wound problems, recurrent ptosis, bottoming out, implant malposition, asymmetry and NAC compromise',
    'Counsel about scars, uncertainty, revision and possible staged surgery',
  ];
  augmentationMastopexyNode.prerequisites = ['Breast anatomy and embryology', 'Breast augmentation', 'Mastopexy', 'Breast assessment and ptosis classification'];
  augmentationMastopexyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 53: Augmentation-Mastopexy', pages: 'pp. 728–734', verified: true, note: 'Directly inspected for indications, alternatives, tissue-based assessment, single-stage and staged procedures, incision selection, implant and pocket planning, operative sequence, outcomes and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 53: Augmentation-Mastopexy', pages: 'pp. 487–492', verified: true, note: 'Directly inspected for SBA cases on patient selection, Regnault classification, single-stage indications, skin pattern, staging sequence and revision counselling.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 18: Breast Augmentation', pages: 'pp. 143–150', verified: true, note: 'Supplementary board-review points on simultaneous augmentation-mastopexy, tuberous-breast double-bubble risk, large implant effects on vascularity/soft-tissue attenuation and reoperation associations. Historical numerical/device claims are not treated as current universal rules.' },
    { sourceId: 'case-review-2014', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapter 28: Mastopexy/Augmentation', pages: 'pp. 119–122', verified: true, note: 'Directly inspected for indications, single/staged options, preoperative assessment/measurements, implant-first skin tailoring, conservative superficial undermining, maintaining an NAC pedicle, complications and critical errors. Historical screening and FDA age thresholds are not adopted as current universal rules.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment; Technical Skills and Procedures', pages: 'pp. 30–31, 36–37', verified: true, note: 'Mapped breast assessment, aesthetic analysis, diagnostic synthesis, planning, consent and advanced competency to perform synchronous mastopexy and breast augmentation in several patterns. UEMS does not prescribe a specific one-stage/two-stage algorithm.' },
  ];
  augmentationMastopexyNode.uemsCompetencies = [
    'Demonstrate breast aesthetic analysis, measurements and assessment of asymmetry',
    'Take a focused breast history and examine the breast and axilla; arrange investigations when indicated',
    'Demonstrate advanced diagnostic synthesis, judgement and surgical planning',
    'Obtain informed consent and assess psychological suitability and patient expectations',
    'UEMS provides broad assessment and planning competencies; it does not prescribe a one-stage or two-stage augmentation-mastopexy algorithm',
  ];
  augmentationMastopexyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Mastopexy — Janis Chapter 52, Q&A Companion Chapter 52, Pearls of Wisdom Chapter 28, Case Review 2014 Chapter 28 and UEMS 2024 Breast Surgery directly inspected.
const mastopexyNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'mastopexy');
if (mastopexyNode) {
  mastopexyNode.sourceStatus = 'source-mapped';
  mastopexyNode.objectives = [
    'Explain breast ptosis aetiology and distinguish pseudoptosis from true NAC descent using Regnault classification',
    'Perform structured breast history, examination, measurements and photographic assessment',
    'Set realistic goals for NAC position, breast shape, volume, symmetry and scars',
    'Compare periareolar, vertical and inverted-T mastopexy patterns and select them for the deformity',
    'Describe pedicle choice, parenchymal pillar closure, internal shaping and autoaugmentation principles',
    'Recognise wound problems, T-junction breakdown, asymmetry, high-riding nipple and recurrent ptosis',
    'Plan mastopexy in massive weight loss, after explantation and with selected augmentation scenarios',
    'Counsel about scars, sensation, lactation, recurrence, limitations and revision',
  ];
  mastopexyNode.prerequisites = ['Breast anatomy and embryology', 'Congenital breast deformities', 'Breast augmentation', 'Breast assessment'];
  mastopexyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 52: Mastopexy', pages: 'pp. 710–727', verified: true, note: 'Primary source directly inspected for ptosis assessment/classification, measurements, expectations, skin patterns, mastopexy techniques, parenchymal support, post-weight-loss/explantation considerations, complications and outcomes.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 52: Mastopexy', pages: 'pp. 476–485', verified: true, note: 'Directly inspected for case-based assessment, pseudoptosis management, skin-pattern selection, vertical techniques, complications and post-weight-loss decision-making.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 28: Breast Reduction and Mastopexy', pages: 'pp. 239–245', verified: true, note: 'Supplementary board-review source; the combined chapter includes reduction and mastopexy content.' },
    { sourceId: 'case-review-2014', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapter 28: Mastopexy/Augmentation', pages: 'pp. 119–122', verified: true, note: 'Directly inspected for ptosis work-up, Regnault assessment, skin patterns, NAC pedicle preservation, combined/staged procedures and consent; historical screening thresholds are not adopted as current rules.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment; Technical Skills and Procedures', pages: 'pp. 30–31, 36–37', verified: true, note: 'Mapped breast assessment, history/examination, planning/consent, reduction/mastopexy patterns, and periareolar/vertical/Wise-pattern technical skills. UEMS does not mandate one universal technique or pedicle.' },
  ];
  mastopexyNode.uemsCompetencies = [
    'Take a targeted breast history and perform breast examination with aesthetic considerations',
    'Assess breast envelope, volume, footprint, ptosis and asymmetry and formulate an individual surgical plan',
    'Understand and perform periareolar, vertical and Wise-pattern mastopexy',
    'Counsel and consent patients, assess psychological suitability and manage postoperative dissatisfaction',
    'Recognise that UEMS specifies competencies and technical patterns rather than one mandatory pedicle or operative algorithm',
  ];
  mastopexyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Breast Reduction — Janis Chapter 54, Q&A Companion Chapter 54 and UEMS 2024 Breast Surgery competencies directly inspected.
const breastReductionNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'breast reduction');
if (breastReductionNode) {
  breastReductionNode.sourceStatus = 'source-mapped';
  breastReductionNode.objectives = [
    'Assess symptomatic breast hypertrophy using symptom burden and functional impact rather than resection weight alone',
    'Perform a structured breast history, examination, measurements, asymmetry assessment and appropriate investigations',
    'Plan resection volume, skin pattern and pedicle according to breast anatomy, skin excess and patient goals',
    'Compare inferior, superomedial, superior, medial, lateral and central mound pedicles and their functional trade-offs',
    'Explain NAC perfusion, sensation and breastfeeding risks, including the role of free nipple grafting',
    'Recognise and manage haematoma, wound breakdown, fat necrosis, NAC compromise and recurrent hypertrophy',
    'Plan safe secondary reduction using the previous operative report and pedicle information',
  ];
  breastReductionNode.prerequisites = ['Breast anatomy and embryology', 'Congenital breast deformities', 'Breast assessment', 'Mastopexy'];
  breastReductionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 54: Breast Reduction', pages: 'pp. 735–752', verified: true, note: 'Directly inspected for hypermastia, symptoms and indications, markings, resection planning, suction reduction, pedicle designs, skin patterns, NAC safety, complications, postoperative care and secondary reduction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 54: Breast Reduction', pages: 'pp. 493–500', verified: true, note: 'Directly inspected for ideal breast measurements, hypermastia, adolescent hypertrophy, suction lipectomy, pedicle selection, skin patterns, NAC perfusion, evidence and complications.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 28: Breast Reduction and Mastopexy', pages: 'pp. 239–245', verified: true, note: 'Directly inspected as a supplementary board-review source for reduction patterns, pedicles, NAC perfusion compromise, free nipple graft trade-offs, adolescent hypertrophy, recurrence, specimen pathology and postoperative imaging; historical numeric recommendations are not treated as universal rules.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — knowledge, clinical skills and technical skills', pages: 'pp. 30–37', verified: true, note: 'Mapped breast reduction and mastopexy patterns, complications, targeted history, examination, investigations, surgical planning, Wise-pattern and vertical-pattern reduction, and asymmetric reduction competencies. UEMS does not mandate one universal pedicle.' },
  ];
  breastReductionNode.uemsCompetencies = [
    'Understand designs and patterns of breast reduction and their applications',
    'Understand complications and management of breast reduction and remodelling',
    'Take a targeted breast history and perform a breast examination with aesthetic assessment',
    'Manage patients using appropriate algorithms and investigations',
    'Demonstrate judgement, diagnostic synthesis and surgical planning',
    'Understand Wise-pattern and vertical-pattern bilateral breast reduction and asymmetric reduction',
    'UEMS describes required competencies but does not prescribe a single pedicle or resection algorithm',
  ];
  breastReductionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Congenital Breast Deformities — Janis Chapter 50, Q&A Companion Chapter 50 and UEMS 2024 Breast Surgery basic-sciences competencies directly inspected.
const congenitalBreastNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'congenital breast deformities');
if (congenitalBreastNode) {
  congenitalBreastNode.sourceStatus = 'source-mapped';
  congenitalBreastNode.objectives = [
    'Classify congenital breast and nipple abnormalities and distinguish athelia, amastia and amazia',
    'Recognise the spectrum of Poland syndrome and assess associated chest-wall and upper-limb abnormalities',
    'Assess polythelia and polymastia, including indications for renal ultrasound and anatomical imaging',
    'Evaluate hypomastia and asymmetry and identify when endocrine assessment is required',
    'Describe tuberous breast morphology and apply the Meara grading components',
    'Plan individualized and potentially staged correction of tuberous breast and breast absence',
    'Assess congenital nipple inversion and synmastia and counsel about complications and recurrence',
  ];
  congenitalBreastNode.prerequisites = ['Breast anatomy and embryology', 'Thoracic wall anatomy', 'Breast assessment'];
  congenitalBreastNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 50: Congenital Breast Deformities', pages: 'pp. 678–685', verified: true, note: 'Directly inspected for general counselling, Poland syndrome, Kajava classification, polythelia/polymastia, athelia/amastia/amazia, hypomastia, nipple abnormalities, tuberous breast and synmastia.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 50: Congenital Breast Deformities', pages: 'pp. 456–462', verified: true, note: 'Directly inspected for nine clinical SBA topics and explanations covering definitions, Poland syndrome, accessory tissue, endocrine work-up, tuberous breast, inverted nipple and synmastia.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment', pages: 'p. 30', verified: true, note: 'Directly inspected for developmental abnormalities, accessory nipples/tissue, Poland syndrome, hypoplastic breast syndromes, chest-wall and limb abnormalities, clinical assessment and surgical planning competencies.' },
  ];
  congenitalBreastNode.uemsCompetencies = [
    'Demonstrate knowledge of developmental breast abnormalities, including accessory nipples and accessory breast tissue',
    'Assess breast asymmetry, hypoplastic breast syndromes including Poland syndrome, chest-wall deformities and associated limb abnormalities',
    'Take a focused history, examine the breast and axilla, document findings and arrange appropriate investigations',
    'Apply clinical judgement and surgical planning to congenital breast conditions; UEMS does not prescribe a specific operative algorithm for each deformity',
  ];
  congenitalBreastNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

// Mandibular fractures — Janis Chapter 36, Q&A Companion Chapter 36 and UEMS 2024 Craniomaxillofacial Trauma directly inspected.
const mandibularFracturesNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic.toLowerCase() === 'mandibular fractures');
if (mandibularFracturesNode) {
  mandibularFracturesNode.sourceStatus = 'source-mapped';
  mandibularFracturesNode.objectives = [
    'Describe mandibular anatomy, inferior alveolar neurovascular anatomy and fracture biomechanics',
    'Assess occlusion, dentition, mandibular mobility, condylar function and associated injuries',
    'Select CT and panoramic imaging appropriately',
    'Classify mandibular fractures by site, displacement, favourability and open status',
    'Apply antibiotic, tooth-preservation, MMF and ORIF principles',
    'Compare Champy fixation, AO fixation and load-bearing reconstruction plates',
    'Manage condylar fractures and recognise complications',
  ];
  mandibularFracturesNode.prerequisites = ['ATLS', 'Head and neck anatomy', 'Dental occlusion', 'Basic fracture fixation'];
  mandibularFracturesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 36: Mandibular Fractures', pages: 'pp. 472–485', verified: true, note: 'Directly inspected for anatomy, examination, imaging, classification, antibiotics, teeth in fracture line, MMF, osteosynthesis and fracture-specific management.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 36: Mandibular Fractures', pages: 'pp. 325–331', verified: true, note: 'Directly inspected for clinical assessment, imaging, Champy system, condylar management and complications.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Craniomaxillofacial Trauma', pages: 'pp. 70–71', verified: true, note: 'Directly inspected for mandibular fracture patterns, dental occlusion, TMJ, fixation, bone healing and complications.' },
  ];
  mandibularFracturesNode.uemsCompetencies = [
    'Assess patients with craniomaxillofacial trauma and formulate an investigation and management plan',
    'Understand mandibular fracture patterns and TMJ anatomy',
    'Understand dental occlusion and dentoalveolar integrity',
    'Understand MMF, plate osteosynthesis and bone healing',
    'Recognise and manage mandibular fracture complications including malunion and nonunion',
  ];
  mandibularFracturesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Head and neck cancer — Janis Chapter 38, Q&A Companion Chapter 38 and UEMS 2024 Head and Neck Surgery directly inspected.
const headNeckCancerNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic.toLowerCase() === 'principles of head and neck cancer: staging and management');
if (headNeckCancerNode) {
  headNeckCancerNode.sourceStatus = 'source-mapped';
  headNeckCancerNode.objectives = [
    'Recognise epidemiology, risk factors and common histological types of head and neck malignancy',
    'Perform a complete examination and select tissue diagnosis and imaging',
    'Apply site-specific TNM staging and describe cervical lymph node levels',
    'Compare radical, modified radical, selective and extended neck dissections',
    'Explain primary treatment, neck management and adjuvant therapy',
    'Recognise common benign and malignant salivary tumours',
    'Plan reconstruction and perioperative care within the head and neck MDT',
  ];
  headNeckCancerNode.prerequisites = ['Head and neck anatomy', 'Cervical lymph node anatomy', 'Basic oncology and pathology', 'Reconstructive principles'];
  headNeckCancerNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 38: Principles of Head and Neck Cancer: Staging and Management', pages: 'pp. 505–516', verified: true, note: 'Directly inspected for epidemiology, presentation, work-up, cervical node levels, TNM staging, neck management, neck dissection, salivary tumours and perioperative considerations.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 38: Principles of Head and Neck Cancer: Staging and Management', pages: 'pp. 344–353', verified: true, note: 'Directly inspected for work-up of a neck mass, nodal levels, neck dissection types, AJCC 8th edition staging and salivary tumour questions. PLASTQUEST questions are original.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Head and Neck Surgery — Non-skin-related Neoplasia of the Head & Neck', pages: 'pp. 102–103', verified: true, note: 'Directly inspected for epidemiology, tumour types, TNM, prognostic factors, MDT, investigations, communication, biopsy, neck dissection and reconstructive competencies.' },
  ];
  headNeckCancerNode.uemsCompetencies = [
    'Understand epidemiology and types of oral cavity, nasopharyngeal, oropharyngeal, laryngeal, maxillary and mandibular tumours',
    'Understand TNM staging, prognostic factors, cancer network guidance and the head and neck MDT',
    'Take a focused history and examine the oral cavity, pharynx, larynx and cervical lymphadenopathy',
    'Initiate and interpret appropriate investigations including CT, MRI and PET',
    'Develop, document and communicate a patient-specific management plan',
    'Understand non-surgical and adjuvant treatments including chemotherapy, radiotherapy and biological therapies',
    'Understand FNA/core sampling, neck dissection and reconstruction with local, regional and free flaps',
  ];
  headNeckCancerNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Scalp and calvarial reconstruction — Janis Chapter 39 and Q&A Companion Chapter 39 inspected directly.
// UEMS 2024 includes scalp in its face/orbit/forehead/scalp aesthetic module; no separate calvarial reconstruction competency list is specified there.
const scalpCalvarialNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic.toLowerCase() === 'scalp and calvarial reconstruction');
if (scalpCalvarialNode) {
  scalpCalvarialNode.sourceStatus = 'source-mapped';
  scalpCalvarialNode.objectives = [
    'Describe scalp layers, named vascular territories and sensory/motor innervation',
    'Apply scalp biomechanics, undermining and galeal scoring to defect closure',
    'Select region-specific reconstruction for anterior, parietal, occipital, vertex and near-total defects',
    'Compare tissue expansion, skin grafts, dermal templates, local/regional flaps and free tissue transfer',
    'Recognise indications and limitations of scalp replantation',
    'Compare autologous bone and alloplastic materials for calvarial reconstruction',
  ];
  scalpCalvarialNode.prerequisites = ['Scalp and temporal region anatomy', 'Wound healing and skin biomechanics', 'Local and free flap principles', 'Bone grafts and biomaterials'];
  scalpCalvarialNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 39: Scalp and Calvarial Reconstruction', pages: 'pp. 517–529', verified: true, note: 'Directly inspected for scalp layers, vascularity, innervation, biomechanics, regional defect algorithms, tissue expansion, grafts, free flaps, replantation and calvarial materials.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 39: Scalp and Calvarial Reconstruction', pages: 'pp. 354–363', verified: true, note: 'Directly inspected for anatomy, blood supply, innervation, Orticochea and pinwheel flaps, parietal defects, calvarial graft donor site, scalp replantation and PEEK.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Directly inspected. The module explicitly includes scalp within its title; the inspected UEMS pages do not specify a separate calvarial reconstruction competency list.' },
  ];
  scalpCalvarialNode.uemsCompetencies = [
    'Recognise the UEMS 2024 inclusion of scalp within Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck',
    'Apply the scalp anatomy and reconstruction principles in the Essentials chapter; calvarial reconstruction detail is mapped to Essentials and Q&A Companion, not attributed to a separate UEMS competency',
  ];
  scalpCalvarialNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Cheek Reconstruction — source mapping verified against Janis Chapter 42, Q&A Chapter 42 and UEMS 2024 Head & Neck Surgery.
const cheekReconstructionNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic.toLowerCase() === 'cheek reconstruction');
if (cheekReconstructionNode) {
  cheekReconstructionNode.sourceStatus = 'source-mapped';
  cheekReconstructionNode.objectives = [
    'Describe cheek aesthetic units, SMAS, fat compartments, vascularity and innervation',
    'Assess defect depth, subunit, adjacent structures, skin laxity and previous scars',
    'Select secondary intention, primary closure, grafts and local flaps for small defects',
    'Plan cervicofacial and cervicopectoral flaps while protecting facial nerve and lower eyelid',
    'Reconstruct full-thickness cheek defects with intraoral lining and external cover',
    'Select regional and free flaps and plan contour refinement',
  ];
  cheekReconstructionNode.prerequisites = ['Facial anatomy and SMAS', 'Local flap principles', 'Facial nerve anatomy', 'Free tissue transfer and intraoral reconstruction'];
  cheekReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 42: Cheek Reconstruction', pages: 'pp. 568–576', verified: true, note: 'Directly inspected for cheek anatomy, aesthetic units, reconstructive options, local and cervicofacial flaps, tissue expansion, lining, salvage flaps, free tissue transfer, contour and revision.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 42: Cheek Reconstruction', pages: 'pp. 383–391', verified: true, note: 'Directly inspected for 11 source questions and explanations covering anatomy, grafts, local flaps, cervicofacial flap, expansion, intraoral lining, salvage and free flap reconstruction.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Head and Neck Surgery', pages: 'pp. 96–99', verified: true, note: 'Directly inspected. Includes head and neck anatomy, aesthetic units, and intermediate/advanced knowledge and skills for soft-tissue defect reconstruction; does not specify a cheek-specific flap algorithm.' },
  ];
  cheekReconstructionNode.uemsCompetencies = [
    'Apply UEMS head and neck anatomy, vascular/neural/lymphatic knowledge and aesthetic-unit assessment to cheek defects',
    'Demonstrate knowledge of indications and principles of head and neck soft-tissue defect reconstruction and advanced flap/tissue selection',
    'Formulate a surgical plan and interpret relevant head and neck imaging; UEMS does not prescribe a cheek-specific flap algorithm',
  ];
  cheekReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Face Transplantation — source mapping verified against Janis Chapter 48 and Q&A Companion Chapter 48.
const faceTransplantationNode = curriculumRegistry.find(n => n.domain === 'Head & Neck' && n.topic.toLowerCase() === 'face transplantation');
if (faceTransplantationNode) {
  faceTransplantationNode.sourceStatus = 'source-mapped';
  faceTransplantationNode.objectives = [
    'Define VCA and identify source-defined indications and contraindications for face transplantation',
    'Apply the FACES framework while recognising that it is not formally validated',
    'Plan medical, immunologic, psychiatric, psychosocial, imaging and rehabilitation assessment',
    'Describe donor procurement, recipient preparation, vascular anastomoses and operative sequence',
    'Explain nerve coaptation, induction and maintenance immunosuppression',
    'Recognise acute/chronic rejection, Banff grading, graft loss and long-term complications',
  ];
  faceTransplantationNode.prerequisites = ['Microsurgery principles', 'VCA and transplant immunology', 'Facial anatomy and nerve repair', 'Head and neck reconstruction'];
  faceTransplantationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 48: Face Transplantation', pages: 'pp. 656–663', verified: true, note: 'Directly inspected for indications, FACES, contraindications, candidate assessment, imaging, surgical planning, donor/recipient preparation, operative sequence, immunosuppression, outcomes, rejection and controversies.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 48: Face Transplantation', pages: 'pp. 439–444', verified: true, note: 'Directly inspected for 11 SBA topics and explanations covering indications, contraindications, FACES, Karnofsky score, operative sequence, rejection, PRA and Banff classification.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'General microsurgery, reconstructive planning and multidisciplinary competencies', pages: 'No face-transplant-specific page or syllabus item identified', verified: true, note: 'UEMS 2024 was inspected. It provides broad relevant competencies but does not specify face transplantation, FACES, VCA immunosuppression or Banff rejection grading; these are not attributed to UEMS.' },
  ];
  faceTransplantationNode.uemsCompetencies = [
    'Apply general UEMS microsurgical and reconstructive planning principles to a complex composite tissue reconstruction',
    'Demonstrate multidisciplinary patient assessment, informed consent, psychosocial evaluation and long-term professional responsibility',
    'Face transplantation-specific indications, FACES scoring, immunosuppression and Banff rejection grading are sourced to Essentials Chapter 48 and its Q&A Companion, not claimed as explicit UEMS 2024 competencies',
  ];
  faceTransplantationNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Gynecomastia — Janis Chapter 55, Q&A Companion Chapter 55 and UEMS 2024 Breast Surgery competencies directly inspected.
const gynecomastiaNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'gynecomastia');
if (gynecomastiaNode) {
  gynecomastiaNode.sourceStatus = 'source-mapped';
  gynecomastiaNode.objectives = [
    'Differentiate true glandular gynecomastia from pseudogynecomastia and suspicious male breast masses',
    'Explain physiologic, idiopathic, pathologic and pharmacologic causes',
    'Take a focused medication, endocrine, systemic and family history and examine the breast and testes',
    'Select targeted endocrine tests, testicular ultrasound and breast imaging according to clinical findings',
    'Recognise when observation, cause-directed treatment or selected medical therapy is appropriate',
    'Use Simon, UTSW and McMaster classifications to describe volume, tissue composition and skin excess',
    'Select liposuction, subareolar gland excision, skin excision and NAC repositioning according to deformity',
    'Prevent and manage haematoma, seroma, contour deformity, sensory change and under-resection',
  ];
  gynecomastiaNode.prerequisites = ['Breast anatomy and embryology', 'Breast assessment', 'Breast reduction'];
  gynecomastiaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 55: Gynecomastia', pages: 'pp. 753–762', verified: true, note: 'Directly inspected for male chest anatomy, true versus pseudogynecomastia, pathogenesis, causes, cancer risk, workup, natural history, classification, liposuction, gland excision, skin management and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 55: Gynecomastia', pages: 'pp. 499–507', verified: true, note: 'Directly inspected for aetiology, medication review, examination, investigations, cancer risk, classification, natural history, operative selection and complications.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — benign breast conditions and aesthetic breast surgery', pages: 'pp. 34–37', verified: true, note: 'Mapped knowledge of presentation, aetiology, management and complications of gynaecomastia; focused breast history and examination, investigations, diagnostic synthesis and the technical skill of excision incorporating appropriate liposuction.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 27: Gynecomastia', pages: 'pp. 231–238', verified: true, note: 'Directly inspected supplementary board-review material for aetiology, genital examination, red flags, investigation, classification, observation, operative options and complications; historical categorical recommendations are not treated as universal rules.' },
  ];
  gynecomastiaNode.uemsCompetencies = [
    'Describe presentation, aetiology, management and complications of gynaecomastia',
    'Take a targeted breast history and examine breast, axilla and relevant systems',
    'Use appropriate investigations and formulate a management plan',
    'Demonstrate diagnostic synthesis, judgement and surgical planning',
    'Perform or manage excision of gynaecomastia incorporating appropriate forms of liposuction',
  ];
  gynecomastiaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Breast Cancer — Janis Chapter 56, Q&A Companion Chapter 56, Pearls of Wisdom Chapters 20–22, 2014 Case Review Chapter 25 and UEMS 2024 competencies directly inspected.
const breastCancerNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'breast cancer');
if (breastCancerNode) {
  breastCancerNode.sourceStatus = 'source-mapped';
  breastCancerNode.objectives = [
    'Perform triple assessment and ensure clinical, imaging and pathology findings are concordant',
    'Interpret histology, grade, ER, PR and HER2 biomarkers',
    'Understand anatomic and prognostic staging and use the current UICC/AJCC edition',
    'Assess inherited risk and indications for genetic counselling or testing',
    'Compare breast conservation, mastectomy and axillary staging options',
    'Understand neoadjuvant and adjuvant systemic therapy and radiotherapy principles',
    'Plan oncoplastic volume displacement or replacement without compromising oncologic margins',
    'Coordinate immediate or delayed reconstruction with the breast MDT and likely radiotherapy',
  ];
  breastCancerNode.prerequisites = ['Breast anatomy and embryology', 'Breast assessment', 'Breast reduction', 'Gynecomastia'];
  breastCancerNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 56: Breast Cancer', pages: 'pp. 763–776', verified: true, note: 'Directly inspected for detection, triple assessment, imaging, pathology, biomarkers, staging, breast-conserving surgery, mastectomy, axillary management, systemic therapy, radiotherapy and oncoplastic surgery.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 56: Breast Cancer', pages: 'pp. 508–516', verified: true, note: 'Directly inspected for risk factors, triple assessment, imaging, pathology, biomarkers, staging, breast conservation, mastectomy, axillary surgery, systemic treatment and reconstruction considerations.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Breast Cancer', pages: 'pp. 31–34', verified: true, note: 'Mapped histology and DCIS, TNM and prognostic factors, genetics, screening, medical and surgical treatment, MDT, triple assessment, imaging, biopsy, axillary surgery, mastectomy, therapeutic mammoplasty and volume displacement/replacement.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 20: Breast Cancer; Chapters 21–22: Skin-Sparing and Nipple-Sparing Mastectomy', pages: 'pp. 157–180', verified: true, note: 'Directly inspected for invasive and in-situ disease, diagnostic work-up, breast conservation, mastectomy definitions, NSM selection and complications, axillary management, systemic/radiation treatment and reconstruction considerations. Historical numeric thresholds and categorical contraindications are not treated as universal current rules.' },
    { sourceId: 'case-review-2014', title: 'Albert S. Woo et al., Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapter 25: Breast Cancer Reconstruction', pages: 'pp. 109–112', verified: true, note: 'Directly inspected the oral-board case framework for oncologic history, tumour stage and operation, chemotherapy/radiotherapy history, reconstruction timing and type, donor-site assessment, complications and critical errors.' },
  ];
  breastCancerNode.uemsCompetencies = [
    'Understand epidemiology, histological classification, invasive subtypes and DCIS',
    'Understand UICC-TNM staging, prognostic factors and the breast cancer MDT dataset',
    'Understand screening, male breast cancer, genetic risk, systemic therapy and radiotherapy',
    'Take a focused breast history, examine breast and nodal basins and initiate triple assessment',
    'Interpret imaging and pathology and develop a documented management plan',
    'Understand breast conservation, mastectomy, sentinel node biopsy and axillary dissection',
    'Understand therapeutic mammoplasty, immediate reconstruction and oncoplastic volume displacement/replacement',
  ];
  breastCancerNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Autologous Breast Reconstruction — Janis Chapter 57, Q&A Companion Chapter 57 and UEMS 2024 autologous reconstruction competencies directly inspected.
const autologousBreastReconstructionNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'autologous reconstruction');
if (autologousBreastReconstructionNode) {
  autologousBreastReconstructionNode.sourceStatus = 'source-mapped';
  autologousBreastReconstructionNode.objectives = [
    'Select immediate, delayed-immediate or delayed reconstruction according to radiotherapy, patient factors and oncologic priorities',
    'Assess donor sites, comorbidities, previous operations, scars and donor-site function',
    'Compare pedicled LD, TRAM, MS-TRAM, DIEP and SIEA flaps',
    'Understand perforator anatomy, angiosomes, venous drainage and preoperative CTA/MRA',
    'Compare TUG, PAP, SGAP and IGAP flaps for patients unsuitable for abdominal tissue transfer',
    'Select recipient vessels and formulate a microsurgical back-up plan',
    'Monitor free flaps and recognise arterial or venous compromise',
    'Prevent and manage flap loss, seroma, fat necrosis, wound problems and donor-site morbidity',
    'Assess long-term outcomes and patient-reported outcome measures',
  ];
  autologousBreastReconstructionNode.prerequisites = ['Breast cancer', 'Microsurgery', 'Perforator flaps'];
  autologousBreastReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 57: Autologous Breast Reconstruction', pages: 'pp. 777–793', verified: true, note: 'Directly inspected for timing, contraindications, LD flap, abdominal TRAM/MS-TRAM/DIEP/SIEA options, thigh TUG/PAP, gluteal SGAP/IGAP, recipient vessels, postoperative care, complications and outcomes.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 57: Autologous Breast Reconstruction', pages: 'pp. 517–526', verified: true, note: 'Directly inspected for timing, LD flap, abdominal donor-site contraindications, CTA/MRA, venous outflow, thigh and gluteal flaps and recipient vessel selection.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 24: Breast Reconstruction — Alternative Flaps', pages: 'pp. 195–210', verified: true, note: 'Inspected for LD flap, recipient vessel comparison, alternative autologous donor sites and breast reconstruction decision points.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 74: Perforator Flaps', pages: 'pp. 713–726', verified: true, note: 'Inspected for DIEP, PAP, SGAP/IGAP, ALT and TDAP options, venous lifeboat concepts and perforator-based breast reconstruction.' },
    { sourceId: 'case-review-2014', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapter 25: Breast Cancer Reconstruction', pages: 'pp. 109–112', verified: true, note: 'Inspected for case-based reconstructive decision-making and comparison of implant and autologous options; source case content remains distinct from original PLASTQUEST teaching and questions.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Reconstruction — Autologous Tissue Based Techniques', pages: 'pp. 39–40', verified: true, note: 'Mapped flap classification, donor-site and microsurgical principles, LD/abdominal/GAP/TUG/TDAP anatomy, immediate versus delayed reconstruction, radiotherapy effects, investigations, perioperative safety, complications, PROMs, monitoring, free-flap techniques and salvage.' },
  ];
  autologousBreastReconstructionNode.uemsCompetencies = [
    'Understand flap classification, flap outcome factors, donor-site considerations and microsurgery',
    'Apply safe positioning, pressure-area and nerve protection, skin preparation, antibiotic prophylaxis and postoperative care planning',
    'Understand LD, abdominal wall, I/S GAP, TUG and TDAP anatomy and angiosomes',
    'Assess immediate versus delayed reconstruction, radiotherapy effects and preoperative investigations',
    'Obtain informed consent and set realistic expectations',
    'Assess and monitor free flaps and plan management of complications',
    'Understand flap salvage, microvascular anastomosis, flap shaping and lipomodelling',
    'Assess long-term clinical outcomes and PROMs',
  ];
  autologousBreastReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Implant-Based Breast Reconstruction — Janis Chapter 58, Q&A Companion Chapter 58 and UEMS 2024 implant-based reconstruction competencies directly inspected.
const implantBasedBreastReconstructionNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'implant reconstruction');
if (implantBasedBreastReconstructionNode) {
  implantBasedBreastReconstructionNode.sourceStatus = 'source-mapped';
  implantBasedBreastReconstructionNode.objectives = [
    'Select suitable patients and optimise smoking, systemic disease and other modifiable risks',
    'Assess mastectomy skin-flap thickness and perfusion before device placement',
    'Compare direct-to-implant and two-stage expander-to-implant reconstruction',
    'Compare subpectoral, dual-plane and prepectoral pockets and their specific risks',
    'Understand implant dimensions, ADM/dermal support materials and tissue interface',
    'Recognise and manage infection, seroma, exposure, extrusion, malposition and capsular contracture',
    'Recognise late seroma or mass presentations requiring assessment for BIA-ALCL or BIA-SCC',
    'Plan long-term surveillance, revision and informed consent',
  ];
  implantBasedBreastReconstructionNode.prerequisites = ['Breast cancer', 'Autologous breast reconstruction', 'Breast anatomy and embryology'];
  implantBasedBreastReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 58: Implant-Based Breast Reconstruction', pages: 'pp. 794–804', verified: true, note: 'Directly inspected for implant versus autologous comparison, ADM, device selection, mastectomy flap viability, two-stage and direct-to-implant procedures, pocket planes, infection/exposure, radiotherapy and long-term outcomes.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 58: Implant-Based Breast Reconstruction', pages: 'pp. 527–533', verified: true, note: 'Directly inspected for ADM, prepectoral reconstruction, two-stage expansion, mastectomy flap viability, patient selection, radiotherapy and early complications.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 23: Expander–Implant and Nipple–Areolar Reconstruction', pages: 'pp. 181–194', verified: true, note: 'Inspected for expander/implant reconstruction principles, device-related complications and implant-associated lymphoma context.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Reconstruction — Implant Based Techniques', pages: 'pp. 37–38', verified: true, note: 'Mapped indications and contraindications, implant/expander anatomy, alloplastic and dermal materials, infection, extrusion, capsular contracture, radiotherapy, BIA-ALCL, BIA-SCC, consent, subpectoral pocket and staged/prepectoral reconstruction, plus basic operative safety and intermediate/advanced technical competencies.' },
  ];
  implantBasedBreastReconstructionNode.uemsCompetencies = [
    'Understand indications, contraindications, device anatomy and tissue interface',
    'Understand alloplastic materials, dermal xenografts and device options',
    'Understand implant infection, extrusion, capsular contracture and radiotherapy effects',
    'Recognise BIA-ALCL and BIA-SCC and understand the need for diagnostic assessment',
    'Assess patient suitability and optimise smoking and systemic disease',
    'Obtain informed consent and set realistic expectations',
    'Understand subpectoral pocket creation, expander exchange and advanced prepectoral techniques',
    'Apply basic operative safety: antibiotic and drain planning, glove changes, safe table use, pressure-area protection and prevention of positioning-related nerve injury',
  ];
  implantBasedBreastReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Secondary Breast Reconstruction — Janis Chapter 59, Q&A Companion Chapter 59 and UEMS advanced breast reconstruction competencies directly inspected.
const secondaryBreastReconstructionNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'secondary reconstruction');
if (secondaryBreastReconstructionNode) {
  secondaryBreastReconstructionNode.sourceStatus = 'source-mapped';
  secondaryBreastReconstructionNode.objectives = [
    'Assess revision needs using breast footprint, soft-tissue conus and skin envelope',
    'Correct volume excess, volume deficiency and contour irregularity with liposuction, direct excision or fat grafting',
    'Restore the inframammary fold using flap, suture or template-based techniques',
    'Manage major malposition, pocket distortion, skin shortage and radiation-related deformity',
    'Select contralateral reduction, augmentation, mastopexy or differential procedures for symmetry',
    'Plan staged refinements and nipple reconstruction after the breast mound is stable',
    'Assess fat necrosis, imaging changes, implant problems and long-term outcomes',
  ];
  secondaryBreastReconstructionNode.prerequisites = ['Breast cancer', 'Autologous breast reconstruction', 'Implant-based breast reconstruction'];
  secondaryBreastReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 59: Secondary Breast Reconstruction', pages: 'pp. 805–811', verified: true, note: 'Directly inspected for revision assessment, footprint/conus/skin envelope, soft-tissue reduction and augmentation, fat grafting, IMF reconstruction, major malposition and contralateral symmetry.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 59: Secondary Breast Reconstruction', pages: 'pp. 534–540', verified: true, note: 'Directly inspected for revision counselling, breast framework, contour correction, fat grafting, symmetry procedures and IMF reconstruction.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Reconstruction — advanced outcomes, revision, lipomodelling and secondary aesthetic correction', pages: 'pp. 38–40', verified: true, note: 'Mapped advanced correction of aesthetic deficiencies, secondary procedures, lipomodelling, flap salvage, outcomes and PROMs. UEMS does not prescribe one universal secondary revision algorithm.' },
  ];
  secondaryBreastReconstructionNode.uemsCompetencies = [
    'Assess long-term clinical outcomes and patient-reported outcome measures',
    'Identify and correct aesthetic deficiencies as secondary procedures',
    'Understand lipomodelling indications, complications and follow-up',
    'Understand revision options after implant, flap or radiation-related deformity',
    'Obtain informed consent and set realistic expectations for staged reconstruction',
  ];
  secondaryBreastReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Nipple-Areolar Reconstruction — Janis Chapter 60, Q&A Companion Chapter 60 and UEMS 2024 advanced breast reconstruction competencies directly inspected.
const nippleAreolarReconstructionNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'nipple-areola reconstruction');
if (nippleAreolarReconstructionNode) {
  nippleAreolarReconstructionNode.sourceStatus = 'source-mapped';
  nippleAreolarReconstructionNode.objectives = [
    'Select appropriate timing after stable breast mound reconstruction and completion of adjuvant treatment',
    'Mark nipple position with the patient standing and optimise symmetry',
    'Compare C-V, skate, modified skate, star, Bell, fishtail, S and MDOT local flaps',
    'Understand nipple sharing and donor nipple morbidity',
    'Select tattooing or skin grafting for areolar reconstruction',
    'Counsel about projection loss, scar stretch, pigment fading and possible touch-up',
    'Recognise radiotherapy-related wound risk and flap necrosis',
    'Assess inverted nipples, exclude malignancy and select duct-preserving or duct-dividing correction',
  ];
  nippleAreolarReconstructionNode.prerequisites = ['Breast cancer', 'Autologous breast reconstruction', 'Implant-based breast reconstruction', 'Secondary breast reconstruction'];
  nippleAreolarReconstructionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 60: Nipple-Areolar Reconstruction', pages: 'pp. 812–826', verified: true, note: 'Directly inspected for indications, timing, positioning, local flap techniques, nipple sharing, areolar tattooing and grafts, projection loss, complications, radiotherapy and inverted nipple correction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 60: Nipple-Areolar Reconstruction', pages: 'pp. 541–547', verified: true, note: 'Directly inspected for timing, positioning, skate/C-V/Bell/star/fishtail/S flaps, projection loss, inverted nipple causes and grading.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Reconstruction — advanced nipple reconstruction techniques and outcomes', pages: 'pp. 38–40', verified: true, note: 'Mapped nipple reconstruction as an advanced breast reconstruction technical competency and long-term outcome/PROM assessment.' },
  ];
  nippleAreolarReconstructionNode.uemsCompetencies = [
    'Understand indications and timing for nipple reconstruction after breast mound reconstruction',
    'Understand local flap and nipple-sharing techniques and their limitations',
    'Understand areolar tattooing, projection loss and long-term outcomes',
    'Recognise complications and the increased risk associated with radiotherapy',
    'Demonstrate informed consent and patient participation in positioning',
  ];
  nippleAreolarReconstructionNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Breast Assessment — Janis Chapter 49, Q&A Companion Chapter 49 and UEMS 2024 Breast Assessment competencies directly inspected.
const breastAssessmentNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'breast assessment');
if (breastAssessmentNode) {
  breastAssessmentNode.sourceStatus = 'source-mapped';
  breastAssessmentNode.objectives = [
    'Take a focused breast history covering symptoms, risk factors, previous procedures and patient goals',
    'Perform systematic breast and axillary examination and record findings accurately',
    'Measure both breasts and document footprint, skin quality, NAC position, ptosis and asymmetry',
    'Assess chest-wall shape, breast proportions and patient-specific aesthetic goals',
    'Select appropriate investigations and understand the concept and limitations of triple assessment',
    'Recognise red flags and refer for diagnostic assessment before elective surgery',
    'Interpret initial imaging and pathology reports and recognise clinical-imaging discordance',
    'Use diagnostic synthesis to formulate a documented and patient-centred management plan',
  ];
  breastAssessmentNode.prerequisites = ['Breast anatomy and embryology', 'Congenital breast deformities'];
  breastAssessmentNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 49: Breast Anatomy and Embryology', pages: 'pp. 667–677', verified: true, note: 'Directly inspected for breast anatomy, vascular/lymphatic/nerve supply, breast footprint, aesthetic measurements, ptosis, chest-wall muscles and relevant complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 49: Breast Anatomy and Embryology', pages: 'pp. 447–455', verified: true, note: 'Directly inspected for normal breast anatomy, vascular and sensory supply, axillary anatomy, lymphatic drainage, breast aesthetics and postoperative nerve injury.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Basic Sciences and Breast Assessment', pages: 'pp. 30–31', verified: true, note: 'Mapped focused breast history, breast/axillary examination, triple assessment, imaging and biopsy interpretation, accurate documentation, aesthetic measurements, diagnostic synthesis and surgical planning.' },
  ];
  breastAssessmentNode.uemsCompetencies = [
    'Take a focused breast history and examine breast and axilla',
    'Request the components of triple assessment and ensure results are discussed at breast MDT',
    'Accurately record diagnostic findings',
    'Interpret mammogram, ultrasound and biopsy findings',
    'Demonstrate breast aesthetic analysis, measurements and asymmetry assessment',
    'Demonstrate diagnostic synthesis, judgement and surgical planning',
  ];
  breastAssessmentNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Oncoplastic Breast Surgery — Janis and Q&A Chapter 56, Q&A Chapter 5: Perforator Flaps, Pearls Chapter 74 and UEMS 2024 technical competencies directly inspected.
const oncoplasticNode = curriculumRegistry.find(n => n.domain === 'Breast' && n.topic.toLowerCase() === 'oncoplastic techniques');
if (oncoplasticNode) {
  oncoplasticNode.sourceStatus = 'source-mapped';
  oncoplasticNode.objectives = [
    'Select patients for oncoplastic breast-conserving surgery using tumour-to-breast ratio, tumour location and breast morphology',
    'Plan tumour localisation, incision, specimen orientation and tumour-bed clips',
    'Compare volume displacement, therapeutic mammoplasty and volume replacement',
    'Select defect-specific local glandular rearrangement and perforator flaps',
    'Understand LICAP, LTAP, AICAP, MICAP and TDAP options for partial breast defects',
    'Coordinate contralateral symmetrisation and staged procedures',
    'Protect oncologic margins and plan re-excision when required',
    'Anticipate radiotherapy-related changes and manage fat necrosis, wound problems and contour deformity',
  ];
  oncoplasticNode.prerequisites = ['Breast cancer', 'Breast assessment', 'Breast reduction', 'Mastopexy', 'Autologous breast reconstruction'];
  oncoplasticNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 56: Breast Cancer — Breast-Conserving and Oncoplastic Surgery', pages: 'pp. 768–770', verified: true, note: 'Directly inspected for breast-conserving surgery, oncoplastic principles, volume displacement, tissue redistribution, therapeutic mammoplasty and contralateral symmetry.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 56: Breast Cancer — Breast Conservation Therapy', pages: 'pp. 513–516', verified: true, note: 'Directly inspected for therapeutic mammoplasty, tumour-to-breast ratio, contraindications to breast conservation, margins and axillary principles relevant to oncoplastic planning.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Breast Surgery — Breast Cancer, Technical Skills and Procedures', pages: 'pp. 31–33', verified: true, note: 'Mapped therapeutic mammoplasty, immediate breast reconstruction and advanced oncoplastic volume displacement/replacement procedures.' },
    { sourceId: 'pearls-2016', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016)', chapter: 'Chapter 74: Perforator Flaps', pages: 'pp. 713–726', verified: true, note: 'Directly inspected for perforator flap principles and breast reconstruction options, including thoracodorsal artery perforator flap use in selected partial breast defects; does not provide a complete reference for every named intercostal perforator flap.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 5: Perforator Flaps', pages: 'pp. 46–51', verified: true, note: 'Directly inspected for perforator anatomy variability, preoperative mapping and technical principles relevant to flap planning; not a dedicated partial breast reconstruction chapter.' },
  ];
  oncoplasticNode.uemsCompetencies = [
    'Understand indications and contraindications for breast-conserving surgery and oncoplastic techniques',
    'Plan therapeutic mammoplasty and select volume displacement or volume replacement',
    'Understand local and regional perforator flaps for partial breast reconstruction',
    'Orient specimens, mark tumour beds and coordinate radiotherapy planning',
    'Manage margins, re-excision, asymmetry and complications',
  ];
  oncoplasticNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Chest Wall Reconstruction — Janis Chapter 61, Q&A Companion Chapter 61 and UEMS 2024 Chest Wall competencies directly inspected.
const chestWallNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'chest wall reconstruction');
if (chestWallNode) {
  chestWallNode.sourceStatus = 'source-mapped';
  chestWallNode.objectives = [
    'Assess chest wall defects in relation to respiratory mechanics, skeletal stability and vital structures',
    'Explain goals of reconstruction and indications for skeletal support',
    'Classify median sternotomy wounds using Pairolero, Starzynski and Amsterdam systems',
    'Plan staged debridement, infection control and negative-pressure wound therapy',
    'Compare mesh, methylmethacrylate, titanium fixation and biologic support materials',
    'Select pectoralis major, rectus abdominis, latissimus dorsi, serratus anterior and omental flaps',
    'Assess internal mammary vessel availability and effects of previous cardiothoracic surgery',
    'Manage dead space, empyema, bronchopleural fistula and radiation-related defects',
    'Recognise Poland syndrome, pectus excavatum and pectus carinatum',
    'Formulate multidisciplinary plans for complex and salvage chest wall reconstruction',
  ];
  chestWallNode.prerequisites = ['Flap anatomy', 'Muscle flaps', 'Wound management', 'Microsurgery'];
  chestWallNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 61: Chest Wall Reconstruction', pages: 'pp. 829–844', verified: true, note: 'Directly inspected for reconstruction goals, partial/full-thickness defects, skeletal indications, prosthetic materials, locoregional flaps, sternotomy classifications, NPWT, complications and outcomes.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 61: Chest Wall Reconstruction', pages: 'pp. 551–555', verified: true, note: 'Directly inspected for chest wall anatomy, respiratory muscles, skeletal defect indications, sternotomy classification, flap selection, Poland syndrome and pectus deformities.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Chest Wall Reconstruction', pages: 'pp. 50–51', verified: true, note: 'Mapped anatomy and respiratory mechanics, cardiothoracic complications, skeletal reconstruction, congenital deformities, sternotomy wounds, regional flaps, prosthetic materials, radiation, dead space, BPF, omentum, free flaps, salvage and competency-level technical skills.' },
  ];
  chestWallNode.uemsCompetencies = [
    'Understand chest wall anatomy, respiratory mechanics and cardiothoracic access complications',
    'Understand indications for skeletal reconstruction and congenital chest wall deformities',
    'Understand regional flaps, sternotomy wound classifications, prosthetic materials and radiation effects',
    'Assess sternotomy wounds, chest wall tumours and congenital deformities',
    'Formulate multidisciplinary plans and consent for chest wall reconstruction',
    'Perform or manage NPWT, skin grafts and local flaps at basic level',
    'Manage debridement and pectoralis/rectus pedicled flaps at intermediate level',
    'Understand advanced regional/free tissue transfer, omental flaps and salvage reconstruction',
  ];
  chestWallNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Abdominal Wall Reconstruction — Janis Chapter 62, Q&A Companion Chapter 62 and UEMS 2024 abdominal wall defect competencies directly inspected.
const abdominalWallNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'abdominal wall reconstruction');
if (abdominalWallNode) {
  abdominalWallNode.sourceStatus = 'source-mapped';
  abdominalWallNode.objectives = [
    'Describe anterior abdominal wall myofascial layers, vascular supply and segmental innervation',
    'Assess ventral hernia defects, muscle retraction, skin deficiency and loss of domain',
    'Optimise modifiable patient and wound risk factors',
    'Understand VHWG and modified risk classifications and their limitations',
    'Compare prosthetic and biologic reinforcement materials and select a mesh plane',
    'Compare anterior component separation, perforator-sparing approaches and posterior component separation/TAR',
    'Preserve neurovascular bundles and abdominal wall function',
    'Manage contamination, enterocutaneous fistula and staged reconstruction',
    'Reconstruct donor-site defects after TRAM, MS-TRAM and DIEP harvest',
    'Select regional/free flaps for composite abdominal wall defects',
  ];
  abdominalWallNode.prerequisites = ['Abdominal wall anatomy', 'Flap anatomy', 'Wound management', 'Microsurgery'];
  abdominalWallNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 62: Abdominal Wall Reconstruction', pages: 'pp. 845–862', verified: true, note: 'Directly inspected for anterior abdominal wall anatomy, risk classification, optimisation, reinforcement materials, mesh plane, anterior/posterior component separation, TAR, skin and soft-tissue reconstruction, fistula and donor-site defects.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 62: Abdominal Wall Reconstruction', pages: 'pp. 557–565', verified: true, note: 'Directly inspected for abdominal wall anatomy and vascular supply, VHWG/Kanters classification, mesh choice and position, component separation, donor-site repair and ventral hernia management.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Soft Tissue Reconstruction and Trunk/Abdominal Wall Defects', pages: 'pp. 134, 143', verified: true, note: 'Mapped advanced knowledge of abdominal wall defect reconstruction (UEMS p. 143), with intermediate clinical competencies for imaging interpretation, donor-site assessment and local/free flap planning. Hernia repair is listed as an intermediate technical skill in the separate Skin and Soft Tissue Surgery technical-skills section, not specifically under the abdominal-wall-defect competency.' },
  ];
  abdominalWallNode.uemsCompetencies = [
    'Understand options for soft-tissue reconstruction according to defect location and analysis',
    'Understand reconstructive options for abdominal wall defects',
    'Assess potential donor sites and plan local or free flap reconstruction',
    'Recognise that UEMS lists hernia repair as an intermediate technical skill in the separate Skin and Soft Tissue Surgery section',
    'Formulate logical procedural plans for complex reconstructive surgery',
    'Work within a multidisciplinary team and refer to related specialists',
  ];
  abdominalWallNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Posterior Trunk Reconstruction — Janis Chapter 63, Q&A Companion Chapter 63 and UEMS general soft-tissue reconstruction competencies directly inspected.
const posteriorTrunkNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'posterior trunk reconstruction');
if (posteriorTrunkNode) {
  posteriorTrunkNode.sourceStatus = 'source-mapped';
  posteriorTrunkNode.objectives = [
    'Assess posterior trunk defects by level, depth, hardware, spinal cord exposure, infection and CSF leak',
    'Understand cervical, thoracic, lumbar and sacral muscular anatomy',
    'Plan debridement and hardware preservation with the spinal surgery team',
    'Select paraspinous muscle flaps for midline thoracic and lumbar wounds',
    'Select trapezius, latissimus, reverse latissimus, lumbar perforator and omental flaps by defect level',
    'Understand gluteal flaps and VRAM for sacral and pelvic defects',
    'Plan free tissue transfer when local and regional options are inadequate',
    'Recognise CSF leak, epidural haematoma, osteomyelitis and hardware exposure',
    'Understand indications for vascularised bone reconstruction after major spinal or sacral resection',
  ];
  posteriorTrunkNode.prerequisites = ['Flap anatomy', 'Muscle flaps', 'Wound management', 'Microsurgery', 'Chest wall reconstruction'];
  posteriorTrunkNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 63: Posterior Trunk Reconstruction', pages: 'pp. 863–871', verified: true, note: 'Directly inspected for posterior trunk anatomy, wound causes, spinal hardware assessment, lateral defects, paraspinous, trapezius, latissimus, reverse latissimus, omental, gluteal and lumbar perforator flaps, CSF leak and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 63: Posterior Trunk Reconstruction', pages: 'pp. 566–571', verified: true, note: 'Directly inspected for posterior muscular anatomy, free flap recipient vessel limitations, spinal wound management, cervical flap choice, thoracolumbar paraspinous flaps and secondary reconstruction.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'General Reconstructive Techniques for Skin and Soft Tissue Surgery', pages: 'pp. 134–135, 143', verified: true, note: 'Mapped general local/regional/free flap, perforator and angiosome knowledge, donor-site assessment, defect analysis and multidisciplinary reconstruction competencies. UEMS 2024 does not define a separate posterior trunk module.' },
  ];
  posteriorTrunkNode.uemsCompetencies = [
    'Understand perforator and angiosome anatomy for local, regional and distal flaps',
    'Assess complex soft-tissue defects and select appropriate reconstructive options',
    'Assess donor sites and plan local, regional or free flap reconstruction',
    'Work with the spinal surgery team and other specialists for complex wounds',
    'Demonstrate informed consent and multidisciplinary planning',
  ];
  posteriorTrunkNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Perineal Reconstruction — Janis Chapter 64, Q&A Companion Chapter 64 and UEMS 2024 perineal defect competencies directly inspected.
const perinealNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'perineal reconstruction');
if (perinealNode) {
  perinealNode.sourceStatus = 'source-mapped';
  perinealNode.objectives = [
    'Assess perineal defects after tumour extirpation, APR, pelvic exenteration, Fournier’s gangrene and trauma',
    'Understand perineal boundaries, urogenital and anal triangles and reconstructive challenges',
    'Plan debridement, infection control, radiation-aware reconstruction and pelvic dead-space obliteration',
    'Select VRAM, gracilis, ALT, Singapore/pudendal thigh and posterior thigh flaps according to defect',
    'Apply the Cordeiro vaginal-defect classification and reconstructive algorithm (Singapore/perforator flap for type IA, rectus for IB/IIA, bilateral gracilis or rectus for IIB)',
    'Plan scrotal, vulvar, vaginal and penile reconstruction with functional goals',
    'Understand donor-site morbidity, stoma planning and the role of free tissue transfer',
    'Recognise UEMS basic, intermediate and advanced perineal reconstruction competencies',
  ];
  perinealNode.prerequisites = ['Flap anatomy', 'Muscle flaps', 'Wound management', 'Abdominal wall reconstruction', 'Posterior trunk reconstruction'];
  perinealNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 64: Perineal Reconstruction', pages: 'pp. 872–879', verified: true, note: 'Directly inspected for anatomy, causes, wound challenges, VRAM, gracilis, ALT, Singapore/pudendal thigh, posterior thigh, the Cordeiro vaginal reconstruction algorithm, penile, scrotal and vulvar reconstruction.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 64: Perineal Reconstruction', pages: 'pp. 572–577', verified: true, note: 'Directly inspected for perineal anatomy, skin graft limitations, flap selection and vascular supply, Cordeiro vaginal defect classification and algorithm, vaginal and penile reconstruction.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Perineal Defects and Genital Reconstruction', pages: 'pp. 81–82', verified: true, note: 'Mapped basic perineal assessment and wound management, intermediate lotus/gracilis/VRAM and vaginal/labial flap planning, and advanced external pudendal, posterior thigh, VRAM and free flap reconstruction.' },
  ];
  perinealNode.uemsCompetencies = [
    'Assess perineal defects including Fournier’s gangrene and anticipated oncologic defects',
    'Plan local and regional flaps including lotus, gracilis and VRAM',
    'Consent for graft and flap reconstruction',
    'Manage skin grafts and NPWT at basic level',
    'Manage local vaginal/labial flaps, gracilis and exposed testicular coverage at intermediate level',
    'Understand external pudendal, posterior thigh, VRAM and free flaps for major defects at advanced level',
  ];
  perinealNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Genitourinary Reconstruction — Janis Chapter 65, Q&A Companion Chapter 65 and UEMS genital reconstruction competencies directly inspected.
const genitourinaryNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'genitourinary reconstruction');
if (genitourinaryNode) {
  genitourinaryNode.sourceStatus = 'source-mapped';
  genitourinaryNode.objectives = [
    'Explain GU embryology, sexual differentiation and external genital anatomy',
    'Assess ambiguous genitalia/DSD with appropriate investigations, sensitive communication and MDT input',
    'Assess congenital vaginal agenesis and understand dilation and reconstructive options',
    'Assess acquired vaginal/vulvar defects and select grafts, local, regional or free flaps',
    'Classify hypospadias and plan distal, proximal and staged urethral reconstruction',
    'Understand epispadias, bladder exstrophy and reconstructive goals',
    'Understand Peyronie disease, penile reconstruction and traumatic replantation',
    'Select scrotal coverage while preserving testicular function',
    'Recognise Fournier gangrene and prioritise urgent infection control before reconstruction',
  ];
  genitourinaryNode.prerequisites = ['Perineal reconstruction', 'Flap anatomy', 'Wound healing', 'Microsurgery', 'Basic urology'];
  genitourinaryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 65: Genitourinary Reconstruction', pages: 'pp. 880–889', verified: true, note: 'Directly inspected for GU embryology, male/female genital anatomy, vascular and neural supply, vaginal agenesis and acquired vaginal/vulvar defects, hypospadias, epispadias, Peyronie disease, penile and scrotal reconstruction, and Fournier gangrene.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 65: Genitourinary Reconstruction', pages: 'pp. 578–584', verified: true, note: 'Directly inspected for examinable GU embryology, vaginal agenesis, vaginal reconstruction techniques, hypospadias, epispadias, penile reconstruction and Fournier gangrene.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Epispadias, Anomalies of Female Genitalia, Ambiguous Genitalia and Acquired Perineal Defects', pages: 'pp. 80–82', verified: true, note: 'Mapped basic knowledge of genital anatomy, psychological management and MDT care; intermediate knowledge of epispadias, MRKH and male genital reconstruction; advanced chromosome and sex-steroid assessment in ambiguous genitalia; and clinical/technical skills for grafts, flaps, urethral and genital reconstruction.' },
  ];
  genitourinaryNode.uemsCompetencies = [
    'Demonstrate knowledge of normal external genital anatomy and variations and psychological/MDT management',
    'Understand epispadias and bladder exstrophy and principles of treatment',
    'Understand congenital and acquired female genital defects and functional goals',
    'Understand male genital reconstruction after infection, cancer, trauma and vascular malformation',
    'Assess ambiguous genitalia/DSD with chromosome and sex-steroid profiles and an MDT approach',
    'Understand staged buccal mucosal or bladder mucosal urethral reconstruction',
    'Understand skin graft and flap reconstruction of the urethra, penis, scrotum and female genitalia',
  ];
  genitourinaryNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Pressure Sores — Janis Chapter 66 and Q&A Companion Chapter 66; UEMS general skin/soft-tissue competencies mapped.
const pressureSoresNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'pressure sores');
if (pressureSoresNode) {
  pressureSoresNode.sourceStatus = 'source-mapped';
  pressureSoresNode.objectives = [
    'Explain extrinsic and intrinsic pressure injury mechanisms and assess risk with the Braden scale',
    'Stage pressure injuries and recognise unstageable wounds and deep tissue injury',
    'Plan prevention, pressure redistribution and multidisciplinary optimisation',
    'Assess chronic wounds and investigate osteomyelitis and possible malignant transformation',
    'Select medical wound care, debridement and negative-pressure therapy appropriately',
    'Apply operative principles including pseudobursa excision, ostectomy and dead-space obliteration',
    'Select sacral, ischial and trochanteric flaps according to defect and ambulatory status',
    'Plan postoperative off-loading, seating, rehabilitation and recurrence prevention',
  ];
  pressureSoresNode.prerequisites = ['Wound healing', 'Wound closure', 'Flap anatomy', 'Perineal reconstruction', 'Posterior trunk reconstruction'];
  pressureSoresNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 66: Pressure Sores', pages: 'pp. 890–901', verified: true, note: 'Directly inspected for epidemiology, sites, extrinsic/intrinsic factors, Braden scale, NPUAP staging, prevention, patient evaluation, osteomyelitis, Dakin solution, NPWT, operative goals, healthy bony prominence preservation, site-specific flap reconstruction, postoperative off-loading and recurrence data.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 66: Pressure Sores', pages: 'pp. 585–591', verified: true, note: 'Directly inspected for common sites, extrinsic/intrinsic risk factors, Braden scale, staging, pressure values and Kosiak turning principle, prevention, osteomyelitis diagnosis, Dakin solution, pressure sore surgery, healthy-bone preservation and recurrence data.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Skin and Soft Tissue Surgery — general wound, graft and flap competencies', pages: 'pp. 135–137', verified: true, note: 'Mapped general wound assessment and management, local/free flap planning, skin grafting, local flap and pedicled flap competencies (pp. 135–137). UEMS 2024 does not define a separate pressure sore module.' },
  ];
  pressureSoresNode.uemsCompetencies = [
    'Assess skin and soft-tissue defects and plan appropriate wound management',
    'Demonstrate knowledge of skin grafting and local flap options',
    'Understand raising and inset of pedicled autologous flaps',
    'Assess donor sites and preserve reconstructive options',
    'Work with rehabilitation, nursing and other disciplines for complex wound care',
  ];
  pressureSoresNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Lower Extremity Reconstruction — Janis Chapter 67 and UEMS 2024 Lower Limb module.
const lowerExtremityNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'lower extremity reconstruction');
if (lowerExtremityNode) {
  lowerExtremityNode.sourceStatus = 'source-mapped';
  lowerExtremityNode.objectives = [
    'Assess lower-limb trauma using ATLS and document vascular, neurological and soft-tissue status',
    'Classify open tibial fractures using Gustilo-Anderson and Byrd systems',
    'Plan orthoplastic debridement, fracture stabilisation, temporary wound management and definitive coverage',
    'Recognise compartment syndrome and understand pressure measurement and fasciotomy',
    'Explain tibial blood supply and implications for fracture healing',
    'Select regional and free flaps according to defect level and tissue requirements',
    'Evaluate chronic lower-limb wounds and distinguish their aetiologies',
    'Investigate and manage osteomyelitis, vascular injury and limb-threatening complications',
    'Assess limb salvage and amputation options and plan rehabilitation',
  ];
  lowerExtremityNode.prerequisites = ['Wound healing', 'Wound closure', 'Flap anatomy', 'Perforator flaps', 'Microsurgery'];
  lowerExtremityNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 902–921', verified: true, note: 'Inspected for wound aetiology, reconstruction goals, Gustilo and Byrd classifications, orthoplastic sequence, timing of coverage, tibial blood supply, compartment syndrome, gastrocnemius/soleus/reverse sural and free flaps, recipient vessels, chronic ulcers, osteomyelitis, NPWT and amputation.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 591–601', verified: true, note: 'Inspected for Gustilo and Byrd classification, acute treatment sequence, timing of soft-tissue reconstruction, proximal/middle/distal flap options, soleus reach, reverse sural flap, compartment syndrome and osteomyelitis.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb', pages: 'pp. 110–117', verified: true, note: 'Mapped Lower Limb competencies across pp. 110–117: ATLS, angiosomes, Gustilo classification, antibiotics/debridement timing, degloving, fracture fixation, compartment pressure/fasciotomy, local/free-flap planning, recipient-vessel exposure, free flap and vein graft skills, bone transport, vascular injury and amputation.' },
  ];
  lowerExtremityNode.uemsCompetencies = [
    'Apply ATLS principles and assess open lower-limb injuries, vascular status and compartment syndrome',
    'Understand Gustilo classification, angiosomes, degloving, antibiotics, debridement and fracture stabilisation',
    'Plan local and free-flap reconstruction with orthopaedic colleagues',
    'Understand proximal and distal fasciocutaneous flaps, gastrocnemius flap, free-flap anastomosis and vein grafting at the specified levels',
    'Assess vascular injuries, indications and levels of amputation, stump requirements and rehabilitation',
    'Recognise and manage bone, soft-tissue and flap complications',
  ];
  lowerExtremityNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Foot Ulcers — Janis Chapter 68; UEMS 2024 is mapped only for relevant lower-limb competencies.
const footUlcersNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'foot ulcers');
if (footUlcersNode) {
  footUlcersNode.sourceStatus = 'source-mapped';
  footUlcersNode.objectives = [
    'Differentiate diabetic, neuropathic, arterial, venous, malignant and infective foot ulcers',
    'Explain sensory, motor and autonomic neuropathy and the effects of foot deformity and repetitive trauma',
    'Assess protective sensation, perfusion, infection and wound depth',
    'Apply Meggitt-Wagner and University of Texas classification systems and explain their limitations',
    'Plan multidisciplinary care and pressure off-loading, including appropriate use of total contact casting',
    'Diagnose infection and osteomyelitis and plan debridement',
    'Plan vascular assessment, revascularisation and aetiology-specific ulcer management',
    'Select skin grafts, local flaps and free flaps according to the foot subunit and functional demands',
    'Recognise malignant and atypical ulcers and prevent recurrence',
    'Discuss limb preservation versus amputation and functional outcome',
  ];
  footUlcersNode.prerequisites = ['Wound healing', 'Wound closure', 'Pressure sores', 'Lower extremity reconstruction', 'Skin grafting', 'Flap anatomy'];
  footUlcersNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 68: Foot Ulcers', pages: 'pp. 922–941', verified: true, note: 'Directly inspected for ulcer patterns and locations, diabetic neuropathy, Charcot arthropathy, vascular assessment, Meggitt-Wagner and University of Texas classification, multidisciplinary treatment, off-loading, infection, osteomyelitis, debridement, revascularisation, soft-tissue coverage, arterial/venous/malignant ulcers and recurrence prevention.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 68: Foot Ulcers', pages: 'pp. 601–608', verified: true, note: 'Directly inspected the question and answer material covering epidemiology, risk factors, classification, off-loading, Charcot foot, total contact casting, debridement, arterial versus venous ulcers and biopsy of suspicious ulcers. Questions in PLASTQUEST are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb', pages: 'pp. 110–117', verified: true, note: 'No dedicated foot-ulcer syllabus is provided. Mapped only relevant transferable competencies: lower-limb wound and vascular assessment, multidisciplinary planning, debridement, soft-tissue reconstruction, vascular injury, amputation and rehabilitation.' },
  ];
  footUlcersNode.uemsCompetencies = [
    'Assess lower-limb wounds and vascular status and recognise the need for specialist input',
    'Plan debridement and soft-tissue reconstruction in a multidisciplinary setting',
    'Select appropriate local and free-flap coverage for the defect and functional requirements',
    'Understand amputation decision-making, level selection and rehabilitation',
  ];
  footUlcersNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Lymphedema — Janis Chapter 69, Q&A Companion Chapter 69 and UEMS 2024 Lymphatics and Lymphedema.
const lymphedemaNode = curriculumRegistry.find(n => n.domain === 'Trunk & Lower Extremity' && n.topic.toLowerCase() === 'lymphedema');
if (lymphedemaNode) {
  lymphedemaNode.sourceStatus = 'source-mapped';
  lymphedemaNode.objectives = [
    'Explain lymphatic anatomy, physiology and the role of lymphatic transport in tissue-fluid homeostasis',
    'Classify primary and secondary lymphedema and recognise associated genetic syndromes',
    'Apply ISL staging and assess limb volume, tissue composition and clinical severity',
    'Differentiate lymphedema from lipedema, venous disease, DVT and systemic oedema',
    'Select and interpret lymphoscintigraphy, MR lymphangiography and ICG lymphography',
    'Prescribe and explain complete decongestive therapy and long-term conservative management',
    'Select LVA, VLNT, liposuction and excisional procedures according to lymphatic function and tissue composition',
    'Describe VLNT donor sites, reverse lymphatic mapping and donor-site morbidity',
    'Recognise complications including infection, lymphangiosarcoma and surgical complications',
    'Plan multidisciplinary care, patient counselling and long-term follow-up',
  ];
  lymphedemaNode.prerequisites = ['Lymphatic and vascular anatomy', 'Microsurgery', 'Breast cancer and axillary surgery', 'Wound healing', 'Lower extremity reconstruction'];
  lymphedemaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 69: Lymphedema', pages: 'pp. 942–956', verified: true, note: 'Directly inspected for definition, demographics, lymphatic physiology, ISL staging, primary and secondary disease, natural course and complications, clinical diagnosis, lymphoscintigraphy, MRL, ICG lymphography, conservative treatment, excisional procedures, liposuction, VLNT, lymphatic vessel transplantation, LVA, donor sites, Barcelona algorithm and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 69: Lymphedema', pages: 'pp. 609–616', verified: true, note: 'Directly inspected the 13-question chapter and answer explanations covering demographics, physiology, ISL staging, primary disease, clinical presentation, Stemmer sign, imaging, breast-cancer-related lymphedema, Stewart–Treves syndrome, filariasis, CDT and the Barcelona surgical algorithm. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lymphatics and Lymphedema', pages: 'pp. 119–120', verified: true, note: 'Directly inspected the dedicated lymphatic surgery syllabus. Mapped BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and technical procedures, including conservative treatment, liposuction, ICG fluorography, inguinal VLNT, Charles/Homans/Thompson/Sistrunk procedures, LVA, lympholymphous or lymphatic-to-node anastomosis, breast reconstruction combined with VLNT and alternative donor basins.' },
  ];
  lymphedemaNode.uemsCompetencies = [
    'BASIC: demonstrate lymphatic anatomy and physiology; differentiate secondary lymphedema and lipedema; assess the patient and prescribe first-line conservative treatment',
    'INTERMEDIATE: interpret ICG fluorography, lymphoscintigraphy and lymphoMRI; assess tissue fat and fluid; individualise long-term conservative management',
    'ADVANCED: diagnose primary lymphatic disorders and associated syndromes and discuss surgical options',
    'BASIC technical: conservative treatment, liposuction for lymphedema/lipedema and ICG fluorography',
    'INTERMEDIATE technical: inguinal VLNT and Charles, Homans, Thompson and Sistrunk procedures',
    'ADVANCED technical: LVA, lympholymphous or lymphatic-to-node anastomosis, combined breast reconstruction and VLNT, and alternative VLNT donor sites',
  ];
  lymphedemaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Hand Anatomy and Biomechanics — Janis Chapter 70, Q&A Companion Chapter 70 and relevant UEMS 2024 Hand Surgery competencies.
const handAnatomyBiomechanicsNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic.toLowerCase() === 'hand anatomy and biomechanics');
if (handAnatomyBiomechanicsNode) {
  handAnatomyBiomechanicsNode.sourceStatus = 'source-mapped';
  handAnatomyBiomechanicsNode.objectives = [
    'Use precise hand terminology and describe the anatomy of the digits, joints and movements',
    'Explain volar and dorsal skin, palmar fascia and the digital retinacular system',
    'Identify deep fascial spaces and explain routes of infection spread',
    'Describe extensor compartments, extensor mechanism, zones and juncturae tendinum',
    'Describe flexor tendons, zones, Camper chiasm and the pulley system',
    'Explain intrinsic and extrinsic muscle actions and innervation',
    'Map the arterial supply, palmar arches and digital neurovascular relationships',
    'Describe median, ulnar and radial nerve motor and sensory anatomy',
    'Recognise Martin-Gruber and Riche-Cannieu anastomoses',
    'Describe hand and wrist bones, joints, ligaments, DRUJ and TFCC biomechanics',
    'Relate anatomical structures to clinical examination, injury patterns and surgical planning',
  ];
  handAnatomyBiomechanicsNode.prerequisites = ['Upper-limb anatomy', 'Basic neurovascular anatomy', 'Tendon anatomy', 'Basic hand examination'];
  handAnatomyBiomechanicsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 70: Hand Anatomy and Biomechanics', pages: 'pp. 959–974', verified: true, note: 'Directly inspected for terminology, skin and palmar fascia, retinacular ligaments, deep spaces, extensor compartments and mechanism, flexor tendons and zones, pulley system, intrinsic muscles, vascular supply, median/ulnar/radial nerves, nerve communications, hand bones and joints, carpal rows, wrist ligaments, DRUJ and TFCC.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 70: Hand Anatomy and Biomechanics', pages: 'pp. 619–630', verified: true, note: 'Directly inspected the 16-question chapter and answer explanations covering digital ligaments, deep spaces, dorsal wrist compartments, extensor zones, sagittal bands, tendon insertions, carpal tunnel, pulleys, thumb flexor anatomy, arterial landmarks, nerve anatomy and carpal bones. All PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery', pages: 'pp. 84–87', verified: true, note: 'Mapped relevant BASIC hand and soft-tissue anatomy and examination competencies, INTERMEDIATE knowledge of detailed joint/ligament anatomy and normal osseoligamentous biomechanics, and ADVANCED detailed wrist anatomy and instability. This is a mapping to the broader Hand Surgery module, not a separate UEMS hand-anatomy module.' },
  ];
  handAnatomyBiomechanicsNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of skin and soft-tissue anatomy, blood supply and flow; undertake targeted hand-related history and examination',
    'INTERMEDIATE: understand detailed radiocarpal, DRUJ, MCP, PIP, DIP and thumb CMC joint anatomy, ligamentous anatomy and normal osseoligamentous biomechanics',
    'ADVANCED: demonstrate detailed wrist anatomy and understand patterns and clinical presentations of wrist instability',
    'Select and interpret appropriate hand and wrist imaging, including radiographs and focused use of ultrasound, MRI, bone scan, arthrography or arthroscopy',
  ];
  handAnatomyBiomechanicsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Congenital Hand Anomalies — Janis Chapter 72, Q&A Companion Chapter 72 and UEMS 2024 Hand Surgery.
const congenitalHandAnomaliesNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic.toLowerCase() === 'congenital hand anomalies');
if (congenitalHandAnomaliesNode) {
  congenitalHandAnomaliesNode.sourceStatus = 'source-mapped';
  congenitalHandAnomaliesNode.objectives = [
    'Explain upper-limb embryology and developmental mechanisms of congenital differences',
    'Use the IFSSH classification while recognising the need for diagnosis-specific systems',
    'Assess function, growth, associated anomalies and family priorities in a child with a congenital hand difference',
    'Select appropriate imaging and systemic screening according to the phenotype',
    'Classify syndactyly and plan timing, staging, web reconstruction and complication prevention',
    'Assess polydactyly and thumb duplication and plan a stable, aligned functional thumb',
    'Classify thumb hypoplasia using the modified Blauth system and identify indications for pollicization',
    'Recognise radial and ulnar longitudinal deficiencies and associated systemic conditions',
    'Assess cleft hand, constriction band syndrome and common digital deformities',
    'Counsel families about realistic goals, staged reconstruction, complications and long-term follow-up',
  ];
  congenitalHandAnomaliesNode.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Upper-limb embryology'];
  congenitalHandAnomaliesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 72: Congenital Hand Anomalies', pages: 'pp. 988–1013', verified: true, note: 'Directly inspected for upper-limb embryology, IFSSH classification, syndactyly, thumb hypoplasia, polydactyly, cleft hand, constriction band syndrome, longitudinal deficiencies and digital deformities.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 72: Congenital Hand Anomalies', pages: 'pp. 639–650', verified: true, note: 'Directly inspected the chapter questions and answer explanations on general principles, embryology, classification, syndactyly, camptodactyly, clinodactyly, thumb hypoplasia, cleft hand, constriction band syndrome and pediatric trigger thumb. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Congenital Hand, Vascular Disorders and Tumours', pages: 'pp. 93–94', verified: true, note: 'Mapped BASIC principles, classification, reconstructive principles, timing, embryology and growth; INTERMEDIATE simple syndactyly, polydactyly including thumb duplication and trigger digits; ADVANCED complex syndactyly, radial and ulnar dysplasia, thumb hypoplasia, arthrogryposis and constriction band syndrome.' },
  ];
  congenitalHandAnomaliesNode.uemsCompetencies = [
    'BASIC KNOWLEDGE: principles of management of children’s hand disorders, classification, reconstructive principles and timing of operations for congenital differences',
    'BASIC KNOWLEDGE: upper-limb embryology, mechanisms of malformation and normal patterns of growth and development',
    'INTERMEDIATE KNOWLEDGE: trigger digits, polydactyly including thumb duplication, simple syndactyly and Salter–Harris epiphyseal injury',
    'ADVANCED KNOWLEDGE: complex syndactyly including Apert hand, radial dysplasia, ulnar dysplasia, thumb hypoplasia, upper-limb malformations in arthrogryposis, Madelung deformity and constriction band syndrome',
    'CLINICAL SKILLS: clinical assessment and non-operative management of children’s hand disorders, with appropriate classification, investigation, counselling and operative planning',
  ];
  congenitalHandAnomaliesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Carpal fractures — Janis Chapter 73, Q&A Companion Chapter 73 and UEMS 2024 Hand Surgery.
const carpalFracturesNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Carpal fractures');
if (carpalFracturesNode) {
  carpalFracturesNode.sourceStatus = 'source-mapped';
  carpalFracturesNode.objectives = [
    'Describe scaphoid anatomy, vascularity and the mechanism of common fracture patterns',
    'Assess suspected carpal fracture and select targeted radiographs, CT, MRI or bone scan',
    'Choose treatment for nondisplaced, displaced and proximal pole scaphoid fractures',
    'Recognise scaphoid nonunion, humpback deformity, DISI and SNAC wrist',
    'Plan bone grafting and fixation for scaphoid nonunion according to location and vascularity',
    'Classify triquetral fractures and assess associated ligament injury',
    'Diagnose and manage hook and body fractures of the hamate, including neurovascular and CMC associations',
    'Recognise fractures of the pisiform, trapezium, capitate, lunate and trapezoid',
    'Manage carpal fracture complications, malunion and nonunion',
  ];
  carpalFracturesNode.prerequisites = ['Hand anatomy and biomechanics', 'Basic hand examination', 'Principles of fracture healing'];
  carpalFracturesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 73: Carpal Bone Fractures', pages: 'pp. 1014–1024', verified: true, note: 'Directly inspected for scaphoid anatomy and vascularity, evaluation and imaging, acute treatment, nonunion reconstruction, and fractures of the triquetrum, hamate, trapezium, capitate, lunate and trapezoid.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 73: Carpal Bone Fractures', pages: 'pp. 651–655', verified: true, note: 'Directly inspected the ten chapter questions and answer explanations covering scaphoid anatomy, diagnosis, treatment, nonunion, other carpal fractures, Kienbock disease, anvil mechanism, delayed hook of hamate presentation and wrist imaging. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — fractures, wrist assessment and carpal procedures', pages: 'pp. 86–87', verified: true, note: 'Mapped to BASIC clinical assessment of hand/wrist fractures and unstable wrist; INTERMEDIATE detailed management of carpal fractures and standard scaphoid fracture techniques; ADVANCED complex scaphoid fracture management, carpal ligament injury, carpal malunion/nonunion, acute and nonunion scaphoid fixation and vascularised bone grafting.' },
  ];
  carpalFracturesNode.uemsCompetencies = [
    'BASIC KNOWLEDGE / CLINICAL SKILLS: assess fractures, dislocations and ligamentous injuries of the hand and wrist; assess the unstable wrist; manage common hand and wrist fractures and apply plaster splints',
    'INTERMEDIATE KNOWLEDGE / CLINICAL SKILLS: detailed management of hand and wrist fractures including the carpus; manage complex hand/wrist fractures and distal radius and scaphoid fractures by standard techniques',
    'ADVANCED KNOWLEDGE / CLINICAL SKILLS: assess and manage complex scaphoid fractures; manage carpal ligament injuries; manage carpal fracture malunion and nonunion; perform acute and nonunion scaphoid fixation and vascularised bone grafting for scaphoid nonunion',
  ];
  carpalFracturesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}

 
// Basic Hand Examination — Janis Chapter 71, Q&A Companion Chapter 71 and UEMS 2024.
const basicHandExaminationNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Basic hand examination');
if (basicHandExaminationNode) {
  basicHandExaminationNode.sourceStatus = 'source-mapped';
  basicHandExaminationNode.objectives = ['Obtain a focused traumatic or non-traumatic hand history','Identify immediate threats to hand viability and function','Perform structured inspection and range-of-motion examination','Isolate flexor, extensor and intrinsic muscle-tendon units','Map sensory territories and select appropriate sensory tests','Assess perfusion using pulses, capillary refill, Allen testing and Doppler when indicated','Examine bones, joints, ligament and tendon insertion points','Perform and interpret selected clinical signs and provocative tests','Select and interpret appropriate initial radiographs','Present findings in a clear, reproducible clinical sequence'];
  basicHandExaminationNode.prerequisites = ['Hand anatomy and biomechanics','Basic upper-limb neurovascular anatomy'];
  basicHandExaminationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 71: Basic Hand Examination', pages: 'pp. 975–987', verified: true, note: 'Directly inspected for history, initial safety assessment, skin, motor, sensory, vascular and skeletal examination, radiographs, specific tendon tests and clinical signs.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 71: Basic Hand Examination', pages: 'pp. 633–638', verified: true, note: 'Directly inspected for normal range of motion, flexor and extensor testing, APB position, injury examination and anatomical nerve variations.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery', pages: 'pp. 84–87', verified: true, note: 'Mapped to BASIC hand history and examination, skin and soft-tissue anatomy, vascular assessment and initial diagnostic skills; selected imaging modalities are used according to the clinical question.' },
  ];
  basicHandExaminationNode.uemsCompetencies = ['BASIC KNOWLEDGE: skin and soft-tissue anatomy, blood supply and flow, wound healing and principles relevant to hand examination','BASIC CLINICAL SKILLS: targeted hand history, structured examination, assessment of common hand/wrist conditions and appropriate initial imaging','INTERMEDIATE CLINICAL SKILLS: interpretation of radiographs and selected ultrasound, MRI, bone scan, arthrography or arthroscopy according to the clinical question'];
  basicHandExaminationNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Carpal Instability and Dislocations — Janis Chapter 74, Q&A Companion Chapter 74 and UEMS 2024 Hand Surgery.
const carpalInstabilityNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Carpal instability and dislocations');
if (carpalInstabilityNode) {
  carpalInstabilityNode.sourceStatus = 'source-mapped';
  carpalInstabilityNode.objectives = [
    'Classify CID, CIND and combined instability and distinguish predynamic, dynamic and static patterns',
    'Recognise DISI and VISI and relate these patterns to intrinsic ligament injury',
    'Assess scapholunate and lunotriquetral ligament injuries and perform relevant clinical tests',
    'Select stress radiographs, CT, MRI, MR arthrography and arthroscopy according to the clinical question',
    'Apply the Geissler arthroscopic classification and assess tissue quality, reducibility and cartilage',
    'Recognise perilunate and lunate dislocations and apply the Mayfield progression concept',
    'Distinguish lesser-arc ligamentous injuries from greater-arc fracture-dislocations',
    'Assess TFCC injury and DRUJ instability, including the deep foveal attachment',
    'Select acute repair, temporary stabilisation, chronic reconstruction or salvage procedures',
    'Describe wrist arthroscopy principles, portals, complications, rehabilitation and follow-up',
  ];
  carpalInstabilityNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Carpal fractures'];
  carpalInstabilityNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 74: Carpal Instability and Dislocations', pages: 'pp. 1025–1051', verified: true, note: 'Inspected for CID/CIND, temporal and directional instability patterns, scapholunate and lunotriquetral injury, perilunate and lunate dislocations, imaging, management and salvage principles.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 74: Carpal Instability and Dislocations', pages: 'Chapter 74', verified: true, note: 'Inspected for carpal instability classification, Watson testing, chronic scapholunate injury and Geissler arthroscopic grading. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Fractures and Joint Injuries including Wrist Instability', pages: 'pp. 86–87', verified: true, note: 'Mapped BASIC unstable-wrist assessment; INTERMEDIATE carpal and DRUJ injury management and wrist biomechanics; ADVANCED recognition and management of carpal/DRUJ ligament injuries and diagnostic/therapeutic arthroscopy.' },
  ];
  carpalInstabilityNode.uemsCompetencies = [
    'BASIC: assess an unstable wrist and identify ligament injuries of the hand and wrist; select appropriate initial investigations',
    'INTERMEDIATE: understand detailed management of carpal and DRUJ injuries and normal/abnormal wrist biomechanics',
    'ADVANCED: recognise instability patterns, select investigations and interventions, manage carpal and DRUJ ligament injuries, and understand diagnostic and therapeutic wrist arthroscopy',
  ];
  carpalInstabilityNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, case: true, recall: true, oralPresentation: true, examinerDefence: true, spacedReview: true };
}


// Distal Radius Fractures — Janis Chapter 75, Q&A Companion Chapter 75 and UEMS 2024.
const distalRadiusNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Distal radius fractures');
if (distalRadiusNode) {
 distalRadiusNode.sourceStatus = 'source-mapped';
 distalRadiusNode.objectives = [
 'Assess mechanism, patient factors, skin and neurovascular status including median nerve',
 'Describe three-column anatomy and common fracture morphologies',
 'Apply Mayo, Frykman, Melone, AO and Fernandez classifications',
 'Interpret radiographs and measure radial height, inclination, volar tilt, ulnar variance and step-off',
 'Identify associated scapholunate, TFCC, DRUJ, carpal tunnel and compartment injuries',
 'Select nonoperative care, closed reduction, pinning, external fixation or ORIF',
 'Describe volar/dorsal approaches, plate mechanics and fragment-specific fixation',
 'Assess DRUJ after fixation and manage TFCC or ulnar styloid injury',
 'Plan rehabilitation, follow-up and complication management'
 ];
 distalRadiusNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Carpal fractures','Carpal instability and dislocations'];
 distalRadiusNode.sources = [
 {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 75: Distal Radius Fractures',pages:'pp. 1052–1067',verified:true,note:'Inspected anatomy, fracture patterns/classifications, assessment, associated injuries, radiographic parameters, nonoperative and operative treatment, DRUJ/TFCC, rehabilitation, complications and outcomes.'},
 {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 75: Distal Radius Fractures',pages:'pp. 669–671',verified:true,note:'Inspected nomenclature, imaging, nonoperative management, external fixation, internal fixation and complications. PLASTQUEST questions are newly written.'},
 {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Fractures and Joint Injuries including Wrist Instability',pages:'pp. 86–87',verified:true,note:'Mapped BASIC assessment and splinting; INTERMEDIATE reduction, pinning and uncomplicated fixation; ADVANCED complex distal radius fixation and malunion/nonunion management.'}
 ];
 distalRadiusNode.uemsCompetencies = [
 'BASIC: assess hand/wrist fractures and neurovascular status, interpret plain/stress radiographs and apply splints/casts',
 'INTERMEDIATE: manage distal radius fractures with closed reduction, pins-and-plaster and open fixation of uncomplicated fractures',
 'ADVANCED: assess and manage complex distal radius fractures and malunion/nonunion; perform or manage open fixation of complex fractures'
 ];
 distalRadiusNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}


// Fingertip and nail-bed injuries — Janis Chapters 78–79 and UEMS Hand Surgery.
const fingertipNailBedNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Fingertip and nail-bed injuries');
if (fingertipNailBedNode) {
 fingertipNailBedNode.sourceStatus = 'reviewed';
 fingertipNailBedNode.objectives = [
  'Assess fingertip injury level, orientation, defect size, exposed structures and neurovascular status',
  'Choose secondary healing, graft, local or regional flap, revision amputation or replantation',
  'Explain the indications and limitations of Atasoy, Kutler, Moberg, cross-finger, thenar and Foucher flaps',
  'Describe nail-unit anatomy, nail growth and Van Beek classification',
  'Perform systematic nail-bed repair and manage associated distal phalanx fractures',
  'Recognise Seymour fractures and prevent late nail deformities including hook nail',
 ];
 fingertipNailBedNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Metacarpal and phalangeal fractures'];
 fingertipNailBedNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 78: Fingertip Injuries',pages:'pp. 1097–1113',verified:true,note:'Inspected fingertip anatomy, assessment, injury orientation, reconstruction goals, secondary healing, dermal templates, grafts and local/regional flap options.'},
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 79: Nail Bed Injuries',pages:'pp. 1114–1123',verified:true,note:'Inspected nail-unit anatomy, nail growth, Van Beek classification, repair, Seymour fractures and late nail deformities.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapters 78–79: Fingertip Injuries and Nail Bed Injuries',pages:'pp. 689–704',verified:true,note:'Inspected question themes and explanations for reconstruction choice, thumb pulp coverage, nail-bed classification, repair, Seymour fracture and hook-nail deformity. PLASTQUEST questions are original.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Technical Skills and Procedures',pages:'pp. 84–85',verified:true,note:'Mapped BASIC nail-bed repair, skin grafting and local flap procedures; INTERMEDIATE cross-finger, thenar, Foucher and homodigital neurovascular island fingertip reconstruction; ADVANCED flap planning and execution.'},
 ];
 fingertipNailBedNode.uemsCompetencies = [
  'BASIC: targeted hand history and examination; nail-bed repair; split/full-thickness skin grafts; local transposition, rotation and island flaps',
  'INTERMEDIATE: plan and manage fingertip reconstruction using cross-finger, thenar, Foucher and homodigital neurovascular island flaps',
  'ADVANCED: analyse complex fingertip injuries, exercise reconstructive judgement and plan and execute flap reconstruction',
 ];
 fingertipNailBedNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}


// Flexor tendon injuries — Janis Chapter 80, Q&A Companion Chapter 80 and UEMS tendon competencies.
const flexorTendonNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Flexor tendon injuries');
if (flexorTendonNode) {
 flexorTendonNode.sourceStatus = 'reviewed';
 flexorTendonNode.objectives = [
  'Explain FDS, FDP and FPL anatomy, innervation, nutrition and the digital pulley system',
  'Perform a structured examination, including isolated FDS/FDP testing, neurovascular assessment and recognition of partial injuries',
  'Classify finger and thumb flexor injuries by Verdan zones and select appropriate investigations including ultrasound',
  'Choose primary, delayed primary or secondary repair according to timing, contamination and tissue condition',
  'Describe multistrand core and epitendinous repair principles, pulley preservation and zone-specific decisions',
  'Select Duran–Houser, Kleinert or early active motion rehabilitation according to repair strength and compliance',
  'Recognise rupture, adhesions, quadriga, bowstringing and stiffness; plan tenolysis or staged reconstruction',
 ];
 flexorTendonNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Fingertip and nail-bed injuries'];
 flexorTendonNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 80: Flexor Tendon Injuries',pages:'pp. 1124–1141',verified:true,note:'Inspected flexor muscle/tendon anatomy, innervation, nutrition, pulleys, Verdan zones, examination, imaging, timing, repair mechanics, partial injuries, zone-specific management, rehabilitation, complications and reconstruction.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 80: Flexor Tendon Injuries',pages:'pp. 705–715',verified:true,note:'Inspected anatomy, pulley preservation, nutrition, zones, partial injuries, jersey finger, delayed primary repair, postoperative care and complications. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Tendon and Tendon-related Disorders',pages:'pp. 90–91',verified:true,note:'Mapped BASIC tendon injury/healing knowledge, clinical assessment and specialist imaging including ultrasound, and Zones III–V repair; INTERMEDIATE pulley biomechanics, multistrand repair, rehabilitation, Zones I–II repair and tenolysis; ADVANCED tendon repair evidence, complex reconstruction and therapy modification.'},
 ];
 flexorTendonNode.uemsCompetencies = [
  'BASIC: explain tendon injury and healing; assess injured tendons; select specialist imaging such as ultrasound; perform or manage flexor tendon repair in Zones III–V',
  'INTERMEDIATE: understand tendon/sheath/pulley biomechanics, multistrand repair and rehabilitation; perform or manage multistrand flexor tendon repair in Zones I–II and flexor tenolysis',
  'ADVANCED: understand evidence informing tendon repair and rehabilitation, intrinsic muscle contribution, complex tendon reconstruction and individualised therapy modification',
 ];
 flexorTendonNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}


// Extensor tendon injuries — Janis Chapter 81, Q&A Companion Chapter 81 and UEMS tendon competencies.
const extensorTendonNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Extensor tendon injuries');
if (extensorTendonNode) {
 extensorTendonNode.sourceStatus = 'reviewed';
 extensorTendonNode.objectives = [
  'Describe the extrinsic and intrinsic extensor systems and the extensor mechanism of the digits',
  'Map the nine finger zones and five thumb zones and relate each zone to injury patterns and prognosis',
  'Assess tendon function, central slip integrity, sagittal band stability, neurovascular status and associated joint or bone injury',
  'Select investigations and distinguish open tendon lacerations from closed tendon ruptures and extensor mechanism disorders',
  'Choose nonoperative splinting or operative repair according to injury zone, extent, tissue loss, instability and patient factors',
  'Plan protected rehabilitation and recognise adhesions, extensor lag, rupture, boutonniere and swan-neck deformities',
  'Evaluate complex extensor dysfunction and select tenolysis, tendon grafting, tenodesis or tendon transfer when indicated',
 ];
 extensorTendonNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Flexor tendon injuries'];
 extensorTendonNode.sources = [
  {sourceId:'essentials',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 81: Extensor Tendon Injuries',pages:'pp. 1142–1152',verified:true,note:'Inspected extrinsic/intrinsic anatomy, extensor mechanism, vascular anatomy, zones, mallet injuries, central slip, sagittal bands, fight bite, Zone I–IX and thumb injuries, rehabilitation, complications and reconstruction.'},
  {sourceId:'external-review',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 81: Extensor Tendon Injuries',pages:'pp. 716–727',verified:true,note:'Inspected anatomy, extensor zones, Seymour fracture overlap, mallet, central slip, sagittal band, tendon rehabilitation and secondary extensor problems. PLASTQUEST questions are newly written.'},
  {sourceId:'uems-2024',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Hand Surgery — Tendon and Tendon-related Disorders',pages:'pp. 90–91',verified:true,note:'Mapped BASIC extensor tendon assessment, specialist imaging and extensor tendon repair; INTERMEDIATE tendon biomechanics, rehabilitation, extensor tenolysis and tendon transfer; ADVANCED complex tendon loss, nerve palsy, late reconstruction and individualised tendon transfers.'},
 ];
 extensorTendonNode.uemsCompetencies = [
  'BASIC: assess injured extensor tendons; select specialist imaging such as ultrasound; perform or manage extensor tendon repair',
  'INTERMEDIATE: understand tendon biomechanics, repair techniques and rehabilitation; perform or manage extensor tenolysis and tendon transfer',
  'ADVANCED: assess complex tendon loss and nerve palsy; plan late tendon grafting and individualised tendon transfers; modify therapy for contracture',
 ];
 extensorTendonNode.contentChecklist = { ...emptyChecklist, coreKnowledge:true, anatomy:true, assessmentAndClassification:true, principlesAndOptions:true, operativePrinciples:true, complications:true, outcomesAndFollowUp:true, case:true, recall:true, oralPresentation:true, examinerDefence:true, spacedReview:true };
}


// Rheumatoid arthritis of the hand — directly inspected source mapping; lesson is inspected, not independently clinically approved.
const rheumatoidArthritisHandNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Rheumatoid arthritis of the hand');
if (rheumatoidArthritisHandNode) {
  rheumatoidArthritisHandNode.sourceStatus = 'source-mapped';
  rheumatoidArthritisHandNode.objectives = [
    'Explain synovial and tenosynovial inflammation, pannus formation and progressive tissue destruction',
    'Recognise characteristic wrist, DRUJ, MCP, PIP, DIP and thumb patterns',
    'Explain the pathomechanics of ulnar drift, volar MCP subluxation, boutonnière and swan-neck deformities',
    'Assess tendon attrition, tenosynovitis, trigger digit and compressive neuropathy',
    'Select investigations and coordinate medical optimisation with rheumatology',
    'Choose conservative treatment, soft-tissue balancing, tendon reconstruction, arthrodesis, arthroplasty or wrist salvage according to symptoms and anatomy',
    'Plan perioperative risk reduction, rehabilitation and functional follow-up'
  ];
  rheumatoidArthritisHandNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Flexor tendon injuries','Extensor tendon injuries','Compression neuropathies'];
  rheumatoidArthritisHandNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 98: Rheumatoid Arthritis', pages: 'pp. 1363–1376', verified: true, note: 'Directly inspected for synovial pathophysiology, diagnosis, laboratory and imaging assessment, wrist and DRUJ patterns, MCP and digital deformities, tendon complications, systemic disease, medical management, surgical indications, tendon procedures, joint reconstruction and perioperative planning.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 98: Rheumatoid Arthritis', pages: 'pp. 857–865', verified: true, note: 'Directly inspected for original assessment blueprint coverage of pathophysiology, diagnosis, deformity mechanics, PIP surgery, swan-neck deformity, rheumatoid thumb, medication planning, surgical indications, tendon procedures, MCP balancing and wrist salvage.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Osteoarthritis and Inflammatory Arthritis', pages: 'pp. 88–89', verified: true, note: 'Mapped BASIC knowledge and assessment of inflammatory arthritis patterns and deformities; INTERMEDIATE detailed rheumatoid hand/wrist management, small-joint replacement biomechanics, soft-tissue reconstruction, fusion, replacement and MDT prioritisation; ADVANCED surgical and non-surgical management of complex wrist, tendon and small-joint disease.' }
  ];
  rheumatoidArthritisHandNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of inflammatory arthritis pathophysiology and patterns; recognise DRUJ subluxation, carpal translocation, MCP subluxation and ulnar drift, boutonnière, swan-neck and thumb deformities; assess the arthritic hand and demonstrate splinting, exercises and occupational-therapy principles',
    'INTERMEDIATE: perform a detailed inflammatory-arthritis examination; understand small-joint replacement biomechanics and the roles of soft-tissue reconstruction, joint fusion, replacement, interposition and excision arthroplasty; plan and prioritise treatment within an MDT',
    'ADVANCED: apply surgical and non-surgical management algorithms for complex rheumatoid wrist, tendon and small-joint disease, including imbalance disorders'
  ];
  rheumatoidArthritisHandNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    operativePrinciples: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Osteoarthritis of the hand — directly inspected source mapping; independent specialist approval remains outstanding.
const osteoarthritisHandNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Osteoarthritis of the hand');
if (osteoarthritisHandNode) {
  osteoarthritisHandNode.sourceStatus = 'source-mapped';
  osteoarthritisHandNode.objectives = [
    'Explain primary and secondary osteoarthritis and the effects of cartilage loss, abnormal loading and joint instability',
    'Recognise the distribution and clinical features of DIP, PIP, thumb CMC, MCP and wrist osteoarthritis',
    'Perform a structured history and examination and distinguish degenerative disease from inflammatory, crystal and infective conditions',
    'Interpret standard hand/wrist radiographs, Robert’s view, Eaton stress views and Eaton CMC staging',
    'Select conservative treatment, injections and surgery according to symptoms and functional goals',
    'Compare ligament reconstruction, trapeziectomy, suspension/interposition, arthrodesis and arthroplasty for thumb basal-joint disease',
    'Select procedures for MCP, PIP, DIP and wrist arthritis according to loading, stability and preserved articular surfaces',
    'Plan rehabilitation and counsel about pain relief, motion, strength, complications and revision risk'
  ];
  osteoarthritisHandNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Carpal instability and dislocations','Rheumatoid arthritis of the hand'];
  osteoarthritisHandNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 99: Osteoarthritis', pages: 'pp. 1377–1388', verified: true, note: 'Directly inspected epidemiology and primary/secondary aetiology, clinical history and examination, differential diagnosis, hand and wrist imaging, nonoperative treatment, operative principles, thumb CMC anatomy and Eaton staging, trapeziectomy and adjuncts, MCP/PIP/DIP reconstruction, mucous cysts, SLAC/SNAC and wrist salvage.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 99: Osteoarthritis', pages: 'pp. 865–873', verified: true, note: 'Directly inspected original assessment themes and explanations for epidemiology, clinical pattern, joint distribution, Heberden/Bouchard nodes, early radiographic findings, Robert’s view, basal-joint examination and staging, nonoperative care, CMC treatment, MCP/PIP/DIP surgery and fusion positions. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Osteoarthritis and Inflammatory Arthritis', pages: 'pp. 88–89', verified: true, note: 'Mapped the objective of diagnosis and management of osteoarthritic joints of the hand and wrist; BASIC arthritic-patient assessment, disease-pattern recognition and conservative care including splinting, exercises and occupational therapy; INTERMEDIATE detailed management of common hand/wrist OA including thumb basal-joint disease and joint injection skills; ADVANCED management of complex and secondary osteoarthritis. Technical procedures mapped where relevant include DIP/PIP/MCP arthrodesis, trapeziectomy with or without ligament reconstruction, wrist arthrodesis and selected wrist salvage.' }
  ];
  osteoarthritisHandNode.uemsCompetencies = [
    'BASIC: explain osteoarthritis pathophysiology and typical patterns; assess an arthritic hand; demonstrate splinting, exercises and occupational-therapy principles',
    'INTERMEDIATE: plan detailed management of common hand and wrist osteoarthritis, including thumb basal-joint disease; assess joint pathology and understand injection and reconstructive options',
    'ADVANCED: plan management algorithms for complex and secondary osteoarthritis of the hand and wrist, selecting joint-preserving, fusion, replacement and salvage procedures'
  ];
  osteoarthritisHandNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    operativePrinciples: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Upper-extremity vascular disorders — directly inspected source mapping; independent specialist approval remains outstanding.
const upperExtremityVascularNode = curriculumRegistry.find(n => n.domain === 'Hand Surgery' && n.topic === 'Upper-extremity vascular disorders');
if (upperExtremityVascularNode) {
  upperExtremityVascularNode.sourceStatus = 'source-mapped';
  upperExtremityVascularNode.objectives = [
    'Perform a structured vascular history and examination and interpret Allen testing, pulses, capillary refill and Doppler findings',
    'Select duplex ultrasound, CTA, MRA and catheter angiography according to the clinical question and urgency',
    'Recognise traumatic arterial injury and plan exploration, primary repair, vein grafting and soft-tissue coverage',
    'Assess acute and chronic upper-limb ischaemia, embolism, atherosclerotic disease and aneurysm',
    'Diagnose hypothenar hammer syndrome and select conservative or operative treatment',
    'Differentiate primary and secondary Raynaud phenomenon and plan stepwise medical and surgical treatment',
    'Recognise thromboangiitis obliterans and the importance of complete tobacco cessation',
    'Classify neurogenic, venous and arterial thoracic outlet syndrome and coordinate appropriate management',
    'Assess vascular anomalies and glomus tumours and plan imaging and multidisciplinary care'
  ];
  upperExtremityVascularNode.prerequisites = ['Hand anatomy and biomechanics','Basic hand examination','Microsurgery','Compartment syndrome','Hand trauma'];
  upperExtremityVascularNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pages: 'pp. 1389–1414', verified: true, note: 'Directly inspected upper-limb vascular history and examination, noninvasive studies, imaging, traumatic and iatrogenic arterial injury, paediatric supracondylar fractures, acute embolism, atherosclerotic disease, aneurysm, Raynaud phenomenon, Buerger disease, thoracic outlet syndrome, vascular tumours and malformations.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pages: 'pp. 874–883', verified: true, note: 'Inspected original assessment themes and explanations for vascular examination, Allen testing, angiography, acute ischaemia, Raynaud management, aneurysms, paediatric arterial injury, thoracic outlet syndrome, vascular anomalies and glomus tumours. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — congenital hand, vascular disorders and tumours; Microsurgery — microsurgical repair of vessels', pages: 'pp. 84–95, 121–123', verified: true, note: 'Mapped the Hand Surgery curriculum grouping that explicitly includes vascular disorders and the microsurgical vessel-repair competencies. The detailed vascular condition list and procedural depth are derived from the inspected clinical teaching material; no separate UEMS vascular-disorders module or unsupported condition-specific competency is claimed.' }
  ];
  upperExtremityVascularNode.uemsCompetencies = [
    'BASIC: assess upper-limb vascular status, recognise vascular disorders and identify urgent neurovascular compromise',
    'INTERMEDIATE: investigate and plan treatment for vascular disorders of the hand and upper limb; understand indications and principles of vascular repair',
    'ADVANCED: coordinate complex vascular and microsurgical care, select revascularisation or salvage strategies and manage vascular anomalies with a multidisciplinary team'
  ];
  upperExtremityVascularNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    operativePrinciples: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Aesthetic facial anatomy — directly inspected clinical-source mapping; independent specialist approval remains outstanding.
const aestheticFacialAnatomyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Aesthetic facial anatomy');
if (aestheticFacialAnatomyNode) {
  aestheticFacialAnatomyNode.sourceStatus = 'source-mapped';
  aestheticFacialAnatomyNode.objectives = [
    'Describe the layered anatomy of the face and identify the principal neurovascular plane',
    'Explain the continuity and regional differences of the SMAS, temporoparietal fascia and platysma',
    'Identify superficial and deep facial fat compartments and relate them to facial ageing',
    'Describe facial retaining ligaments, their attachments and their role in soft-tissue support',
    'Explain facial mimetic muscle layers and motor nerve entry surfaces',
    'Describe arterial supply and sensory innervation of the face, scalp and neck',
    'Trace the major facial nerve branches and identify surgical danger zones',
    'Apply anatomy to safe facelift, brow, temple and neck dissection'
  ];
  aestheticFacialAnatomyNode.prerequisites = ['Head and neck anatomy','Facial nerve anatomy','Basic aesthetic facial analysis'];
  aestheticFacialAnatomyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 101: Aesthetic Facial Anatomy', pages: 'pp. 1417–1434', verified: true, note: 'Directly inspected facial layers, SMAS continuity and temporal fascia, superficial and deep fat compartments, retaining ligaments, mimetic muscles, facial blood supply, sensory nerves, facial nerve course and surgical danger zones.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 101: Aesthetic Facial Anatomy', pages: 'pp. 888–897', verified: true, note: 'Inspected assessment questions and explanatory answers on facial layers, SMAS, fat compartments, retaining ligaments, mimetic muscle innervation, vascular supply, sensory nerve injury and motor deficits. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–21', verified: true, note: 'Mapped the BASIC knowledge requirements for normal facial anatomy, vascularity, sensory and motor innervation, facial musculature, facial nerve, fascial planes and facial compartments, plus intermediate application to SMAS and facial fat pads.' }
  ];
  aestheticFacialAnatomyNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of normal facial anatomy and variants, facial blood supply, sensory and motor innervation, facial musculature, facial nerve course, fascial planes and facial fat compartments',
    'INTERMEDIATE: apply SMAS anatomy, facial fat-pad anatomy and ageing patterns to assessment and planning of facial rejuvenation',
    'ADVANCED: integrate facial anatomy into safe surgical planning, risk-benefit analysis, counselling and avoidance of neurovascular injury'
  ];
  aestheticFacialAnatomyNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    operativePrinciples: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Facial analysis — directly inspected clinical-source mapping; independent specialist approval remains outstanding.
const facialAnalysisNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Facial analysis');
if (facialAnalysisNode) {
  facialAnalysisNode.sourceStatus = 'source-mapped';
  facialAnalysisNode.objectives = [
    'Obtain a focused history and clarify patient concerns, expectations and treatment priorities',
    'Use standardised photography and a reproducible sequence of facial views',
    'Describe facial thirds, fifths, landmarks and profile relationships while recognising individual variation',
    'Assess the forehead, brow, eyelids, globe, nose, cheeks, ears, lips, chin and neck',
    'Recognise skin quality, photoageing, volume change, tissue descent and dynamic facial movement',
    'Integrate functional findings, patient goals and anatomical causes into a realistic treatment plan'
  ];
  facialAnalysisNode.prerequisites = ['Aesthetic facial anatomy','Head and neck anatomy','Clinical photography'];
  facialAnalysisNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 102: Facial Analysis', pages: 'pp. 1435–1446', verified: true, note: 'Directly inspected facial canons, frontal and lateral proportions, regional assessment of forehead/brow, eyelids, globe, nose, cheeks, ears, lips, chin and neck, skin quality and ageing.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 102: Facial Analysis', pages: 'pp. 898–903', verified: true, note: 'Inspected assessment questions and explanations on skin quality, facial proportions, frontal and lateral views, eyelid measurements, nose and ear analysis. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–21', verified: true, note: 'Mapped the objective of aesthetic assessment and safe management, basic knowledge of facial anatomy and cosmetic units, and intermediate competence in accurate assessment and analysis of facial ageing. This is a bounded mapping, not a claim that every regional measurement is separately specified.' }
  ];
  facialAnalysisNode.uemsCompetencies = [
    'BASIC: assess facial anatomy and common variants, facial aesthetic units and skin characteristics',
    'INTERMEDIATE: accurately assess and analyse patterns of facial ageing and integrate regional findings into a safe management plan',
    'ADVANCED: synthesise patient goals, functional findings, individual facial variation and procedural risks when planning facial rejuvenation'
  ];
  facialAnalysisNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Skin care — directly inspected clinical-source mapping; independent specialist approval remains outstanding.
const skinCareNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Skin care');
if (skinCareNode) {
  skinCareNode.sourceStatus = 'source-mapped';
  skinCareNode.objectives = [
    'Distinguish intrinsic ageing from extrinsic and ultraviolet-related skin damage',
    'Describe clinical and histological features associated with healthy and ageing skin',
    'Explain the keratinocyte maturation cycle and its relevance to topical treatment and skin conditioning',
    'Perform a structured skin history and examination, including pigmentation, thickness, sebum, vascularity, elasticity, texture, rhytids and fragility',
    'Describe the roles and limitations of sunscreens, tretinoin, hydroquinone, hydroxy acids and topical antioxidants',
    'Differentiate therapeutic skin care from maintenance skin care and recognise common adverse effects',
    'Use skin type and individual skin characteristics to plan cautious, patient-specific treatment'
  ];
  skinCareNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Basic skin anatomy','Clinical photography'];
  skinCareNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 103: Basics of Skin Care', pages: 'pp. 1447–1455', verified: true, note: 'Directly inspected intrinsic/extrinsic ageing, healthy-skin features, keratinocyte maturation cycle, medical skin care, sunscreens, tretinoin, hydroquinone, hydroxy acids, antioxidants, skin history/examination, skin fragility and therapeutic versus maintenance regimens.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 103: Basics of Skin Care', pages: 'pp. 906–912', verified: true, note: 'Inspected assessment questions and explanations on skin ageing, KMC, treatment duration, moisturisers, medical skin care, sunscreen/SPF, tretinoin, hydroquinone complications, hydroxy acids, Fitzpatrick limitations and treatment regimens. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–21', verified: true, note: 'Mapped only to the stated knowledge outcomes on sun exposure and skin texture/elasticity/ageing, laser/light effects on the dermis, partial-thickness facial skin healing and chemical peeling agents. The detailed topical regimen is mapped to the inspected clinical text, not claimed as a separately named UEMS competency.' }
  ];
  skinCareNode.uemsCompetencies = [
    'BASIC: explain the effect of sun exposure on skin texture and elasticity and recognise patterns of skin ageing',
    'BASIC: understand the effects of laser/light treatments on the dermis and mechanisms of healing of partial-thickness facial skin injury',
    'BASIC: understand formulation and application of chemical peeling agents within aesthetic skin management'
  ];
  skinCareNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Neurotoxins — source-inspected curriculum mapping; specialist clinical approval remains outstanding.
const neurotoxinsNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Neurotoxins');
if (neurotoxinsNode) {
  neurotoxinsNode.sourceStatus = 'source-mapped';
  neurotoxinsNode.objectives = [
    'Explain botulinum toxin serotypes and the mechanism of temporary chemodenervation',
    'Distinguish botulinum toxin A preparations and explain why their units are not interchangeable',
    'Assess facial animation, muscle activity, asymmetry and functional risks before treatment',
    'Describe treatment principles for glabella, forehead, periorbital, nasal, perioral and cervical areas',
    'Recognise contraindications, precautions, adverse effects and methods to reduce diffusion-related complications',
    'Counsel patients about onset, duration, review, retreatment intervals and realistic outcomes',
    'Integrate neurotoxins with other nonsurgical facial rejuvenation treatments safely'
  ];
  neurotoxinsNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Skin care','Facial nerve and mimetic muscle function'];
  neurotoxinsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 104: Neurotoxins', pages: 'pp. 1456–1467', verified: true, note: 'Directly inspected mechanism and serotypes, product preparations, regulatory indications, reconstitution and handling, precautions, immunogenicity, efficacy, upper-face treatment, lower-face and neck treatment, complications and follow-up.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 104: Neurotoxins', pages: 'pp. 913–915', verified: true, note: 'Inspected questions and explanations on serotypes, indications, combined filler treatment, unit differences, product properties, reconstitution, forehead ptosis, target muscles, microbotox and consent. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — nonsurgical facial rejuvenation', pages: 'p. 29', verified: true, note: 'Mapped to the INTERMEDIATE competency to perform or administer botulinum toxin injections to glabella, forehead, periorbital, perioral and cervical areas for targeted muscle paralysis.' }
  ];
  neurotoxinsNode.uemsCompetencies = [
    'INTERMEDIATE: perform or administer botulinum toxin injections to glabella, forehead, periorbital, perioral and cervical areas for targeted muscle paralysis'
  ];
  neurotoxinsNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Soft-tissue fillers — source-inspected clinical mapping; independent specialist approval remains outstanding.
const softTissueFillersNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Soft-tissue fillers');
if (softTissueFillersNode) {
  softTissueFillersNode.sourceStatus = 'source-mapped';
  softTissueFillersNode.objectives = [
    'Differentiate static rhytids from dynamic rhytids and identify when volume restoration or augmentation is appropriate',
    'Compare hyaluronic acid, calcium hydroxylapatite, poly-L-lactic acid, polymethylmethacrylate and autologous fat',
    'Explain how G prime, cohesivity, particle size, viscosity and crosslinking influence filler selection',
    'Assess patient suitability, contraindications, expectations and relevant medical history',
    'Select an appropriate tissue plane and injection approach for the treatment goal',
    'Recognise high-risk facial regions and the clinical features of vascular compromise',
    'Describe urgent management principles for suspected filler-related vascular occlusion and visual symptoms',
    'Plan post-injection care, including consideration of antiviral prophylaxis in patients with a herpes history'
  ];
  softTissueFillersNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Skin care','Neurotoxins'];
  softTissueFillersNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 105: Soft-Tissue Fillers', pages: 'pp. 1468–1475', verified: true, note: 'Directly inspected indications, volume restoration and augmentation, contraindications, ideal filler properties, HA rheology, calcium hydroxylapatite, PLLA, PMMA, autologous fat, product indications, injection planes and techniques, facial targets, post-injection care and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 105: Soft-Tissue Fillers', pages: 'pp. 922–930', verified: true, note: 'Inspected patient selection, HIV lipoatrophy, HA and PLLA properties, PMMA, Tyndall effect, injection plane and technique, visual-loss risk, aftercare, vascular complication management and lip filler selection. All PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'p. 19', verified: true, note: 'Mapped to INTERMEDIATE knowledge of available injectable fillers, their uses, contraindications and interactions, and the role of fillers and paralytic agents in the overall patient management plan.' }
  ];
  softTissueFillersNode.uemsCompetencies = [
    'INTERMEDIATE: demonstrate knowledge of injectable fillers available, their uses, contraindications and interactions',
    'INTERMEDIATE: understand the role of fillers and paralytic agents in the overall patient management plan'
  ];
  softTissueFillersNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Chemical peels — source-inspected clinical mapping; independent specialist approval remains outstanding.
const chemicalPeelsNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Chemical peels');
if (chemicalPeelsNode) {
  chemicalPeelsNode.sourceStatus = 'source-mapped';
  chemicalPeelsNode.objectives = [
    'Identify common indications and absolute and relative contraindications for chemical resurfacing',
    'Classify superficial, medium-depth and deep peels by the level of tissue injury',
    'Explain how agent, concentration, contact time, number of coats, preparation and occlusion affect peel depth',
    'Assess Fitzpatrick skin type, pigmentary risk and the need for preconditioning',
    'Compare alpha-hydroxy acids, Jessner solution, trichloroacetic acid and phenol-croton oil preparations',
    'Recognise frosting endpoints and relate their appearance to the depth of injury',
    'Plan analgesia, safe application, postprocedure care and management of late sequelae',
    'Recognise systemic risks associated with phenol and the importance of cardiac monitoring'
  ];
  chemicalPeelsNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Skin care'];
  chemicalPeelsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 106: Chemical Peels', pages: 'pp. 1476–1485', verified: true, note: 'Inspected indications, contraindications, skin types, preconditioning, analgesia, safety and technique, depth endpoints, AHA, Jessner solution, TCA, phenol/croton oil, regional planning, aftercare and late sequelae.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 106: Chemical Peels', pages: 'pp. 931–938', verified: true, note: 'Inspected Baker peel, phenol systemic risks, contraindications, Fitzpatrick classification, preconditioning, analgesia, depth factors, TCA endpoints and limitations, Jessner solution, AHA and croton oil questions. All PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'p. 19', verified: true, note: 'Mapped to BASIC knowledge of the formulation and application of chemical peeling agents.' }
  ];
  chemicalPeelsNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of the formulation and application of chemical peeling agents'
  ];
  chemicalPeelsNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Rhinoplasty — source-inspected clinical mapping; independent specialist approval remains outstanding.
const rhinoplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Rhinoplasty');
if (rhinoplastyNode) {
  rhinoplastyNode.sourceStatus = 'source-mapped';
  rhinoplastyNode.objectives = [
    'Describe nasal bone, cartilage, soft-tissue structures and aesthetic units',
    'Explain nasal vascular and sensory nerve supply and nasal physiology',
    'Assess nasal airway function, internal and external valves and common causes of obstruction',
    'Perform systematic preoperative analysis using frontal, lateral and basal views',
    'Assess patient motivation, expectations and psychological suitability including body dysmorphic disorder',
    'Compare open and closed approaches and select appropriate incisions',
    'Plan dorsal reduction, osteotomies, septal correction, tip refinement and alar base procedures',
    'Select graft materials and understand spreader, columellar strut, alar batten and contour grafts',
    'Recognise complications, functional sequelae and indications for revision rhinoplasty'
  ];
  rhinoplastyNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis'];
  rhinoplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 115: Rhinoplasty', pages: 'pp. 1612–1641', verified: true, note: 'Inspected nasal anatomy, vascularity, innervation, airway physiology and valves, preoperative analysis, open and closed approaches, incisions, dorsal reduction, osteotomies, septal work, tip techniques, grafts, alar base surgery and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 115: Rhinoplasty', pages: 'pp. 1020–1035', verified: true, note: 'Inspected applied questions on nasal anatomy, airway, vascularity, innervation, grafts, approaches, septal incisions, dorsal deformities, tip refinement and surgical sequelae. All PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Rhinoplasty and Otoplasty', pages: 'pp. 21–23', verified: true, note: 'Mapped BASIC knowledge and clinical assessment, INTERMEDIATE dorsal, osteotomy, approach, septal, alar and tip techniques, and ADVANCED functional complications and secondary rhinoplasty.' }
  ];
  rhinoplastyNode.uemsCompetencies = [
    'BASIC: knowledge of nasal anatomy, blood and nerve supply, nasal physiology, facial aesthetics and psychological implications',
    'BASIC: focused history, standard photographs, preoperative appearance and functional examination, and recognition of body dysmorphic disorder',
    'INTERMEDIATE: dorsal hump reduction and augmentation, osteotomies, open and endonasal approaches, septal and alar cartilage management, dome suturing and grafting',
    'ADVANCED: manage functional complications and secondary rhinoplasty'
  ];
  rhinoplastyNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}

// Secondary Rhinoplasty — advanced competency mapping; independent specialist clinical approval remains outstanding.
const secondaryRhinoplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Secondary Rhinoplasty');
if (secondaryRhinoplastyNode) {
  secondaryRhinoplastyNode.sourceStatus = 'source-mapped';
  secondaryRhinoplastyNode.objectives = [
    'Identify the causes of an unsatisfactory primary rhinoplasty result',
    'Take a focused history of previous nasal operations, approaches, grafts, implants and complications',
    'Assess patient priorities, psychological suitability and realistic expectations',
    'Examine the external nose, skin envelope, scars, septum, nasal valves and airway',
    'Recognise common postoperative deformities and relate them to structural causes',
    'Evaluate potential graft donor sites and select appropriate reconstructive materials',
    'Choose an open or closed approach according to the deformity and required correction',
    'Counsel patients about uncertainty, complications, limitations and when surgery is not in their best interests'
  ];
  secondaryRhinoplastyNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Rhinoplasty'];
  secondaryRhinoplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 116: Secondary Rhinoplasty', pages: 'pp. 1642–1649', verified: true, note: 'Inspected causes of primary rhinoplasty failure, patient selection, expectations, psychological suitability, airway assessment, external and internal examination, common deformities, donor sites, graft materials, open and closed approaches, fillers and vascular risks.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 116: Secondary Rhinoplasty', pages: 'pp. 1036–1044', verified: true, note: 'Inspected applied questions and explanations on revision rates, patient selection, airway problems, counselling, deformity recognition, donor-site examination, digital simulation, surgical approach and scar management. All PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Rhinoplasty and Otoplasty', pages: 'pp. 22–23', verified: true, note: 'Mapped only to the ADVANCED outcomes for assessment of appearance and function, postoperative dissatisfaction, secondary rhinoplasty planning, counselling and consent, recognition of unrealistic patients, and explaining when surgery is not in the patient’s best interests.' }
  ];
  secondaryRhinoplastyNode.uemsCompetencies = [
    'ADVANCED: examine the nose with reference to appearance and function, including preoperative analysis',
    'ADVANCED: deal with disappointment and postoperative dissatisfaction',
    'ADVANCED: make a surgical plan for secondary rhinoplasty using clinical judgement',
    'ADVANCED: counsel and consent patients needing secondary rhinoplasty',
    'ADVANCED: recognise and counsel unrealistic patients and explain when rhinoplasty is not in the patient’s best interests'
  ];
  secondaryRhinoplastyNode.contentChecklist = {
    ...emptyChecklist,
    coreKnowledge: true,
    anatomy: true,
    assessmentAndClassification: true,
    principlesAndOptions: true,
    operativePrinciples: true,
    complications: true,
    outcomesAndFollowUp: true,
    recall: true
  };
}


// Blepharoplasty — internal source and competency mapping.
const blepharoplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Blepharoplasty');
if (blepharoplastyNode) {
  blepharoplastyNode.sourceStatus = 'source-mapped';
  blepharoplastyNode.objectives = [
    'Describe eyelid lamellar anatomy and structures responsible for eyelid closure and elevation',
    'Differentiate dermatochalasis, steatoblepharon, blepharoptosis and pseudoblepharoptosis',
    'Assess ocular history, brow, eyelids, canthal support, globe position and ocular surface',
    'Select appropriate ocular investigations and ophthalmology input',
    'Plan upper blepharoplasty while preserving eyelid closure and levator function',
    'Compare lower eyelid approaches and select fat management strategies',
    'Recognise lower eyelid laxity and select canthal support',
    'Prevent and manage complications including retrobulbar haematoma'
  ];
  blepharoplastyNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Periorbital anatomy'];
  blepharoplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 110: Blepharoplasty', pages: 'pp. 1525–1545', verified: true, note: 'Inspected eyelid anatomy, patient selection, ocular history and examination, brow and eyelid assessment, upper and lower blepharoplasty, fat management, canthal support and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 110: Blepharoplasty', pages: 'pp. 966–979', verified: true, note: 'Inspected applied anatomy, examination, techniques and complications. PLASTQUEST questions are newly written.' },
    { sourceId: 'external-review', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom', chapter: 'Chapter 3: Periorbital Region and Blepharoplasty', pages: 'pp. 17–26', verified: true, note: 'Inspected periorbital assessment and complications including chemosis, retrobulbar haematoma, diplopia, lower lid malposition and ectropion.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped BASIC eyelid anatomy; INTERMEDIATE upper/lower blepharoplasty designs and complication management; ADVANCED applications, indications, limitations and complications alone or combined.' }
  ];
  blepharoplastyNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of eyelid anatomy',
    'INTERMEDIATE: understand assessment of facial ageing and designs and variations of upper and lower blepharoplasty',
    'INTERMEDIATE: understand management of complications of rejuvenation surgery',
    'ADVANCED: understand applications, indications, limitations and complications of blepharoplasty alone and in combination with other techniques'
  ];
  blepharoplastyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true };
}


// Blepharoptosis: source mapping based on direct inspection of the dedicated eyelid ptosis chapter.
const blepharoptosisNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Blepharoptosis');
if (blepharoptosisNode) {
  blepharoptosisNode.sourceStatus = 'source-mapped';
  blepharoptosisNode.objectives = [
    'Distinguish true blepharoptosis from pseudoptosis and dermatochalasis',
    'Classify congenital and acquired ptosis by cause',
    'Measure MRD1, palpebral fissure and levator excursion',
    'Assess pupils, ocular motility, Bell phenomenon and ocular surface',
    'Recognise urgent neurogenic and neuromuscular causes',
    'Apply Hering law and select an operation according to levator function',
    'Prevent and manage lagophthalmos and corneal exposure'
  ];
  blepharoptosisNode.prerequisites = ['Aesthetic facial anatomy', 'Facial analysis', 'Blepharoplasty'];
  blepharoptosisNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 111: Blepharoptosis', pages: 'pp. 1546–1559', verified: true, note: 'Directly inspected eyelid anatomy, classification, measurements, levator function, ocular examination, Hering law, operative selection and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 111: Blepharoptosis', pages: 'pp. 980–987', verified: true, note: 'Directly inspected applied clinical questions and explanations on ptosis surgery, Hering law, frontalis suspension and complications. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped only to the broader eyelid and periorbital aesthetic surgery scope; no separate named blepharoptosis competency is claimed.' }
  ];
  blepharoptosisNode.uemsCompetencies = [];
}

 
// Brow Lift — internal source mapping based on direct inspection of the dedicated forehead and brow chapter.
const browLiftNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Brow Lift');
if (browLiftNode) {
  browLiftNode.sourceStatus = 'source-mapped';
  browLiftNode.objectives = [
    'Describe brow elevator and depressor anatomy and their innervation',
    'Assess brow position, forehead height, hairline, skin quality and dynamic rhytids',
    'Differentiate brow ptosis from dermatochalasis and blepharoptosis',
    'Select nonsurgical and surgical options according to patient anatomy',
    'Compare coronal, pretrichial, endoscopic, temporal, transblepharoplasty and direct approaches',
    'Choose dissection planes and release retaining attachments safely',
    'Apply muscle weakening and fixation principles',
    'Protect the supraorbital, supratrochlear and temporal facial nerve branches',
    'Recognise and manage complications and counsel about recurrence'
  ];
  browLiftNode.prerequisites = ['Aesthetic facial anatomy', 'Facial analysis'];
  browLiftNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 109: Brow Lift', pages: 'pp. 1513–1524', verified: true, note: 'Directly inspected brow musculature, motor and sensory anatomy, ageing, aesthetic analysis, surgical approaches, dissection planes, muscle weakening, fixation, procedure selection and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 109: Brow Lift', pages: 'pp. 955–965', verified: true, note: 'Directly inspected applied anatomy, patient selection, nonsurgical management, sentinel vein, aesthetic assessment, approach selection, endoscopic technique, fixation mechanics and complications. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped only to the broader forehead and facial aesthetic surgery scope; no separate named brow-lift competency is claimed.' }
  ];
  browLiftNode.uemsCompetencies = [];
}


// Face Lift — internal mapping based on direct inspection of the dedicated chapter.
const faceLiftNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Face Lift');
if (faceLiftNode) {
  faceLiftNode.sourceStatus = 'source-mapped';
  faceLiftNode.objectives = ['Analyse facial ageing and facial proportions','Assess patient suitability, risks and expectations','Compare skin-only, SMAS, deep-plane, composite and subperiosteal techniques','Plan incision placement, vectors and fixation','Prevent and manage haematoma, nerve injury and skin-flap compromise'];
  faceLiftNode.prerequisites = ['Aesthetic facial anatomy','Facial analysis','Brow Lift','Blepharoplasty'];
  faceLiftNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 112: Face Lift', pages: 'pp. 1561–1576', verified: true, note: 'Directly inspected facial ageing, preoperative analysis, incision design, vectors, SMAS and deep-plane techniques, perioperative management and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 112: Face Lift', pages: 'pp. 989–999', verified: true, note: 'Inspected chapter alignment and applied question coverage; PLASTQUEST questions are newly written.' }
  ];
}


// Neck Lift — internal source mapping based on direct inspection of the dedicated chapter.
const neckLiftNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Neck Lift');
if (neckLiftNode) {
  neckLiftNode.sourceStatus = 'source-mapped';
  neckLiftNode.objectives = [
    'Describe layered cervical anatomy, platysma and nerves at risk',
    'Assess skin, fat compartments, platysma, deep structures, chin and cervicomental angle',
    'Select liposuction, submental, isolated or combined face and neck procedures',
    'Compare medial platysmaplasty, corset techniques and lateral suspension',
    'Prevent and manage contour deformity, nerve injury and revision problems'
  ];
  neckLiftNode.prerequisites = ['Aesthetic facial anatomy', 'Facial analysis', 'Face Lift'];
  neckLiftNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 113: Neck Lift', pages: 'pp. 1580–1601', verified: true, note: 'Directly inspected cervical layers, platysma anatomy, nerve relations, patient assessment, fat compartments, procedure selection, platysmaplasty, skin redraping and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 113: Neck Lift', pages: 'Chapter 113; answer section begins p. 1003', verified: true, note: 'Inspected applied questions and explanations on platysma, marginal mandibular and great auricular nerves, procedure selection, complications and revision. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped only to the broader aesthetic face and neck scope; no separate named neck-lift competency is claimed.' }
  ];
  neckLiftNode.uemsCompetencies = [];
}


// Perioral Rejuvenation — internal source mapping based on direct inspection of the dedicated chapter.
const perioralRejuvenationNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Perioral rejuvenation');
if (perioralRejuvenationNode) {
  perioralRejuvenationNode.sourceStatus = 'source-mapped';
  perioralRejuvenationNode.objectives = [
    'Describe perioral anatomy, lip landmarks and muscles of expression',
    'Assess static and dynamic rhytids, lip proportions, function and dental display',
    'Recognise age-related changes and contributors to nasolabial and marionette folds',
    'Select resurfacing, neuromodulators, fillers, fat grafting and surgical treatments',
    'Plan lip lift and commissure lift in appropriately selected patients',
    'Prevent and manage treatment-specific complications'
  ];
  perioralRejuvenationNode.prerequisites = ['Aesthetic facial anatomy', 'Facial analysis', 'Face Lift', 'Neck Lift'];
  perioralRejuvenationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 114: Perioral Rejuvenation', pages: 'pp. 1602–1612', verified: true, note: 'Directly inspected perioral anatomy, evaluation, ageing, skin resurfacing, neuromodulators, lip volume and architecture, nasolabial and marionette folds, commissure lift and subnasal lip lift.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 114: Perioral Rejuvenation', pages: 'pp. 1015–1020', verified: true, note: 'Inspected applied questions and explanations on examination, lip ageing, resurfacing, fillers, folds and commissure procedures. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped only to the broader aesthetic face and lips scope; no separate named perioral rejuvenation competency is claimed.' }
  ];
  perioralRejuvenationNode.uemsCompetencies = [];
}


// Genioplasty — internal source mapping based on direct inspection of the dedicated chapter.
const genioplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Genioplasty');
if (genioplastyNode) {
  genioplastyNode.sourceStatus = 'source-mapped';
  genioplastyNode.objectives = [
    'Assess chin projection, vertical height, symmetry, soft-tissue pad and occlusion',
    'Select appropriate imaging and evaluate maxillomandibular relationships',
    'Differentiate alloplastic augmentation from osseous genioplasty',
    'Choose reduction, sliding, jumping, vertical lengthening and centralising osteotomies',
    'Protect the mental nerves and restore mentalis support',
    'Prevent and manage sensory change, asymmetry and soft-tissue ptosis'
  ];
  genioplastyNode.prerequisites = ['Aesthetic facial anatomy', 'Facial analysis', 'Perioral rejuvenation'];
  genioplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 117: Genioplasty', pages: 'pp. 1650–1662', verified: true, note: 'Directly inspected chin anatomy, examination, occlusion, imaging, alloplastic augmentation, osseous techniques, implant positioning, fixation and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 117: Genioplasty', pages: 'pp. 1045–1051', verified: true, note: 'Inspected applied questions and explanations on mentalis repair, mental nerve injury, occlusion, chin assessment, osseous and implant techniques, approaches and complications. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck', pages: 'pp. 19–20', verified: true, note: 'Mapped only to the broader aesthetic facial surgery scope; no separately named genioplasty competency is claimed.' }
  ];
  genioplastyNode.uemsCompetencies = [];
}


// Liposuction — internal source mapping from the dedicated chapter and UEMS body-contouring module.
const liposuctionNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Liposuction');
if (liposuctionNode) {
  liposuctionNode.sourceStatus = 'source-mapped';
  liposuctionNode.objectives = [
    'Assess localised fat excess, skin laxity, body contour and patient suitability',
    'Describe subcutaneous fat layers and zones of adherence',
    'Compare SAL, UAL, PAL, SAFE and laser-assisted liposuction',
    'Select wetting solutions and calculate infiltration-to-aspirate ratios',
    'Plan temperature control, thromboprophylaxis, fluid management and postoperative monitoring',
    'Recognise contour deformity, seroma, thermal injury, thromboembolism and local anaesthetic systemic toxicity'
  ];
  liposuctionNode.prerequisites = ['Skin and subcutaneous anatomy', 'Wound healing', 'Aesthetic patient assessment', 'Body contouring'];
  liposuctionNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 118: Liposuction', pages: 'pp. 1663–1676', verified: true, note: 'Directly inspected for subcutaneous layers, cellulite, zones of adherence, patient selection, preoperative assessment, cannula physics, wetting solutions, SAL, UAL, PAL, SAFE, laser-assisted techniques, fluid management, operative sequence, regional contouring, postoperative care and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 118: Liposuction', pages: 'pp. 1052–1061', verified: true, note: 'Directly inspected applied questions and explanations on patient selection, zones of adherence, cannula diameter, infiltration ratios, epinephrine, devices, complications and clinical decision-making. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: 'pp. 25–26', verified: true, note: 'Directly inspected BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and technical procedures for body contouring, liposuction and fat grafting.' }
  ];
  liposuctionNode.uemsCompetencies = [
    'BASIC: demonstrate knowledge of skin and subcutis anatomy, regional blood and nerve supply, relaxed skin tension lines, thromboembolic disease and prophylaxis, and prophylactic antibiotics',
    'INTERMEDIATE: understand liposuction principles and devices with their relative risks and benefits; assess body contour and translate complaints into an appropriate intervention plan',
    'ADVANCED: recognise lipodystrophies and lipedema, specific complications of liposuction techniques, psychological suitability and risk-benefit considerations'
  ];
}


// Brachioplasty — internal source mapping based on direct chapter inspection.
const brachioplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Brachioplasty');
if (brachioplastyNode) {
  brachioplastyNode.sourceStatus = 'source-mapped';
  brachioplastyNode.objectives = [
    'Describe the superficial, longitudinal and deep fascial systems of the upper arm',
    'Identify the medial antebrachial cutaneous nerve and other structures at risk',
    'Classify upper-arm deformity by skin excess, fat excess and anatomical extent',
    'Recognise absolute and relative contraindications',
    'Select liposuction, mini, standard or extended brachioplasty',
    'Plan excision vectors, scar position and postoperative care',
    'Prevent and manage seroma, lymphocele, wound dehiscence, hypertrophic scar and nerve injury'
  ];
  brachioplastyNode.prerequisites = ['Skin and subcutaneous anatomy', 'Liposuction', 'Wound healing', 'Aesthetic patient assessment', 'Body contouring'];
  brachioplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 119: Brachioplasty', pages: 'pp. 1677–1690', verified: true, note: 'Directly inspected anatomy, patient assessment, classification, contraindications, consent, mini/standard/extended and posterior approaches, operative principles and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 119: Brachioplasty', pages: 'pp. 1062–1070', verified: true, note: 'Directly inspected applied questions and explanations on nerve injury, contraindications, patient education, marking, technique selection and communication. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: 'pp. 25–27', verified: true, note: 'Brachioplasty is explicitly listed as an ADVANCED technical skill; assessment, consent and patient selection are mapped to the broader body-contouring module.' }
  ];
  brachioplastyNode.uemsCompetencies = [
    'ADVANCED technical skill: perform or manage brachioplasty',
    'Body-contouring clinical skills: assess skin excess and laxity, plan intervention, assess psychological suitability, perform risk-benefit analysis and consent',
    'Body-contouring technical skills: manage wound care, closure, drainage and secondary contouring'
  ];
}


// Medial thigh lift — internal source mapping based on direct Chapter 121 and UEMS inspection.
const medialThighLiftNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Medial thigh lift');
if (medialThighLiftNode) {
  medialThighLiftNode.sourceStatus = 'source-mapped';
  medialThighLiftNode.objectives = [
    'Describe the superficial fascial system, Colles’ fascia and medial thigh support anatomy',
    'Identify the femoral triangle and preserve proximal lymphatic-bearing soft tissue',
    'Assess the direction and extent of horizontal and vertical skin excess',
    'Select liposuction, transverse, longitudinal or combined excision according to the deformity',
    'Plan classic marking, incision limits, positioning and fixation',
    'Compare Colles’ fascia fixation, fascio-fascial suspension and skin avulsion',
    'Preserve the great saphenous vein and prevent lymphatic injury',
    'Recognise and manage scar, contour, wound, lymphatic and thromboembolic complications'
  ];
  medialThighLiftNode.prerequisites = ['Skin and subcutaneous anatomy', 'Liposuction', 'Wound healing', 'Aesthetic patient assessment', 'Body contouring'];
  medialThighLiftNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 121: Medial Thigh Lift', pages: 'pp. 1711–1716', verified: true, note: 'Directly inspected medial thigh layers, Colles’ fascia, femoral triangle, deformity vectors, marking, classic and massive-weight-loss techniques, fixation options, avulsion, saphenous vein preservation, postoperative care and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 121: Medial Thigh Lift', pages: 'pp. 1082–1088', verified: true, note: 'Directly inspected clinical questions and explanations on femoral triangle anatomy, marking, positioning, lymphatic preservation, massive-weight-loss technique, skin avulsion and fascio-fascial suspension. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: 'pp. 25–27', verified: true, note: 'Thigh lift is explicitly listed as an ADVANCED technical procedure. The broader module also maps skin and subcutis anatomy, acquired skin excess, incision planning, wound-tailoring complications, VTE prophylaxis, patient selection, risk-benefit analysis and informed consent.' }
  ];
  medialThighLiftNode.uemsCompetencies = [
    'ADVANCED technical skill: perform or manage thigh lift within body-contouring surgery',
    'BASIC: demonstrate knowledge of skin and subcutis anatomy, regional blood and nerve supply, relaxed skin tension lines, thromboembolic disease and prophylaxis, and prophylactic antibiotics',
    'INTERMEDIATE: understand acquired skin-excess patterns, incision placement, skin-tailoring complications and liposuction principles; assess body contour and plan intervention',
    'ADVANCED: make an individualised surgical plan, assess psychological suitability, perform risk-benefit analysis, counsel and consent, and explain secondary effects or alternatives'
  ];
}


// Body contouring after massive weight loss — direct source mapping.
const massiveWeightLossBodyContouringNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Body contouring after massive weight loss');
if (massiveWeightLossBodyContouringNode) {
  massiveWeightLossBodyContouringNode.sourceStatus = 'source-mapped';
  massiveWeightLossBodyContouringNode.objectives = [
    'Assess weight stability, bariatric history, comorbidities, nutritional status and psychological suitability',
    'Map circumferential skin excess, residual fat, scars, hernias and functional symptoms',
    'Prioritise and stage trunk, breast, arm, back, buttock, thigh and facial procedures',
    'Select panniculectomy, abdominoplasty, fleur-de-lis or circumferential belt lipectomy according to the deformity',
    'Plan lower body lift and regional correction while controlling tension vectors and dead space',
    'Apply temperature, fluid, antibiotic and VTE prevention measures during extensive surgery',
    'Recognise and manage seroma, lymphocele, wound breakdown, skin necrosis and thromboembolism'
  ];
  massiveWeightLossBodyContouringNode.prerequisites = ['Liposuction', 'Brachioplasty', 'Medial thigh lift', 'Abdominal wall anatomy', 'Wound healing', 'Aesthetic patient assessment'];
  massiveWeightLossBodyContouringNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 122: Body Contouring in the Massive-Weight-Loss Patient', pages: 'pp. 1717–1733', verified: true, note: 'Directly inspected patient selection, timing, nutrition, staging, abdominal patterns, panniculectomy, fleur-de-lis, belt lipectomy, back, lateral and medial thighs, breast, arms, face and neck, perioperative safety and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 122: Body Contouring in the Massive-Weight-Loss Patient', pages: 'pp. 1090–1100', verified: true, note: 'Directly inspected clinical question themes on BMI, bariatric procedures, treatment priorities, timing, belt lipectomy, breast and arm contouring. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: 'pp. 25–27', verified: true, note: 'Directly inspected knowledge, clinical assessment, psychological suitability, risk-benefit, counselling and consent requirements; ADVANCED procedures include belt/body lift, buttock lift and thigh lift.' }
  ];
  massiveWeightLossBodyContouringNode.uemsCompetencies = [
    'BASIC: assess body-contour history and examine patterns of skin excess and laxity; know skin and subcutis anatomy, regional blood and nerve supply, VTE pathogenesis and prophylaxis',
    'INTERMEDIATE: understand bariatric surgery and metabolic consequences, skin necrosis, incision placement and complications of skin-tailoring surgery',
    'ADVANCED: individualised surgical planning, psychological suitability, risk-benefit analysis, counselling and consent, and communication of secondary effects and alternatives',
    'ADVANCED technical procedures: belt/body lift, buttock lift and thigh lift; intermediate technical procedures include various abdominoplasty patterns and regional liposuction'
  ];
}


// Abdominoplasty — Chapter 120; content directly inspected in the source files.
const abdominoplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Abdominoplasty');
if (abdominoplastyNode) {
  abdominoplastyNode.sourceStatus = 'source-mapped';
  abdominoplastyNode.objectives = [
    'Describe abdominal wall fat layers, superficial fascia, rectus sheath, vascular zones, sensory nerves and umbilical blood supply',
    'Assess skin and fat excess, musculofascial laxity, rectus diastasis, hernias, scars and adjacent body regions',
    'Identify contraindications and optimise smoking, weight, comorbidity and thromboembolic risks',
    'Select mini, traditional, lipoabdominoplasty, high-lateral-tension, fleur-de-lis, reverse or circumferential techniques',
    'Plan safe markings, flap elevation, umbilical preservation, rectus plication and tension-reducing closure',
    'Explain progressive tension sutures and selective undermining',
    'Plan postoperative care, early ambulation and VTE prevention',
    'Recognise and manage local and systemic complications'
  ];
  abdominoplastyNode.prerequisites = ['Abdominal wall anatomy', 'Wound healing', 'Liposuction', 'Aesthetic patient assessment', 'Body contouring'];
  abdominoplastyNode.sources = [
    { sourceId: 'essentials', title: 'Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 120: Abdominoplasty', pages: '1691–1710', verified: true, note: 'Directly inspected abdominal wall layers, vascular zones, nerves, umbilical supply, procedure selection, contraindications, preoperative assessment, marking, traditional technique, progressive tension sutures, lipoabdominoplasty, technique variants, postoperative care and complications.' },
    { sourceId: 'external-review', title: 'Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 120: Abdominoplasty', pages: '1069–1073', verified: true, note: 'Directly inspected the clinical questions and explanations on anatomy, diver’s test, scars, consent, procedure selection, perioperative management, plication, progressive tension sutures, variants and complications. PLASTQUEST questions are newly written.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: '25–27', verified: true, note: 'Abdominoplasty patterns and correction of lax abdominal musculature are INTERMEDIATE technical skills; modified abdominoplasty with unfavourable scarring is ADVANCED. Includes patient assessment, psychological suitability, risk-benefit analysis, consent, wound management and VTE prevention.' }
  ];
  abdominoplastyNode.uemsCompetencies = [
    'INTERMEDIATE technical skills: various patterns of abdominoplasty, correction of lax abdominal musculature, regional liposuction and scar revision including dog-ear management',
    'ADVANCED technical skill: modified abdominoplasty in the presence of unfavourable abdominal scarring',
    'BASIC: wound management, necrotic wound management, wound closure and closed-suction drainage',
    'ADVANCED clinical skills: individualised surgical planning, psychological suitability, risk-benefit analysis, counselling, consent and discussion of secondary effects or alternatives'
  ];
}


// Buttock augmentation — Chapter 123; source content directly inspected.
const buttockAugmentationNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Buttock augmentation');
if (buttockAugmentationNode) {
  buttockAugmentationNode.sourceStatus = 'source-mapped';
  buttockAugmentationNode.objectives = [
    'Describe layered gluteal anatomy, gluteal vessels, nerves and the relationship of piriformis to the greater sciatic foramen',
    'Assess buttock shape, projection, lateral deficiency, ptosis, skin quality and donor-fat availability',
    'Select implant, fat-grafting, hybrid, excisional lift or local autoaugmentation strategies according to the deformity',
    'Explain implant types, access incisions, pocket planes, limitations and complications',
    'Apply subcutaneous-only fat-grafting safety principles and recognise pulmonary fat embolism risk',
    'Assess post-massive-weight-loss deformity and plan an integrated trunk, buttock and thigh approach',
    'Counsel about non-surgical filler limitations and the hazards of permanent injectable fillers'
  ];
  buttockAugmentationNode.prerequisites = ['Liposuction', 'Body contouring after massive weight loss', 'Gluteal anatomy', 'Aesthetic patient assessment', 'Fat grafting'];
  buttockAugmentationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 123: Buttock Augmentation', pages: '1735–1745', verified: true, note: 'Directly inspected gluteal anatomy, aesthetic analysis, implant types and planes, gluteal fat grafting, pulmonary fat embolism and migration theory, injection safety, ptosis, local autoaugmentation and non-surgical options.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 123: Buttock Augmentation', pages: '1101–1108', verified: true, note: 'Directly inspected the clinical question themes on anatomy, implants, fat grafting, migration theory, safe injection, consent, massive-weight-loss reconstruction and non-surgical augmentation. PLASTQUEST questions are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Body Contouring, Liposuction and Fat Grafting', pages: '25–27', verified: true, note: 'The curriculum lists buttock lift among ADVANCED body-contouring technical procedures; it does not assign a separate technical level to buttock augmentation. Advanced clinical competencies include individualised planning, psychological suitability, risk-benefit analysis, counselling and consent.' }
  ];
  buttockAugmentationNode.uemsCompetencies = [
    'ADVANCED technical procedure explicitly listed: buttock lift; do not mislabel buttock augmentation itself as a separately listed technical skill',
    'ADVANCED clinical skills: individualised surgical planning, psychological suitability, risk-benefit analysis, counselling and consent',
    'BASIC: relevant anatomy, history, examination, wound management and complication recognition'
  ];
}


// Male Aesthetic Plastic Surgery — directly inspected Chapter 124 source mapping.
const maleAestheticPlasticSurgeryNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Male aesthetic plastic surgery');
if (maleAestheticPlasticSurgeryNode) {
  maleAestheticPlasticSurgeryNode.sourceStatus = 'source-mapped';
  maleAestheticPlasticSurgeryNode.objectives = [
    'Assess male aesthetic goals, medical fitness, blood pressure and sleep apnoea risk',
    'Plan facelift and blepharoplasty while preserving facial-hair patterns and natural male contours',
    'Apply male nasal analysis and discuss realistic rhinoplasty goals and functional considerations',
    'Counsel hair-transplant patients about progressive hair loss, donor capacity and age-appropriate hairline design',
    'Assess gynecomastia and select liposuction, gland excision or skin excision according to tissue and ptosis',
    'Select male abdominal contouring procedures according to skin laxity, diastasis and intra-abdominal fat',
    'Describe male liposuction, abdominal etching and buttock aesthetic goals',
    'Apply male-specific principles to botulinum toxin, fillers and nonsurgical treatments'
  ];
  maleAestheticPlasticSurgeryNode.prerequisites = ['Facial anatomy', 'Facial analysis', 'Rhinoplasty', 'Blepharoplasty', 'Face lift', 'Liposuction', 'Gynecomastia'];
  maleAestheticPlasticSurgeryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 124: Male Aesthetic Plastic Surgery', pages: '1747–1761', verified: true, note: 'Directly inspected male facelift, blepharoplasty, rhinoplasty, hair transplantation, gynecomastia, abdominoplasty, liposuction, buttock augmentation, injectables, botulinum toxin, fillers, nonsurgical fat reduction and hair removal.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Male aesthetic surgery questions; Chapter 55 Gynecomastia cross-reference', pages: '1115–1117', verified: true, note: 'Inspected male lower-lid blepharoplasty, hair-transplant hairline planning, expected postoperative shedding, male chest aesthetics and rhinoplasty anatomy. Questions in PLASTQUEST are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery; Rhinoplasty and Otoplasty; Body Contouring, Liposuction and Fat Grafting; Non-Surgical Rejuvenation', pages: '19–29', verified: true, note: 'Mapped the chapter topics to the general aesthetic competencies. UEMS does not specify a separate male-aesthetic procedural competency tier.' }
  ];
  maleAestheticPlasticSurgeryNode.uemsCompetencies = [
    'UEMS does not define a separate male-aesthetic procedural competency tier; assess competence within the relevant general aesthetic domains.',
    'Facial rejuvenation: BASIC upper-lid blepharoplasty and SMAS-plication facelift; INTERMEDIATE submental lipectomy, face/neck liposuction and lower-lid blepharoplasty; ADVANCED lower-lid external/transconjunctival approaches, deep-plane and endoscopic facelift.',
    'Rhinoplasty: knowledge progresses through nasal anatomy and function, psychological assessment, operative approaches, grafting, tip work, complications and secondary surgery.',
    'Body contouring: BASIC liposuction principles; INTERMEDIATE regional liposuction and fat graft harvest/preparation; ADVANCED major circumferential liposuction and complex contouring.',
    'Non-surgical rejuvenation: patient assessment, treatment planning, injectables, botulinum toxin and complication management.'
  ];
}


// Female Aesthetic Genital Plastic Surgery — directly inspected Chapter 125 source mapping.
const femaleAestheticGenitalPlasticSurgeryNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Female aesthetic genital surgery');
if (femaleAestheticGenitalPlasticSurgeryNode) {
  femaleAestheticGenitalPlasticSurgeryNode.sourceStatus = 'source-mapped';
  femaleAestheticGenitalPlasticSurgeryNode.objectives = [
    'Describe vulvar anatomy, labial arterial supply and pudendal sensory innervation',
    'Conduct a sensitive consultation and focused gynaecologic history with appropriate chaperone use',
    'Assess aesthetic, functional, psychosocial and sexual motivations and identify contraindications',
    'Compare edge excision, wedge resection, W-plasty and central de-epithelialisation labiaplasty',
    'Protect the clitoral glans and dorsal clitoral nerves during hood reduction',
    'Select labia majora augmentation or reduction according to skin and subcutaneous tissue',
    'Distinguish vaginoplasty from perineoplasty and recognise bladder and rectal risks',
    'Explain hymenoplasty limitations and preserve an adequate vaginal opening',
    'Select mons pubis liposuction or monsplasty and protect the clitoral complex',
    'Recognise vaginismus and describe the conservative treatment options'
  ];
  femaleAestheticGenitalPlasticSurgeryNode.prerequisites = [
    'Female genital anatomy and embryology',
    'Wound healing',
    'Patient assessment and informed consent',
    'Basic aesthetic surgery principles'
  ];
  femaleAestheticGenitalPlasticSurgeryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 125: Female Aesthetic Genital Plastic Surgery', pages: '1762–1773', verified: true, note: 'Complete chapter inspected: anatomy, preoperative assessment, indications and contraindications, labiaplasty techniques, clitoral hood, labia majora, vaginoplasty, perineoplasty, hymenoplasty, mons pubis and vaginismus.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 125: Female Aesthetic Genital Plastic Surgery', pages: '1118–1125', verified: true, note: 'Inspected chapter question set and explanations. PLASTQUEST Knowledge Check questions are newly authored and not copied.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Genitourinary Surgery: Epispadias, anomalies of female genitalia, ambiguous genitalia and acquired perineal defects', pages: '81–82', verified: true, note: 'Mapped relevant anatomy, psychological and MDT principles, congenital/acquired defects and reconstructive competencies. UEMS does not define a separate elective female genital aesthetic surgery competency tier.' }
  ];
  femaleAestheticGenitalPlasticSurgeryNode.uemsCompetencies = [
    'UEMS 2024 does not provide a dedicated elective female genital aesthetic surgery competency tier; its relevant module addresses genital anomalies and acquired defects.',
    'BASIC knowledge: normal external genital anatomy and variation, psychological management, MDT approach, congenital and acquired defects and their causes.',
    'INTERMEDIATE knowledge and skills: principles of vaginal reconstruction for congenital absence, acquired genital defects, local flap reconstruction of vagina/labia, and simple scar or labial adhesion release.',
    'ADVANCED knowledge and skills: methods of female genital reconstruction after acquired defects and surgical correction of female genital anomalies. Do not relabel these reconstructive competencies as labiaplasty skill levels.'
  ];
}


// Noninvasive Body Contouring — Chapter 127; directly inspected source mapping.
const noninvasiveBodyContouringNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Noninvasive body contouring');
if (noninvasiveBodyContouringNode) {
  noninvasiveBodyContouringNode.sourceStatus = 'source-mapped';
  noninvasiveBodyContouringNode.objectives = [
    'Distinguish localised subcutaneous adiposity from obesity, visceral fat and skin laxity',
    'Assess weight stability, local fat thickness, skin elasticity, patient goals and contraindications',
    'Compare cryolipolysis, high-intensity focused ultrasound and low-level laser therapy by mechanism and indication',
    'Counsel about modest and delayed effects, repeat sessions, sensory changes and contour irregularity',
    'Recognise paradoxical adipose hyperplasia and plan appropriate delayed surgical correction',
    'Select energy-based devices according to patient anatomy, efficacy and potential complications'
  ];
  noninvasiveBodyContouringNode.prerequisites = ['Aesthetic patient assessment', 'Liposuction', 'Body contouring after massive weight loss', 'Adipose tissue anatomy', 'Energy-based device principles'];
  noninvasiveBodyContouringNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 127: Noninvasive Body Contouring', pages: '1797–1803', verified: true, note: 'Directly inspected preoperative assessment, consent, cryolipolysis, HIFU, LLLT, indications, contraindications, technique, expected effects and complications including PAH.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 127: Noninvasive Body Contouring', pages: '1138–1143', verified: true, note: 'Inspected all nine chapter questions and answer explanations across treatment selection, cryolipolysis, HIFU, LLLT, skin injury and PAH. PLASTQUEST questions are newly authored.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Technology — Energy-Based Devices', pages: '147', verified: true, note: 'Mapped working principles, differences in mechanisms, indication-based device selection, skin/fat assessment, treatment planning and complication management. The framework is general and does not confer a separate competency tier for every commercial body-contouring device.' }
  ];
  noninvasiveBodyContouringNode.uemsCompetencies = [
    'BASIC knowledge: working principles of energy-based devices.',
    'INTERMEDIATE knowledge: differences and mechanisms of action of energy-based devices.',
    'ADVANCED knowledge: selection of devices for different indications, including laser physics and types, radiofrequency and HIFU.',
    'BASIC clinical skills: assess skin type, elasticity and subcutaneous fat thickness. INTERMEDIATE: select an appropriate device for patient needs. ADVANCED: plan treatment and manage potential complications.',
    'INTERMEDIATE technical skills: radiofrequency, plasma and polarisation technologies for selected patients. ADVANCED: select lasers for indications including laser lipolysis.'
  ];
}


// Acute traumatic vascular injury — separated from chronic upper-extremity vascular disorders.
const vascularInjuryNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Vascular injury');
if (vascularInjuryNode) {
  vascularInjuryNode.sourceStatus = 'source-mapped';
  vascularInjuryNode.objectives = [
    'Recognise hard and soft signs of traumatic arterial injury',
    'Perform and document a structured distal vascular and neurological examination',
    'Select immediate exploration or appropriate vascular imaging',
    'Apply safe haemorrhage control and damage-control principles',
    'Describe primary repair and interposition grafting principles',
    'Coordinate revascularisation with fracture stabilisation and soft-tissue reconstruction',
    'Recognise reperfusion injury, compartment syndrome and early repair failure'
  ];
  vascularInjuryNode.prerequisites = ['Initial assessment and resuscitation', 'Open fractures and orthoplastic care', 'Mangled extremity and salvage decisions', 'Compartment syndrome'];
  vascularInjuryNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pages: 'pp. 1390–1393', verified: true, note: 'Upper-limb traumatic arterial injury, clinical signs, imaging, arterial repair and associated injuries.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pages: 'pp. 874–879', verified: true, note: 'Clinical assessment, imaging, acute ischaemia and paediatric supracondylar fracture vascular compromise.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Assessment and primary management; Vascular injuries and amputation; Hand Surgery and Microsurgery', pages: 'pp. 84–95, 110–114, 121–123, 151–152', verified: true, note: 'Vascular assessment in limb trauma, vascular injury competencies, emergency revascularisation and microsurgical vessel repair.' }
  ];
  vascularInjuryNode.uemsCompetencies = [
    'Assess vascular status during acute lower-limb injury',
    'Recognise and manage complex upper-limb trauma requiring revascularisation',
    'Understand microsurgical repair of vessels',
    'Integrate vascular repair with orthoplastic management and rehabilitation',
    'Recognise revascularisation complications and threatened limb perfusion'
  ];
  vascularInjuryNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Nasal and ear trauma — combined acute nasal and auricular injury pathway.
const nasalEarTraumaNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Nasal and ear trauma');
if (nasalEarTraumaNode) {
  nasalEarTraumaNode.sourceStatus = 'source-mapped';
  nasalEarTraumaNode.objectives = [
    'Perform a focused external and internal nasal examination after trauma',
    'Recognise and urgently drain septal haematoma',
    'Classify nasal fractures and select appropriate imaging and reduction strategy',
    'Assess open nasal wounds across skin, framework and internal lining',
    'Recognise auricular haematoma and prevent cauliflower-ear deformity',
    'Assess ear laceration, cartilage viability and external auditory canal injury',
    'Recognise traumatic ear amputation and arrange urgent microsurgical assessment',
    'Prevent late nasal obstruction, deformity, canal stenosis and auricular contour loss'
  ];
  nasalEarTraumaNode.prerequisites = ['Initial assessment and resuscitation', 'Facial soft-tissue trauma', 'Nasal anatomy', 'Ear anatomy'];
  nasalEarTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma — Nasal Fractures', pages: 'pp. 455–456', verified: true, note: 'Nasal fracture assessment, septal haematoma, imaging and reduction principles.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Ear and Nose', pages: 'pp. 438–440', verified: true, note: 'Auricular cartilage injury, haematoma, external auditory canal injury and nasal soft-tissue trauma.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma — Management of Nasal Fractures', pages: 'pp. 317–318', verified: true, note: 'Nasal fracture management and septal injury review.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 43: Ear Reconstruction — Acute Injuries to the Ear', pages: 'pp. 395–396', verified: true, note: 'Auricular haematoma, laceration, frostbite, burns and traumatic ear amputation.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniomaxillofacial trauma competencies', pages: 'pp. 71–73', verified: true, note: 'Assessment of nasal bones, cartilage, septum, ears, septal haematoma and multidisciplinary trauma management.' }
  ];
  nasalEarTraumaNode.uemsCompetencies = [
    'Assess nasal bones, cartilages and septum after trauma',
    'Recognise and manage epistaxis and septal haematoma',
    'Examine ears, orbit, eyelids and lacrimal apparatus in facial trauma',
    'Select investigations and prioritise treatment with the trauma team',
    'Coordinate with ENT, ophthalmology and maxillofacial surgery when indicated'
  ];
  nasalEarTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Eyelid and ocular emergencies — acute vision-threatening injuries and urgent periocular trauma.
const ocularEmergencyNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Eyelid and ocular emergencies');
if (ocularEmergencyNode) {
  ocularEmergencyNode.sourceStatus = 'source-mapped';
  ocularEmergencyNode.objectives = [
    'Perform and document a structured visual and ocular examination after trauma',
    'Recognise suspected open-globe injury and protect the eye without further damage',
    'Recognise orbital compartment syndrome and initiate urgent decompression pathways',
    'Recognise and initiate immediate management of chemical eye injury',
    'Assess anterior and posterior segment injuries including hyphema and traumatic optic neuropathy',
    'Identify eyelid lacerations involving the margin, levator, canthal tendons or lacrimal drainage system',
    'Select investigations and urgent ophthalmic referral without delaying emergency treatment'
  ];
  ocularEmergencyNode.prerequisites = ['Initial assessment and resuscitation', 'Facial trauma', 'Facial soft-tissue trauma', 'Eyelid anatomy'];
  ocularEmergencyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma — Ophthalmic Consequences', pages: 'pp. 467–469', verified: true, note: 'Anterior and posterior segment trauma, hyphema, traumatic optic neuropathy and orbital vascular/nerve complications.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Eyelid and Lacrimal Apparatus', pages: 'pp. 438–439', verified: true, note: 'Eyelid margin, levator, canthal tendon and canalicular injuries.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma — Ophthalmic Emergencies', pages: 'pp. 321–322', verified: true, note: 'Chemical eye injury, central retinal artery occlusion, retrobulbar haematoma and urgent ocular conditions.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Lacrimal Apparatus', pages: 'p. 309', verified: true, note: 'Canalicular injury after medial lower-eyelid trauma and specialist repair.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Craniomaxillofacial trauma', pages: 'pp. 70–73', verified: true, note: 'Vision-threatening facial trauma, orbital and eyelid assessment, retrobulbar haemorrhage, ocular emergency recognition and specialist coordination.' }
  ];
  ocularEmergencyNode.uemsCompetencies = [
    'Assess the orbit, contents, eyelids and lacrimal apparatus after facial trauma',
    'Recognise and manage retrobulbar haemorrhage and other time-critical ocular emergencies',
    'Assess visual function and interpret abnormal ocular signs',
    'Formulate an investigation and management plan and coordinate urgent ophthalmology care',
    'Recognise when operative intervention or specialist referral is required'
  ];
  ocularEmergencyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Hand trauma — integrated first-contact triage and routing to dedicated hand injury lessons.
const handTraumaNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Hand trauma');
if (handTraumaNode) {
  handTraumaNode.sourceStatus = 'source-mapped';
  handTraumaNode.objectives = [
    'Identify immediate threats to hand viability and function',
    'Take a mechanism-focused history and perform a documented pre-anaesthetic examination',
    'Select initial radiographs and targeted adjunct investigations',
    'Provide safe temporising wound care, immobilisation and referral',
    'Recognise open fractures, vascular compromise, compartment syndrome, bites, tendon/nerve injury and amputation',
    'Coordinate definitive injury-specific pathways without duplicating their operative teaching'
  ];
  handTraumaNode.prerequisites = ['Initial assessment and resuscitation', 'Basic hand examination', 'Hand anatomy and biomechanics', 'Soft-tissue trauma'];
  handTraumaNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 71: Basic Hand Examination', pages: 'pp. 975–987', verified: true, note: 'Structured assessment of the injured hand, immediate threats, tendon, nerve, vascular and skeletal examination and initial imaging.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 71: Basic Hand Examination', pages: 'pp. 633–638', verified: true, note: 'Clinical hand examination and interpretation of initial findings.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 85: Replantation', pages: 'pp. 1183–1198', verified: true, note: 'Initial preservation, transfer and replantation decision pathway for amputated parts.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 91: Compartment Syndrome', pages: 'pp. 1260–1271', verified: true, note: 'Recognition of a time-critical compartment syndrome.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 95: Hand Infections', pages: 'pp. 1316–1336', verified: true, note: 'Recognition of bite-related and deep hand infection risks.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Hand Surgery and critical conditions/emergency index procedures', pages: 'pp. 84–95, 151–152', verified: true, note: 'Acute hand and wrist injury assessment, emergency management of upper-limb trauma, replantation, revascularisation, tendon repair, fracture fixation and nerve repair.' }
  ];
  handTraumaNode.uemsCompetencies = [
    'Take a targeted hand-related history and perform a structured clinical examination',
    'Recognise acute conditions that threaten hand viability and function',
    'Select and interpret appropriate initial hand and wrist imaging',
    'Coordinate emergency management of complex upper-limb trauma including replantation and revascularisation',
    'Refer for specialist fracture, tendon, nerve, vascular, infection and soft-tissue management'
  ];
  handTraumaNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Crush and degloving — specific injury-pattern and systemic crush pathway.
const crushDeglovingNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Crush and degloving');
if (crushDeglovingNode) {
  crushDeglovingNode.sourceStatus = 'source-mapped';
  crushDeglovingNode.objectives = [
    'Distinguish crush injury, open degloving and closed internal degloving',
    'Recognise systemic crush syndrome and its metabolic and renal complications',
    'Assess the zone of injury, tissue viability and associated vascular, skeletal and nerve damage',
    'Describe circumferential and multiplanar degloving patterns',
    'Select investigations and serial reassessment strategies',
    'Plan staged tissue preservation, debridement and reconstruction with the orthoplastic team',
    'Recognise when compartment syndrome or limb salvage decisions require dedicated pathways'
  ];
  crushDeglovingNode.prerequisites = ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Open fractures and orthoplastic care', 'Compartment syndrome', 'Mangled extremity and salvage decisions'];
  crushDeglovingNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 902–905, 915–916', verified: true, note: 'Byrd injury classification, severe crush/degloving patterns, tissue loss, amputation-associated factors and temporary wound management.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery — Wound Closure and Injury Patterns', pages: 'pp. 236–237', verified: true, note: 'Definitions and clinical implications of crush and avulsion injury patterns.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 91: Compartment Syndrome', pages: 'pp. 1260–1271', verified: true, note: 'Rhabdomyolysis, systemic consequences and compartment syndrome risk associated with severe crush injury.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pages: 'pp. 595–596', verified: true, note: 'Byrd classification and prognostic implications of crush/degloving mechanisms in severe lower-limb injury.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', section: 'Lower Limb — Assessment and Primary Management of Lower Limb Injuries', pages: 'pp. 110–112', verified: true, note: 'Direct competencies for degloving pathophysiology and classification, management of crush and degloving injuries, tissue preservation and multiplanar degloving treatment planning.' }
  ];
  crushDeglovingNode.uemsCompetencies = [
    'Understand the pathophysiology and classification of degloving injuries',
    'Manage specific injuries including crush and degloving',
    'Assess injury severity, tissue viability and vascular status',
    'Formulate treatment plans for multiplanar degloving injuries',
    'Coordinate soft-tissue reconstruction with orthopaedic and multidisciplinary teams'
  ];
  crushDeglovingNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Tetanus and rabies considerations — exposure-based prophylaxis and public-health referral.
const tetanusRabiesNode = curriculumRegistry.find(n => n.domain === 'Trauma' && n.topic === 'Tetanus and rabies considerations');
if (tetanusRabiesNode) {
  tetanusRabiesNode.sourceStatus = 'source-mapped';
  tetanusRabiesNode.objectives = [
    'Classify wounds by tetanus risk and obtain a reliable immunisation history',
    'Recognise when tetanus vaccine and immunoglobulin assessment is required',
    'Assess potential rabies exposure using animal species, health, availability for observation/testing and local epidemiology',
    'Initiate immediate wound cleansing and arrange urgent public-health assessment',
    'Distinguish tetanus prophylaxis from rabies post-exposure prophylaxis',
    'Use current local guidance rather than outdated or universal vaccine schedules'
  ];
  tetanusRabiesNode.prerequisites = ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Hand infections', 'Facial soft-tissue trauma'];
  tetanusRabiesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Tetanus and Rabies', pages: 'pp. 431–434', verified: true, note: 'Tetanus risk factors, wound classification, vaccine history and animal exposure/rabies assessment.' },
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 95: Hand Infections — Human and Animal Bites', pages: 'pp. 1326–1327', verified: true, note: 'Bite-wound assessment, tetanus status and rabies exposure considerations.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Tetanus and Bite Wounds', pages: 'pp. 306–307', verified: true, note: 'Tetanus history and bite-wound assessment; historical prophylaxis schedules are not reproduced.' }
  ];
  tetanusRabiesNode.uemsCompetencies = [
    'No standalone tetanus or rabies prophylaxis competency is specified in the cited UEMS PRAS curriculum.',
    'This topic supports safe acute wound assessment, contamination-risk evaluation, infection prevention and appropriate public-health referral.'
  ];
  tetanusRabiesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Otoplasty — Aesthetic alias to the existing Prominent Ear lesson; no duplicate lesson is created.
const otoplastyNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Otoplasty');
if (otoplastyNode) {
  otoplastyNode.sourceStatus = 'source-mapped';
  otoplastyNode.objectives = [
    'Assess prominent ear deformity and identify antihelical, conchal and lobular components',
    'Apply age-related timing and neonatal moulding principles',
    'Select cartilage-scoring, cartilage-breaking and suture-only techniques',
    'Plan local anaesthesia, incision, dressing and postoperative care',
    'Recognise haematoma, infection, skin/cartilage necrosis, recurrence and overcorrection'
  ];
  otoplastyNode.prerequisites = ['External ear anatomy', 'Prominent ear', 'Local anaesthesia and basic suturing'];
  otoplastyNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 33: Prominent Ear', pages: 'pp. 415–429', verified: true, note: 'Prominent ear analysis, neonatal moulding, otoplasty techniques and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 33: Prominent Ear', pages: 'pp. 296–303', verified: true, note: 'Otoplasty indications, technique selection and complication questions.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Rhinoplasty and Otoplasty', pages: 'pp. 21–24', verified: true, note: 'Otoplasty anatomy, timing, moulding, cartilage scoring, suture techniques, dressings and complications.' }
  ];
  otoplastyNode.uemsCompetencies = [
    'Diagnose and plan aesthetic ear surgery',
    'Select primary otoplasty techniques and manage complications',
    'Assess prominent ear deformity and communicate with paediatric patients and families'
  ];
  otoplastyNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Hair transplantation — dedicated learner-facing lesson and Study Room route exist; source status remains source-mapped pending the separate review gate.
const hairTransplantNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Hair transplantation');
if (hairTransplantNode) {
  hairTransplantNode.sourceStatus = 'source-mapped';
  hairTransplantNode.objectives = [
    'Assess hair loss pattern, donor density, scalp characteristics and patient expectations',
    'Explain hair follicle anatomy and hair growth cycle',
    'Classify androgenetic alopecia and identify non-surgical causes requiring referral',
    'Compare follicular unit transplantation and follicular unit extraction',
    'Plan donor harvesting, graft handling, recipient-site design and postoperative care',
    'Recognise complications and limitations of hair transplantation'
  ];
  hairTransplantNode.prerequisites = ['Scalp anatomy', 'Hair biology', 'Aesthetic patient assessment'];
  hairTransplantNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 108: Hair Transplantation', pages: 'pp. 1500–1512', verified: true, note: 'Hair anatomy, growth cycle, alopecia, donor assessment, follicular unit techniques, recipient-site design and postoperative care.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 108: Hair Transplantation', pages: 'pp. 947–954', verified: true, note: 'Hair transplant assessment, graft planning, harvesting and postoperative care.' }
  ];
  hairTransplantNode.uemsCompetencies = ['No standalone hair-transplantation competency is specified in the cited UEMS PRAS curriculum; this topic supports aesthetic scalp assessment and surgical planning.'];
  hairTransplantNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}


// Foundations source mappings — activate the existing source-inspected pilot lessons.
const woundHealingNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Wound healing');
if (woundHealingNode) {
  woundHealingNode.sourceStatus = 'source-mapped';
  woundHealingNode.objectives = ['Explain overlapping phases of wound repair', 'Describe cellular and extracellular matrix events', 'Identify local and systemic factors that impair healing', 'Recognise abnormal healing outcomes'];
  woundHealingNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 1: Wound Healing', pages: 'pp. 3–11', verified: true, note: 'Phases, cells, matrix, healing factors and abnormal repair.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 1: Wound Healing', pages: 'pp. 3–12', verified: true, note: 'Clinical wound healing principles and review questions.' }
  ];
  woundHealingNode.uemsCompetencies = [];
  woundHealingNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, principlesAndOptions: true, complications: true, recall: true };
}

const suturesNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Sutures and needles');
if (suturesNode) {
  suturesNode.sourceStatus = 'source-mapped';
  suturesNode.objectives = ['Compare suture materials and mechanical properties', 'Select suture and needle according to tissue, tension and contamination', 'Explain knot security and handling properties', 'Apply microsuture principles and recognise closure adjuncts'];
  suturesNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 3: Sutures and Needles', pages: 'pp. 21–31', verified: true, note: 'Suture materials, mechanical properties, needle geometry and closure selection.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 3: Sutures and Needles', pages: 'pp. 20–28', verified: true, note: 'Suture and needle selection questions.' }
  ];
  suturesNode.uemsCompetencies = [];
  suturesNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, principlesAndOptions: true, operativePrinciples: true, recall: true };
}

const basicsFlapsNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Basics of Flaps');
if (basicsFlapsNode) {
  basicsFlapsNode.sourceStatus = 'source-mapped';
  basicsFlapsNode.objectives = ['Explain cutaneous vascular plexuses and angiosomes', 'Classify flaps by vascular pattern, composition and movement', 'Compare random, axial, perforator, fasciocutaneous and muscle flaps', 'Explain flap physiology, delay and survival', 'Recognise arterial insufficiency and venous congestion'];
  basicsFlapsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 4: Basics of Flaps', pages: 'pp. 33–55', verified: true, note: 'Flap vascular anatomy, classification, physiology, delay, survival and monitoring.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 4: Basics of Flaps', pages: 'Chapter 4', verified: true, note: 'Flap principles and classification questions.' }
  ];
  basicsFlapsNode.uemsCompetencies = [];
  basicsFlapsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, complications: true, recall: true };
}

const perforatorFlapsNode = curriculumRegistry.find(n => n.domain === 'Foundations' && n.topic === 'Perforator flaps');
if (perforatorFlapsNode) {
  perforatorFlapsNode.sourceStatus = 'source-mapped';
  perforatorFlapsNode.objectives = ['Define perforator flaps and distinguish direct and indirect perforators', 'Explain angiosomes, perforasomes and linking vessels', 'Compare perforator nomenclature and courses', 'Discuss ALT and DIEP anatomy and donor planning', 'Describe mapping, selection, dissection and flap design', 'Recognise inflow/outflow problems and salvage principles'];
  perforatorFlapsNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 5: Perforator Flaps', pages: 'pp. 57–68', verified: true, note: 'Perforator anatomy, nomenclature, donor-site workhorses, imaging and flap planning.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 5: Perforator Flaps', pages: 'pp. 46–53', verified: true, note: 'Perforator flap anatomy, nomenclature, ALT and DIEP, imaging, technical principles and venous outflow.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Reconstructive Techniques for Skin and Soft Tissue Surgery', pages: 'pp. 134–135', verified: true, note: 'Explicitly requires knowledge of perforator and angiosome anatomy for local, regional and distal flap planning; flap classification; advantages and disadvantages of flap options; donor-site considerations; microsurgery; preoperative investigations; angiographic interpretation; postoperative flap monitoring and complications.' }
  ];
  perforatorFlapsNode.uemsCompetencies = ['Basic: anatomy of perforators and angiosomes relevant to planning local, regional and distal flaps','Basic: anatomy and classification of local, regional and free flaps; advantages and disadvantages; donor-site considerations; principles of microsurgery','Intermediate: indications for preoperative investigations for specific flaps; interpretation of angiographic abnormalities; postoperative flap monitoring and complications'];
  perforatorFlapsNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, recall: true };
}

// Fat grafting — dedicated learner-facing lesson and Study Room route exist; source status remains source-mapped pending the separate review gate.
const fatGraftingNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Fat grafting');
if (fatGraftingNode) {
  fatGraftingNode.sourceStatus = 'source-mapped';
  fatGraftingNode.objectives = ['Assess indications and donor/recipient sites', 'Explain harvesting, processing and reinjection principles', 'Plan volume, planes and staged sessions', 'Recognise fat necrosis, oil cysts, calcification, infection and embolic complications'];
  fatGraftingNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 107: Fat Grafting', pages: 'pp. 1486–1499', verified: true, note: 'Fat graft biology, harvest, processing, injection, indications and complications.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 107: Fat Grafting', pages: 'pp. 939–946', verified: true, note: 'Fat grafting principles, techniques and complications.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Aesthetic Surgery — Face and Body', pages: 'pp. 25–26', verified: true, note: 'Fat grafting as part of aesthetic facial/body surgery competencies.' }
  ];
  fatGraftingNode.uemsCompetencies = ['Select and perform fat grafting within aesthetic surgery and reconstructive planning', 'Recognise and manage fat-grafting complications'];
  fatGraftingNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}

// Gender affirmation surgery — source mapping for the existing dedicated lesson.
const genderAffirmationNode = curriculumRegistry.find(n => n.domain === 'Aesthetic' && n.topic === 'Gender affirmation surgery');
if (genderAffirmationNode) {
  genderAffirmationNode.sourceStatus = 'source-mapped';
  genderAffirmationNode.objectives = ['Perform patient-centred multidisciplinary assessment', 'Discuss gender-affirming facial, chest and genital procedures', 'Explain procedure-specific anatomy, options and complications', 'Plan informed consent, perioperative care and long-term follow-up'];
  genderAffirmationNode.sources = [
    { sourceId: 'essentials', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 126: Gender Affirmation Surgery', pages: 'pp. 1775–1796', verified: true, note: 'Patient-centred assessment and gender-affirming facial, chest and genital surgery.' },
    { sourceId: 'external-review', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 126: Gender Affirmation Surgery', pages: 'pp. 1126–1137', verified: true, note: 'Gender-affirming surgery assessment and procedure questions.' },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Genitourinary Surgery — Gender Reassignment Surgery', pages: 'pp. 82–83', verified: true, note: 'Gender reassignment surgery competencies.' }
  ];
  genderAffirmationNode.uemsCompetencies = ['Assess and plan gender reassignment surgery within a multidisciplinary pathway', 'Understand procedure-specific surgical options and complications'];
  genderAffirmationNode.contentChecklist = { ...emptyChecklist, coreKnowledge: true, anatomy: true, assessmentAndClassification: true, principlesAndOptions: true, operativePrinciples: true, complications: true, outcomesAndFollowUp: true, recall: true, oralPresentation: true };
}
