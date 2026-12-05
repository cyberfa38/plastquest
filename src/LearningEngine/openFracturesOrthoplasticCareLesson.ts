import type { PlasticSurgeryLesson } from './lessonSchema';

export const openFracturesOrthoplasticCareLesson: PlasticSurgeryLesson = {
  id: 'open-fractures-orthoplastic-care',
  topic: 'Open fractures and orthoplastic care',
  world: 'Trauma & Emergency',
  summary: 'Coordinated emergency, orthopaedic and plastic surgical management of open lower-limb fractures, from early antibiotics and operative debridement to skeletal stabilisation and definitive soft-tissue coverage.',
  objectives: [
    'Recognise the priorities in the initial management of an open lower-limb fracture.',
    'Classify open fractures using the Gustilo-Anderson system and understand its limitations.',
    'Explain the role and timing of antibiotics, imaging and multidisciplinary assessment.',
    'Describe systematic operative debridement and preservation of viable tissue.',
    'Compare temporary and definitive fracture stabilisation strategies.',
    'Plan durable soft-tissue coverage using direct closure, grafts, local flaps or free flaps.',
    'Apply early orthoplastic planning and explain the rationale for a coordinated fix-and-flap approach.',
    'Recognise complications and plan follow-up for bone, soft tissue and function.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Soft-tissue trauma', 'Basic lower-limb anatomy', 'Wound healing'],
  tags: ['open fracture', 'Gustilo-Anderson', 'orthoplastic', 'debridement', 'external fixation', 'fix-and-flap', 'lower limb reconstruction'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 65,
  uemsCompetencies: [
    'UEMS 2024 Lower Limb — Assessment and Primary Management of Lower Limb Injuries (pp. 110–111): ATLS resuscitation, open-fracture classification, antibiotic and debridement timing, investigations, vascular assessment, MDT communication and fracture management.',
    'UEMS 2024 Lower Limb — Debridement and Stabilisation (pp. 111–112): bone and soft-tissue debridement, temporary dressings, preservation of viable tissue, fixation planning and primary amputation recognition.',
    'UEMS 2024 Lower Limb — Soft Tissue Reconstruction (pp. 112–114): zone of injury, angiosomes, local and free flap selection, fixation coordination and complex lower-limb reconstruction.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch67', title: 'Jeffrey E. Janis and Casey T. Kraft, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: '902–916', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch67', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 67: Lower Extremity Reconstruction', pageRange: '592–597', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-lower-limb', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Lower Limb — Assessment and Primary Management; Debridement and Stabilisation; Soft Tissue Reconstruction', pageRange: '110–114', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'ofoc-priorities',
      title: '1. What makes an open fracture an orthoplastic emergency?',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'An open fracture is a fracture that communicates with the external environment through a wound. The visible wound may underestimate the depth and extent of tissue damage. The injury threatens the patient through haemorrhage, vascular compromise, contamination, infection and loss of limb function. The outcome depends on the whole injury: bone, muscle, skin, vessels, nerves, joints and the patient’s physiological state. Orthoplastic care means that orthopaedic and plastic surgeons plan the bone and soft-tissue treatment together from the beginning. This avoids fixation that prevents coverage and coverage that ignores the stability or future reconstruction of the skeleton.',
      bullets: [
        'Start with whole-patient trauma assessment and resuscitation before limb reconstruction.',
        'Control life-threatening haemorrhage and identify threatened limb perfusion.',
        'Give early systemic antibiotics according to local open-fracture protocol and check tetanus status.',
        'Document distal vascular and neurological findings before and after reduction or splinting.',
        'Involve senior orthopaedic and plastic surgical teams early; add vascular, microbiology and other teams when indicated.',
        'Plan bone stability, debridement and soft-tissue coverage as one coordinated pathway.'
      ]
    ,
 checkpoint: { question: "A patient has an open tibial fracture with major soft-tissue loss. What are the immediate priorities before reconstruction?", expectedAnswer: "ATLS resuscitation, control of haemorrhage and threats to life, limb perfusion assessment, antibiotics and coordinated orthoplastic planning.", explanation: "The wound may underestimate the injury; assess bone, muscle, skin, vessels, nerves and joints together." },
 },
    {
      id: 'ofoc-classification',
      title: '2. Classification and injury assessment',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'The Gustilo-Anderson classification is widely used for open fractures. Type I describes a clean wound smaller than 1 cm. Type II describes a wound larger than 1 cm without extensive soft-tissue damage, flaps or avulsion. Type III describes extensive soft-tissue injury and is divided into IIIA, IIIB and IIIC. IIIA has extensive injury but adequate soft-tissue coverage remains possible. IIIB has extensive soft-tissue loss, periosteal stripping and exposed bone, often requiring flap coverage. IIIC includes an arterial injury that requires repair. The classification is most reliable after operative exploration and debridement; do not assign a definitive grade from the emergency-room skin opening alone.',
      table: {
        headers: ['Grade', 'Core description', 'Reconstructive implication'],
        rows: [
          ['I', 'Clean wound less than 1 cm', 'Limited soft-tissue injury is typical, but assess the full injury'],
          ['II', 'Wound greater than 1 cm without extensive soft-tissue damage', 'Assess tissue viability and contamination carefully'],
          ['IIIA', 'Extensive injury with adequate coverage still available', 'Coverage may be achieved without a major flap in selected cases'],
          ['IIIB', 'Extensive soft-tissue loss, periosteal stripping and exposed bone', 'Usually requires vascularised flap coverage'],
          ['IIIC', 'Associated arterial injury requiring repair', 'Urgent vascular restoration and coordinated limb reconstruction']
        ]
      },
      bullets: [
        'The energy transfer, contamination, bone loss and zone of injury matter in addition to wound size.',
        'The classification may change after formal operative assessment.',
        'Byrd classification is another system that emphasises injury energy and soft-tissue damage; it should not replace the Gustilo-Anderson description when that is required.'
      ]
    ,
 checkpoint: { question: "When should the definitive Gustilo-Anderson grade of an open fracture be assigned?", expectedAnswer: "After adequate operative assessment and debridement, when the full extent of soft-tissue injury and contamination is known.", explanation: "The initial grade is provisional because the wound appearance may underestimate tissue damage." },
 },
    {
      id: 'ofoc-initial',
      title: '3. Initial management, antibiotics and investigations',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'After the primary survey, assess the limb systematically. Record mechanism, time, contamination, comorbidities, allergies and pre-injury function. Document pulses, Doppler signals when needed, capillary refill, temperature, colour, motor function and sensation. Photograph the wound according to local policy before applying a sterile saline-moistened dressing; avoid repeated wound exposure and probing in the emergency department. Realign and splint the limb when appropriate, then repeat and document the neurovascular examination. Give intravenous antibiotics as early as possible using the local open-fracture pathway; the choice and duration depend on fracture severity, contamination, allergies and local microbiology policy. Check tetanus immunisation and arrange prophylaxis when indicated. Obtain appropriate radiographs and additional imaging when it changes vascular, skeletal or operative planning.',
      bullets: [
        'Antibiotics should be administered promptly; do not delay them for imaging or formal classification.',
        'Use local protocols for agent, spectrum, allergy alternatives and duration; do not apply one historical regimen to every injury.',
        'Assess vascular injury urgently. Absent or deteriorating perfusion requires immediate senior and vascular input.',
        'Obtain radiographs that include the injured bone and adjacent joints; assess for foreign bodies and bone loss.',
        'Plan appropriate pre-operative investigations and optimise the patient without delaying limb-saving treatment.'
      ]
    ,
 checkpoint: { question: "What must be documented in the initial limb assessment of an open fracture?", expectedAnswer: "Pulses, Doppler signals when needed, capillary refill, temperature, colour, motor and sensory function, wound and contamination, with repeat documentation after realignment or splinting.", explanation: "Photograph according to local policy, apply a sterile dressing and avoid repeated probing or exposure." },
 },
    {
      id: 'ofoc-mdt',
      title: '4. Orthoplastic planning and operative priorities',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'The orthoplastic team should review the patient early and agree the sequence of debridement, skeletal stabilisation, vascular repair when required, fasciotomy when indicated and soft-tissue coverage. The exact order is driven by physiology and the injury. Ischaemia requires urgent restoration of perfusion; unstable fractures need appropriate reduction and stabilisation; devitalised tissue must be removed before definitive reconstruction. A stable skeletal framework makes flap inset and rehabilitation more predictable. External fixation is often useful as a temporary or definitive option when the wound, contamination or injury pattern makes internal fixation unsuitable. Definitive internal fixation may be appropriate when the soft-tissue envelope and contamination status allow it. Do not let a fixed sequence override urgent vascular or life-saving priorities.',
      bullets: [
        'Agree a shared operative plan before definitive fixation or flap design.',
        'Coordinate pin placement and fixation hardware with the planned flap and recipient vessels.',
        'Restore perfusion urgently when there is a critical arterial injury.',
        'Perform fasciotomy when clinically indicated; an open fracture wound does not reliably decompress all compartments.',
        'Consider transfer to a specialist centre if the required orthoplastic, vascular or microsurgical resources are unavailable.'
      ]
    ,
 checkpoint: { question: "Which teams should plan the sequence of treatment for a severe open fracture?", expectedAnswer: "Orthopaedic trauma and plastic surgery teams, with vascular surgery and other specialists as required by the injury.", explanation: "Debridement, fixation, vascular repair, fasciotomy and coverage should be coordinated as one pathway." },
 },
    {
      id: 'ofoc-debridement',
      title: '5. Operative debridement and tissue preservation',
      kind: 'algorithm',
      estimatedMinutes: 8,
      content: 'Thorough debridement is a central determinant of outcome. The operation should provide adequate exposure to assess the entire zone of injury, remove foreign material and excise clearly nonviable skin, fat, muscle and bone while preserving viable structures. Assess muscle using colour, consistency, contractility and bleeding, interpreted together rather than as isolated signs. Evaluate bone viability and preserve fragments with meaningful soft-tissue attachments when appropriate; indiscriminate removal of every small fragment can worsen the defect and impair reconstruction. Extend the wound when necessary for safe inspection and debridement. Irrigate after adequate exposure and debridement. If viability remains uncertain or contamination is severe, plan a second-look procedure rather than forcing definitive closure. Take cultures when clinically indicated, but do not use superficial swabs as a substitute for adequate debridement.',
      bullets: [
        'Expose the full zone of injury; a small skin wound may conceal extensive deep damage.',
        'Remove devitalised and contaminated tissue while preserving viable skin, muscle, tendon, nerve and bone.',
        'Assess muscle viability using the combined clinical features of colour, consistency, contractility and bleeding.',
        'Do not remove all bone fragments automatically; consider attachment, viability, contamination and reconstructive implications.',
        'Plan repeat debridement when tissue viability is evolving or the wound remains contaminated.',
        'Definitive flap coverage should not be placed over inadequately debrided tissue.'
      ]
    ,
 checkpoint: { question: "What is the goal of operative debridement in an open fracture?", expectedAnswer: "Expose the full zone of injury and remove foreign material and clearly nonviable tissue while preserving viable skin, muscle, tendon, nerve, vessels and bone.", explanation: "Assess muscle using colour, consistency, contractility and bleeding together; avoid indiscriminate removal of attached viable bone." },
 },
    {
      id: 'ofoc-fixation',
      title: '6. Fracture stabilisation and temporary wound management',
      kind: 'comparison',
      estimatedMinutes: 6,
      content: 'Fracture stabilisation reduces pain and further tissue injury, maintains length and alignment, and creates a stable platform for soft-tissue reconstruction. Temporary external fixation is commonly used when the patient is physiologically unstable, contamination is severe, repeated debridement is required or definitive fixation cannot safely be completed. Definitive fixation is selected with the orthopaedic team according to fracture pattern, bone loss, contamination, soft-tissue condition and the coverage plan. Temporary dressings, including negative-pressure wound therapy in selected cases, protect the wound between planned operations. A dressing is not definitive treatment and must not delay repeat debridement, vascular repair or coverage of exposed critical structures.',
      table: {
        headers: ['Option', 'Role', 'Key consideration'],
        rows: [
          ['External fixation', 'Temporary or definitive stabilisation', 'Plan pin sites away from future incisions, flap pedicles and recipient vessels'],
          ['Internal fixation', 'Definitive skeletal stability when appropriate', 'Coordinate hardware position and timing with debridement and coverage'],
          ['Temporary dressing / NPWT', 'Protects a prepared wound between stages', 'Does not replace debridement or definitive soft-tissue coverage'],
          ['Antibiotic bead pouch', 'Selected temporary local management adjunct', 'Use as part of a planned multidisciplinary pathway, not as a substitute for systemic care']
        ]
      }
    ,
 checkpoint: { question: "When is temporary external fixation useful in an open fracture?", expectedAnswer: "When the patient is unstable, contamination is severe, serial debridement is needed or definitive fixation cannot safely be completed at the first operation.", explanation: "Stabilisation maintains length and alignment and creates a platform for soft-tissue reconstruction." },
 },
    {
      id: 'ofoc-coverage',
      title: '7. Soft-tissue coverage and flap selection',
      kind: 'clinical-application',
      estimatedMinutes: 8,
      content: 'The reconstructive goal is durable, vascularised coverage of bone, tendons, vessels, joints and fixation material, with dead-space control and preservation of function. Primary closure is suitable only when tissue is viable, contamination is controlled and closure is tension-free. A skin graft can cover a vascularised wound bed but cannot reliably cover bare cortical bone without periosteum, exposed tendon without paratenon, major vessels or hardware without a suitable vascularised layer. Local muscle or fasciocutaneous flaps may be appropriate for selected defects, depending on the zone of injury and available tissue. Free tissue transfer is considered for larger, more distal, complex or composite defects. Assess recipient vessels outside the zone of injury, limb perfusion, venous outflow, angiosomes, donor-site morbidity and the patient\'s physiological reserve.',
      bullets: [
        'Choose coverage according to defect location, size, depth, exposed structures and zone of injury.',
        'Use direct closure only when it is safe and tension-free.',
        'Use a graft only when the recipient bed is adequately vascularised.',
        'Use vascularised flap tissue when critical structures or hardware require durable coverage.',
        'Select local versus free flap based on available tissue, perforators, recipient vessels, defect requirements and donor-site cost.',
        'Coordinate flap design with fixation, incisions and future bone reconstruction.'
      ]
    ,
 checkpoint: { question: "Why is a skin graft insufficient for exposed bare cortical bone or tendon without paratenon?", expectedAnswer: "A graft requires a vascularised wound bed; bare cortical bone, tendon without paratenon, major vessels and hardware need an appropriate vascularised layer or flap.", explanation: "Choose coverage according to the structures exposed, dead space and functional requirements." },
 },
    {
      id: 'ofoc-timing',
      title: '8. Timing: early coverage and the fix-and-flap principle',
      kind: 'key-points',
      estimatedMinutes: 6,
      content: 'Definitive soft-tissue coverage should be achieved early once adequate debridement, skeletal stabilisation and patient resuscitation have been completed. Current orthoplastic pathways aim for coordinated fixation and flap coverage as early as safely possible; many services target a combined fix-and-flap procedure within 48 hours when the patient, wound and team are ready. Coverage should generally be achieved within the first week. Immediate surgery is required for limb-threatening vascular compromise or severe contamination. A short delay may be appropriate for physiological instability, evolving tissue viability or planned repeat debridement. Negative-pressure therapy can temporise selected wounds for a limited period but does not make prolonged delay safe. Historical studies describing specific time windows should be understood in their context, not treated as an inflexible rule.',
      bullets: [
        'Aim for early definitive coverage after adequate debridement and stable fixation.',
        'A coordinated fix-and-flap approach within 48 hours may be achievable in suitable patients and systems.',
        'The first week is a key target for definitive soft-tissue coverage in contemporary pathways.',
        'Do not delay urgent vascular restoration or debridement for scheduling convenience.',
        'Patient physiology, contamination, tissue viability, bone loss and team capability determine the safe sequence.'
      ]
    ,
 checkpoint: { question: "What is the principle of early orthoplastic coverage after an open fracture?", expectedAnswer: "Achieve definitive vascularised coverage as early as safely possible after adequate debridement, stabilisation and resuscitation, often as a coordinated fix-and-flap procedure.", explanation: "Do not delay coverage unnecessarily, but do not cover uncontrolled infection or devitalised tissue." },
 },
    {
      id: 'ofoc-complications',
      title: '9. Complications, rehabilitation and long-term outcomes',
      kind: 'pitfall',
      estimatedMinutes: 6,
      content: 'Complications include deep infection, osteomyelitis, nonunion, malunion, flap loss, wound breakdown, chronic pain, stiffness, neurovascular deficit and amputation. Risk increases with severe soft-tissue injury, bone loss, contamination, infection and polytrauma. Prevention depends on early antibiotics, meticulous debridement, stable fixation, durable coverage and coordinated follow-up. Monitor flap perfusion, wound condition, inflammatory signs, fracture union, alignment, hardware, weight-bearing progression and functional recovery. Rehabilitation should begin as soon as safely possible and involve physiotherapy, occupational therapy and orthopaedic follow-up. Discuss realistic functional outcomes and the possibility of secondary procedures with the patient.',
      bullets: [
        'Watch for infection, flap compromise, nonunion, malunion and loss of function.',
        'Assess both bone healing and the soft-tissue envelope at follow-up.',
        'Coordinate weight-bearing and rehabilitation with fracture stability and reconstruction.',
        'Discuss the likely need for staged procedures and long-term functional rehabilitation.'
      ]
    ,
 checkpoint: { question: "A patient with an open tibial fracture develops persistent drainage and delayed union. Which complications should you investigate?", expectedAnswer: "Deep infection or osteomyelitis, nonunion, malunion, flap or wound breakdown, hardware problems and associated neurovascular dysfunction.", explanation: "Prevention relies on antibiotics, debridement, stable fixation, durable coverage and coordinated follow-up." },
 },
    {
      id: 'ofoc-board',
      title: '10. Presenting an orthoplastic plan to the examiner',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'A clear board answer follows a safe sequence. First state that you will complete ATLS resuscitation and address life-threatening injuries. Then describe the limb: mechanism, wound, contamination, fracture pattern, vascular and neurological status, and associated compartment concerns. Explain that Gustilo-Anderson grading is provisional until operative assessment. Give early antibiotics and tetanus prophylaxis according to local protocol. State that you will involve senior orthopaedic and plastic surgeons and vascular surgery when required. Describe operative exploration, systematic debridement, stabilisation and restoration of perfusion as dictated by the injury. Finish with a specific coverage plan, early timing target, complication surveillance and rehabilitation.',
      bullets: [
        'Lead with patient safety and limb perfusion.',
        'Describe the wound and the whole limb, not only the fracture radiograph.',
        'Explain why the orthopaedic and plastic surgical plans must be made together.',
        'Avoid quoting one historical timing or antibiotic regimen as universal.',
        'State your coverage option and the anatomical reason for choosing it.'
      ]
    ,
 checkpoint: { question: "How should you structure an oral-board answer for a severe open fracture?", expectedAnswer: "Start with ATLS, describe the limb and neurovascular status, give antibiotics and tetanus prophylaxis, state provisional classification, plan debridement and fixation, coordinate coverage and finish with complications and rehabilitation.", explanation: "A clear sequence demonstrates safe prioritisation and orthoplastic decision-making." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'ofoc-q01', type: 'single-best-answer',
      prompt: 'A patient arrives with an open tibial fracture and active external bleeding. What is the first priority?',
      options: ['Assign the final Gustilo grade', 'Begin flap design', 'Control haemorrhage and complete the trauma primary survey', 'Obtain CT angiography before resuscitation', 'Plan definitive internal fixation'],
      correctIndex: 2,
      answer: 'Control haemorrhage and complete the trauma primary survey',
      explanation: 'The limb injury must be managed within whole-patient trauma priorities. Life-threatening haemorrhage and airway, breathing or circulation threats take precedence over fracture classification and reconstruction planning.',
      sourceTopic: 'Initial priorities', weakPointTags: ['trauma-priorities', 'haemorrhage-control'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'ofoc-q02', type: 'single-best-answer',
      prompt: 'A wound has extensive soft-tissue loss, periosteal stripping and exposed tibia. There is no arterial injury requiring repair. Which Gustilo-Anderson grade best describes this pattern?',
      options: ['Type I', 'Type II', 'Type IIIA', 'Type IIIB', 'Type IIIC'],
      correctIndex: 3,
      answer: 'Type IIIB',
      explanation: 'Type IIIB describes extensive soft-tissue injury with periosteal stripping and exposed bone, usually requiring flap coverage. Type IIIC is defined by an arterial injury requiring repair.',
      sourceTopic: 'Gustilo-Anderson classification', weakPointTags: ['open-fracture-classification'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'ofoc-q03', type: 'single-best-answer',
      prompt: 'When should the definitive Gustilo-Anderson grade generally be assigned?',
      options: ['From the wound length at triage', 'From the first photograph alone', 'After operative exploration and assessment of the full injury', 'Only after fracture union', 'From the radiograph without wound assessment'],
      correctIndex: 2,
      answer: 'After operative exploration and assessment of the full injury',
      explanation: 'The skin opening can underestimate deep tissue damage. Formal operative assessment allows the surgeon to judge contamination, tissue loss, periosteal stripping and vascular injury more accurately.',
      sourceTopic: 'Gustilo-Anderson classification', weakPointTags: ['classification', 'operative-assessment'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'ofoc-q04', type: 'single-best-answer',
      prompt: 'What is the most appropriate principle for systemic antibiotic administration in an open fracture?',
      options: ['Wait until the final classification is known', 'Give antibiotics promptly according to the local open-fracture protocol', 'Use the same regimen and duration for every injury', 'Give antibiotics only after flap coverage', 'Use antibiotics instead of operative debridement'],
      correctIndex: 1,
      answer: 'Give antibiotics promptly according to the local open-fracture protocol',
      explanation: 'Early antibiotic administration is an important infection-prevention measure. Agent, spectrum and duration should reflect injury severity, contamination, allergies and local policy; antibiotics do not replace debridement.',
      sourceTopic: 'Initial management', weakPointTags: ['antibiotics', 'infection-prevention'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'ofoc-q05', type: 'single-best-answer',
      prompt: 'A patient has an open tibial fracture with a cold foot and absent distal Doppler signals. What is the key management priority?',
      options: ['Wait for routine flap planning', 'Urgent senior and vascular assessment with restoration of limb perfusion', 'Apply a skin graft', 'Delay intervention until swelling resolves', 'Perform definitive bone grafting'],
      correctIndex: 1,
      answer: 'Urgent senior and vascular assessment with restoration of limb perfusion',
      explanation: 'Critical ischaemia threatens limb viability. Vascular restoration must be prioritised and coordinated with skeletal stabilisation and soft-tissue management; imaging must not create an unsafe delay.',
      sourceTopic: 'Vascular injury', weakPointTags: ['vascular-injury', 'limb-perfusion'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'ofoc-q06', type: 'single-best-answer',
      prompt: 'Which operative principle is most important when preparing a severe open fracture for reconstruction?',
      options: ['Close the skin before assessing deeper tissue', 'Remove all bone fragments regardless of viability', 'Perform systematic debridement of nonviable tissue while preserving viable structures', 'Avoid extending the wound for exposure', 'Use a flap to cover any remaining contamination'],
      correctIndex: 2,
      answer: 'Perform systematic debridement of nonviable tissue while preserving viable structures',
      explanation: 'Thorough debridement reduces the burden of devitalised and contaminated tissue. Preservation of viable bone and soft tissue avoids creating unnecessary defects and supports union and reconstruction.',
      sourceTopic: 'Operative debridement', weakPointTags: ['debridement', 'tissue-preservation'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'ofoc-q07', type: 'single-best-answer',
      prompt: 'Why is early joint planning between orthopaedic and plastic surgeons important?',
      options: ['It allows the plastic surgeon to decide fracture fixation alone', 'It ensures fixation, incisions, recipient vessels and flap coverage are planned together', 'It removes the need for vascular assessment', 'It means every fracture needs a free flap', 'It avoids the need for rehabilitation'],
      correctIndex: 1,
      answer: 'It ensures fixation, incisions, recipient vessels and flap coverage are planned together',
      explanation: 'The fixation construct and surgical approaches can affect flap design, pedicle routing and recipient-vessel access. A shared plan reduces conflict between skeletal stability and durable coverage.',
      sourceTopic: 'Orthoplastic planning', weakPointTags: ['mdt', 'orthoplastic-planning'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    },
    {
      id: 'ofoc-q08', type: 'single-best-answer',
      prompt: 'Which wound is most suitable for a skin graft as the definitive coverage method?',
      options: ['Bare tibial cortex without periosteum', 'Exposed major vessel without vascularised tissue', 'A superficial defect with a healthy vascularised wound bed', 'Exposed fixation hardware without a vascularised layer', 'A deep defect with substantial dead space'],
      correctIndex: 2,
      answer: 'A superficial defect with a healthy vascularised wound bed',
      explanation: 'A graft depends on vascular ingrowth from the recipient bed. Bare avascular structures and dead space generally require vascularised tissue, often a flap.',
      sourceTopic: 'Soft-tissue coverage', weakPointTags: ['skin-graft', 'flap-indications'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'ofoc-q09', type: 'single-best-answer',
      prompt: 'After adequate debridement and skeletal stabilisation, what is the preferred general timing principle for definitive soft-tissue coverage?',
      options: ['Wait until the fracture has united', 'Aim for early coverage, ideally within the first week when patient and wound conditions allow', 'Always wait at least three months', 'Use negative-pressure therapy as definitive treatment', 'Delay until all swelling has disappeared regardless of exposure'],
      correctIndex: 1,
      answer: 'Aim for early coverage, ideally within the first week when patient and wound conditions allow',
      explanation: 'Early definitive coverage is associated with better outcomes. A coordinated fix-and-flap approach may be possible within 48 hours in suitable cases, but physiology, contamination, tissue viability and the need for repeat debridement determine the safe timing.',
      sourceTopic: 'Timing of reconstruction', weakPointTags: ['fix-and-flap', 'timing'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'ofoc-q10', type: 'single-best-answer',
      prompt: 'Which statement about negative-pressure wound therapy in an open fracture is most accurate?',
      options: ['It replaces surgical debridement', 'It guarantees that flap coverage can be delayed without risk', 'It may temporise a properly prepared wound for a short period but does not replace definitive coverage', 'It is a treatment for untreated critical limb ischaemia', 'It removes the need for orthoplastic planning'],
      correctIndex: 2,
      answer: 'It may temporise a properly prepared wound for a short period but does not replace definitive coverage',
      explanation: 'Negative-pressure therapy can protect selected wounds between planned operations. It does not remove devitalised tissue, restore perfusion or provide the durable vascularised coverage required for exposed critical structures.',
      sourceTopic: 'Temporary wound management', weakPointTags: ['negative-pressure-wound-therapy', 'definitive-coverage'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch67'
    },
    {
      id: 'ofoc-q11', type: 'single-best-answer',
      prompt: 'Which finding defines Gustilo-Anderson type IIIC?',
      options: ['A clean wound smaller than 1 cm', 'A wound larger than 1 cm without extensive tissue damage', 'Periosteal stripping and exposed bone without arterial injury', 'An arterial injury requiring repair', 'Any open fracture with a comminuted pattern'],
      correctIndex: 3,
      answer: 'An arterial injury requiring repair',
      explanation: 'Type IIIC is defined by an arterial injury that requires repair, regardless of the soft-tissue coverage category. The vascular problem adds an urgent limb-salvage priority.',
      sourceTopic: 'Gustilo-Anderson classification', weakPointTags: ['classification', 'vascular-injury'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch67'
    },
    {
      id: 'ofoc-q12', type: 'single-best-answer',
      prompt: 'A patient with a severe open tibial fracture is physiologically unstable because of associated chest and abdominal injuries. The limb is perfused and temporarily stabilised. What is the most appropriate reconstructive decision?',
      options: ['Proceed with prolonged free-flap surgery immediately regardless of physiology', 'Prioritise resuscitation and coordinate staged limb management until the patient can safely tolerate definitive reconstruction', 'Discharge with a dressing', 'Delay all antibiotics and debridement', 'Remove the external fixator and wait for union'],
      correctIndex: 1,
      answer: 'Prioritise resuscitation and coordinate staged limb management until the patient can safely tolerate definitive reconstruction',
      explanation: 'The patient\'s overall physiology determines operative tolerance. Temporary stabilisation and wound protection may support staged care, but urgent debridement, perfusion and infection prevention must not be neglected.',
      sourceTopic: 'Orthoplastic decision-making', weakPointTags: ['polytrauma', 'staged-reconstruction'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'uems-2024-lower-limb'
    }
  ],
  oralChallenge: 'A 32-year-old patient sustains a high-energy open tibial fracture with extensive soft-tissue loss and exposed bone. The foot is warm with Doppler signals. Present your trauma priorities, provisional classification, antibiotic and investigation plan, orthoplastic team involvement, operative debridement and fixation strategy, soft-tissue coverage options and timing. Explain how your plan changes if the limb becomes critically ischaemic or the patient is physiologically unstable.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
