import type { PlasticSurgeryLesson } from './lessonSchema';

/** Original, source-grounded teaching scaffold. Clinical specialist approval is pending. */
export const cleftLipLessonScaffold: PlasticSurgeryLesson = {
  id: 'cleft-lip-primary-and-secondary-management',
  topic: 'Cleft lip',
  world: 'Head & Neck',
  summary: 'A structured lesson on cleft lip anatomy, assessment, feeding, presurgical preparation, primary lip and nasal repair, bilateral clefts, secondary deformity and longitudinal team care.',
  objectives: [
    'Classify cleft lip and describe the relevant upper-lip and cleft-nose anatomy.',
    'Assess feeding, growth, associated anomalies and family needs.',
    'Explain presurgical orthopedics and the timing of staged cleft care.',
    'Compare accepted unilateral and bilateral cleft lip repair principles.',
    'Describe primary nasal correction, postoperative care and common complications.',
    'Assess secondary lip and nasal deformity and plan care within a cleft MDT.'
  ],
  prerequisites: ['Head and neck embryology', 'Craniofacial anatomy', 'Distraction osteogenesis'],
  tags: ['cleft lip', 'cleft palate', 'cleft nose', 'congenital', 'head and neck'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 58,
  uemsCompetencies: [
    'Demonstrate knowledge of surgical and pathological anatomy, embryology, basic genetics and associated anomalies',
    'Counsel parents and plan a treatment schedule within the cleft multidisciplinary team',
    'Assess and manage the preoperative and postoperative child undergoing cleft surgery',
    'Mark and perform cleft lip and nose repair using an accepted technique',
    'Assess secondary cleft lip and nasal deformity and formulate an MDT-based correction plan'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch29', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 29: Cleft Lip', pageRange: '363–375', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch29', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 29: Cleft Lip', pageRange: '262–267', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-cleft-lip-palate', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Cleft Lip / Palate – Primary and Secondary Management of Cleft Lip and Nose', pageRange: '52–54', mappingVerified: true, contentInspected: true },
    { sourceId: 'pearls-of-wisdom-ch61', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom', chapter: 'Chapter 61: Cleft Lip and Palate', pageRange: '595–602', mappingVerified: true, contentInspected: true },
    { sourceId: 'case-review-2014-ch11-12', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapters 11–12: Cleft Lip and Bilateral Cleft Lip', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'cleft-lip-overview',
      title: '1. Clinical overview and classification',
      kind: 'text',
      checkpoint: { question: "Which descriptors should be established before proposing a cleft lip repair?", expectedAnswer: "Describe whether the cleft is unilateral or bilateral, complete or incomplete, isolated or associated with alveolar/palatal clefting, and note the associated nasal and maxillary deformity.", explanation: "A precise description establishes the anatomy and scope of the deformity before selecting a repair." },
      estimatedMinutes: 4,
      content: 'Cleft lip is a congenital discontinuity of the upper lip that may occur alone or with alveolar and palatal clefting. Describe the deformity before proposing repair: unilateral or bilateral; complete or incomplete; and isolated cleft lip versus cleft lip and palate. A complete cleft extends through the lip into the nasal floor. In an incomplete cleft, the nasal sill remains intact. A microform cleft may show a vermilion notch, a subtle vertical furrow, a fibrous band and an ipsilateral alar abnormality.',
      bullets: ['Record laterality and completeness.', 'Inspect the lip, nasal floor, alveolus and palate separately.', 'A Simonart band is a residual skin bridge and does not contain normal orbicularis muscle.', 'Use the Kernahan striped-Y diagram when it helps communicate the cleft pattern.']
    },
    {
      id: 'normal-upper-lip-anatomy',
      title: '2. Normal upper-lip anatomy',
      kind: 'anatomy',
      checkpoint: { question: "What are the two functional components of orbicularis oris?", expectedAnswer: "The deep portion acts as a sphincter and supports oral competence; the superficial portion contributes to speech and facial expression.", explanation: "Understanding these components is essential when restoring muscle continuity during cleft lip repair." },
      estimatedMinutes: 5,
      content: 'The upper lip is assessed by its philtral columns and dimple, Cupid’s bow peaks, white roll, vermilion, central tubercle, mucosa and commissures. The orbicularis oris has a deep sphincteric component and a superficial component involved in speech and facial expression. Dermal insertion of orbicularis contributes to the philtral columns. The levator labii superioris inserts near the white roll and contributes to upper-lip elevation and Cupid’s bow definition. Arterial supply is from the superior labial arteries; sensory supply is through V2 and motor supply through the facial nerve.',
      bullets: ['Identify landmarks before marking.', 'Restore muscle continuity and orientation, not just skin continuity.', 'Preserve symmetry of lip height, Cupid’s bow and vermilion volume.']
    },
    {
      id: 'cleft-lip-pathoanatomy',
      title: '3. Cleft lip and cleft nasal pathoanatomy',
      kind: 'anatomy',
      checkpoint: { question: "How is the orbicularis oris commonly abnormal in a unilateral cleft lip?", expectedAnswer: "The lateral muscle fibres end at the cleft margin and insert abnormally toward the alar base; the muscle is disrupted and disoriented.", explanation: "Repair must release abnormal insertions and restore a functional sphincter rather than simply close the skin." },
      estimatedMinutes: 6,
      content: 'In unilateral cleft lip, the lateral orbicularis fibres may terminate at the cleft margin and insert abnormally toward the alar base. The muscle is disrupted and disoriented; the medial lip is short and vermilion distribution is asymmetric. The premaxilla may be projected and rotated outward, with retroposition of the lateral maxillary segment. The cleft-side lower lateral cartilage is attenuated and displaced caudally; the alar base is commonly lateral and posterior, sometimes inferior. The nostril is widened, the columella is shorter on the cleft side, and the caudal septum deviates toward the non-cleft side. The posterior septum may contribute to cleft-side nasal obstruction.',
      bullets: ['Assess cartilage position, not only apparent cartilage size.', 'Assess nasal airway and septal position.', 'Bilateral clefts have a central prolabium that lacks normal philtral columns and orbicularis muscle.']
    },
    {
      id: 'embryology-genetics-associated',
      title: '4. Embryology, genetics and associated anomalies',
      kind: 'text',
      checkpoint: { question: "Which embryonic prominences fail to unite in cleft lip?", expectedAnswer: "The medial nasal prominence/process and the maxillary prominence fail to unite normally.", explanation: "This developmental relationship explains the anatomical location of the cleft." },
      estimatedMinutes: 4,
      content: 'Cleft lip results from abnormal development and fusion between the medial nasal and maxillary prominences during early facial development. Cleft lip and palate may be isolated or part of a syndrome. Take a three-generation family history where appropriate, review prenatal findings and perform a complete examination for dysmorphism and associated anomalies. Genetic assessment is appropriate when the phenotype or family history suggests syndromic clefting. Prenatal identification allows parental preparation and early contact with the cleft team; an isolated cleft palate is more difficult to identify antenatally than cleft lip.',
      bullets: ['Do not assume every cleft is isolated.', 'Review cardiac, renal, skeletal, airway and other findings when clinically indicated.', 'Recognise possible non-accidental injury and know local child-protection referral pathways.']
    },
    {
      id: 'feeding-growth',
      title: '5. Feeding, nutrition and early assessment',
      kind: 'clinical-application',
      checkpoint: { question: "Which feeding and growth features should be monitored in an infant with cleft lip or palate?", expectedAnswer: "Observe feeding duration, fatigue, coughing, nasal regurgitation, hydration and weight trajectory, and arrange early specialist feeding support.", explanation: "Feeding and growth are immediate clinical priorities and should be assessed before focusing on the timing of surgery." },
      estimatedMinutes: 5,
      content: 'An infant with an isolated cleft lip can usually generate suction and may feed at the breast or with a standard bottle. A cleft palate prevents effective suction. Feeding support may include a soft, squeezable bottle and a specialised nipple such as a Haberman or Pigeon system. Observe a feed when possible and assess duration, fatigue, coughing, nasal regurgitation, hydration and weight trajectory. Involve specialist nursing and feeding support early. Feeding and growth are immediate priorities and should not be overshadowed by planning the lip operation.',
      bullets: ['Document weight gain and feeding effectiveness.', 'Check for aspiration or respiratory symptoms.', 'Escalate poor growth or unsafe feeding to the cleft team and paediatric services.']
    },
    {
      id: 'clinical-examination-investigations',
      title: '6. History, examination and investigations',
      kind: 'algorithm',
      checkpoint: { question: "Which clinical findings guide the need for additional investigations or specialist referrals before repair?", expectedAnswer: "Airway symptoms, hydration and nutrition, anaesthetic risk, dysmorphism or associated anomalies, family history and medical comorbidity guide targeted investigations and referrals.", explanation: "Investigations should be driven by the history and examination rather than ordered as a blanket panel for every isolated cleft." },
      estimatedMinutes: 5,
      content: 'Take a focused history of antenatal diagnosis, family history, feeding, growth, airway symptoms, hearing, previous appliances or operations, medical comorbidity and parental concerns. Examine lip height and landmarks, orbicularis function, nasal sill and alar base, columella, septum, alveolar segments, palate, dentition and the whole child for associated anomalies. Assess airway, hydration, nutritional state and anaesthetic risk. Investigations are targeted to clinical findings; do not order a blanket imaging panel for an otherwise well child with an isolated cleft. Refer for genetics, cardiac, renal, hearing or other assessment when indicated.',
      bullets: ['Record a complete cleft phenotype and associated findings.', 'Assess airway and anaesthetic risk before elective surgery.', 'Present the child in the cleft MDT.']
    },
    {
      id: 'presurgical-orthopedics',
      title: '7. Presurgical preparation and orthopedics',
      kind: 'comparison',
      checkpoint: { question: "What are the main goals of presurgical preparation and orthopedics?", expectedAnswer: "Approximate the maxillary segments, narrow the cleft, improve nasal cartilage position and support columellar length.", explanation: "Different methods may achieve some or all of these goals, but their burden, benefits and limitations should be discussed with the family." },
      estimatedMinutes: 6,
      content: 'Presurgical preparation aims to approximate maxillary segments, narrow the cleft, improve nasal cartilage position and support columellar length. Options include passive lip taping, nasoalveolar molding (NAM), active Latham appliances and selected lip adhesion. NAM is a nonsurgical plate-based approach that can mold the alveolus and nasal structures but requires repeated specialist visits and family participation. A Latham appliance is actively fixed and activated; it may retract the premaxilla but has potential effects on maxillary growth and requires operative placement and removal. Lip adhesion is a surgical option for selected wide clefts, not a mandatory step. Explain the burden, benefits and limitations of each approach.',
      table: { headers: ['Option', 'Principle', 'Important limitation'], rows: [
        ['Lip taping', 'Passive approximation of lip segments', 'Requires consistent caregiver application'],
        ['NAM', 'Molds alveolus, lip and nasal shape', 'Repeated visits and expert adjustment'],
        ['Latham appliance', 'Active expansion/retraction using a fixed device', 'Operative placement/removal; potential maxillary growth effect'],
        ['Lip adhesion', 'Temporary surgical approximation', 'Additional operation and potential effect on definitive repair tissues']
      ]}
    },
    {
      id: 'timing-mdt',
      title: '8. Timing and longitudinal cleft pathway',
      kind: 'algorithm',
      checkpoint: { question: "Why should the cleft treatment schedule be presented as an individualised pathway rather than a fixed timetable?", expectedAnswer: "Timing depends on the child's health, anatomy, feeding, family circumstances and cleft-team protocol, with later speech, hearing, orthodontic, alveolar, nasal and orthognathic stages coordinated over time.", explanation: "Cleft care is longitudinal and requires shared planning with the family and multidisciplinary team." },
      estimatedMinutes: 5,
      content: 'Timing is individualised according to the child’s health, anatomy, feeding, family circumstances and the cleft team protocol. Primary cleft lip repair is commonly performed at around 3–6 months, depending on the child’s health and the cleft team protocol. Presurgical orthopedics may be used during the first weeks to months. Palatoplasty is commonly planned later in infancy, with palatoplasty commonly planned around 9–18 months, depending on airway, medical and developmental factors. Speech and hearing surveillance, orthodontic care, alveolar bone grafting during mixed dentition, and later nasal or orthognathic procedures are coordinated longitudinally. Present the sequence as a pathway, not a rigid timetable. The surgeon should counsel the family and formulate the sequence with the multidisciplinary cleft team.',
      bullets: ['Early phase: feeding, growth, airway and family support.', 'Infancy: presurgical preparation and primary lip/nose repair when appropriate.', 'Later infancy/early childhood: palate, hearing and speech pathway.', 'Mixed dentition: orthodontic assessment and alveolar bone graft planning.', 'Adolescence/adulthood: secondary nasal, lip and skeletal correction as indicated.']
    },
    {
      id: 'unilateral-repair-principles',
      title: '9. Unilateral cleft lip repair: principles and techniques',
      kind: 'comparison',
      checkpoint: { question: "What are the core anatomical goals of unilateral cleft lip repair?", expectedAnswer: "Restore orbicularis continuity, symmetric lip height and landmarks including Cupid's bow and vermilion, reconstruct the nasal floor and achieve an appropriate alar base position.", explanation: "A successful repair addresses muscle, skin, vermilion and nasal components together." },
      estimatedMinutes: 7,
      content: 'The goals are symmetric lip height, Cupid’s bow, philtral landmarks and vermilion; restoration of orbicularis continuity; reconstruction of the nasal floor; and appropriate alar base position. Commonly used approaches include rotation-advancement (Millard and modifications) and anatomic subunit repair (Fisher). Millard uses a rotation flap on the medial element and advancement of the lateral element; the Byrd modification describes named mucosal and skin flaps. Fisher uses an anatomic subunit design with a carefully placed scar along the philtral column and a small inferior triangle when required. No single technique is ideal for every cleft. Choose according to anatomy, surgeon expertise and the deformity, and be able to explain the markings and muscle repair.',
      bullets: ['Release abnormal muscle insertions and reconstruct the sphincter.', 'Align white roll, Cupid’s bow, vermilion and mucosa precisely.', 'Avoid excessive tension and preserve tissue for future revision.', 'A Noordhoff vermilion flap may balance vermilion height and reduce notching.']
    },
    {
      id: 'primary-nasal-bilateral',
      title: '10. Primary nasal correction and bilateral cleft lip',
      kind: 'text',
      checkpoint: { question: "Which anatomical feature makes reconstruction of the central prolabium different in bilateral cleft lip?", expectedAnswer: "The central prolabium is deficient in normal orbicularis muscle and normal philtral anatomy; the lateral lip elements provide tissue for lip height and vermilion reconstruction.", explanation: "The bilateral repair must deliberately plan the central philtrum, Cupid's bow, muscle and vermilion using the available tissue." },
      estimatedMinutes: 6,
      content: 'Primary cleft nasal correction may be performed with lip repair in selected protocols. The operation addresses displaced lower lateral cartilage, alar base position, nasal sill and columellar asymmetry. Techniques may include cartilage release and repositioning with suspension or transfixion sutures; avoid promising definitive adult nasal form from infant surgery. In bilateral cleft lip, the central prolabium is short and lacks normal muscle and philtral anatomy. The lateral elements provide tissue for lip height and vermilion. Millard and modified Manchester approaches differ in how the central philtrum, Cupid’s bow and vermilion are reconstructed. The orbicularis strategy and nasal floor closure must be planned deliberately.',
      bullets: ['Explain the expected need for later nasal refinement.', 'In bilateral clefts, plan prolabial skin and lateral vermilion use carefully.', 'Restore muscle function where appropriate and balance the central tubercle.']
    },
    {
      id: 'postoperative-complications',
      title: '11. Postoperative care, complications and outcomes',
      kind: 'complications',
      checkpoint: { question: "Which domains should be assessed when evaluating outcomes after cleft lip repair?", expectedAnswer: "Assess appearance and symmetry, scar quality, muscle function, oral competence, airway, feeding, speech and hearing, dental development, psychosocial wellbeing and family-reported experience.", explanation: "Long-term success is broader than the early appearance of the lip and nose." },
      estimatedMinutes: 4,
      content: 'Postoperative care includes airway observation, hydration, analgesia, wound care, feeding support and monitoring for bleeding or respiratory compromise. Assess lip and nasal symmetry, scar quality, muscle function, oral competence and family concerns during follow-up. Complications include wound dehiscence, infection, hypertrophic scarring, vermilion notching or whistle deformity, muscle malposition, nasal asymmetry, nostril stenosis and later growth-related deformity. Outcomes should be assessed beyond appearance: speech, feeding, hearing, dental development, psychosocial wellbeing and family-reported experience matter.',
      bullets: ['Recognise airway compromise and postoperative bleeding early.', 'Whistle deformity is associated with deficient central vermilion.', 'Long-term follow-up is essential because growth changes the result.']
    },
    {
      id: 'secondary-cleft-lip-nose',
      title: '12. Secondary cleft lip and nose management',
      kind: 'clinical-application',
      checkpoint: { question: "Which residual deformities should be identified before planning secondary cleft lip and nose surgery?", expectedAnswer: "Look for scar, vermilion deficiency, muscle discontinuity, lip asymmetry, alar malposition, septal deviation, nasal obstruction and alveolar fistula.", explanation: "A structured assessment identifies functional and aesthetic problems and helps prioritise treatment within the MDT." },
      estimatedMinutes: 5,
      content: 'A previously repaired cleft may present with scar, vermilion deficiency, lip muscle discontinuity, asymmetry, alar malposition, septal deviation, nasal obstruction or an alveolar fistula. Start by eliciting the patient’s concerns and assessing function as well as appearance. Examine facial morphology, lip and nasal subunits, airway, occlusion and dental development. Plan priorities and timing within the MDT; options may include scar revision, muscle reorientation, local tissue rearrangement, cartilage grafting and cleft rhinoplasty. Complex skeletal or occlusal problems may require orthodontic and orthognathic input. Psychological support should be considered when distress or expectations warrant it.',
      bullets: ['Separate functional problems from aesthetic concerns.', 'Assess the alveolus and any oronasal fistula.', 'Use growth, dental development and patient priorities to determine timing.', 'Coordinate secondary correction with the cleft MDT.']
    }
  ],
  knowledgeCheck: [
    { id:'cleftlip-q01', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'classification', weakPointTags:['classification'], difficulty:'foundational', reviewStatus:'content-inspected', prompt:'Which feature defines a complete cleft lip?', options:['An intact nasal sill','Extension through the lip into the nasal floor','A vermilion notch only','A skin bridge across the upper lip','An isolated cleft of the secondary palate'], correctIndex:1, answer:'Extension through the lip into the nasal floor.', explanation:'A complete cleft extends through the lip into the nasal floor; the nasal sill remains intact in an incomplete cleft.' },
    { id:'cleftlip-q02', type:'single-best-answer', sourceId:'essentials-qa-2023-ch29', sourceTopic:'anatomy', weakPointTags:['upper-lip-anatomy'], difficulty:'core', reviewStatus:'content-inspected', prompt:'A Simonart band in cleft lip is best described as:', options:['A band of normal orbicularis muscle','A residual skin bridge without normal muscle continuity','A congenital alar cartilage graft','A fibrous band in the hard palate','A hypertrophic scar after repair'], correctIndex:1, answer:'A residual skin bridge without normal muscle continuity.', explanation:'A Simonart band is a skin bridge; it does not restore normal orbicularis continuity.' },
    { id:'cleftlip-q03', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'normal-lip-anatomy', weakPointTags:['anatomy'], difficulty:'core', reviewStatus:'content-inspected', prompt:'Which muscle contributes to the philtral columns through dermal insertion?', options:['Buccinator','Orbicularis oris','Depressor anguli oris','Mentalis','Platysma'], correctIndex:1, answer:'Orbicularis oris.', explanation:'Dermal insertion of orbicularis oris contributes to the philtral columns.' },
    { id:'cleftlip-q04', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'cleft-nasal-anatomy', weakPointTags:['cleft-nose'], difficulty:'core', reviewStatus:'content-inspected', prompt:'In a typical unilateral cleft nasal deformity, the caudal septum is commonly deviated:', options:['Toward the cleft side','Toward the non-cleft side','Straight posteriorly without deviation','Only to the right regardless of cleft side','Into the maxillary sinus'], correctIndex:1, answer:'Toward the non-cleft side.', explanation:'The caudal septum commonly deviates toward the non-cleft side; the posterior septum may be convex toward the cleft side.' },
    { id:'cleftlip-q05', type:'single-best-answer', sourceId:'essentials-qa-2023-ch29', sourceTopic:'feeding', weakPointTags:['feeding'], difficulty:'foundational', reviewStatus:'content-inspected', prompt:'Why does an associated cleft palate impair feeding by a conventional bottle?', options:['It prevents tongue movement','It prevents an effective oral suction seal','It causes obligatory aspiration','It blocks the oesophagus','It eliminates the swallowing reflex'], correctIndex:1, answer:'It prevents an effective oral suction seal.', explanation:'A cleft palate prevents adequate suction; specialised soft nipples and squeezable systems may help.' },
    { id:'cleftlip-q06', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'feeding', weakPointTags:['feeding'], difficulty:'foundational', reviewStatus:'content-inspected', prompt:'An infant has an isolated cleft lip without palatal involvement. Which feeding statement is most accurate?', options:['Breast or a standard bottle is often possible','A gastrostomy is routinely required','Suction is always absent','Only a Latham appliance permits feeding','Oral feeding must be delayed until lip repair'], correctIndex:0, answer:'Breast or a standard bottle is often possible.', explanation:'An isolated cleft lip usually does not prevent the infant from generating suction.' },
    { id:'cleftlip-q07', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'presurgical-orthopedics', weakPointTags:['NAM','presurgical-planning'], difficulty:'core', reviewStatus:'content-inspected', prompt:'Which statement about nasoalveolar molding (NAM) is correct?', options:['It is an active pin-fixed appliance','It is a nonsurgical molding approach for alveolus, lip and nasal shape','It is performed only after skeletal maturity','It replaces primary lip repair','It is a form of alveolar bone grafting'], correctIndex:1, answer:'It is a nonsurgical molding approach for alveolus, lip and nasal shape.', explanation:'NAM is a passive, nonsurgical presurgical molding approach and requires repeated specialist adjustment.' },
    { id:'cleftlip-q08', type:'single-best-answer', sourceId:'essentials-qa-2023-ch29', sourceTopic:'presurgical-orthopedics', weakPointTags:['Latham','presurgical-planning'], difficulty:'advanced', reviewStatus:'content-inspected', prompt:'Which is an important limitation of an active Latham appliance?', options:['It cannot influence maxillary segments','It is always fitted without anaesthesia','It may adversely affect maxillary growth and requires operative placement/removal','It is used only for isolated cleft lip','It eliminates the need for follow-up'], correctIndex:2, answer:'It may adversely affect maxillary growth and requires operative placement/removal.', explanation:'The active appliance requires placement and removal procedures; use is selective because of potential maxillary growth effects.' },
    { id:'cleftlip-q09', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'timing', weakPointTags:['timing'], difficulty:'core', reviewStatus:'content-inspected', prompt:'What is the usual age range for cleft lip repair?', options:['At birth','3–6 months','9–18 months','6–9 years','After completion of mandibular growth'], correctIndex:1, answer:'3–6 months.', explanation:'The usual cleft lip repair range is 3–6 months; timing is individualised by the cleft team.' },
    { id:'cleftlip-q10', type:'single-best-answer', sourceId:'essentials-qa-2023-ch29', sourceTopic:'primary-repair', weakPointTags:['primary-repair'], difficulty:'core', reviewStatus:'content-inspected', prompt:'Which nasal component may be addressed during primary cleft lip repair?', options:['Definitive orthognathic surgery','Tip rhinoplasty / primary cleft nasal correction','Palatoplasty in every patient','Primary alveolar bone graft','Final adult septorhinoplasty'], correctIndex:1, answer:'Tip rhinoplasty / primary cleft nasal correction.', explanation:'Primary cleft nasal correction may include release and repositioning of cleft nasal components and alar cartilages.' },
    { id:'cleftlip-q11', type:'single-best-answer', sourceId:'essentials-qa-2023-ch29', sourceTopic:'unilateral-repair', weakPointTags:['Millard','technique-selection'], difficulty:'core', reviewStatus:'content-inspected', prompt:'Which description best characterises a Millard unilateral cleft lip repair?', options:['A pure straight-line closure','Rotation of the medial element with advancement of the lateral element','A bilateral prolabial island flap only','A free flap from the forearm','A Z-plasty confined to the vermilion'], correctIndex:1, answer:'Rotation of the medial element with advancement of the lateral element.', explanation:'Millard is a rotation-advancement repair; modifications add named flaps to address nasal sill, columella and vermilion balance.' },
    { id:'cleftlip-q12', type:'single-best-answer', sourceId:'essentials-2022-ch29', sourceTopic:'vermilion', weakPointTags:['vermilion','complications'], difficulty:'core', reviewStatus:'content-inspected', prompt:'A whistle deformity after cleft lip repair most directly reflects deficiency of which structure?', options:['Upper lip skin','Central vermilion','Buccal sulcus','Nasal septum','Philtral column'], correctIndex:1, answer:'Central vermilion.', explanation:'A whistle deformity is associated with deficient central vermilion volume.' },
    { id:'cleftlip-q13', type:'single-best-answer', sourceId:'uems-2024-cleft-lip-palate', sourceTopic:'operative-sequence', weakPointTags:['operative-sequence','primary-repair'], difficulty:'advanced', reviewStatus:'content-inspected', prompt:'Which group of steps forms part of a structured primary cleft lip and nose repair?', options:['Bone graft, orthognathic surgery, then lip closure','Nasal dissection, mucosal and muscle repair, alar base repair, nasal suspension sutures, then lip closure','Palatoplasty before all lip assessment','Rhinoplasty only after adulthood','Skin closure before muscle and mucosa in every case'], correctIndex:1, answer:'Nasal dissection, mucosal and muscle repair, alar base repair, nasal suspension sutures, then lip closure.', explanation:'A structured repair may include nasal dissection, mucosal and muscle repair, alar base repair, nasal suspension sutures and lip closure; additional lengthening, vermilion and mucosal balancing steps are selected according to the deformity.' },
    { id:'cleftlip-q14', type:'single-best-answer', sourceId:'uems-2024-cleft-lip-palate', sourceTopic:'mdt', weakPointTags:['MDT','counselling'], difficulty:'core', reviewStatus:'content-inspected', prompt:'Which action is an important part of counselling and longitudinal planning for a child with cleft lip?', options:['Counsel parents, including after antenatal diagnosis, and plan treatment within the cleft MDT','Perform every secondary rhinoplasty independently','Avoid multidisciplinary review','Use one fixed operation sequence for all clefts','Defer all family communication to nursing staff'], correctIndex:0, answer:'Counsel parents, including after antenatal diagnosis, and plan treatment within the cleft MDT.', explanation:'Early parental counselling, including after antenatal diagnosis, and treatment scheduling with the cleft multidisciplinary team support coordinated care.' },
    { id:'cleftlip-q15', type:'single-best-answer', sourceId:'uems-2024-cleft-lip-palate', sourceTopic:'secondary-repair', weakPointTags:['secondary-cleft-nose','MDT'], difficulty:'advanced', reviewStatus:'content-inspected', prompt:'A teenager presents after childhood cleft lip repair with nasal obstruction, alar asymmetry and an alveolar fistula. What is the best first approach?', options:['Book isolated cosmetic rhinoplasty without further assessment','Assess function, lip/nose morphology, alveolus and occlusion, then prioritise treatment within the MDT','Perform immediate orthognathic surgery without imaging or dental review','Ignore the fistula if the lip scar is acceptable','Delay all assessment until adulthood'], correctIndex:1, answer:'Assess function, lip/nose morphology, alveolus and occlusion, then prioritise treatment within the MDT.', explanation:'Secondary cleft care begins with the patient’s concerns and a comprehensive functional and morphological assessment, followed by coordinated MDT planning.' }
  ],
  caseLinks: ['cleft-lip'],
  version: '0.1.0'
};
