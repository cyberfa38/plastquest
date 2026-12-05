import type { PlasticSurgeryLesson } from './lessonSchema';

export const tetanusRabiesLesson: PlasticSurgeryLesson = {
  id: 'tetanus-rabies-exposure-considerations',
  topic: 'Tetanus and rabies considerations',
  world: 'Trauma & Emergency',
  summary: 'A concise exposure-based pathway for tetanus and rabies risk assessment after traumatic wounds and mammalian bites, with safe immediate actions and referral to current local public-health protocols.',
  objectives: [
    'Classify wounds by tetanus risk and obtain a reliable immunisation history.',
    'Recognise when tetanus vaccine and tetanus immunoglobulin assessment is required.',
    'Assess potential rabies exposure using animal species, health, availability for observation/testing and local epidemiology.',
    'Initiate immediate wound cleansing and arrange urgent public-health assessment when rabies exposure is possible.',
    'Distinguish tetanus prophylaxis from rabies post-exposure prophylaxis.',
    'Avoid outdated or universal vaccine schedules and use current local guidance.',
    'Coordinate bite-wound infection care with the dedicated soft-tissue and hand-infection pathways.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Hand infections', 'Facial soft-tissue trauma'],
  tags: ['tetanus prophylaxis', 'tetanus immunoglobulin', 'rabies exposure', 'rabies post-exposure prophylaxis', 'animal bites', 'wound contamination', 'public health'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 35,
  uemsCompetencies: [
    'No standalone tetanus or rabies prophylaxis competency is specified in the cited UEMS PRAS curriculum. This topic supports safe acute wound assessment, contamination-risk evaluation, infection prevention and appropriate referral within trauma care.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch34', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Tetanus and Rabies', pageRange: 'pp. 431–434', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch95', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 95: Hand Infections — Human and Animal Bites', pageRange: 'pp. 1326–1327', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch34', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Tetanus and Bite Wounds', pageRange: 'pp. 306–307', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'tr-first-actions',
      title: '1. Separate wound treatment from prophylaxis decisions',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'Tetanus and rabies are different preventable infections and require separate risk assessments. First stabilise the patient and manage the wound: control bleeding, irrigate, remove gross contamination and identify deep injury. Then assess tetanus immunisation and the possibility of rabies exposure. Antibiotics used for wound infection do not replace tetanus or rabies prophylaxis. Do not delay urgent wound cleansing or public-health assessment while waiting for a complete history.',
      bullets: [
        'Treat life-threatening injuries and control bleeding first.',
        'Clean the wound promptly and assess depth, contamination and tissue damage.',
        'Tetanus risk depends on wound type and immunisation history.',
        'Rabies risk depends on the exposure, animal and local epidemiology.',
        'Antibiotics do not replace tetanus vaccine, tetanus immunoglobulin or rabies PEP.'
      ]
    ,
 checkpoint: { question: "A patient presents with a contaminated bite wound. What must be done before deciding on tetanus or rabies prophylaxis?", expectedAnswer: "Stabilise the patient, control bleeding, irrigate and assess the wound and associated tendon, nerve, joint or vascular injury.", explanation: "Prophylaxis decisions are separate from definitive wound assessment and treatment." },
 },
    {
      id: 'tr-tetanus-risk',
      title: '2. Tetanus: classify the wound and check immunisation history',
      kind: 'algorithm',
      estimatedMinutes: 5,
      content: 'Tetanus risk is higher with puncture wounds, crush injuries, burns, devitalised tissue, gross contamination, soil or saliva contamination and delayed presentation. A clean minor wound has a different risk profile from a dirty or major wound. Ask about the primary immunisation series, the number of previous doses if known, the date of the most recent booster and any immunodeficiency. If the history is uncertain, treat it as unknown and follow the current local protocol. Do not use wound appearance alone to decide whether prophylaxis is needed.',
      bullets: [
        'Classify the wound as clean/minor or dirty/major using current guidance.',
        'High-risk features include puncture, crush, burn, devitalised tissue, soil, saliva and gross contamination.',
        'Establish whether the primary vaccine series is complete.',
        'Record the date of the last booster and any immunodeficiency.',
        'Unknown or incomplete history requires protocol-based assessment.'
      ]
    ,
 checkpoint: { question: "Which wound features increase tetanus risk?", expectedAnswer: "Puncture, crush, burns, devitalised tissue, gross contamination, soil or saliva contamination and delayed presentation.", explanation: "A clean minor wound has a different prophylaxis pathway from a dirty or major wound." },
 },
    {
      id: 'tr-tetanus-prophylaxis',
      title: '3. Tetanus prophylaxis: vaccine and immunoglobulin decisions',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'The need for a tetanus-containing vaccine and tetanus immunoglobulin depends on the wound category and the patient immunisation history. Patients with an incomplete or unknown primary series may need both active immunisation and passive protection, particularly after a dirty or major wound. Patients with a complete series may still require a booster depending on the wound type and time since the last dose. Use the current national or local immunisation schedule for the exact product, interval and dose. Older textbook tables and historical schedules must not be copied as current prescribing instructions.',
      bullets: [
        'Use wound category and immunisation history together.',
        'Consider tetanus immunoglobulin when indicated by current guidance, especially for dirty/major wounds with incomplete or unknown immunisation.',
        'A booster is not required for every wound or every patient.',
        'Check immunodeficiency and other special circumstances.',
        'Confirm exact vaccine and immunoglobulin schedule in current local guidance.'
      ]
    ,
 checkpoint: { question: "What determines whether a patient needs a tetanus-containing vaccine and tetanus immunoglobulin?", expectedAnswer: "The wound category and the patient's documented immunisation history, including completion and timing of previous doses.", explanation: "Follow current local/national guidance; do not use one schedule for every wound." },
 },
    {
      id: 'tr-rabies-exposure',
      title: '4. Rabies: assess the exposure, animal and location',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Rabies exposure assessment depends on the animal species, the animal clinical condition and vaccination status, the type and site of contact, whether saliva reached broken skin or mucosa, and whether the animal can be observed or tested. Local rabies epidemiology is essential. Bites from wildlife or bats, an animal behaving abnormally, an animal that cannot be located, or an exposure in an endemic area may require urgent post-exposure prophylaxis assessment. A healthy domestic animal may be eligible for observation under public-health direction, but the observation rules and decision to defer prophylaxis are jurisdiction-specific. Contact the relevant public-health authority promptly.',
      bullets: [
        'Record species, animal behaviour, vaccination status and ownership.',
        'Establish whether the exposure involved a bite, scratch, broken skin or mucosal contact with saliva.',
        'Record the exposure site, depth and number of wounds.',
        'Consider local rabies epidemiology and whether the animal can be observed or tested.',
        'Wildlife and bat exposures require urgent specialist/public-health assessment.',
        'Do not make a universal decision based only on whether the bite was provoked.'
      ]
    ,
 checkpoint: { question: "Which factors determine whether an animal exposure requires rabies post-exposure prophylaxis?", expectedAnswer: "Animal species and condition, vaccination status, local rabies epidemiology, type and site of contact and whether saliva reached broken skin or mucosa.", explanation: "Contact without a relevant exposure may not require PEP; consult public-health guidance." },
 },
    {
      id: 'tr-rabies-first-aid',
      title: '5. Immediate wound care and rabies PEP pathway',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Immediately wash and irrigate a potential rabies exposure thoroughly with soap and running water. Remove visible contamination and assess for associated tendon, nerve, joint, vascular and skeletal injury. Arrange urgent public-health or infectious-disease assessment to decide whether rabies vaccine and rabies immunoglobulin are indicated. The decision and schedule depend on the exposure category, previous rabies vaccination, local epidemiology and national protocol. Do not reproduce a fixed vaccine schedule from an older textbook or delay a high-risk exposure assessment while waiting for routine wound follow-up.',
      bullets: [
        'Wash and irrigate the exposure wound immediately with soap and running water.',
        'Assess deep injury and provide appropriate surgical wound care.',
        'Contact public health or infectious disease urgently when exposure is possible.',
        'Rabies vaccine and immunoglobulin are selected according to exposure and prior vaccination status.',
        'Use current local guidance for product, timing, dose and administration site.'
      ]
    ,
 checkpoint: { question: "What is the immediate first-aid step after a possible rabies exposure?", expectedAnswer: "Wash and irrigate the wound thoroughly with soap and running water, remove visible contamination and seek urgent public-health assessment for PEP.", explanation: "Wound washing is time-critical and does not replace indicated vaccine or immunoglobulin." },
 },
    {
      id: 'tr-special-populations',
      title: '6. Special situations and documentation',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'Document the exposure details, wound classification, immunisation history, animal information, public-health advice and prophylaxis plan. Seek specialist advice for immunocompromised patients, children, multiple or deep wounds, exposures involving the head, neck or hands, and situations where the animal cannot be observed or tested. Tetanus and rabies decisions should be recorded separately. Arrange completion of any vaccine course and ensure the patient knows where and when to return.',
      bullets: [
        'Document tetanus and rabies decisions separately.',
        'Record the animal species, location, behaviour, vaccination status and observation/testing plan.',
        'Seek specialist advice for immunocompromised patients and severe or multiple exposures.',
        'Arrange follow-up to complete the locally recommended course.',
        'Provide clear return instructions and ensure the public-health plan is communicated.'
      ]
    ,
 checkpoint: { question: "Which patients need specialist advice when planning tetanus or rabies prophylaxis?", expectedAnswer: "Immunocompromised patients, incomplete or uncertain vaccination histories, severe exposures, high-risk anatomical sites and exposures involving uncertain animal status.", explanation: "Document public-health advice and the exact prophylaxis plan." },
 },
    {
      id: 'tr-integrated-pathway',
      title: '7. Link prophylaxis to the correct wound-care pathway',
      kind: 'recall',
      estimatedMinutes: 4,
      content: 'Prophylaxis does not replace surgical assessment of a bite wound. Human bites to the hand may involve the extensor mechanism or joint and require the Hand Infections pathway. Facial bites require careful assessment of the facial nerve, parotid duct, lacrimal system and tissue loss and belong in Facial Soft-Tissue Trauma. General contaminated extremity wounds follow Soft-Tissue Trauma. The prophylaxis lesson supplies the separate tetanus and rabies decision framework without repeating antibiotic selection or operative debridement.',
      bullets: [
        'Hand bite or fight bite: use Hand Infections.',
        'Facial bite: use Facial Soft-Tissue Trauma.',
        'Other extremity wound: use Soft-Tissue Trauma.',
        'Tetanus and rabies decisions remain separate from antibiotic and surgical wound management.'
      ]
    ,
 checkpoint: { question: "Why does prophylaxis not replace surgical assessment of a bite wound?", expectedAnswer: "A bite may penetrate tendon, joint, nerve or vascular structures and cause deep infection despite prophylaxis.", explanation: "Use the appropriate hand-infection or facial-trauma pathway and arrange surgical review when indicated." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'tr-q01', type: 'single-best-answer',
      prompt: 'A patient presents with a contaminated crush wound. Which information is essential before deciding on tetanus prophylaxis?',
      options: ['Only the wound length', 'Wound category and tetanus immunisation history', 'Only the patient age', 'Only the time of injury', 'Only whether antibiotics have been started'],
      correctIndex: 1,
      answer: 'Wound category and tetanus immunisation history',
      explanation: 'Tetanus prophylaxis depends on both wound risk and the patient primary immunisation and booster history. Contamination alone does not mean every patient needs the same intervention.',
      sourceTopic: 'Tetanus risk assessment', weakPointTags: ['tetanus','wound-classification'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'tr-q02', type: 'single-best-answer',
      prompt: 'A patient has a dirty puncture wound and an unknown primary tetanus immunisation history. What is the safest next step?',
      options: ['No prophylaxis is required', 'Follow current guidance for both active immunisation and tetanus immunoglobulin assessment', 'Give antibiotics only', 'Wait until signs of tetanus develop', 'Give a booster only without checking the wound category'],
      correctIndex: 1,
      answer: 'Follow current guidance for both active immunisation and tetanus immunoglobulin assessment',
      explanation: 'An unknown or incomplete primary series with a dirty/major wound may require vaccine and passive immunisation. The exact product and schedule must follow current local guidance.',
      sourceTopic: 'Tetanus prophylaxis', weakPointTags: ['tetanus-vaccine','tetanus-immunoglobulin'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'tr-q03', type: 'single-best-answer',
      prompt: 'Which statement about tetanus prophylaxis is correct?',
      options: ['Every contaminated wound requires tetanus immunoglobulin', 'Antibiotics prevent tetanus in an incompletely immunised patient', 'The decision depends on wound category and immunisation history', 'All patients need a booster after every bite', 'A clean minor wound and a crush wound have identical risk'],
      correctIndex: 2,
      answer: 'The decision depends on wound category and immunisation history',
      explanation: 'The wound and vaccination history are considered together. Neither contamination nor bite mechanism alone determines the same prophylaxis for every patient.',
      sourceTopic: 'Tetanus decision', weakPointTags: ['tetanus','prophylaxis'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch34'
    },
    {
      id: 'tr-q04', type: 'single-best-answer',
      prompt: 'A patient is bitten by a wild mammal in an area where rabies is present. The animal cannot be located. What is the most appropriate action?',
      options: ['Wait for symptoms before acting', 'Arrange urgent public-health assessment for rabies PEP', 'Give antibiotics only', 'Assume the wound is safe if small', 'Defer assessment until routine clinic review'],
      correctIndex: 1,
      answer: 'Arrange urgent public-health assessment for rabies PEP',
      explanation: 'A potentially rabid wild animal that cannot be observed or tested is a high-risk exposure. Public-health assessment is urgent and determines vaccine and immunoglobulin need.',
      sourceTopic: 'Rabies exposure', weakPointTags: ['rabies','wildlife-exposure'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'tr-q05', type: 'single-best-answer',
      prompt: 'What is the immediate first-aid action after a possible rabies exposure?',
      options: ['Close the wound tightly', 'Wash and irrigate the wound thoroughly with soap and running water', 'Apply a pressure dressing without cleaning', 'Wait for animal test results before cleaning', 'Apply topical steroid cream'],
      correctIndex: 1,
      answer: 'Wash and irrigate the wound thoroughly with soap and running water',
      explanation: 'Immediate cleansing reduces viral contamination at the exposure site and should not be delayed while arranging public-health assessment.',
      sourceTopic: 'Rabies first aid', weakPointTags: ['rabies','wound-irrigation'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'tr-q06', type: 'single-best-answer',
      prompt: 'A healthy domestic dog bites a patient. Which factor is most important in deciding whether rabies prophylaxis can be deferred?',
      options: ['Whether the bite was provoked', 'Whether the animal can be assessed, observed or tested under local public-health guidance', 'The wound length alone', 'Whether the patient has started antibiotics', 'Whether the patient has a tetanus booster'],
      correctIndex: 1,
      answer: 'Whether the animal can be assessed, observed or tested under local public-health guidance',
      explanation: 'Animal observation and testing rules vary by jurisdiction and local epidemiology. The decision should be made with public-health authorities rather than by a universal rule.',
      sourceTopic: 'Animal observation', weakPointTags: ['rabies','animal-observation'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'tr-q07', type: 'single-best-answer',
      prompt: 'Which statement best distinguishes tetanus prophylaxis from rabies PEP?',
      options: ['They use the same vaccine', 'They are separate decisions based on different exposure and immunisation factors', 'Antibiotics replace both', 'Rabies PEP is needed for all mammalian bites', 'Tetanus prophylaxis is never needed after bites'],
      correctIndex: 1,
      answer: 'They are separate decisions based on different exposure and immunisation factors',
      explanation: 'Tetanus risk depends on wound category and immunisation history. Rabies risk depends on animal species, exposure, geography and the availability of observation or testing.',
      sourceTopic: 'Integrated prophylaxis', weakPointTags: ['tetanus','rabies'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch95'
    },
    {
      id: 'tr-q08', type: 'single-best-answer',
      prompt: 'A patient is bitten by a bat and reports no obvious skin wound. What is the safest approach?',
      options: ['Dismiss the exposure because there is no visible wound', 'Arrange urgent public-health assessment because small or unnoticed exposures may still be relevant', 'Give tetanus vaccine only', 'Wait for neurological symptoms', 'Prescribe oral antibiotics and discharge'],
      correctIndex: 1,
      answer: 'Arrange urgent public-health assessment because small or unnoticed exposures may still be relevant',
      explanation: 'Bat exposures require careful risk assessment because bites can be small or unnoticed. Public-health authorities determine whether PEP is indicated.',
      sourceTopic: 'High-risk exposure', weakPointTags: ['rabies','bat-exposure'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    }
  ],
  oralChallenge: 'A patient presents after a deep contaminated dog bite to the hand. The animal is available but its vaccination history is uncertain. The patient cannot recall previous tetanus immunisations. Present your immediate wound care, tetanus risk assessment, rabies exposure assessment, public-health consultation and coordination with the Hand Infections pathway. Explain why you would not use an old fixed prophylaxis schedule.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
