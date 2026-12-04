import type { PlasticSurgeryLesson, LessonSection, LessonQuestion } from './lessonSchema';

const sectionCheckpoints: Record<string, NonNullable<LessonSection['checkpoint']>> = {
 overview: { question: 'A patient has a growing deep soft-tissue mass with red-flag features. What is the safest next pathway?', expectedAnswer: 'Do not perform an unplanned marginal excision. Arrange specialist sarcoma assessment, complete appropriate imaging and plan the biopsy with the team that will undertake definitive treatment.', explanation: 'An unplanned excision can contaminate tissue planes and compromise local control. The sequence of imaging, biopsy and resection should be planned before intervention.' },
 'history-examination': { question: 'Which functional findings should be documented when a suspected sarcoma involves an extremity?', expectedAnswer: 'Document distal motor function, sensation, pulses and perfusion, as well as the mass location, size, depth, fixation, skin involvement and relationship to muscle, tendon, bone and joints.', explanation: 'Baseline neurovascular and functional documentation helps assess tumour involvement, operative risk and postoperative function.' },
 imaging: { question: 'What information should the MRI report provide to support operative planning for a suspected extremity sarcoma?', expectedAnswer: 'Define three-dimensional tumour size, depth and compartment, relationship to fascia, muscle, bone and neurovascular structures, and any suspected local extension.', explanation: 'The surgeon needs a map of the tumour and adjacent structures, not only a statement that a mass is present.' },
 biopsy: { question: 'Why should a suspected sarcoma biopsy be coordinated with the team responsible for definitive resection?', expectedAnswer: 'The biopsy route must be planned so that the tract and any contaminated tissue can be removed with the definitive specimen, without crossing uninvolved compartments or compromising future reconstruction.', explanation: 'Biopsy is part of the oncological operation. Poorly planned access can contaminate additional tissue planes and increase the extent of definitive resection.' },
 'classification-staging': { question: 'How do histological grade and disease stage differ in soft-tissue sarcoma?', expectedAnswer: 'Grade describes the biological aggressiveness of the tumour, while stage incorporates the extent of disease, including primary tumour features, regional spread where relevant and distant metastases.', explanation: 'Grade and stage answer different questions. Both contribute to prognosis and treatment selection, but they should not be used interchangeably.' },
 subtypes: { question: 'What clinical and imaging clues may suggest synovial sarcoma in a periarticular soft-tissue mass?', expectedAnswer: 'Synovial sarcoma often occurs in periarticular soft tissues and may show calcification on plain radiographs. Imaging and histology are required; proximity to a joint does not mean it arises from synovium.', explanation: 'The name is misleading. Synovial sarcoma is a soft-tissue malignancy that often occurs near joints, and calcification may be a useful radiographic clue.' },
 resection: { question: 'What factors guide the choice between limb-sparing resection and amputation?', expectedAnswer: 'Consider the ability to achieve durable tumour control, involvement of critical neurovascular structures, expected limb function, patient factors, response to neoadjuvant treatment and reconstructive options. Amputation is reserved for selected cases where a safe, useful limb cannot otherwise be achieved.', explanation: 'The goal is oncological clearance and a functional outcome. Amputation is not automatic because a tumour is large or close to a major structure.' },
 'adjuvant-mdt': { question: 'Why must radiotherapy timing be discussed before definitive resection and reconstruction?', expectedAnswer: 'Preoperative and postoperative radiotherapy have different effects on wound healing, tissue fibrosis, treatment fields and reconstructive choices. The sequence should be agreed by the sarcoma MDT and discussed with the patient.', explanation: 'Radiotherapy can affect wound complications and late tissue quality. Planning it after the reconstruction decision may create avoidable morbidity or limit options.' },
 reconstruction: { question: 'Which defect features should determine the choice of coverage after sarcoma resection?', expectedAnswer: 'Assess defect dimensions and depth, exposed bone, tendon or vessels, dead space, required durability, functional movement, donor-site options and planned radiotherapy. Select direct closure, graft, local or regional flap, or free tissue transfer accordingly.', explanation: 'Coverage must meet the mechanical and functional demands of the defect and remain compatible with adjuvant treatment and surveillance.' },
 'follow-up': { question: 'Which domains should be reviewed during follow-up after soft-tissue sarcoma treatment?', expectedAnswer: 'Assess the operative site for local recurrence, use risk-appropriate imaging for local or distant disease, review wound and treatment complications, document limb function and rehabilitation progress, and coordinate long-term MDT surveillance.', explanation: 'Follow-up is not limited to detecting recurrence. Function, treatment morbidity and rehabilitation are important parts of survivorship care.' }
};
const section = (id:string,title:string,kind:LessonSection['kind'],content:string,bullets:string[]=[]):LessonSection=>({id,title,kind,content,bullets,checkpoint:sectionCheckpoints[id]});
const question = (id:string,prompt:string,options:string[],correctIndex:number,answer:string,explanation:string,tags:string[],difficulty:LessonQuestion['difficulty']='core',sourceId='essentials-qa-2023-ch96'):LessonQuestion=>({id,type:'single-best-answer',prompt,options,correctIndex,answer,explanation,weakPointTags:tags,difficulty,reviewStatus:'content-inspected',sourceId});

