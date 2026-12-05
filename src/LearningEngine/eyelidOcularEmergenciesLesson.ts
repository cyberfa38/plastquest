import type { PlasticSurgeryLesson } from './lessonSchema';

export const eyelidOcularEmergenciesLesson: PlasticSurgeryLesson = {
  id: 'eyelid-ocular-emergencies',
  topic: 'Eyelid and ocular emergencies',
  world: 'Trauma & Emergency',
  summary: 'Recognise sight-threatening ocular trauma and eyelid injuries, perform a safe focused examination, initiate immediate protective measures and coordinate urgent ophthalmic management.',
  objectives: [
    'Perform and document a structured visual and ocular examination after trauma.',
    'Recognise suspected open-globe injury and protect the eye without causing further damage.',
    'Diagnose orbital compartment syndrome clinically and initiate urgent decompression pathways.',
    'Recognise chemical injury, hyphema, corneal abrasion and traumatic optic neuropathy.',
    'Identify eyelid lacerations involving the margin, levator, canthal tendons or lacrimal drainage system.',
    'Select urgent investigations without delaying time-critical treatment.',
    'Coordinate ophthalmology, oculoplastic, maxillofacial and trauma care.',
    'Present a safe first-hour management plan for sight-threatening injury.'
  ],
  prerequisites: ['Initial assessment and resuscitation', 'Facial trauma', 'Facial soft-tissue trauma', 'Eyelid anatomy', 'Basic ocular examination'],
  tags: ['ocular trauma', 'open globe', 'orbital compartment syndrome', 'retrobulbar haematoma', 'chemical eye injury', 'hyphema', 'corneal abrasion', 'traumatic optic neuropathy', 'eyelid laceration', 'canalicular injury'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 70,
  uemsCompetencies: [
    'UEMS 2024 Craniomaxillofacial trauma (pp. 70–73): recognise time-critical ocular injury, assess the orbit and its contents, examine eyelids and lacrimal apparatus, and coordinate urgent specialist care.',
    'UEMS 2024 Craniomaxillofacial trauma (pp. 72–73): recognise and manage retrobulbar haemorrhage and other vision-threatening emergencies.',
    'UEMS 2024 Head and Neck/Craniomaxillofacial trauma: assess ocular and cranial nerve function and formulate an appropriate investigation and management plan.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch34', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Eyelid and Lacrimal Apparatus', pageRange: 'pp. 438–439', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-2022-ch35', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 35: Facial Skeletal Trauma — Ophthalmic Consequences', pageRange: 'pp. 467–469', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch34', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 34: Facial Soft Tissue Trauma — Lacrimal Apparatus', pageRange: 'p. 309', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch35', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 35: Facial Skeletal Trauma — Ophthalmic Emergencies', pageRange: 'pp. 321–322', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-facial-trauma', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Craniomaxillofacial trauma', pageRange: 'pp. 70–73', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'oe-priorities',
      title: '1. The first priority is preservation of vision',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Ocular trauma can cause irreversible visual loss even when external injury appears modest. Start with the whole patient and address airway, breathing, circulation and associated head injury. Then document visual function before any local anaesthetic, sedation or intervention when this is safe. Ask about pain, visual loss, diplopia, photophobia, foreign-body sensation, chemical exposure and the exact mechanism. A threatened globe or orbit requires immediate senior and ophthalmology involvement.',
      bullets: [
        'Use the trauma primary survey before detailed eye assessment.',
        'Record visual acuity in each eye separately as early as possible.',
        'Document pupils, ocular movements, globe position and eyelid function.',
        'Treat chemical exposure and orbital compartment syndrome as time-critical emergencies.',
        'Do not allow a normal-looking external eye to reassure you when vision or pupils are abnormal.'
      ],
    
 checkpoint: { question: "A patient presents after periocular trauma with reduced vision and severe pain. What are your immediate priorities?", expectedAnswer: "Use a safe trauma approach, assess vision and pupils, identify open-globe injury or orbital compartment syndrome, protect the eye and obtain urgent ophthalmology input.", explanation: "Time-critical sight-threatening injuries must be recognised before routine imaging or wound repair." },
 },
    {
      id: 'oe-examination',
      title: '2. Safe focused ocular examination',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Assess visual acuity in each eye separately, using the best available method and documenting the result. Examine pupil size, shape and reaction; look for a relative afferent pupillary defect when trained to do so. Assess extraocular movements, diplopia, pain on movement, proptosis, chemosis, subconjunctival haemorrhage, hyphema, corneal clarity and visible foreign material. Inspect the eyelids and surrounding tissues. Measure intraocular pressure only when an open-globe injury has been excluded and it is safe to do so. If the globe may be open, avoid pressure, manipulation and tonometry.',
      bullets: [
        'Visual acuity: each eye separately; record even if reduced to counting fingers, hand movements or light perception.',
        'Pupils: size, shape, direct and consensual response; assess RAPD when possible.',
        'Motility: diplopia, restriction, pain and ophthalmoplegia.',
        'External signs: proptosis, chemosis, subconjunctival haemorrhage, lid injury and hyphema.',
        'Do not perform tonometry or press on the eye if open-globe injury is suspected.'
      ],
    
 checkpoint: { question: "Which components should be documented in a focused ocular examination after trauma?", expectedAnswer: "Visual acuity in each eye, pupils and RAPD, ocular movements, globe position, external signs, corneal clarity, hyphema and eyelid function.", explanation: "Do not measure intraocular pressure or apply pressure if an open globe is suspected." },
 },
    {
      id: 'oe-open-globe',
      title: '3. Suspected open-globe injury: protect, do not manipulate',
      kind: 'pitfall',
      estimatedMinutes: 7,
      content: 'Suspect an open globe after penetrating trauma, a high-velocity foreign body, a full-thickness corneal or scleral wound, a peaked or irregular pupil, uveal prolapse, a very shallow or asymmetric anterior chamber, or unexplained severe visual loss. Apply a rigid eye shield without pressure. Do not patch tightly, manipulate the globe, remove an embedded object or perform tonometry. Keep the patient fasting, control pain and nausea, and arrange immediate ophthalmology assessment and transfer to an appropriate centre. Tetanus and systemic antimicrobial prophylaxis follow the local open-globe protocol.',
      bullets: [
        'Rigid shield only; avoid pressure on the globe.',
        'Do not remove protruding or embedded foreign bodies.',
        'Avoid tonometry, ocular ultrasound with pressure, eyelid retraction that compresses the globe and forced examination.',
        'Keep fasting and control vomiting to reduce pressure surges.',
        'Urgent ophthalmology assessment is mandatory; do not delay referral for routine imaging.'
      ],
    
 checkpoint: { question: "A patient has a peaked pupil and suspected uveal prolapse after penetrating trauma. What should you do immediately?", expectedAnswer: "Apply a rigid eye shield without pressure, avoid manipulation or tonometry, keep the patient fasting, control pain and nausea, and arrange immediate ophthalmology assessment.", explanation: "Do not remove an embedded object or delay specialist referral for routine imaging." },
 },
    {
      id: 'oe-orbital-compartment',
      title: '4. Orbital compartment syndrome and retrobulbar haematoma',
      kind: 'algorithm',
      estimatedMinutes: 8,
      content: 'Orbital compartment syndrome is a clinical emergency caused by rapidly increasing orbital pressure, commonly from retrobulbar haemorrhage. Look for severe orbital pain, rapidly progressive proptosis, a tense orbit, tight eyelids, reduced vision, RAPD, ophthalmoplegia and elevated intraocular pressure when measurement is safe. The combination of a tense proptotic orbit and visual compromise after trauma should trigger immediate action. Call ophthalmology and the relevant senior team, but do not wait for CT when the clinical diagnosis is clear. Urgent lateral canthotomy and cantholysis by a trained clinician may be required to decompress the orbit. Continue specialist management and reassess vision and perfusion immediately.',
      bullets: [
        'Recognise rapidly progressive proptosis, tense orbit, reduced vision, RAPD and ophthalmoplegia.',
        'Diagnosis is clinical; imaging must not delay decompression in a clear emergency.',
        'Urgent lateral canthotomy and cantholysis may be vision-saving when indicated.',
        'Reassess visual acuity, pupils, proptosis and orbital tension after decompression.',
        'Post-blepharoplasty retrobulbar haematoma is covered in the Blepharoplasty lesson; this section focuses on traumatic orbital compartment syndrome.'
      ],
    
 checkpoint: { question: "After facial trauma, a patient develops rapidly progressive proptosis, a tense orbit and reduced vision. What is the diagnosis and immediate action?", expectedAnswer: "Suspect orbital compartment syndrome; call the senior and ophthalmology team and arrange immediate decompression by a trained clinician, without waiting for CT when the clinical diagnosis is clear.", explanation: "Lateral canthotomy and cantholysis may be vision-saving. Reassess vision, pupils and orbital tension immediately." },
 },
    {
      id: 'oe-chemical',
      title: '5. Chemical injury: irrigate immediately',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'Chemical exposure to the eye requires immediate copious irrigation. Start at the scene or first point of contact; do not wait for a full history, transfer or ophthalmology review. Use saline or clean water if saline is not immediately available. Remove contact lenses and visible particulate matter, including material trapped in the fornices, while continuing irrigation. Check ocular surface pH when available and continue irrigation until it is within the physiological range, then arrange urgent ophthalmology assessment. Identify the chemical when possible without delaying decontamination.',
      bullets: [
        'Begin irrigation immediately; do not delay to identify the chemical.',
        'Use saline or clean water if saline is not immediately available.',
        'Remove contact lenses and particulate material from the conjunctival fornices.',
        'Check pH and repeat after a pause to ensure it remains physiological.',
        'Arrange urgent ophthalmology review after initial decontamination.'
      ],
    
 checkpoint: { question: "A chemical splashes into a patient's eye in the emergency department. What is the first action?", expectedAnswer: "Begin copious irrigation immediately with saline or clean water; remove contact lenses and particulate matter and continue until ocular surface pH is physiological.", explanation: "Do not delay irrigation for history, transfer or specialist review." },
 },
    {
      id: 'oe-anterior-segment',
      title: '6. Anterior segment injuries: cornea, pupil and hyphema',
      kind: 'comparison',
      estimatedMinutes: 7,
      content: 'Corneal abrasion causes pain, tearing, photophobia and foreign-body sensation; fluorescein staining helps identify an epithelial defect after open-globe injury has been excluded. Avoid topical steroids and do not prescribe topical anaesthetic for unsupervised use. Hyphema is blood in the anterior chamber and may be associated with raised intraocular pressure and rebleeding. Document visual acuity and the level of blood, protect the eye, elevate the head and arrange urgent ophthalmology assessment. Traumatic mydriasis suggests iris sphincter injury. Do not assume a normal external appearance excludes deeper ocular injury.',
      table: {
        headers: ['Injury', 'Clinical clue', 'Priority'],
        rows: [
          ['Corneal abrasion', 'Pain, photophobia, fluorescein-positive epithelial defect', 'Exclude open globe; protect surface and arrange appropriate review'],
          ['Hyphema', 'Blood in the anterior chamber', 'Urgent ophthalmology assessment and monitoring for rebleed or raised pressure'],
          ['Traumatic mydriasis', 'Irregular or persistently dilated pupil', 'Document pupil findings and assess associated injury'],
          ['Iridodialysis', 'Abnormal pupil contour or iris root injury', 'Specialist assessment and follow-up']
        ]
      },
      bullets: [
        'Use fluorescein only when open-globe injury is not suspected.',
        'Avoid topical steroid or unsupervised topical anaesthetic for corneal abrasion.',
        'Hyphema requires visual acuity documentation and urgent ophthalmology input.',
        'A dilated or irregular pupil after trauma requires assessment for iris and neurological injury.'
      ],
    
 checkpoint: { question: "A patient has a painful photophobic eye after trauma. When is fluorescein examination appropriate and what important injury must first be excluded?", expectedAnswer: "Fluorescein can identify a corneal epithelial defect, but first exclude an open-globe injury.", explanation: "Hyphema, traumatic mydriasis and other anterior segment injuries also require visual acuity documentation and urgent ophthalmology assessment." },
 },
    {
      id: 'oe-posterior',
      title: '7. Posterior segment injury and traumatic optic neuropathy',
      kind: 'clinical-application',
      estimatedMinutes: 6,
      content: 'Vitreous haemorrhage, retinal detachment, scleral rupture, retinal arterial occlusion and optic nerve injury may cause visual loss with limited external signs. Traumatic optic neuropathy can present with reduced vision and a relative afferent pupillary defect despite an initially unremarkable globe and fundus examination. It may occur with or without a facial fracture. Sudden severe monocular visual loss may indicate central retinal artery occlusion and requires immediate ophthalmology and stroke-pathway assessment. Arrange urgent ophthalmology assessment and appropriate imaging when optic nerve or posterior segment injury is suspected. Treatment decisions, including observation or any proposed medical or surgical intervention, require specialist assessment; do not start high-dose steroids routinely without an agreed specialist indication.',
      bullets: [
        'Reduced vision with RAPD and little external injury should raise concern for traumatic optic neuropathy.',
        'Sudden severe monocular visual loss may be retinal arterial occlusion and needs immediate assessment.',
        'Consider retinal, vitreous, scleral and optic nerve injury when visual loss is unexplained.',
        'Urgent ophthalmology assessment is required.',
        'Do not assume steroids or optic canal decompression are routine treatments for every suspected traumatic optic neuropathy.'
      ],
    
 checkpoint: { question: "A patient has marked monocular visual loss and a relative afferent pupillary defect, but the external eye appears relatively normal. What injuries must you consider?", expectedAnswer: "Traumatic optic neuropathy and posterior segment injuries such as retinal detachment, vitreous haemorrhage or retinal arterial occlusion.", explanation: "A normal external appearance does not exclude serious posterior injury; arrange urgent ophthalmology assessment and appropriate imaging." },
 },
    {
      id: 'oe-eyelid',
      title: '8. Eyelid lacerations: identify structures that need specialist repair',
      kind: 'algorithm',
      estimatedMinutes: 7,
      content: 'Examine the eyelid for margin involvement, full-thickness injury, tissue loss, orbital septum violation, levator disruption and medial or lateral canthal tendon injury. A ptotic upper lid after trauma may indicate levator injury. Telecanthus or medial canthal displacement suggests tendon disruption. Medial eyelid lacerations may involve the canaliculus, especially the lower canaliculus. These injuries require prompt oculoplastic or ophthalmic assessment. Protect the cornea and globe while arranging repair. General facial laceration irrigation and closure are covered in Facial Soft-Tissue Trauma; defect reconstruction is covered in Eyelid Reconstruction.',
      bullets: [
        'Eyelid margin injury requires precise specialist alignment to prevent notching.',
        'New ptosis may indicate levator injury.',
        'Telecanthus or displaced canthus suggests canthal tendon injury.',
        'Medial eyelid laceration may disrupt the canaliculus; involve ophthalmology/oculoplastics.',
        'Do not close a complex eyelid wound before defining globe, levator, canthal and lacrimal injury.'
      ],
    
 checkpoint: { question: "A patient has a medial eyelid laceration, new ptosis and telecanthus. Which structures may be injured?", expectedAnswer: "The canaliculus, levator aponeurosis and medial canthal tendon may be injured; arrange urgent ophthalmic or oculoplastic assessment.", explanation: "Define globe, margin, levator, canthal and lacrimal injuries before attempting closure." },
 },
    {
      id: 'oe-investigations',
      title: '9. Investigations, referral and safe sequencing',
      kind: 'key-points',
      estimatedMinutes: 6,
      content: 'The investigation depends on the suspected injury and whether the globe is intact. CT of the orbits and head may be required for suspected foreign body, orbital injury, optic nerve injury or associated head trauma. Do not delay decompression for orbital compartment syndrome or irrigation for chemical injury. Avoid MRI if a metallic intraocular foreign body is possible until this has been excluded. Coordinate emergency, ophthalmology, oculoplastic, maxillofacial and neurosurgical care according to the injury. Document baseline visual acuity, pupils, ocular motility and all interventions.',
      bullets: [
        'CT is useful for orbital and associated head injury when indicated.',
        'Do not use MRI until metallic foreign body has been excluded.',
        'Imaging does not precede urgent chemical irrigation or decompression for clear orbital compartment syndrome.',
        'Document time of injury, visual acuity, pupil findings, motility and treatment times.',
        'Arrange transfer to a centre with appropriate ophthalmic capability when required.'
      ],
    
 checkpoint: { question: "When should CT be obtained in ocular trauma, and what must never be delayed for imaging?", expectedAnswer: "Use CT when orbital, foreign-body, optic nerve or associated skeletal injury is suspected and the patient is stable; do not delay decompression for clinically evident orbital compartment syndrome or urgent ophthalmology care for an open globe.", explanation: "Investigations should answer a clinical question and must not delay time-critical treatment." },
 },
    {
      id: 'oe-board',
      title: '10. A structured oral-board answer',
      kind: 'recall',
      estimatedMinutes: 5,
      content: 'Start with ATLS and associated head injury. State the visual acuity in each eye and describe pupils, RAPD, motility, globe position and eyelid findings. Decide whether an open globe is possible and protect it without pressure. Identify orbital compartment syndrome, chemical injury or another time-critical threat and state the immediate action. Describe the likely anterior or posterior segment injury and the appropriate investigations, but do not delay emergency treatment. Finish with urgent ophthalmology involvement, specialist repair of complex eyelid injuries, documentation and reassessment.',
      bullets: [
        'Life first, vision next.',
        'Document visual acuity, pupils, RAPD and ocular motility.',
        'Protect a suspected open globe with a rigid shield and no pressure.',
        'Decompress a clinically diagnosed orbital compartment syndrome without waiting for routine imaging.',
        'Irrigate chemical injuries immediately.',
        'Refer complex eyelid and intraocular injuries urgently.'
      ],
    
 checkpoint: { question: "In an oral examination, how would you summarise the first-hour management of a sight-threatening ocular injury?", expectedAnswer: "Prioritise ATLS, document visual acuity and pupils, identify open globe and orbital compartment syndrome, protect the eye, initiate immediate treatment such as irrigation or decompression when indicated, and coordinate urgent ophthalmology care.", explanation: "A safe answer distinguishes diagnoses requiring immediate action from injuries needing specialist investigation and follow-up." },
 }
  ],
  knowledgeCheck: [
    {
      id: 'oe-q01', type: 'single-best-answer',
      prompt: 'A patient sustains blunt orbital trauma and develops rapidly progressive proptosis, a tense orbit and reduced vision. What is the most appropriate next step?',
      options: ['Wait for CT before any intervention', 'Treat as orbital compartment syndrome and arrange immediate decompression by a trained clinician', 'Apply a pressure patch', 'Discharge if the pupil is reactive', 'Arrange routine review in 48 hours'],
      correctIndex: 1,
      answer: 'Treat as orbital compartment syndrome and arrange immediate decompression by a trained clinician',
      explanation: 'A tense proptotic orbit with visual compromise is a clinical emergency. Imaging must not delay decompression when the diagnosis is clear.',
      sourceTopic: 'Orbital compartment syndrome', weakPointTags: ['orbital-compartment','retrobulbar-haematoma'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    },
    {
      id: 'oe-q02', type: 'single-best-answer',
      prompt: 'A patient has a suspected open-globe injury after penetrating trauma. What should be done immediately?',
      options: ['Measure intraocular pressure', 'Apply a rigid eye shield without pressure and arrange urgent ophthalmology care', 'Remove the embedded foreign body', 'Perform repeated forced eyelid opening', 'Apply a tight pressure dressing'],
      correctIndex: 1,
      answer: 'Apply a rigid eye shield without pressure and arrange urgent ophthalmology care',
      explanation: 'A shield protects the eye without increasing pressure. Manipulation, tonometry and removal of embedded objects may worsen extrusion of ocular contents.',
      sourceTopic: 'Open globe', weakPointTags: ['open-globe','eye-protection'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'uems-2024-facial-trauma'
    },
    {
      id: 'oe-q03', type: 'single-best-answer',
      prompt: 'A patient splashes an alkaline cleaning product into one eye. What is the first action?',
      options: ['Wait for ophthalmology before treatment', 'Begin copious irrigation immediately', 'Apply topical steroid drops', 'Patch the eye tightly', 'Measure visual acuity before irrigation and do not irrigate until complete'],
      correctIndex: 1,
      answer: 'Begin copious irrigation immediately',
      explanation: 'Chemical decontamination is time-critical. Irrigation starts immediately and must not be delayed by history-taking, transfer or specialist review.',
      sourceTopic: 'Chemical injury', weakPointTags: ['chemical-burn','irrigation'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch35'
    },
    {
      id: 'oe-q04', type: 'single-best-answer',
      prompt: 'Which examination finding supports traumatic optic neuropathy when the external globe appears relatively normal?',
      options: ['Bilateral pinpoint pupils', 'Relative afferent pupillary defect with reduced vision', 'Isolated eyelid bruising', 'Normal visual acuity with normal pupils', 'A small superficial skin abrasion'],
      correctIndex: 1,
      answer: 'Relative afferent pupillary defect with reduced vision',
      explanation: 'Traumatic optic neuropathy may have no obvious external or early funduscopic abnormality. RAPD is an important objective sign.',
      sourceTopic: 'Traumatic optic neuropathy', weakPointTags: ['optic-nerve','rapd'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    },
    {
      id: 'oe-q05', type: 'single-best-answer',
      prompt: 'A patient has blood visible in the anterior chamber after blunt trauma. What is the diagnosis?',
      options: ['Vitreous haemorrhage', 'Hyphema', 'Corneal abrasion', 'Traumatic mydriasis', 'Retinal detachment'],
      correctIndex: 1,
      answer: 'Hyphema',
      explanation: 'Hyphema is blood in the anterior chamber. It requires visual acuity documentation and urgent ophthalmology assessment because rebleeding and raised intraocular pressure may threaten vision.',
      sourceTopic: 'Anterior segment injury', weakPointTags: ['hyphema','anterior-segment'], difficulty: 'foundational', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    },
    {
      id: 'oe-q06', type: 'single-best-answer',
      prompt: 'Which topical treatment should be avoided in a simple corneal abrasion?',
      options: ['A prescribed topical antibiotic when indicated', 'Topical corticosteroid or unsupervised topical anaesthetic', 'Lubricating drops', 'A protective eye shield when advised', 'Specialist follow-up'],
      correctIndex: 1,
      answer: 'Topical corticosteroid or unsupervised topical anaesthetic',
      explanation: 'Topical steroids may impair healing and increase infection risk; topical anaesthetic use outside supervised examination can mask worsening injury and damage the cornea.',
      sourceTopic: 'Corneal abrasion', weakPointTags: ['corneal-abrasion','topical-medication'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    },
    {
      id: 'oe-q07', type: 'single-best-answer',
      prompt: 'A patient has a medial lower-eyelid laceration after trauma. Which structure is particularly at risk?',
      options: ['Lateral canthal tendon', 'Inferior canaliculus', 'Levator aponeurosis at the superior tarsus', 'Lacrimal gland', 'Optic nerve'],
      correctIndex: 1,
      answer: 'Inferior canaliculus',
      explanation: 'The lower canaliculus is commonly injured in medial lower-eyelid lacerations. The drainage system should be assessed and specialist repair arranged.',
      sourceTopic: 'Canalicular injury', weakPointTags: ['canaliculus','eyelid-trauma'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'oe-q08', type: 'single-best-answer',
      prompt: 'A patient develops new ptosis after a deep upper-eyelid laceration. Which structure may be disrupted?',
      options: ['Orbicularis oculi only', 'Levator aponeurosis or levator muscle', 'Inferior canaliculus', 'Lateral rectus muscle', 'Lacrimal gland duct'],
      correctIndex: 1,
      answer: 'Levator aponeurosis or levator muscle',
      explanation: 'A traumatic ptosis after a deep upper-lid wound should raise concern for levator injury and requires specialist assessment.',
      sourceTopic: 'Eyelid structural injury', weakPointTags: ['levator-injury','traumatic-ptosis'], difficulty: 'core', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch34'
    },
    {
      id: 'oe-q09', type: 'single-best-answer',
      prompt: 'Which feature is most concerning for a traumatic carotid-cavernous fistula?',
      options: ['Isolated eyelid abrasion', 'Proptosis, chemosis, ocular bruit and ophthalmoplegia', 'Small corneal abrasion', 'Mild periorbital bruising alone', 'Normal ocular motility and vision'],
      correctIndex: 1,
      answer: 'Proptosis, chemosis, ocular bruit and ophthalmoplegia',
      explanation: 'A carotid-cavernous fistula may present with progressive orbital congestion, bruit and cranial nerve dysfunction. It requires urgent specialist and vascular imaging assessment.',
      sourceTopic: 'Delayed orbital vascular injury', weakPointTags: ['carotid-cavernous-fistula','orbital-trauma'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    },
    {
      id: 'oe-q11', type: 'single-best-answer',
      prompt: 'A patient develops sudden severe monocular visual loss after facial trauma. The external eye appears relatively normal. Which time-critical diagnosis must be considered?',
      options: ['Chalazion', 'Central retinal artery occlusion', 'Uncomplicated blepharitis', 'Simple eyelid abrasion', 'Chronic dry eye'],
      correctIndex: 1,
      answer: 'Central retinal artery occlusion',
      explanation: 'Acute retinal arterial occlusion can cause profound visual loss with limited external signs. It requires immediate specialist and stroke-pathway assessment; no single treatment is universally proven.',
      sourceTopic: 'Retinal vascular emergency', weakPointTags: ['retinal-artery-occlusion','acute-visual-loss'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-qa-2023-ch35'
    },
    {
      id: 'oe-q10', type: 'single-best-answer',
      prompt: 'A patient has severe visual loss after facial trauma but little external ocular injury. Which diagnosis must be considered?',
      options: ['Simple eyelid contusion', 'Traumatic optic neuropathy', 'Uncomplicated blepharitis', 'Chalazion', 'Isolated brow laceration'],
      correctIndex: 1,
      answer: 'Traumatic optic neuropathy',
      explanation: 'Optic nerve injury can occur without obvious external globe injury. Assess visual acuity and pupils and arrange urgent ophthalmology review.',
      sourceTopic: 'Posterior segment and optic nerve injury', weakPointTags: ['optic-nerve','visual-loss'], difficulty: 'advanced', reviewStatus: 'content-inspected', sourceId: 'essentials-2022-ch35'
    }
  ],
  oralChallenge: 'A patient is brought after blunt periocular trauma with rapidly progressive proptosis, a tense orbit, reduced visual acuity and an abnormal pupil. Present your first assessment, explain the diagnosis, state what you would do immediately, discuss when imaging is appropriate, and outline your postoperative reassessment and multidisciplinary plan.',
  version: '1.0.0',
  lastReviewed: '2026-12-04'
};
