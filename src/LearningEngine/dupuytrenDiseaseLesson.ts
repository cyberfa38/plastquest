import type { PlasticSurgeryLesson } from './lessonSchema';

export const dupuytrenDiseaseLesson: PlasticSurgeryLesson = {
  id: 'hand-dupuytren-disease',
  topic: 'Dupuytren disease',
  world: 'Hand & Upper Extremity',
  summary: 'A practical approach to palmar fibromatosis, cord anatomy, assessment of contracture, treatment selection, fasciectomy and recurrence.',
  objectives: [
    'Explain the clinical course, pathological phases and recognised associations of Dupuytren disease',
    'Identify the palmar and digital fascial structures that form pathological cords',
    'Recognise how spiral cords displace the digital neurovascular bundle',
    'Perform a structured hand examination and document joint contractures and functional impairment',
    'Select observation, percutaneous release, collagenase treatment, fasciectomy or dermofasciectomy appropriately',
    'Plan safe correction of MCP and PIP contractures and manage skin deficiency',
    'Counsel patients about recurrence, complications, rehabilitation and realistic outcomes'
  ],
  prerequisites: ['Hand anatomy and biomechanics', 'Basic hand examination', 'Hand rehabilitation'],
  tags: ['Dupuytren disease', 'palmar fibromatosis', 'Dupuytren contracture', 'spiral cord', 'limited fasciectomy', 'dermofasciectomy', 'needle fasciotomy', 'collagenase'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 85,
  uemsCompetencies: [
    'BASIC knowledge: surgical and pathological anatomy of Dupuytren disease in the palm and digits',
    'BASIC knowledge: assess a patient’s eligibility for surgery, including general and psychosocial health and contraindications',
    'INTERMEDIATE knowledge: understand the pathogenesis of Dupuytren disease',
    'INTERMEDIATE knowledge: understand indications and principles of operations for Dupuytren disease and postoperative complications',
    'UEMS objective: acquire competence in all aspects of care of Dupuytren disease'
  ],
  sourceReviewStatus: 'reviewed',
  sources: [
    {
      sourceId: 'essentials-2022-ch97',
      title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)',
      chapter: 'Chapter 97: Dupuytren’s Disease',
      pageRange: '1353–1362',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'essentials-qa-2023-ch97',
      title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)',
      chapter: 'Chapter 97: Dupuytren’s Disease',
      pageRange: '853–856',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'uems-2024',
      title: 'UEMS European Training Requirements for PRAS, Version 2/2024',
      chapter: 'Hand Surgery: All aspects of skin and soft tissue disorders / microsurgery / Dupuytren’s disease',
      pageRange: '84–85',
      mappingVerified: true,
      contentInspected: true
    }
  ],
  sections: [
    {
      id: 'definition-natural-history',
      title: 'Definition and natural history',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Dupuytren disease is a benign fibroproliferative disorder of the palmar and digital fascia. It usually begins with a nodule in the palm, followed by longitudinal cord formation. Progressive cord shortening can produce fixed flexion contractures, most often affecting the ring and little fingers. The disease is not a tendon disorder and it is not a malignancy. Treatment aims to improve hand position and function; it does not remove the underlying biological tendency to recur.',
      bullets: ['Nodules may precede visible contracture.', 'The ulnar rays are commonly affected, especially the ring finger.', 'Bilateral disease is common.', 'The course is variable; not every nodule progresses to a functionally important contracture.'],
      checkpoint: { question: 'What tissue is primarily affected in Dupuytren disease?', expectedAnswer: 'The palmar and digital fascia.', explanation: 'The disease is a fibroproliferative process of fascia, producing nodules and cords that shorten and flex the digits.' }
    },
    {
      id: 'epidemiology-associations',
      title: 'Epidemiology and associated conditions',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'The disease is more frequent in men and in people of Northern European ancestry, and its incidence increases with age. Reported associations include family history, diabetes, smoking, alcohol use and epilepsy or anticonvulsant treatment. Plantar fibromatosis (Ledderhose disease), penile fibromatosis (Peyronie disease) and dorsal knuckle pads may coexist. These associations should be elicited as part of the history; they do not independently establish the diagnosis.',
      bullets: ['Ask about family history and previous treatment.', 'Ask about plantar nodules and penile fibrosis when clinically appropriate.', 'Record bilateral involvement and age at onset.', 'Avoid presenting epidemiological associations as proven single causes.'],
      checkpoint: { question: 'Name two ectopic fibromatoses associated with Dupuytren disease.', expectedAnswer: 'Ledderhose disease and Peyronie disease.', explanation: 'They represent plantar and penile fibromatosis respectively and may be part of a Dupuytren diathesis.' }
    },
    {
      id: 'diathesis',
      title: 'Dupuytren diathesis and recurrence risk',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Dupuytren diathesis describes a pattern associated with more aggressive disease and a greater tendency to recur. Features include younger age at onset, strong family history, bilateral disease, ectopic fibromatosis and knuckle pads. These features are important when counselling patients and planning treatment. A patient with diathesis should understand that correction of the current contracture does not prevent new disease or recurrence.',
      bullets: ['Young age at onset is an important warning feature.', 'Bilateral and ectopic disease support the diagnosis of diathesis.', 'Previous recurrence and family history should influence counselling.', 'Do not promise a permanent cure after surgery.'],
      checkpoint: { question: 'Which clinical pattern suggests Dupuytren diathesis?', expectedAnswer: 'Young onset, strong family history, bilateral disease and ectopic fibromatosis or knuckle pads.', explanation: 'This combination is associated with a more aggressive phenotype and a higher risk of recurrence.' }
    },
    {
      id: 'pathology-phases',
      title: 'Pathology and phases of disease',
      kind: 'anatomy',
      estimatedMinutes: 4,
      content: 'The pathological tissue contains fibroblasts and myofibroblasts with increased type III collagen. Luck described proliferative, involutional and residual phases. Nodules are more cellular and contain active myofibroblasts. Mature cords contain more organised collagen and are responsible for the mechanical contracture. The phases describe the biological evolution of the tissue; they are not a substitute for documenting the patient’s functional deformity.',
      bullets: ['Nodule: cellular and biologically active tissue.', 'Cord: organised collagen producing shortening and contracture.', 'Myofibroblast activity contributes to contraction.', 'Luck phases: proliferative, involutional and residual.'],
      checkpoint: { question: 'What are the three phases in Luck’s classification?', expectedAnswer: 'Proliferative, involutional and residual phases.', explanation: 'This classification describes the progression of the pathological palmar fascia.' }
    },
    {
      id: 'fascial-anatomy',
      title: 'Normal palmar fascia and pathological cords',
      kind: 'anatomy',
      estimatedMinutes: 5,
      content: 'Understanding the normal fascial anatomy is essential for safe release. The pretendinous band can form a pretendinous cord; the lateral digital sheet can form a lateral cord; and the natatory ligament can form a natatory cord. Central and spiral cords may also contribute. The superficial and deep transverse metacarpal ligaments, Cleland ligaments and Landsmeer structures are not primary diseased cords in the described pattern. Identify which cord explains the deformity before planning dissection.',
      table: {
        headers: ['Normal structure', 'Pathological form / relevance'],
        rows: [
          ['Pretendinous band', 'Pretendinous cord; commonly contributes to MCP flexion contracture'],
          ['Lateral digital sheet', 'Lateral cord'],
          ['Natatory ligament', 'Natatory cord; limits finger abduction'],
          ['Spiral band with adjacent fascial structures', 'Spiral cord; may displace the neurovascular bundle'],
          ['Central digital fascia', 'Central cord; may contribute to PIP contracture']
        ]
      },
      checkpoint: { question: 'Which cord is classically associated with MCP flexion contracture?', expectedAnswer: 'The pretendinous cord.', explanation: 'The pretendinous cord is a common cause of MCP flexion deformity.' }
    },
    {
      id: 'spiral-cord',
      title: 'Spiral cord and digital neurovascular anatomy',
      kind: 'anatomy',
      estimatedMinutes: 5,
      content: 'The spiral cord is surgically important because it can displace the digital neurovascular bundle from its expected position. The bundle may be displaced volarly, proximally and toward the midline of the digit, becoming superficial and vulnerable during dissection. Skin pitting or dimpling may indicate adherence to an underlying cord. Never assume that the digital nerve and artery lie in their normal position in a finger with advanced or recurrent disease.',
      bullets: ['Identify the neurovascular bundle proximally in normal tissue.', 'Trace it distally under direct vision.', 'Expect displacement when a spiral cord is present.', 'Avoid blind distal dissection or forceful correction.'],
      checkpoint: { question: 'How does a spiral cord alter the position of the digital neurovascular bundle?', expectedAnswer: 'It displaces the bundle volarly, proximally and toward the midline, often making it more superficial.', explanation: 'This distortion is a major cause of iatrogenic digital nerve or artery injury during fasciectomy.' }
    },
    {
      id: 'clinical-history',
      title: 'History and functional assessment',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'Ask about onset, rate of progression, pain or tenderness, previous treatment, recurrence and the effect on daily activities. Patients may report difficulty placing the hand in a pocket, wearing gloves, washing the face, putting the hand flat on a surface or grasping large objects. Ask about occupation, hand dominance, comorbidities, smoking, alcohol, diabetes, epilepsy treatment and family history. Clarify the patient’s main goal before discussing intervention.',
      bullets: ['Document symptoms and functional limitation.', 'Ask about previous needle, injection or open procedures.', 'Ask about family history and ectopic disease.', 'Establish realistic goals: improved extension and function rather than cure.'],
      checkpoint: { question: 'Why is functional history important when assessing a patient with palmar cords?', expectedAnswer: 'It establishes the effect of the contracture on daily activities and helps decide whether treatment is justified.', explanation: 'The treatment decision should be based on deformity, symptoms, function and patient goals.' }
    },
    {
      id: 'physical-examination',
      title: 'Focused hand examination',
      kind: 'algorithm',
      estimatedMinutes: 5,
      content: 'Inspect and palpate the palm and digits for nodules, pits, skin tethering and cords. Record each involved ray and measure MCP, PIP and DIP extension deficits separately. Assess thumb adduction contracture, finger abduction and the ability to open the hand. Perform a sensory examination of all digits and assess tendon and extensor mechanism function. Look for knuckle pads, plantar fibromatosis and other ectopic sites. Compare both hands.',
      bullets: ['Map the location and direction of every palpable cord.', 'Measure active and passive extension deficits at each joint.', 'Document skin quality, pits, adherence and scars.', 'Assess digital sensation and vascular status before intervention.'],
      checkpoint: { question: 'Which joint measurements should be documented before treatment?', expectedAnswer: 'Separate MCP, PIP and DIP extension deficits for each affected digit.', explanation: 'A total finger contracture alone does not show which joint is responsible or how much correction is achievable.' }
    },
    {
      id: 'tabletop-test',
      title: 'Tabletop test and contracture documentation',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'The Hueston tabletop test is positive when the patient cannot place the palm flat on a rigid tabletop. It is a simple functional measure and can help communicate the impact of contracture. It does not replace goniometric measurement. Record the degrees of MCP and PIP contracture, the involved rays, thumb adduction and the patient’s functional limitations.',
      bullets: ['A positive test means the palm cannot lie flat on the table.', 'Measure each joint rather than relying on the tabletop test alone.', 'Use the same method at follow-up to document change.'],
      checkpoint: { question: 'What does a positive Hueston tabletop test indicate?', expectedAnswer: 'The patient cannot place the palm flat on a rigid surface.', explanation: 'It is a functional test of the effect of palmar and digital contracture.' }
    },
    {
      id: 'differential-diagnosis',
      title: 'Differential diagnosis',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Not every palmar nodule or flexed finger is Dupuytren disease. Consider a ganglion, inclusion cyst, epithelioid sarcoma, trigger finger, camptodactyly and boutonniere deformity. A boutonniere pattern may produce PIP flexion with DIP hyperextension due to central slip dysfunction. Examine tendon excursion, joint posture, passive correction and the location of any palpable lesion. Atypical, rapidly enlarging, painful or fixed masses require appropriate investigation rather than routine treatment as Dupuytren disease.',
      bullets: ['A discrete mass without typical cords needs a broader differential.', 'Trigger finger produces catching or locking at the A1 pulley.', 'Boutonniere deformity is related to extensor mechanism dysfunction.', 'Consider tumour when the presentation is atypical.'],
      checkpoint: { question: 'Name two important differential diagnoses for a palmar nodule or finger flexion deformity.', expectedAnswer: 'Examples include ganglion, inclusion cyst, epithelioid sarcoma, trigger finger, camptodactyly and boutonniere deformity.', explanation: 'The diagnosis should fit the pattern of nodules, cords and joint contracture.' }
    },
    {
      id: 'indications',
      title: 'Indications for intervention',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Observation is appropriate when disease is not affecting function or quality of life. Common indications for intervention include an MCP contracture greater than about 30 degrees, any PIP flexion contracture, severe thumb adduction contracture affecting activity, or meaningful functional and hygiene problems. These are decision aids, not rigid rules. Consider progression, joint stiffness, skin involvement, comorbidity, patient goals and the risks of each treatment.',
      bullets: ['MCP contracture greater than approximately 30 degrees is a common threshold.', 'Any PIP contracture may justify intervention, depending on the clinical context.', 'Thumb adduction is relevant when it limits daily activities.', 'Do not treat a palpable nodule solely because it is present.'],
      checkpoint: { question: 'What degree of MCP contracture is commonly used as an indication to consider intervention?', expectedAnswer: 'Approximately 30 degrees or more.', explanation: 'The decision also depends on PIP involvement, function, hygiene and patient goals.' }
    },
    {
      id: 'nonoperative-management',
      title: 'Observation and nonoperative management',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'For disease without functionally important contracture, observation with documented measurements is reasonable. Explain the variable natural history and advise review if extension or function deteriorates. Splinting and therapy may support function in selected situations but do not reliably remove established cords. The evidence and role of nonsurgical measures vary; avoid promising that exercises, ultrasound or laser treatment will reverse a fixed contracture.',
      bullets: ['Record baseline measurements during observation.', 'Provide review advice for progression or new functional limitation.', 'Therapy supports motion and function but does not excise the pathological cord.', 'Discuss treatment options when contracture becomes functionally important.'],
      checkpoint: { question: 'Can splinting reliably eliminate an established Dupuytren cord?', expectedAnswer: 'No. It may support function in selected situations but does not reliably remove an established cord.', explanation: 'A fixed fascial cord is a structural problem; treatment selection should reflect the deformity and patient goals.' }
    },
    {
      id: 'needle-fasciotomy',
      title: 'Percutaneous needle fasciotomy',
      kind: 'text',
      estimatedMinutes: 5,
      content: 'Percutaneous needle fasciotomy, also called needle aponeurotomy, divides a palpable cord through small percutaneous punctures. It can provide rapid correction with limited wound burden and a short recovery. It does not remove the diseased fascia, and recurrence is generally earlier or more frequent than after limited fasciectomy. It is best suited to selected patients with an accessible cord and an acceptable neurovascular risk profile. Digital cords and distorted anatomy require particular caution.',
      bullets: ['The cord is divided percutaneously; it is not excised.', 'The procedure may be performed under local anaesthesia in selected cases.', 'Recurrence is an important counselling point.', 'Avoid blind release when the neurovascular bundle may be displaced.'],
      checkpoint: { question: 'What is the main trade-off of percutaneous needle fasciotomy compared with limited fasciectomy?', expectedAnswer: 'Less invasive treatment and faster recovery, but generally a higher or earlier recurrence risk.', explanation: 'The pathological fascia remains in place after percutaneous division.' }
    },
    {
      id: 'collagenase',
      title: 'Enzymatic fasciotomy with collagenase',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Collagenase Clostridium histolyticum is injected into a selected palpable cord, followed by delayed manipulation to rupture the cord according to the product protocol. It is a minimally invasive option for selected patients, but availability and regulatory approval vary by country and over time. Discuss local access, eligibility, recurrence and adverse events. Important risks include skin tears, bruising, swelling, tendon injury and neurovascular injury. Do not assume the treatment is available in every European setting.',
      bullets: ['A palpable cord is required for this approach.', 'Manipulation is performed after the prescribed interval, not immediately.', 'Check current local regulatory status and availability.', 'Counsel about skin and tendon complications as well as recurrence.'],
      checkpoint: { question: 'Why must current local availability be checked before offering collagenase?', expectedAnswer: 'Because regulatory approval, marketing and access vary between countries and over time.', explanation: 'A historical treatment option should not be presented as universally available.' }
    },
    {
      id: 'surgical-options',
      title: 'Open surgical options',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Open procedures include limited or regional fasciectomy and dermofasciectomy. The aim is to release the contracture by removing the relevant diseased fascia; complete eradication of the biological disease is not possible. Radical fasciectomy removes more tissue but adds morbidity and is not a routine solution to recurrence. Select the extent of excision according to the distribution of disease, skin involvement, previous surgery and recurrence risk.',
      bullets: ['Limited fasciectomy removes affected fascia in the involved region.', 'Dermofasciectomy removes diseased fascia together with involved overlying skin.', 'Radical excision is not a guarantee against recurrence.', 'Choose the least extensive operation that safely achieves the functional goal.'],
      checkpoint: { question: 'What is the aim of fasciectomy in Dupuytren disease?', expectedAnswer: 'To release the contracture by removing the relevant diseased fascia, not to cure the underlying disease.', explanation: 'New disease and recurrence may still develop after surgery.' }
    },
    {
      id: 'skin-incisions',
      title: 'Skin incision and wound planning',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Incision planning must allow safe identification of the cords and neurovascular structures while preserving viable skin flaps. Options include zig-zag digital incisions, Bruner-type incisions, longitudinal incisions with Z-plasties and transverse open-palm approaches. Skin may be adherent to the cord or deficient after correction. Plan in advance whether the wound can be closed, left partially open, allowed to heal by secondary intention or covered with a full-thickness skin graft. Avoid an incision design that leaves an unmanageable skin deficit.',
      bullets: ['Elevate skin flaps carefully and preserve their vascularity.', 'Do not leave diseased fascia attached to skin when this compromises complete release.', 'The open-palm technique may be useful for selected palmar wounds.', 'Have a skin-graft or local coverage plan when full extension creates a defect.'],
      checkpoint: { question: 'What should be planned before correcting a severe digital contracture?', expectedAnswer: 'How the skin defect will be managed if the skin cannot be closed without tension.', explanation: 'Skin deficiency may become apparent only after the cord is released and the digit is extended.' }
    },
    {
      id: 'safe-dissection',
      title: 'Safe fasciectomy and neurovascular protection',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'A safe dissection identifies normal anatomy before entering distorted digital tissue. Dissection commonly begins in the palm, where the neurovascular bundles can be identified in a more predictable location, and proceeds distally with the structures under direct vision. In the digit, the bundle may be displaced by a spiral cord and can be closely adherent to diseased fascia. Use careful sharp dissection, maintain visual control and avoid traction that could injure the artery or nerve.',
      bullets: ['Identify the neurovascular bundle in normal tissue first.', 'Trace the bundle distally under direct vision.', 'Expect abnormal position in spiral cord disease and revision surgery.', 'Check digit perfusion after release and before final closure.'],
      checkpoint: { question: 'Where should dissection begin to help identify the digital neurovascular bundles safely?', expectedAnswer: 'In the palm, in normal tissue, then proceed distally while tracing the structures under direct vision.', explanation: 'The anatomy is more predictable proximally; distal structures may be displaced and encased by disease.' }
    },
    {
      id: 'pip-contracture',
      title: 'PIP joint contracture and correction limits',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Long-standing PIP contracture may include secondary capsuloligamentous shortening and central slip attenuation. Even after cord release, full extension may not be achievable or maintainable. The neurovascular bundles may be shortened or tethered and may not tolerate forced correction. Gentle sequential release of selected accessory collateral structures or volar plate may be considered in selected cases, but aggressive capsulotomy can compromise stability or flexion. Preserving useful flexion may be more important than obtaining a straight but stiff finger.',
      bullets: ['Set realistic expectations for severe, long-standing PIP deformity.', 'Avoid forceful correction that threatens digital perfusion.', 'Assess extensor mechanism integrity before and after correction.', 'Do not sacrifice useful flexion for an unsafe pursuit of full extension.'],
      checkpoint: { question: 'Why may full correction of a severe long-standing PIP contracture be unsafe?', expectedAnswer: 'The neurovascular bundles may be shortened or tethered and may not tolerate forced extension; aggressive joint release may also compromise stability or flexion.', explanation: 'The operative goal is a useful, perfused finger rather than maximal extension at any cost.' }
    },
    {
      id: 'dermofasciectomy',
      title: 'Dermofasciectomy and skin grafting',
      kind: 'clinical-application',
      estimatedMinutes: 4,
      content: 'Dermofasciectomy removes diseased fascia together with involved overlying skin. It may be considered when skin is extensively involved, in selected recurrent disease or in patients with an aggressive diathesis. The resulting defect is commonly covered with a full-thickness skin graft or managed by an appropriate open-wound strategy. The operation increases wound burden and does not guarantee freedom from recurrence elsewhere.',
      bullets: ['Consider when the overlying skin is diseased or inseparable from the cord.', 'May be selected for recurrent or aggressive disease.', 'A full-thickness skin graft is a common coverage option.', 'Explain graft healing, scar management and rehabilitation.'],
      checkpoint: { question: 'What is removed during dermofasciectomy?', expectedAnswer: 'The diseased fascia together with the involved overlying skin.', explanation: 'Skin excision is the defining difference from a fasciectomy that preserves uninvolved skin.' }
    },
    {
      id: 'postoperative-rehabilitation',
      title: 'Postoperative care and hand therapy',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'After surgery, monitor wound healing, digit perfusion, sensation, pain, swelling and active motion. Hand therapy supports scar management, oedema control, tendon glide and recovery of functional movement. Extension splinting may be used selectively according to the deformity, operative findings and therapy assessment; it should not replace active rehabilitation. A sudden increase in swelling, redness, pain and stiffness after an initially satisfactory recovery should raise concern for a flare reaction.',
      bullets: ['Check vascularity and sensation after surgery.', 'Start appropriate hand therapy and encourage controlled movement.', 'Individualise splinting rather than applying it automatically.', 'Investigate infection when clinical signs support it; do not label every red swollen hand as a flare.'],
      checkpoint: { question: 'What are the main goals of postoperative hand therapy?', expectedAnswer: 'Control swelling and scar, maintain or improve motion, reduce stiffness and restore function.', explanation: 'Rehabilitation is a key part of the treatment pathway and should be planned before surgery.' }
    },
    {
      id: 'complications-flare',
      title: 'Complications and postoperative flare',
      kind: 'text',
      estimatedMinutes: 5,
      content: 'Complications include wound-healing problems, haematoma, skin necrosis, infection, digital nerve or artery injury, tendon injury, stiffness, complex regional pain syndrome and recurrence. A flare reaction may present with disproportionate swelling, redness, pain and stiffness after an initially satisfactory early recovery, often around the third or fourth postoperative week. Assess for infection and other causes before diagnosing a flare. Early frequent therapy and coordinated symptom management are important.',
      bullets: ['Digital neurovascular injury is a major operative risk.', 'Severe correction can cause traction injury to vessels and nerves.', 'Flare reaction can resemble infection or complex regional pain syndrome.', 'Stiffness and loss of flexion can be more disabling than residual extension deficit.'],
      checkpoint: { question: 'A patient develops sudden swelling, redness and stiffness several weeks after fasciectomy without clear infection. What complication should be considered?', expectedAnswer: 'A postoperative Dupuytren flare reaction.', explanation: 'It is a recognised inflammatory stiffness response; infection must still be excluded clinically.' }
    },
    {
      id: 'recurrence-outcomes',
      title: 'Recurrence, outcomes and counselling',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Recurrence is common and reported rates vary widely because studies use different definitions, follow-up periods and treatment methods. Percutaneous needle release generally has earlier recurrence than limited fasciectomy, while open surgery has greater wound and recovery burden. Explain that surgery usually improves function but cannot cure the disease. Younger patients and those with diathesis may develop recurrent or new disease and may require further treatment. Agree a functional goal before intervention.',
      bullets: ['Explain the difference between residual deformity, recurrence and extension of disease.', 'Discuss treatment-specific recovery and recurrence trade-offs.', 'Avoid quoting one recurrence percentage as universal.', 'Set a functional goal that matters to the patient.'],
      checkpoint: { question: 'Can fasciectomy guarantee that Dupuytren disease will not return?', expectedAnswer: 'No. It can improve contracture and function, but recurrence or new disease may develop.', explanation: 'The operation treats the current pathological fascia, not the underlying predisposition.' }
    }
  ],
  knowledgeCheck: [
    { id: 'dupuytren-q01', type: 'single-best-answer', prompt: 'Which tissue is primarily affected in Dupuytren disease?', options: ['Flexor tendon substance', 'Palmar and digital fascia', 'Extensor tendon central slip only', 'Articular cartilage', 'Digital nerve epineurium'], correctIndex: 1, answer: 'Palmar and digital fascia.', explanation: 'Dupuytren disease is a benign fibroproliferative disorder of the palmar and digital fascia, producing nodules and cords.', sourceTopic: 'definition-natural-history', weakPointTags: ['pathology', 'anatomy'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q02', type: 'single-best-answer', prompt: 'Which digit is most commonly affected?', options: ['Thumb', 'Index finger', 'Middle finger', 'Ring finger', 'Little finger only'], correctIndex: 3, answer: 'Ring finger.', explanation: 'The ulnar rays are commonly involved and the ring finger is most frequently affected.', sourceTopic: 'definition-natural-history', weakPointTags: ['clinical-pattern'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q03', type: 'single-best-answer', prompt: 'Which combination best describes Dupuytren diathesis?', options: ['Older age, unilateral disease and no family history', 'Young onset, bilateral disease, family history and ectopic fibromatosis', 'Isolated thumb pain after trauma', 'Acute infection with tendon sheath swelling', 'Single painless ganglion at the wrist'], correctIndex: 1, answer: 'Young onset, bilateral disease, family history and ectopic fibromatosis.', explanation: 'These features identify a more aggressive phenotype and are important in recurrence counselling.', sourceTopic: 'diathesis', weakPointTags: ['diathesis', 'recurrence'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q04', type: 'single-best-answer', prompt: 'Which cell type is central to active contraction in Dupuytren nodules?', options: ['Chondrocyte', 'Osteoclast', 'Myofibroblast', 'Schwann cell', 'Endothelial cell'], correctIndex: 2, answer: 'Myofibroblast.', explanation: 'Myofibroblasts in cellular nodules contribute to active tissue contraction.', sourceTopic: 'pathology-phases', weakPointTags: ['pathology'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q05', type: 'single-best-answer', prompt: 'Which sequence correctly lists Luck’s phases?', options: ['Inflammatory, necrotic, healing', 'Proliferative, involutional, residual', 'Acute, subacute, chronic', 'Nodular, infectious, fibrotic', 'Vascular, neural, muscular'], correctIndex: 1, answer: 'Proliferative, involutional, residual.', explanation: 'Luck described three phases in the evolution of Dupuytren tissue.', sourceTopic: 'pathology-phases', weakPointTags: ['classification'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q06', type: 'single-best-answer', prompt: 'Which normal fascial structure forms the pretendinous cord?', options: ['Cleland ligament', 'Pretendinous band', 'Landsmeer ligament', 'Deep transverse metacarpal ligament', 'Volar plate'], correctIndex: 1, answer: 'Pretendinous band.', explanation: 'The pretendinous band becomes a pretendinous cord and commonly contributes to MCP flexion contracture.', sourceTopic: 'fascial-anatomy', weakPointTags: ['cord-anatomy'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q07', type: 'single-best-answer', prompt: 'Which cord is particularly associated with displacement of the digital neurovascular bundle?', options: ['Pretendinous cord', 'Natatory cord', 'Spiral cord', 'Central cord only', 'Transverse metacarpal ligament'], correctIndex: 2, answer: 'Spiral cord.', explanation: 'The spiral cord distorts the normal position of the digital neurovascular bundle and increases the risk of injury.', sourceTopic: 'spiral-cord', weakPointTags: ['spiral-cord', 'neurovascular-safety'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q08', type: 'single-best-answer', prompt: 'What is the typical displacement direction of the digital neurovascular bundle in spiral cord disease?', options: ['Dorsal, distal and lateral', 'Volar, proximal and toward the midline', 'Dorsal and proximal only', 'No displacement occurs', 'Distal and superficial only'], correctIndex: 1, answer: 'Volar, proximal and toward the midline.', explanation: 'The bundle may become superficial and move toward the midline, so its usual position cannot be assumed.', sourceTopic: 'spiral-cord', weakPointTags: ['spiral-cord', 'neurovascular-safety'], difficulty: 'advanced', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q09', type: 'single-best-answer', prompt: 'What does a positive Hueston tabletop test mean?', options: ['The patient cannot flex the MCP joint', 'The patient cannot place the palm flat on a rigid surface', 'The patient has loss of thumb opposition', 'The patient has median nerve palsy', 'The patient has a fixed DIP extension deformity'], correctIndex: 1, answer: 'The palm cannot be placed flat on a rigid surface.', explanation: 'The tabletop test is a simple functional assessment of the contracture.', sourceTopic: 'tabletop-test', weakPointTags: ['examination'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q10', type: 'single-best-answer', prompt: 'Which is a common indication to consider intervention for an MCP contracture?', options: ['Any palpable nodule without contracture', 'Approximately 10 degrees', 'More than about 30 degrees', 'Only 90 degrees or more', 'Only when pain is severe'], correctIndex: 2, answer: 'More than about 30 degrees.', explanation: 'An MCP contracture greater than approximately 30 degrees is a commonly used threshold; PIP contracture and functional impairment also matter.', sourceTopic: 'indications', weakPointTags: ['indications'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q11', type: 'single-best-answer', prompt: 'What is the defining action of percutaneous needle fasciotomy?', options: ['Excision of the entire palmar aponeurosis', 'Percutaneous division of a palpable cord', 'Transfer of the flexor digitorum superficialis', 'Release of the A1 pulley', 'Excision of the digital neurovascular bundle'], correctIndex: 1, answer: 'Percutaneous division of a palpable cord.', explanation: 'Needle fasciotomy divides the cord but does not excise the diseased fascia.', sourceTopic: 'needle-fasciotomy', weakPointTags: ['treatment-options'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q12', type: 'single-best-answer', prompt: 'Compared with limited fasciectomy, what is the usual recurrence trade-off after needle fasciotomy?', options: ['Lower recurrence in all studies', 'No recurrence', 'Earlier or more frequent recurrence', 'Recurrence occurs only in the thumb', 'Recurrence is unrelated to technique'], correctIndex: 2, answer: 'Earlier or more frequent recurrence.', explanation: 'Needle fasciotomy has a smaller initial treatment burden but generally earlier recurrence than limited fasciectomy.', sourceTopic: 'needle-fasciotomy', weakPointTags: ['recurrence', 'treatment-options'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q13', type: 'single-best-answer', prompt: 'What is injected during enzymatic fasciotomy?', options: ['Hyaluronic acid', 'Collagenase Clostridium histolyticum', 'Botulinum toxin', 'Platelet-rich plasma', 'Local anaesthetic alone'], correctIndex: 1, answer: 'Collagenase Clostridium histolyticum.', explanation: 'Collagenase is injected into a selected palpable cord, followed by manipulation after the prescribed interval; availability varies by country.', sourceTopic: 'collagenase', weakPointTags: ['treatment-options'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q14', type: 'single-best-answer', prompt: 'What is removed in a dermofasciectomy?', options: ['Only the skin', 'Only the flexor tendon sheath', 'Diseased fascia and involved overlying skin', 'The digital nerve and artery', 'The MCP joint capsule only'], correctIndex: 2, answer: 'Diseased fascia and involved overlying skin.', explanation: 'Dermofasciectomy includes removal of involved skin with the diseased fascia and often requires skin graft coverage.', sourceTopic: 'dermofasciectomy', weakPointTags: ['operative-technique'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q15', type: 'single-best-answer', prompt: 'Where should the neurovascular bundle be identified before distal dissection?', options: ['At the fingertip', 'In normal tissue in the palm', 'Only after the cord is divided', 'Inside the spiral cord', 'At the DIP joint crease'], correctIndex: 1, answer: 'In normal tissue in the palm.', explanation: 'Proximal identification in predictable anatomy allows the bundle to be traced distally under direct vision.', sourceTopic: 'safe-dissection', weakPointTags: ['operative-safety'], difficulty: 'advanced', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q16', type: 'single-best-answer', prompt: 'Why should a severe long-standing PIP contracture not be forcibly corrected?', options: ['It always causes flexor tendon rupture', 'The neurovascular bundle may not tolerate tension and joint release may impair stability or flexion', 'It causes immediate infection', 'It prevents skin graft take in every case', 'It produces a median nerve palsy'], correctIndex: 1, answer: 'The neurovascular bundle may not tolerate tension and joint release may impair stability or flexion.', explanation: 'A useful, perfused finger is more important than forcing complete extension at the expense of vascularity, stability or flexion.', sourceTopic: 'pip-contracture', weakPointTags: ['pip-contracture', 'operative-safety'], difficulty: 'advanced', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q17', type: 'single-best-answer', prompt: 'Which feature most strongly supports consideration of dermofasciectomy?', options: ['An isolated painless nodule with full extension', 'Involved overlying skin in recurrent or aggressive disease', 'A normal palmar skin envelope', 'A trigger finger at the A1 pulley', 'An isolated sensory deficit'], correctIndex: 1, answer: 'Involved overlying skin in recurrent or aggressive disease.', explanation: 'Dermofasciectomy removes diseased skin with the fascia and may be considered in selected recurrent or aggressive cases.', sourceTopic: 'dermofasciectomy', weakPointTags: ['operative-technique'], difficulty: 'advanced', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q18', type: 'single-best-answer', prompt: 'A patient develops swelling, redness and marked stiffness several weeks after fasciectomy, after an initially satisfactory recovery. Which complication should be considered?', options: ['Acute tendon rupture', 'Dupuytren flare reaction', 'New carpal tunnel syndrome', 'Acute compartment syndrome', 'Recurrent trigger finger'], correctIndex: 1, answer: 'Dupuytren flare reaction.', explanation: 'A flare can present with sudden swelling, redness and stiffness; infection and other causes must still be assessed.', sourceTopic: 'complications-flare', weakPointTags: ['complications'], difficulty: 'advanced', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q19', type: 'single-best-answer', prompt: 'Which statement best describes the goal of surgery?', options: ['Permanent cure of the fibroproliferative tendency', 'Complete removal of all normal palmar fascia', 'Improvement of contracture and function without promising cure', 'Prevention of all future nodules', 'Restoration of normal sensation in every patient'], correctIndex: 2, answer: 'Improvement of contracture and function without promising cure.', explanation: 'Surgery treats the current deformity but does not remove the biological predisposition to recurrence or new disease.', sourceTopic: 'recurrence-outcomes', weakPointTags: ['counselling', 'recurrence'], difficulty: 'core', reviewStatus: 'content-inspected' },
    { id: 'dupuytren-q20', type: 'single-best-answer', prompt: 'Which postoperative measure is central to recovery after fasciectomy?', options: ['Prolonged immobilisation for every patient', 'Early appropriate hand therapy for swelling, scar and motion', 'Routine antibiotics for six weeks', 'Avoidance of all finger movement', 'Immediate heavy strengthening'], correctIndex: 1, answer: 'Early appropriate hand therapy for swelling, scar and motion.', explanation: 'Hand therapy supports scar management, oedema control and recovery of useful movement; splinting is individualised.', sourceTopic: 'postoperative-rehabilitation', weakPointTags: ['rehabilitation'], difficulty: 'core', reviewStatus: 'content-inspected' }
  ],
  version: '1.0',
  lastReviewed: '2026-12-03'
};
