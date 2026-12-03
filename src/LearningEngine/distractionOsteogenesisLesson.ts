import type { PlasticSurgeryLesson } from './lessonSchema';

/**
 * Source-inspected teaching scaffold. AI-assisted content QA is not independent
 * specialist approval; completion does not unlock XP or mastery.
 */
export const distractionOsteogenesisLessonScaffold: PlasticSurgeryLesson = {
  id: 'head-neck-distraction-osteogenesis',
  topic: 'Distraction osteogenesis',
  world: 'Head & Neck',
  summary: 'A practical, source-grounded lesson on the biology, planning, devices, indications and craniofacial applications of gradual skeletal lengthening.',
  objectives: [
    'Define distraction osteogenesis and explain the biology of the regenerate.',
    'Describe the five histological zones and the response of surrounding soft tissues.',
    'Explain latency, rate, rhythm, activation and consolidation.',
    'Compare external and internal distraction devices.',
    'Select craniofacial indications and outline mandibular and midface planning principles.',
    'Recognise technical errors, complications and methods of prevention.',
  ],
  prerequisites: ['Craniofacial anatomy', 'Craniosynostosis', 'Craniofacial clefts', 'Bone healing'],
  tags: ['head-and-neck', 'craniofacial', 'bone-lengthening', 'distraction', 'mandible', 'midface'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 52,
  uemsCompetencies: [
    'Explain distraction osteogenesis of the craniofacial skeleton.',
    'Compare indications for distraction with traditional techniques.',
    'Select and apply distraction devices at different levels of the craniofacial skeleton.',
    'Interpret outcome evidence and recognise complications.',
    'Understand the role of distraction in syndromic craniosynostosis and midface advancement.',
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch28', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 28: Distraction Osteogenesis', pageRange: '357–362', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch28', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 28: Distraction Osteogenesis', pageRange: '258–261', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-craniofacial', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Craniofacial Surgery / Craniosynostosis', pageRange: '63–64', mappingVerified: true, contentInspected: true },
  ],
  sections: [
    {
      id: 'do-definition', title: 'Definition and biological principle', kind: 'text', estimatedMinutes: 4,
      content: 'Distraction osteogenesis (DO) creates new, vascularised bone between the ends of an osteotomy or corticotomy by gradually separating the bone segments with a fixation device. It uses controlled tensile strain to stimulate tissue generation. It is a staged process, not a single-stage lengthening procedure. Success depends on tissue vascularity and quality, stable fixation, the latency period, distraction rate and rhythm, and the underlying bone condition.',
      bullets: [
        'A gradual increase in tension stimulates bone formation and adaptation of the surrounding soft-tissue envelope.',
        'The device must remain mechanically stable while the regenerate forms.',
        'Plan the vector and the intended skeletal movement before surgery; distraction does not correct every occlusal or skeletal deformity.',
      ],
      checkpoint: { question: 'What is the basic biological stimulus in distraction osteogenesis?', expectedAnswer: 'A controlled, gradual tensile force across the osteotomy or corticotomy.', explanation: 'Consistent moderate tension stimulates new tissue formation between the bone ends.' }
    },
    {
      id: 'do-regenerate', title: 'Bone regenerate and histological zones', kind: 'anatomy', estimatedMinutes: 6,
      content: 'The new bone is called the regenerate. It is vascularised and develops normal cortical and medullary features. Its collagen fibres are organised parallel to the distraction vector. During activation, the regenerate has five zones: a central cellular proliferation zone; a transitional vasculogenesis zone; a paracentral zone where parallel collagen fibres and osteoid are produced; a transitional mineralisation front with primary mineralisation and bone spicules; and a mature bone zone with progressive calcification and cortical and cancellous elements. The pattern is mirrored on both sides of the central zone. During consolidation, the less mature central tissue matures and joins the mineralising fronts.',
      bullets: [
        'Central zone: proliferating mesenchymal cells.',
        'Vasculogenesis transition: new vascular channels develop.',
        'Paracentral zone: collagen aligns with the distraction vector and osteoid is produced.',
        'Mineralisation front: primary mineralisation and bone spicule formation.',
        'Mature bone zone: progressive cortical and cancellous bone formation.',
        'The final bone is described as indistinguishable from normal mature bone.',
      ],
      checkpoint: { question: 'Which direction do collagen fibres follow in the regenerate?', expectedAnswer: 'They are organised parallel to the distraction vector.', explanation: 'The orientation reflects the direction of the applied tensile force.' }
    },
    {
      id: 'do-soft-tissue', title: 'Soft-tissue histogenesis', kind: 'text', estimatedMinutes: 4,
      content: 'Gradual skeletal lengthening also places controlled mechanical load on skin, subcutaneous tissue, nerves, vessels and muscles. These tissues elongate and adapt; this response is called tissue histogenesis. The soft-tissue envelope expands gradually and maintains that expansion during consolidation. Compared with an equivalent acute advancement, gradual expansion may reduce blood loss, infection, dead space and relapse caused by soft-tissue recoil, while allowing larger advancements in selected patients.',
      bullets: [
        'The response is not limited to bone: skin, muscle, nerves and vessels must adapt.',
        'Gradual adaptation is particularly valuable when the soft-tissue envelope is tight or a large advancement is required.',
        'Soft-tissue adaptation does not remove the need to protect nerves, vessels, the airway and the ocular surface.',
      ],
      checkpoint: { question: 'What is tissue histogenesis in DO?', expectedAnswer: 'Gradual elongation and adaptation of the surrounding soft tissues in response to skeletal distraction.', explanation: 'The soft-tissue envelope expands along with the lengthening bone.' }
    },
    {
      id: 'do-phases', title: 'The distraction process: five steps', kind: 'algorithm', estimatedMinutes: 7,
      content: 'The process begins with an osteotomy or corticotomy and placement of a stable distraction device. Latency is the interval before activation. It allows precursor-cell migration, proliferation and early angiogenesis in the clot between the bone ends. Activation is the period of gradual separation and regenerate production. When the planned movement is achieved, activation stops and consolidation begins. The device remains in place as a rigid fixation device until the regenerate has adequate union. The exact protocol is age-, site- and patient-dependent.',
      table: {
        headers: ['Step', 'Meaning', 'Practical point'],
        rows: [
          ['Osteotomy / corticotomy', 'Create the bone segments', 'Preserve vascularity and protect adjacent structures'],
          ['Latency', 'Wait before activation', 'Usually 5–7 days; neonatal mandibular protocols may start within 0–72 hours'],
          ['Activation', 'Gradually separate the segments', 'Rate and rhythm are selected for age and anatomy'],
          ['Consolidation', 'Allow the regenerate to mature', 'Keep the device in place for stability'],
          ['Device removal', 'Remove after adequate union', 'Use clinical and imaging context; do not rely on one radiographic sign alone'],
        ]
      },
      checkpoint: { question: 'Why is the distractor left in place during consolidation?', expectedAnswer: 'It acts as a rigid fixation device and maintains stability while the regenerate unites.', explanation: 'Removing fixation too early risks loss of stability and nonunion.' }
    },
    {
      id: 'do-rate-rhythm', title: 'Latency, rate and rhythm: practical values', kind: 'comparison', estimatedMinutes: 6,
      content: 'Latency is commonly 5–7 days in the Janis chapter. In neonates undergoing mandibular distraction for Pierre Robin sequence, it may range from 0 to 72 hours. The rate is the total millimetres of lengthening per day. The chapter describes 2–4 mm/day as tolerable in neonates and infants, and approximately 1 mm/day in patients older than 1 year. The rhythm is the number of activations per day; the daily rate is commonly divided into two to four turns. More frequent, smaller increments may improve regenerate volume and quality. These are source-based reference values, not universal prescriptions; the treating craniofacial team individualises the protocol.',
      table: {
        headers: ['Parameter', 'Typical source value', 'If poorly selected'],
        rows: [
          ['Latency', 'Usually 5–7 days; selected neonatal mandibular cases 0–72 hours', 'Premature activation may compromise regenerate biology'],
          ['Rate', 'About 1 mm/day after 1 year; 2–4 mm/day may be tolerated in neonates/infants', 'Too slow: premature consolidation; too fast: fibrous union or local ischaemia'],
          ['Rhythm', 'Usually split into 2–4 activations/day', 'Large infrequent steps may reduce regenerate quality'],
          ['Consolidation', 'Often about 8 weeks, or until clinical/radiological healing', 'Early removal risks instability and nonunion'],
        ]
      },
      bullets: [
        'Rate = millimetres per day.',
        'Rhythm = number of activation events per day.',
        'Do not confuse the rate with the rhythm.',
        'Age and anatomical site change the protocol; avoid applying infant mandibular values to every craniofacial distraction.',
      ],
      checkpoint: { question: 'What is the difference between distraction rate and rhythm?', expectedAnswer: 'Rate is millimetres per day; rhythm is how many times per day the device is activated.', explanation: 'A daily rate can be divided into several smaller activation events.' }
    },
    {
      id: 'do-indications', title: 'Craniofacial indications and treatment goals', kind: 'key-points', estimatedMinutes: 6,
      content: 'Craniofacial DO is used when gradual skeletal lengthening offers an advantage over acute advancement or bone grafting. Mandibular indications include hemifacial microsomia, micrognathia and selected neonatal airway compromise related to mandibular deficiency. Midface or maxillary distraction may be considered for large advancements, particularly when more than 1 cm is required and the soft-tissue envelope is relatively tight. Le Fort III or monobloc advancement may be used in selected syndromic craniosynostosis patients with severe midface hypoplasia and exorbitism. Posterior cranial vault distraction is another application in selected syndromic craniosynostosis.',
      bullets: [
        'Mandible: improve mandibular dimensions, occlusion and the relationship of the tongue base to the airway.',
        'Midface/maxilla: improve midface projection and achieve functional occlusion.',
        'Le Fort III/monobloc: selected severe syndromic midface hypoplasia and exorbitism.',
        'Posterior vault: selected syndromic bicoronal craniosynostosis.',
        'The choice between DO and conventional advancement/bone grafting depends on anatomy, magnitude of movement, soft-tissue compliance, age, airway/vision status and team experience.',
      ],
      checkpoint: { question: 'Why can distraction be useful when a midface advancement greater than 1 cm is needed?', expectedAnswer: 'Gradual advancement allows the soft tissues to adapt to the larger movement.', explanation: 'The gradual process expands the soft-tissue envelope rather than requiring an acute advancement.' }
    },
    {
      id: 'do-devices', title: 'External and internal devices', kind: 'comparison', estimatedMinutes: 5,
      content: 'External devices use percutaneous pins connected to a uniplanar or multiplanar frame; a rigid external distraction (RED) halo can be used for midface movement. They are generally easier to apply and remove and allow better segment control, multiple vectors and vector changes during distraction. Their disadvantages include visible pin sites, social stigma and possible device dislodgement. Internal devices are buried directly on bone. They reduce cutaneous scarring and are less visible and less likely to dislodge, but they are harder to apply, commit the surgeon to a single vector determined at insertion, and usually require an operation under anaesthesia for removal.',
      table: {
        headers: ['Feature', 'External device', 'Internal device'],
        rows: [
          ['Vector control', 'Can use multiple vectors and alter them during distraction', 'Usually a single fixed vector'],
          ['Visibility', 'Visible; may be socially stigmatising', 'Buried and less visible'],
          ['Application', 'Generally easier', 'More difficult; requires direct placement on bone'],
          ['Removal', 'Often easier; percutaneous pins may still need anaesthesia for removal', 'Usually requires a second operation under anaesthesia'],
          ['Risks / trade-offs', 'Pin-site scars and dislodgement', 'Less vector flexibility and a planned removal procedure'],
        ]
      },
      checkpoint: { question: 'What is the principal advantage of an external device over an internal mandibular distractor?', expectedAnswer: 'It allows multiple vectors and vector adjustment during distraction.', explanation: 'An internal device is generally committed to one vector at the time of placement.' }
    },
    {
      id: 'do-mandible', title: 'Mandibular distraction: planning and operative principles', kind: 'clinical-application', estimatedMinutes: 6,
      content: 'Mandibular distraction aims to restore mandibular dimensions and occlusion and to improve the relationship of the tongue base to the airway. Transport distraction may also be used in selected mandibular reconstruction, including temporomandibular joint reconstruction. Exposure may be through a Risdon or intraoral incision. Preoperative imaging determines the osteotomy site and vector. The device is commonly secured before completing the osteotomy because a mobile ramus can make device application difficult. Osteotomy design depends on the required movement: a vertical or L-shaped ramus osteotomy can provide horizontal advancement; an oblique osteotomy can provide combined horizontal and vertical movement. Confirm the vector, and ensure bilateral vectors are collinear when appropriate.',
      bullets: [
        'Assess occlusion, mandibular asymmetry, airway, dental development and the inferior alveolar nerve.',
        'Preoperative dental assessment, radiographs and CT help avoid tooth-bud and nerve injury.',
        'The osteotomy pattern must match the required vector and movement.',
        'Mandibular distraction can improve airway patency by advancing the tongue base; it does not by itself correct a class III malocclusion caused by mandibular prognathism.',
      ],
      checkpoint: { question: 'Why is the distractor often secured before completing the mandibular osteotomy?', expectedAnswer: 'Once the ramus is mobile, accurate application and fixation of the device become more difficult.', explanation: 'Device placement is easier while the mandibular segment remains stable.' }
    },
    {
      id: 'do-midface', title: 'Midface and maxillary distraction', kind: 'clinical-application', estimatedMinutes: 4,
      content: 'Midface or maxillary distraction aims to improve midface retrusion, achieve class I functional occlusion and improve facial balance. It is useful when a large advancement is required and gradual soft-tissue adaptation is desirable. Exposure may use a gingivobuccal incision, with a coronal approach when needed. Preoperative imaging guides the Le Fort I, II or III osteotomy level. Complete the osteotomy or disjunction and confirm segment mobility in the required planes before applying the device. Protect developing tooth buds during planning and surgery.',
      bullets: [
        'Choose the osteotomy level according to the deformity and intended movement.',
        'Plan the vector in three dimensions and assess occlusion and orbital relationships.',
        'Avoid tooth-bud injury and coordinate orthodontic and maxillofacial input.',
        'Aesthetic improvement is a goal, but functional occlusion and skeletal relationships remain central.',
      ],
      checkpoint: { question: 'What are the main goals of midface/maxillary distraction?', expectedAnswer: 'Improve midface retrusion, achieve class I functional occlusion and improve facial appearance.', explanation: 'The operation should address functional and skeletal goals, not appearance alone.' }
    },
    {
      id: 'do-complications', title: 'Complications, prevention and follow-up', kind: 'complications', estimatedMinutes: 6,
      content: 'Complications include inappropriate vector, pin-site infection, hardware failure or dislodgement, premature consolidation, pain that prevents activation, fibrous union or nonunion, nerve injury and tooth-bud damage. In the 3,278-case review cited by Janis, inappropriate vector was reported in 8.8% with single-vector devices and 7.2% with multivector devices; pin-site infection was 5.2%. These historical figures describe that review and should not be presented as universal contemporary rates. Inappropriate vector was the most frequent complication in that review. Prevention begins with careful three-dimensional planning, stable device placement, dental and nerve protection, family education and close follow-up. If distraction fails, bone grafting may be required.',
      bullets: [
        'Before surgery: define the desired movement, vector, dental anatomy, nerve course and fixation points.',
        'During surgery: confirm device stability, osteotomy completion and vector alignment.',
        'During activation: monitor occlusion, symmetry, pain, pin sites, device function and airway/vision where relevant.',
        'During consolidation: maintain fixation until adequate union is established.',
        'Discuss the visible device, pin-site scars, compliance demands, possible reoperation and risk of secondary correction.',
      ],
      checkpoint: { question: 'What was the most common complication in the 3,278-case review cited in the chapter?', expectedAnswer: 'Inappropriate distraction vector, particularly with single-vector devices.', explanation: 'The review reported 8.8% for single-vector and 7.2% for multivector devices.' }
    },
    {
      id: 'do-clinical-synthesis', title: 'Clinical synthesis and decision checklist', kind: 'recall', estimatedMinutes: 4,
      content: 'A safe DO plan starts with the deformity and the functional problem, not with the device. Define the required skeletal movement and vector; assess the soft-tissue envelope, occlusion, airway, orbit, dental development and nerve anatomy. Compare gradual distraction with acute advancement or grafting. Select the device based on vector flexibility, visibility, removal and patient/family factors. Explain latency, rate, rhythm, activation and consolidation. Finally, plan surveillance for vector error, infection, device problems, premature consolidation, nonunion, nerve injury and tooth-bud damage.',
      bullets: [
        'Problem and indication: what function or skeletal relationship must improve?',
        'Planning: what movement, direction and magnitude are required?',
        'Device: external or internal, and why?',
        'Protocol: age- and site-appropriate latency, rate, rhythm and consolidation.',
        'Safety: airway, vision, nerves, vessels, teeth and family compliance.',
        'Outcome: occlusion, skeletal position, soft-tissue adaptation, complications and need for secondary procedures.',
      ],
      checkpoint: { question: 'Name the key components that must be stated when presenting a distraction plan.', expectedAnswer: 'Indication, planned movement and vector, device choice, latency, rate, rhythm, consolidation, monitoring and complications.', explanation: 'A complete plan links the biology and device protocol to the patient-specific functional goal.' }
    }
  ],
  knowledgeCheck: [
    { id: 'do-q1', type: 'single-best-answer', sourceId: 'essentials-qa-2023-ch28', sourceTopic: 'general-principles', weakPointTags: ['biology', 'tension'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'Which principle is essential for successful distraction osteogenesis?', options: ['A single acute compressive force', 'Consistent, moderate tensile loading', 'Complete immobilisation without segment movement', 'Early removal of the fixation device', 'Soft-tissue atrophy around the regenerate'], correctIndex: 1, answer: 'Consistent, moderate tensile loading.', explanation: 'Gradual tensile strain stimulates bone and soft-tissue generation. DO is a staged process, not an acute lengthening procedure.' },
    { id: 'do-q2', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'bone-regenerate', weakPointTags: ['histology', 'regenerate'], difficulty: 'advanced', reviewStatus: 'content-inspected', prompt: 'Which description best characterises collagen orientation in the distraction regenerate?', options: ['Randomly arranged without relation to movement', 'Parallel to the distraction vector', 'Perpendicular to the distraction vector', 'Identical to the orientation in a mature fracture callus at every stage', 'Confined to the mature bone zone only'], correctIndex: 1, answer: 'Parallel to the distraction vector.', explanation: 'The regenerate has collagen fibres aligned with the direction of distraction.' },
    { id: 'do-q3', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'bone-regenerate', weakPointTags: ['histology', 'zones'], difficulty: 'advanced', reviewStatus: 'content-inspected', prompt: 'Which zone is characterised by proliferating mesenchymal cells?', options: ['Central zone', 'Mature bone zone', 'Mineralisation front', 'Paracentral osteoid zone', 'Cortical remodelling zone'], correctIndex: 0, answer: 'Central zone.', explanation: 'The central zone contains proliferating mesenchymal cells; transitional zones include vasculogenesis and mineralisation fronts.' },
    { id: 'do-q4', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'soft-tissue-histogenesis', weakPointTags: ['soft-tissue-response'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'What is meant by tissue histogenesis during distraction osteogenesis?', options: ['Progressive loss of soft-tissue volume', 'Gradual elongation and adaptation of surrounding soft tissues', 'Formation of cartilage only', 'Replacement of all soft tissue by scar', 'Immediate contraction of muscles around the device'], correctIndex: 1, answer: 'Gradual elongation and adaptation of surrounding soft tissues.', explanation: 'Skin, subcutaneous tissue, nerves, vessels and muscles adapt to the gradual mechanical load.' },
    { id: 'do-q5', type: 'single-best-answer', sourceId: 'essentials-qa-2023-ch28', sourceTopic: 'distraction-process', weakPointTags: ['latency', 'protocol'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'For most patients, what latency period is described in the Janis chapter before activation begins?', options: ['Immediately in every patient', '5–7 days', '3 weeks', '6 weeks', '16 weeks'], correctIndex: 1, answer: '5–7 days.', explanation: 'The chapter describes 5–7 days for most patients. Selected neonatal mandibular protocols may use a shorter latency.' },
    { id: 'do-q6', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'rate-rhythm', weakPointTags: ['rate', 'rhythm'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'In distraction terminology, what does the rate describe?', options: ['Number of activations per day', 'Millimetres of distraction per day', 'Duration of the latency period', 'Duration of consolidation in weeks', 'Number of osteotomies performed'], correctIndex: 1, answer: 'Millimetres of distraction per day.', explanation: 'Rate is the daily distance gained. Rhythm is the number of times the device is activated per day.' },
    { id: 'do-q7', type: 'single-best-answer', sourceId: 'essentials-qa-2023-ch28', sourceTopic: 'rate-rhythm', weakPointTags: ['rate', 'age-specific-protocol'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'Which distraction rate is generally described for a patient older than 1 year?', options: ['0.1 mm/day', 'Approximately 1 mm/day', '4 mm/day in all cases', '10 mm/day', 'No activation is required'], correctIndex: 1, answer: 'Approximately 1 mm/day.', explanation: 'The source describes around 1 mm/day for patients older than 1 year. Neonates and infants may tolerate higher mandibular rates; protocols must be individualised.' },
    { id: 'do-q8', type: 'single-best-answer', sourceId: 'essentials-qa-2023-ch28', sourceTopic: 'external-vs-internal', weakPointTags: ['device-selection', 'vectors'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'What is the main advantage of an external mandibular distractor compared with an internal device?', options: ['It avoids all visible scarring', 'It allows multidirectional distraction and vector adjustment', 'It never requires a second anaesthetic', 'It has a universally lower complication rate', 'It cannot become dislodged'], correctIndex: 1, answer: 'It allows multidirectional distraction and vector adjustment.', explanation: 'External devices offer greater vector flexibility. Their trade-offs include visible pin sites, social stigma and possible dislodgement.' },
    { id: 'do-q9', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'indications', weakPointTags: ['indications', 'midface'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'A patient requires a large maxillary advancement of more than 1 cm and has a tight soft-tissue envelope. Which principle supports considering distraction?', options: ['Gradual advancement permits soft-tissue adaptation', 'Distraction prevents all relapse', 'Distraction eliminates the need for occlusal planning', 'A single-stage graft is always contraindicated', 'Distraction is only used for mandibular lengthening'], correctIndex: 0, answer: 'Gradual advancement permits soft-tissue adaptation.', explanation: 'The chapter highlights midface/maxillary distraction for larger advancements where gradual expansion helps the soft tissues adapt.' },
    { id: 'do-q10', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'indications', weakPointTags: ['mandible', 'airway'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'What is one functional goal of mandibular distraction in a child with micrognathia?', options: ['Move the tongue base posteriorly', 'Improve the relationship of the tongue base to the airway', 'Correct every form of class III malocclusion', 'Replace orthodontic treatment in all patients', 'Shorten the mandibular ramus'], correctIndex: 1, answer: 'Improve the relationship of the tongue base to the airway.', explanation: 'Mandibular advancement can provide more space and move the tongue base anteriorly, improving airway patency in selected patients.' },
    { id: 'do-q11', type: 'single-best-answer', sourceId: 'essentials-qa-2023-ch28', sourceTopic: 'mandibular-distraction', weakPointTags: ['indications', 'occlusion'], difficulty: 'advanced', reviewStatus: 'content-inspected', prompt: 'Which problem is NOT corrected by mandibular distraction itself?', options: ['Lengthening of the mandibular body or ramus', 'Improvement of airway patency in selected micrognathia', 'Anterior movement of a retroplaced tongue base', 'Correction of class III malocclusion caused by mandibular prognathism', 'Improvement of mandibular dimensions'], correctIndex: 3, answer: 'Correction of class III malocclusion caused by mandibular prognathism.', explanation: 'Mandibular distraction can improve dimensions and selected occlusal relationships, but a prognathic class III deformity requires a different orthodontic or orthognathic strategy.' },
    { id: 'do-q12', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'mandibular-operative-principles', weakPointTags: ['operative-planning', 'tooth-buds'], difficulty: 'advanced', reviewStatus: 'content-inspected', prompt: 'Which preoperative assessment helps reduce the risk of tooth-bud and inferior alveolar nerve injury?', options: ['Dental examination with appropriate radiographs and CT', 'Routine chest radiograph only', 'No imaging if an external device is used', 'MRI of the knee', 'Avoiding occlusal assessment'], correctIndex: 0, answer: 'Dental examination with appropriate radiographs and CT.', explanation: 'Dental development, tooth buds and the inferior alveolar nerve must be considered during osteotomy and device planning.' },
    { id: 'do-q13', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'complications', weakPointTags: ['complications', 'vector'], difficulty: 'advanced', reviewStatus: 'content-inspected', prompt: 'In the 3,278-case review cited in the Janis chapter, what was the most frequent complication reported for craniofacial distraction?', options: ['Fibrous nonunion', 'Inappropriate distraction vector', 'Pain preventing activation', 'Premature consolidation', 'Device dislodgement'], correctIndex: 1, answer: 'Inappropriate distraction vector.', explanation: 'The cited review reported inappropriate vector in 8.8% of single-vector and 7.2% of multivector cases. These are historical cohort figures, not universal current rates.' },
    { id: 'do-q14', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'complications', weakPointTags: ['complications', 'rate'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'What can result from a distraction rate that is too slow?', options: ['Premature consolidation', 'Immediate device resorption', 'Guaranteed overcorrection', 'Tooth eruption acceleration in every patient', 'Loss of all soft-tissue adaptation'], correctIndex: 0, answer: 'Premature consolidation.', explanation: 'The source warns that a rate that is too slow may permit premature ossification; an excessively fast rate may cause fibrous union or local ischaemia.' },
    { id: 'do-q15', type: 'single-best-answer', sourceId: 'essentials-2022-ch28', sourceTopic: 'consolidation', weakPointTags: ['consolidation', 'fixation'], difficulty: 'core', reviewStatus: 'content-inspected', prompt: 'What is the main purpose of retaining the distractor during consolidation?', options: ['To continue active lengthening indefinitely', 'To provide rigid stability while the regenerate unites', 'To prevent all radiographic changes', 'To avoid any need for follow-up', 'To maintain a permanent gap between bone ends'], correctIndex: 1, answer: 'To provide rigid stability while the regenerate unites.', explanation: 'The device remains in place as a fixation device until adequate union is achieved.' }
  ],
  caseLinks: [],
  version: '0.1.0',
};
