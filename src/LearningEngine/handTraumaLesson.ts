import type { PlasticSurgeryLesson } from './lessonSchema';

export const handTraumaLesson: PlasticSurgeryLesson = {
  id: 'hand-trauma-acute-assessment',
  topic: 'Hand trauma',
  world: 'Trauma & Emergency',
  summary: 'An integrated first-contact pathway for acute hand injuries: identify threatened tissue, perform and document a focused examination, select initial investigations, provide safe temporising care and direct the patient to the correct definitive hand injury pathway.',
  objectives: [
    'Identify immediate threats to hand viability and function after trauma.',
    'Take a mechanism-focused history and classify the broad injury pattern.',
    'Perform and document baseline vascular, sensory, motor, tendon, skeletal and skin examinations.',
    'Select appropriate initial imaging and recognise when ultrasound or vascular imaging is needed.',
    'Provide safe initial wound care, immobilisation and referral.',
    'Prioritise open fractures, vascular compromise, compartment syndrome, bites, tendon/nerve injury and amputation.',
    'Coordinate specialist pathways without duplicating definitive fracture, tendon, nerve, infection or replantation techniques.',
    'Present an ordered acute hand trauma plan for an oral examination.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Basic hand examination', 'Hand anatomy and biomechanics', 'Soft-tissue trauma'],
  tags: ['hand trauma', 'acute hand injury', 'hand assessment', 'neurovascular examination', 'open hand injury', 'fight bite', 'hand fracture', 'tendon injury', 'nerve injury', 'replantation'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 55,
  uemsCompetencies: [
    'UEMS 2024 Hand Surgery (pp. 84–95): assess hand and wrist injuries, integrate skin/soft-tissue, fracture, tendon, nerve and vascular findings, and select appropriate initial imaging and management.',
    'UEMS 2024 critical conditions (pp. 151–152): emergency management of complex upper-limb trauma including replantation and revascularisation.',
    'UEMS 2024 PRAS emergency index procedures (p. 152): hand fracture fixation, flexor tendon repair, nerve repair and microsurgical anastomoses.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch71', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 71: Basic Hand Examination', pageRange: 'pp. 975–987', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch71', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 71: Basic Hand Examination', pageRange: 'pp. 633–638', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch85', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 85: Replantation', pageRange: 'pp. 1183–1198', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch85', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 85: Replantation', pageRange: 'pp. 751–758', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch91', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 91: Compartment Syndrome', pageRange: 'pp. 1260–1271', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch95', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 95: Hand Infections', pageRange: 'pp. 1316–1336', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-hand', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery', pageRange: 'pp. 84–95', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-critical-conditions', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Critical conditions and emergency index procedures', pageRange: 'pp. 151–152', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'ht-first-priorities',
      title: '1. First priorities: is the hand or digit threatened?',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'After the whole-patient trauma survey, establish whether the hand or a digit is immediately threatened. Look for uncontrolled haemorrhage, arterial insufficiency, compartment syndrome, an open fracture, gross contamination, severe crush injury, threatened skin, infection after a bite and complete or partial amputation. Control bleeding, document perfusion and neurological function, protect the wound and obtain urgent senior hand-surgery input when viability or function is at risk. The first-contact lesson is about prioritisation; detailed operative techniques belong in the dedicated injury modules.',
      bullets: [
        'Control life-threatening bleeding and complete the primary survey first.',
        'Identify ischaemia, compartment syndrome, open fracture, severe contamination and threatened skin.',
        'Recognise tendon, nerve, joint and skeletal injuries that need timely specialist care.',
        'Record the time of injury and any period of ischaemia.',
        'Escalate immediately when the hand or digit is threatened.'
      ]
    ,
 checkpoint: { question: "A patient has a hand injury with active bleeding and a pale, cool digit. What are your first priorities?", expectedAnswer: "Control haemorrhage, complete the trauma assessment, assess threatened perfusion and activate urgent hand/vascular surgical pathways.", explanation: "Life threats come first, then limb-threatening vascular injury." },
 },
    {
      id: 'ht-mechanism',
      title: '2. Mechanism and focused history',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Clarify the exact mechanism: sharp laceration, crush, avulsion, twisting, high-pressure injection, bite, burn, machinery injury or amputation. Ask about time, contamination, work and dominant hand, protective equipment, tetanus status, allergies, anticoagulants, comorbidities and previous hand function. A small wound can hide deep tendon, nerve, joint or arterial injury. A wound over the metacarpophalangeal joint after a clenched-fist impact must be treated as a possible human bite until proven otherwise.',
      bullets: [
        'Record dominant hand, occupation, function and patient priorities.',
        'Ask about mechanism, energy, contamination, time and first aid.',
        'Clarify bite mechanism and whether the hand was clenched at impact.',
        'Ask about numbness, weakness, coldness, colour change and loss of movement.',
        'A small skin wound does not exclude a major deep injury.'
      ]
    ,
 checkpoint: { question: "Which details of the injury mechanism should be clarified in hand trauma?", expectedAnswer: "Sharp, crush, avulsion, twisting, injection, bite, burn, machinery or amputation mechanism; time, contamination, work context and hand dominance.", explanation: "Mechanism predicts deep injury and helps select the correct specialist pathway." },
 },
    {
      id: 'ht-examination',
      title: '3. Focused examination before anaesthesia',
      kind: 'clinical-application',
      estimatedMinutes: 8,
      content: 'Inspect the entire hand and compare with the opposite side. Document skin loss, contamination, swelling, deformity, rotation, resting posture, nail injury and wound location. Before local anaesthetic or regional block, record sensation in named nerve territories and test relevant motor function. Assess capillary refill, colour, temperature, pulses and Doppler signals when indicated. Test each relevant flexor and extensor tendon separately, then examine joints, stability and skeletal alignment. Repeat the examination after reduction, splinting or vascular intervention. Use the Basic Hand Examination lesson for the full systematic examination and named clinical tests.',
      bullets: [
        'Document skin, wound, swelling, deformity, rotation and nail complex.',
        'Record median, ulnar and radial sensory territories before anaesthesia.',
        'Test relevant motor function and isolate flexor and extensor tendon actions.',
        'Assess perfusion and compare with the opposite hand.',
        'Examine skeletal alignment, rotation, joint stability and pain.',
        'Repeat and document findings after every intervention.'
      ]
    ,
 checkpoint: { question: "What should be examined and documented before local anaesthetic in hand trauma?", expectedAnswer: "Wound and deformity, rotation, tendon function, joint stability, sensory territories, perfusion, pulses/capillary refill and associated injuries.", explanation: "Record baseline motor and sensory function before infiltration." },
 },
    {
      id: 'ht-investigations',
      title: '4. Initial investigations and imaging',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Choose investigations to answer a specific clinical question. Obtain appropriate radiographs when fracture, dislocation, foreign body or joint penetration is suspected; include views that show the injured region and adjacent joints. Ultrasound can help assess selected tendon injuries when examination is uncertain, but it must not delay exploration when an open injury clearly requires surgery. Suspected arterial injury is assessed clinically first; CTA or other vascular imaging is selected for stable equivocal cases according to the Vascular Injury pathway. Do not order imaging simply to replace a careful examination.',
      table: {
        headers: ['Investigation', 'When it helps', 'Caution'],
        rows: [
          ['Plain radiographs', 'Suspected fracture, dislocation, foreign body or joint involvement', 'Obtain appropriate views and include adjacent joints when needed'],
          ['Ultrasound', 'Selected tendon or soft-tissue questions when examination is uncertain', 'Operator dependent; do not delay urgent exploration'],
          ['CT', 'Complex fracture pattern or articular detail when it changes planning', 'Use selectively'],
          ['CTA / vascular imaging', 'Stable patient with equivocal suspected arterial injury', 'Hard signs or threatened perfusion require urgent management, not delayed imaging']
        ]
      },
      bullets: [
        'Image the suspected injury, not every hand by default.',
        'Radiographs are first-line for most suspected fractures and dislocations.',
        'Use ultrasound selectively for tendon or soft-tissue questions.',
        'Follow the Vascular Injury lesson for suspected arterial trauma.'
      ]
    ,
 checkpoint: { question: "When are radiographs indicated in hand trauma?", expectedAnswer: "When fracture, dislocation, foreign body or joint penetration is suspected; obtain appropriate views including the injured digit and adjacent joints.", explanation: "Choose imaging to answer a clinical question; normal radiographs do not exclude tendon, nerve or vascular injury." },
 },
    {
      id: 'ht-initial-care',
      title: '5. Safe initial care and temporising management',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Provide analgesia, control bleeding, remove gross surface contamination and irrigate wounds appropriately. Cover exposed structures with a clean non-adherent dressing, elevate the hand and immobilise unstable injuries in a safe position. Give antimicrobial prophylaxis when indicated for open fractures, bites or gross contamination according to local protocols. Check tetanus status and arrange prophylaxis according to current local guidance. Do not perform blind deep clamping, close a contaminated bite wound routinely, or sacrifice viable tissue to create a neat wound. Document the plan and timing of reassessment.',
      bullets: [
        'Control haemorrhage and provide adequate analgesia.',
        'Irrigate and cover the wound; avoid blind exploration or clamping.',
        'Immobilise fractures and unstable injuries after documenting neurovascular status.',
        'Use antibiotics according to injury pattern and local protocols.',
        'Assess tetanus status and follow current local prophylaxis guidance.',
        'Arrange urgent reassessment for evolving swelling, perfusion or infection.'
      ]
    ,
 checkpoint: { question: "What are the safe initial-care principles for a complex hand wound?", expectedAnswer: "Provide analgesia, control bleeding, remove gross contamination, irrigate appropriately, cover exposed structures with a clean non-adherent dressing, elevate and splint as needed.", explanation: "Avoid repeated probing or unnecessary exposure; document findings and arrange definitive care." },
 },
    {
      id: 'ht-triage-pathways',
      title: '6. Match the injury to the correct specialist pathway',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'Once the immediate threats are identified, classify the dominant injury and use the dedicated pathway for definitive teaching. Fractures require assessment of rotation, shortening, articular involvement and stability. Tendon injuries require isolated testing and timely repair planning. Nerve injuries require baseline motor and sensory mapping. Vascular injuries require urgent perfusion assessment and revascularisation planning. Fingertip injuries require pulp, nail-bed and bone assessment. Complete amputation requires preservation and urgent replantation-centre discussion. Bites and deep infections require early infection assessment and often operative management. These specialist lessons contain the detailed classifications and procedures; this module teaches safe triage and coordination.',
      bullets: [
        'Fracture or dislocation: use the relevant carpal, distal radius or metacarpal/phalangeal fracture lesson.',
        'Tendon injury: use Flexor Tendon Injuries or Extensor Tendon Injuries.',
        'Nerve deficit: use Peripheral Nerve Injuries.',
        'Arterial compromise: use Vascular Injury.',
        'Fingertip or nail-bed injury: use Fingertip and Nail-bed Injuries.',
        'Complete amputation: use Replantation and Hand/Finger Amputations.',
        'Bite or deep infection: use Hand Infections.'
      ]
    ,
 checkpoint: { question: "How should the dominant injury pattern guide referral in hand trauma?", expectedAnswer: "Fractures to hand fracture care; tendon, nerve or vascular injury to the relevant specialist pathway; infection, bites, amputation or complex coverage to urgent hand surgery.", explanation: "Use the dedicated pathway and avoid treating a complex injury as a simple laceration." },
 },
    {
      id: 'ht-special-situations',
      title: '7. High-risk patterns that must not be missed',
      kind: 'pitfall',
      estimatedMinutes: 6,
      content: 'Some injuries look deceptively minor. A dorsal metacarpophalangeal wound after a clenched-fist impact may penetrate the joint and extensor mechanism. A small volar laceration can divide a flexor tendon, digital nerve or artery. A crush injury may have evolving muscle damage, swelling and compartment syndrome. A partial amputation may retain a skin bridge but have critical vascular compromise. High-pressure injection injuries can cause extensive deep tissue damage despite a tiny entry wound. Reassess when symptoms or examination findings evolve and obtain early specialist input.',
      bullets: [
        'Fight bite: treat as a potentially deep contaminated joint/tendon injury.',
        'Small volar wound: assess flexor tendons, digital nerves and arteries.',
        'Crush injury: monitor for evolving swelling, necrosis and compartment syndrome.',
        'Partial amputation: assess perfusion and consider revascularisation.',
        'High-pressure injection: urgent surgical assessment despite a small skin mark.'
      ]
    ,
 checkpoint: { question: "A patient has a small dorsal MCP wound after punching another person's teeth. Why is this high risk?", expectedAnswer: "It may be a clenched-fist human bite with joint penetration and extensor tendon injury; assess infection risk and involve hand surgery urgently.", explanation: "The wound may look small but can inoculate the MCP joint and deep structures." },
 },
    {
      id: 'ht-referral',
      title: '8. Referral, sequencing and documentation',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Communicate the mechanism, time, contamination, hand dominance, perfusion, sensory and motor findings, imaging, wound status and treatment already given. Discuss urgent transfer when microsurgery, vascular repair, complex reconstruction or paediatric expertise is required. Coordinate orthopaedic, plastic, vascular and hand therapy input. Record why the patient needs immediate surgery, urgent review or planned follow-up. Give clear safety-net instructions for increasing pain, swelling, colour change, numbness, fever or loss of movement.',
      bullets: [
        'Provide a concise structured handover with the pre-anaesthetic examination.',
        'State whether perfusion, tendon, nerve, joint or skin viability is threatened.',
        'Coordinate transfer when specialist microsurgery or vascular care is required.',
        'Document the rationale for timing and sequence of treatment.',
        'Arrange rehabilitation and clear return precautions.'
      ]
    ,
 checkpoint: { question: "What information should be included when referring a complex hand injury?", expectedAnswer: "Mechanism, time, contamination, hand dominance, perfusion, sensory and motor findings, imaging, wound status, treatment given and suspected associated injuries.", explanation: "Urgent transfer is required when perfusion, compartment status or critical structures are threatened." },
 },
    {
      id: 'ht-board',
      title: '9. A structured oral-board answer',
      kind: 'recall',
      estimatedMinutes: 5,
      content: 'Start with whole-patient safety and control of bleeding. Describe the mechanism and dominant hand. Present the wound, skeletal alignment, tendon function, sensory map and vascular status before anaesthesia. State the initial imaging and whether there is an open fracture, bite, vascular compromise, compartment syndrome or amputation. Explain your temporising care and which specialist pathway is required. Finish with referral, timing, rehabilitation and documentation.',
      bullets: [
        'Patient first; hand viability second.',
        'Mechanism and wound pattern.',
        'Pre-anaesthetic tendon, nerve and vascular examination.',
        'Targeted imaging and identification of time-critical injuries.',
        'Safe wound care, immobilisation and referral.',
        'Link to the definitive injury-specific lesson.'
      ]
    ,
 checkpoint: { question: "How should you structure an oral-board answer for acute hand trauma?", expectedAnswer: "Start with whole-patient safety and haemorrhage control, describe mechanism and dominant hand, present wound and skeletal/tendon/nerve/vascular findings, choose investigations and outline initial care and specialist pathway.", explanation: "A structured answer demonstrates safe assessment and correct prioritisation." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'ht-q01', type: 'single-best-answer',
      prompt: 'A patient presents after a hand laceration with a pale, cool finger and delayed capillary refill. What is the priority?',
      options: ['Close the skin immediately', 'Urgent vascular assessment and management of threatened perfusion', 'Arrange routine outpatient review', 'Test grip strength only', 'Begin scar massage'],
      correctIndex: 1,
      answer: 'Urgent vascular assessment and management of threatened perfusion',
      explanation: 'A pale, cool digit with delayed refill indicates possible ischaemia. Perfusion is time-critical and requires urgent assessment before routine wound closure.',
      sourceTopic: 'Initial priorities', weakPointTags: ['hand-trauma','vascular-threat'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch71'
    },
    {
      id: 'ht-q02', type: 'single-best-answer',
      prompt: 'Before infiltrating local anaesthetic into a volar finger wound, which examination is essential?',
      options: ['Baseline sensory and motor examination of the affected digit', 'Only grip strength', 'Only wrist range of motion', 'Only nail colour', 'Only the contralateral hand examination'],
      correctIndex: 0,
      answer: 'Baseline sensory and motor examination of the affected digit',
      explanation: 'Local anaesthetic can obscure the baseline sensory examination and alter motor testing. Record nerve and tendon function before infiltration.',
      sourceTopic: 'Focused examination', weakPointTags: ['pre-anaesthetic-examination','nerve-injury'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch71'
    },
    {
      id: 'ht-q03', type: 'single-best-answer',
      prompt: 'A patient has a dorsal wound over the metacarpophalangeal joint after punching another person. What should you assume until proven otherwise?',
      options: ['A superficial abrasion only', 'A possible fight bite with joint or extensor mechanism penetration', 'A closed metacarpal fracture only', 'An uncomplicated skin avulsion', 'A chronic inflammatory arthritis'],
      correctIndex: 1,
      answer: 'A possible fight bite with joint or extensor mechanism penetration',
      explanation: 'The skin may move relative to the deeper structures when the fist is opened. A small wound can conceal joint and tendon contamination and needs urgent specialist assessment.',
      sourceTopic: 'High-risk wound patterns', weakPointTags: ['fight-bite','hand-infection'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch95'
    },
    {
      id: 'ht-q04', type: 'single-best-answer',
      prompt: 'Which imaging is usually the initial investigation when a hand fracture or dislocation is suspected?',
      options: ['MRI in every case', 'Appropriate plain radiographs', 'Nerve conduction studies', 'Ultrasound only', 'Bone scan'],
      correctIndex: 1,
      answer: 'Appropriate plain radiographs',
      explanation: 'Radiographs establish fracture alignment and joint congruity. Advanced imaging is selected when it answers a specific unresolved question.',
      sourceTopic: 'Initial imaging', weakPointTags: ['hand-imaging','radiographs'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch71'
    },
    {
      id: 'ht-q05', type: 'single-best-answer',
      prompt: 'A patient has a tiny puncture wound after a high-pressure injection injury. Why is this urgent?',
      options: ['The wound is too small to require treatment', 'The injected material can spread deeply and cause extensive tissue injury', 'It is always a simple foreign-body reaction', 'The skin will close without complications', 'Only the nail bed can be affected'],
      correctIndex: 1,
      answer: 'The injected material can spread deeply and cause extensive tissue injury',
      explanation: 'High-pressure injection can track along tissue planes and cause severe deep damage despite a small entry wound. Early surgical assessment is essential.',
      sourceTopic: 'High-risk mechanisms', weakPointTags: ['high-pressure-injection','hand-trauma'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch71'
    },
    {
      id: 'ht-q06', type: 'single-best-answer',
      prompt: 'A finger is completely amputated. What is the most appropriate initial action for the amputated part?',
      options: ['Place it directly on ice', 'Wrap it in moist sterile gauze, seal it in a bag and cool the bag without direct ice contact', 'Leave it exposed at room temperature', 'Immerse it directly in antiseptic solution', 'Discard it if the patient is stable'],
      correctIndex: 1,
      answer: 'Wrap it in moist sterile gauze, seal it in a bag and cool the bag without direct ice contact',
      explanation: 'Appropriate preservation reduces tissue damage while the patient is transferred for replantation assessment. Direct ice or immersion can damage the part.',
      sourceTopic: 'Amputation and transfer', weakPointTags: ['replantation','amputated-part-preservation'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch85'
    },
    {
      id: 'ht-q07', type: 'single-best-answer',
      prompt: 'A volar finger laceration causes loss of active DIP flexion. Which structure should be specifically assessed?',
      options: ['Extensor digitorum communis', 'Flexor digitorum profundus', 'First dorsal interosseous', 'Abductor digiti minimi', 'Palmaris brevis'],
      correctIndex: 1,
      answer: 'Flexor digitorum profundus',
      explanation: 'FDP inserts into the distal phalanx and is responsible for active DIP flexion. Test it in isolation and assess associated digital nerve and artery injury.',
      sourceTopic: 'Tendon assessment', weakPointTags: ['flexor-tendon','fdp'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch71'
    },
    {
      id: 'ht-q08', type: 'single-best-answer',
      prompt: 'A crush injury is followed by increasing pain, tense swelling and pain on passive stretch. What must be urgently assessed?',
      options: ['Trigger finger', 'Compartment syndrome', 'Dupuytren disease', 'Carpal tunnel syndrome', 'Mallet finger'],
      correctIndex: 1,
      answer: 'Compartment syndrome',
      explanation: 'Progressive pain, tense swelling and pain on passive stretch are concerning for raised compartment pressure. Urgent assessment and treatment are required.',
      sourceTopic: 'High-risk injury patterns', weakPointTags: ['compartment-syndrome','crush-injury'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch91'
    },
    {
      id: 'ht-q09', type: 'single-best-answer',
      prompt: 'A patient has an open hand fracture with exposed bone and contaminated soft tissue. Which approach is most appropriate?',
      options: ['Close the wound tightly in the emergency department', 'Coordinate early antibiotics, debridement, stabilisation and soft-tissue planning with the hand/orthoplastic team', 'Treat with a removable splint only', 'Delay all assessment until swelling resolves', 'Ignore contamination if the fracture is stable'],
      correctIndex: 1,
      answer: 'Coordinate early antibiotics, debridement, stabilisation and soft-tissue planning with the hand/orthoplastic team',
      explanation: 'Open fractures require coordinated management of contamination, bone stability, vascularity and durable soft-tissue cover. The exact sequence depends on physiology and injury pattern.',
      sourceTopic: 'Open hand injury', weakPointTags: ['open-fracture','orthoplastic-care'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-hand'
    },
    {
      id: 'ht-q10', type: 'single-best-answer',
      prompt: 'A patient has a complete finger amputation and a potentially replantable part. What is the next step after initial preservation and assessment?',
      options: ['Perform revision amputation without discussion', 'Contact a replantation-capable hand microsurgical team urgently', 'Delay referral until the next clinic', 'Discard the amputated part', 'Apply a tourniquet to the amputated part'],
      correctIndex: 1,
      answer: 'Contact a replantation-capable hand microsurgical team urgently',
      explanation: 'Replantation suitability depends on the patient, level, mechanism, ischaemia and expected function. Early specialist discussion avoids losing a time-sensitive option.',
      sourceTopic: 'Replantation triage', weakPointTags: ['replantation','urgent-referral'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-critical-conditions'
    }
  ],
  oralChallenge: 'A patient arrives after a high-energy hand injury with a dorsal MCP wound, an open metacarpal fracture, reduced sensation and a pale digit. Present your priorities, focused examination before anaesthesia, imaging, initial wound care, urgent referrals and the sequence of definitive specialist pathways. Explain which findings make the hand immediately threatened.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
