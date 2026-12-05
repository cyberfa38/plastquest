import type { PlasticSurgeryLesson } from './lessonSchema';

export const crushDeglovingLesson: PlasticSurgeryLesson = {
  id: 'crush-and-degloving-trauma',
  topic: 'Crush and degloving',
  world: 'Trauma & Emergency',
  summary: 'Recognise crush and degloving injury patterns, assess local tissue viability and systemic crush syndrome, and plan staged multidisciplinary management without duplicating open-fracture, compartment-syndrome or limb-salvage procedures.',
  objectives: [
    'Distinguish crush injury, open degloving and closed internal degloving patterns.',
    'Explain the local and systemic consequences of prolonged tissue compression.',
    'Recognise rhabdomyolysis, hyperkalaemia, metabolic acidosis and acute kidney injury risk.',
    'Assess the zone of injury, skin viability, muscle damage, vascularity and associated skeletal injury.',
    'Recognise circumferential and multiplanar degloving injuries and describe their extent.',
    'Select appropriate investigations and serial reassessment strategies.',
    'Plan staged debridement, temporary wound management and definitive coverage with the orthoplastic team.',
    'Identify when compartment syndrome or limb salvage decisions require the dedicated pathways.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Open fractures and orthoplastic care', 'Compartment syndrome', 'Mangled extremity and salvage decisions'],
  tags: ['crush injury', 'crush syndrome', 'degloving injury', 'closed degloving', 'Morel-Lavallée lesion', 'rhabdomyolysis', 'tissue viability', 'zone of injury', 'multiplanar degloving'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 60,
  uemsCompetencies: [
    'UEMS 2024 Lower Limb (pp. 110–112): understand degloving pathophysiology and classification, management of crush and degloving injuries, assessment of injury severity and planning soft-tissue reconstruction.',
    'UEMS 2024 Lower Limb (pp. 110–112): assess vascular status and compartment syndrome, formulate management algorithms and plan multidisciplinary treatment of complex injuries.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch67', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: 'pp. 902–905, 915–916', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch17', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery — Wound Closure and Injury Patterns', pageRange: 'pp. 236–237', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch91', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 91: Compartment Syndrome', pageRange: 'pp. 1260–1271', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch67', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: 'pp. 595–596', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Assessment and Primary Management of Lower Limb Injuries', pageRange: 'pp. 110–112', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'cd-definitions',
      title: '1. Crush and degloving: understand the injury pattern',
      kind: 'comparison',
      estimatedMinutes: 6,
      content: 'A crush injury results from compression of tissues, often against bone or within a confined space. The visible skin wound may be small while muscle, vessels, nerves and deeper tissues are severely damaged. A degloving injury results from shearing forces that separate skin and subcutaneous tissue from the underlying fascia. It may be open, with exposed deep tissues, or closed, with an internal separation and fluid collection beneath apparently intact skin. Injury can be partial, circumferential or multiplanar. The mechanism and the full zone of injury are more important than the size of the skin wound alone.',
      table: {
        headers: ['Pattern', 'Mechanism', 'Key concern'],
        rows: [
          ['Crush', 'Compression of tissue between external force and underlying structures', 'Deep muscle injury, ischaemia, rhabdomyolysis and delayed necrosis'],
          ['Open degloving', 'Shearing with skin and subcutaneous tissue separated from fascia and exposed', 'Skin perfusion, contamination, tissue loss and dead space'],
          ['Closed internal degloving', 'Shearing separates subcutaneous tissue from deep fascia beneath intact skin', 'Occult fluid collection, skin compromise and delayed diagnosis'],
          ['Multiplanar degloving', 'Shearing across more than one tissue plane or direction', 'Complex zone of injury and unpredictable tissue viability']
        ]
      },
      bullets: [
        'A small wound can hide severe crush injury.',
        'Degloving can be open or closed.',
        'Describe the full extent, circumferential involvement and tissue planes.',
        'Do not assume the visible skin edge defines the zone of injury.'
      ]
    ,
 checkpoint: { question: "What is the key difference between a crush injury and a degloving injury?", expectedAnswer: "Crush injury compresses tissues and can damage deep structures; degloving shears skin and subcutaneous tissue away from underlying fascia, either openly or as a closed internal lesion.", explanation: "The external skin appearance may underestimate the extent of either injury." },
 },
    {
      id: 'cd-systemic',
      title: '2. Crush physiology and systemic consequences',
      kind: 'clinical-application',
      estimatedMinutes: 7,
      content: 'Prolonged compression causes muscle ischaemia and cellular injury. Reperfusion and muscle breakdown release intracellular contents, including myoglobin and potassium. Severe injury can produce rhabdomyolysis, hyperkalaemia, metabolic acidosis, acute kidney injury and cardiac arrhythmia. The patient may have major systemic illness despite limited external skin damage. Begin whole-patient resuscitation, assess for associated trauma and involve the trauma, intensive care and renal teams when required. Fluid and electrolyte management must follow the patient physiology and local major-trauma protocols.',
      bullets: [
        'Consider crush syndrome after prolonged or high-energy compression.',
        'Look for dark urine, reduced urine output, muscle swelling and systemic instability.',
        'Check renal function, electrolytes, creatine kinase, acid-base status and urinalysis as clinically indicated.',
        'Obtain an ECG when hyperkalaemia or significant muscle injury is suspected.',
        'Start early resuscitation and monitor fluid balance under the trauma team protocol.',
        'Do not focus only on the injured limb while systemic complications are evolving.'
      ]
    ,
 checkpoint: { question: "A patient is extricated after prolonged compression and has dark urine and muscle swelling. Which systemic complications must you anticipate?", expectedAnswer: "Rhabdomyolysis, hyperkalaemia, metabolic acidosis, acute kidney injury and cardiac arrhythmia.", explanation: "Severe crush syndrome can cause major systemic illness despite limited external skin damage." },
 },
    {
      id: 'cd-primary-assessment',
      title: '3. Primary assessment and associated injuries',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Follow the trauma primary survey and treat life-threatening injuries before definitive limb reconstruction. Record the mechanism, duration of compression, entrapment, environmental exposure, time of extrication and any period of ischaemia. Examine the entire limb for fractures, vascular injury, nerve deficit, compartment syndrome, contamination and skin loss. Assess the patient for shock, hypothermia, associated chest or abdominal injury and systemic effects of muscle breakdown. A high-energy crush mechanism should trigger a deliberate search for injuries beyond the visible wound.',
      bullets: [
        'Complete ATLS and control life-threatening bleeding.',
        'Record entrapment duration, mechanism, energy and time of release.',
        'Assess perfusion, sensation, motor function, compartment tension and skeletal stability.',
        'Look for associated injuries and systemic crush syndrome.',
        'Involve orthopaedic, plastic, vascular and critical-care teams according to the pattern.'
      ]
    ,
 checkpoint: { question: "What should be assessed during the primary and early secondary evaluation of a severe crush injury?", expectedAnswer: "Life threats and associated trauma, duration of compression and ischaemia, shock and hypothermia, fractures, vascular and nerve injury, compartment syndrome, contamination and skin loss.", explanation: "The patient and the entire limb must be assessed before definitive reconstruction." },
 },
    {
      id: 'cd-degloving-assessment',
      title: '4. Degloving assessment and classification',
      kind: 'clinical-application',
      estimatedMinutes: 7,
      content: 'Map the entire area of separation and identify whether the injury is open or closed, partial or complete, circumferential or multiplanar. Assess skin colour, temperature, capillary refill, bleeding from wound edges, sensation and attachment to the underlying tissues. Examine the deep fascia, muscle, tendons, vessels, nerves and bone that are exposed or potentially injured. Closed internal degloving may present with fluctuance, abnormal skin mobility, bruising or a persistent fluid collection despite intact skin. Describe the anatomy and severity rather than forcing every injury into an unsupported single named grading system.',
      bullets: [
        'Map the full surface area and tissue planes involved.',
        'Describe open versus closed, partial versus complete, circumferential and multiplanar patterns.',
        'Assess skin perfusion and the viability of the underlying muscle and fascia.',
        'Look for fluctuance or abnormal mobility in closed internal degloving.',
        'Document associated fracture, vascular, nerve and compartment injury.',
        'Repeat examination because the zone of nonviable tissue may evolve.'
      ]
    ,
 checkpoint: { question: "A patient has fluctuance and abnormal skin mobility over the greater trochanter after a shearing injury. What lesion should you suspect and how should it be assessed?", expectedAnswer: "A closed internal degloving injury such as a Morel-Lavallée lesion; map its extent and assess skin viability, sensation, fluid collection and deep structures.", explanation: "Closed degloving can be missed because the skin surface remains intact." },
 },
    {
      id: 'cd-investigations',
      title: '5. Investigations and serial reassessment',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Choose tests according to the mechanism and the clinical question. Radiographs assess associated fractures and dislocations. Ultrasound can identify a superficial fluid collection in a closed degloving injury and may help define its extent. CT or MRI can be useful for deeper, extensive or anatomically complex closed lesions when imaging changes management. Vascular imaging is guided by the perfusion examination and the Vascular Injury pathway. Laboratory assessment of crush syndrome should include renal function, electrolytes and creatine kinase as clinically indicated. No single scan can replace repeated assessment of tissue viability.',
      table: {
        headers: ['Assessment', 'Purpose', 'Limit'],
        rows: [
          ['Radiographs', 'Identify associated fractures or dislocations', 'Do not define the full soft-tissue zone of injury'],
          ['Ultrasound', 'Identify fluid collection in selected closed degloving injuries', 'Operator dependent and may underestimate complex extent'],
          ['CT / MRI', 'Define deeper or extensive closed lesions when it changes planning', 'Do not delay urgent treatment'],
          ['Laboratory tests', 'Assess rhabdomyolysis, electrolyte disturbance and renal injury', 'Interpret with clinical status and serial trends'],
          ['Vascular assessment', 'Identify threatened perfusion and need for vascular imaging', 'Follow the dedicated Vascular Injury pathway']
        ]
      },
      bullets: [
        'Image associated fractures and dislocations.',
        'Use ultrasound for selected superficial closed fluid collections.',
        'Reserve CT or MRI for deeper or complex lesions when useful.',
        'Monitor CK, potassium, renal function, acid-base status and urine output in significant crush injury.',
        'Repeat skin and muscle viability assessment over time.'
      ]
    ,
 checkpoint: { question: "Which investigations may help define a closed degloving lesion and systemic crush injury?", expectedAnswer: "Ultrasound can identify superficial fluid; CT or MRI may help with deep or complex lesions; radiographs assess fractures; laboratory tests assess CK, renal function, electrolytes and acid-base status.", explanation: "Choose imaging according to the clinical question and use vascular imaging when perfusion findings indicate it." },
 },
    {
      id: 'cd-initial-management',
      title: '6. Initial management and staged tissue preservation',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'After resuscitation, protect the wound, control contamination and document the full injury. Preserve tissue that is clearly viable, but do not close over questionable or devitalised tissue. Severe crush and degloving injuries often require staged operative assessment because the zone of injury can declare itself over time. Debridement should remove clearly nonviable tissue while preserving structures that may recover. Coordinate skeletal stabilisation, vascular repair, dead-space management and temporary wound care with the orthoplastic team. Detailed open-fracture debridement and fixation are covered in Open Fractures and Orthoplastic Care.',
      bullets: [
        'Resuscitate and treat systemic crush syndrome alongside limb management.',
        'Protect exposed tissues with an appropriate temporary dressing.',
        'Preserve clearly viable skin and muscle; avoid premature closure over uncertain tissue.',
        'Plan staged reassessment and repeat debridement when tissue viability is evolving.',
        'Coordinate vascular repair, skeletal stabilisation and coverage as one plan.',
        'Use the Open Fractures lesson for detailed open-fracture operative sequencing.'
      ]
    ,
 checkpoint: { question: "Why are severe crush and degloving injuries often managed in stages?", expectedAnswer: "The zone of injury and tissue viability may evolve; staged debridement and reassessment allow preservation of viable tissue while removing clearly nonviable tissue.", explanation: "Do not close over questionable or devitalised tissue; coordinate fixation, vascular repair and coverage." },
 },
    {
      id: 'cd-closed-lesions',
      title: '7. Closed degloving lesions and persistent fluid collections',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'A closed internal degloving injury can be missed because the skin surface may remain intact. Shearing separates subcutaneous tissue from deep fascia and creates a potential space that fills with blood, lymph and fat debris. A Morel-Lavallée lesion is a recognised example, often occurring around the greater trochanter, pelvis or thigh after high-energy shearing trauma. Examine for fluctuance, abnormal skin mobility, persistent swelling, reduced skin sensation and skin compromise. Small acute lesions may be managed with compression and close review in selected cases; large, recurrent, chronic, infected or skin-compromising lesions require specialist planning for dead-space control and possible operative management.',
      bullets: [
        'Consider a closed degloving lesion when swelling or fluctuance persists beneath intact skin after shearing trauma.',
        'Morel-Lavallée lesions are internal degloving collections.',
        'Assess the skin for delayed ischaemia, necrosis and infection.',
        'Compression and close review may be suitable for selected small acute lesions.',
        'Large, recurrent or chronic collections need specialist planning for dead-space management.'
      ]
    ,
 checkpoint: { question: "What are the characteristic clinical features of a Morel-Lavallée lesion?", expectedAnswer: "A closed shearing injury with separation of subcutaneous tissue from deep fascia, causing a potential space containing blood, lymph and fat debris, often with fluctuance and abnormal skin mobility.", explanation: "Assess chronicity, skin viability, size and recurrence risk before selecting treatment." },
 },
    {
      id: 'cd-reconstruction',
      title: '8. Reconstruction, coverage and rehabilitation principles',
      kind: 'key-points',
      estimatedMinutes: 6,
      content: 'Definitive reconstruction begins when the patient is stable and the wound bed is adequately assessed. The goals are to preserve useful tissue, restore a durable skin envelope, obliterate dead space, protect exposed structures and permit rehabilitation. The reconstructive choice depends on the defect, vascularity, contamination, exposed bone or tendon, zone of injury and patient factors. Temporary negative-pressure therapy may support staged management but does not replace definitive coverage. Detailed graft and flap selection, open-fracture coverage timing and fixation are covered in the dedicated reconstruction and orthoplastic lessons.',
      bullets: [
        'Restore durable coverage and obliterate dead space.',
        'Do not base reconstruction on the visible skin defect alone; consider the full zone of injury.',
        'Use grafts or flaps according to tissue viability, vascularity and exposed structures.',
        'Temporary NPWT is a bridge, not definitive treatment.',
        'Plan rehabilitation, joint movement, scar management and return to function early.'
      ]
    ,
 checkpoint: { question: "What factors determine the reconstructive method for a degloving injury?", expectedAnswer: "Patient stability, wound viability, defect size, contamination, vascularity, exposed structures, dead space, zone of injury and functional goals.", explanation: "NPWT may temporise selected wounds but does not replace definitive vascularised coverage when needed." },
 },
    {
      id: 'cd-complications',
      title: '9. Complications and an integrated oral-board plan',
      kind: 'recall',
      estimatedMinutes: 5,
      content: 'Complications include delayed skin necrosis, infection, persistent fluid collection, muscle loss, compartment syndrome, rhabdomyolysis, renal injury, contracture, chronic pain and loss of function. Reassess the limb and the patient rather than treating the wound in isolation. A structured oral answer should describe the mechanism, whole-patient assessment, crush physiology, degloving pattern, vascular and compartment status, investigations, staged tissue preservation, reconstruction plan and rehabilitation. Use the dedicated Compartment Syndrome and Mangled Extremity lessons for their detailed decision pathways.',
      bullets: [
        'Monitor for delayed skin and muscle necrosis.',
        'Recognise infection, persistent collection and dead-space problems.',
        'Assess for compartment syndrome and systemic rhabdomyolysis complications.',
        'Revisit limb salvage when tissue loss or function is worse than expected.',
        'Present a staged, multidisciplinary plan and include rehabilitation.'
      ]
    ,
 checkpoint: { question: "A patient with a severe crush-degloving injury develops fever, increasing swelling and dark urine. Which complications should be assessed urgently?", expectedAnswer: "Infection, progressive skin necrosis, persistent fluid collection, compartment syndrome, rhabdomyolysis, renal injury and systemic electrolyte disturbance.", explanation: "Monitor both systemic physiology and limb function throughout staged treatment." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'cd-q01', type: 'single-best-answer',
      prompt: 'A patient has a small skin wound after prolonged compression of the lower leg. The muscle is swollen and painful. What is the most important principle?',
      options: ['The small wound indicates minor deep injury', 'The visible wound size may underestimate deep muscle and vascular damage', 'Only the skin needs examination', 'No systemic assessment is needed', 'Wait for skin necrosis before reassessment'],
      correctIndex: 1,
      answer: 'The visible wound size may underestimate deep muscle and vascular damage',
      explanation: 'Crush injury can cause severe deep tissue damage despite a small skin entry wound. Assess the whole limb and the systemic consequences of muscle injury.',
      sourceTopic: 'Crush injury pattern', weakPointTags: ['crush-injury','zone-of-injury'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch17'
    },
    {
      id: 'cd-q02', type: 'single-best-answer',
      prompt: 'Which combination is most concerning for systemic crush syndrome?',
      options: ['Normal CK and normal renal function', 'Rhabdomyolysis with hyperkalaemia and acute kidney injury risk', 'Isolated skin bruising', 'A small superficial abrasion', 'Mild local tenderness without muscle injury'],
      correctIndex: 1,
      answer: 'Rhabdomyolysis with hyperkalaemia and acute kidney injury risk',
      explanation: 'Muscle breakdown releases myoglobin and potassium. Severe crush injury can cause metabolic disturbance, arrhythmia and renal injury.',
      sourceTopic: 'Crush physiology', weakPointTags: ['crush-syndrome','rhabdomyolysis'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch91'
    },
    {
      id: 'cd-q03', type: 'single-best-answer',
      prompt: 'A patient has intact skin but a fluctuant collection after a high-energy shearing injury to the thigh. What should be considered?',
      options: ['Simple cellulitis only', 'Closed internal degloving injury', 'Isolated muscle strain', 'Acute arterial embolism', 'Chronic venous ulcer'],
      correctIndex: 1,
      answer: 'Closed internal degloving injury',
      explanation: 'Shearing can separate subcutaneous tissue from deep fascia while leaving the skin intact. Blood, lymph and fat debris may collect in the created space.',
      sourceTopic: 'Closed degloving', weakPointTags: ['closed-degloving','morel-lavallee'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'cd-q04', type: 'single-best-answer',
      prompt: 'Which description best fits a multiplanar degloving injury?',
      options: ['A superficial abrasion in one skin layer', 'Shearing separation involving more than one tissue plane or direction', 'A clean incised wound with sharp margins', 'A closed tendon rupture without skin injury', 'A simple non-displaced fracture'],
      correctIndex: 1,
      answer: 'Shearing separation involving more than one tissue plane or direction',
      explanation: 'Multiplanar degloving involves complex separation across multiple tissue planes and can make the true zone of injury difficult to define.',
      sourceTopic: 'Degloving classification', weakPointTags: ['degloving','multiplanar-injury'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'cd-q05', type: 'single-best-answer',
      prompt: 'In a circumferential degloving injury, which assessment is essential before deciding on tissue preservation?',
      options: ['Skin colour alone', 'Perfusion and viability of the entire avulsed skin envelope and underlying tissues', 'The length of the skin laceration only', 'The patient age only', 'The presence of a fracture only'],
      correctIndex: 1,
      answer: 'Perfusion and viability of the entire avulsed skin envelope and underlying tissues',
      explanation: 'The skin envelope may have extensive disruption of its blood supply. Viability must be assessed across the whole injury and reassessed over time.',
      sourceTopic: 'Tissue viability', weakPointTags: ['skin-viability','degloving'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'cd-q06', type: 'single-best-answer',
      prompt: 'A large degloving injury has an evolving zone of skin necrosis. What is the safest general strategy?',
      options: ['Perform immediate definitive flap coverage through all questionable tissue', 'Stage tissue assessment and debridement, preserving viable structures and planning coverage with the orthoplastic team', 'Close the wound tightly to avoid fluid loss', 'Ignore skin viability and proceed with rehabilitation', 'Excise all skin regardless of perfusion'],
      correctIndex: 1,
      answer: 'Stage tissue assessment and debridement, preserving viable structures and planning coverage with the orthoplastic team',
      explanation: 'The zone of injury may evolve. Staged reassessment helps avoid committing reconstruction through tissue that will later become necrotic.',
      sourceTopic: 'Staged management', weakPointTags: ['staged-debridement','orthoplastic-care'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'cd-q07', type: 'single-best-answer',
      prompt: 'What is the role of negative-pressure wound therapy in a severe crush or degloving injury?',
      options: ['It replaces definitive reconstruction', 'It can temporise a wound between stages but does not replace definitive coverage', 'It restores dead muscle to viability', 'It treats systemic rhabdomyolysis', 'It prevents all infection'],
      correctIndex: 1,
      answer: 'It can temporise a wound between stages but does not replace definitive coverage',
      explanation: 'NPWT can support temporary wound management after appropriate debridement, but the patient still needs a definitive plan for coverage and function.',
      sourceTopic: 'Temporary wound management', weakPointTags: ['npwt','definitive-coverage'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'cd-q08', type: 'single-best-answer',
      prompt: 'A patient with a severe crush injury develops increasing pain, tense swelling and pain on passive stretch. Which dedicated emergency must be assessed?',
      options: ['Chronic exertional compartment syndrome', 'Acute compartment syndrome', 'Raynaud phenomenon', 'Complex regional pain syndrome', 'Carpal tunnel syndrome'],
      correctIndex: 1,
      answer: 'Acute compartment syndrome',
      explanation: 'Crush injury can cause evolving compartment pressure and ischaemia. Use the dedicated acute compartment syndrome pathway and do not wait for pulselessness.',
      sourceTopic: 'Compartment syndrome', weakPointTags: ['compartment-syndrome','crush-injury'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch91'
    },
    {
      id: 'cd-q09', type: 'single-best-answer',
      prompt: 'Which injury pattern is classified as the most severe in the Byrd lower-extremity trauma system?',
      options: ['Low-energy clean wound with a simple fracture', 'Moderate-energy fracture with contusion but no devitalised muscle', 'High-energy injury with extensive tissue loss and devitalised muscle', 'Extreme-energy injury with crush or degloving and/or vascular injury requiring repair', 'A superficial abrasion without fracture'],
      correctIndex: 3,
      answer: 'Extreme-energy injury with crush or degloving and/or vascular injury requiring repair',
      explanation: 'The highest category includes extreme-energy mechanisms such as crush or degloving and may include associated vascular injury requiring repair.',
      sourceTopic: 'Injury severity', weakPointTags: ['byrd-classification','crush-degloving'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'cd-q10', type: 'single-best-answer',
      prompt: 'A severe degloving injury is associated with extensive muscle loss and a nonfunctional limb despite staged treatment. Which decision pathway should be revisited?',
      options: ['Routine scar massage only', 'Multidisciplinary limb salvage versus amputation assessment', 'Elective cosmetic revision only', 'Discharge without rehabilitation', 'Ignore the patient functional goals'],
      correctIndex: 1,
      answer: 'Multidisciplinary limb salvage versus amputation assessment',
      explanation: 'Extensive muscle loss and a poor functional prognosis may change the balance between salvage and amputation. The decision must be patient-centred and multidisciplinary.',
      sourceTopic: 'Salvage decision', weakPointTags: ['limb-salvage','amputation'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    }
  ],
  oralChallenge: 'A patient is transferred after a prolonged crush injury with a circumferential lower-limb degloving wound, extensive muscle damage and a large closed fluid collection over the thigh. Present your whole-patient assessment, systemic crush work-up, degloving classification, tissue viability plan, investigations, staged management, indications for compartment assessment and multidisciplinary reconstruction or salvage discussion.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