export const softTissueSarcomaLesson:PlasticSurgeryLesson = {
 id:'soft-tissue-sarcoma',
 topic:'Soft-tissue sarcoma',
 world:'Skin & Soft Tissue',
 summary:'Recognise suspicious soft-tissue masses, organise specialist assessment and imaging, plan biopsy safely, understand sarcoma classification and spread, and coordinate oncological resection with reconstruction and adjuvant treatment.',
 objectives:[
  'Recognise clinical features that raise suspicion of soft-tissue sarcoma',
  'Take a focused history and examine the mass and regional neurovascular structures',
  'Select appropriate imaging and understand the role of MRI and staging investigations',
  'Plan histological diagnosis with a correctly positioned biopsy tract',
  'Describe common soft-tissue sarcoma patterns and principles of classification, grading and staging',
  'Explain resection options, limb-sparing surgery, radiotherapy and multidisciplinary treatment',
  'Plan defect reconstruction and follow-up without compromising oncological principles'
 ],
 prerequisites:['Soft-tissue anatomy','Basic tumour biology','Wound healing','Flap principles'],
 tags:['soft-tissue sarcoma','sarcoma','MRI','core needle biopsy','biopsy tract','wide excision','limb salvage','radiotherapy','reconstruction'],
 levels:['beginner','core-resident','advanced','specialist-board'],
 estimatedMinutes:78,
 uemsCompetencies:[
  'Sarcoma: diagnosis and management of all forms of soft-tissue sarcoma',
  'Recognise clinical features and differential diagnoses of bone and soft-tissue sarcomas',
  'Understand sarcoma classification, grading, staging and patterns of spread',
  'Select relevant imaging modalities and methods for histological diagnosis',
  'Assess suspicious masses and plan correctly positioned biopsy access',
  'Understand marginal, wide and compartmental resection options and limb-preserving surgery',
  'Plan soft-tissue reconstruction according to defect and anatomical site',
  'Understand radiotherapy, chemotherapy, neoadjuvant/adjuvant treatment and follow-up',
  'Work within the sarcoma multidisciplinary team'
 ],
 sourceReviewStatus:'inspected',
 sources:[
  {sourceId:'essentials-2022-ch96',title:'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 96: Benign and Malignant Masses of the Hand',pageRange:'pp. 1337–1353',mappingVerified:true,contentInspected:true},
  {sourceId:'essentials-qa-2023-ch96',title:'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 96: Benign and Malignant Masses of the Hand',pageRange:'pp. 846–848',mappingVerified:true,contentInspected:true},
  {sourceId:'uems-2024-sarcoma',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Sarcoma',pageRange:'pp. 142–144',mappingVerified:true,contentInspected:true}
 ],
 sections:[
  section('overview','1. What makes a soft-tissue mass suspicious?','text','Soft-tissue sarcomas are uncommon malignant tumours arising from mesenchymal tissues. A mass may appear innocuous and can be mistaken for a benign lump. The most important warning pattern is a mass that is enlarging, especially when it is deep to fascia, fixed to surrounding structures, painful or large. A painless mass is not necessarily benign.',[
   'Red flags: increasing size, rapid growth over weeks or months, deep location, fixation, pain and size greater than 5 cm.',
   'Rapid growth is a particularly important warning feature.',
   'A small lesion can still be malignant; size alone must not determine whether to investigate.',
   'Do not perform an unplanned marginal excision of a suspicious mass.'
  ]),
  section('history-examination','2. Focused history and physical examination','algorithm','The assessment should define the mass, its rate of growth and its relationship to nearby structures. Ask about duration, recent change, pain, previous excision or recurrence, trauma, prior radiotherapy and relevant family or syndromic history. Examine the whole region and document the neurovascular status when the mass involves an extremity.',[
   'Record anatomical site, three-dimensional size, depth, consistency, mobility and fixation.',
   'Assess skin involvement, scars, ulceration and relationship to muscle, tendon, bone and joints.',
   'Examine distal motor function, sensation, pulses and perfusion in an affected limb.',
   'Consider benign mimics such as lipoma, vascular lesions and fibromatosis.',
   'Document baseline findings and review previous imaging or pathology if available.'
  ]),
  section('imaging','3. Imaging and local extent','comparison','Imaging is part of the diagnostic pathway and should be planned before biopsy when possible. MRI is the preferred modality for defining the local extent of many soft-tissue masses and for operative planning. Plain radiographs may show calcification, bone involvement or other clues. Ultrasound can help assess superficial masses and distinguish cystic from solid or fatty lesions. CT is useful for selected questions, including bone assessment and metastatic staging.',[
   'MRI: define tumour size, depth, compartment, relationship to neurovascular structures and local extent.',
   'Ultrasound: useful first assessment for selected superficial masses and image-guided procedures.',
   'Plain radiographs: may demonstrate calcification, bone involvement or a fat-density lesion.',
   'CT: useful for selected bony questions and staging; chest imaging is important when evaluating pulmonary metastases.',
   'Choose additional imaging according to histology, stage, symptoms and the sarcoma MDT plan.'
  ]),
  section('biopsy','4. Biopsy planning and tissue diagnosis','algorithm','A suspicious mass requires histological diagnosis. Imaging should usually precede biopsy so that the original anatomy is documented and the biopsy can be planned. Multiple image-guided core needle samples are commonly preferred for diagnosis. The biopsy route must be selected with the definitive resection in mind: the tract should lie within the planned specimen and be removable en bloc. Fine-needle aspiration alone is generally inadequate for initial sarcoma subtyping.',[
   'Refer or discuss with the sarcoma team before biopsy whenever sarcoma is suspected.',
   'Core needle biopsy provides tissue architecture and supports histological subtyping.',
   'Plan the incision or needle path so it does not contaminate uninvolved compartments.',
   'The biopsy tract and any contaminated tissue must be removed with the definitive specimen.',
   'Do not perform an unplanned excision or place a biopsy scar where it compromises later resection.'
  ]),
  section('classification-staging','5. Histology, classification, grade and stage','text','Soft-tissue sarcoma includes multiple histological entities with different biological behaviour. Histological classification, grade and stage guide prognosis and treatment. Pathology may require immunohistochemistry and cytogenetic or molecular techniques. The staging system and required investigations should be current and appropriate to the tumour type; do not apply one staging pathway to every sarcoma.',[
   'Histological diagnosis must be integrated with imaging and clinical findings.',
   'Grade reflects biological aggressiveness; stage incorporates tumour extent and metastatic disease.',
   'Patterns of spread vary by subtype; haematogenous spread, particularly to the lungs, is important.',
   'Regional lymph-node involvement is more relevant in selected histological subtypes than in others.',
   'Discuss uncertain or unusual pathology in a specialist sarcoma MDT.'
  ]),
  section('subtypes','6. Important sarcoma patterns in the hand and extremity','comparison','The hand is an uncommon site for sarcoma, but a malignant tumour may initially resemble a benign cyst or other innocuous lump. Epithelioid sarcoma is a recognised malignant tumour of the hand and may present insidiously on the palm or volar digits. Synovial sarcoma often occurs near joints and may show calcification on radiographs. Other recognised entities include undifferentiated pleomorphic sarcoma, fibrosarcoma and clear cell sarcoma.',[
   'Epithelioid sarcoma: often slow-growing and located on the palm or volar surface of digits; local recurrence is a concern.',
   'Synovial sarcoma: arises in periarticular soft tissues and may show calcification; metastatic risk is important.',
   'Undifferentiated pleomorphic sarcoma: behaviour and presentation vary; assess depth and extent carefully.',
   'Clear cell sarcoma: may be associated with tendons, aponeuroses or fascia.',
   'Subtype-specific treatment must be determined from the definitive pathology and MDT discussion.'
  ]),
  section('resection','7. Oncological resection and limb preservation','text','The goal of surgery is durable local control while preserving useful function when possible. Resection may be marginal, wide or compartmental depending on tumour biology, anatomical barriers, critical structures and treatment response. A fixed centimetre margin should not be applied to every sarcoma. The planned specimen should include the biopsy tract. Limb-sparing surgery is possible in many patients and may be combined with radiotherapy; amputation is reserved for selected situations where adequate control or a functional limb cannot otherwise be achieved.',[
   'Plan the incision and access to preserve blood supply to surrounding tissues and future reconstructive options.',
   'Choose resection extent with the sarcoma surgeon, radiologist, pathologist and oncologist.',
   'Do not sacrifice a critical structure automatically; consider whether a safe limb-sparing strategy is possible.',
   'The biopsy tract must be removed en bloc with the tumour.',
   'Positive or close margins require review of the pathology, tumour biology and further treatment options.'
  ]),
  section('adjuvant-mdt','8. Radiotherapy, chemotherapy and MDT planning','text','Treatment is multidisciplinary. Radiotherapy may be used before or after surgery according to tumour size, grade, site, margin status and anticipated functional consequences. Chemotherapy is not universal; its role depends on histological subtype, stage and patient factors. Neoadjuvant and adjuvant strategies should be discussed in the specialist MDT. The patient should understand the proposed sequence and the trade-offs between local control, function and treatment morbidity.',[
   'Discuss radiotherapy timing because it affects wound healing and reconstructive choices.',
   'Chemotherapy decisions are histology- and stage-dependent rather than routine for every patient.',
   'MDT members may include sarcoma surgery, plastic surgery, radiology, pathology, medical oncology and radiation oncology.',
   'Explain the treatment sequence, expected function, complications and rehabilitation needs.',
   'Use current local sarcoma pathways and contemporary staging systems.'
  ]),
  section('reconstruction','9. Reconstruction after sarcoma excision','clinical-application','Reconstruction follows the oncological plan and should not compromise margins or access for surveillance. Assess the defect by site, dimensions, depth, exposed structures, dead space, radiotherapy plan and expected function. Options include direct closure, skin grafts, local or regional flaps and free tissue transfer. Donor-site availability and the need for durable coverage must be considered before resection.',[
   'Plan reconstruction jointly with the oncological team before surgery.',
   'Choose tissue according to defect requirements: coverage, bulk, dead-space obliteration, durability and function.',
   'Assess local and free-flap options and donor sites.',
   'Preserve recipient vessels and future reconstructive options during tumour access.',
   'Consider the effects of radiotherapy on wound healing and flap choice.'
  ]),
  section('follow-up','10. Complications, surveillance and follow-up','text','Follow-up aims to detect local recurrence, metastatic disease and treatment-related complications. The schedule and imaging depend on histological subtype, grade, stage, site and local guidance. Patients should be counselled about the need for long-term surveillance and should know which new symptoms or changes require earlier review.',[
   'Monitor the operative site and functional outcome.',
   'Use appropriate imaging to assess local recurrence and metastatic disease according to risk.',
   'Review wound complications, stiffness, neurovascular deficit, pain and rehabilitation progress.',
   'Explain that recurrence risk and follow-up duration vary by subtype and grade.',
   'Coordinate survivorship and rehabilitation within the MDT.'
  ])
 ],
 knowledgeCheck:[
  question('sts-q1','Which clinical feature is a major warning sign in a soft-tissue mass?',['It is painless','It has been present for several years without change','It is rapidly enlarging over weeks or months','It is smaller than 2 cm','It is soft and mobile'],2,'Rapid enlargement over weeks or months.','Rapid growth is a particularly concerning feature. Deep location, fixation, pain and size greater than 5 cm also increase suspicion.',['red-flags','assessment'],'foundational'),
  question('sts-q2','A mass is fixed when the adjacent muscle contracts and lies deep to the fascia. What is the most important implication?',['It is diagnostic of lipoma','It is a suspicious feature requiring further assessment','It excludes sarcoma','It indicates a simple epidermal cyst','It removes the need for imaging'],1,'It is a suspicious feature requiring further assessment.','A deep mass fixed to a muscle compartment is a red flag. Imaging and planned specialist assessment should precede biopsy or excision.',['red-flags','examination']),
  question('sts-q3','Which imaging modality is generally preferred to define the local extent of a suspected soft-tissue sarcoma?',['Plain radiograph','MRI','Bone scan','Mammography','Fluoroscopy'],1,'MRI.','MRI provides detailed soft-tissue anatomy and helps define tumour extent and its relationship to adjacent structures.',['imaging','MRI']),
  question('sts-q4','A patient has a superficial, indeterminate soft-tissue lump. Which investigation can be a useful initial assessment?',['Ultrasound','PET scan in every case','Diagnostic angiography','Bone scintigraphy','No imaging is useful'],0,'Ultrasound.','Ultrasound can assess superficial masses and provide information about solid, cystic and fatty characteristics.',['imaging','ultrasound']),
  question('sts-q5','When should imaging usually be performed in relation to biopsy of a suspected sarcoma?',['Only after definitive excision','After radiotherapy','Before biopsy when feasible','Only if the biopsy is benign','Imaging is not required'],2,'Before biopsy when feasible.','Pre-biopsy imaging documents the original anatomy and supports a planned biopsy route and local staging.',['imaging','biopsy-planning']),
  question('sts-q6','Which biopsy method is commonly preferred for initial histological diagnosis of a suspicious deep soft-tissue mass?',['Fine-needle aspiration alone','Multiple core needle biopsies','Unplanned marginal excision','Surface swab','Curettage'],1,'Multiple core needle biopsies.','Core samples provide tissue architecture and improve the ability to establish a histological subtype. The route must be planned with definitive surgery.',['biopsy','histology']),
  question('sts-q7','Why must the biopsy tract be positioned carefully?',['It improves cosmetic appearance only','It prevents the need for staging','It must be removable en bloc with the definitive tumour specimen','It guarantees negative margins','It eliminates the need for radiotherapy'],2,'It must be removable en bloc with the definitive tumour specimen.','A poorly placed biopsy tract can contaminate uninvolved tissue planes and compromise definitive resection.',['biopsy-tract','operative-planning'],'advanced'),
  question('sts-q8','Which statement about fine-needle aspiration is most appropriate for an initial suspected sarcoma diagnosis?',['It is always the preferred method','It reliably provides full tissue architecture','It is generally insufficient alone for initial histological subtyping','It replaces imaging','It removes the need for a specialist MDT'],2,'It is generally insufficient alone for initial histological subtyping.','Fine-needle aspiration provides cells but not the tissue architecture needed for many sarcoma diagnoses.',['biopsy','histology'],'advanced'),
  question('sts-q9','Which hand sarcoma is recognised for an insidious presentation on the palm or volar digits?',['Epithelioid sarcoma','Basal cell carcinoma','Dermatofibroma','Ganglion cyst','Actinic keratosis'],0,'Epithelioid sarcoma.','Epithelioid sarcoma may present as a slow-growing lesion on the palm or volar digits and has a risk of local recurrence.',['sarcoma-subtypes','hand']),
  question('sts-q10','Which statement about resection margins in soft-tissue sarcoma is most appropriate?',['Every tumour requires exactly 2 cm','Every tumour requires amputation','Resection extent is individualised by histology, anatomy and treatment plan','Margins are not important','A marginal excision is always adequate'],2,'Resection extent is individualised by histology, anatomy and treatment plan.','Marginal, wide and compartmental resections are selected according to tumour biology, anatomical barriers and MDT planning.',['resection','margins'],'advanced','uems-2024-sarcoma'),
  question('sts-q11','Which statement about radiotherapy and chemotherapy in sarcoma is correct?',['Every patient needs both','Neither has a role','Radiotherapy and chemotherapy are selected according to subtype, stage, margins and patient factors','Chemotherapy replaces histological diagnosis','Radiotherapy is only used after amputation'],2,'Treatment is selected according to subtype, stage, margins and patient factors.','Adjuvant and neoadjuvant treatments are not universal; timing and indication are determined by the specialist MDT.',['adjuvant-treatment','MDT'],'core','uems-2024-sarcoma'),
  question('sts-q12','What is the most important principle when planning reconstruction after sarcoma excision?',['Choose the largest flap available','Reconstruct before the oncological plan is known','Do not compromise tumour clearance; plan coverage according to the defect and treatment sequence','Avoid discussing reconstruction with the sarcoma team','Always use a skin graft'],2,'Do not compromise tumour clearance; plan coverage according to the defect and treatment sequence.','Reconstruction is planned jointly with the oncological team, considering margins, exposed structures, dead space, function and radiotherapy.',['reconstruction','oncological-principles'],'board','uems-2024-sarcoma')
 ],
 oralChallenge:'A 42-year-old patient presents with a progressively enlarging deep mass in the proximal forearm. Explain the red flags, focused history and examination, imaging strategy, biopsy planning, staging and MDT pathway. Then discuss resection options, limb preservation, radiotherapy and reconstruction. Explain why you must not perform an unplanned excision.',
 version:'1.0.1',
 lastReviewed:'2026-12-05'
};
