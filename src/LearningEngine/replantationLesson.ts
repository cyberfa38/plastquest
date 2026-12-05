import type { PlasticSurgeryLesson } from "./lessonSchema";

export const replantationLesson: PlasticSurgeryLesson = {
  id: "replantation",
  topic: "Replantation",
  world: "Hand & Upper Extremity",
  summary: "A structured approach to digital and upper-limb replantation: indications, injury classification, preservation, ischemia, microsurgical technique, monitoring, complications and functional outcomes.",
  objectives: [
    "Distinguish replantation from revascularisation and identify suitable candidates.",
    "Apply patient-specific and injury-specific factors when choosing replantation or revision amputation.",
    "Use Tamai, Chung and Urbaniak classifications in their correct clinical contexts.",
    "Explain transfer, preservation, ischemia management and preoperative assessment.",
    "Describe the operative sequence, microsurgical vessel assessment and repair principles.",
    "Recognise postoperative vascular compromise and plan urgent management.",
    "Counsel patients about function, complications, rehabilitation and secondary procedures."
  ],
  prerequisites: ["Hand anatomy and biomechanics", "Basic hand examination", "Fingertip and nail-bed injuries", "Microsurgery"],
  tags: ["replantation", "revascularisation", "digital amputation", "Tamai", "Chung", "Urbaniak", "ischemia", "microsurgery", "hand trauma", "ring avulsion"],
  levels: ["beginner", "core-resident", "advanced", "specialist-board"],
  estimatedMinutes: 76,
  uemsCompetencies: [
    "BASIC: targeted hand history and examination; transfer and appropriate handling of an amputated part; preparation of a patient for microsurgery.",
    "INTERMEDIATE: principles of microvascular surgery, ischemia and reperfusion injury, amputation types, principles of replantation, replantation of a clean-cut single digit, management of minor amputations and thrombosis.",
    "ADVANCED: management of complicated replantations, persistent thrombosis, no-reflow phenomenon, revascularisation and replantation of a digit or upper-limb segment, and independent surgical planning."
  ],
  sourceReviewStatus: "reviewed",
  sources: [
    { sourceId: "essentials-2022-ch85", title: "Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)", chapter: "Chapter 85: Replantation", pageRange: "1183–1198", mappingVerified: true, contentInspected: true },
    { sourceId: "essentials-qa-2023-ch85", title: "Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)", chapter: "Chapter 85: Replantation", pageRange: "751–758", mappingVerified: true, contentInspected: true },
    { sourceId: "uems-2024-hand", title: "UEMS European Training Requirements for PRAS, Version 2/2024", chapter: "Hand Surgery", pageRange: "84–85", mappingVerified: true, contentInspected: true },
    { sourceId: "uems-2024-microsurgery", title: "UEMS European Training Requirements for PRAS, Version 2/2024", chapter: "Microsurgery — Microsurgical Repair of the Vessels", pageRange: "121–122", mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: "definition-goals",
      title: "Replantation and revascularisation: the basic distinction",
      kind: "text",
      estimatedMinutes: 3,
      content: "Replantation is the microsurgical replacement of a completely amputated part. Revascularisation restores blood flow to a part that remains attached by a bridge of tissue but has lost adequate circulation. Both require careful assessment of the injury, viable tissue, vessels, ischemia and expected function. Technical survival alone is not success: the aim is a useful, sensate and functional hand or digit.",
      bullets: [
        "Complete amputation: assess for replantation.",
        "Incomplete amputation with vascular compromise: assess for revascularisation.",
        "A technically surviving digit may still have poor function.",
        "Patient preference and realistic functional prognosis are central."
      ],
      checkpoint: {
        question: "A digit remains attached by a skin bridge but has no adequate perfusion. Is this replantation or revascularisation?",
        expectedAnswer: "Revascularisation, because the part remains attached.",
        explanation: "Replantation is used for a completely amputated part; revascularisation restores flow to an incompletely amputated part."
      }
    },
    {
      id: "indications",
      title: "Indications: when should replantation be strongly considered?",
      kind: "key-points",
      estimatedMinutes: 4,
      content: "There are few absolute indications or contraindications. Strong indications include thumb amputation, multiple digit amputation, any amputation in a child, hand amputation through the palm or wrist, a more proximal clean-cut forearm amputation and a single-digit amputation distal to the flexor digitorum superficialis (FDS) insertion. The value of the thumb is particularly high because it provides opposition and a stable post even when motion is limited.",
      bullets: [
        "Prioritise thumb preservation whenever technically reasonable.",
        "Multiple-digit loss may justify replantation to maximise overall hand function.",
        "Make every reasonable attempt in children, except in severe crush or multilevel injury.",
        "A distal single-digit injury beyond the FDS insertion usually has a better functional prognosis than a proximal zone II injury."
      ],
      checkpoint: {
        question: "Which single-digit amputation has a more favourable functional indication for replantation: distal or proximal to the FDS insertion?",
        expectedAnswer: "Distal to the FDS insertion, corresponding to flexor zone I.",
        explanation: "Zone I injuries involve fewer flexor structures and generally have better motion and functional outcomes."
      }
    },
    {
      id: "contraindications",
      title: "Contraindications and revision amputation decisions",
      kind: "comparison",
      estimatedMinutes: 4,
      content: "Factors against replantation include severely crushed or mangled parts, multilevel amputations, major associated trauma or medical comorbidity, prolonged warm ischemia in a proximal part and a single digit amputated proximal to the FDS insertion. A single zone II finger replant often becomes stiff and may require several secondary operations. These are not automatic rules: a musician, a child or a patient with a strong personal or cultural reason may reasonably choose a different option after informed discussion.",
      table: {
        headers: ["Factor", "Clinical implication"],
        rows: [
          ["Severe crush or avulsion", "Extensive vessel and soft-tissue injury; poorer survival and function"],
          ["Multilevel amputation", "Limited reconstructive potential and greater technical burden"],
          ["Single digit proximal to FDS insertion", "Relative contraindication because of stiffness and poor motion"],
          ["Major comorbidity or associated trauma", "Balance operative risk against expected functional benefit"],
          ["Patient preference and occupation", "May change the decision after realistic counselling"]
        ]
      },
      checkpoint: {
        question: "Is a single ring-finger amputation through the proximal phalanx an absolute contraindication to replantation in every adult?",
        expectedAnswer: "No. It is a relative contraindication because functional results may be poor, but individual factors and patient preference matter.",
        explanation: "A stiff digit may be undesirable for some patients, while others may value length for personal, occupational or cultural reasons."
      }
    },
    {
      id: "classification-flexor",
      title: "Flexor tendon zones and fingertip classification systems",
      kind: "comparison",
      estimatedMinutes: 5,
      content: "Always state which classification system you are using. Flexor tendon zone I and zone II are defined by the relationship to the FDS insertion. Tamai and Chung classify fingertip amputation levels according to distal landmarks and the technical difficulty of vascular repair. Their zone numbers are not interchangeable. Tamai zone I is distal to the lunula; Tamai zone II extends from the DIP joint to the lunula. Chung divides distal injuries into zones IA to ID.",
      table: {
        headers: ["System", "Main basis", "Important distinction"],
        rows: [
          ["Flexor tendon zones", "Relationship to FDS insertion and flexor sheath", "Zone I is distal to FDS insertion; zone II is proximal to it"],
          ["Tamai", "Fingertip amputation level", "Zone I is distal to the lunula; zone II is between DIP joint and lunula"],
          ["Chung", "Detailed distal fingertip level", "Zones IA–ID reflect nail landmarks, FDP insertion and FDS insertion"]
        ]
      },
      bullets: [
        "Do not call Tamai zone I the same as flexor tendon zone I without explaining the system.",
        "Use the level to anticipate whether arterial, venous and nerve repair are feasible.",
        "The more distal the injury, the more difficult venous outflow can become."
      ],
      checkpoint: {
        question: "A question describes Tamai zone I. Is this automatically the same as flexor tendon zone I?",
        expectedAnswer: "No. Tamai and flexor tendon zones use different anatomical reference points.",
        explanation: "Tamai is a fingertip amputation classification; flexor zones are based on tendon anatomy."
      }
    },
    {
      id: "chung-tamai-detail",
      title: "Tamai and Chung: what the levels predict",
      kind: "text",
      estimatedMinutes: 4,
      content: "Tamai zone I is distal to the lunula and may require use of the central arterial branch of the distal transverse palmar arch and the volar venous plexus. If venous repair is not possible, options described include arteriovenous shunting, controlled nail-bed bleeding with topical heparin or leech therapy. Tamai zone II lies between the DIP joint and lunula, where digital arteries and dorsal veins may be used. In Chung classification, zone IA passes distal to the lunula through sterile matrix; zone IB crosses the germinal matrix; zone IC is between FDP insertion and the neck of the middle phalanx; zone ID is between the neck of the middle phalanx and FDS insertion.",
      table: {
        headers: ["Chung zone", "Landmark", "Repair difficulty described"],
        rows: [
          ["IA", "Distal to lunula, sterile matrix", "Artery very difficult; vein and nerve impossible"],
          ["IB", "Lunula to root of nail bed, germinal matrix", "Artery difficult; vein and nerve very difficult"],
          ["IC", "FDP insertion to middle-phalanx neck", "Artery and nerve easy; vein difficult"],
          ["ID", "Middle-phalanx neck to FDS insertion", "Artery, vein and nerve easy"]
        ]
      },
      checkpoint: {
        question: "Which structure is usually the main technical problem in the most distal fingertip replants?",
        expectedAnswer: "Venous outflow, because suitable veins may be absent or extremely small.",
        explanation: "Distal replants may have arterial inflow options but lack a repairable vein."
      }
    },
    {
      id: "ring-avulsion",
      title: "Ring avulsion injuries: Urbaniak classification",
      kind: "comparison",
      estimatedMinutes: 4,
      content: "A ring caught on a fixed object can strip skin and soft tissue from proximal to distal. Urbaniak classification describes the severity of the soft-tissue and vascular injury. Type I has adequate circulation. Type II has inadequate circulation and requires revascularisation with repair of injured structures as needed. Type III is complete degloving or complete amputation and has the most controversial prognosis; revision amputation, ray amputation or replantation may be selected according to the actual injury and patient.",
      table: {
        headers: ["Type", "Circulation / injury", "Treatment principle"],
        rows: [
          ["I", "Soft-tissue injury with adequate circulation", "Manage soft-tissue injury"],
          ["II", "Soft-tissue injury without adequate circulation", "Revascularise and repair injured skin, tendon and nerve as required"],
          ["III", "Complete degloving or complete amputation", "Choose revision amputation, ray amputation or replantation individually"]
        ]
      },
      bullets: [
        "Assess the full circumferential injury and the quality of the vessel ends.",
        "Vein grafts or venous flow-through flaps may be needed when vascular compromise is present.",
        "Do not assume that a technically successful Type III replant will provide useful function."
      ]
    ,
 checkpoint: { question: "A ring-avulsion injury has inadequate circulation but the digit remains attached. Which Urbaniak type describes this?", expectedAnswer: "Type II, characterised by inadequate circulation requiring revascularisation.", explanation: "Assess skin, tendon, bone and neurovascular injury; more severe patterns may be unsalvageable." },
 },
    {
      id: "paediatric",
      title: "Paediatric replantation",
      kind: "key-points",
      estimatedMinutes: 3,
      content: "Every reasonable attempt should be made to replant an amputated part in a child. Severe crush injury and multilevel injury remain important exceptions. Children generally have better functional outcomes than adults. Preserve the physis where possible and explain to parents that the replanted digit may grow more slowly than the other digits. In very distal injuries, survival may be possible with composite grafting without microsurgical anastomosis, particularly in children younger than three years.",
      bullets: [
        "Prioritise length, growth potential, sensation and future function.",
        "Avoid a running microvascular suture that may cause stenosis as the child grows.",
        "Nerve repair may not always be required in very distal paediatric injuries.",
        "Discuss the possibility of slower growth of the replanted digit."
      ],
      checkpoint: {
        question: "What growth-related issue should be discussed with parents after paediatric digital replantation?",
        expectedAnswer: "The replanted finger may grow more slowly than the other digits.",
        explanation: "The physis and the effect of vascular injury or repair on growth must be considered."
      }
    },
    {
      id: "transfer",
      title: "Initial trauma care and transfer to a replantation centre",
      kind: "algorithm",
      estimatedMinutes: 4,
      content: "Treat the patient before the amputated part. Perform an ATLS primary and secondary survey, control bleeding with direct pressure and stabilise the patient. Provide early advice to the receiving replantation centre and arrange prompt transfer. Give antibiotics and tetanus prophylaxis as indicated, gently irrigate gross debris and obtain radiographs of the injured hand and amputated part. Avoid repeated manipulation and avoid a digital ring block because it may reduce vascular flow. A tourniquet during transfer should be avoided when bleeding can be controlled by direct pressure and elevation.",
      bullets: [
        "ATLS first: life-threatening injury takes priority over the digit.",
        "Use direct pressure and elevation for bleeding control.",
        "Document injury level, mechanism and time of amputation.",
        "Give clear instructions to the transferring team for preservation of the amputated part.",
        "Do not delay transfer while attempting repeated local exploration."
      ],
      checkpoint: {
        question: "What is the first priority when a patient arrives with a complete hand amputation and associated major trauma?",
        expectedAnswer: "Resuscitation and treatment of life-threatening injuries using ATLS principles.",
        explanation: "The patient's survival and physiological stability take priority over limb salvage."
      }
    },
    {
      id: "preservation",
      title: "How to preserve and transport the amputated part",
      kind: "algorithm",
      estimatedMinutes: 3,
      content: "Gently irrigate visible debris. Wrap the amputated part loosely in saline-moistened gauze, place it in a sealed plastic bag or specimen container, and place that container in a water-and-ice slurry to maintain a temperature near 4°C. The part must not touch ice directly because freezing can cause tissue injury. Avoid soaking the gauze excessively, which can waterlog the tissues. Send the part with the patient and communicate the exact injury time and preservation method.",
      bullets: [
        "Saline-moistened gauze: damp, not saturated.",
        "Use a sealed bag or specimen container.",
        "Cool the sealed container in an ice-water slurry.",
        "Never place the amputated part directly on ice or dry ice.",
        "Record warm and cold ischemia times separately."
      ],
      checkpoint: {
        question: "Should an amputated finger be placed directly on ice?",
        expectedAnswer: "No. It should be wrapped in saline-moistened gauze, sealed in a bag or container and cooled indirectly in an ice-water slurry.",
        explanation: "Direct contact with ice can cause freezing injury and reduce tissue viability."
      }
    },
    {
      id: "ischemia",
      title: "Warm and cold ischemia: why level matters",
      kind: "comparison",
      estimatedMinutes: 4,
      content: "Muscle has high metabolic requirements, so ischemia tolerance decreases as the amount of muscle in the amputated part increases. Digits tolerate ischemia longer than the hand or forearm. A practical warm ischemia guide is approximately 4–6 hours for the forearm, less for the hand and up to about 6–12 hours for a digit. Cooling reduces metabolic demand and may approximately double tolerated ischemia time. Rare prolonged successes have been reported, but they are not targets for routine practice.",
      table: {
        headers: ["Part", "Warm ischemia guide", "Key concern"],
        rows: [
          ["Forearm", "Approximately 4–6 hours", "Large muscle mass and reperfusion injury"],
          ["Hand", "Less tolerant than an isolated digit", "Intrinsic muscle ischemia"],
          ["Digit", "Preferably within 6–12 hours", "Better tolerance because there is little muscle"]
        ]
      },
      bullets: [
        "Minimise warm ischemia and optimise cold ischemia.",
        "Do not use rare prolonged survival reports as routine cut-offs.",
        "For proximal amputations, consider a temporary shunt when rapid reperfusion is needed."
      ]
    ,
 checkpoint: { question: "Why does acceptable ischaemia time differ between a digit and a proximal limb part?", expectedAnswer: "Digits contain little muscle and tolerate longer ischaemia; proximal parts contain more muscle and develop irreversible ischaemic injury sooner.", explanation: "Consider warm and cold ischaemia with level, mechanism and tissue condition." },
 },
    {
      id: "preop",
      title: "Patient evaluation, imaging and informed consent",
      kind: "algorithm",
      estimatedMinutes: 4,
      content: "Record age, hand dominance, occupation, hobbies, prior hand function, comorbidities, medications, allergies, smoking and tetanus status. For the injury, document mechanism, exact time, level, orientation and associated injuries. Examine the patient and amputated part, recording bone, tendon, nerve, vessel and soft-tissue damage. Obtain at least three-view radiographs of the hand and amputated part. Discuss the possibility of conversion to revision amputation, graft requirements, failure, prolonged rehabilitation, time away from work and likely sensory and motor function.",
      bullets: [
        "Avoid repeated manipulation because it may increase vasospasm.",
        "Avoid a digital block in the threatened part; regional anaesthesia may help pain and vasodilation.",
        "Assess whether the patient can accept a prolonged operation and rehabilitation.",
        "Set expectations for stiffness, cold intolerance and secondary surgery."
      ],
      checkpoint: {
        question: "Which imaging is required before digital replantation?",
        expectedAnswer: "Plain radiographs of the injured hand and the amputated part, including PA, oblique and lateral views as appropriate.",
        explanation: "Imaging helps define bone injury, level, shortening needs and the fixation plan."
      }
    },
    {
      id: "operating-room",
      title: "Operating-room preparation and team strategy",
      kind: "key-points",
      estimatedMinutes: 3,
      content: "A two-team approach reduces ischemia time: one team prepares the amputated part while the other prepares the patient and injured stump. Prepare the microscope, microsurgical instruments, graft options and postoperative monitoring bed early. Anticipate vessel and nerve gaps; prepare the full arm and at least one leg when donor tissue may be needed. Regional anaesthesia can supplement general anaesthesia, improve analgesia and reduce vasospasm. A tourniquet is useful for exploration and debridement, but should not be reinflated after revascularisation.",
      bullets: [
        "Assign team roles before starting.",
        "Prepare possible nerve, vein and skin graft donor sites.",
        "Use a clear, bloodless field for exploration and repair.",
        "Do not interrupt established perfusion by reinflating a tourniquet."
      ]
    ,
 checkpoint: { question: "Why is a two-team approach useful during major replantation?", expectedAnswer: "One team prepares the amputated part while another prepares the patient and stump, reducing total ischaemia time.", explanation: "Prepare microscope, instruments, graft options and postoperative monitoring early." },
 },
    {
      id: "operative-sequence",
      title: "Operative sequence: balance structure repair and ischemia",
      kind: "comparison",
      estimatedMinutes: 5,
      content: "For a typical digital replant, restore skeletal length and alignment first, then repair tendons, nerves and vessels. This provides a stable framework and avoids damaging delicate microsurgical repairs during later structural work. The exact order of nerve and vessel repair can vary: completing nerve repair before vascular anastomosis keeps the field bloodless, while restoring flow earlier may be appropriate when ischemia is prolonged. In a major proximal replant with significant muscle, rapid reperfusion takes priority; a temporary vascular shunt may be placed before definitive skeletal fixation if needed.",
      table: {
        headers: ["Situation", "Sequence principle"],
        rows: [
          ["Typical digital replant", "Bone fixation, tendon repair, nerve repair, then vessel repair is a described sequence"],
          ["Extended ischemia in a digit", "Consider earlier vascular repair if clinically necessary"],
          ["Major proximal replant", "Restore inflow early; a temporary shunt may precede definitive fixation"],
          ["Joint-level amputation", "Primary arthrodesis may be required"]
        ]
      },
      bullets: [
        "Prevent malrotation and angulation during osteosynthesis.",
        "Preserve tendon sheath and pulley structures where possible.",
        "Complete repairs efficiently and minimise repeated tourniquet cycles.",
        "Do not apply a rigid sequence without considering ischemia and injury level."
      ],
      checkpoint: {
        question: "In a proximal forearm replant with prolonged ischemia, must skeletal fixation always be completed before restoring arterial inflow?",
        expectedAnswer: "No. A temporary vascular shunt may be placed before definitive skeletal fixation to reduce ischemia.",
        explanation: "Muscle-containing proximal parts are vulnerable to ischemia and reperfusion injury."
      }
    },
    {
      id: "vessel-assessment",
      title: "Assessing vessel injury before anastomosis",
      kind: "comparison",
      estimatedMinutes: 4,
      content: "Do not anastomose visibly damaged vessel. Resect the injured segment until healthy vessel wall and intima are reached. A red-line appearance along the distal vessel suggests vessel damage and poorer salvage potential. A corkscrew appearance suggests traction injury. A terminal thrombus may be removed to expose a healthy vessel end; a sausage appearance suggests an obstructing thrombus that may be evacuated. If adequate length cannot be obtained, use an interposition vein graft rather than accepting a damaged or tensioned repair.",
      table: {
        headers: ["Finding", "Interpretation / action"],
        rows: [
          ["Red-line sign", "Vessel injury; poorer prognosis and may make salvage futile"],
          ["Corkscrew vessel", "Traction injury; assess carefully and trim to healthy tissue"],
          ["Terminal thrombus", "May be evacuated to reveal a healthy vessel end"],
          ["Sausage sign", "Thrombus obstruction; evacuate and reassess vessel quality"],
          ["Insufficient healthy length", "Consider vein graft after adequate trimming"]
        ]
      },
      checkpoint: {
        question: "What does a red-line sign along the distal vessel suggest?",
        expectedAnswer: "Vessel wall injury and a poorer chance of successful revascularisation.",
        explanation: "The damaged vessel segment should not be used for anastomosis."
      }
    },
    {
      id: "microsurgical-repair",
      title: "Microsurgical arterial and venous repair",
      kind: "algorithm",
      estimatedMinutes: 5,
      content: "Trim the artery to healthy intima, remove excess adventitia and irrigate the lumen with heparinised saline. Create a tension-free anastomosis, evert the vessel edges, compensate for size mismatch and avoid catching the back wall. After clamp release, assess pulsatile flow and allow vasospasm to settle; warm saline and topical papaverine may help. A good arterial repair may be sufficient for digital inflow, but at least two veins should be repaired when possible to reduce venous congestion. Loose skin closure protects the anastomoses from compression.",
      bullets: [
        "One good arterial repair is usually sufficient for a digit.",
        "Repair at least two veins when feasible.",
        "Use a vein graft when vessel quality or length requires it.",
        "Document Doppler flow before leaving the operating room.",
        "Use a non-constrictive dressing and protective splint."
      ],
      checkpoint: {
        question: "How many venous anastomoses should be aimed for in a digital replant when anatomy permits?",
        expectedAnswer: "At least two veins.",
        explanation: "Adequate venous outflow reduces the risk of postoperative congestion."
      }
    },
    {
      id: "special-replants",
      title: "Thumb, multiple digits, heterotopic replantation and spare parts",
      kind: "clinical-application",
      estimatedMinutes: 4,
      content: "In multiple-digit amputation, replant the digit with the highest chance of success first while maximising overall hand function. Heterotopic replantation places an amputated part at a different anatomical site; an index finger may be used as a thumb when the thumb cannot be salvaged. A nonsalvageable digit may provide spare-part tissue such as nerve, skin, bone, tendon or arterial graft for reconstruction of another digit. Thumb replantation remains valuable even when it provides a stiff but stable post for opposition.",
      bullets: [
        "Prioritise overall hand function, not simply the number of digits replanted.",
        "Consider heterotopic replantation in selected mutilating injuries.",
        "Use nonsalvageable parts as spare parts when appropriate.",
        "Preserve thumb length and opposition potential whenever possible."
      ]
    ,
 checkpoint: { question: "In multiple-digit amputation, how should the surgeon prioritise which parts to replant?", expectedAnswer: "Prioritise the digit with the best survival chance and greatest contribution to hand function, considering thumb reconstruction and heterotopic replantation.", explanation: "Aim for useful hand function rather than maximising the number of replanted digits." },
 },
    {
      id: "major-replant",
      title: "Major limb replantation and reperfusion injury",
      kind: "algorithm",
      estimatedMinutes: 4,
      content: "In a proximal arm or forearm amputation, ischemia and muscle necrosis are urgent concerns. A temporary reperfusion shunt can restore inflow while debridement or skeletal fixation is completed. Warn the anaesthetic team before reperfusion because major metabolic changes may occur. Fasciotomy of the arm, forearm or hand may be required according to the level and ischemia duration. Decompress nerves at common compression sites when indicated and anticipate staged debridement of nonviable muscle.",
      bullets: [
        "Muscle mass makes proximal parts less tolerant of ischemia than digits.",
        "Use a shunt when it can meaningfully reduce ischemia time.",
        "Anticipate reperfusion-related metabolic disturbance and compartment syndrome.",
        "Plan serial reassessment and possible secondary debridement."
      ]
    ,
 checkpoint: { question: "What is the purpose of a temporary reperfusion shunt in major proximal limb replantation?", expectedAnswer: "Restore arterial inflow temporarily while debridement, skeletal fixation or preparation is completed, reducing ongoing ischaemia.", explanation: "Anticipate reperfusion-related metabolic effects and coordinate with anaesthesia and critical care." },
 },
    {
      id: "postoperative",
      title: "Postoperative care and monitoring",
      kind: "algorithm",
      estimatedMinutes: 4,
      content: "Maintain adequate hydration, a warm ambient environment and elevation of the extremity. Avoid external compression and keep the replanted part visible. Frequent clinical checks are essential during the first 24–48 hours, commonly every one to two hours. Assess colour, capillary refill, tissue turgor and temperature; Doppler and other monitoring tools are adjuncts, not substitutes for examination. Any change should trigger immediate surgical review.",
      bullets: [
        "Document baseline perfusion and Doppler signal before leaving theatre.",
        "Keep the patient warm and avoid nicotine exposure.",
        "Use a loose dressing and ensure the fingertip remains accessible.",
        "Make a clear plan for urgent re-exploration before leaving theatre.",
        "Pharmacological protocols vary because high-quality evidence is limited."
      ],
      checkpoint: {
        question: "What is the most important monitoring method after digital replantation?",
        expectedAnswer: "Frequent and careful clinical examination of colour, capillary refill, turgor and temperature.",
        explanation: "Adjunctive Doppler or flow monitoring supports but does not replace clinical assessment."
      }
    },
    {
      id: "pharmacology",
      title: "Pharmacological adjuncts and leech therapy",
      kind: "text",
      estimatedMinutes: 4,
      content: "Post-replant pharmacological protocols vary between centres because evidence is limited. Antibiotics are selected according to skin flora and contamination. Aspirin is commonly used in some protocols. Systemic intravenous heparin is not routinely required; it may be considered for anastomotic revision or concern for thrombosis, with monitoring for bleeding and heparin-induced thrombocytopenia. Topical heparin pledgets may assist controlled external bleeding when venous outflow is inadequate. Leech therapy is used for persistent venous congestion when other measures fail and requires prophylaxis against Aeromonas hydrophila.",
      bullets: [
        "Do not present one anticoagulation regimen as universal.",
        "Systemic heparin has bleeding risks and should be individualised.",
        "Leeches provide temporary venous decompression, not arterial inflow.",
        "Aeromonas prophylaxis is required during leech therapy.",
        "Escalate persistent vascular compromise promptly."
      ]
    ,
 checkpoint: { question: "Is systemic intravenous heparin routinely required after every digit replantation?", expectedAnswer: "No. Protocols vary, evidence is limited and systemic IV heparin is not routinely required for every patient.", explanation: "Individualise medication according to vascular and bleeding risk and centre protocol." },
 },
    {
      id: "vascular-emergency",
      title: "Recognising venous congestion and arterial insufficiency",
      kind: "comparison",
      estimatedMinutes: 5,
      content: "Venous congestion typically produces a purple, swollen or tense digit with brisk capillary refill and dark bleeding on pinprick. Arterial insufficiency produces a pale digit with poor turgor, cool temperature, slow capillary refill and little or no pinprick bleeding. First remove external compression and correct reversible causes. Venous congestion may require elevation adjustment, loosening of dressings, nail-plate removal with topical heparin, leeches or re-exploration. Arterial insufficiency requires warming, improved perfusion and pain control, antivasospastic measures and urgent re-exploration if salvage remains reasonable.",
      table: {
        headers: ["Feature", "Venous congestion", "Arterial insufficiency"],
        rows: [
          ["Colour", "Purple / dusky", "Pale"],
          ["Turgor", "Increased / tense", "Poor / soft"],
          ["Capillary refill", "Brisk", "Slow or absent"],
          ["Pinprick", "Dark bleeding", "Little or no bleeding"],
          ["Priority", "Relieve congestion and restore outflow", "Restore inflow; urgent theatre if unresolved"]
        ]
      },
      checkpoint: {
        question: "A replanted digit becomes pale, cool and has slow capillary refill with no pinprick bleeding. What is the main concern?",
        expectedAnswer: "Arterial insufficiency.",
        explanation: "This pattern indicates inadequate arterial inflow and requires urgent assessment."
      }
    },
    {
      id: "outcomes",
      title: "Survival, function and patient counselling",
      kind: "text",
      estimatedMinutes: 4,
      content: "Published survival rates vary widely with mechanism, level, patient factors, ischemia and surgical expertise. A systematic review reported an average digital survival near 86%, but this is not a guarantee for an individual injury. Functional success depends on level: distal single-digit replants beyond the FDS insertion often function better than proximal zone II replants. A replanted thumb may remain useful as a stable post even with limited motion. Sensation may improve without returning to normal, and stiffness, cold intolerance and chronic pain are important counselling points.",
      bullets: [
        "Explain survival and functional outcome as separate endpoints.",
        "Crush and avulsion injuries have poorer outcomes than clean-cut injuries.",
        "Cold intolerance is common and may improve over one to two years.",
        "A replanted digit may remain stiff or have reduced sensibility.",
        "Discuss time away from work and the burden of rehabilitation."
      ]
    ,
 checkpoint: { question: "What determines functional success after a technically surviving replantation?", expectedAnswer: "Sensibility, tendon glide, joint motion, pain, cold intolerance, patient goals and rehabilitation, not survival alone.", explanation: "Survival rates vary and do not guarantee useful function." },
 },
    {
      id: "secondary-reconstruction",
      title: "Rehabilitation and secondary procedures",
      kind: "key-points",
      estimatedMinutes: 4,
      content: "Secondary surgery is common after replantation. Flexor or extensor tenolysis and joint contracture release are frequent because tendon healing, fracture stability and vascular protection compete with early movement. Other procedures include revision fixation for nonunion, neurolysis with or without nerve grafting, web-space release, soft-tissue coverage and amputation when function remains poor. Rehabilitation must balance protection of the vascular repair with early controlled motion when the structural repairs permit it.",
      bullets: [
        "Plan hand therapy from the beginning, not after stiffness develops.",
        "Progress motion according to fixation, tendon repair and vascular status.",
        "Tenolysis and joint release may improve useful motion.",
        "Do not confuse anatomical survival with a satisfactory functional result."
      ],
      checkpoint: {
        question: "Which secondary procedure is commonly required after digital replantation when tendon adhesions limit motion?",
        expectedAnswer: "Flexor or extensor tenolysis.",
        explanation: "Tendon adhesions and joint contractures are common reasons for secondary surgery."
      }
    },
    {
      id: "oral-synthesis",
      title: "Clinical synthesis: present a replantation plan",
      kind: "recall",
      estimatedMinutes: 4,
      content: "Start with ATLS and haemorrhage control. Define whether the injury is a complete amputation or an incomplete amputation with vascular compromise. State the level, mechanism, warm and cold ischemia, associated injuries and patient priorities. Explain the indications and relative contraindications, then describe preservation and transfer, imaging, consent and two-team preparation. Outline skeletal, tendon, nerve and vessel repair while adapting the sequence to ischemia. Finish with monitoring, vascular emergencies, rehabilitation, likely function and secondary procedures.",
      bullets: [
        "Patient first: ATLS, bleeding control and physiological stabilisation.",
        "Part next: correct preservation and rapid transfer.",
        "Decision: patient factors, injury factors and realistic function.",
        "Operation: two-team preparation, healthy vessel ends and tension-free repair.",
        "Aftercare: frequent clinical monitoring and rapid response to vascular compromise."
      ],
      checkpoint: {
        question: "Give the first five elements of a structured oral answer for a complete traumatic digit amputation.",
        expectedAnswer: "ATLS and bleeding control; document level and mechanism; assess the amputated part and ischemia time; preserve and transfer the part correctly; decide replantation versus revision amputation using patient and injury factors.",
        explanation: "This sequence demonstrates safety, assessment, logistics and decision-making before operative detail."
      }
    }
  ],
  knowledgeCheck: [
    { id: "replant-q1", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "indications", weakPointTags: ["indications"], difficulty: "foundational", reviewStatus: "content-inspected", prompt: "Which injury is a strong indication to consider replantation?", options: ["Isolated thumb amputation", "Single ring-finger amputation proximal to FDS insertion in every adult", "Severely crushed multilevel digit injury", "A digit with extensive nonviable tissue and no reconstructible vessels", "A minor fingertip pulp defect without amputation"], correctIndex: 0, answer: "Isolated thumb amputation.", explanation: "The thumb is essential for opposition and remains valuable even when motion is limited." },
    { id: "replant-q2", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "contraindications", weakPointTags: ["zone-II-function"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which adult injury is a relative contraindication because long-term motion is often poor?", options: ["Thumb amputation through the proximal phalanx", "Single ring-finger amputation through the proximal phalanx", "Multiple-digit amputation", "Distal single-digit amputation beyond FDS insertion", "Clean-cut hand amputation through the palm"], correctIndex: 1, answer: "Single ring-finger amputation through the proximal phalanx.", explanation: "A single digit proximal to the FDS insertion is a flexor zone II injury and often develops stiffness with a high secondary procedure burden." },
    { id: "replant-q3", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "classification", weakPointTags: ["Tamai-classification"], difficulty: "foundational", reviewStatus: "content-inspected", prompt: "What does the Tamai classification describe?", options: ["Mechanism of injury", "Level of fingertip amputation", "Warm ischemia time", "Number of digits involved", "Predicted sensory recovery"], correctIndex: 1, answer: "Level of fingertip amputation.", explanation: "Tamai classification is based on the anatomical level of the fingertip amputation." },
    { id: "replant-q4", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "classification", weakPointTags: ["classification-systems"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which statement about Tamai and flexor tendon zones is correct?", options: ["Tamai zone I is identical to flexor tendon zone I", "Tamai zone II is proximal to the FDS insertion", "Tamai zones classify fingertip level and are not synonymous with flexor tendon zones", "Tamai classification is used for ring avulsion injuries", "Flexor tendon zones are based on the lunula"], correctIndex: 2, answer: "Tamai zones classify fingertip level and are not synonymous with flexor tendon zones.", explanation: "Tamai uses fingertip landmarks; flexor tendon zones are based on tendon anatomy and the FDS insertion." },
    { id: "replant-q5", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "ring-avulsion", weakPointTags: ["Urbaniak"], difficulty: "foundational", reviewStatus: "content-inspected", prompt: "In the Urbaniak classification, which type describes soft-tissue injury with inadequate circulation?", options: ["Type I", "Type II", "Type III", "Type IV", "Type V"], correctIndex: 1, answer: "Type II.", explanation: "Type II ring avulsion has inadequate circulation and requires revascularisation with repair of associated injured structures as needed." },
    { id: "replant-q6", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "paediatric", weakPointTags: ["paediatric-replantation"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which statement is most appropriate for paediatric digital amputation?", options: ["Replantation is contraindicated because of growth", "Every reasonable attempt should be made unless severe crush or multilevel injury prevents it", "Revision amputation is always preferred", "Nerve repair is mandatory in every distal injury", "A running vascular suture should be used to prevent stenosis"], correctIndex: 1, answer: "Every reasonable attempt should be made unless severe crush or multilevel injury prevents it.", explanation: "Children generally have better functional outcomes; preserve the physis and counsel about possible slower growth." },
    { id: "replant-q7", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "preservation", weakPointTags: ["amputated-part-preservation"], difficulty: "foundational", reviewStatus: "content-inspected", prompt: "How should an amputated finger be transported?", options: ["Directly on dry ice", "In dry gauze at room temperature", "In saline-moistened gauze inside a sealed bag, cooled indirectly in an ice-water slurry", "Submerged directly in sterile water", "In formalin in a specimen jar"], correctIndex: 2, answer: "In saline-moistened gauze inside a sealed bag, cooled indirectly in an ice-water slurry.", explanation: "Indirect cooling near 4°C reduces metabolic demand while preventing freezing injury from direct ice contact." },
    { id: "replant-q8", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "ischemia", weakPointTags: ["ischemia-time"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Why can a digit usually tolerate ischemia longer than a forearm segment?", options: ["Digital arteries do not thrombose", "A digit contains much less muscle", "The digit has no venous circulation", "The digit has lower temperature", "Digital nerves prevent reperfusion injury"], correctIndex: 1, answer: "A digit contains much less muscle.", explanation: "Muscle has high metabolic demand and is more vulnerable to ischemia and reperfusion injury." },
    { id: "replant-q9", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "preoperative-workup", weakPointTags: ["preoperative-assessment"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which investigation is required to plan skeletal reconstruction in digital replantation?", options: ["Routine MRI of the whole upper limb", "Plain radiographs of the injured hand and amputated part", "CT angiography in every isolated finger injury", "Nerve conduction studies", "Bone scan"], correctIndex: 1, answer: "Plain radiographs of the injured hand and amputated part.", explanation: "Radiographs define the fracture pattern, level, bone loss and fixation requirements." },
    { id: "replant-q10", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "major-replantation", weakPointTags: ["vascular-shunt"], difficulty: "advanced", reviewStatus: "content-inspected", prompt: "A patient has a proximal forearm amputation with prolonged ischemia. What may be done before definitive skeletal fixation to reduce ischemia?", options: ["Apply a tight circumferential dressing", "Create a temporary vascular shunt", "Perform immediate tendon repair only", "Delay reperfusion until all nerve repairs are complete", "Close the skin before restoring flow"], correctIndex: 1, answer: "Create a temporary vascular shunt.", explanation: "A temporary shunt can restore inflow while debridement or difficult skeletal fixation is completed." },
    { id: "replant-q11", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "operative-sequence", weakPointTags: ["operative-sequence"], difficulty: "core", reviewStatus: "content-inspected", prompt: "In a typical digital replantation, which sequence is commonly described?", options: ["Nerve, vessel, tendon, bone", "Bone, tendon, nerve, vessel", "Vessel, tendon, bone, nerve", "Tendon, skin, vessel, bone", "Skin, nerve, bone, vessel"], correctIndex: 1, answer: "Bone, tendon, nerve, vessel.", explanation: "This sequence establishes length and stability, repairs tendons before microsurgical structures, and keeps the field bloodless for nerve repair. Earlier vessel repair may be reasonable when ischemia is prolonged." },
    { id: "replant-q12", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "vessel-assessment", weakPointTags: ["vessel-injury-signs"], difficulty: "advanced", reviewStatus: "content-inspected", prompt: "What does a red-line appearance along the distal vessel suggest?", options: ["Normal vessel wall", "A healthy intimal flap", "Vessel injury and a poorer chance of salvage", "A normal venous valve", "A sign of successful reperfusion"], correctIndex: 2, answer: "Vessel injury and a poorer chance of salvage.", explanation: "The injured segment should be resected; anastomosis should be performed to healthy vessel." },
    { id: "replant-q13", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "venous-repair", weakPointTags: ["venous-outflow"], difficulty: "core", reviewStatus: "content-inspected", prompt: "When anatomy permits, how many veins should be repaired in a digital replant?", options: ["No veins if one artery is repaired", "One vein only", "At least two veins", "At least four veins in every case", "Only the volar veins"], correctIndex: 2, answer: "At least two veins.", explanation: "Adequate venous outflow reduces the risk of congestion; dorsal veins are often larger and accessible." },
    { id: "replant-q14", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "postoperative-monitoring", weakPointTags: ["postoperative-monitoring"], difficulty: "foundational", reviewStatus: "content-inspected", prompt: "Which is the most important routine method to monitor a replanted digit?", options: ["Daily plain radiographs", "Frequent clinical assessment of colour, capillary refill, turgor and temperature", "Routine MRI every 12 hours", "Nerve conduction studies", "Serum creatine kinase alone"], correctIndex: 1, answer: "Frequent clinical assessment of colour, capillary refill, turgor and temperature.", explanation: "Clinical assessment is the principal monitoring method; Doppler and other tools are adjuncts." },
    { id: "replant-q15", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "venous-congestion", weakPointTags: ["vascular-compromise"], difficulty: "core", reviewStatus: "content-inspected", prompt: "A replanted finger becomes purple and tense, with brisk capillary refill and dark pinprick bleeding. What is the likely problem?", options: ["Arterial insufficiency", "Venous congestion", "Compartment syndrome of the opposite hand", "Normal postoperative hyperaemia", "Digital nerve injury"], correctIndex: 1, answer: "Venous congestion.", explanation: "A purple, swollen digit with brisk refill and dark bleeding indicates impaired venous outflow." },
    { id: "replant-q16", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "arterial-insufficiency", weakPointTags: ["arterial-insufficiency"], difficulty: "core", reviewStatus: "content-inspected", prompt: "A replanted digit is pale, cool, soft and has slow capillary refill with little pinprick bleeding. What is the main concern?", options: ["Venous congestion", "Arterial insufficiency", "Tendon adhesion", "Neuroma formation", "Joint contracture"], correctIndex: 1, answer: "Arterial insufficiency.", explanation: "This is an inflow problem. Correct external compression and vasospasm, and urgently re-explore if perfusion does not recover." },
    { id: "replant-q17", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "pharmacology", weakPointTags: ["anticoagulation"], difficulty: "advanced", reviewStatus: "content-inspected", prompt: "Which statement about systemic heparin after digital replantation is most accurate?", options: ["It is mandatory in every patient", "It is never used under any circumstances", "It is not routinely required and may be considered for selected thrombosis concerns or anastomotic revision", "It replaces microsurgical vessel repair", "It is used only to treat venous congestion with leeches"], correctIndex: 2, answer: "It is not routinely required and may be considered for selected thrombosis concerns or anastomotic revision.", explanation: "Evidence and protocols vary; systemic heparin carries bleeding risk and requires individualised use and monitoring." },
    { id: "replant-q18", type: "single-best-answer", sourceId: "essentials-2022-ch85", sourceTopic: "leech-therapy", weakPointTags: ["Aeromonas"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which infection must be considered and covered during medicinal leech therapy?", options: ["Pseudomonas aeruginosa", "Aeromonas hydrophila", "Clostridium tetani", "Streptococcus pneumoniae", "Candida albicans"], correctIndex: 1, answer: "Aeromonas hydrophila.", explanation: "Leech-associated Aeromonas infection is a recognised risk; antimicrobial prophylaxis is required." },
    { id: "replant-q19", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "outcomes", weakPointTags: ["functional-outcomes"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which statement about outcomes after digital replantation is most accurate?", options: ["Normal two-point discrimination is expected in almost every patient", "Cold intolerance is rare and permanent", "A digit may survive but remain stiff or have reduced sensation", "Secondary surgery is almost never required", "Crush injuries have better outcomes than clean-cut injuries"], correctIndex: 2, answer: "A digit may survive but remain stiff or have reduced sensation.", explanation: "Survival and function are different outcomes; stiffness, sensory loss and cold intolerance are common." },
    { id: "replant-q20", type: "single-best-answer", sourceId: "essentials-qa-2023-ch85", sourceTopic: "secondary-procedures", weakPointTags: ["secondary-surgery"], difficulty: "core", reviewStatus: "content-inspected", prompt: "Which secondary procedure is commonly required when tendon adhesions limit motion after digital replantation?", options: ["Flexor or extensor tenolysis", "Carpal tunnel release in every patient", "Primary ray amputation in every patient", "Wrist arthrodesis", "Free flap reconstruction in every patient"], correctIndex: 0, answer: "Flexor or extensor tenolysis.", explanation: "Tenolysis and joint contracture release are frequent secondary procedures after digital replantation." }
  ],
  caseLinks: [],
  version: "1.0.0",
  lastReviewed: "2026-12-03"
};
