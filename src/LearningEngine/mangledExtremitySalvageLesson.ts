import type { PlasticSurgeryLesson } from './lessonSchema';

export const mangledExtremitySalvageLesson: PlasticSurgeryLesson = {
  id: 'mangled-extremity-salvage-decisions',
  topic: 'Mangled extremity and salvage decisions',
  world: 'Trauma & Emergency',
  summary: 'A structured, patient-centred approach to deciding whether to pursue limb salvage or amputation after severe lower-extremity trauma, including functional prognosis, multidisciplinary judgement and shared decision-making.',
  objectives: [
    'Recognise the immediate threats and define the extent of a mangled lower limb injury.',
    'Assess the patient, limb, vascular status, neurological function, bone, soft tissue and associated injuries.',
    'Interpret limb injury severity scores without using them as a sole indication for amputation.',
    'Compare the likely functional pathway after limb salvage and amputation.',
    'Identify factors that may favour salvage, primary amputation or staged reassessment.',
    'Discuss patient goals, rehabilitation, social context and shared decision-making.',
    'Describe principles of amputation level selection, residual-limb reconstruction and spare-parts surgery.',
    'Recognise failed salvage and indications for secondary amputation.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Open fractures and orthoplastic care', 'Vascular injury', 'Compartment syndrome', 'Lower-limb anatomy'],
  tags: ['mangled extremity', 'limb salvage', 'amputation', 'MESS', 'shared decision-making', 'lower limb trauma', 'spare parts'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 65,
  uemsCompetencies: [
    'UEMS 2024 Lower Limb (pp. 110–114): assessment and management of complex lower-limb trauma, vascular and soft-tissue injury, multidisciplinary planning and reconstructive options.',
    'UEMS 2024 Lower Limb (pp. 116–118): advanced management of limb salvage or amputation following flap failure, complex reconstruction planning and outcome measures.',
    'UEMS 2024 specialty-specific competencies: advanced judgement, diagnostic synthesis and advice on complex reconstruction and salvage problems.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch67', title: 'Jeffrey E. Janis and Casey T. Kraft, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: '915–916', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch67', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: '592–597', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Complex trauma, reconstruction and outcome measures', pageRange: '110–118', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'mesd-first-principles',
      title: '1. The decision is about the patient, not only the limb',
      kind: 'key-points',
      estimatedMinutes: 6,
      content: 'A mangled extremity is a limb with severe injury to several tissue systems, such as skin, muscle, bone, vessels and nerves. The first task is still to protect life and treat associated injuries. After resuscitation, the team must decide whether reconstruction can produce a useful, durable limb at an acceptable cost to the patient. A technically successful reconstruction is not automatically a functional success. Equally, a severe-looking injury does not automatically require amputation. The decision should be made by an experienced multidisciplinary team and should include the patient whenever possible.',
      bullets: [
        'Treat life-threatening injuries before limb reconstruction.',
        'Define the full injury: bone, soft tissue, vessels, nerves, joints and muscle compartments.',
        'Separate the chance of technical limb survival from the chance of a useful functional outcome.',
        'Consider the expected number of operations, duration of treatment and rehabilitation burden.',
        'Use shared decision-making rather than a single score or a single injury feature.'
      ]
    ,
 checkpoint: { question: "Does a severe-looking mangled extremity automatically require amputation?", expectedAnswer: "No. After life-saving resuscitation, decide whether reconstruction can produce a useful, durable limb at an acceptable cost to the patient; severe appearance alone is not decisive.", explanation: "Technical success is not the same as functional success, and the patient's goals matter." },
 },
    {
      id: 'mesd-assessment',
      title: '2. Structured assessment of the mangled limb',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Assess the whole patient first, then document the limb in a reproducible way. Record mechanism and energy transfer, contamination, warm and cold ischaemia where relevant, the level and extent of tissue loss, fracture pattern, joint destruction, muscle viability, vascular inflow and outflow, and nerve injury. Document pulses and Doppler signals, capillary refill, temperature, colour, motor function and sensation. Repeat the examination after reduction, splinting or vascular intervention. Review radiographs and obtain vascular imaging when it will guide reconstruction and can be performed without an unsafe delay. Identify associated injuries, shock, comorbidities and the patient’s pre-injury mobility and function.',
      bullets: [
        'Patient: physiology, associated injuries, comorbidities and pre-injury function.',
        'Bone and joints: segmental loss, articular destruction, instability and reconstructable length.',
        'Soft tissue: skin loss, muscle viability, contamination, dead space and coverage options.',
        'Vessels: perfusion, number of patent runoff vessels, repair options and ischaemia.',
        'Nerves: level and extent of injury; distinguish temporary sensory loss from confirmed nerve disruption.',
        'Function: expected weight-bearing, sensation, joint movement and likely need for orthoses or assistive devices.'
      ]
    ,
 checkpoint: { question: "Which domains must be assessed when evaluating a mangled limb?", expectedAnswer: "Mechanism and contamination, tissue loss, fracture and joint destruction, muscle viability, vascular inflow/outflow, nerve injury, ischaemia, and repeated motor-sensory and perfusion examination.", explanation: "Repeat assessment after reduction, splinting or vascular intervention." },
 },
    {
      id: 'mesd-scoring',
      title: '3. Injury severity scores: useful structure, not an amputation rule',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'The Mangled Extremity Severity Score (MESS) uses four domains: skeletal and soft-tissue injury, limb ischaemia, shock and age. It can help structure communication and describe injury severity. However, a score cannot reliably predict the function of every salvaged limb, and a high score should not be used as an automatic indication for amputation. A low score may support the possibility of salvage, but it does not guarantee a good result. Scores must be interpreted with the clinical examination, vascular findings, tissue viability, patient physiology, reconstructive resources and patient goals.',
      table: {
        headers: ['MESS domain', 'What is assessed', 'Clinical limitation'],
        rows: [
          ['Skeletal / soft-tissue injury', 'Extent and energy of bone and soft-tissue damage', 'Does not fully describe reconstructability or expected function'],
          ['Limb ischaemia', 'Severity and duration of impaired perfusion', 'Perfusion can change after reduction or vascular repair'],
          ['Shock', 'Systemic haemodynamic response to injury', 'Reflects patient physiology as well as the limb'],
          ['Age', 'Age category in the score', 'Chronological age alone does not define rehabilitation potential']
        ]
      },
      bullets: [
        'Do not use a MESS threshold as a stand-alone amputation trigger.',
        'Do not equate a high score with inevitable failure of salvage.',
        'Explain the score alongside the clinical findings and the limitations of prediction.'
      ]
    ,
 checkpoint: { question: "Can a high MESS score be used as an automatic indication for amputation?", expectedAnswer: "No. MESS can structure communication but cannot reliably predict the function of every salvaged limb and must not be used as an absolute rule.", explanation: "Use clinical findings, expected function and patient priorities in the decision." },
 },
    {
      id: 'mesd-salvage-factors',
      title: '4. Factors that influence salvage or amputation',
      kind: 'clinical-application',
      estimatedMinutes: 8,
      content: 'Factors that may weigh against salvage include extensive muscle loss, injury to multiple vascular territories, failed vascular reconstruction, a nonviable foot, severe contamination, major bone and joint destruction, and a limb that is unlikely to become useful despite multiple procedures. The number of involved compartments and tibial vessels can contribute to the overall judgement. These are warning features, not an inflexible checklist. Factors supporting salvage include a reconstructable vascular supply, viable muscle, a coverable defect, a stable skeletal plan, a realistic route to useful function and a patient who understands and accepts the likely treatment burden. The team must also consider the patient’s general condition and the resources needed to complete reconstruction.',
      bullets: [
        'Features that may favour amputation: irreversible ischaemia, extensive nonviable muscle, unreconstructable vascular injury, severe tissue loss or failed salvage.',
        'Features that may favour salvage: viable tissue, reconstructable perfusion, achievable skeletal stability and durable coverage.',
        'A single absent pulse, a single nerve deficit or a dramatic wound appearance should not decide the case alone.',
        'Consider the effect of joint destruction, nerve injury, chronic pain and expected weight-bearing.',
        'Reassess after resuscitation and operative exploration when the injury is evolving or the prognosis is uncertain.'
      ]
    ,
 checkpoint: { question: "Which injury features may make successful limb salvage less likely?", expectedAnswer: "Extensive muscle loss, multiple vascular territory injury, failed revascularisation, nonviable foot, severe contamination and major bone or joint destruction.", explanation: "These are warning features, not an inflexible checklist." },
 },
    {
      id: 'mesd-sensation',
      title: '5. Neurological injury and the insensate foot',
      kind: 'pitfall',
      estimatedMinutes: 5,
      content: 'An insensate foot at the first examination is not, by itself, a reliable reason for immediate amputation. Sensory loss may reflect shock, ischaemia, nerve contusion, traction or temporary conduction failure. Repeat the neurological examination after resuscitation and restoration of perfusion. If there is a clearly visualised major nerve disruption, discuss the expected sensory and motor consequences and whether a useful limb remains achievable. The decision must also account for protective sensation, joint stability, muscle function, pain and the patient’s goals.',
      bullets: [
        'Document the sensory examination and the named nerve territories.',
        'Repeat the examination after correcting reversible factors.',
        'Do not use absent plantar sensation alone as an absolute indication for amputation.',
        'A confirmed major nerve disruption may materially change functional prognosis and must be discussed by the MDT.'
      ]
    ,
 checkpoint: { question: "Is an insensate foot at the first examination, by itself, a reliable reason for immediate amputation?", expectedAnswer: "No. Sensory loss may reflect shock, ischaemia, nerve contusion or temporary conduction failure; repeat examination after resuscitation and reperfusion.", explanation: "A clearly disrupted major nerve and the expected functional result should be discussed, but initial sensory loss alone is not decisive." },
 },
    {
      id: 'mesd-outcomes',
      title: '6. Compare the functional pathways, not just the operation',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'Limb salvage may require serial debridement, vascular procedures, bone reconstruction, flap coverage, treatment of infection or nonunion, and prolonged rehabilitation. Amputation may provide a more predictable route to wound closure and prosthetic rehabilitation in selected patients, but it also carries risks of residual-limb problems, neuroma, phantom limb pain, prosthetic limitations and repeated revision. Functional outcomes after salvage and amputation can be similar at population level in some severe injury groups; neither pathway is universally superior. Discuss likely mobility, pain, work, independence, time away from family, number of operations and long-term rehabilitation.',
      table: {
        headers: ['Domain', 'Limb salvage pathway', 'Amputation pathway'],
        rows: [
          ['Treatment course', 'Often multiple staged operations and possible complications', 'May allow earlier definitive wound management, but revision can still be needed'],
          ['Function', 'Depends on perfusion, nerve function, joints, bone, coverage and rehabilitation', 'Depends on amputation level, residual-limb quality, prosthetic access and rehabilitation'],
          ['Pain', 'May include chronic injury, nerve and joint pain', 'May include residual-limb, neuroma and phantom limb pain'],
          ['Rehabilitation', 'Weight-bearing and function may be delayed by reconstruction', 'Requires prosthetic training and adaptation'],
          ['Patient priorities', 'Preserving the limb may be important but treatment burden can be substantial', 'May offer a clearer pathway for some patients but involves permanent limb loss']
        ]
      },
      bullets: [
        'Avoid promising that salvage will restore a normal limb.',
        'Avoid assuming amputation always produces faster or better function.',
        'Explain uncertainty and the possibility of further surgery in both pathways.'
      ]
    ,
 checkpoint: { question: "Why should limb salvage and amputation be compared by expected function rather than by operation alone?", expectedAnswer: "Salvage may require multiple procedures and prolonged rehabilitation; amputation may allow more predictable prosthetic rehabilitation but has its own pain, residual-limb and revision risks.", explanation: "Population outcomes may be similar, so the individual patient's likely functional pathway matters." },
 },
    {
      id: 'mesd-shared-decision',
      title: '7. Multidisciplinary and shared decision-making',
      kind: 'key-points',
      estimatedMinutes: 7,
      content: 'The decision should involve orthopaedic trauma, plastic surgery, vascular surgery when required, rehabilitation, pain services and other teams according to the injury. The patient should receive balanced information about both pathways, including uncertainty, expected operations, hospital stay, rehabilitation, prosthetic access, pain and the possibility of secondary amputation after attempted salvage. Ask what matters most to the patient: independent walking, return to work, sports, caring responsibilities, avoiding repeated operations or preserving the limb. If the patient cannot participate because of their condition, use the appropriate surrogate decision process and revisit the discussion when possible.',
      bullets: [
        'Use a shared MDT assessment rather than a single-surgeon decision.',
        'Discuss realistic functional outcomes, not only technical success rates.',
        'Include the patient’s values, occupation, home support and rehabilitation access.',
        'Document the options, uncertainties, patient preferences and agreed plan.',
        'Offer psychological support and rehabilitation input early.'
      ]
    ,
 checkpoint: { question: "Which teams and patient factors should be included in a salvage-versus-amputation decision?", expectedAnswer: "Orthopaedic trauma, plastic surgery, vascular surgery when needed, rehabilitation and pain teams, plus the patient's goals, work, mobility, support and prosthetic access.", explanation: "Provide balanced information about uncertainty, operation burden, pain and rehabilitation." },
 },
    {
      id: 'mesd-amputation-principles',
      title: '8. Principles of primary amputation and spare-parts reconstruction',
      kind: 'clinical-application',
      estimatedMinutes: 7,
      content: 'When amputation is the best option, choose the most distal level that can heal and provide a durable, functional residual limb. Preserve viable length, protect useful muscle and nerve, avoid placing the final level through badly damaged tissue, and plan coverage with prosthetic requirements in mind. Manage divided nerves to reduce symptomatic neuroma risk; targeted muscle reinnervation may be considered when expertise and circumstances allow. Spare-parts surgery uses otherwise discarded tissue from the injured or amputated limb to provide coverage or reconstruction elsewhere, when it is safe and useful. The operation should be planned with rehabilitation and prosthetic teams.',
      bullets: [
        'Preserve length when it is compatible with healing and function.',
        'Create a stable, well-padded residual limb with durable soft-tissue coverage.',
        'Plan nerve management to reduce neuroma and residual-limb pain.',
        'Consider spare-parts tissue only after assessing its viability and contamination.',
        'Coordinate the level and soft-tissue design with future prosthetic fitting.'
      ]
    ,
 checkpoint: { question: "When primary amputation is chosen, what principles guide the level and residual-limb construction?", expectedAnswer: "Choose the most distal level likely to heal and provide a durable functional residual limb; preserve viable length and useful muscle and plan nerves and coverage around prosthetic needs.", explanation: "Avoid placing the final level through badly damaged tissue; consider neuroma prevention and TMR where appropriate." },
 },
    {
      id: 'mesd-secondary',
      title: '9. Failed salvage and secondary amputation',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Secondary amputation may become necessary after failed revascularisation, progressive muscle necrosis, uncontrolled infection, repeated flap failure, nonunion, severe chronic pain or a limb that remains nonfunctional despite reconstruction. Reassess the patient and limb rather than continuing reconstruction solely because substantial resources have already been invested. Review the original goals, current function, pain, infection, vascular status and the patient’s priorities. Explain why the balance has changed and plan the amputation level, residual-limb coverage, pain management and rehabilitation together.',
      bullets: [
        'Recognise when the original salvage plan is no longer achieving its goals.',
        'Do not allow sunk-cost thinking to delay a necessary change in strategy.',
        'Reassess infection, perfusion, tissue viability, function and patient priorities.',
        'Plan secondary amputation with the same attention to level, nerve management, coverage and rehabilitation as primary amputation.'
      ]
    ,
 checkpoint: { question: "What findings may justify secondary amputation after an attempted salvage?", expectedAnswer: "Failed revascularisation, progressive muscle necrosis, uncontrolled infection, repeated flap failure, nonunion, severe chronic pain or a persistently nonfunctional limb.", explanation: "Reassess goals and patient priorities rather than continuing reconstruction solely because resources have already been invested." },
 },
    {
      id: 'mesd-board',
      title: '10. A structured oral-board answer',
      kind: 'recall',
      estimatedMinutes: 5,
      content: 'For an examiner, present a balanced and ordered decision. Start with life-threatening injuries and resuscitation. Describe the limb injury by tissue system and document perfusion and neurological status. State that severity scores such as MESS are adjuncts, not absolute rules. Explain the factors that support salvage and those that make a useful limb unlikely. Compare the expected functional pathways, operation burden, pain and rehabilitation. Involve the orthoplastic and vascular teams, discuss the options with the patient, and document a shared plan. If amputation is chosen, explain the level, residual-limb goals, nerve management, possible spare-parts reconstruction and rehabilitation.',
      bullets: [
        'Life first; limb second.',
        'Describe the whole injury and repeat the examination.',
        'Use scores as adjuncts, never as the sole decision-maker.',
        'Compare useful function after both pathways.',
        'Make a documented MDT and patient-centred decision.'
      ]
    ,
 checkpoint: { question: "How should you present a balanced mangled-extremity decision to an examiner?", expectedAnswer: "Start with life threats, describe the limb by tissue system and perfusion/neurological status, explain that scores are adjuncts, compare salvage and amputation outcomes, involve the multidisciplinary team and incorporate patient preference.", explanation: "A defensible plan links injury severity to realistic function, operation burden and rehabilitation." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'mesd-q01', type: 'single-best-answer',
      prompt: 'A patient has a severely mangled lower limb but is haemodynamically stable after resuscitation. What is the most appropriate next step before committing to salvage or amputation?',
      options: ['Use the MESS score alone', 'Complete a structured assessment of bone, soft tissue, vessels, nerves and expected function with the MDT', 'Proceed directly to below-knee amputation', 'Wait for the wound to declare itself without documenting perfusion', 'Choose salvage because the patient is young'],
      correctIndex: 1,
      answer: 'Complete a structured assessment of bone, soft tissue, vessels, nerves and expected function with the MDT',
      explanation: 'The decision depends on the entire injury and the patient. A structured assessment identifies reconstructable structures, expected function and the treatment burden; no single score or demographic feature can replace this process.',
      sourceTopic: 'Initial decision-making', weakPointTags: ['limb-salvage', 'multidisciplinary-assessment'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'mesd-q02', type: 'single-best-answer',
      prompt: 'Which four domains are included in the Mangled Extremity Severity Score (MESS)?',
      options: ['Age, diabetes, smoking and fracture pattern', 'Skeletal/soft-tissue injury, ischaemia, shock and age', 'Bone loss, nerve injury, contamination and pain', 'Perfusion, renal function, lactate and temperature', 'Muscle injury, infection, joint damage and occupation'],
      correctIndex: 1,
      answer: 'Skeletal/soft-tissue injury, ischaemia, shock and age',
      explanation: 'MESS combines injury severity, limb ischaemia, systemic shock and age. It structures assessment but cannot reliably predict the eventual functional outcome of every salvaged limb.',
      sourceTopic: 'Severity scores', weakPointTags: ['mess', 'injury-scoring'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'mesd-q03', type: 'single-best-answer',
      prompt: 'A patient has a high MESS after a high-energy injury. What is the best interpretation?',
      options: ['Amputation is mandatory', 'The score proves salvage will fail', 'The score is an adjunct and must be interpreted with the clinical picture and expected function', 'A high score excludes vascular reconstruction', 'The score replaces discussion with the patient'],
      correctIndex: 2,
      answer: 'The score is an adjunct and must be interpreted with the clinical picture and expected function',
      explanation: 'High injury scores are not sufficiently reliable to function as automatic amputation rules. The team must consider tissue viability, reconstructability, patient physiology, expected function and patient preferences.',
      sourceTopic: 'Severity scores', weakPointTags: ['mess', 'clinical-judgement'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'mesd-q04', type: 'single-best-answer',
      prompt: 'Which finding is most concerning for a limb that may not be salvageable?',
      options: ['An isolated sensory deficit on first examination', 'A clean wound with viable muscle and reconstructable perfusion', 'Failed vascular reconstruction with extensive nonviable muscle', 'A comminuted fracture with stable perfusion', 'A patient who requires a prolonged rehabilitation programme'],
      correctIndex: 2,
      answer: 'Failed vascular reconstruction with extensive nonviable muscle',
      explanation: 'Persistent loss of perfusion combined with extensive muscle necrosis makes a useful limb unlikely and may create systemic risks. An isolated sensory deficit or fracture comminution alone does not establish non-salvageability.',
      sourceTopic: 'Salvage factors', weakPointTags: ['vascular-injury', 'muscle-viability', 'amputation-indications'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'mesd-q05', type: 'single-best-answer',
      prompt: 'A patient has no plantar sensation immediately after a severe lower-limb injury. Which statement is most appropriate?',
      options: ['This is an absolute indication for amputation', 'It must be interpreted in context and reassessed after resuscitation and restoration of perfusion', 'It proves complete tibial nerve transection', 'It excludes successful limb salvage', 'It means the patient will never walk'],
      correctIndex: 1,
      answer: 'It must be interpreted in context and reassessed after resuscitation and restoration of perfusion',
      explanation: 'Early sensory loss may be caused by ischaemia, shock or temporary nerve dysfunction. A confirmed nerve disruption has different prognostic implications, but absent plantar sensation alone should not determine amputation.',
      sourceTopic: 'Neurological assessment', weakPointTags: ['nerve-injury', 'insensate-foot'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'mesd-q06', type: 'single-best-answer',
      prompt: 'Which principle should guide comparison of limb salvage and amputation?',
      options: ['Choose the option with the fewest operations in every patient', 'Compare likely function, pain, treatment burden, rehabilitation and patient priorities for both pathways', 'Salvage always produces better function', 'Amputation always allows immediate return to work', 'Compare only the initial hospital cost'],
      correctIndex: 1,
      answer: 'Compare likely function, pain, treatment burden, rehabilitation and patient priorities for both pathways',
      explanation: 'Both pathways have potential complications and long-term demands. A meaningful comparison includes mobility, pain, time, repeated procedures, prosthetic access, rehabilitation and the patient’s goals.',
      sourceTopic: 'Functional outcomes', weakPointTags: ['functional-outcome', 'shared-decision-making'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'mesd-q07', type: 'single-best-answer',
      prompt: 'Who should contribute to a major limb salvage versus amputation decision?',
      options: ['The plastic surgeon alone', 'The orthopaedic surgeon alone', 'The multidisciplinary team and the patient whenever possible', 'The radiologist alone', 'The rehabilitation team only after surgery'],
      correctIndex: 2,
      answer: 'The multidisciplinary team and the patient whenever possible',
      explanation: 'The decision spans vascularity, skeletal stability, soft-tissue reconstruction, pain, rehabilitation and patient goals. Shared planning reduces the risk of choosing a technically possible but functionally poor pathway.',
      sourceTopic: 'Shared decision-making', weakPointTags: ['mdt', 'patient-centred-care'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'mesd-q08', type: 'single-best-answer',
      prompt: 'When planning a primary amputation, what is the most important general principle for choosing the level?',
      options: ['Always amputate at the most proximal level', 'Preserve the maximum length regardless of tissue viability', 'Choose the most distal level that can heal and provide a durable, functional residual limb', 'Avoid discussing prosthetic requirements', 'Perform the amputation through the zone of maximal tissue damage'],
      correctIndex: 2,
      answer: 'Choose the most distal level that can heal and provide a durable, functional residual limb',
      explanation: 'Length is valuable only when the residual limb can heal and tolerate function. The level must balance viable tissue, durable coverage, muscle balance, nerve management and future prosthetic use.',
      sourceTopic: 'Amputation planning', weakPointTags: ['amputation-level', 'residual-limb'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'mesd-q09', type: 'single-best-answer',
      prompt: 'What is the purpose of spare-parts surgery in a patient requiring amputation?',
      options: ['To preserve the amputated limb for replantation in all cases', 'To use viable tissue from the injured or amputated limb to reconstruct another defect when appropriate', 'To avoid vascular assessment', 'To replace the need for debridement', 'To guarantee prosthetic independence'],
      correctIndex: 1,
      answer: 'To use viable tissue from the injured or amputated limb to reconstruct another defect when appropriate',
      explanation: 'Spare-parts reconstruction makes use of otherwise discarded viable tissue for coverage or reconstruction. Tissue must be assessed for viability, contamination and suitability for the recipient defect.',
      sourceTopic: 'Spare-parts reconstruction', weakPointTags: ['spare-parts', 'reconstruction'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'mesd-q10', type: 'single-best-answer',
      prompt: 'A limb salvage pathway has resulted in repeated flap failure, persistent infection and a painful, nonfunctional limb. What is the most appropriate next step?',
      options: ['Continue reconstruction because several operations have already been performed', 'Reassess the goals and discuss secondary amputation with the patient and MDT', 'Ignore the infection until bone union', 'Remove all rehabilitation support', 'Use the original MESS score to decide'],
      correctIndex: 1,
      answer: 'Reassess the goals and discuss secondary amputation with the patient and MDT',
      explanation: 'The decision should be based on the current limb condition and the likelihood of achieving useful function. Previous investment in salvage should not prevent a change in strategy when the original goals are no longer realistic.',
      sourceTopic: 'Failed salvage', weakPointTags: ['secondary-amputation', 'failed-reconstruction'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    }
  ],
  oralChallenge: 'A 29-year-old patient has a high-energy lower-limb injury with extensive muscle loss, segmental tibial bone loss and vascular injury. Initial revascularisation has failed. Present your structured assessment and explain how you would decide between further salvage and amputation. Discuss the role and limitations of MESS, the expected functional outcomes, MDT input, patient priorities, amputation level and rehabilitation.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
