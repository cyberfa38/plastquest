import type { PlasticSurgeryLesson } from './lessonSchema';

export const vascularInjuryLesson: PlasticSurgeryLesson = {
  id: 'vascular-injury-trauma',
  topic: 'Vascular injury',
  world: 'Trauma & Emergency',
  summary: 'Recognise and manage acute traumatic arterial injury of the upper and lower limbs, from haemorrhage control and perfusion assessment to imaging, revascularisation, associated tissue injury and postoperative surveillance.',
  objectives: [
    'Recognise hard and soft signs of traumatic arterial injury.',
    'Perform and document a structured vascular and neurological examination.',
    'Choose when immediate exploration is required and when vascular imaging is appropriate.',
    'Describe principles of haemorrhage control and damage-control coordination.',
    'Select primary repair, interposition grafting or other revascularisation strategies according to the injury.',
    'Coordinate vascular repair with fracture stabilisation and soft-tissue reconstruction.',
    'Recognise reperfusion injury, compartment syndrome and early repair failure.',
    'Present a safe multidisciplinary plan for limb-threatening vascular trauma.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Open fractures and orthoplastic care', 'Mangled extremity and salvage decisions', 'Compartment syndrome', 'Hand vascular anatomy'],
  tags: ['vascular injury', 'arterial trauma', 'haemorrhage control', 'limb ischaemia', 'CTA', 'vascular repair', 'vein graft', 'revascularisation', 'reperfusion injury'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 65,
  uemsCompetencies: [
    'UEMS 2024 Lower Limb (pp. 110–114): assess vascular status in acute lower-limb injury, integrate vascular findings into complex trauma management and understand the vascular injury and amputation module.',
    'UEMS 2024 Hand Surgery and Microsurgery (pp. 84–95, 121–123): manage complex upper-limb trauma, revascularisation and microsurgical vessel repair.',
    'UEMS 2024 critical conditions (pp. 151–152): emergency management of complex lower-limb trauma and upper-limb trauma including revascularisation.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch100', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pageRange: 'pp. 1390–1393', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch100', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 100: Vascular Disorders of the Upper Extremity', pageRange: 'pp. 874–879', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Assessment and primary management; Vascular injuries and amputation', pageRange: 'pp. 110–114', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-hand-microsurgery', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery and Microsurgery — emergency revascularisation and microsurgical vessel repair', pageRange: 'pp. 84–95, 121–123', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'vi-priorities',
      title: '1. First priorities in traumatic vascular injury',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Traumatic arterial injury can cause life-threatening haemorrhage or rapid limb ischaemia. Start with the whole patient: resuscitation and control of major bleeding take priority over definitive limb reconstruction. At the same time, identify a threatened limb early and activate the appropriate trauma, vascular, orthopaedic and plastic surgery teams. Record the time of injury, the time perfusion was lost if known, and every intervention that may affect circulation.',
      bullets: [
        'Treat life-threatening haemorrhage and associated injuries first.',
        'Recognise that ongoing bleeding and acute limb ischaemia are time-critical.',
        'Call vascular and orthoplastic support early; involve interventional radiology when appropriate.',
        'Document injury time, ischaemia time, examination findings and response to interventions.',
        'Do not allow diagnostic work-up to delay treatment of a clearly threatened limb.'
      ]
    ,
 checkpoint: { question: "A patient has an extremity wound with active arterial bleeding and a cold distal limb. What are your first priorities?", expectedAnswer: "Resuscitate and control life-threatening haemorrhage while recognising the threatened limb and activating trauma, vascular, orthopaedic and plastic surgery teams.", explanation: "Record injury and ischaemia times; limb reconstruction follows immediate life-saving priorities." },
 },
    {
      id: 'vi-mechanism-anatomy',
      title: '2. Mechanism, anatomy and associated injury',
      kind: 'anatomy',
      estimatedMinutes: 5,
      content: 'Penetrating injuries may directly lacerate an artery. Blunt trauma can produce intimal damage, thrombosis, dissection or delayed pseudoaneurysm. Fractures and dislocations can injure adjacent named vessels; the brachial artery is particularly vulnerable around a supracondylar humeral fracture. In the lower limb, assess the arterial pathway and distal perfusion in relation to the level of injury. Vascular damage often coexists with nerve, bone and soft-tissue injury, so an isolated vessel repair rarely represents the whole treatment plan.',
      bullets: [
        'Relate the wound, fracture or dislocation to nearby named vessels.',
        'Consider penetrating laceration and blunt intimal injury or thrombosis.',
        'Examine associated nerves, tendons, bone, joints and soft-tissue cover.',
        'Remember that collateral circulation and anatomical variation can mask a major injury.',
        'Assess the whole limb and every distal territory, not only the wound.'
      ]
    ,
 checkpoint: { question: "A patient has a supracondylar humeral fracture with a poorly perfused hand. Which artery is particularly at risk?", expectedAnswer: "The brachial artery, which is vulnerable around a supracondylar humeral fracture.", explanation: "Vascular injury often coexists with nerve, bone and soft-tissue injury." },
 },
    {
      id: 'vi-clinical-assessment',
      title: '3. Clinical assessment: hard and soft signs',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Inspect for active or persistent arterial bleeding, an expanding or pulsatile haematoma, bruit or thrill, and signs of distal ischaemia. Assess colour, temperature, capillary refill, pulses, Doppler signals, motor function and sensation, comparing with the opposite limb. Hard signs include active arterial haemorrhage, an expanding haematoma, a bruit or thrill, and clear distal ischaemia such as absent pulses with a cold, pale or poorly perfused limb. Soft signs include a history of significant bleeding, a stable haematoma, proximity to a named vessel, an associated nerve deficit or an abnormal but not absent pulse. Repeat the examination after reduction, splinting, resuscitation and any vascular intervention.',
      bullets: [
        'Hard signs: active arterial bleeding, expanding haematoma, bruit/thrill or clear distal ischaemia.',
        'Soft signs: proximity to a named vessel, prior bleeding, stable haematoma, nerve deficit or pulse asymmetry.',
        'Document pulse quality, Doppler signal, capillary refill, colour, temperature, sensation and motor function.',
        'A palpable pulse does not exclude intimal injury, partial obstruction or distal embolisation.',
        'Reassess after every intervention and document change.'
      ]
    ,
 checkpoint: { question: "What are the hard signs of extremity arterial injury?", expectedAnswer: "Active arterial haemorrhage, expanding haematoma, bruit or thrill, and clear distal ischaemia such as absent pulses with a cold, pale or poorly perfused limb.", explanation: "Hard signs generally require urgent operative or endovascular management rather than imaging that delays treatment." },
 },
    {
      id: 'vi-haemorrhage',
      title: '4. Immediate haemorrhage control and damage control',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'For external extremity haemorrhage, apply firm direct pressure and use appropriate wound packing or a tourniquet for life-threatening bleeding when indicated by the trauma protocol. Do not blindly clamp a bleeding wound because adjacent nerves and vessels may be damaged. Resuscitate the patient and correct shock while preparing definitive control. In a physiologically unstable patient with complex injuries, the sequence may need to prioritise rapid haemorrhage control and temporary restoration of perfusion before a definitive reconstruction. The exact approach depends on injury pattern, physiology and local vascular-trauma capability.',
      bullets: [
        'Use direct pressure and protocol-based wound packing or tourniquet when indicated.',
        'Avoid blind clamping of deep wounds.',
        'Activate major haemorrhage resuscitation when required.',
        'Coordinate damage-control decisions with the trauma and vascular teams.',
        'A temporary vascular shunt may be considered in selected damage-control situations when definitive repair must be deferred.'
      ]
    ,
 checkpoint: { question: "How should life-threatening external extremity haemorrhage be controlled initially?", expectedAnswer: "Firm direct pressure, appropriate wound packing or haemostatic dressing, and a tourniquet when indicated by trauma protocol and training.", explanation: "Avoid blind clamping because adjacent nerves and vessels may be injured." },
 },
    {
      id: 'vi-imaging',
      title: '5. Investigations and imaging without harmful delay',
      kind: 'comparison',
      estimatedMinutes: 6,
      content: 'A patient with hard signs and a threatened limb generally requires urgent operative or endovascular management; imaging must not delay treatment. In a stable patient with equivocal findings, CT angiography is a rapid way to define the level and pattern of injury. Duplex ultrasound can provide useful information in selected accessible vessels and stable patients. Catheter angiography gives detailed distal vessel information and can allow treatment in the same session, but it is invasive. Choose the study that answers the clinical question and does not compromise time to revascularisation.',
      table: {
        headers: ['Investigation', 'Useful role', 'Important limitation'],
        rows: [
          ['Clinical examination and Doppler', 'Immediate bedside assessment and serial comparison', 'A signal alone does not guarantee adequate distal perfusion'],
          ['Duplex ultrasound', 'Selected stable patients and accessible vessels', 'Operator and access dependent; may be limited by wounds or dressings'],
          ['CT angiography', 'Rapid anatomical mapping in a stable patient with uncertain injury', 'Contrast and radiation; should not delay urgent treatment'],
          ['Catheter angiography', 'Detailed distal assessment and possible simultaneous intervention', 'Invasive, with access, contrast and radiation risks']
        ]
      },
      bullets: [
        'Hard signs or an immediately threatened limb: do not delay definitive management for imaging.',
        'Stable, equivocal presentation: CTA is commonly useful.',
        'Use Doppler as an adjunct to, not a replacement for, clinical examination.',
        'Discuss catheter angiography when distal detail or endovascular treatment is required.'
      ]
    ,
 checkpoint: { question: "A haemodynamically stable patient has equivocal vascular findings after limb trauma. Which imaging test is often the rapid first-line study?", expectedAnswer: "CT angiography, selected according to the injury and patient; duplex ultrasound may help in accessible vessels.", explanation: "Hard signs and a threatened limb should not be delayed for imaging." },
 },
    {
      id: 'vi-operative-repair',
      title: '6. Principles of arterial repair and revascularisation',
      kind: 'clinical-application',
      estimatedMinutes: 8,
      content: 'The repair depends on the vessel, injury length, tissue condition and distal perfusion. A short damaged segment may be resected and repaired primarily after mobilisation, provided the anastomosis is tension-free. A longer defect may require an interposition graft, commonly using autologous vein. In the forearm, repair of radial and ulnar arteries is preferred when feasible; at minimum, restore reliable perfusion and assess the palmar arch and digital circulation. Lower-limb reconstruction must restore adequate inflow to the threatened distal tissues. Remove clearly nonviable tissue and ensure the repair is not left exposed in an inadequate soft-tissue envelope.',
      bullets: [
        'Avoid a tensioned primary anastomosis.',
        'Use an interposition vein graft when direct repair would be under tension or the defect is too long.',
        'In forearm injuries, preserve or restore radial and ulnar arterial supply when feasible.',
        'Confirm distal perfusion after repair using clinical examination and Doppler.',
        'Cover the repair with vascularised tissue when the soft-tissue envelope is inadequate.'
      ]
    ,
 checkpoint: { question: "A short arterial segment is damaged and can be mobilised without tension. What repair may be appropriate?", expectedAnswer: "Resection of the damaged segment followed by tension-free primary repair; a longer defect may require an interposition graft, commonly autologous vein.", explanation: "The repair depends on vessel, injury length, tissue condition and distal perfusion." },
 },
    {
      id: 'vi-associated-injuries',
      title: '7. Coordinate vascular repair with bone and soft-tissue treatment',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Vascular injury commonly occurs with fractures, dislocations, nerve damage and major soft-tissue loss. The sequence must be agreed by the orthopaedic, vascular and plastic surgery teams. A displaced fracture may need reduction to relieve kinking or compression and to permit a durable vascular repair. However, prolonged ischaemia must be avoided. Stabilisation, revascularisation, debridement and soft-tissue coverage should be planned as one pathway, with the order adapted to haemodynamic stability, contamination, vessel condition and the time required for each procedure.',
      bullets: [
        'Coordinate reduction and stabilisation with vascular repair rather than treating each injury in isolation.',
        'Avoid unnecessary delay to restoration of perfusion.',
        'Plan debridement and durable soft-tissue coverage around the vascular reconstruction.',
        'Involve orthopaedic, vascular, plastic surgery and interventional teams as indicated.',
        'Keep the salvage decision separate from the technical question of whether a vessel can be repaired.'
      ]
    ,
 checkpoint: { question: "A displaced fracture is kinking the artery in a limb with prolonged ischaemia. How should the teams plan treatment?", expectedAnswer: "Coordinate urgent fracture reduction or stabilisation with vascular repair, debridement and soft-tissue coverage, adapting the sequence to haemodynamic stability and ischaemia time.", explanation: "The pathway must avoid prolonged ischaemia while enabling a durable repair." },
 },
    {
      id: 'vi-reperfusion',
      title: '8. Reperfusion injury, compartment syndrome and fasciotomy',
      kind: 'pitfall',
      estimatedMinutes: 6,
      content: 'Restoring blood flow after a period of ischaemia can produce reperfusion-related oedema and systemic effects. The limb may become tense and painful, and compartment syndrome can develop or worsen after revascularisation. Assess the muscle compartments and neurological status before and after repair, and maintain a low threshold for urgent reassessment if pain, swelling, passive stretch pain or neurological deficit progresses. Fasciotomy is considered when compartment syndrome is present or the risk is sufficiently high in the clinical context; it is not an automatic step for every arterial repair.',
      bullets: [
        'Reassess for compartment syndrome before and after revascularisation.',
        'Watch for increasing pain, tense compartments, pain on passive stretch and evolving neurological deficit.',
        'Do not rely on pulses to exclude compartment syndrome.',
        'Use compartment pressure measurement when the clinical examination is unreliable or equivocal.',
        'Fasciotomy is guided by the clinical risk and findings, not performed automatically in every case.'
      ]
    ,
 checkpoint: { question: "After revascularisation, the limb becomes tense and increasingly painful. What complication must you urgently assess?", expectedAnswer: "Reperfusion-related compartment syndrome; reassess pain, swelling, passive stretch, neurological function and compartment status and perform fasciotomy when indicated.", explanation: "Compartment syndrome can develop or worsen after restoration of blood flow." },
 },
    {
      id: 'vi-monitoring',
      title: '9. Postoperative monitoring and early failure',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'After repair, document a clear baseline of distal perfusion and neurological function and continue frequent observations according to the vascular team protocol. Monitor colour, temperature, capillary refill, Doppler signals, pain, swelling and motor-sensory function. A new loss or deterioration of Doppler signal, increasing pain, pallor, coolness or sensory change may indicate thrombosis, recurrent ischaemia, bleeding or compartment syndrome. Escalate immediately; do not wait for routine review when perfusion deteriorates.',
      bullets: [
        'Record the postoperative vascular examination and the intended observation frequency.',
        'Escalate immediately for new pain, pallor, coolness, signal loss or neurological deterioration.',
        'Consider thrombosis, recurrent bleeding, graft failure and compartment syndrome.',
        'Coordinate antithrombotic management with the vascular team and injury-specific bleeding risk.',
        'Plan rehabilitation and surveillance of associated nerve, bone and soft-tissue injuries.'
      ]
    ,
 checkpoint: { question: "After arterial repair, the distal Doppler signal disappears and the hand becomes cool. What should you do?", expectedAnswer: "Escalate immediately and assess for thrombosis, recurrent ischaemia, bleeding or compartment syndrome; urgent re-exploration may be required.", explanation: "Do not wait for routine review when perfusion deteriorates." },
 },
    {
      id: 'vi-board-framework',
      title: '10. A structured oral-board answer',
      kind: 'recall',
      estimatedMinutes: 5,
      content: 'Start with life-threatening bleeding and resuscitation. State the mechanism and the likely vessel at risk. Present the hard and soft signs and a complete distal neurovascular examination. Explain whether the patient needs immediate exploration or imaging because the findings are equivocal and the patient is stable. Describe haemorrhage control, vascular repair options and the need to coordinate fracture stabilisation and soft-tissue coverage. Finish with reperfusion risks, compartment syndrome, postoperative surveillance and the multidisciplinary plan.',
      bullets: [
        'Life and haemorrhage control first.',
        'Identify the vessel and document distal perfusion and neurology.',
        'Hard signs: urgent definitive management; do not delay for imaging.',
        'Stable equivocal findings: choose appropriate vascular imaging.',
        'Restore flow with a tension-free repair and coordinate all associated injuries.',
        'Monitor for thrombosis, reperfusion injury and compartment syndrome.'
      ]
    ,
 checkpoint: { question: "What elements should a structured oral-board answer include for traumatic vascular injury?", expectedAnswer: "Resuscitation and bleeding control, mechanism and vessel at risk, hard/soft signs and neurovascular examination, decision for immediate exploration versus imaging, repair options, associated injuries, reperfusion risk and postoperative monitoring.", explanation: "The answer should show safe prioritisation and coordinated multidisciplinary management." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'vi-q01', type: 'single-best-answer',
      prompt: 'A patient has an expanding forearm haematoma, active arterial bleeding and an absent distal pulse after penetrating trauma. What is the next step?',
      options: ['Arrange outpatient duplex ultrasound', 'Urgent operative vascular management', 'Observe for 6 hours', 'Perform Allen testing before treatment', 'Wait for CTA regardless of clinical condition'],
      correctIndex: 1,
      answer: 'Urgent operative vascular management',
      explanation: 'Active arterial bleeding, an expanding haematoma and distal ischaemia are hard signs. Imaging should not delay definitive haemorrhage control and restoration of perfusion.',
      sourceTopic: 'Hard signs', weakPointTags: ['hard-signs', 'emergency-management'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q02', type: 'single-best-answer',
      prompt: 'A stable patient has a penetrating wound close to the femoral artery, normal distal pulses and no active bleeding. There is a stable haematoma. What is the most appropriate next investigation?',
      options: ['No further assessment is needed', 'CT angiography', 'Routine MRI in 6 weeks', 'Electromyography', 'Plain radiograph only'],
      correctIndex: 1,
      answer: 'CT angiography',
      explanation: 'A stable haematoma and proximity to a named vessel are soft signs. In a stable patient, CTA can define whether an arterial injury is present and guide the next step.',
      sourceTopic: 'Imaging', weakPointTags: ['soft-signs', 'cta'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'vi-q03', type: 'single-best-answer',
      prompt: 'Which finding is a hard sign of arterial injury?',
      options: ['Wound close to a named artery alone', 'A stable, non-expanding haematoma', 'Expanding haematoma with distal ischaemia', 'A superficial abrasion', 'A normal symmetrical Doppler examination'],
      correctIndex: 2,
      answer: 'Expanding haematoma with distal ischaemia',
      explanation: 'An expanding haematoma and impaired distal perfusion strongly indicate significant arterial injury and require urgent management.',
      sourceTopic: 'Clinical assessment', weakPointTags: ['hard-signs'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q04', type: 'single-best-answer',
      prompt: 'A short arterial segment is injured. After debridement and mobilisation, the ends can be joined without tension. Which repair is appropriate?',
      options: ['Tension-free primary repair', 'Leave the vessel discontinuous', 'Apply a skin graft over the artery', 'Perform routine ligation in every limb', 'Use a long synthetic graft regardless of vessel size'],
      correctIndex: 0,
      answer: 'Tension-free primary repair',
      explanation: 'A short defect can be repaired primarily after mobilisation if the anastomosis is tension-free. Tension risks narrowing and thrombosis.',
      sourceTopic: 'Arterial repair', weakPointTags: ['primary-repair'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q05', type: 'single-best-answer',
      prompt: 'A segmental arterial defect is too long for a tension-free primary anastomosis. What is the usual reconstructive principle?',
      options: ['Close the skin and observe', 'Use an interposition graft, commonly autologous vein', 'Apply a tourniquet for 24 hours', 'Ligate the vessel in every case', 'Perform a nerve graft'],
      correctIndex: 1,
      answer: 'Use an interposition graft, commonly autologous vein',
      explanation: 'An interposition conduit restores continuity without tension. The graft choice and route depend on the vessel, contamination, available conduit and vascular-team plan.',
      sourceTopic: 'Arterial repair', weakPointTags: ['vein-graft'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q06', type: 'single-best-answer',
      prompt: 'A child has a supracondylar humeral fracture. The hand remains poorly perfused after reduction. What is the next step?',
      options: ['Routine outpatient review', 'Urgent operative exploration of the neurovascular structures', 'Wait for collateral circulation to develop', 'Begin hand therapy', 'Perform elective nerve conduction studies'],
      correctIndex: 1,
      answer: 'Urgent operative exploration of the neurovascular structures',
      explanation: 'Persistent poor perfusion after reduction suggests ongoing brachial artery compromise. The artery and associated structures require urgent exploration and management.',
      sourceTopic: 'Paediatric vascular injury', weakPointTags: ['paediatric-injury', 'brachial-artery'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q07', type: 'single-best-answer',
      prompt: 'After revascularisation of a severely injured lower limb, the calf becomes tense and the patient develops increasing pain on passive stretch. What complication must be urgently assessed?',
      options: ['Raynaud phenomenon', 'Compartment syndrome', 'Glomus tumour', 'Venous malformation', 'Thoracic outlet syndrome'],
      correctIndex: 1,
      answer: 'Compartment syndrome',
      explanation: 'Ischaemia and reperfusion can cause tissue oedema and raised compartment pressure. This is a limb-threatening emergency and requires urgent assessment.',
      sourceTopic: 'Reperfusion', weakPointTags: ['compartment-syndrome', 'reperfusion'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'vi-q08', type: 'single-best-answer',
      prompt: 'Which statement about Doppler signals after limb trauma is most accurate?',
      options: ['Any signal proves normal tissue perfusion', 'A signal excludes intimal injury', 'Interpret the signal with the clinical examination and distal perfusion', 'Doppler replaces pulse examination', 'A normal proximal signal proves all digits are perfused'],
      correctIndex: 2,
      answer: 'Interpret the signal with the clinical examination and distal perfusion',
      explanation: 'A Doppler signal may persist despite partial obstruction or distal embolisation. Assess the whole limb, including colour, temperature, capillary refill and neurological function.',
      sourceTopic: 'Vascular examination', weakPointTags: ['doppler', 'clinical-assessment'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    },
    {
      id: 'vi-q09', type: 'single-best-answer',
      prompt: 'A patient has a combined open fracture, arterial injury and major soft-tissue loss. Which planning principle is most appropriate?',
      options: ['Each specialty should operate independently', 'Coordinate stabilisation, revascularisation, debridement and coverage as one multidisciplinary plan', 'Delay vascular treatment until the flap is designed', 'Treat the fracture and ignore distal perfusion', 'Perform definitive coverage before assessing the artery'],
      correctIndex: 1,
      answer: 'Coordinate stabilisation, revascularisation, debridement and coverage as one multidisciplinary plan',
      explanation: 'The order and techniques must be coordinated because bone stability, vessel patency and viable soft-tissue cover are interdependent. Prolonged ischaemia must be avoided.',
      sourceTopic: 'Combined injuries', weakPointTags: ['orthoplastic-planning', 'mdt'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'vi-q10', type: 'single-best-answer',
      prompt: 'Several hours after arterial repair, the limb becomes pale and cool and the Doppler signal is lost. What is the priority?',
      options: ['Routine review the next morning', 'Urgent reassessment for thrombosis or recurrent ischaemia', 'Start mobilisation', 'Assume normal postoperative change', 'Remove the limb dressing and discharge'],
      correctIndex: 1,
      answer: 'Urgent reassessment for thrombosis or recurrent ischaemia',
      explanation: 'New loss of perfusion after repair may indicate thrombosis or graft failure. Immediate escalation is required to protect the limb.',
      sourceTopic: 'Postoperative monitoring', weakPointTags: ['graft-failure', 'postoperative-monitoring'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch100'
    }
  ],
  oralChallenge: 'A patient sustains a high-energy lower-limb injury with an open tibial fracture, active arterial bleeding and a cold foot. Present your immediate priorities, vascular examination, decision about imaging versus exploration, haemorrhage control, revascularisation options, coordination with fracture stabilisation and soft-tissue coverage, and postoperative risks.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
