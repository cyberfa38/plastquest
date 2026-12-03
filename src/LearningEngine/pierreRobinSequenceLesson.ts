import type { PlasticSurgeryLesson } from './lessonSchema';

/** Source-inspected teaching scaffold; independent specialist approval remains pending. */
export const pierreRobinSequenceLesson: PlasticSurgeryLesson = {
  id: 'pierre-robin-sequence-airway-and-mandibular-management',
  topic: 'Pierre Robin sequence',
  world: 'Head & Neck',
  summary: 'A practical approach to the infant with micrognathia, glossoptosis and upper-airway obstruction, including airway localisation, feeding, associated conditions and stepwise treatment.',
  objectives: [
    'Define Pierre Robin sequence and explain the relationship between mandibular hypoplasia, glossoptosis and airway obstruction.',
    'Prioritise airway and feeding assessment in the newborn.',
    'Identify associated syndromes and other causes of airway obstruction.',
    'Select appropriate investigations to localise obstruction and assess severity.',
    'Compare conservative airway support, tongue–lip adhesion, mandibular distraction and tracheostomy.',
    'Recognise complications and plan multidisciplinary follow-up.'
  ],
  prerequisites: ['Head and neck embryology', 'Cleft palate', 'Craniofacial anatomy'],
  tags: ['Pierre Robin sequence', 'micrognathia', 'glossoptosis', 'neonatal airway', 'mandibular distraction'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 58,
  uemsCompetencies: [
    'Assess congenital craniofacial deformity and associated functional impairment',
    'Recognise and manage airway and feeding problems in infants with craniofacial anomalies',
    'Plan mandibular reconstruction and distraction osteogenesis with multidisciplinary teams',
    'Recognise syndromic associations and arrange appropriate genetic and specialist assessment',
    'Manage perioperative complications and long-term growth-related follow-up'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-qa-2023-ch30-prs', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)', chapter: 'Chapter 30: Cleft Palate — Pierre Robin sequence question and explanation', pageRange: '278', mappingVerified: true, contentInspected: true },
    { sourceId: 'oral-board-case-review-case18', title: 'Plastic Surgery Case Review: Oral Board Study Guide (2014)', chapter: 'Case 18: Pierre Robin Sequence', pageRange: '72–74', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-cleft-craniofacial', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Cleft Lip / Palate and Craniofacial Surgery competencies', pageRange: '52–67', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'prs-definition',
      title: '1. Definition and sequence pathogenesis',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Pierre Robin sequence (PRS) is a congenital condition classically defined by micrognathia or retrognathia, glossoptosis and upper-airway obstruction. The small mandible provides less space for the tongue. The tongue falls posteriorly, particularly when the infant is supine, and may obstruct the oropharyngeal airway. The term sequence describes a cascade of developmental effects rather than three unrelated anomalies. Cleft palate is common but is not required for the diagnosis. When present, the cleft is often wide and U-shaped.',
      bullets: [
        'Core sequence: mandibular hypoplasia → posterior tongue displacement → upper-airway obstruction.',
        'Cleft palate is frequent but not obligatory.',
        'Airway compromise is the immediate life-threatening concern; feeding and growth are also major priorities.'
      ]
    },
    {
      id: 'prs-anatomy',
      title: '2. Relevant anatomy and airway mechanism',
      kind: 'anatomy',
      estimatedMinutes: 5,
      content: 'The mandible is small, often with reduced body and ramus dimensions and an altered mandibular shape. The tongue is relatively large for the available oral cavity and is displaced posteriorly (glossoptosis). Obstruction is commonly at the retroglossal or tongue-base level, but more than one level may be involved. The pharynx, larynx and lower airway must therefore be assessed rather than assuming that every respiratory symptom is caused by the tongue base. Positional improvement suggests a dynamic component but does not exclude additional pathology.',
      bullets: [
        'Retroglossal obstruction is the typical mechanism.',
        'Assess mandibular size and shape, tongue position, palate and associated craniofacial findings.',
        'Consider multilevel obstruction, including laryngomalacia, tracheomalacia, subglottic stenosis or choanal pathology.'
      ]
    },
    {
      id: 'prs-clinical-presentation',
      title: '3. Clinical presentation and severity',
      kind: 'clinical-application',
      estimatedMinutes: 5,
      content: 'Presentation ranges from mild positional noisy breathing to severe respiratory distress, recurrent desaturation, obstructive sleep apnoea and inability to maintain safe ventilation. Ask about stridor, snoring, witnessed apnoea, cyanosis, retractions, positional symptoms, sleep quality, feeding duration, choking, aspiration, fatigue and weight gain. Examine respiratory effort, oxygenation, mandibular deficiency, tongue position, palate, chest movement and signs of associated anomalies. Severity should be based on objective airway and feeding function, not facial appearance alone.',
      bullets: [
        'Red flags: apnoea, cyanosis, persistent desaturation, marked retractions, exhaustion or failure to thrive.',
        'Document whether symptoms worsen supine and improve with positioning.',
        'Assess feeding safety and growth alongside respiratory status.'
      ]
    },
    {
      id: 'prs-associated-conditions',
      title: '4. Cleft palate and syndromic assessment',
      kind: 'text',
      estimatedMinutes: 5,
      content: 'PRS may be isolated or associated with a broader syndrome. Important associations include Stickler syndrome, 22q11.2 deletion syndrome, Treacher Collins syndrome, Nager syndrome and other craniofacial conditions. Look for ocular abnormalities, hearing impairment, cardiac findings, limb anomalies, developmental concerns and a relevant family history. Stickler syndrome is particularly important when cleft palate or PRS occurs with myopia or other ocular findings, hearing loss and joint problems. Genetic assessment is appropriate when the phenotype or family history suggests an underlying syndrome.',
      bullets: [
        'Examine beyond the mandible: eyes, ears, heart, limbs and general dysmorphology.',
        'Consider Stickler syndrome and 22q11.2 deletion among important associations.',
        'A multidisciplinary cleft/craniofacial team coordinates genetics and specialty referrals.'
      ]
    },
    {
      id: 'prs-airway-first',
      title: '5. Initial management: airway first',
      kind: 'algorithm',
      estimatedMinutes: 5,
      content: 'A symptomatic newborn requires prompt assessment in a monitored paediatric setting. Stabilise airway, breathing and oxygenation, involve neonatology and paediatric airway specialists, and avoid delaying escalation in an unstable infant. Positioning may improve tongue-base obstruction in selected infants. Continuous monitoring is required when clinically indicated. If simple measures do not maintain a safe airway, use an appropriately sized nasopharyngeal airway or positive-pressure support according to the infant’s physiology and local expertise. Severe or deteriorating obstruction may require intubation and definitive airway intervention.',
      bullets: [
        'Do not send an unstable infant for elective imaging before stabilising the airway.',
        'Positioning is a monitored treatment trial, not a substitute for objective assessment.',
        'Escalate early for recurrent apnoea, desaturation, respiratory fatigue or inability to feed safely.'
      ]
    },
    {
      id: 'prs-investigations',
      title: '6. Investigations and localisation of obstruction',
      kind: 'algorithm',
      estimatedMinutes: 6,
      content: 'Investigation is guided by severity and the clinical question. Overnight polysomnography or cardiorespiratory sleep monitoring helps quantify obstructive sleep apnoea and oxygenation. Flexible nasoendoscopy assesses the tongue base and upper airway dynamically. Direct laryngoscopy and bronchoscopy may be needed to identify additional obstruction, including laryngomalacia, tracheomalacia or subglottic lesions. Swallow assessment is indicated when aspiration or unsafe feeding is suspected. Mandibular imaging, including low-dose CT with three-dimensional reconstruction, may support operative planning; it is not a substitute for airway endoscopy or sleep assessment.',
      bullets: [
        'Polysomnography: quantify sleep-related obstruction and oxygenation.',
        'Nasoendoscopy / laryngoscopy / bronchoscopy: identify the level and number of obstructive sites.',
        'Swallow evaluation: investigate aspiration or feeding-related respiratory symptoms.',
        'CT with 3D reconstruction: selected cases for mandibular morphology and distraction planning.'
      ]
    },
    {
      id: 'prs-feeding-growth',
      title: '7. Feeding, aspiration and growth',
      kind: 'clinical-application',
      estimatedMinutes: 4,
      content: 'Feeding difficulty may result from respiratory effort, poor coordination, cleft palate, fatigue or aspiration. Assess feeding duration, volume, choking, coughing, desaturation, nasal regurgitation and weight trajectory. Involve feeding specialists, speech and language therapists and dietitians. Use an appropriate feeding strategy and provide nasogastric supplementation when oral intake is unsafe or insufficient. A gastrostomy may be considered when prolonged enteral support is required. Treating airway obstruction alone does not guarantee normal feeding, particularly when additional swallowing dysfunction is present.',
      bullets: [
        'Track weight gain and hydration objectively.',
        'Investigate aspiration when there is coughing, choking, recurrent chest disease or desaturation during feeds.',
        'Plan nutrition support in parallel with airway management.'
      ]
    },
    {
      id: 'prs-stepwise-options',
      title: '8. Stepwise treatment options',
      kind: 'comparison',
      estimatedMinutes: 6,
      content: 'Treatment is individualised according to airway severity, site of obstruction, associated anomalies and feeding status. Mild cases may respond to carefully monitored positional management. A nasopharyngeal airway can bypass the tongue-base obstruction and is a useful non-operative option in selected infants. CPAP or other respiratory support may be appropriate in selected cases. Persistent significant obstruction despite conservative treatment requires consideration of surgery. The choice between tongue–lip adhesion (TLA), mandibular distraction osteogenesis (MDO) and tracheostomy depends on airway anatomy, severity, comorbidity, local expertise and family counselling. No single operation is correct for every infant.',
      table: { headers: ['Option', 'Role', 'Important limitation'], rows: [
        ['Positioning', 'May improve mild positional tongue-base obstruction', 'Requires monitoring; not suitable as sole treatment for unstable infants'],
        ['Nasopharyngeal airway', 'Bypasses the tongue base in selected infants', 'Requires sizing, care and monitoring; does not correct other airway levels'],
        ['CPAP / respiratory support', 'Supports ventilation in selected cases', 'Does not correct mandibular hypoplasia or multilevel anatomical obstruction'],
        ['Tongue–lip adhesion', 'Advances and anchors the tongue anteriorly', 'Relapse, dehiscence, scarring and feeding/oral complications are possible'],
        ['Mandibular distraction', 'Lengthens the mandible and advances the tongue base', 'More extensive surgery; dental, nerve, skeletal and device complications'],
        ['Tracheostomy', 'Secures the airway when obstruction is severe or unsuitable for other approaches', 'Requires long-term airway care and carries significant morbidity']
      ]}
    },
    {
      id: 'prs-tla',
      title: '9. Tongue–lip adhesion',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Tongue–lip adhesion advances the tongue and secures it to the lower lip or anterior floor-of-mouth region to reduce posterior displacement. The operative design varies between centres. The procedure is considered in selected infants with persistent tongue-base obstruction when conservative airway support is inadequate. It does not enlarge the mandible and may not address other levels of airway obstruction. Potential problems include wound dehiscence, tongue or lip injury, scarring, salivary issues, feeding difficulty and the need for revision or later release. Counsel families about the possibility of persistent obstruction and further airway treatment.',
      bullets: [
        'TLA targets glossoptosis rather than mandibular hypoplasia itself.',
        'Confirm that the dominant obstruction is at the tongue base.',
        'Monitor for dehiscence, oral injury, feeding difficulty and persistent obstruction.'
      ]
    },
    {
      id: 'prs-mdo',
      title: '10. Mandibular distraction osteogenesis',
      kind: 'text',
      estimatedMinutes: 6,
      content: 'Mandibular distraction osteogenesis lengthens the mandible gradually after osteotomy. Forward mandibular movement brings the tongue base anteriorly and can enlarge the retroglossal airway. Preoperative planning should define mandibular morphology, vector, tooth-bud position, inferior alveolar nerve course and facial nerve risk. Bilateral osteotomies are commonly planned posterior to developing tooth buds, with distractors positioned to achieve the intended vector. Neonatal latency, activation rate and consolidation duration vary with age, bone biology, device and institutional protocol; published values are not universal prescriptions. Confirm airway response clinically and with objective reassessment before decannulation or withdrawal of support.',
      bullets: [
        'MDO treats mandibular deficiency and tongue-base obstruction by advancing the mandibular skeleton.',
        'Plan vector and osteotomy carefully to protect tooth buds, inferior alveolar nerves and facial nerve branches.',
        'Monitor device position, activation, regenerate formation, occlusion and airway response.',
        'Do not assume MDO will correct a separate lower-airway lesion.'
      ]
    },
    {
      id: 'prs-tracheostomy',
      title: '11. Tracheostomy and multilevel airway disease',
      kind: 'clinical-application',
      estimatedMinutes: 4,
      content: 'Tracheostomy may be necessary when airway obstruction is life-threatening, multilevel, associated with major comorbidity, or not safely correctable with other interventions. It may also be required when mandibular or tongue-base procedures fail to provide adequate ventilation. Before attributing persistent obstruction to inadequate mandibular advancement, reassess for additional lesions such as laryngomalacia, tracheomalacia, subglottic stenosis or choanal obstruction. Tracheostomy care requires a coordinated paediatric airway team, caregiver education and a clear plan for surveillance and eventual decannulation.',
      bullets: [
        'Persistent desaturation after MDO should prompt reassessment for another obstructive level.',
        'Tracheostomy is an important life-saving option, not a treatment failure.',
        'Decannulation requires objective airway assessment and multidisciplinary agreement.'
      ]
    },
    {
      id: 'prs-complications-followup',
      title: '12. Complications and long-term follow-up',
      kind: 'complications',
      estimatedMinutes: 5,
      content: 'Complications depend on the treatment used. TLA may cause dehiscence, tongue or lip injury, scarring and persistent obstruction. MDO may cause device failure or infection, scarring, malocclusion or open bite, injury to developing teeth, inferior alveolar nerve injury, facial nerve weakness, unfavourable vector and relapse. Airway obstruction can persist if a second level of obstruction was missed. Long-term follow-up should assess mandibular growth, occlusion, dentition, speech, hearing, feeding, sleep-disordered breathing, development and psychosocial wellbeing. Families need clear advice about warning signs and access to the specialist team.',
      bullets: [
        'MDO-specific concerns: tooth-bud injury, inferior alveolar nerve injury, facial nerve injury, device problems and malocclusion.',
        'Reassess sleep and airway objectively after intervention.',
        'Continue cleft, dental/orthodontic, speech, hearing and developmental follow-up.'
      ]
    },
    {
      id: 'prs-integrated-plan',
      title: '13. Integrated clinical decision framework',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'For a newborn with suspected PRS, first describe the micrognathia and glossoptosis, then state that airway compromise is the immediate priority. Stabilise and quantify respiratory compromise. Define the level and number of obstructive sites with appropriate endoscopy and sleep assessment. Assess feeding safety, aspiration and growth. Examine for cleft palate and associated syndromes. Begin with monitored conservative support when appropriate; escalate to TLA or MDO for persistent tongue-base obstruction, and use tracheostomy when required for safe ventilation or multilevel disease. Reassess airway, feeding and growth after treatment and maintain multidisciplinary follow-up.',
      bullets: [
        'Airway stability → site/severity → feeding and growth → associated conditions → stepwise intervention → long-term review.',
        'The operation must match the level of obstruction.',
        'Always explain the possibility of persistent or multilevel airway disease.'
      ]
    }
  ],
  knowledgeCheck: [
    { id:'prs-q01',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30-prs',sourceTopic:'definition',weakPointTags:['definition','airway'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'Which combination defines the classic Pierre Robin sequence?',options:['Macroglossia, maxillary hypoplasia and cleft lip','Micrognathia, glossoptosis and upper-airway obstruction','Microtia, mandibular prognathism and choanal atresia','Cleft lip, hypertelorism and airway obstruction','Micrognathia, hearing loss and cardiac defect'],correctIndex:1,answer:'Micrognathia, glossoptosis and upper-airway obstruction.',explanation:'The defining sequence is mandibular hypoplasia, posterior tongue displacement and airway obstruction. Cleft palate is common but not obligatory.'},
    { id:'prs-q02',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30-prs',sourceTopic:'acute-presentation',weakPointTags:['airway-priority'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'A newborn with PRS is referred for acute admission. Which problem is the most urgent concern?',options:['Mandibular asymmetry','Delayed tooth eruption','Airway compromise','Aesthetic profile','Future malocclusion'],correctIndex:2,answer:'Airway compromise.',explanation:'Glossoptosis can obstruct the airway, particularly in young infants. Stabilisation and airway assessment take priority.'},
    { id:'prs-q03',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30-prs',sourceTopic:'cleft-palate',weakPointTags:['cleft-palate'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which statement about cleft palate in Pierre Robin sequence is correct?',options:['It is mandatory for diagnosis','It is usually a narrow V-shaped cleft','It is often wide and U-shaped when present','It always requires immediate repair','It excludes an associated syndrome'],correctIndex:2,answer:'It is often wide and U-shaped when present.',explanation:'PRS can occur without cleft palate. When a cleft is present, it is commonly described as wide and U-shaped.'},
    { id:'prs-q04',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'initial-assessment',weakPointTags:['airway-assessment'],difficulty:'core',reviewStatus:'content-inspected',prompt:'An infant with PRS has respiratory distress. What should be prioritised first?',options:['Three-dimensional CT for distraction planning','Immediate assessment and stabilisation of airway and breathing','Genetic testing','Dental assessment','Planning cleft palate repair'],correctIndex:1,answer:'Immediate assessment and stabilisation of airway and breathing.',explanation:'The airway is the immediate safety issue. Imaging and genetic work-up follow once the infant is stable.'},
    { id:'prs-q05',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'airway-investigation',weakPointTags:['multilevel-obstruction'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Why may bronchoscopy be important before mandibular distraction?',options:['It measures mandibular length','It excludes all genetic syndromes','It identifies additional obstruction such as tracheomalacia or subglottic pathology','It confirms the presence of a cleft palate','It determines the feeding bottle type'],correctIndex:2,answer:'It identifies additional obstruction such as tracheomalacia or subglottic pathology.',explanation:'PRS may involve multilevel obstruction. MDO advances the tongue base but will not correct a separate lower-airway lesion.'},
    { id:'prs-q06',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'sleep-assessment',weakPointTags:['polysomnography'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which investigation objectively assesses sleep-related obstructive events and oxygenation?',options:['Pure-tone audiogram','Polysomnography','Panoramic dental radiograph','Echocardiography alone','Serum calcium'],correctIndex:1,answer:'Polysomnography.',explanation:'Polysomnography quantifies obstructive sleep apnoea and associated oxygenation abnormalities.'},
    { id:'prs-q07',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'feeding',weakPointTags:['feeding','growth'],difficulty:'core',reviewStatus:'content-inspected',prompt:'An infant with PRS has prolonged feeds, coughing and poor weight gain. What is the best next step?',options:['Ignore feeding because airway treatment will correct it','Assess swallowing and nutrition with the feeding team and provide appropriate enteral support','Proceed directly to palatoplasty','Start solid food','Discharge without follow-up'],correctIndex:1,answer:'Assess swallowing and nutrition with the feeding team and provide appropriate enteral support.',explanation:'Feeding and airway problems must be assessed in parallel. Aspiration and inadequate intake may require swallow evaluation and NG or other nutritional support.'},
    { id:'prs-q08',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'conservative-treatment',weakPointTags:['stepwise-management'],difficulty:'foundational',reviewStatus:'content-inspected',prompt:'In a stable infant with mild positional tongue-base obstruction, which initial approach may be appropriate under monitoring?',options:['Immediate tracheostomy in every case','Positioning to improve airway patency','Immediate bilateral mandibular osteotomies','Pharyngeal flap','No airway observation'],correctIndex:1,answer:'Positioning to improve airway patency.',explanation:'Selected mild cases may improve with positional management. It must be monitored and is not appropriate as sole treatment for an unstable infant.'},
    { id:'prs-q09',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30-prs',sourceTopic:'nasopharyngeal-airway',weakPointTags:['nonoperative-airway'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the main purpose of a nasopharyngeal airway in PRS?',options:['Lengthen the mandible','Bypass tongue-base obstruction and facilitate airflow','Correct the cleft palate','Prevent dental eruption','Treat tracheomalacia'],correctIndex:1,answer:'Bypass tongue-base obstruction and facilitate airflow.',explanation:'A nasopharyngeal airway can provide a temporary airway route past the tongue base. It does not correct mandibular hypoplasia or lower-airway disease.'},
    { id:'prs-q10',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'tongue-lip-adhesion',weakPointTags:['surgical-options'],difficulty:'core',reviewStatus:'content-inspected',prompt:'What is the principal mechanism of tongue–lip adhesion?',options:['Increase mandibular length','Advance and secure the tongue anteriorly','Widen the nasal airway','Repair the soft palate','Correct subglottic stenosis'],correctIndex:1,answer:'Advance and secure the tongue anteriorly.',explanation:'TLA reduces posterior tongue displacement. It does not lengthen the mandible and cannot treat obstruction at another airway level.'},
    { id:'prs-q11',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'mandibular-distraction',weakPointTags:['MDO-principles'],difficulty:'core',reviewStatus:'content-inspected',prompt:'How does mandibular distraction improve airway patency in PRS?',options:['It reduces tongue volume','It advances the mandible and tongue base anteriorly','It directly repairs tracheomalacia','It closes the cleft palate','It enlarges the adenoids'],correctIndex:1,answer:'It advances the mandible and tongue base anteriorly.',explanation:'Gradual mandibular lengthening advances the tongue base and can enlarge the retroglossal airway.'},
    { id:'prs-q12',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'MDO-safety',weakPointTags:['tooth-buds','nerve-injury'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'Which structures are particularly important to protect during mandibular distraction planning in an infant?',options:['Optic nerve and facial artery','Developing tooth buds and inferior alveolar nerve','Greater palatine artery and nasolacrimal duct','Recurrent laryngeal nerve and thyroid gland','Parotid duct and lacrimal sac'],correctIndex:1,answer:'Developing tooth buds and inferior alveolar nerve.',explanation:'Osteotomy and device placement must account for developing tooth buds and the inferior alveolar neurovascular bundle; facial nerve branches are also at risk.'},
    { id:'prs-q13',type:'single-best-answer',sourceId:'oral-board-case-review-case18',sourceTopic:'persistent-obstruction',weakPointTags:['troubleshooting','multilevel-obstruction'],difficulty:'advanced',reviewStatus:'content-inspected',prompt:'An infant remains desaturated after technically adequate MDO. What is the most important next consideration?',options:['Assume the mandible needs unlimited further advancement','Assess for another level of airway obstruction','Perform palatoplasty immediately','Remove all airway monitoring','Diagnose isolated feeding aversion'],correctIndex:1,answer:'Assess for another level of airway obstruction.',explanation:'MDO addresses mandibular and tongue-base obstruction. Persistent symptoms require reassessment for multilevel disease, including laryngeal or tracheal pathology.'},
    { id:'prs-q14',type:'single-best-answer',sourceId:'essentials-qa-2023-ch30-prs',sourceTopic:'syndromic-associations',weakPointTags:['genetics','syndromes'],difficulty:'core',reviewStatus:'content-inspected',prompt:'A child with PRS has myopia, hearing loss and joint problems. Which associated condition should be considered?',options:['Stickler syndrome','Van der Woude syndrome only','Neurofibromatosis type 1','McCune–Albright syndrome','Peutz–Jeghers syndrome'],correctIndex:0,answer:'Stickler syndrome.',explanation:'Stickler syndrome may include PRS or cleft palate, ocular abnormalities, hearing loss and arthropathy.'},
    { id:'prs-q15',type:'single-best-answer',sourceId:'uems-2024-cleft-craniofacial',sourceTopic:'multidisciplinary-follow-up',weakPointTags:['MDT','long-term-follow-up'],difficulty:'core',reviewStatus:'content-inspected',prompt:'Which follow-up plan is most appropriate after airway treatment for PRS?',options:['Airway review only until discharge','Longitudinal airway, sleep, feeding, growth, dental/occlusal, speech and hearing review','No further review if oxygen saturation normalises once','Dental review only','Delay all review until adulthood'],correctIndex:1,answer:'Longitudinal airway, sleep, feeding, growth, dental/occlusal, speech and hearing review.',explanation:'PRS affects several developing functions. Multidisciplinary follow-up is required as the child grows and airway, feeding, dentition and speech evolve.'}
  ],
  version: '1.0.0',
};