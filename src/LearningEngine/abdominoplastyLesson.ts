import type { PlasticSurgeryLesson, LessonSection, LessonQuestion } from './lessonSchema';

const section = (id:string,title:string,kind:LessonSection['kind'],content:string,bullets:string[],question:string,expectedAnswer:string,explanation:string):LessonSection => ({
  id,title,kind,estimatedMinutes:3,content,bullets,checkpoint:{question,expectedAnswer,explanation}
});
const question = (id:string,prompt:string,options:string[],correctIndex:number,answer:string,explanation:string,tags:string[],difficulty:LessonQuestion['difficulty']='core'):LessonQuestion => ({
  id,type:'single-best-answer',prompt,options,correctIndex,answer,explanation,weakPointTags:tags,difficulty,reviewStatus:'content-inspected',sourceId:'abdominoplasty-knowledge'
});

export const abdominoplastyLesson: PlasticSurgeryLesson = {
  id:'abdominoplasty',
  topic:'Abdominoplasty',
  world:'Aesthetic Surgery',
  version:'0.1.0',
  summary:'Assess abdominal skin, fat and musculofascial deformity; select an operation that matches the distribution of excess; preserve flap and umbilical perfusion; manage abdominal wall laxity and reduce wound, thromboembolic and systemic complications.',
  objectives:[
    'Describe abdominal wall fascial layers, muscle groups, vascular zones, sensory nerves and umbilical blood supply',
    'Assess skin and fat excess, musculofascial laxity, rectus diastasis, hernias, scars and adjacent body regions',
    'Identify absolute and relative contraindications and optimise modifiable risks',
    'Select mini, traditional, lipoabdominoplasty, high-lateral-tension, fleur-de-lis, reverse or circumferential procedures',
    'Plan markings, flap elevation, umbilical preservation, rectus plication and tension-reducing closure',
    'Explain progressive tension sutures and selective undermining principles',
    'Plan postoperative care, VTE prevention and follow-up',
    'Recognise and manage local and systemic complications'
  ],
  prerequisites:['Abdominal wall anatomy','Wound healing','Liposuction','Aesthetic patient assessment','Body contouring'],
  tags:['abdominoplasty','tummy tuck','rectus diastasis','lipoabdominoplasty','fleur-de-lis','body contouring'],
  levels:['beginner','core-resident','advanced','specialist-board'],
  estimatedMinutes:62,
  sourceReviewStatus:'inspected',
  sources:[
    {sourceId:'essentials-2022-ch120',title:'Essentials of Plastic Surgery, 3rd ed. (2022)',chapter:'Chapter 120: Abdominoplasty',pageRange:'1691–1710',mappingVerified:true,contentInspected:true},
    {sourceId:'essentials-qa-2023-ch120',title:'Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',chapter:'Chapter 120: Abdominoplasty',pageRange:'1069–1073',mappingVerified:true,contentInspected:true},
    {sourceId:'uems-2024-body-contouring',title:'UEMS European Training Requirements for PRAS, Version 2/2024',chapter:'Body Contouring, Liposuction and Fat Grafting',pageRange:'25–27',mappingVerified:true,contentInspected:true}
  ],
  uemsCompetencies:[
    'BASIC: manage wound care, necrotic wounds, wound closure and closed-suction drainage',
    'INTERMEDIATE: perform or manage different abdominoplasty patterns, correction of lax abdominal musculature, regional liposuction and scar revision including dog-ear management',
    'ADVANCED: perform or manage modified abdominoplasty in the presence of unfavourable abdominal scarring',
    'ADVANCED clinical skills: individualised planning, psychological suitability, risk-benefit analysis, counselling, consent and discussion of secondary effects and alternatives'
  ],
  sections:[
    section('overview','Goals and scope','text','Abdominoplasty treats abdominal skin and soft-tissue excess and may address musculofascial laxity. The operation is not a single fixed technique. Selection depends on the distribution of skin and fat, skin quality, rectus diastasis, scars, patient goals and deformity in adjacent regions.',[
      'Define whether excess is infraumbilical, supraumbilical, vertical, horizontal or circumferential.',
      'Assess the abdominal wall as well as the overlying skin and fat.',
      'Choose the least extensive operation that can safely address the deformity.'
    ],'Why is procedure selection central to safe abdominoplasty?','Different patterns of excess and tissue quality require different operations; an unsuitable technique can increase morbidity or leave the main deformity untreated.','The operative plan must follow the examination and the patient’s goals.'),
    section('fat-layers','Abdominal fat layers and superficial fascia','anatomy','The abdominal subcutaneous tissue has superficial and deep fat layers separated by the superficial fascial system. The superficial layer is thicker, denser and has a stronger blood supply. The deeper layer has a distinct vascular supply and is more suitable for selective thinning when required.',[
      'Preserve the superficial fat layer to protect overlying skin perfusion.',
      'Deep subscarpal fat can be selectively excised when flap thinning is needed.',
      'Avoid indiscriminate thinning of the flap.'
    ],'If flap thinning is required, which fat layer is safer to remove?','The deeper subscarpal fat layer, while preserving the superficial fat layer.','The superficial layer contributes importantly to skin vascularity.'),
    section('musculofascial-anatomy','Anterior abdominal wall anatomy','anatomy','The paired abdominal muscle groups are rectus abdominis, external oblique, internal oblique and transversus abdominis. The aponeuroses form the rectus sheaths and meet in the midline at the linea alba. Above the arcuate line, anterior and posterior rectus sheaths are present; below it, the posterior rectus sheath is absent.',[
      'Locate the linea alba and rectus muscles before planning plication.',
      'The arcuate line is approximately halfway between the umbilicus and pubic symphysis.',
      'Below the arcuate line, the aponeuroses of all three flat abdominal muscles pass anterior to the rectus muscle. Posteriorly, only the transversalis fascia remains; this is why there is no true posterior rectus sheath in this region.'
    ],'What changes in the rectus sheath below the arcuate line?','The posterior rectus sheath is absent; the aponeurotic layers contribute to the anterior sheath.','This matters when assessing the abdominal wall and performing fascial repair.'),
    section('vascular-zones','Huger vascular zones','anatomy','Huger divided abdominal wall blood supply into three zones. Zone I lies centrally between the lateral borders of the rectus sheaths and is supplied mainly by superior and inferior epigastric systems. Zone II is the lower abdominal region supplied by circumflex iliac and external pudendal vessels. Zone III is lateral and superior to zone II and receives intercostal, subcostal and lumbar contributions.',[
      'Traditional flap elevation divides important central perforators from zone I.',
      'After elevation, the flap relies more on its remaining superolateral and lateral supply.',
      'Prior scars can interrupt the vascular territories on which the flap depends.'
    ],'Which vascular territory is particularly important to the elevated traditional abdominoplasty flap?','The remaining superolateral and lateral supply, corresponding principally to zone III.','Central perforators from zone I are divided during traditional flap elevation.'),
    section('nerves-umbilicus','Sensory nerves and umbilical blood supply','anatomy','Abdominal sensation is supplied by intercostal nerves T7–T12. Lateral cutaneous branches travel superficially, while anterior branches reach the rectus sheath and pass toward the overlying skin. The umbilicus receives supply from the subdermal plexus, deep inferior epigastric perforators, ligamentum teres and median umbilical ligament.',[
      'Preserve lateral sensory branches where possible.',
      'The lateral femoral cutaneous nerve emerges close to the ASIS; leave a protective layer of fat over the ASIS.',
      'Preserve a small cuff of fat around the umbilical stalk to reduce vascular compromise.'
    ],'Which nerve is at risk near the ASIS during lateral dissection?','The lateral femoral cutaneous nerve.','Injury may cause pain, numbness and dysesthesia over the lateral thigh.'),
    section('aesthetic-goals','Aesthetic assessment and umbilical design','clinical-application','Aesthetic goals include a low, symmetrical incision, a natural umbilical appearance, a scaphoid abdominal contour, a smooth transition at the incision and an appropriate mons pubis contour. A pleasing umbilicus has superior hooding, inferior retraction, a round or ellipsoid shape and a shallow appearance.',[
      'Plan the scar with the patient’s usual underwear or swimwear in mind.',
      'Discuss that the umbilicus is not exactly midline in most people.',
      'Assess the mons pubis and lateral waist rather than focusing only on the central abdomen.'
    ],'Name two features of an aesthetically pleasing umbilicus.','Superior hooding and inferior retraction; it should also be shallow and round or ellipsoid.','Umbilical shape and position are important parts of the overall result.'),
    section('indications-selection','Indications and procedure selection','comparison','Technique selection is based on examination and patient expectations. Liposuction is suited to mild fat excess without skin excess and with good tone. Mini-abdominoplasty addresses isolated infraumbilical skin and fat excess. Traditional abdominoplasty addresses significant skin and fat excess beyond the infraumbilical region, often with diastasis. Circumferential, high-lateral-tension, fleur-de-lis and reverse procedures address other distributions.',[
      'Match the procedure to the direction and location of excess.',
      'Mini-abdominoplasty is not a substitute for treating substantial supraumbilical or circumferential laxity.',
      'Massive-weight-loss patients often need circumferential or staged procedures.'
    ],'Which pattern is most suited to mini-abdominoplasty?','Predominantly isolated infraumbilical skin and fat excess.','A mini procedure is not designed to correct broad supraumbilical or circumferential excess.'),
    section('contraindications','Contraindications and risk factors','pitfall','Significant health risk, unrealistic goals and body dysmorphic disorder are primary contraindications. Relative concerns include upper abdominal scars, severe comorbidity, morbid obesity, smoking, future pregnancy, previous thromboembolism, hypertrophic or keloid scar tendency and major adjacent deformity. Subcostal scars are particularly concerning because they interrupt superolateral flap blood supply.',[
      'Do not undermine the abdominal skin flap beneath a subcostal scar.',
      'Assess intra-abdominal pressure and abdominal wall contour; increased pressure can contribute to serious postoperative problems.',
      'Explain limitations and alternatives when scar-related perfusion risk is high.'
    ],'Why are subcostal scars particularly concerning in standard abdominoplasty?','They interrupt superolateral blood supply relied upon by the elevated abdominal flap.','Extensive undermining beneath such a scar can create a high risk of wound and flap complications.'),
    section('preoperative-history','Preoperative history and optimisation','algorithm','Take a detailed history of previous abdominal surgery, caesarean delivery, pregnancy, weight change and stability, prior abdominal liposuction, thromboembolic risk, smoking, hormone use, postoperative nausea and vomiting, cardiopulmonary disease, sleep apnoea, gastrointestinal symptoms and future pregnancy plans. Active smoking should be addressed before surgery.',[
      'Document weight stability and exercise routine.',
      'Assess smoking honestly; nicotine testing may be considered in selected cases.',
      'Discuss future pregnancy and the effect of weight fluctuation on the result.'
    ],'A patient discloses ongoing smoking shortly before elective abdominoplasty. What is the safest response?','Reassess and postpone elective surgery until smoking cessation is achieved and risk is appropriately optimised.','Smoking adds perfusion and wound-healing risk to an operation that already stresses abdominal wall blood supply.'),
    section('physical-examination','Physical examination and special tests','algorithm','Examine the patient standing, sitting and supine. Map vertical and horizontal skin excess and adjacent deformities. Assess musculofascial laxity, rectus diastasis, ventral, umbilical, incisional, epigastric and inguinal hernias, scars, rashes and skin quality. The diver’s test is performed by asking the standing patient to flex at the waist; worsening lower abdominal fullness indicates significant laxity. The pinch test and palpation of a tensed abdominal wall help assess laxity and diastasis.',[
      'Examine in more than one position; a single position may underestimate skin excess.',
      'A positive diver’s test suggests musculofascial laxity.',
      'If hernia is uncertain, CT may be indicated; preoperative diagnosis helps avoid bowel injury.'
    ],'What does a positive diver’s test indicate?','Significant abdominal wall musculofascial laxity, shown by worsening lower abdominal fullness on forward flexion.','The test evaluates the contribution of the abdominal wall rather than isolated fat excess.'),
    section('scar-assessment','Scar and hernia assessment','clinical-application','Scars alter abdominal wall perfusion and flap mobility. Upper midline scars may limit inferior flap advancement and sometimes require release. Subcostal scars interrupt superolateral supply and are associated with particularly high risk. Examine for incisional, epigastric, periumbilical, umbilical and inguinal hernias; CT is appropriate when the diagnosis is uncertain.',[
      'Do not undermine beneath a subcostal scar.',
      'Coordinate hernia repair with an appropriate colleague when needed.',
      'Document scars and hernias before finalising the operative plan.'
    ],'When should CT be considered before abdominoplasty?','When clinical assessment leaves uncertainty about a suspected abdominal wall hernia.','Knowing the hernia location can prevent bowel injury and help coordinate repair.'),
    section('consent','Informed consent and expectation management','key-points','Discuss the lower transverse scar, circumumbilical scar and possible vertical midline scar, as well as dog-ears, wound-healing problems, seroma, umbilical loss or malposition, revision surgery and postoperative care. Striae below the umbilicus may be removed; striae above it remain and may become more prominent. Adjacent hip, flank or thigh fat may become more noticeable after central abdominal correction.',[
      'Explain scar length and location before surgery.',
      'Warn that a patient may not stand fully erect for several days.',
      'Discuss at least two weeks away from work and at least six weeks without strenuous exercise or lifting, as described in the chapter.'
    ],'Which striae are likely to be removed by a standard abdominoplasty?','Those located below the umbilicus; upper abdominal striae remain and may look more prominent.','This is an important expectation to discuss before surgery.'),
    section('marking','Traditional abdominoplasty: markings','algorithm','Mark with the patient standing. Identify the pubic bone and ASIS, plan a low transverse incision at pubic level, extend laterally below the ASIS and assess lateral folds. Leave an appropriate distance from the vulval commissure to avoid postoperative deformity. Use a pinch test to estimate safe skin resection and mark areas for concomitant liposuction.',[
      'Plan the scar low and symmetrical.',
      'Use the patient’s preferred underwear as a guide.',
      'Mark liposuction areas before infiltration and positioning.'
    ],'Which landmarks guide the initial traditional abdominoplasty marking?','The pubic bone and both anterior superior iliac spines.','These landmarks help position the low transverse incision and its lateral extent.'),
    section('traditional-technique','Traditional abdominoplasty: flap elevation','algorithm','The umbilicus is incised circumferentially and separated down to the rectus sheath, leaving a small cuff of fat around its stalk. The lower incision is opened through Scarpa’s fascia. Elevate skin and fat in the loose areolar plane toward the costal margins and xiphoid, with limited central undermining where appropriate. Preserve periumbilical perforators and leave fat over the ASIS.',[
      'Avoid skeletonising the umbilical stalk.',
      'Preserve the lateral femoral cutaneous nerve near the ASIS.',
      'Recognise periumbilical perforators as a warning to proceed carefully.'
    ],'Why should a small cuff of fat remain around the umbilical stalk?','To protect its vascularity and reduce the risk of umbilical necrosis.','The subdermal supply is divided, so preservation of the remaining supply is important.'),
    section('rectus-plication','Rectus diastasis and fascial plication','clinical-application','After flap elevation, repair identified rectus diastasis or hernia as planned. Plication is performed with permanent or long-acting resorbable suture. The described technique marks an elliptical area and imbricates the rectus sheath with interrupted sutures, reinforced from xiphoid to umbilicus and umbilicus to pubis. Begin plication at the xiphoid to avoid a residual epigastric bulge.',[
      'Assess for hernia before plication.',
      'Use permanent or long-acting resorbable suture.',
      'Start at the xiphoid and continue toward the pubis.'
    ],'Why should rectus plication begin at the xiphoid?','Failure to start there can leave a postoperative epigastric bulge.','The upper abdomen must be included in the plication plan.'),
    section('progressive-tension','Progressive tension sutures','clinical-application','Progressive tension sutures secure the advancing flap to the abdominal wall in a staged fashion. They distribute tension away from the incision and close dead space. This can reduce seroma and haematoma formation and reduce wound-edge tension, necrosis and hypertrophic scarring. They may be used in several abdominoplasty variants and other body-contouring procedures.',[
      'Advance the flap and place sutures progressively rather than relying only on the final skin closure.',
      'Dead-space reduction is a central mechanism.',
      'They may reduce or sometimes obviate the need for drains, depending on the case.'
    ],'How do progressive tension sutures reduce seroma risk?','They fix the flap to the underlying abdominal wall and eliminate dead space.','Less dead space means less space for fluid to accumulate.'),
    section('lipoabdominoplasty','Lipoabdominoplasty and selective undermining','comparison','Lipoabdominoplasty combines regional liposuction with abdominoplasty. The described approach uses superwet infiltration, preserves a thin layer of fat and lymphatics, limits flap undermining to the central area needed for plication and preserves lateral rectus perforators. Selective undermining aims to preserve blood supply, nerves and lymphatics while allowing contouring.',[
      'Usually avoid liposuction of the upper midline in the described technique.',
      'Preserve a thin fat layer to protect lymphatic supply.',
      'Use selective central undermining and preserve lateral rectus perforators.'
    ],'What is the key dissection principle in lipoabdominoplasty?','Selective, limited undermining while preserving perforators and lymphatic-bearing tissue.','This is the central safety principle of the described lipoabdominoplasty approach.'),
    section('variants','Mini, high-lateral-tension, fleur-de-lis and reverse techniques','comparison','Mini-abdominoplasty treats isolated infraumbilical skin and fat excess; the umbilicus remains attached to the flap and may move inferiorly. High-lateral-tension abdominoplasty treats vertical infraumbilical and horizontal epigastric laxity with more lateral resection and an oblique pull. Fleur-de-lis removes both horizontal and vertical excess but creates a visible vertical midline scar. Reverse abdominoplasty removes upper abdominal excess through an incision near the inframammary fold.',[
      'Fleur-de-lis addresses both horizontal and vertical excess.',
      'High-lateral-tension uses a longer, higher scar and more lateral resection.',
      'Reverse abdominoplasty is mainly for residual or isolated upper abdominal excess.'
    ],'Which technique addresses both horizontal and vertical abdominal skin excess?','Fleur-de-lis abdominoplasty.','The vertical midline excision complements the transverse lower abdominal excision.'),
    section('postoperative-care','Postoperative care and follow-up','algorithm','Early ambulation is mandatory. Encourage breathing exercises and incentive spirometry. Patients are kept in a flexed position with approximately 30 degrees of hip flexion for two to three weeks to reduce tension. If drains are used, the chapter describes removal after output is below 20 mL in two consecutive 24-hour periods. Assess for seroma, bowel function, wound problems and respiratory symptoms.',[
      'Avoid strenuous activity for at least six weeks; longer after plication or hernia repair as described.',
      'Use stool softeners when needed to reduce straining, particularly after plication or hernia repair.',
      'Take new shortness of breath seriously; assess urgently for VTE.'
    ],'What is the rationale for maintaining hip flexion after surgery?','It reduces tension on the abdominal closure and supports tension-free healing.','The described flexed position is maintained for approximately two to three weeks.'),
    section('complications','Complications and their management','complications','Local complications include haematoma, seroma, infection, fat necrosis, wound dehiscence, paresthesia and persistent numbness. Systemic complications include DVT/PE, respiratory compromise, abdominal compartment syndrome and systemic infection. Minor wound separation may be self-limiting; major dehiscence may reflect excessive tension or marginal necrosis. Investigate and manage complications according to severity and the patient’s physiological state.',[
      'Seroma: assess clinically and use aspiration or drainage when indicated.',
      'Wound necrosis or major dehiscence: assess perfusion, tension and infection; provide appropriate wound care and debridement when needed.',
      'Dyspnoea or chest symptoms: urgent assessment for PE; do not dismiss as routine postoperative discomfort.'
    ],'A patient reports new shortness of breath after abdominoplasty. What is the priority?','Urgent assessment for venous thromboembolism and pulmonary embolism.','Respiratory symptoms may indicate a life-threatening complication.'),
    section('exam-synthesis','EBOPRAS oral presentation','recall','Present abdominoplasty in a structured order: patient selection and goals; history and risk optimisation; examination in several positions; skin, fat and musculofascial findings; hernias and scars; procedure selection; markings and flap-perfusion strategy; plication and closure; postoperative care; and complications. State why the chosen technique matches the deformity and how you will protect the flap and reduce VTE risk.',[
      'Do not start with the operation before explaining the deformity.',
      'Mention hernia assessment, subcostal scars, umbilical perfusion and the lateral femoral cutaneous nerve.',
      'Explain the reason for the chosen procedure and the limitations of the result.'
    ],'Give the core sequence of an oral answer for an abdominoplasty candidate.','Selection and risk assessment; focused examination; procedure choice; safe operative plan; postoperative care; complications and consent.','A structured answer demonstrates clinical reasoning rather than listing techniques.')
  ],
  knowledgeCheck:[
    question('abdo-q1','Which fat layer should be preferentially preserved to protect the overlying skin during flap thinning?',['Deep subscarpal fat','Superficial fat layer','Preperitoneal fat','Rectus sheath fat','All fat layers should be removed'],1,'The superficial fat layer.','It has a stronger blood supply and contributes to perfusion of the overlying skin.',['anatomy','flap-perfusion']),
    question('abdo-q2','What is absent below the arcuate line?',['Anterior rectus sheath','Linea alba','Posterior rectus sheath','External oblique aponeurosis','Rectus abdominis'],2,'The posterior rectus sheath.','Below the arcuate line, the aponeuroses of the external oblique, internal oblique and transversus abdominis all pass anterior to rectus. The posterior surface is covered only by transversalis fascia, so there is no posterior rectus sheath in this region.',['anatomy']),
    question('abdo-q3','Which vascular zone is most relevant to the remaining lateral supply of the elevated traditional flap?',['Zone I','Zone II only','Zone III','Umbilical zone','No vascular zones apply'],2,'Zone III.','Zone III receives intercostal, subcostal and lumbar contributions and provides important lateral/superolateral supply after central perforators are divided.',['vascularity']),
    question('abdo-q4','Which nerve is vulnerable near the ASIS during lateral dissection?',['Ilioinguinal nerve','Genitofemoral nerve','Lateral femoral cutaneous nerve','Obturator nerve','Femoral branch of pudendal nerve'],2,'Lateral femoral cutaneous nerve.','It emerges close to the ASIS; leave a protective fat layer over this region.',['nerve-injury']),
    question('abdo-q5','Which feature is characteristic of a pleasing umbilicus?',['Deep circular crater without hooding','Superior hooding with inferior retraction','A wide horizontal slit','Marked lateral displacement','Complete absence of a shallow contour'],1,'Superior hooding with inferior retraction.','A shallow round or ellipsoid umbilicus with superior hooding and inferior retraction is described.',['umbilicus']),
    question('abdo-q6','A patient has isolated infraumbilical skin and fat excess with good skin tone. Which operation best matches this pattern?',['Reverse abdominoplasty','Fleur-de-lis abdominoplasty','Mini-abdominoplasty','Circumferential abdominoplasty','High-lateral-tension abdominoplasty'],2,'Mini-abdominoplasty.','It is indicated for predominantly isolated infraumbilical skin and fat excess.',['procedure-selection']),
    question('abdo-q7','Which finding is a primary contraindication to abdominoplasty?',['Mild infraumbilical striae','Unrealistic surgical goals with body dysmorphic disorder','Previous uncomplicated caesarean section','Mild flank fullness','Stable weight'],1,'Unrealistic surgical goals with body dysmorphic disorder.','Significant health risk, unrealistic goals and body dysmorphic disorder are primary contraindications.',['patient-selection']),
    question('abdo-q8','Why are subcostal scars particularly concerning?',['They prevent rectus plication','They interrupt superolateral flap blood supply','They always indicate an incisional hernia','They increase umbilical height','They prevent all liposuction'],1,'They interrupt superolateral flap blood supply.','The elevated flap relies on remaining superolateral supply; undermining beneath a subcostal scar is unsafe.',['scars','flap-perfusion']),
    question('abdo-q9','What does a positive diver’s test suggest?',['Isolated fat excess','Significant musculofascial laxity','Umbilical hernia in every case','Poor skin elasticity only','Lateral femoral cutaneous nerve injury'],1,'Significant musculofascial laxity.','Worsening lower abdominal fullness on forward flexion indicates abdominal wall laxity.',['examination']),
    question('abdo-q10','When should CT be considered in preoperative assessment?',['For every patient','When hernia diagnosis is uncertain','Only to measure skin thickness','Only after surgery','To assess striae'],1,'When hernia diagnosis is uncertain.','Preoperative recognition of hernia helps avoid bowel injury and supports coordinated repair.',['hernia']),
    question('abdo-q11','Which striae may be removed by standard abdominoplasty?',['All striae on the abdomen','Only supraumbilical striae','Infraumbilical striae','Striae on the flanks only','None can be removed'],2,'Infraumbilical striae.','Striae below the umbilicus may be excised; those above remain and may become more prominent.',['consent']),
    question('abdo-q12','Which landmarks guide initial traditional abdominoplasty markings?',['Xiphoid and costal margins','Pubic bone and ASIS','Umbilicus and greater trochanters only','Iliac crest and patella','Linea alba and umbilicus only'],1,'Pubic bone and ASIS.','These landmarks guide the low transverse incision and its lateral extent.',['marking']),
    question('abdo-q13','Why leave a small cuff of fat around the umbilical stalk?',['To increase skin laxity','To protect vascularity and reduce necrosis','To prevent rectus diastasis','To avoid plication','To shorten the scar'],1,'To protect vascularity and reduce necrosis.','The umbilical stalk must retain its surrounding soft-tissue and vascular connections. Leaving a small cuff avoids excessive skeletonisation, which can impair perfusion and lead to umbilical ischaemia or necrosis.',['umbilicus','flap-perfusion']),
    question('abdo-q14','Which suture is recommended for rectus plication in the described technique?',['Rapidly absorbable only','Permanent or long-acting resorbable','No suture is needed','Metal staples','Non-absorbable skin suture only'],1,'Permanent or long-acting resorbable suture.','Rectus plication places the medial rectus sheaths under tension to correct diastasis. Permanent or long-acting absorbable suture provides support while the repair heals and helps maintain the midline approximation.',['rectus-plication']),
    question('abdo-q15','What is a key benefit of progressive tension sutures?',['Increase dead space','Increase tension at the incision','Reduce dead space and fluid collection','Replace all VTE prophylaxis','Prevent all nerve injury'],2,'Reduce dead space and fluid collection.','They secure the flap to the abdominal wall and reduce seroma and haematoma risk.',['closure','seroma']),
    question('abdo-q16','What is the key safety principle of lipoabdominoplasty?',['Wide undermining in all directions','Selective undermining with preservation of perforators and lymphatics','Complete removal of superficial fat','Routine sacrifice of lateral perforators','Avoid all liposuction'],1,'Selective undermining with preservation of perforators and lymphatics.','This preserves vascular and lymphatic structures while permitting contouring.',['lipoabdominoplasty']),
    question('abdo-q17','Which technique addresses both horizontal and vertical abdominal skin excess?',['Mini-abdominoplasty','Reverse abdominoplasty','Fleur-de-lis abdominoplasty','Liposuction alone','Endoscopic plication alone'],2,'Fleur-de-lis abdominoplasty.','It combines transverse lower abdominal excision with a vertical midline excision.',['procedure-selection']),
    question('abdo-q18','What is mandatory in the immediate postoperative period?',['Strict bed rest','Early ambulation','Avoid breathing exercises','Keep hips extended','Remove all drains immediately'],1,'Early ambulation.','It is mandatory and contributes to pulmonary and thromboembolic risk reduction.',['postoperative-care','vte']),
    question('abdo-q19','A patient develops increasing abdominal swelling and a fluctuant collection after surgery. Which complication should be considered?',['Seroma','Meralgia paraesthetica','Rectus denervation','Umbilical malposition','Hypertrophic scar'],0,'Seroma.','Seroma is a recognised local complication; assess the collection and manage with aspiration or drainage when indicated.',['complications','seroma']),
    question('abdo-q20','A patient develops new dyspnoea after abdominoplasty. What is the priority?',['Routine review in one week','Reassure that this is expected','Urgent assessment for DVT/PE','Remove the binder and discharge','Treat only with oral analgesia'],2,'Urgent assessment for DVT/PE.','Shortness of breath after surgery may indicate pulmonary embolism and requires urgent evaluation.',['vte','pulmonary-embolism'],'board')
  ],
  caseLinks:[],
  oralChallenge:'A 42-year-old patient requests abdominal contouring after pregnancy. She has infraumbilical and supraumbilical skin excess, rectus diastasis, flank fullness, a previous subcostal scar and active smoking. Present your structured assessment, identify the safety concerns, decide whether surgery should proceed, compare suitable procedures, explain the flap-perfusion strategy, and discuss consent, postoperative care and complications.',
  lastReviewed:'2026-12-04'
};
