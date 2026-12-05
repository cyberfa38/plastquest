import type { PlasticSurgeryLesson } from './lessonSchema';

export const initialAssessmentResuscitationLesson: PlasticSurgeryLesson = {
  id: 'initial-assessment-resuscitation',
  topic: 'Initial assessment and resuscitation',
  world: 'Trauma & Emergency',
  summary: 'A structured first approach to the injured patient: trauma-team priorities, ATLS primary survey, immediate life-saving actions, reassessment, secondary survey and safe handover.',
  objectives: [
    'Describe the role of the plastic surgeon within the multidisciplinary trauma team.',
    'Perform a structured primary survey using an ABCDE approach while treating life-threatening problems as they are identified.',
    'Recognise airway, breathing and circulatory threats that require immediate escalation.',
    'Use focused adjuncts and investigations without delaying essential resuscitation.',
    'Complete a systematic secondary survey after initial stabilisation.',
    'Reassess the patient, document changes and communicate a prioritised management plan.'
  ],
  prerequisites: ['Basic anatomy and physiology', 'Basic clinical examination', 'Facial soft-tissue trauma'],
  tags: ['trauma', 'ATLS', 'primary survey', 'secondary survey', 'resuscitation', 'haemorrhage', 'major trauma', 'ABCDE'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 58,
  uemsCompetencies: [
    'UEMS 2024 Craniomaxillofacial trauma (pp. 72–73): work within a trauma team using ATLS primary and secondary survey principles, immediate management and airway management.',
    'UEMS 2024 Lower Limb — Assessment and Primary Management (pp. 110–111): understand ATLS resuscitation principles, recognise life-threatening injuries, assess injury severity and participate in combined emergency management.',
    'UEMS 2024 expects multidisciplinary communication and appropriate escalation; the plastic surgeon must contribute specialist assessment without delaying whole-patient resuscitation.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch34', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pageRange: '430–443', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch34', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma', pageRange: '305–311', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-facial-trauma', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Craniomaxillofacial trauma — assessment and immediate management', pageRange: '72–73', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Assessment and Primary Management of Injuries', pageRange: '110–111', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'trauma-first-principle',
      title: '1. The first principle: treat the patient, not the wound',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'The first task in major trauma is to identify and treat threats to life. A visible hand, limb or facial injury may be dramatic, but it must not distract the team from airway obstruction, chest injury, internal haemorrhage or traumatic brain injury. The plastic surgeon contributes specialist knowledge while working within the trauma-team structure. Definitive reconstruction and detailed wound repair come after immediate threats have been addressed and the patient is sufficiently stabilised.',
      bullets: [
        'Start with the whole patient and the mechanism of injury.',
        'Use the trauma-team pathway and ATLS principles.',
        'Treat life-threatening problems as soon as they are identified; do not wait to finish the whole survey.',
        'Do not let a complex soft-tissue injury distract from occult thoracic, abdominal, pelvic or intracranial injury.',
        'Call the appropriate senior and specialty teams early.'
      ]
    ,
 checkpoint: { question: "A patient has a dramatic open hand injury but is hypotensive and confused. What is your first priority?", expectedAnswer: "Identify and treat life-threatening injuries using the trauma primary survey before definitive hand reconstruction.", explanation: "A visible limb injury must not distract from airway, breathing, internal haemorrhage or brain injury." },
 },
    {
      id: 'team-preparation',
      title: '2. Preparation, team roles and first information',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'Before arrival, clarify the mechanism, estimated time of injury, pre-hospital observations, interventions and response to treatment. Prepare monitoring, oxygen, suction, airway equipment, vascular access, warming measures and blood products according to the local major-trauma protocol. Allocate a team leader and clear roles for airway, circulation, examination, documentation and procedures. Use closed-loop communication: give a clear instruction, receive confirmation and report completion. Identify immediate needs for anaesthesia, emergency medicine, general surgery, orthopaedics, vascular surgery, neurosurgery and ophthalmology.',
      bullets: [
        'Receive a structured pre-alert and confirm the mechanism and major risks.',
        'Assign roles and establish who is leading the resuscitation.',
        'Prepare monitoring, suction, airway support, access and warming.',
        'Use closed-loop communication and a shared record.',
        'Escalate early when the required expertise or resources are not present.'
      ]
    ,
 checkpoint: { question: "What preparation and communication practices improve safety before a major-trauma arrival?", expectedAnswer: "Prepare monitoring, oxygen, suction, airway and vascular access equipment, warming and blood products as appropriate; allocate clear roles and use closed-loop communication.", explanation: "The team leader should coordinate priorities and confirm completion of critical tasks." },
 },
    {
      id: 'airway-cspine',
      title: '3. A — Airway with cervical-spine protection',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Assess whether the patient can speak, maintain the airway and protect against aspiration. Look for obstruction, blood, vomit, loose teeth, foreign material, facial instability, expanding neck haematoma, burns or progressive swelling. Suction visible blood and secretions, use appropriate airway manoeuvres and adjuncts, and maintain cervical-spine precautions when indicated. Airway deterioration may be rapid in severe facial trauma, inhalation injury or expanding haematoma. Request experienced anaesthetic airway support early; do not persist with repeated unsuccessful attempts. If the airway cannot be maintained, an emergency definitive airway may be required according to the trauma airway algorithm.',
      bullets: [
        'Speaking clearly suggests a patent airway at that moment; it does not guarantee future safety.',
        'Blood, vomit, loose teeth and facial tissue can obstruct the airway.',
        'Anticipate progressive oedema in severe facial burns or trauma.',
        'Maintain cervical-spine protection when mechanism or findings indicate risk.',
        'Escalate early to the most experienced airway operator.'
      ]
    ,
 checkpoint: { question: "A trauma patient has facial bleeding, loose teeth and progressive swelling. What is the airway priority?", expectedAnswer: "Assess airway patency and aspiration risk, suction blood and secretions, maintain cervical-spine precautions when indicated and obtain experienced airway support early if deterioration is likely.", explanation: "Airway obstruction can progress rapidly in facial trauma, burns or expanding haematoma." },
 },
    {
      id: 'breathing',
      title: '4. B — Breathing and ventilation',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Expose the chest sufficiently to assess respiratory rate, work of breathing, chest movement, symmetry, oxygenation and ventilation. Inspect, palpate, percuss and auscultate as appropriate. Identify immediately life-threatening chest conditions and treat them without waiting for routine imaging when the clinical diagnosis is clear. Give oxygen and support ventilation according to the patient’s condition and local protocol. Reassess after every intervention because airway and breathing status can change quickly.',
      bullets: [
        'Look for respiratory distress, asymmetrical movement and penetrating chest wounds.',
        'Assess oxygen saturation but interpret it with the clinical picture.',
        'Recognise tension pneumothorax, open pneumothorax and massive haemothorax as time-critical threats.',
        'Do not delay emergency treatment of a clinically evident life-threatening chest injury for imaging.',
        'Reassess chest findings and ventilation after intervention.'
      ]
    ,
 checkpoint: { question: "During the primary survey, what should you assess and treat in the breathing step?", expectedAnswer: "Assess respiratory rate, effort, chest movement, oxygenation and ventilation; identify and immediately treat life-threatening chest conditions without waiting for routine imaging.", explanation: "Reassess after each intervention." },
 },
    {
      id: 'circulation-haemorrhage',
      title: '5. C — Circulation and haemorrhage control',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Assess pulse, blood pressure, skin perfusion, capillary refill, mental status and signs of ongoing blood loss. Look for external haemorrhage and control it immediately with direct pressure, wound packing where appropriate, haemostatic dressings or a tourniquet for life-threatening extremity bleeding according to training and protocol. Consider concealed haemorrhage in the chest, abdomen, pelvis, retroperitoneum and long bones. Establish appropriate vascular access, send blood tests and crossmatch, and activate the major-haemorrhage pathway when indicated. Resuscitation should use blood components and other interventions according to local protocol and the patient’s physiology; avoid relying on large volumes of crystalloid as a substitute for haemorrhage control. Prevent hypothermia and correct contributing coagulopathy, acidosis and hypocalcaemia through the trauma pathway.',
      bullets: [
        'Control external catastrophic bleeding immediately.',
        'A normal initial blood pressure does not exclude significant blood loss.',
        'Search for concealed haemorrhage; do not assume the visible wound explains shock.',
        'Activate the major-haemorrhage protocol early when indicated.',
        'Warm the patient and fluids; hypothermia worsens coagulopathy.',
        'Definitive haemorrhage control may require surgery or interventional radiology.'
      ],
      table: {
        headers: ['Finding', 'Concern', 'Immediate response'],
        rows: [
          ['Uncontrolled limb bleeding', 'Life-threatening external haemorrhage', 'Direct pressure, appropriate packing or tourniquet; urgent definitive control'],
          ['Shock with no major external source', 'Concealed thoracic, abdominal, pelvic or long-bone bleeding', 'Continue trauma assessment, activate haemorrhage pathway and arrange source control'],
          ['Pelvic instability with shock', 'Major pelvic haemorrhage', 'Pelvic binder at the correct level and urgent trauma/orthopaedic escalation'],
          ['Persistent bleeding despite initial measures', 'Ongoing source requiring intervention', 'Senior review and operative or endovascular haemorrhage control']
        ]
      }
    ,
 checkpoint: { question: "A patient with limb trauma has severe external bleeding and signs of shock. What are your immediate circulation actions?", expectedAnswer: "Control haemorrhage with direct pressure, packing or tourniquet when indicated, resuscitate, establish vascular access and assess for concealed bleeding in chest, abdomen, pelvis and long bones.", explanation: "Do not assume the visible limb wound is the only source of shock." },
 },
    {
      id: 'disability-exposure',
      title: '6. D and E — Disability, exposure and temperature control',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Assess neurological status using a reproducible method such as Glasgow Coma Scale, pupil size and reaction, limb movement and glucose when appropriate. Consider traumatic brain injury, spinal cord injury, intoxication, hypoxia and shock as causes of altered consciousness. Expose the patient sufficiently to identify injuries while maintaining dignity and preventing heat loss. Examine the back and hidden surfaces when safe, using a coordinated log-roll with spinal precautions when indicated. Measure temperature and actively prevent hypothermia.',
      bullets: [
        'Record GCS components and pupil findings; document trends rather than a single score.',
        'Check glucose when altered consciousness is unexplained or clinically indicated.',
        'Expose systematically, including the back and perineum when appropriate.',
        'Use warming blankets, warmed fluids and a warm environment.',
        'Avoid unnecessary exposure and repeated log-rolls.'
      ]
    ,
 checkpoint: { question: "What should be assessed in the D and E steps of the primary survey?", expectedAnswer: "Neurological status including GCS and pupils, limb movement and glucose when appropriate; expose sufficiently to identify injuries while preventing hypothermia and maintaining dignity.", explanation: "Assess the back with coordinated spinal precautions when safe." },
 },
    {
      id: 'primary-survey-adjuncts',
      title: '7. Primary-survey adjuncts and investigations',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Adjuncts help answer focused questions but must not interrupt resuscitation or delay treatment of immediately life-threatening conditions. Continuous monitoring includes ECG, oxygen saturation, blood pressure and temperature; capnography is important when the patient is ventilated. Blood tests commonly include blood count, blood gas with lactate or base deficit, coagulation, electrolytes, renal function and group-and-crossmatch according to the situation. eFAST and portable chest or pelvic radiographs may help identify selected sources of haemorrhage in an unstable patient. CT is appropriate when the patient is sufficiently stable and the result will guide management. Choose imaging based on the clinical question and local major-trauma pathway.',
      bullets: [
        'Use eFAST to answer focused questions about selected thoracic and abdominal injuries.',
        'Use blood gas and lactate trends to assess perfusion and response to resuscitation.',
        'CT is generally for patients stable enough for safe transfer and scanning.',
        'A negative eFAST does not exclude all important internal injuries.',
        'Do not send an unstable patient away from the resuscitation area for non-essential imaging.'
      ],
      table: {
        headers: ['Adjunct', 'What it can help assess', 'Important limitation'],
        rows: [
          ['ECG and continuous monitoring', 'Rhythm and physiological trends', 'Does not identify the bleeding source'],
          ['Blood gas and lactate', 'Perfusion, acid-base status and trend', 'A single value does not replace clinical reassessment'],
          ['eFAST', 'Selected pericardial, pleural and intraperitoneal fluid assessment', 'Negative study does not exclude all injuries'],
          ['Portable chest/pelvic X-ray', 'Selected immediately relevant thoracic or pelvic findings', 'Limited compared with CT; use only when it changes immediate decisions'],
          ['CT', 'Detailed injury definition in an appropriate patient', 'Requires safe transfer and sufficient physiological stability']
        ]
      }
    ,
 checkpoint: { question: "Should eFAST, blood tests or radiographs delay treatment of an immediately life-threatening injury?", expectedAnswer: "No. Use monitoring and investigations to answer focused questions, but do not interrupt resuscitation or delay time-critical treatment.", explanation: "Adjuncts support clinical assessment; they do not replace it." },
 },
    {
      id: 'reassessment',
      title: '8. Reassessment: the survey is a cycle',
      kind: 'pitfall',
      estimatedMinutes: 4,
      content: 'Repeat the primary survey after every major intervention, transfer, deterioration or change in clinical condition. Check whether the airway remains secure, ventilation is effective, bleeding is controlled, perfusion is improving and temperature is maintained. A transient response to resuscitation may indicate ongoing haemorrhage. Document time, intervention and response. Do not interpret a single improved blood pressure as proof that the underlying problem has resolved.',
      bullets: [
        'Repeat ABCDE after intervention and whenever the patient changes.',
        'Look for a transient rather than sustained response to resuscitation.',
        'Track vital signs, mental status, urine output when monitored and laboratory trends.',
        'Escalate persistent instability and move toward definitive source control.',
        'Record what changed and what action followed.'
      ]
    ,
 checkpoint: { question: "When should the primary survey be repeated?", expectedAnswer: "After every major intervention, transfer, deterioration or change in clinical condition.", explanation: "A single improved blood pressure does not prove that ongoing haemorrhage or another threat has resolved." },
 },
    {
      id: 'secondary-survey',
      title: '9. Secondary survey and focused plastic-surgery assessment',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Only after immediate threats have been addressed, perform a systematic head-to-toe examination and obtain a focused history. Use AMPLE as a memory aid: allergies, medications, past medical history/pregnancy where relevant, last meal and events/environment related to injury. Record the mechanism, time, contamination, environment, hand dominance, occupation and baseline function when relevant. For limb injuries, document skin condition, deformity, wounds, distal perfusion, pulses, capillary refill, sensation and motor function. For facial injuries, assess vision, pupils, ocular movement, facial nerve function, sensation, nasal and oral structures and associated injuries. Photograph wounds according to consent and local policy. Identify injuries requiring urgent specialist intervention and plan definitive reconstruction only after the patient’s physiology and associated injuries have been considered.',
      bullets: [
        'Use AMPLE and a systematic head-to-toe examination.',
        'Document neurovascular status before and after reduction, splinting or intervention.',
        'Record wound location, dimensions, contamination, tissue loss and exposed structures.',
        'Assess function before local anaesthetic when this could alter sensory or motor findings.',
        'Identify urgent eye, nerve, tendon, vascular, duct and compartment injuries.',
        'Coordinate with orthopaedics, vascular surgery, ophthalmology, neurosurgery and other teams.'
      ]
    ,
 checkpoint: { question: "When should a detailed secondary survey and focused plastic-surgery examination be performed?", expectedAnswer: "After immediate life threats have been addressed and the patient is sufficiently stabilised; use a systematic head-to-toe examination and AMPLE history.", explanation: "Document limb function, perfusion, wounds and baseline status as relevant." },
 },
    {
      id: 'handover-disposition',
      title: '10. Prioritisation, handover and destination',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'The end of the initial assessment is not simply a list of injuries. Present a prioritised synthesis: current physiological status, injuries identified, threats still possible, interventions performed, response, outstanding investigations and the next decision. Use a structured handover such as SBAR or the local trauma format. Decide whether the patient needs the operating theatre, interventional radiology, intensive care, a specialist centre or continued monitored assessment. Transfer only with appropriate monitoring, personnel and equipment. A patient with ongoing instability needs definitive haemorrhage control, not prolonged diagnostic discussion.',
      bullets: [
        'State the patient’s current stability and response to treatment.',
        'Separate confirmed injuries from suspected but unexcluded injuries.',
        'List immediate priorities and who is responsible for each action.',
        'Arrange transfer to the appropriate level of care with safe monitoring.',
        'Communicate clearly and confirm that the receiving team accepts the handover.'
      ]
    ,
 checkpoint: { question: "What information should be included in a structured trauma handover?", expectedAnswer: "Current physiology, identified injuries, remaining threats, interventions and response, outstanding investigations and the next decision or destination.", explanation: "Use SBAR or the local trauma format and ensure transfer is appropriately monitored." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'iar-q01', type: 'single-best-answer',
      prompt: 'A patient arrives after a high-energy road traffic collision with a severe open forearm wound. He is confused, tachycardic and hypotensive. What is the best initial approach?',
      options: ['Begin detailed wound exploration under local anaesthesia', 'Apply a definitive flap plan before other assessment', 'Start the trauma primary survey and treat life-threatening problems as they are identified', 'Obtain limb MRI before intervention', 'Transfer directly to the hand clinic'],
      correctIndex: 2,
      answer: 'Start the trauma primary survey and treat life-threatening problems as they are identified',
      explanation: 'The limb wound may be severe, but confusion and shock indicate possible life-threatening injury. Whole-patient assessment and immediate resuscitation take priority over definitive limb reconstruction.',
      sourceTopic: 'Primary survey', weakPointTags: ['ATLS', 'prioritisation'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q02', type: 'single-best-answer',
      prompt: 'A patient with extensive facial trauma is speaking in short phrases. There is increasing facial swelling and blood in the oropharynx. What is the most appropriate response?',
      options: ['Wait until oxygen saturation falls', 'Request early experienced airway support and prepare for a potentially difficult airway', 'Proceed with wound closure first', 'Send the patient for CT before airway review', 'Give oral fluids to assess swallowing'],
      correctIndex: 1,
      answer: 'Request early experienced airway support and prepare for a potentially difficult airway',
      explanation: 'Speech shows that the airway is currently patent, but blood and progressive oedema can rapidly worsen obstruction. Early planning is safer than waiting for desaturation or complete obstruction.',
      sourceTopic: 'Airway assessment', weakPointTags: ['airway', 'facial-trauma'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'iar-q03', type: 'single-best-answer',
      prompt: 'A shocked trauma patient has no major external bleeding. Which conclusion is safest?',
      options: ['The shock is caused by pain', 'The patient cannot have haemorrhage', 'Concealed bleeding must be considered and actively sought', 'Facial wounds are the most likely source in every case', 'A normal oxygen saturation excludes serious injury'],
      correctIndex: 2,
      answer: 'Concealed bleeding must be considered and actively sought',
      explanation: 'Major blood loss may be concealed in the chest, abdomen, pelvis, retroperitoneum or long bones. The visible wound does not reliably identify the source of shock.',
      sourceTopic: 'Circulation and haemorrhage', weakPointTags: ['haemorrhage', 'shock'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q04', type: 'single-best-answer',
      prompt: 'A patient has persistent external bleeding from a traumatic limb wound despite initial direct pressure. What should happen next?',
      options: ['Continue observing without escalation', 'Use appropriate haemorrhage-control measures and activate the local major-haemorrhage/trauma pathway as indicated', 'Close the skin over the bleeding point', 'Delay treatment until CT angiography is completed', 'Remove all dressings repeatedly to inspect the wound'],
      correctIndex: 1,
      answer: 'Use appropriate haemorrhage-control measures and activate the local major-haemorrhage/trauma pathway as indicated',
      explanation: 'Uncontrolled external bleeding is an immediate threat. Escalate haemorrhage control using trained, protocol-based measures and arrange definitive control; imaging must not delay this.',
      sourceTopic: 'External haemorrhage', weakPointTags: ['haemorrhage-control', 'resuscitation'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q05', type: 'single-best-answer',
      prompt: 'A haemodynamically unstable patient is suspected of having major intra-abdominal bleeding. Which statement about CT is most appropriate?',
      options: ['CT is mandatory before any treatment', 'CT should not delay urgent resuscitation and definitive haemorrhage control', 'CT is always safer than bedside assessment', 'A negative CT excludes all injuries', 'CT replaces repeated clinical examination'],
      correctIndex: 1,
      answer: 'CT should not delay urgent resuscitation and definitive haemorrhage control',
      explanation: 'CT provides detailed anatomical information but requires safe transfer and sufficient stability. In an unstable patient, immediate treatment and source control take priority.',
      sourceTopic: 'Investigations', weakPointTags: ['imaging', 'unstable-patient'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q06', type: 'single-best-answer',
      prompt: 'Which adjunct is most useful for rapidly assessing selected intraperitoneal or pericardial fluid in the resuscitation area?',
      options: ['MRI', 'eFAST', 'Electromyography', 'Venography', 'Bone scintigraphy'],
      correctIndex: 1,
      answer: 'eFAST',
      explanation: 'eFAST is a focused bedside adjunct for selected thoracic, pericardial and abdominal questions. A negative result does not exclude every important injury and must be interpreted with the patient’s condition.',
      sourceTopic: 'Primary-survey adjuncts', weakPointTags: ['eFAST', 'investigations'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q07', type: 'single-best-answer',
      prompt: 'After initial resuscitation, the blood pressure improves briefly but then falls again. What should this response suggest?',
      options: ['The haemorrhage is definitely controlled', 'The patient no longer needs monitoring', 'Ongoing bleeding or another unresolved cause of shock must be considered', 'The patient can proceed to elective reconstruction', 'The initial low blood pressure was an artefact'],
      correctIndex: 2,
      answer: 'Ongoing bleeding or another unresolved cause of shock must be considered',
      explanation: 'A transient response can indicate continuing blood loss or incomplete source control. Reassess, escalate and identify the cause rather than relying on the temporary improvement.',
      sourceTopic: 'Reassessment', weakPointTags: ['shock', 'reassessment'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q08', type: 'single-best-answer',
      prompt: 'When should a detailed secondary survey be performed?',
      options: ['Before airway assessment', 'Only after immediate life-threatening problems have been addressed and the patient is sufficiently stabilised', 'Instead of the primary survey', 'Only after all imaging is complete', 'Only in patients with isolated limb injuries'],
      correctIndex: 1,
      answer: 'Only after immediate life-threatening problems have been addressed and the patient is sufficiently stabilised',
      explanation: 'The secondary survey is a systematic head-to-toe assessment performed after initial threats have been treated. Deterioration at any point requires a return to the primary survey.',
      sourceTopic: 'Secondary survey', weakPointTags: ['secondary-survey', 'ATLS'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'iar-q09', type: 'single-best-answer',
      prompt: 'Before splinting a traumatic limb injury, which documentation is particularly important?',
      options: ['Only the wound length', 'Only the patient’s pain score', 'Distal perfusion, pulses, sensation and motor function', 'Only the planned flap type', 'Only the radiograph request'],
      correctIndex: 2,
      answer: 'Distal perfusion, pulses, sensation and motor function',
      explanation: 'A baseline neurovascular examination allows meaningful comparison after reduction, splinting or transfer and helps identify evolving vascular or nerve compromise.',
      sourceTopic: 'Secondary survey', weakPointTags: ['neurovascular-examination', 'documentation'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'iar-q10', type: 'single-best-answer',
      prompt: 'Which handover best supports safe continuation of trauma care?',
      options: ['“The patient has a bad arm injury.”', '“The wound is ready for a flap.”', 'A structured summary of physiology, identified and suspected injuries, interventions, response, outstanding risks and next priorities', 'A list of imaging requests without clinical context', 'A verbal description of the wound only'],
      correctIndex: 2,
      answer: 'A structured summary of physiology, identified and suspected injuries, interventions, response, outstanding risks and next priorities',
      explanation: 'Safe handover communicates the patient’s current condition, what has been done, what remains uncertain and the next actions with clear ownership.',
      sourceTopic: 'Handover and prioritisation', weakPointTags: ['handover', 'clinical-communication'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-facial-trauma'
    }
  ],
  oralChallenge: 'A 34-year-old patient is brought after a high-speed collision. He has a deep open lower-leg wound, facial lacerations, tachycardia and worsening confusion. Present your first five minutes of management to the trauma team. Explain what you assess first, what you treat immediately, which teams you call, which investigations you choose and when you move to the secondary survey.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
