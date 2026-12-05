import type { PlasticSurgeryLesson } from './lessonSchema';

export const softTissueTraumaLesson: PlasticSurgeryLesson = {
  id: 'soft-tissue-trauma',
  topic: 'Soft-tissue trauma',
  world: 'Trauma & Emergency',
  summary: 'Assessment and early management of acute extremity soft-tissue wounds, from mechanism and tissue viability to irrigation, debridement, closure strategy and temporary wound care.',
  objectives: [
    'Take a focused history and classify an acute soft-tissue injury by mechanism, depth, contamination and tissue loss.',
    'Assess the wound and the surrounding limb, including associated tendon, nerve, vascular, joint and bone injury.',
    'Recognise tissue viability and perform conservative, systematic wound preparation.',
    'Choose an appropriate irrigation and debridement strategy.',
    'Select primary closure, delayed primary closure, secondary healing, grafting or flap reconstruction according to the wound and patient.',
    'Plan temporary wound care, reassessment and follow-up while avoiding preventable complications.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Wound healing', 'Basic limb anatomy'],
  tags: ['soft-tissue trauma', 'extremity wounds', 'wound assessment', 'irrigation', 'debridement', 'wound closure', 'tissue viability'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 55,
  uemsCompetencies: [
    'UEMS 2024 Lower Limb — Assessment and Primary Management of Lower Limb Injuries (pp. 110–111): focused history, clinical assessment, injury severity, vascular and neurological assessment, recognition of life-threatening injury and initial management.',
    'UEMS 2024 Lower Limb — Debridement, Stabilisation and Compartment Syndrome (pp. 111–112): wound assessment, temporary dressings, tissue preservation and systematic debridement principles. Open-fracture-specific operative pathways are reserved for the dedicated orthoplastic lesson.',
    'UEMS 2024 Skin and Soft Tissue Surgery (pp. 127 onward): wound evaluation and soft-tissue management competencies are supporting context; this lesson remains focused on acute traumatic wounds.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch2', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 2: General Management of Complex Wounds', pageRange: '12–19', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch17', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pageRange: '225–228', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch2', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 2: General Management of Complex Wounds', pageRange: '17–19', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch17', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 17: Basics of Plastic Surgery Wound Closure', pageRange: '158–165', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Assessment and Primary Management; Debridement, Stabilisation and Compartment Syndrome', pageRange: '110–112', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'stt-scope',
      title: '1. Scope and priorities in extremity soft-tissue trauma',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'This lesson addresses acute soft-tissue wounds of the extremities after the patient has undergone the initial trauma assessment. The aim is to preserve viable tissue, identify associated structural injury, reduce contamination and choose a safe wound-management plan. A wound is not assessed in isolation: the mechanism, energy transfer, depth, tissue loss, perfusion, contamination and the patient’s physiological state all matter. A small skin opening can hide deeper injury. Conversely, dramatic skin damage does not by itself define the full functional prognosis.',
      bullets: [
        'Complete the whole-patient primary survey before detailed limb wound management.',
        'Describe the wound and assess the whole limb, not only the visible skin defect.',
        'Identify associated tendon, nerve, vessel, joint and bone injury.',
        'Preserve tissue when viability is uncertain; avoid premature definitive closure.',
        'Open-fracture classification, fracture fixation and orthoplastic timing are covered in the dedicated Open Fractures and Orthoplastic Care lesson.',
        'Detailed crush and degloving patterns are covered in the dedicated Crush and Degloving lesson.'
      ]
    ,
 checkpoint: { question: "A patient has a small extremity wound after a high-energy mechanism. What should determine the severity assessment and treatment plan?", expectedAnswer: "The mechanism and energy transfer, wound depth and tissue loss, perfusion, contamination, associated structural injury and the patient's physiological state.", explanation: "A small skin opening can hide major deeper injury; assess the whole patient and limb." },
 },
    {
      id: 'stt-mechanism',
      title: '2. Mechanism and wound pattern',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'The mechanism helps predict the zone and depth of injury. Sharp lacerations may have relatively defined margins but can divide important structures. Blunt or crush mechanisms can cause a wider zone of tissue damage than the skin appearance suggests. Abrasions cause superficial tissue loss and may retain particulate matter. Avulsions separate tissue from its bed and require careful assessment of attachment and perfusion. Puncture wounds may have a narrow entry with a deep tract or retained foreign body. Bites are contaminated injuries and require specific infection-risk assessment. High-energy mechanisms should prompt a low threshold to investigate deeper injury.',
      table: {
        headers: ['Pattern', 'Typical feature', 'Important concern'],
        rows: [
          ['Sharp laceration', 'Incised or torn wound with defined edges', 'Tendon, nerve, vessel or joint injury beneath the skin'],
          ['Blunt / crush wound', 'Contusion, bruising and irregular tissue damage', 'A wider zone of injury and delayed tissue necrosis'],
          ['Abrasion', 'Tangential epidermal or dermal loss', 'Embedded debris, contamination and painful dressing care'],
          ['Avulsion', 'Tissue partially or completely separated from its bed', 'Perfusion of the attached tissue and tissue loss'],
          ['Puncture', 'Small external opening with a deeper tract', 'Retained foreign body, deep inoculation or joint penetration'],
          ['Bite', 'Puncture, laceration or crush with oral contamination', 'Polymicrobial infection and deep structural injury']
        ]
      }
    ,
 checkpoint: { question: "A crush injury has a small skin opening but extensive swelling. Why may the zone of injury be larger than the visible wound?", expectedAnswer: "Compression can damage muscle, vessels, nerves and deeper tissues beyond the skin opening, with evolving tissue necrosis.", explanation: "Mechanism predicts depth and extent; do not judge injury severity by skin appearance alone." },
 },
    {
      id: 'stt-history-exam',
      title: '3. Focused history and systematic wound examination',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Ask about the exact mechanism, time and environment of injury, contamination, foreign material, first aid, previous treatment and tetanus immunisation. Record hand dominance, occupation, baseline function, relevant comorbidities, medications, allergies, smoking and factors that may impair healing. Check tetanus status and use Tetanus and rabies considerations for exposure-based prophylaxis decisions. Examine the entire limb and compare with the opposite side when useful. Record wound location, length, width, depth, tissue loss, exposed structures, edge condition, surrounding skin, swelling, contamination and signs of infection. Assess distal perfusion, pulses, capillary refill, temperature, colour, sensation and motor function. Test relevant tendon function and joint movement when safe. Document findings before local anaesthesia, reduction or splinting if these may alter the examination.',
      bullets: [
        'Record mechanism, time, contamination, environment and prior treatment.',
        'Measure and describe the wound, including depth and exposed structures.',
        'Examine distal vascular and neurological status and relevant tendon function.',
        'Look for joint penetration, foreign body and injury extending beyond the visible wound.',
        'Document baseline findings before interventions that may change the examination.',
        'Use radiographs or other imaging when a foreign body, fracture, joint involvement or deeper injury is suspected.'
      ]
    ,
 checkpoint: { question: "What must be documented during the initial assessment of an extremity soft-tissue wound?", expectedAnswer: "Mechanism, time, contamination, foreign material, tetanus status, comorbidities and medications, plus wound dimensions, perfusion, motor and sensory function, tendon and joint integrity.", explanation: "Examine the entire limb and document baseline neurovascular and functional status before intervention." },
 },
    {
      id: 'stt-viability',
      title: '4. Tissue viability and the zone of injury',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'Tissue viability is judged from the combined clinical picture rather than one isolated sign. Assess colour, temperature, capillary refill, dermal bleeding, attachment, tissue consistency and the response to gentle handling. Healthy skin edges are usually supple and demonstrate dermal bleeding when sharply assessed. Viable fat is soft and yellow; tendon should retain a firm structure; viable muscle is contractile and bleeds; healthy bone is hard and may show punctate bleeding. These are operative endpoints, not a reason to remove tissue indiscriminately. Marginal tissue can deteriorate because of evolving microvascular injury. If the boundary between viable and nonviable tissue is unclear, preserve potentially viable tissue, plan reassessment and avoid committing to a reconstruction that depends on uncertain margins.',
      bullets: [
        'Use several clinical signs to judge viability; do not rely on colour alone.',
        'Preserve important structures and avoid unnecessary tissue sacrifice.',
        'Progressive sharp assessment allows repeated judgement of tissue viability.',
        'If the zone of injury is evolving, staged reassessment may be safer than immediate definitive reconstruction.',
        'Do not use electrocautery as the primary debridement tool because it obscures tissue bleeding and may add thermal injury.'
      ],
      table: {
        headers: ['Tissue', 'Desired viable appearance / endpoint', 'Caution'],
        rows: [
          ['Skin', 'Healthy, dense dermis with appropriate bleeding', 'Avoid excessive excision of marginal but potentially viable skin'],
          ['Subcutaneous fat', 'Soft, yellow and viable', 'Devitalised fat can contribute to infection and dead space'],
          ['Tendon', 'Firm, solid substance', 'Preserve functional tendon length and gliding structures'],
          ['Muscle', 'Red, contractile and bleeding', 'Assess in the context of mechanism and perfusion'],
          ['Bone', 'Hard, healthy surface with punctate bleeding when assessed', 'Fracture debridement strategy belongs in the open-fracture pathway']
        ]
      }
    ,
 checkpoint: { question: "Which clinical features should be combined when judging tissue viability during debridement?", expectedAnswer: "Colour, temperature, capillary refill, dermal bleeding, attachment, consistency and tissue-specific function such as muscle contractility.", explanation: "No single sign is sufficient; assess skin, fat, tendon, muscle and bone according to their tissue characteristics." },
 },
    {
      id: 'stt-irrigation',
      title: '5. Irrigation, foreign-body removal and wound preparation',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'The goals of irrigation are to remove visible debris, reduce the contaminant burden and allow a reliable wound assessment. Expose the wound adequately, provide analgesia or anaesthesia and use an appropriate volume of irrigation fluid. Sterile saline or clean water may be used according to the clinical setting and local protocol. There is no universal requirement for aggressive high-pressure irrigation; use a method that clears debris without causing avoidable tissue damage. Remove embedded particulate matter carefully, using adequate lighting and magnification when helpful. Consider imaging if the history or examination suggests a retained radiopaque foreign body. Reassess the wound after irrigation because the true extent may become clearer.',
      bullets: [
        'Analgesia, exposure and adequate lighting are essential for a proper wound assessment.',
        'Irrigate sufficiently to remove visible contamination; avoid traumatic force that damages tissue.',
        'Use saline or clean water according to setting and local protocol.',
        'Remove foreign material carefully; consider imaging when a retained foreign body is suspected.',
        'Reassess depth, tissue viability and associated injury after wound preparation.'
      ]
    ,
 checkpoint: { question: "What are the main goals of irrigation in an acute contaminated extremity wound?", expectedAnswer: "Remove visible debris and foreign material, reduce contaminant burden and permit reliable wound assessment.", explanation: "Use adequate exposure and irrigation without causing avoidable tissue damage; remove embedded material carefully." },
 },
    {
      id: 'stt-debridement',
      title: '6. Debridement principles',
      kind: 'clinical-application',
      estimatedMinutes: 7,
      content: 'Debridement removes clearly nonviable tissue and foreign material while preserving healthy structures. It may be surgical, mechanical, autolytic or enzymatic depending on the wound and clinical objective. For acute traumatic wounds requiring operative debridement, use a systematic approach with sharp instruments and progressive tissue removal. Maintain the ability to assess tissue bleeding and viability during the procedure. Avoid using monopolar cautery to perform the debridement itself; electrocautery may be used for haemostasis after viable margins have been assessed. Do not confuse a clean-looking surface with a fully assessed wound. Re-examine deeper structures and the full wound cavity, and plan a second look when tissue viability remains uncertain.',
      bullets: [
        'Remove nonviable tissue and foreign material; preserve viable tissue.',
        'Use sharp, progressive debridement to maintain assessment of bleeding and tissue quality.',
        'Avoid monopolar electrocautery as the debridement instrument.',
        'Reassess the full wound, including deeper pockets and exposed structures.',
        'Plan staged reassessment when viability is uncertain rather than forcing a definitive closure.'
      ]
    ,
 checkpoint: { question: "What is the central principle of surgical debridement in a traumatic wound?", expectedAnswer: "Remove clearly nonviable tissue and foreign material while preserving viable structures, using systematic exposure and reassessment.", explanation: "Avoid indiscriminate excision; tissue viability and the zone of injury may evolve." },
 },
    {
      id: 'stt-closure',
      title: '7. Choosing the wound-closure strategy',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'Closure depends on wound cleanliness, tissue viability, perfusion, tissue loss, tension, dead space, associated injury and patient factors. Primary closure is appropriate when the wound is adequately prepared, viable, sufficiently clean and can be closed without harmful tension. Delayed primary closure may be considered after initial wound care and reassessment when contamination, swelling or uncertain viability makes immediate closure unsuitable. Secondary intention can be appropriate for selected small or shallow wounds but may cause prolonged healing, contraction or distortion. Skin grafting requires a suitable vascularised wound bed and does not replace missing specialised structures. Local, regional or free-flap reconstruction is considered when critical structures need durable coverage or simpler options cannot provide the required function and protection. Do not let the reconstructive option dictate unsafe early closure.',
      table: {
        headers: ['Strategy', 'When it may be suitable', 'Main limitation'],
        rows: [
          ['Primary closure', 'Prepared wound, viable edges, acceptable tension and low residual contamination', 'Unsafe if tissue viability or contamination remains uncertain'],
          ['Delayed primary closure', 'Contaminated, swollen or initially unsuitable wound after reassessment and wound care', 'Requires planned review and may need further debridement'],
          ['Secondary intention', 'Selected small or shallow wounds where contraction is acceptable', 'Longer healing and possible contraction or distortion'],
          ['Skin graft', 'Superficial defect with a vascularised bed and no need to replace specialised structures', 'Cannot reliably cover poorly vascularised or critical exposed structures'],
          ['Flap reconstruction', 'Defect requiring vascularised tissue, durable coverage or replacement of missing tissue', 'Greater operative complexity and donor-site considerations']
        ]
      },
      bullets: [
        'Close without tension and avoid trapping contamination or devitalised tissue.',
        'A wound that is not ready for closure should receive a clear temporary-care and reassessment plan.',
        'Choose reconstruction according to function, durability, patient factors and defect requirements.'
      ]
    ,
 checkpoint: { question: "A wound is contaminated and tissue viability is uncertain. Which closure strategy may be safer than immediate primary closure?", expectedAnswer: "Delayed primary closure after wound care and reassessment, or secondary intention/definitive reconstruction when appropriate to the defect.", explanation: "Closure depends on cleanliness, perfusion, tissue loss, tension, dead space and associated injury." },
 },
    {
      id: 'stt-temporary',
      title: '8. Temporary wound care and reassessment',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'When definitive closure is not appropriate, protect the wound and make the next step explicit. Select a dressing that maintains a suitable wound environment, controls exudate and allows planned reassessment. Negative-pressure wound therapy can be useful as a temporary measure after adequate debridement and haemostasis in selected wounds. It is not a substitute for debridement and should not be applied over exposed unprotected vessels or other structures at risk, an unexplored fistula, untreated malignancy in the wound or uncontrolled infection. Document the wound appearance, tissue viability, dressing choice, planned review and triggers for earlier reassessment. Repeat examination if pain, swelling, perfusion, sensation, movement or systemic condition changes.',
      bullets: [
        'Temporary dressings protect the wound while preserving access for reassessment.',
        'Negative-pressure therapy is an adjunct after appropriate wound preparation, not a replacement for debridement.',
        'Protect exposed critical structures and follow device-specific safety requirements.',
        'Document the next review time and the clinical questions to reassess.',
        'Escalate new pain, progressive swelling, infection, bleeding or neurovascular change.'
      ]
    ,
 checkpoint: { question: "When is negative-pressure wound therapy appropriate in an extremity wound?", expectedAnswer: "As a temporary adjunct after adequate debridement and haemostasis in selected wounds, while definitive closure is organised.", explanation: "It does not replace debridement or coverage and must not be applied over unprotected vulnerable structures." },
 },
    {
      id: 'stt-complications',
      title: '9. Complications, documentation and follow-up',
      kind: 'pitfall',
      estimatedMinutes: 5,
      content: 'Important complications include infection, retained foreign body, tissue necrosis, wound-edge separation, delayed healing, scar problems, stiffness and missed tendon, nerve, vessel or joint injury. Prevention starts with accurate initial assessment, adequate wound preparation, preservation of perfusion, appropriate closure tension and reliable follow-up. Record the mechanism, wound dimensions, contamination, neurovascular and tendon examination, imaging, irrigation and debridement performed, tissue left in situ because viability was uncertain, closure decision, dressing and review plan. Give clear advice about warning signs and the need to return for worsening pain, redness, swelling, discharge, fever, loss of function or altered sensation.',
      bullets: [
        'Missed deep injury may be more disabling than the skin wound itself.',
        'Avoid excessive tension, dead space and closure over uncertain tissue.',
        'Review early when tissue viability or contamination remains uncertain.',
        'Provide written wound-care instructions and clear return precautions.',
        'Document the rationale for primary, delayed or non-closure.'
      ]
    ,
 checkpoint: { question: "A patient returns with increasing pain, wound breakdown and reduced finger movement after wound closure. What complications must be considered?", expectedAnswer: "Infection, retained foreign body, tissue necrosis, dehiscence, stiffness and a missed tendon, nerve, vessel or joint injury.", explanation: "Follow-up should reassess function and perfusion, not only wound appearance." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'stt-q01', type: 'single-best-answer',
      prompt: 'A patient has a deep forearm laceration from broken glass. The skin wound is small, but active finger flexion is weak. What is the most important next step in the local assessment?',
      options: ['Measure only the skin wound length', 'Assess the relevant tendon function and investigate associated deep structural injury', 'Close the skin immediately', 'Apply a topical antibiotic and discharge', 'Assume the weakness is due to pain'],
      correctIndex: 1,
      answer: 'Assess the relevant tendon function and investigate associated deep structural injury',
      explanation: 'The size of the skin opening does not predict the depth of injury. Weak active flexion raises concern for tendon injury and requires a focused functional examination and appropriate specialist assessment before closure.',
      sourceTopic: 'Wound assessment', weakPointTags: ['tendon-injury', 'clinical-examination'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch2'
    },
    {
      id: 'stt-q02', type: 'single-best-answer',
      prompt: 'Which finding most strongly supports that muscle is viable during sharp wound debridement?',
      options: ['Pale colour without contraction', 'Black colour and no bleeding', 'Red tissue that contracts and bleeds', 'Soft tissue with no response to stimulation', 'A dry, leathery appearance'],
      correctIndex: 2,
      answer: 'Red tissue that contracts and bleeds',
      explanation: 'Viable muscle is typically red, contractile and bleeding. No single sign should be interpreted in isolation, but this combination supports viability.',
      sourceTopic: 'Tissue viability', weakPointTags: ['debridement', 'tissue-viability'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch17'
    },
    {
      id: 'stt-q03', type: 'single-best-answer',
      prompt: 'During sharp debridement, which instrument should not be used to remove the wound tissue?',
      options: ['Scalpel', 'Scissors', 'Curette', 'Monopolar electrocautery', 'Rongeur when appropriate for tissue'],
      correctIndex: 3,
      answer: 'Monopolar electrocautery',
      explanation: 'Electrocautery can obscure the bleeding that helps assess viability and may add thermal damage to wound edges. Sharp instruments allow progressive removal and repeated assessment.',
      sourceTopic: 'Debridement', weakPointTags: ['debridement', 'operative-principles'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch17'
    },
    {
      id: 'stt-q04', type: 'single-best-answer',
      prompt: 'A traumatic wound contains visible soil and embedded particles. What is the key aim of initial wound preparation?',
      options: ['Close the skin quickly to isolate the contamination', 'Remove visible debris and foreign material while limiting additional tissue injury', 'Use the highest possible irrigation pressure in every case', 'Avoid reassessment after irrigation', 'Excise all tissue that is bruised'],
      correctIndex: 1,
      answer: 'Remove visible debris and foreign material while limiting additional tissue injury',
      explanation: 'Wound preparation should reduce contamination and allow a reliable assessment. Excessive force or indiscriminate excision can damage tissue without improving wound quality.',
      sourceTopic: 'Irrigation and wound preparation', weakPointTags: ['irrigation', 'foreign-body'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch17'
    },
    {
      id: 'stt-q05', type: 'single-best-answer',
      prompt: 'The wound edges are bruised and tissue viability is uncertain after a high-energy injury. What is the safest closure strategy?',
      options: ['Tight primary closure under tension', 'Immediate flap reconstruction based only on the visible skin defect', 'Preserve potentially viable tissue, protect the wound and arrange planned reassessment', 'Excise all discoloured tissue without further assessment', 'Leave the wound without a dressing or review plan'],
      correctIndex: 2,
      answer: 'Preserve potentially viable tissue, protect the wound and arrange planned reassessment',
      explanation: 'The zone of injury may evolve. Premature excision can sacrifice tissue that survives, while immediate closure may trap tissue that later becomes necrotic. A planned staged approach is safer when viability is unclear.',
      sourceTopic: 'Tissue viability', weakPointTags: ['tissue-viability', 'staged-management'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch17'
    },
    {
      id: 'stt-q06', type: 'single-best-answer',
      prompt: 'Which wound is the best candidate for primary closure?',
      options: ['A heavily contaminated wound with uncertain tissue viability', 'A wound with untreated infection and devitalised tissue', 'A prepared wound with viable edges that can be approximated without harmful tension', 'A wound with exposed unprotected major vessels', 'A wound with progressive necrosis'],
      correctIndex: 2,
      answer: 'A prepared wound with viable edges that can be approximated without harmful tension',
      explanation: 'Primary closure requires an adequately prepared wound bed, viable tissue and acceptable tension. Contamination, infection, uncertain viability or exposed critical structures may require another strategy.',
      sourceTopic: 'Closure strategy', weakPointTags: ['wound-closure', 'decision-making'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch17'
    },
    {
      id: 'stt-q07', type: 'single-best-answer',
      prompt: 'A contaminated wound is not suitable for immediate closure. After wound preparation, which approach may allow closure once the wound has been reassessed?',
      options: ['Delayed primary closure', 'Immediate tight closure', 'Permanent occlusion without review', 'Closure over retained foreign material', 'Routine healing without any dressing'],
      correctIndex: 0,
      answer: 'Delayed primary closure',
      explanation: 'Delayed primary closure allows initial wound care and reassessment before direct closure. It is considered when contamination, swelling or tissue viability makes immediate closure unsuitable.',
      sourceTopic: 'Closure strategy', weakPointTags: ['delayed-primary-closure', 'wound-planning'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch17'
    },
    {
      id: 'stt-q08', type: 'single-best-answer',
      prompt: 'Which statement about negative-pressure wound therapy is most appropriate?',
      options: ['It replaces adequate debridement', 'It should be applied directly over unprotected exposed major vessels', 'It can be used as a temporary adjunct after adequate wound preparation and haemostasis in selected wounds', 'It removes the need for planned reassessment', 'It is suitable for every infected wound without further treatment'],
      correctIndex: 2,
      answer: 'It can be used as a temporary adjunct after adequate wound preparation and haemostasis in selected wounds',
      explanation: 'Negative-pressure therapy can help manage selected wounds between debridement and definitive closure, but it does not replace source control or reassessment and requires attention to contraindications and exposed structures.',
      sourceTopic: 'Temporary wound care', weakPointTags: ['negative-pressure-wound-therapy', 'wound-care'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch2'
    },
    {
      id: 'stt-q09', type: 'single-best-answer',
      prompt: 'Which feature makes a skin graft an unsuitable sole solution for a traumatic defect?',
      options: ['A superficial defect with a healthy vascularised bed', 'A defect that requires vascularised tissue to cover exposed critical structures', 'A wound with healthy granulation tissue', 'A defect with no exposed tendon, bone or hardware', 'A wound with sufficient perfusion'],
      correctIndex: 1,
      answer: 'A defect that requires vascularised tissue to cover exposed critical structures',
      explanation: 'A skin graft depends on a vascularised recipient bed and does not bring its own blood supply. Exposed critical structures may require vascularised flap coverage depending on the local anatomy and condition.',
      sourceTopic: 'Reconstructive options', weakPointTags: ['skin-graft', 'flap-indications'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch2'
    },
    {
      id: 'stt-q10', type: 'single-best-answer',
      prompt: 'A patient returns with increasing pain, swelling and new sensory change around a recently dressed extremity wound. What is the best response?',
      options: ['Reassure because the wound is already dressed', 'Wait until the scheduled routine clinic visit', 'Repeat the limb assessment urgently and investigate a developing complication', 'Remove the dressing and close the skin more tightly', 'Prescribe analgesia without examination'],
      correctIndex: 2,
      answer: 'Repeat the limb assessment urgently and investigate a developing complication',
      explanation: 'New pain, swelling and sensory change may indicate evolving neurovascular compromise, infection or another urgent complication. A dressing does not replace repeat clinical assessment.',
      sourceTopic: 'Reassessment and complications', weakPointTags: ['reassessment', 'neurovascular-compromise'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    }
  ],
  oralChallenge: 'A 28-year-old patient presents after a machinery injury with a deep irregular forearm wound. The patient is stable. There is visible contamination, bruised skin, exposed tendon and reduced sensation in one digital nerve territory. Present your focused assessment, investigations, wound-preparation and debridement principles, closure decision, temporary wound plan and follow-up priorities. Explain which injuries require urgent specialist involvement.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
