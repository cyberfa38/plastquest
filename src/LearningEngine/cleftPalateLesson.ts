import type { PlasticSurgeryLesson } from './lessonSchema';

/** Source-inspected teaching scaffold; independent specialist approval remains pending. */
export const cleftPalateLessonScaffold: PlasticSurgeryLesson = {
  id: 'cleft-palate-primary-and-secondary-management',
  topic: 'Cleft palate',
  world: 'Head & Neck',
  summary: 'A structured lesson on palate embryology, anatomy, cleft classification, infant assessment, feeding, airway, primary palatoplasty, speech, hearing, complications and secondary speech surgery.',
  objectives: [
    'Explain primary and secondary palate development and classify cleft palate.',
    'Describe normal and cleft palatal muscle anatomy and vascular supply.',
    'Assess airway, feeding, growth, hearing and associated syndromes in an infant.',
    'Compare timing and accepted techniques for primary palatoplasty.',
    'Recognise postoperative complications and plan longitudinal surveillance.',
    'Assess velopharyngeal dysfunction and outline secondary speech surgery options.'
  ],
  prerequisites: ['Head and neck embryology', 'Cleft lip', 'Craniofacial anatomy'],
  tags: ['cleft palate', 'palatoplasty', 'velopharyngeal insufficiency', 'speech', 'congenital'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 64,
  uemsCompetencies: [
    'Demonstrate knowledge of palate anatomy, embryology, genetics and sequencing of procedures',
    'Assess and manage the preoperative and postoperative child undergoing cleft palate repair',
    'Mark and perform palatal repair and demonstrate muscle dissection and vascular pedicle awareness',
    'Assess speech disorders and consult with speech therapists',
    'Interpret nasendoscopy, audiogram and tympanometry and formulate a treatment plan',
    'Describe and manage secondary speech surgery including pharyngoplasty'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch30', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)', chapter: 'Chapter 30: Cleft Palate', pageRange: '376–388', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch30', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 30: Cleft Palate', pageRange: '271–274', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-cleft-palate', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Cleft Lip / Palate — Primary Repair of Cleft Palate; Secondary Speech Surgery', pageRange: '55–57', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch31', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 31: Velopharyngeal Dysfunction', pageRange: '275–283', mappingVerified: true, contentInspected: true },
    { sourceId: 'pearls-of-wisdom-ch61-63', title: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom', chapter: 'Chapters 61–63: Cleft Lip and Palate; Velopharyngeal Inadequacy; Pharyngoplasty/Pharyngeal Flaps/Speech Therapy', pageRange: '595–618', mappingVerified: true, contentInspected: true },
    { sourceId: 'case-review-2014-ch13', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Chapter 13: Cleft Palate', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'palate-embryology',
      title: '1. Embryology and developmental basis',
      kind: 'text',
      checkpoint: { question: "Which anatomical landmark separates the primary palate from the secondary palate?", expectedAnswer: "The incisive foramen is the dividing landmark. The primary palate lies anterior to it, while the secondary palate lies posterior to it.", explanation: "This landmark helps classify the structures involved and describe the extent of the cleft." },
      estimatedMinutes: 5,
      content: 'The primary palate forms during weeks 4–7 from the medial and lateral nasal prominences of the frontonasal process as they migrate and fuse with the maxillary prominences. It includes the lip, nostril sill, alveolus and hard palate anterior to the incisive foramen. The secondary palate forms during weeks 5–12 from the paired lateral palatal processes of the maxillary prominences. These processes are initially vertical, then elevate to a horizontal position above the tongue and fuse from anterior to posterior. The secondary palate forms the hard palate posterior to the incisive foramen and the soft palate. Clefts of the lip with or without palate and isolated cleft palate are developmentally distinct entities.',
      bullets: ['Primary palate: anterior to the incisive foramen.', 'Secondary palate: posterior hard palate and soft palate.', 'Abnormal migration, elevation or fusion of the palatal shelves can result in cleft palate.', 'The timing and sequence of palatal shelf elevation are important to understanding cleft pathogenesis.']
    },
    {
      id: 'normal-palate-anatomy',
      title: '2. Hard and soft palate anatomy',
      kind: 'anatomy',
      checkpoint: { question: "Where does the greater palatine neurovascular bundle emerge, and what important tissue does it supply?", expectedAnswer: "It emerges through the greater palatine foramen and supplies the hard-palate mucoperiosteal flap.", explanation: "Preserving this pedicle is essential during hard-palate flap elevation and mobilisation." },
      estimatedMinutes: 6,
      content: 'The hard palate is formed by the palatine processes of the maxilla anteriorly and the horizontal plates of the palatine bones posteriorly. The greater palatine neurovascular bundle emerges from the greater palatine foramen and supplies the mucoperiosteal flap. The principal velar blood supply is provided by the ascending pharyngeal and ascending palatine arteries, with contribution from the lesser palatine artery. The soft palate contains a coordinated muscular system that elevates, tenses and shapes the velum during swallowing and speech.',
      bullets: [
        'Levator veli palatini (LVP): arises from the petrous temporal bone and Eustachian tube; joins the opposite LVP to form a sling and elevates/lengthens the velum.',
        'Tensor veli palatini (TVP): travels around the pterygoid hamulus, forms the palatal aponeurosis and helps open the Eustachian tube; motor supply is V3.',
        'Palatoglossus: depresses and draws the soft palate anteriorly; supplied through the pharyngeal plexus.',
        'Palatopharyngeus: contributes to pharyngeal elevation and constriction; supplied through the pharyngeal plexus.',
        'Musculus uvulae: shortens and thickens the uvula and contributes to velopharyngeal closure.',
        'Most soft-palate muscles receive motor innervation through the vagal pharyngeal plexus; tensor veli palatini is the key V3 exception.'
      ]
    },
    {
      id: 'cleft-palate-pathoanatomy-classification',
      title: '3. Cleft pathoanatomy and classification',
      kind: 'comparison',
      checkpoint: { question: "Which two classification systems are described for documenting the extent of a cleft palate?", expectedAnswer: "The Kernahan and Stark striped-Y system and the Smith alphanumeric modification.", explanation: "A consistent classification communicates which palatal segments are involved and supports operative planning." },
      estimatedMinutes: 5,
      content: 'In cleft palate, the levator veli palatini fibres do not form a normal transverse sling. They insert abnormally along the posterior hard palate and medial cleft margins, with a thickened midline connective-tissue layer and hypoplastic muscle. The tensor aponeurosis and other palatal muscles may also have abnormal insertions. Classify the cleft by the structures involved: soft palate only, hard and soft palate, complete secondary palate, or cleft involving primary and secondary palate. Submucous cleft palate is suggested by the classic triad of bifid uvula, zona pellucida and a posterior hard-palate notch.',
      bullets: ['Use the incisive foramen to distinguish primary from secondary palate.', 'Kernahan and Stark striped-Y classification provides a symbolic description of cleft extent.', 'Smith modification adds an alphanumeric description of the involved segments.', 'A bifid uvula alone does not establish the full diagnosis; assess the other submucous cleft signs and function.']
    },
    {
      id: 'syndromes-prs',
      title: '4. Associated anomalies and Pierre Robin sequence',
      kind: 'clinical-application',
      checkpoint: { question: "What three clinical features define Pierre Robin sequence?", expectedAnswer: "Micrognathia, glossoptosis and upper-airway obstruction.", explanation: "The combination signals a potentially difficult airway and requires early paediatric airway assessment." },
      estimatedMinutes: 5,
      content: 'An isolated cleft palate may occur alone or as part of a syndrome. Examine for micrognathia, glossoptosis, airway obstruction, ocular abnormalities, hearing problems, cardiac and other congenital anomalies. Pierre Robin sequence is characterised by micrognathia, glossoptosis and upper-airway obstruction, often with a U-shaped cleft palate. Stickler syndrome and 22q11 deletion are important associations to recognise. A syndromic phenotype or relevant family history should prompt genetic assessment. Do not assume that every infant with cleft palate has a safe airway or uncomplicated feeding.',
      bullets: ['Pierre Robin sequence: assess airway and feeding as priorities.', 'Stickler syndrome: consider ocular, auditory and musculoskeletal findings.', '22q11 deletion: consider cardiac, immune, calcium and developmental issues.', 'Escalate airway concerns to paediatric and airway specialists.']
    },
    {
      id: 'initial-assessment-airway',
      title: '5. Initial assessment: airway, feeding and growth',
      kind: 'algorithm',
      checkpoint: { question: "Which investigations may help quantify or localise airway compromise in an infant with suspected Pierre Robin sequence?", expectedAnswer: "Continuous pulse oximetry, serial blood-gas assessment, polysomnography and airway endoscopy when indicated.", explanation: "Choose investigations according to the severity and suspected level of obstruction; they complement clinical assessment." },
      estimatedMinutes: 6,
      content: 'Initial assessment should occur soon after birth. Start with airway and breathing, then feeding, hydration, weight trajectory and associated anomalies. Airway compromise is uncommon in an otherwise isolated cleft palate but is more likely with Pierre Robin sequence or other syndromic conditions. Assess respiratory effort, oxygenation and positional symptoms. Depending on severity, investigations may include continuous oximetry, blood gas analysis, sleep study or airway endoscopy. Management is cause-directed and may include positioning, a nasopharyngeal airway, tongue–lip adhesion, mandibular distraction or tracheostomy in selected severe cases.',
      bullets: ['Assess airway before elective surgical planning.', 'A nasopharyngeal airway may provide temporary support in selected infants.', 'Do not treat all Pierre Robin infants with the same intervention; define the level and mechanism of obstruction.', 'Monitor weight gain and hydration closely.']
    },
    {
      id: 'feeding-middle-ear',
      title: '6. Feeding, Eustachian tube and hearing',
      kind: 'text',
      checkpoint: { question: "Which tests can be used to assess middle-ear function and hearing in a child with cleft palate?", expectedAnswer: "Tympanometry, otoacoustic emissions, age-appropriate audiometry and auditory brainstem response testing when indicated.", explanation: "Eustachian tube dysfunction and middle-ear disease can affect hearing and later speech development." },
      estimatedMinutes: 5,
      content: 'A cleft palate prevents generation of the negative pressure needed for effective suction. Many infants require a squeezable bottle, a specialised nipple with a large cross-cut opening or a palatal obturator. Early feeding-specialist input is essential for caregiver teaching and weight monitoring. Abnormal insertion and function of the palatal muscles can impair Eustachian tube opening, contributing to middle-ear effusion, recurrent otitis media and conductive hearing loss. Audiology and otolaryngology surveillance are therefore integral to cleft care. Tympanometry, otoacoustic emissions and age-appropriate audiometry or auditory brainstem response may be used.',
      bullets: ['Assess feeding efficiency, duration, fatigue, nasal regurgitation and weight gain.', 'Arrange hearing surveillance even if the infant does not appear symptomatic.', 'Ventilation tubes are considered according to otologic assessment and local protocol; they are not automatic for every child.']
    },
    {
      id: 'mdt-timing',
      title: '7. Cleft MDT and timing of primary repair',
      kind: 'algorithm',
      checkpoint: { question: "What competing priorities influence the timing of primary palatoplasty?", expectedAnswer: "The need for a functional velum during the critical period of speech development must be balanced against potential effects on maxillary growth, airway risk, comorbidity, cleft anatomy and the cleft team's protocol.", explanation: "There is no single timetable suitable for every child; the family and MDT should understand the rationale and uncertainty." },
      estimatedMinutes: 5,
      content: 'The cleft team coordinates plastic surgery, paediatrics, otolaryngology, audiology, speech and language therapy, dentistry, orthodontics, oral surgery, psychology, social work and genetics as required. The goals of palatoplasty are to separate oral and nasal cavities, prevent fistula, lengthen the palate, reconstruct a functional levator sling and support normal speech while minimising maxillary growth disturbance. Timing balances early functional velopharyngeal closure during speech development against potential effects on facial growth. Many teams favour palatal closure around 9–12 months, but the optimal timing remains debated and associated airway or medical conditions may alter the plan.',
      bullets: ['Explain the rationale and uncertainty around timing to the family.', 'Consider airway, growth, comorbidity, cleft width and local team protocol.', 'Plan speech and hearing follow-up from the outset.']
    },
    {
      id: 'soft-palate-repair',
      title: '8. Soft-palate repair: intravelar veloplasty and Furlow',
      kind: 'comparison',
      checkpoint: { question: "What is the main functional goal of soft-palate reconstruction?", expectedAnswer: "Create an adequately long, mobile velum with a functional transverse levator sling to support effective velopharyngeal closure.", explanation: "Restoring muscle orientation and palatal length is central to improving speech-related function." },
      estimatedMinutes: 7,
      content: 'The functional objective is to create a transverse levator sling and adequate velar length for effective velopharyngeal closure. Intravelar veloplasty releases the levator veli palatini and palatopharyngeus from their abnormal insertions, separates the muscle from the oral and nasal mucosa and tensor aponeurosis as required, then reorients the muscle transversely. Furlow double-opposing Z-plasty uses opposing Z-plasties on the oral and nasal surfaces. The posteriorly based flaps contain mucosa and levator muscle; transposition lengthens the soft palate and reorients the levator sling. Furlow can be challenging in a very wide cleft because Z-plasty lengthening reduces transverse width.',
      table: { headers: ['Technique', 'Main principle', 'Key consideration'], rows: [
        ['Intravelar veloplasty', 'Release and transverse reorientation of abnormal levator muscle', 'Requires accurate muscle identification and dissection'],
        ['Furlow double-opposing Z-plasty', 'Opposing oral and nasal Z-plasties with muscle-containing posterior flaps', 'Lengthens the velum; wide clefts may be harder to close']
      ]}
    },
    {
      id: 'hard-palate-techniques',
      title: '9. Hard-palate repair techniques',
      kind: 'comparison',
      checkpoint: { question: "How do the main hard-palate repair techniques differ in flap design and movement?", expectedAnswer: "Von Langenbeck uses bilateral bipedicled mucoperiosteal flaps advanced medially; Bardach uses bilateral flaps based on the greater palatine arteries; Veau-Wardill-Kilner advances flaps posteriorly in a V-Y fashion to lengthen the palate.", explanation: "Technique selection depends on cleft anatomy, vascularity, tissue availability and the team's experience and outcomes." },
      estimatedMinutes: 6,
      content: 'The hard palate is closed with vascularised mucoperiosteal flaps while protecting the greater palatine pedicles. Von Langenbeck palatoplasty uses bilateral bipedicled mucoperiosteal flaps advanced medially; a short, immobile palate may contribute to poor speech if functional soft-palate reconstruction is inadequate. Bardach two-flap palatoplasty uses bilateral mucoperiosteal flaps based on the greater palatine arteries and permits medial closure after mobilisation. Veau-Wardill-Kilner V-Y pushback advances the flaps posteriorly to lengthen the palate, but has been associated with increased fistula and growth disturbance and is less favoured in many centres. Technique selection depends on cleft anatomy, surgeon experience and the team’s outcomes.',
      bullets: ['Protect the greater palatine vascular pedicles.', 'Close nasal and oral layers separately without tension.', 'Preserve tissue and minimise unnecessary lateral dissection.', 'Soft-palate muscle reconstruction is essential for speech function; hard-palate closure alone is insufficient.']
    },
    {
      id: 'wide-cleft-adjuncts',
      title: '10. Wide clefts, adjuncts and operative safety',
      kind: 'text',
      checkpoint: { question: "Which adjunctive techniques may help achieve tension-free closure of a wide cleft?", expectedAnswer: "Options include vomer flaps, lateral nasal mucosal relaxing incisions, selected buccinator musculomucosal flaps, oral mucosal flap islandisation and staged early soft-palate with later hard-palate closure.", explanation: "Adjuncts are selected according to the defect and vascular anatomy; a high-tension closure should not be forced." },
      estimatedMinutes: 4,
      content: 'Wide clefts may require adjunctive strategies to achieve tension-free, layered closure. Options described include vomer flaps, lateral nasal mucosal relaxing incisions, selected buccinator musculomucosal flaps and staged closure in carefully selected cases. Vomer flaps can provide tissue for the nasal or oral layer, but early use and its potential effects on facial growth remain debated. During surgery, identify and preserve the greater palatine pedicles, avoid excessive denudation of the hard palate and ensure haemostasis. The operative plan must account for airway risk, associated anomalies and the possibility of postoperative oedema.',
      bullets: ['Do not force a high-tension closure.', 'Use adjunctive flaps selectively and understand their vascular basis.', 'Discuss staged approaches only where anatomy and team protocol support them.']
    },
    {
      id: 'postoperative-followup',
      title: '11. Postoperative care, complications and long-term follow-up',
      kind: 'complications',
      checkpoint: { question: "What immediate priorities and long-term domains should be monitored after palatoplasty?", expectedAnswer: "Immediately monitor airway, bleeding, analgesia, hydration and oral intake. Long-term follow-up assesses wound healing and fistula, speech, hearing, maxillary growth, dental development and psychosocial wellbeing.", explanation: "Postoperative success includes safe recovery and coordinated surveillance through speech development and facial growth." },
      estimatedMinutes: 5,
      content: 'Immediate priorities are airway observation, bleeding control, analgesia, hydration and safe oral intake. Continuous pulse oximetry and avoidance of oversedation are especially important in infants with Pierre Robin sequence or other airway risks. A soft diet is introduced according to the team protocol and hard objects are kept out of the mouth. Discharge requires adequate airway protection, pain control and oral intake. Acute complications include airway compromise, haemorrhage, dehydration and wound dehiscence. Longer-term complications include palatal fistula, velopharyngeal insufficiency, persistent speech disorder, maxillary growth disturbance and hearing problems. Follow-up assesses wound healing, speech, hearing, maxillary growth, dental development and psychosocial wellbeing.',
      bullets: ['Bleeding: ensure haemostasis; postoperative options may include pressure, topical intranasal vasoconstrictor and operative exploration depending on severity.', 'Fistulae may become apparent after palatal expansion; assess symptoms and location.', 'Long-term cleft-team review is essential through growth and speech development.']
    },
    {
      id: 'speech-vpi-assessment',
      title: '12. Speech development and velopharyngeal insufficiency',
      kind: 'clinical-application',
      checkpoint: { question: "What does nasometry measure, and what important limitation does it have?", expectedAnswer: "Nasometry quantifies nasalance, or the relative nasal acoustic output during speech, but it does not show the anatomical site or closure pattern.", explanation: "Interpret nasometry alongside perceptual speech assessment and indicated anatomical investigations rather than using it alone." },
      estimatedMinutes: 6,
      content: 'Velopharyngeal closure separates the oral and nasal cavities during speech. Velopharyngeal insufficiency (VPI) may cause hypernasality, nasal air emission, weak pressure consonants and compensatory articulation. Assessment should combine perceptual speech evaluation by a specialist speech and language therapist with instrumental investigation when indicated. Flexible nasendoscopy assesses velopharyngeal movement and closure pattern; multiview videofluoroscopy may add dynamic information. Nasometry can quantify nasalance but does not independently define the anatomy. Audiometry and tympanometry are important because hearing impairment can also affect speech development. Choose investigations based on the clinical question and the child’s ability to cooperate.',
      bullets: ['Differentiate structural VPI from learned compensatory articulation and hearing-related speech delay.', 'Record speech resonance, nasal emission, articulation and intelligibility.', 'Nasendoscopy findings should guide the choice of secondary procedure.', 'Interpret nasendoscopy findings when planning secondary speech surgery, and use audiometry and tympanometry to assess associated middle-ear disease.']
    },
    {
      id: 'secondary-speech-surgery',
      title: '13. Secondary speech surgery',
      kind: 'comparison',
      checkpoint: { question: "What are the main anatomical differences between a pharyngeal flap and sphincter pharyngoplasty?", expectedAnswer: "A pharyngeal flap creates a central bridge from the posterior pharyngeal wall to the soft palate, leaving lateral ports. Sphincter pharyngoplasty uses opposing palatopharyngeal flaps to narrow the velopharyngeal port.", explanation: "Both procedures alter the velopharyngeal port, but their design and effect on airway patency differ." },
      estimatedMinutes: 5,
      content: 'Secondary treatment is individualised to the closure pattern, gap size, palatal length and movement, airway and speech findings. Options include palatal re-repair with intravelar veloplasty or Furlow lengthening, buccal myomucosal flap augmentation in selected short-palate cases, pharyngeal flap and sphincter pharyngoplasty. A pharyngeal flap creates a central bridge from the posterior pharyngeal wall to the soft palate with lateral ports for nasal breathing; it is suited to selected closure patterns but may increase obstructive sleep-disordered breathing. Haemorrhage is also a major complication. In patients with 22q11 deletion/velocardiofacial syndrome, the internal carotid artery may be medially displaced; review the vascular anatomy and consider preoperative MR angiography before pharyngeal-flap surgery in consultation with the cleft and vascular imaging team. Sphincter pharyngoplasty narrows the velopharyngeal port using opposing palatopharyngeal flaps. No procedure should be selected from hypernasality alone; assess anatomy and airway risk first.',
      bullets: ['Re-repair is considered when levator malposition or a short palate is the main correctable cause.', 'Pharyngeal flap and sphincter pharyngoplasty are selected according to closure pattern and gap.', 'Discuss obstructive sleep-disordered breathing and haemorrhage as major pharyngeal-flap complications.',
 'In 22q11/velocardiofacial syndrome, consider medial displacement of the internal carotid artery and preoperative MR angiography before pharyngeal-flap surgery.', 'Speech therapy remains important before and after surgery when compensatory articulation is present.']
    },
    {
      id: 'exam-synthesis',
      title: '14. Integrated clinical decision framework',
      kind: 'recall',
      checkpoint: { question: "In what order should you present the initial assessment and management plan for an infant with cleft palate?", expectedAnswer: "Start with airway and associated sequence, then feeding and growth, cleft anatomy, hearing and syndromic assessment, MDT planning, timing and operative goals, selected repair, postoperative airway/feeding plan and long-term speech, hearing and growth surveillance.", explanation: "A fixed presentation order keeps immediate safety priorities ahead of elective repair planning." },
      estimatedMinutes: 4,
      content: 'For an infant with cleft palate, present the case in a fixed order: airway and associated sequence; feeding and weight; palate anatomy and cleft extent; hearing and middle-ear status; syndromic assessment; cleft MDT plan; timing and operative goals; selected repair technique; postoperative airway and feeding plan; and long-term speech, hearing and growth surveillance. For a child with persistent hypernasality after repair, start with speech assessment, hearing evaluation and nasendoscopy or other indicated imaging before choosing secondary surgery.',
      bullets: ['Airway first in a symptomatic infant.', 'Functional levator sling reconstruction is central to speech outcome.', 'Protect vascular pedicles and achieve layered, tension-free closure.', 'Choose secondary VPI surgery based on dynamic anatomy and airway risk.']
    }
  ],
  knowledgeCheck: [
    { id:'cleftpalate-q01',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'embryology',weakPointTags:['embryology'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'Which structures are derived from the secondary palate?',options:['Lip and alveolus','Nostril sill and premaxilla','Posterior hard palate and soft palate','Anterior hard palate only','Philtrum and columella'],correctIndex:2,answer:'Posterior hard palate and soft palate.',explanation:'The secondary palate forms the hard palate posterior to the incisive foramen and the soft palate.'},
    { id:'cleftpalate-q02',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'embryology',weakPointTags:['embryology'],difficulty:'core',reviewStatus:'content-inspected',prompt:'The lateral palatal processes normally elevate from a vertical to a horizontal position at approximately which developmental stage?',options:['Week 4','Week 8','Week 16','At birth','After 20 weeks'],correctIndex:1,answer:'Around week 8.',explanation:'The shelves are vertical at approximately 8 weeks and then elevate and fuse from anterior to posterior.'},
    { id:'cleftpalate-q03',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30',sourceTopic:'muscle-anatomy',weakPointTags:['palatal-muscles'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'Which soft-palate muscle is innervated by the mandibular division of the trigeminal nerve?',options:['Levator veli palatini','Palatopharyngeus','Palatoglossus','Tensor veli palatini','Musculus uvulae'],correctIndex:3,answer:'Tensor veli palatini.',explanation:'Tensor veli palatini is the key soft-palate muscle supplied by V3; most other palatal muscles receive vagal motor innervation through the pharyngeal plexus.'},
    { id:'cleftpalate-q04',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'submucous-cleft',weakPointTags:['submucous-cleft'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which combination is the classic triad of submucous cleft palate?',options:['Bifid uvula, zona pellucida and posterior hard-palate notch','Micrognathia, glossoptosis and cleft lip','Bifid uvula, ankyloglossia and macroglossia','Short columella, alar flaring and lip notch','Fistula, hypernasality and conductive hearing loss'],correctIndex:0,answer:'Bifid uvula, zona pellucida and posterior hard-palate notch.',explanation:'These three signs form the classic clinical triad of submucous cleft palate.'},
    { id:'cleftpalate-q05',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'palatal-muscle-anatomy',weakPointTags:['levator-sling'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the main functional abnormality of the levator veli palatini in an unrepaired cleft palate?',options:['It is absent in every patient','It forms a normal transverse sling','It inserts abnormally along the cleft margins and fails to form a normal transverse sling','It is innervated by V3','It inserts into the mandible'],correctIndex:2,answer:'It inserts abnormally along the cleft margins and fails to form a normal transverse sling.',explanation:'Abnormal levator orientation and insertion contribute to velopharyngeal dysfunction.'},
    { id:'cleftpalate-q06',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'feeding',weakPointTags:['feeding'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'Why do infants with cleft palate commonly have difficulty feeding?',options:['They cannot initiate swallowing','They cannot generate adequate negative pressure for suction','They lack a gag reflex','They have obligatory oesophageal obstruction','They cannot move the tongue'],correctIndex:1,answer:'They cannot generate adequate negative pressure for suction.',explanation:'The palatal cleft prevents an effective separation of oral and nasal cavities during suction.'},
    { id:'cleftpalate-q07',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'airway',weakPointTags:['Pierre-Robin','airway'],difficulty:'core',reviewStatus:'content-inspected',prompt:'An infant with cleft palate, micrognathia and glossoptosis has desaturation when supine. What is the immediate priority?',options:['Schedule palatoplasty','Assess and stabilise the airway','Arrange orthodontic treatment','Start speech therapy','Plan alveolar bone grafting'],correctIndex:1,answer:'Assess and stabilise the airway.',explanation:'Airway compromise in Pierre Robin sequence takes priority over elective cleft repair planning.'},
    { id:'cleftpalate-q08',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30',sourceTopic:'hearing',weakPointTags:['hearing','Eustachian-tube'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Why is hearing surveillance important in children with cleft palate?',options:['The cleft directly destroys the cochlea','Abnormal palatal muscle function can impair Eustachian tube function and middle-ear ventilation','All children have sensorineural deafness','Hearing loss is unrelated to cleft palate','Audiology is only required after speech surgery'],correctIndex:1,answer:'Abnormal palatal muscle function can impair Eustachian tube function and middle-ear ventilation.',explanation:'Eustachian tube dysfunction predisposes to otitis media with effusion and conductive hearing loss.'},
    { id:'cleftpalate-q09',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'timing',weakPointTags:['timing'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What timing range is commonly favoured for primary cleft palate closure?',options:['At birth','3–4 months','9–12 months','3–5 years','After skeletal maturity'],correctIndex:2,answer:'9–12 months.',explanation:'Primary closure is commonly performed around 9–12 months, although timing remains debated and should be individualised.'},
    { id:'cleftpalate-q10',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30',sourceTopic:'intravelar-veloplasty',weakPointTags:['intravelar-veloplasty'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which technique specifically releases and reorients the levator veli palatini and palatopharyngeus muscles transversely?',options:['Von Langenbeck palatoplasty','Intravelar veloplasty','Bardach two-flap palatoplasty','Vomer flap','Pharyngeal flap'],correctIndex:1,answer:'Intravelar veloplasty.',explanation:'Intravelar veloplasty releases abnormal muscle insertions and reconstructs the transverse levator sling.'},
    { id:'cleftpalate-q11',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'Furlow',weakPointTags:['Furlow','wide-cleft'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which statement about Furlow double-opposing Z-plasty is correct?',options:['It uses only hard-palate mucoperiosteal flaps','It lengthens the soft palate and reorients the levator sling','It is designed to shorten the velum','It is the same as a pharyngeal flap','It does not use muscle-containing flaps'],correctIndex:1,answer:'It lengthens the soft palate and reorients the levator sling.',explanation:'The opposing Z-plasties transpose mucosal and muscle-containing flaps to lengthen and functionally reconstruct the velum; a very wide cleft may be difficult to close.'},
    { id:'cleftpalate-q12',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'hard-palate-techniques',weakPointTags:['Bardach','vascular-pedicle'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Bardach two-flap palatoplasty is based on which vascular pedicles?',options:['Facial artery perforators','Greater palatine arteries','Ascending pharyngeal arteries','Lingual arteries','Superior labial arteries'],correctIndex:1,answer:'Greater palatine arteries.',explanation:'Bardach uses bilateral mucoperiosteal flaps based on the greater palatine arteries.'},
    { id:'cleftpalate-q13',type:'single-best-answer',sourceId:'essentials-2022-ch30',sourceTopic:'postoperative-care',weakPointTags:['postoperative-airway'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which postoperative measure is particularly important in an infant with Pierre Robin sequence after palatoplasty?',options:['Avoid all monitoring once awake','Continuous oxygen saturation monitoring and avoidance of oversedation','Immediate unrestricted hard diet','Routine deep sedation for 48 hours','Discharge on the day of surgery regardless of intake'],correctIndex:1,answer:'Continuous oxygen saturation monitoring and avoidance of oversedation.',explanation:'Airway observation and avoidance of oversedation are key because these infants have increased risk of respiratory compromise.'},
    { id:'cleftpalate-q14',type:'single-best-answer',sourceId:'uems-2024-cleft-palate',sourceTopic:'speech-assessment',weakPointTags:['nasendoscopy','speech-assessment'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which investigation directly visualises the velopharyngeal mechanism during speech and helps define the closure pattern?',options:['CT angiography','Nasendoscopy','Bone scintigraphy','Routine MRI of the brain','Electromyography of the tongue'],correctIndex:1,answer:'Nasendoscopy.',explanation:'Flexible nasendoscopy allows direct observation of velar and pharyngeal wall movement during speech and helps characterise the closure pattern; interpret it alongside perceptual speech assessment.'},
    { id:'cleftpalate-q15',type:'single-best-answer',sourceId:'uems-2024-cleft-palate',sourceTopic:'secondary-speech-surgery',weakPointTags:['VPI','secondary-surgery'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Before selecting a pharyngeal flap for persistent hypernasality after palatoplasty, what is essential?',options:['Choose based on perceptual hypernasality alone','Assess velopharyngeal anatomy and closure pattern, speech findings and airway risk','Wait until all maxillary growth is complete in every case','Perform a pharyngeal flap in every patient with a fistula','Use audiometry as the only assessment'],correctIndex:1,answer:'Assess velopharyngeal anatomy and closure pattern, speech findings and airway risk.',explanation:'Secondary surgery is selected from dynamic assessment and the specific mechanism of VPI; pharyngeal procedures can affect airway patency.'}
  ],
  caseLinks: ['cleft-palate'],
  version: '0.1.0'
};
