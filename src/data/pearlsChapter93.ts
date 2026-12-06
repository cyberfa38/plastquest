import type { Flashcard } from './flashcards';

type PearlsCard = Flashcard & {
  sourceTitle: string;
  sourceChapter: number;
  sourcePages: string;
  sourceEdition: string;
  sourceReviewStatus: 'source-extracted' | 'clinically-validated';
};

type Row = {
  id: string;
  lessonId: string;
  topic: string;
  world: string;
  sectionId: string;
  sectionTitle: string;
  q: string;
  a: string;
  e: string;
  p: string;
};

const rows: Row[] = [

  {
    id: 'combined-neck-contour-treatment',
    lessonId: 'face-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'neck-midface-rejuvenation',
    sectionTitle: 'Neck and midface rejuvenation',
    q: 'How may an obtuse cervicomental angle with fat pads, platysmal bands and loose skin be treated?',
    a: 'Cervical fat removal combined with platysmaplasty and appropriate skin redraping.',
    e: 'The source highlights fat removal and platysmaplasty. Tailor the operation to skin quality, deep and superficial fat, digastric or submandibular prominence and platysmal laxity.',
    p: '889',
  },

  {
    id: 'chin-implant-bone-resorption-salvage',
    lessonId: 'genioplasty',
    topic: "Aesthetic High Yield",
    world: "Aesthetic Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'How may chin-implant-related bone resorption with asymmetry be managed?',
    a: 'Remove the implant, address the bony defect and consider bone grafting with sliding genioplasty.',
    e: 'Define the extent of erosion and the underlying skeletal deficiency with examination and imaging. The reconstructive plan must restore contour and correct the original deformity.',
    p: '889',
  },

  {
    id: 'postbleph-asymmetric-lower-lids',
    lessonId: 'blepharoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'blepharoplasty-functional-safety',
    sectionTitle: 'Functional safety and postoperative complications',
    q: 'How should lower-lid asymmetry after blepharoplasty initially be managed?',
    a: 'Use conservative measures first, such as taping or Frost sutures; consider surgery if malposition persists.',
    e: 'Exclude exposure and corneal risk. Persistent cases may require lateral tarsal strip, canthal revision or selected posterior lamellar procedures based on the deformity.',
    p: '885',
  },

  {
    id: 'ptosis-classification',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'What are the four broad aetiological classes of blepharoptosis?',
    a: 'Aponeurotic, myogenic, neurogenic and mechanical.',
    e: 'Classify the cause before selecting surgery. Document MRD1, levator excursion, ocular surface status, pupils, motility and associated neurological signs.',
    p: '884',
  },

  {
    id: 'genioplasty-mentalis-repair-lower-incisor-show',
    lessonId: 'genioplasty',
    topic: "Aesthetic High Yield",
    world: "Aesthetic Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'What can cause increased lower-incisor show after genioplasty?',
    a: 'Inadequate mentalis muscle reapproximation, allowing the lower lip to descend during healing.',
    e: 'Preserve and repair the mentalis accurately during exposure and closure. Assess lower-lip position, chin contour and oral competence postoperatively.',
    p: '889',
  },

  {
    id: 'postbleph-lower-lid-retraction-mechanism',
    lessonId: 'blepharoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'blepharoplasty-functional-safety',
    sectionTitle: 'Functional safety and postoperative complications',
    q: 'What can cause lower-lid retraction after blepharoplasty without frank ectropion?',
    a: 'Cicatricial adhesion between the orbital septum and capsulopalpebral fascia, canthal laxity or midface descent.',
    e: 'Distinguish retraction from eversion. Assess anterior and posterior lamellar shortage, canthal support and midface position before planning release or reconstruction.',
    p: '884',
  },

  {
    id: 'inverted-v-deformity',
    lessonId: 'rhinoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'What causes an inverted-V deformity after rhinoplasty, and what may correct it?',
    a: 'Upper lateral cartilage collapse or separation from the nasal bones; spreader grafts can restore middle-vault support.',
    e: 'Assess the internal nasal valve and dorsal aesthetic lines. The operative plan depends on whether the problem is structural collapse, scar contracture or a combination.',
    p: '880',
  },

  {
    id: 'aponeurotic-ptosis-clinical-signs',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-assessment-mechanisms',
    sectionTitle: 'Ptosis assessment and mechanisms',
    q: 'What clinical findings suggest levator aponeurosis dehiscence?',
    a: 'Ptosis with good levator function, a high or attenuated lid crease and thinning of upper-lid skin.',
    e: 'The levator muscle may function well despite its disinserted or attenuated aponeurosis. Levator advancement is a common corrective approach when the diagnosis is confirmed.',
    p: '885–886',
  },

  {
    id: 'recurrent-prominent-ear-suture-failure',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'otoplasty-complications-and-revision',
    sectionTitle: 'Complications, recurrence and revision',
    q: 'What is a common cause of recurrent ear prominence months after otoplasty?',
    a: 'Failure or loss of the sutures maintaining the antihelical fold.',
    e: 'Assess whether recurrence is due to suture failure, cartilage memory, inadequate conchal correction or an unaddressed lobule before planning revision.',
    p: '883',
  },

  {
    id: 'constricted-ear-correction',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'congenital-auricular-deformities',
    sectionTitle: 'Congenital auricular deformities',
    q: 'What is the basic corrective principle for a constricted ear?',
    a: 'Release the helical-scaphal constriction and reposition or advance the released helical cartilage.',
    e: 'The operation depends on severity and the deficient tissue components. More severe deformities may need cartilage grafting and skin coverage rather than simple setback.',
    p: '881',
  },

  {
    id: 'anterior-platysmal-band-management',
    lessonId: 'face-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'neck-midface-rejuvenation',
    sectionTitle: 'Neck and midface rejuvenation',
    q: 'What is the basic operative treatment for a prominent anterior platysmal band?',
    a: 'Midline platysmaplasty with plication of the medial platysma edges.',
    e: 'Assess the platysma, submental fat, skin excess and cervicomental angle. The procedure should address the actual anatomical contributors rather than relying on liposuction alone.',
    p: '890',
  },

  {
    id: 'postbleph-lagophthalmos-management',
    lessonId: 'blepharoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'blepharoplasty-functional-safety',
    sectionTitle: 'Functional safety and postoperative complications',
    q: 'What is the immediate supportive treatment for persistent lagophthalmos after blepharoplasty?',
    a: 'Frequent ocular lubrication and corneal surface protection.',
    e: 'Check for exposure keratopathy and the cause of incomplete closure. Urgent ophthalmic review is needed if the cornea is threatened; definitive correction depends on the cause and severity.',
    p: '886',
  },

  {
    id: 'stahl-ear-correction',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'congenital-auricular-deformities',
    sectionTitle: 'Congenital auricular deformities',
    q: 'What is the operative principle for correcting Stahl ear?',
    a: 'Reposition or reshape the prominent third crus to restore a normal antihelical contour.',
    e: 'Define the abnormal cartilage fold before choosing cartilage weakening, sutures or a combination. Avoid flattening the normal antihelix.',
    p: '881–882',
  },

  {
    id: 'lower-lid-scleral-show-canthopexy',
    lessonId: 'blepharoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'blepharoplasty-functional-safety',
    sectionTitle: 'Functional safety and postoperative complications',
    q: 'What may be considered for lower-lid skin laxity with 2 mm of bilateral scleral show?',
    a: 'Lower-lid blepharoplasty with lateral canthal support, such as canthopexy, in a suitable patient.',
    e: 'Confirm the cause of scleral show and assess lid tone, globe prominence, dry eye and canthal tendon laxity. Avoid skin over-resection and choose support according to the degree of laxity.',
    p: '884',
  },

  {
    id: 'ptotic-lacrimal-gland-browlift',
    lessonId: 'brow-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'brow-position-and-operative-selection',
    sectionTitle: 'Brow positioning and operative selection',
    q: 'What may cause fullness in the lateral orbit during brow-lift assessment, and how is it treated?',
    a: 'A ptotic lacrimal gland; reposition and suspend it rather than excising it.',
    e: 'Recognise the gland before removing apparent lateral orbital fullness. Unnecessary resection can compromise tear production and ocular surface health.',
    p: '888',
  },

  {
    id: 'chin-implant-occlusion-assessment',
    lessonId: 'genioplasty',
    topic: "Aesthetic High Yield",
    world: "Aesthetic Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'What must be assessed before planning an isolated chin implant?',
    a: 'The patient’s dental occlusion.',
    e: 'Identify mandibular skeletal discrepancy or malocclusion before treating the chin as an isolated aesthetic deficiency. Orthognathic correction may be more appropriate.',
    p: '888',
  },

  {
    id: 'paediatric-severe-ptosis-frontalis-sling',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'What operation is commonly used for severe congenital ptosis with only 2 mm levator function?',
    a: 'Frontalis suspension.',
    e: 'In children, assess visual-axis obstruction and amblyopia risk. Timing and material choice depend on age, levator function, brow function and ocular surface safety.',
    p: '884',
  },

  {
    id: 'levator-aponeurosis-advancement-scenario',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'What repair is appropriate for 3.5 mm ptosis with 10 mm levator function from aponeurotic dehiscence?',
    a: 'Levator aponeurosis advancement or resuturing.',
    e: 'Good levator excursion supports an aponeurotic repair. Confirm the diagnosis and set the lid height while checking contour, symmetry and closure.',
    p: '884',
  },

  {
    id: 'hanging-columella-correction',
    lessonId: 'rhinoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'What structures may be adjusted to correct a hanging columella?',
    a: 'The caudal septum and medial crura may be conservatively shortened or repositioned after identifying the cause.',
    e: 'Assess septal length, medial-crural position, tip support and the upper-lip relationship. Avoid a one-size-fits-all resection because excessive shortening can weaken tip support.',
    p: '877',
  },

  {
    id: 'fasanella-servat-indication',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'When is a Fasanella–Servat procedure generally considered?',
    a: 'For mild ptosis, typically less than 2 mm, with good levator function.',
    e: 'It is a posterior approach that resects Müller muscle and conjunctiva, sometimes including a small tarsal component. Select patients carefully and consider ocular surface status.',
    p: '884–886',
  },

  {
    id: 'frontalis-suspension-poor-levator',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'When is frontalis suspension considered for severe ptosis?',
    a: 'When levator function is very poor, commonly below about 4 mm, especially with substantial ptosis.',
    e: 'A brow suspension recruits frontalis to elevate the lid. Assess Bell phenomenon, corneal sensation and closure because exposure risk is important.',
    p: '884',
  },

  {
    id: 'female-brow-peak-landmark',
    lessonId: 'brow-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'brow-position-and-operative-selection',
    sectionTitle: 'Brow positioning and operative selection',
    q: 'Where does the traditional female brow peak lie in aesthetic brow-lift planning?',
    a: 'Around the lateral limbus to lateral canthal region.',
    e: 'This is a traditional reference, not a fixed rule. Assess baseline anatomy, facial identity, asymmetry and patient preference; avoid creating an overarched or surprised appearance.',
    p: '887',
  },

  {
    id: 'secondary-rhytidectomy-hairline-risk',
    lessonId: 'face-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'revision-facelift-and-scar',
    sectionTitle: 'Revision facelift and scar considerations',
    q: 'Which aesthetic problem is more likely after secondary rhytidectomy than after primary surgery?',
    a: 'Hairline distortion, including temporal hairline recession, sideburn loss and alopecia.',
    e: 'The source does not describe higher rates of haematoma, hypertrophic scarring or skin slough overall. Plan incisions around the altered hairline and previously elevated skin flaps.',
    p: '888',
  },

  {
    id: 'high-hairline-open-browlift',
    lessonId: 'brow-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'brow-position-and-operative-selection',
    sectionTitle: 'Brow positioning and operative selection',
    q: 'Which brow-lift approach may suit a patient with a high hairline and marked brow descent?',
    a: 'An open brow lift through a hairline incision.',
    e: 'Choose the approach according to hairline position, forehead height, scalp mobility, desired elevation vector and scar tolerance.',
    p: '888',
  },

  {
    id: 'jumping-genioplasty-indication',
    lessonId: 'genioplasty',
    topic: "Aesthetic High Yield",
    world: "Aesthetic Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which genioplasty may address sagittal deficiency with vertical excess in a patient with Class I occlusion?',
    a: 'A jumping genioplasty.',
    e: 'Assess occlusion, mandibular position and the direction of the chin deficiency. The choice of osteotomy must match the three-dimensional deformity.',
    p: '887',
  },

  {
    id: 'corrugator-botox-ptosis',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'Which injection site is associated with inadvertent ptosis after botulinum toxin?',
    a: 'The corrugator region, if toxin diffuses to the levator complex.',
    e: 'Use safe injection anatomy and appropriate depth and dose. New ptosis after toxin is usually temporary; assess diplopia, pupil changes or other neurological signs rather than assuming a cosmetic complication.',
    p: '884',
  },

  {
    id: 'nasal-local-flap-selection',
    lessonId: 'head-neck-nasal-reconstruction',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'Which local flaps may be considered for small lateral alar and lateral nasal-wall defects?',
    a: 'A superiorly based nasolabial flap may suit a lateral alar defect; cheek advancement may suit selected lateral-wall defects above the ala.',
    e: 'Choose by defect size, depth, lining and framework loss, adjacent tissue laxity and subunit boundaries. A skin flap alone does not replace missing lining or structural support.',
    p: '877',
  },

  {
    id: 'nasal-tip-sensory-innervation',
    lessonId: 'rhinoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'Which nerve supplies sensation to the nasal tip?',
    a: 'The external nasal branch of the anterior ethmoidal nerve, from the nasociliary division of V1.',
    e: 'The infraorbital nerve (V2) supplies much of the lower lateral nose and columella; supratrochlear and infratrochlear branches of V1 supply the upper dorsum and radix.',
    p: '879',
  },

  {
    id: 'levator-resection-moderate-ptosis',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'Which operation may be selected for moderate ptosis with 4–10 mm levator function?',
    a: 'Levator resection or advancement, tailored to the degree of ptosis and levator excursion.',
    e: 'The source describes levator resection for a 3 mm ptosis with 4–10 mm function. Use the complete examination rather than a threshold alone.',
    p: '884',
  },

  {
    id: 'osseous-genioplasty-vs-chin-implant',
    lessonId: 'genioplasty',
    topic: "Aesthetic High Yield",
    world: "Aesthetic Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which option addresses both anteroposterior and vertical bony chin deficiency?',
    a: 'Osseous genioplasty; a chin implant primarily augments the anteroposterior dimension.',
    e: 'Analyse the lower facial height, occlusion and mandibular position. An implant cannot reliably correct a true vertical skeletal deficiency.',
    p: '888',
  },

  {
    id: 'horner-ptosis-phenylephrine',
    lessonId: 'blepharoptosis',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'ptosis-operative-selection',
    sectionTitle: 'Ptosis classification and procedure selection',
    q: 'Which pharmacological test may temporarily elevate the lid in Horner-related ptosis?',
    a: 'Topical phenylephrine can stimulate Müller muscle and produce temporary lid elevation.',
    e: 'A response may help assess the contribution of Müller muscle before selected posterior ptosis procedures. Investigate the underlying Horner syndrome appropriately.',
    p: '886',
  },

  {
    id: 'blepharoplasty-dry-eye-risk-factors',
    lessonId: 'blepharoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'blepharoplasty-functional-safety',
    sectionTitle: 'Functional safety and postoperative complications',
    q: 'Which preoperative findings increase dry-eye risk after blepharoplasty?',
    a: 'Exophthalmos, scleral show, lower-lid hypotonia and maxillary hypoplasia.',
    e: 'Ask about baseline ocular symptoms and contact lens use; assess closure, tear film and lid position. Tailor skin resection and canthal support to protect the ocular surface.',
    p: '885',
  },

  {
    id: 'endoscopic-browlift-sensory-effect',
    lessonId: 'brow-lift',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'brow-position-and-operative-selection',
    sectionTitle: 'Brow positioning and operative selection',
    q: 'Which sensory adverse effect is less frequent after endoscopic than coronal brow lifting?',
    a: 'Changes in scalp sensibility.',
    e: 'The extent and pattern of sensory change still depend on dissection, nerve handling and fixation. Counsel patients about temporary or persistent numbness.',
    p: '888',
  },

  {
    id: 'thick-skin-rhinoplasty',
    lessonId: 'rhinoplasty',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'Why can thick, sebaceous nasal skin limit rhinoplasty definition?',
    a: 'It is less likely to redrape closely over the underlying framework, limiting visible tip refinement.',
    e: 'Set realistic expectations and preserve adequate structural support. Aggressive cartilage resection to compensate for a thick envelope can create weakness without producing predictable definition.',
    p: '878',
  },

  {
    id: 'auricular-hematoma-aspiration',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Aesthetic High Yield',
    world: 'Aesthetic Surgery',
    sectionId: 'otoplasty-complications-and-revision',
    sectionTitle: 'Complications, recurrence and revision',
    q: 'Why is needle aspiration alone unreliable treatment for an auricular haematoma?',
    a: 'The haematoma may reaccumulate; evacuation must be followed by secure compression or a bolster to eliminate dead space.',
    e: 'A persistent collection separates perichondrium from cartilage and risks cartilage necrosis and deformity. Reassess promptly for recurrence and infection.',
    p: '880',
  },

  {
    id: "endoscopic-augmentation-malposition",
    lessonId: "breast-augmentation",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "Compared with traditional transaxillary submuscular augmentation, what complication is reduced with endoscopic techniques?",
    a: "Implant malposition.",
    e: "Implant malposition.",
    p: "871"
  },

  {
    id: "textured-smooth-implant-comparison",
    lessonId: "breast-augmentation",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "How does the source compare textured and smooth silicone implants for rippling and capsular contracture?",
    a: "Textured implants have an increased rate of rippling; the source states that capsular contracture is slightly less frequent with textured implants.",
    e: "This comparison follows the source's true/false statements.",
    p: "877"
  },

  {
    id: "breast-ptosis-pseudoptosis-grades",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "How does the source define pseudoptosis and first- and second-degree breast ptosis?",
    a: "In pseudoptosis, the nipple remains above the inframammary fold while the breast mass descends below the NAC. In first-degree ptosis, the NAC reaches the IMF. In second-degree ptosis, the nipple is below the IMF but is not the lowest point of the breast.",
    e: "These definitions follow the source's descriptions.",
    p: "873"
  },

  {
    id: "gynecomastia-grades",
    lessonId: "gynecomastia",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Gynecomastia",
    sectionTitle: "Gynecomastia",
    q: "How does the source grade gynecomastia?",
    a: "Grade I: mild enlargement without redundant skin. Grade IIA: moderate enlargement without redundant skin. Grade IIB: moderate enlargement with skin redundancy. Grade III: marked enlargement with significant redundant skin.",
    e: "The four grades are reproduced from the source.",
    p: "875"
  },

  {
    id: "liposuction-breast-reduction-fat",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "In what type of breast composition is reduction by liposuction most useful according to the source?",
    a: "When approximately 50% of the breast is fat.",
    e: "The source gives 50% as the fat proportion.",
    p: "872"
  },

  {
    id: "lejour-reduction-principles",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "What are the key elements of the Lejour reduction mammaplasty described in the source?",
    a: "Central vertical gland excision, skin excision in one direction and an upper pedicle; the resection endpoint is more difficult to determine.",
    e: "These are the technical elements listed in the source.",
    p: "874"
  },

  {
    id: "free-nipple-graft-criteria",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "What criteria for free nipple grafting are listed in the source?",
    a: "Reduction greater than 1,500 g, nipple transposition greater than 25 cm, and a history of smoking or diabetes.",
    e: "These thresholds and risk factors are listed in the source.",
    p: "873"
  },

  {
    id: "breast-reduction-satisfaction-breastfeeding",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "What does the source identify as the greatest dissatisfaction after breast reduction, and what breastfeeding rate does it report?",
    a: "Noticeable scarring; 30% breastfeeding.",
    e: "Both points are reported in the source.",
    p: "876"
  },

  {
    id: "explant-contouring-selection",
    lessonId: "breast-aesthetic-surgery",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Implant removal and mastopexy",
    sectionTitle: "Implant removal and mastopexy",
    q: "What factors guide breast contouring after implant removal and whether it can be performed at the same operation?",
    a: "Preoperative ptosis is important because it remains after implant removal; the source gives a minimum residual breast thickness of 4 cm for same-setting contouring and implant removal.",
    e: "Preoperative ptosis remains unchanged after implant removal. The source specifies a minimum residual breast thickness of 4 cm for same-setting contouring and implant removal.",
    p: "871"
  },

  {
    id: "tuberous-breast-features-treatment",
    lessonId: "breast-congenital-deformity",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Congenital breast deformities",
    sectionTitle: "Congenital breast deformities",
    q: "What features define a tuberous breast, and what treatment does the source describe?",
    a: "Features include a constricted breast, narrow breast diameter, superiorly displaced IMF, enlarged areola and breast hypoplasia. Treatment includes augmentation, IMF adjustment, radial scoring of glandular tissue and areola reduction.",
    e: "This combines the source's definition and treatment list without adding further options.",
    p: "874"
  },

  {
    id: "delayed-mastopexy-after-explant",
    lessonId: "breast-mastopexy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Mastopexy",
    sectionTitle: "Implant removal and mastopexy",
    q: "What general indications for delayed mastopexy after implant explantation are listed in the source?",
    a: "Marked ptosis requiring nipple elevation greater than 4 cm, breast mound thickness less than 4 cm, and smoking history.",
    e: "These indications are reproduced from the source.",
    p: "875"
  },

  {
    id: "implant-rupture-mri-linguine",
    lessonId: "breast-imaging",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast imaging",
    sectionTitle: "Breast imaging and implant complications",
    q: "What imaging study does the source recommend for silicone implant rupture, and what is the linguine sign?",
    a: "MRI. The linguine sign consists of multiple curvilinear low-signal-intensity lines within high-signal-intensity silicone gel.",
    e: "This reproduces the imaging description in the source.",
    p: "876"
  },

  {
    id: "pubertal-gynecomastia-observation",
    lessonId: "gynecomastia",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Gynecomastia",
    sectionTitle: "Gynecomastia",
    q: "What initial management does the source recommend for pubertal gynecomastia without other abnormalities?",
    a: "Observation and follow-up in 12 months.",
    e: "The source specifies observation and 12-month follow-up.",
    p: "876"
  },

  {
    id: "nac-cyanosis-after-reduction",
    lessonId: "breast-reduction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reduction",
    sectionTitle: "Breast reduction",
    q: "What is the first treatment for nipple–areola complex cyanosis after breast reduction?",
    a: "Release the sutures surrounding the NAC and return to the operating room.",
    e: "The source specifies release of the surrounding sutures and return to the OR.",
    p: "873"
  },

  {
    id: "periareolar-mastopexy-areolar-widening",
    lessonId: "breast-mastopexy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Mastopexy",
    sectionTitle: "Implant removal and mastopexy",
    q: "What is the most frequent complication after periareolar mastopexy?",
    a: "Areolar widening.",
    e: "The source identifies areolar widening.",
    p: "874"
  },

  {
    id: "breast-landmarks-nipple-footprint",
    lessonId: "breast-anatomy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "What landmarks does the source identify for new nipple position and the lateral border of the breast footprint?",
    a: "The inframammary fold is the marking for the new nipple position; the anterior axillary fold is the lateral border of the breast footprint.",
    e: "These are the two landmarks stated in the source.",
    p: "873"
  },

  {
    id: "implant-long-term-reoperation-deflation-contracture",
    lessonId: "breast-augmentation",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "What long-term implant outcomes are reported in the source?",
    a: "The source reports additional procedures in 25% of patients within 13 years, annual deflation of 1%, and capsular contracture of approximately 20% to 25%.",
    e: "These figures are presented as reported in the source.",
    p: "874"
  },

  {
    id: "implant-underfilling-rupture",
    lessonId: "breast-augmentation",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "What may happen if a breast implant is underfilled below the manufacturer's recommended minimum?",
    a: "Implant longevity may decrease and early rupture may occur.",
    e: "The source associates underfilling below the manufacturer's recommended minimum with reduced implant longevity and early rupture.",
    p: "872"
  },

  {
    id: "silicone-implant-age-source",
    lessonId: "breast-augmentation",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "What minimum age for cosmetic silicone gel breast augmentation does the source report?",
    a: "22 years.",
    e: "The source states FDA approval for silicone gel breast implants in women aged 22 and older.",
    p: "877"
  },

  {
    id: "grade-two-ptosis-wise-mastopexy",
    lessonId: "breast-mastopexy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Mastopexy",
    sectionTitle: "Implant removal and mastopexy",
    q: "What procedure does the source describe for grade II breast ptosis requiring 2 to 4 cm of NAC repositioning?",
    a: "Wise-pattern mastopexy.",
    e: "The source associates 2 to 4 cm of NAC repositioning with Wise-pattern mastopexy.",
    p: "875"
  },

  {
    id: "pseudoptosis-wedge-excision",
    lessonId: "breast-mastopexy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Mastopexy",
    sectionTitle: "Implant removal and mastopexy",
    q: "What procedure does the source recommend for breast pseudoptosis?",
    a: "Wedge excision from the inframammary fold.",
    e: "The source specifies wedge excision from the IMF.",
    p: "875"
  },

  {
    id: "male-nac-position",
    lessonId: "breast-anatomy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "What shape and location of the male nipple–areola complex does the source describe?",
    a: "Oval, located at the fourth to fifth intercostal spaces.",
    e: "This reproduces the source's description.",
    p: "877"
  },

  {
    id: "cooper-ligament-ptosis",
    lessonId: "breast-anatomy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "What structure becomes elongated and lax in breast ptosis?",
    a: "The Cooper ligaments.",
    e: "The Cooper ligaments.",
    p: "871"
  },

  {
    id: "polymastia-location",
    lessonId: "breast-anatomy",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "Where are accessory mammary structures most commonly found in polymastia?",
    a: "In the axilla.",
    e: "The source identifies the axilla as the most common location.",
    p: "873"
  },

  {
    id: "fat-grafting-cpt-source",
    lessonId: "breast-reconstruction",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "Which CPT code does the source give for fat grafting?",
    a: "CPT 20926.",
    e: "The source describes code 20926 for tissue grafts, including fat grafting.",
    p: "871"
  },

  {
    id: "gynecomastia-medication-causes",
    lessonId: "gynecomastia",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Gynecomastia",
    sectionTitle: "Gynecomastia",
    q: "Which medications does the source list as possible causes of gynecomastia?",
    a: "Tagamet, digoxin, minocycline and spironolactone.",
    e: "Medication names are reproduced from the source.",
    p: "874"
  },

  {
    id: "gynecomastia-treatment-options",
    lessonId: "gynecomastia",
    topic: "Breast Aesthetic & Reduction High Yield",
    world: "Breast Surgery",
    sectionId: "Gynecomastia",
    sectionTitle: "Gynecomastia",
    q: "Which treatment methods for gynecomastia are listed in the source?",
    a: "Suction lipectomy, concentric skin excision, amputation with free nipple grafting, and glandular resection with liposuction.",
    e: "These are the listed methods.",
    p: "875"
  },

  {
    id: "tram-umbilicus-mesh-position",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "After bilateral TRAM elevation, what primarily supplies the umbilicus, and where does the source recommend placing mesh to reduce hernia recurrence?",
    a: "The ligamentum teres primarily supplies the umbilicus. The source recommends mesh between the rectus muscle and posterior rectus sheath.",
    e: "Both details are stated in the source.",
    p: "875"
  },

  {
    id: 'dynamic-pectoralis-assessment',
    lessonId: 'breast-assessment',
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'How can pectoralis major function be assessed dynamically after mastectomy?',
    a: 'Ask the patient to place both hands on the hips and press inward against resistance; observe and palpate the pectoral contraction.',
    e: 'Compare both sides for muscle bulk, contraction and animation. Interpret the finding alongside operative history and the planned implant or reconstruction plane; this manoeuvre does not replace imaging when structural injury is suspected.',
    p: '872',
  },

  {
    id: 'galactorrhea-before-augmentation',
    lessonId: 'breast-assessment',
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'How should spontaneous milky nipple discharge be assessed before elective breast augmentation?',
    a: 'Clarify pregnancy or recent lactation and medication use; assess prolactin, thyroid and renal function as clinically indicated.',
    e: 'Also characterise laterality, spontaneity and duct number. Persistent unilateral, single-duct, bloody or serous discharge needs a breast-focused diagnostic pathway rather than being attributed to hyperprolactinaemia.',
    p: '873',
  },

  {
    id: "radiation-delayed-autologous-reconstruction",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "In a young patient undergoing mastectomy with postoperative radiation, what reconstruction timing and tissue type does the source favour?",
    a: "Delayed reconstruction with autologous tissue.",
    e: "The source recommends delayed autologous reconstruction in this setting.",
    p: "872"
  },

  {
    id: "tram-radiation-timing-complications",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "In the source's comparison of TRAM reconstruction before versus after radiation, how did early and late complications differ?",
    a: "Early complications did not differ; late complications were more frequent with immediate reconstruction.",
    e: "This reproduces the comparison stated in the source.",
    p: "872"
  },

  {
    id: "extended-ld-breast-reconstruction",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "What advantage does an extended latissimus dorsi flap have over a standard latissimus dorsi flap in breast reconstruction?",
    a: "A decreased need for an additional breast implant.",
    e: "The source states that an extended latissimus dorsi flap decreases the need for adjuvant breast implantation.",
    p: "872"
  },

  {
    id: "mammography-implant-quality-factors",
    lessonId: "breast-imaging",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast imaging",
    sectionTitle: "Breast imaging and implant complications",
    q: "What factors affect mammographic quality in patients with breast implants?",
    a: "Implant position, capsular contracture and native breast volume.",
    e: "The source lists these three factors.",
    p: "873"
  },

  {
    id: "phyllodes-tumour-source",
    lessonId: "breast-oncology",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "breast-pathology-and-oncology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "What is a phyllodes tumour, and how does the source describe its management?",
    a: "It arises from periductal stromal cells; the source states that 90% are benign and describes local excision with close annual surveillance.",
    e: "This reproduces the source's description and management.",
    p: "877"
  },

  {
    id: "post-reduction-fat-necrosis",
    lessonId: "breast-pathology",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast pathology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "What is the diagnosis of a firm, painless breast mass appearing six weeks after reduction mammaplasty?",
    a: "Fat necrosis.",
    e: "The source gives fat necrosis as the diagnosis.",
    p: "876"
  },

  {
    id: "breast-carcinoma-after-reduction",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast pathology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "What is the next step when a reduction mammaplasty specimen contains invasive ductal carcinoma?",
    a: "Determine tumour margins and decide whether completion mastectomy is required.",
    e: "Determine tumour margins and decide whether completion mastectomy is required.",
    p: "871"
  },

  {
    id: "fibroadenoma-adolescent-asymmetry",
    lessonId: "breast-pathology",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast pathology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "What is the source's most common cause of progressive unilateral breast enlargement with a palpable mass in a teenage girl?",
    a: "Fibroadenoma; the source states that it should be excised.",
    e: "This is the diagnosis and management stated in the source.",
    p: "873"
  },

  {
    id: "brca-risk-source",
    lessonId: "breast-oncology",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "breast-pathology-and-oncology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "What lifetime breast cancer risks does the source report for BRCA1 and BRCA2?",
    a: "7% for men with BRCA2, 85% for women with BRCA1 and 60% for women with BRCA2.",
    e: "These risk figures are reproduced from the source.",
    p: "872, 877"
  },

  {
    id: "breast-sensory-innervation",
    lessonId: "breast-anatomy",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "What nerves provide sensation to the nipple–areola complex and other breast regions?",
    a: "NAC sensation is mainly from the fourth intercostal nerve, with anterolateral branches of the third to fifth intercostal nerves also described. The source describes cervical branches from the third and fourth for the upper breast and anterior cutaneous branches for the medial and inferior breast.",
    e: "The answer consolidates the source's separate descriptions of breast sensory territories.",
    p: "873, 875"
  },

  {
    id: "lateral-pectoral-dissection-nac-sensation",
    lessonId: "breast-anatomy",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast anatomy",
    sectionTitle: "Breast anatomy and landmarks",
    q: "What sensory complication may follow sharp dissection lateral to the lateral edge of pectoralis major during augmentation?",
    a: "Numbness of the nipple–areola complex.",
    e: "The source attributes NAC sensation to the fourth and fifth anterolateral intercostal nerves in this context.",
    p: "872"
  },

  {
    id: "chest-wall-deformities-breast",
    lessonId: "breast-congenital-deformity",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Congenital breast deformities",
    sectionTitle: "Congenital breast deformities",
    q: "Which chest-wall abnormalities are described in the source, including Poland syndrome?",
    a: "Anterior thoracic hypoplasia is described with anterior chest-wall depression, posteriorly displaced ribs, ipsilateral breast hypoplasia and a superiorly displaced nipple complex. Pectus excavatum produces a concave anterior chest wall, usually in the lower third of the sternum. In pectus carinatum, the sternum and ribs are displaced anteriorly. Poland syndrome may include absence of the sternal head of pectoralis, breast or nipple hypoplasia and ipsilateral upper-limb anomalies. In sternal cleft, the sternum fails to fuse in the midline.",
    e: "This is a condensed transcription of the source's descriptions.",
    p: "876"
  },

  {
    id: "sle-free-flap-hypercoagulability",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "Which condition does the source identify as increasing hypercoagulability risk in free-flap reconstruction?",
    a: "Systemic lupus erythematosus (SLE).",
    e: "The source specifically identifies SLE.",
    p: "874"
  },

  {
    id: 'post-reduction-mammographic-patterns',
    lessonId: 'breast-reduction',
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which mammographic changes may be expected after reduction mammoplasty?',
    a: 'Parenchymal redistribution, architectural distortion and scarring, focal asymmetry, fat necrosis, oil cysts and evolving dystrophic calcifications.',
    e: 'These findings can mimic malignancy. Compare with prior studies and use diagnostic imaging or biopsy when a finding is new, suspicious or not confidently explained; continue routine screening according to age and individual risk.',
    p: '873',
  },

  {
    id: "transaxillary-augmentation-nerve-injury",
    lessonId: "breast-augmentation",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast augmentation",
    sectionTitle: "Breast augmentation",
    q: "Which nerves may be injured during transaxillary breast augmentation according to the source?",
    a: "The intercostobrachial and medial brachial cutaneous nerves, which provide sensation to the medial upper arm.",
    e: "The source identifies these nerves and sensory territory.",
    p: "877"
  },

  {
    id: 'pectoralis-major-innervation',
    lessonId: 'breast-anatomy-embryology',
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which nerves supply pectoralis major, and how do their territories differ?',
    a: 'The lateral pectoral nerve (C5–C7) supplies mainly the clavicular and upper sternocostal fibres; the medial pectoral nerve (C8–T1) supplies pectoralis minor and much of the lower sternocostal pectoralis major.',
    e: 'The two nerves communicate and their territories overlap. The medial pectoral nerve commonly pierces pectoralis minor before reaching pectoralis major. Preserve the neurovascular anatomy during axillary and chest-wall dissection.',
    p: '872',
  },

  {
    id: "free-tram-smoking-effects",
    lessonId: "breast-reconstruction",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast reconstruction",
    sectionTitle: "Breast reconstruction",
    q: "Which outcomes are increased and which are not increased in smokers undergoing free TRAM reconstruction according to the source?",
    a: "Increased: mastectomy-skin necrosis, abdominal-skin necrosis and hernia. Not increased: vessel thrombosis, fat necrosis, flap loss or wound infection.",
    e: "The answer preserves the source's stated comparison.",
    p: "875"
  },

  {
    id: "nipple-sparing-mastectomy-candidates",
    lessonId: "breast-oncology",
    topic: "Breast Reconstruction & Pathology High Yield",
    world: "Breast Surgery",
    sectionId: "Breast pathology and oncology",
    sectionTitle: "Breast pathology and oncologic considerations",
    q: "Which patients does the source list as candidates for nipple-sparing mastectomy?",
    a: "Tumour size 3 cm or less, tumour at least 2 cm from the nipple, no multicentric disease and clinically negative nodes.",
    e: "These are the criteria stated in the source.",
    p: "875"
  },

  {
    id: "dermabrasion-depth",
    lessonId: "dermabrasion",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "At what depth is conventional facial dermabrasion generally performed?",
    a: "It is performed to the papillary dermis or upper portion of the dermis, with depth controlled by the clinical endpoint.",
    e: "Excessive depth increases the risk of scarring and pigmentary change. Treat selected scars and rhytids with careful attention to skin thickness and anatomic subunits.",
    p: "895"
  },

  {
    id: "skin-hair-follicle-level",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-anatomy",
    sectionTitle: "Skin anatomy",
    q: "At what skin level does the source locate hair follicles?",
    a: "At the subcutaneous level.",
    e: "The source gives the subcutaneous level.",
    p: "895"
  },

  {
    id: "alpha-hydroxy-acid-mechanism",
    lessonId: "chemical-peels",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "How do alpha-hydroxy acids improve skin texture?",
    a: "They reduce corneocyte cohesion and promote desquamation of the stratum corneum.",
    e: "The depth of effect depends on concentration, pH, vehicle and contact time. Irritation and pigmentary change are possible, particularly with excessive exposure.",
    p: "895"
  },

  {
    id: "retinoid-ap1-mechanism",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "How do topical retinoids influence photoaged skin at the molecular level?",
    a: "They modulate gene expression, including AP-1-related pathways, and reduce matrix metalloproteinase activity while supporting dermal collagen.",
    e: "Clinical effects develop over time and include improved fine rhytids and skin texture. Irritation and photosensitivity precautions should be discussed.",
    p: "895"
  },

  {
    id: "hydroquinone-tyrosinase",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "How does hydroquinone reduce epidermal pigmentation?",
    a: "It inhibits melanogenesis, mainly through inhibition of tyrosinase-mediated melanin synthesis.",
    e: "Use an appropriate regimen and monitor for irritation or exogenous ochronosis with prolonged unsupervised use. Sun protection is essential.",
    p: "895"
  },

  {
    id: "skin-botulinum-a-vs-b",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "injectables",
    sectionTitle: "Injectables and facial rejuvenation",
    q: "How does the source compare botulinum toxin type A with type B?",
    a: "Type B has a lower pH, causing more injection pain, shorter duration, quicker onset and greater diffusion.",
    e: "These comparative features are reproduced from the source.",
    p: "896"
  },

  {
    id: "skin-botox-albumin-sensitivity",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "injectables",
    sectionTitle: "Injectables and facial rejuvenation",
    q: "In which patients does the source advise against botulinum toxin injection?",
    a: "Patients with egg or albumin sensitivity.",
    e: "This contraindication is stated in the source.",
    p: "894"
  },

  {
    id: "topical-vitamin-c-mechanism",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What are the main proposed benefits of topical vitamin C in photoaged skin?",
    a: "It provides antioxidant activity against UV-related free radicals and supports collagen synthesis.",
    e: "Formulation stability and penetration affect efficacy. It complements, but does not replace, broad-spectrum photoprotection.",
    p: "895"
  },

  {
    id: "skin-tretinoin-collagen",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "topical-agents",
    sectionTitle: "Topical agents and photoaging",
    q: "What collagen change does the source report with tretinoin treatment for periorbital rhytids?",
    a: "Increased type III collagen over 6–12 months, with up to an 80% increase.",
    e: "This figure and time interval are stated in the source.",
    p: "896"
  },

  {
    id: "tretinoin-collagen-effect",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What dermal change contributes to the benefit of tretinoin for photoaged skin?",
    a: "Tretinoin can increase dermal collagen, including type I and III collagen, and improve dermal thickness and elasticity over time.",
    e: "The response is gradual and depends on concentration, adherence and tolerability. Counsel about irritation, gradual introduction and photoprotection.",
    p: "895–896"
  },

  {
    id: "skin-gorlin-syndrome",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology",
    q: "What features of Gorlin syndrome are listed in the source?",
    a: "Nevoid basal cell carcinoma syndrome with autosomal dominant inheritance, multiple basal cell carcinomas, mandibular cysts and intracranial calcifications.",
    e: "This is a concise consolidation of the source's feature list.",
    p: "896"
  },

  {
    id: "laser-resurfacing-hsv",
    lessonId: "laser-resurfacing",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What infectious complication should be anticipated after facial laser resurfacing?",
    a: "Reactivation of latent herpes simplex virus is an important complication; antiviral prophylaxis is commonly considered for perioral resurfacing.",
    e: "Assess history and extent of treatment, and follow an appropriate prophylaxis protocol. Also monitor for bacterial infection and delayed epithelialisation.",
    p: "894–896"
  },

  {
    id: "icepick-acne-scar-treatment",
    lessonId: "acne-scar-treatment",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What is a useful procedural option for a narrow, deep ice-pick acne scar?",
    a: "Punch excision is a useful option for selected deep ice-pick scars.",
    e: "Choose treatment by scar morphology. Broad rolling scars and boxcar scars require different approaches; combine methods when appropriate.",
    p: "895"
  },

  {
    id: "skin-pachydermoperiostosis",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-disorders",
    sectionTitle: "Skin disorders",
    q: "What is pachydermoperiostosis?",
    a: "A genetic syndrome resulting in enlargement of the hands, feet, eyelids and toes.",
    e: "This is the source's description.",
    p: "895"
  },

  {
    id: "skin-botox-mechanism",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "injectables",
    sectionTitle: "Injectables and facial rejuvenation",
    q: "What is the mechanism of action of botulinum toxin according to the source?",
    a: "It prevents acetylcholine uptake.",
    e: "This is the mechanism stated in the source.",
    p: "894"
  },

  {
    id: "skin-spf-uvb-limitation",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What limitation of SPF rating does the source highlight?",
    a: "SPF rates UVB protection, not UVA protection.",
    e: "This is the limitation stated in the source.",
    p: "985"
  },

  {
    id: "skin-botox-onset-duration",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "injectables",
    sectionTitle: "Injectables and facial rejuvenation",
    q: "What onset and duration of effect does the source report for botulinum toxin?",
    a: "Onset begins in 3–7 days and the effect lasts 4–6 months.",
    e: "These timings are reproduced from the source.",
    p: "895"
  },

  {
    id: "tca-peel-hyperpigmentation",
    lessonId: "chemical-peels",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What pigmentary complication is common after medium-depth TCA peeling?",
    a: "Post-inflammatory hyperpigmentation is an important risk, especially in darker Fitzpatrick skin types.",
    e: "Pre-treatment assessment, sun protection, careful depth control and appropriate patient selection reduce risk. Hypopigmentation and scarring are also possible with excessive depth.",
    p: "894"
  },

  {
    id: "phenol-peel-cardiac-risk",
    lessonId: "chemical-peels",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What systemic complication is particularly associated with deep phenol peeling?",
    a: "Cardiac arrhythmia is a recognised systemic risk due to phenol absorption.",
    e: "Use careful patient selection, controlled application and appropriate cardiac monitoring according to the concentration and treated surface area.",
    p: "894"
  },

  {
    id: "skin-bovine-collagen-test",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "injectables",
    sectionTitle: "Injectables and facial rejuvenation",
    q: "What test does the source recommend before using bovine collagen fillers?",
    a: "A skin test to assess for an allergic reaction.",
    e: "The source specifies a skin test.",
    p: "896"
  },

  {
    id: "actinic-keratosis-field-treatment",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "What topical field treatment is commonly used for multiple actinic keratoses of the face?",
    a: "Topical 5-fluorouracil is an established field treatment option.",
    e: "Confirm the diagnosis and consider lesion-directed alternatives or other field therapies according to patient factors. Counsel about the expected inflammatory treatment response.",
    p: "896"
  },

  {
    id: "skin-keloid-itch-treatment",
    lessonId: "skin-care",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "scars-keloids",
    sectionTitle: "Scars and keloids",
    q: "What treatment does the source give for burning and itching associated with keloids?",
    a: "Intralesional steroid injection.",
    e: "This is the treatment stated in the source.",
    p: "895"
  },

  {
    id: "skin-tca-fine-rhytids",
    lessonId: "chemical-peels",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "chemical-peels",
    sectionTitle: "Chemical peels",
    q: "Which agent and concentration range does the source give for rejuvenation of fine facial rhytids?",
    a: "Trichloroacetic acid (TCA), 15–35%.",
    e: "The source gives TCA at 15–35%.",
    p: "894"
  },

  {
    id: "skin-hydroquinone-before-dermabrasion",
    lessonId: "dermabrasion",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "dermabrasion",
    sectionTitle: "Dermabrasion and resurfacing",
    q: "Which agents are administered before dermabrasion to prevent hyperpigmentation?",
    a: "Hydroquinones.",
    e: "The source names hydroquinones.",
    p: "894"
  },

  {
    id: "skin-bcc-morpheaform-mohs",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology",
    q: "Which basal cell carcinoma subtype requires additional excision using Mohs technique according to the source?",
    a: "Morpheaform (sclerosing) basal cell carcinoma.",
    e: "The source identifies the morpheaform or sclerosing subtype.",
    p: "893"
  },

  {
    id: "skin-blue-green-tattoo-lasers",
    lessonId: "laser-resurfacing",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "tattoo-lasers",
    sectionTitle: "Tattoo laser treatment",
    q: "Which lasers does the source list for blue-green tattoo pigments?",
    a: "Q-switched Nd:YAG and alexandrite lasers.",
    e: "Both are listed in the source.",
    p: "895"
  },

  {
    id: "skin-retinoid-preparation",
    lessonId: "dermabrasion",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "dermabrasion",
    sectionTitle: "Dermabrasion and resurfacing",
    q: "Which retinoid is used for skin preparation before dermabrasion, and what does the source state about isotretinoin?",
    a: "Tretinoin is used. The source states that isotretinoin is contraindicated for one year before laser or dermabrasion because of scarring and delayed-healing risk.",
    e: "This reproduces the source's stated preparation and precaution.",
    p: "894"
  },

  {
    id: "skin-ndyag-colours",
    lessonId: "laser-resurfacing",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "tattoo-lasers",
    sectionTitle: "Tattoo laser treatment",
    q: "Which tattoo pigment colours does the source associate with the Nd:YAG laser?",
    a: "Red, brown and orange.",
    e: "These colours are listed in the source.",
    p: "895"
  },

  {
    id: "skin-ruby-laser-colours",
    lessonId: "laser-resurfacing",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "tattoo-lasers",
    sectionTitle: "Tattoo laser treatment",
    q: "Which tattoo pigments does the source associate with the Q-switched ruby laser?",
    a: "Purple and violet pigments.",
    e: "These colours are listed in the source.",
    p: "895"
  },

  {
    id: "skin-zinc-oxide-protection",
    lessonId: "skin-oncology",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which topical agent does the source identify as providing protection against both UVA and UVB?",
    a: "Zinc oxide.",
    e: "The source lists zinc oxide for UVA and UVB protection.",
    p: "985"
  },

  {
    id: "co2-eryag-water-absorption",
    lessonId: "laser-resurfacing",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "skin-laser-high-yield",
    sectionTitle: "Skin rejuvenation, resurfacing and laser safety",
    q: "Why does Er:YAG laser generally produce less residual thermal injury than CO2 laser?",
    a: "Er:YAG has a higher absorption by water and shorter pulse characteristics, allowing more superficial, precise ablation with less residual thermal damage.",
    e: "The actual effect depends on pulse duration, fluence, spot size and treatment settings. Balance ablation depth with haemostasis and recovery.",
    p: "894"
  },

  {
    id: "skin-fitzpatrick-risk",
    lessonId: "chemical-peels",
    topic: "Skin & Laser High Yield",
    world: "Aesthetic Surgery",
    sectionId: "chemical-peels",
    sectionTitle: "Chemical peels",
    q: "Why is Fitzpatrick skin typing important before chemical peeling, and which types does the source identify as at risk for pigmentary change?",
    a: "It helps assess the risk of pigmentary changes after chemical peeling. The source identifies Fitzpatrick types IV, V and VI as at risk.",
    e: "The risk groups are reproduced from the source.",
    p: "896"
  },

  {
    id: "skin-pyogenic-granuloma-vascular-malformation",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Are pyogenic granulomas true vascular malformations according to the source?",
    a: "No. The source states that they receive their blood supply from capillaries.",
    e: "This is the distinction given in the source.",
    p: "968"
  },

  {
    id: "skin-strawberry-hemangioma-source",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "How does the source classify a strawberry hemangioma?",
    a: "As a venous malformation; the source also states that it does not grow commensurately with the child.",
    e: "This classification and growth description reproduce the source and are retained as source-specific terminology.",
    p: "968"
  },

  {
    id: "skin-nevus-ito-distribution",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "In which cutaneous nerve territories does the source locate nevus of Ito?",
    a: "The lateral brachiocutaneous and supraclavicular nerve territories.",
    e: "These territories are listed in the source.",
    p: "983"
  },

  {
    id: "skin-bcc-recurrence-sites",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "In which facial regions does the source report the highest recurrence of basal cell carcinoma?",
    a: "Periorbital, periauricular and perinasal regions.",
    e: "These sites are listed in the source.",
    p: "969"
  },

  {
    id: "skin-dermatofibroma",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What are the typical clinical features of a dermatofibroma?",
    a: "A small (under 1 cm), firm, symmetric, regular-appearing nodule, commonly on the anterior thighs and legs.",
    e: "This description is reproduced from the source.",
    p: "960"
  },

  {
    id: "skin-lymphatic-bone-overgrowth",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What bony change does the source describe adjacent to lymphatic malformations?",
    a: "Bony overgrowth or hypertrophy; in the cervical region, the source notes possible maxillary and mandibular enlargement with open bite, prognathism and malocclusion.",
    e: "This is the change described in the source.",
    p: "975"
  },

  {
    id: "skin-t3-melanoma-breslow",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What Breslow thickness defines a T3 melanoma in the source?",
    a: "1.5–4 mm.",
    e: "This thickness range is stated in the source.",
    p: "967"
  },

  {
    id: "skin-proteus-syndrome",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What features of Proteus syndrome are listed in the source?",
    a: "Partial gigantism of the extremities, hemifacial hemihypertrophy, macrocephaly, subcutaneous lipomas and capillary, lymphatic or venous malformations.",
    e: "The source lists these features.",
    p: "979"
  },

  {
    id: "skin-lymphatic-avm-first-line",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What first-line interventions does the source list for large symptomatic macrocystic lymphatic malformations and for AVMs?",
    a: "Sclerotherapy (for example, doxycycline) for lymphatic malformations; embolization for AVMs.",
    e: "The source lists these interventions for the respective lesions.",
    p: "967"
  },

  {
    id: "skin-hutchinson-freckle",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is a Hutchinson freckle?",
    a: "Lentigo maligna melanoma; the source describes it as confined to the epidermis, with invasive melanoma reported in 5–30%.",
    e: "The terminology and figures are reproduced from the source.",
    p: "980"
  },

  {
    id: "skin-ephelis-definition",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is an ephelis?",
    a: "A pigmented freckle with a normal number of melanocytes and an increased concentration of melanin.",
    e: "This is the definition stated in the source.",
    p: "983"
  },

  {
    id: "skin-cutis-laxa",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is cutis laxa?",
    a: "A rare disorder involving abnormal elastin fibres and lax skin that does not recoil after stretching; the source also notes increased hernia risk.",
    e: "This description follows the source.",
    p: "961"
  },

  {
    id: "skin-muir-torre-syndrome",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is Muir–Torre syndrome?",
    a: "An autosomal dominant syndrome associated with multiple cutaneous malignancies, including BCC, SCC and keratoacanthomas, as well as malignancies of the colon, bladder, ovary and kidneys.",
    e: "This is the tumour spectrum listed in the source.",
    p: "979"
  },

  {
    id: "skin-fitzpatrick-sign-dermatofibroma",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is the Fitzpatrick sign, and with which lesion is it associated?",
    a: "The skin dimples downward when the lesion is compressed laterally; this is associated with dermatofibroma.",
    e: "This is the sign and association stated in the source.",
    p: "960"
  },

  {
    id: "skin-5fu-mechanism",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is the mechanism of action of topical 5-fluorouracil according to the source?",
    a: "Direct inhibition of DNA synthesis.",
    e: "This is the mechanism stated in the source.",
    p: "960"
  },

  {
    id: "skin-xeroderma-pigmentosum",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What is xeroderma pigmentosum, and what is the source's key management principle?",
    a: "An autosomal recessive defect in DNA repair that predisposes to skin malignancies after UV exposure; the source states that sun exposure should be avoided.",
    e: "The definition and management principle are stated in the source.",
    p: "961"
  },

  {
    id: "skin-cutaneous-horn-malignancy",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What malignant association does the source report for cutaneous horns?",
    a: "They may contain malignant cells; the source reports that 20% are associated with premalignant conditions.",
    e: "The source gives this association and percentage.",
    p: "980"
  },

  {
    id: "skin-nevus-jadassohn-malignancy",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What malignant potential does the source report for nevus sebaceus of Jadassohn?",
    a: "The source reports that 15% develop basal cell carcinoma.",
    e: "This percentage is reproduced from the source.",
    p: "983"
  },

  {
    id: "skin-imiquimod-mechanism",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What mechanism of action does the source propose for topical imiquimod?",
    a: "Stimulation of host cytokine production and induction of tumour apoptosis.",
    e: "The source describes this proposed mechanism.",
    p: "960"
  },

  {
    id: "skin-keloid-excision-recurrence",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What recurrence rate does the source report after simple excision of a keloid?",
    a: "At least 55%, with higher rates also reported.",
    e: "The source gives this minimum recurrence rate.",
    p: "962"
  },

  {
    id: "skin-bcc-small-lesion-recurrence",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What recurrence rate does the source report for a basal cell carcinoma smaller than 2 cm after initial treatment?",
    a: "10%.",
    e: "This is the rate reported in the source.",
    p: "969"
  },

  {
    id: "skin-ehlers-danlos",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What tissue features and wound complications does the source associate with Ehlers–Danlos syndrome?",
    a: "Skin and joint laxity due to an inherited collagen defect, with increased wound complications, hernia formation and wide, thin scars.",
    e: "These features and complications are listed in the source.",
    p: "961"
  },

  {
    id: "skin-hemangioma-upper-lid-visual-axis",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "What treatment does the source give for an upper-eyelid hemangioma obstructing the visual axis?",
    a: "Excision; the source notes that amblyopia may develop in as little as one week.",
    e: "This is the source's treatment and stated urgency.",
    p: "983"
  },

  {
    id: "skin-keratoacanthoma-location",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Where do keratoacanthomas typically occur according to the source?",
    a: "The face, neck and dorsal aspects of the arms.",
    e: "These sites are listed in the source.",
    p: "967"
  },

  {
    id: "skin-nevus-jadassohn-location",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Where does nevus sebaceus of Jadassohn typically occur according to the source?",
    a: "On the scalp and face.",
    e: "These sites are stated in the source.",
    p: "983"
  },

  {
    id: "skin-macular-stain",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Where does the source describe macular stains as occurring?",
    a: "On the skin of neonates; the source notes that they are not true vascular naevi.",
    e: "This distinction is stated in the source.",
    p: "968"
  },

  {
    id: "skin-spitz-nevus-location",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Where does the source describe Spitz nevi as occurring in children and adults?",
    a: "In children, the head and neck; in adults, the extremities.",
    e: "The age-related distribution is stated in the source.",
    p: "980"
  },

  {
    id: "skin-erythroplasia-queyrat-site",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which anatomical site is affected by erythroplasia of Queyrat?",
    a: "The penis; the source describes it as part of Bowen disease.",
    e: "The anatomical site and relationship are stated in the source.",
    p: "984"
  },

  {
    id: "skin-uvb-carcinogenicity",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which component of sunlight does the source describe as more carcinogenic: UVB or UVA?",
    a: "Ultraviolet B (290–320 nm) is described as more carcinogenic than ultraviolet A (320–400 nm).",
    e: "The wavelength ranges and comparison follow the source.",
    p: "960"
  },

  {
    id: "skin-nevus-ota-distribution",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which cutaneous lesion does the source associate with the distribution of the trigeminal nerve, and which divisions are involved?",
    a: "Nevus of Ota, involving V1 and V2.",
    e: "The source gives this distribution.",
    p: "983"
  },

  {
    id: "skin-hidradenitis-dermal-structure",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which dermal structure does the source implicate in hidradenitis suppurativa?",
    a: "Apocrine sweat glands.",
    e: "The source names apocrine sweat glands.",
    p: "960"
  },

  {
    id: "skin-spider-angioma",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which vascular lesion has a central arteriole, and where does the source say it occurs?",
    a: "Spider angioma; it occurs on the face in children and adults.",
    e: "The source identifies the central vessel and distribution.",
    p: "968"
  },

  {
    id: "skin-vascular-malformation-position",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Which vascular malformation changes size with body position according to the source?",
    a: "A venous malformation, because it is compressible and fills with blood.",
    e: "This behaviour is described in the source.",
    p: "966"
  },

  {
    id: "skin-halo-nevus-excision",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Why does the source recommend excision of halo nevi?",
    a: "Because of their similarity to melanoma and the possibility that melanoma may develop in an incomplete halo.",
    e: "This rationale is given in the source.",
    p: "979"
  },

  {
    id: "skin-keratoacanthoma-excision",
    lessonId: "skin-oncology",
    topic: "Skin Oncology & Vascular Anomalies High Yield",
    world: "Skin oncology and vascular anomalies",
    sectionId: "skin-oncology",
    sectionTitle: "Skin oncology and vascular anomalies",
    q: "Why does the source recommend excision of keratoacanthomas?",
    a: "They grow rapidly over weeks and may regress spontaneously, but rarely progress to carcinoma; the source describes a firm flesh-coloured lesion that develops into a dome-shaped nodule with a central keratin plug.",
    e: "The rationale and morphology are reproduced from the source.",
    p: "967"
  },

  {
    id: "graft-collagen-steady-state",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "At what time does the source state that collagen synthesis and breakdown reach a steady state during wound healing?",
    a: "At 21 days.",
    e: "The source gives 21 days.",
    p: "986"
  },

  {
    id: "graft-scalp-expansion-large-defect",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "For what proportion of scalp defects does the source consider tissue expansion most appropriate?",
    a: "For defects greater than 15% of the scalp.",
    e: "This threshold is stated in the source.",
    p: "984"
  },

  {
    id: "graft-cultured-epithelial-autograft-infection",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "How resistant are cultured epithelial autografts to infection according to the source?",
    a: "They have low resistance; the source gives 100–1,000 colonies/cm³ as the level required for infection.",
    e: "The source gives this threshold and characterises resistance as low.",
    p: "980"
  },

  {
    id: "graft-bovine-collagen-injection-layer",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "Into which skin layer does the source recommend injecting bovine collagen?",
    a: "The dermis.",
    e: "The source specifies the dermis.",
    p: "982"
  },

  {
    id: "graft-integra-burn-advantage",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What advantage does the source describe for Integra in full-thickness burn coverage?",
    a: "It allows the use of thinner autografts; the source states that Integra revascularises in 2–3 weeks.",
    e: "This advantage and timing are given in the source.",
    p: "969"
  },

  {
    id: "graft-unilaminar-substitute-advantages",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What advantages of unilaminar skin substitutes are listed in the source?",
    a: "They can assist wound debridement, absorb fluid, decrease bacterial count and stimulate granulation.",
    e: "These benefits are listed in the source.",
    p: "982"
  },

  {
    id: "graft-stsg-infection-threshold",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What bacterial concentration does the source give as the threshold for infection of a split-thickness skin graft?",
    a: "10⁴–10⁵ colonies/cm³.",
    e: "This range is stated in the source.",
    p: "980"
  },

  {
    id: "graft-alloderm-composition",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is AlloDerm composed of?",
    a: "Lyophilised cellular cadaveric dermis.",
    e: "This is the composition stated in the source.",
    p: "964"
  },

  {
    id: "graft-apligraf-composition",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is Apligraf composed of?",
    a: "A bilayer of neonatal epidermal keratinocytes and dermal fibroblasts within a bovine collagen matrix.",
    e: "The components are listed in the source.",
    p: "964"
  },

  {
    id: "graft-biobrane-composition",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is Biobrane composed of?",
    a: "Nylon and silicone fabric coated with porcine collagen.",
    e: "The source lists these components.",
    p: "964"
  },

  {
    id: "graft-integra-composition",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is Integra composed of according to the source?",
    a: "A dermal matrix of bovine collagen and shark-derived chondroitin sulfate covered by a silicone epidermal layer; the silicone is removed and a skin graft is placed on the dermal matrix.",
    e: "This composition and staged use are described in the source.",
    p: "964"
  },

  {
    id: "graft-integra-maturation-time",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is the average maturation time of Integra with simple gauze dressings only, according to the source?",
    a: "Three weeks, measured from application until removal of the silicone layer.",
    e: "The source specifies three weeks and defines the interval.",
    p: "986"
  },

  {
    id: "graft-unilaminar-substitute-drawback",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is the main drawback of unilaminar skin substitutes according to the source?",
    a: "Poor mechanical protection.",
    e: "The source identifies this limitation.",
    p: "982"
  },

  {
    id: "graft-transcyte-composition",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What is TransCyte composed of?",
    a: "Neonatal dermal fibroblasts cultured on a thin silicone membrane bonded to nylon mesh and bovine collagen.",
    e: "The source lists these components.",
    p: "964"
  },

  {
    id: "graft-silicone-sheeting-mechanism",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What mechanism does the source propose for silicone sheeting in scar improvement?",
    a: "An increase in the static electronegative field.",
    e: "This is the mechanism described in the source.",
    p: "982"
  },

  {
    id: "graft-scalp-burn-reconstruction",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "What method does the source suggest for reconstructing the scalp after a 35% burn wound?",
    a: "Tissue expansion.",
    e: "The source gives tissue expansion for this scenario.",
    p: "986"
  },

  {
    id: "graft-dermis-inhibits-contraction",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "Which characteristic of a full-thickness skin graft most affects inhibition of wound contraction?",
    a: "The fraction of dermis included in the graft.",
    e: "The source identifies the dermal fraction as the key characteristic.",
    p: "985"
  },

  {
    id: "graft-biobrane-donor-infection",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "Which dressing has a higher infection rate when applied to a skin-graft donor site: Duoderm or Biobrane?",
    a: "Biobrane.",
    e: "The source identifies Biobrane as having the higher infection rate.",
    p: "986"
  },

  {
    id: "graft-ftsg-dorsal-hand-contracture",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "Which type of skin graft does the source recommend for dorsal hand burn contractures?",
    a: "A full-thickness skin graft.",
    e: "This is the graft type listed in the source.",
    p: "983"
  },

  {
    id: "graft-full-thickness-growth-child",
    lessonId: "skin-grafting",
    topic: "Skin Grafting & Tissue Substitutes High Yield",
    world: "Skin grafts and substitutes",
    sectionId: "skin-grafting",
    sectionTitle: "Skin grafts and substitutes",
    q: "Which type of skin graft grows commensurately with a child?",
    a: "A full-thickness skin graft.",
    e: "This is the graft type identified in the source.",
    p: "982"
  },

  {
    id: "body-ual-thermal-injury",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "Compared with suction-assisted lipectomy, what complication is more likely with ultrasound-assisted liposuction?",
    a: "Thermal injury.",
    e: "The source identifies thermal injury in addition to contour irregularities.",
    p: "892"
  },

  {
    id: "body-wet-technique-definition",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "How does the source define the wet technique of liposuction?",
    a: "Injection of 100–300 cc of wetting solution per area, regardless of the amount of aspirate removed.",
    e: "This is the source's definition.",
    p: "892"
  },

  {
    id: "body-smoking-abdominoplasty",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-complications",
    sectionTitle: "Abdominoplasty complications",
    q: "In what proportion of patients undergoing abdominoplasty does the source report smoking-related complications?",
    a: "50%.",
    e: "This is the proportion reported in the source.",
    p: "892"
  },

  {
    id: 'mini-abdominoplasty-umbilicus',
    lessonId: 'abdominoplasty',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Is the umbilicus usually transposed in a mini-abdominoplasty?',
    a: 'No. A standard mini-abdominoplasty generally leaves the umbilicus in its original position.',
    e: 'The operation is suited to selected patients with limited lower abdominal skin excess. A full procedure may be needed when upper abdominal laxity or significant rectus diastasis is present.',
    p: '893',
  },

  {
    id: "body-clavipectoral-fascia-arm-laxity",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "brachioplasty",
    sectionTitle: "Arm contouring",
    q: "Laxity of which structure is associated with arm skin laxity after massive weight loss?",
    a: "The clavipectoral fascia.",
    e: "This is the structure named in the source.",
    p: "893"
  },

  {
    id: "body-lower-body-lift-massive-loss",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "massive-weight-loss",
    sectionTitle: "Massive weight loss and body contouring",
    q: "What body-contouring procedure does the source recommend for a patient who has lost 140 lb after gastric bypass?",
    a: "Lower body lift.",
    e: "This is the procedure specified in the source case.",
    p: "893"
  },

  {
    id: "body-genitofemoral-nerve",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "What cutaneous territories are supplied by the genitofemoral nerve in the source?",
    a: "Skin of the scrotum, mons pubis, labia and the superior portion of the femoral triangle.",
    e: "The source lists these sensory territories.",
    p: "891"
  },

  {
    id: "body-iliohypogastric-nerve",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "What cutaneous territory does the iliohypogastric nerve supply?",
    a: "Skin of the lateral buttocks and abdomen above the pubis.",
    e: "The source lists this sensory territory.",
    p: "892"
  },

  {
    id: "body-ilioinguinal-nerve",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "What cutaneous territory does the ilioinguinal nerve supply?",
    a: "The superomedial thigh and scrotum or mons pubis.",
    e: "The source lists this sensory territory.",
    p: "892"
  },

  {
    id: "body-obturator-nerve",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "What cutaneous territory is supplied by the obturator nerve in the source?",
    a: "The skin of the medial and lower thigh.",
    e: "The source gives this sensory territory.",
    p: "892"
  },

  {
    id: "body-wernicke-after-weight-loss",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "massive-weight-loss",
    sectionTitle: "Massive weight loss and body contouring",
    q: "What diagnosis should be considered in a disoriented patient after massive weight-loss surgery?",
    a: "Wernicke–Korsakoff encephalopathy due to thiamine deficiency; the source states that treatment is intravenous thiamine.",
    e: "The source links malnutrition after massive weight loss with thiamine deficiency and recommends intravenous thiamine.",
    p: "891"
  },

  {
    id: "body-wet-technique-300ml",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "What fluid volume and blood proportion does the source associate with the wet technique?",
    a: "300 mL of fluid per region, with 25% blood in the aspirate.",
    e: "These values are stated in the source.",
    p: "892"
  },

  {
    id: "body-superwet-ratio",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "What infiltrate-to-aspirate ratio defines the superwet technique?",
    a: "A 1:1 ratio.",
    e: "The source identifies a 1:1 infiltrate-to-aspirate ratio as superwet.",
    p: "892"
  },

  {
    id: 'madelung-disease-definition',
    lessonId: 'liposuction',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'What is Madelung disease?',
    a: 'Benign symmetric lipomatosis with diffuse, non-encapsulated fat deposits, often around the neck, shoulders and upper trunk.',
    e: 'It is distinct from ordinary localised lipomas. Assess the distribution, symptoms, comorbidities and recurrence risk before considering debulking.',
    p: '893',
  },

  {
    id: "body-lfcn-course",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "What is the course of the lateral femoral cutaneous nerve relevant to abdominoplasty?",
    a: "It arises from L2–L3, passes 1 cm medial to the ASIS, runs superficial to sartorius and branches anteriorly and posteriorly.",
    e: "The course is reproduced from the source.",
    p: "891"
  },

  {
    id: "body-brachioplasty-common-complication",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "brachioplasty",
    sectionTitle: "Arm contouring",
    q: "What is the most common complication of brachioplasty according to the source?",
    a: "Hypertrophic scarring, reported in as many as 40% of patients.",
    e: "The source reports hypertrophic scarring as the most common complication.",
    p: "891"
  },

  {
    id: "body-brachioplasty-scar-widening",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "brachioplasty",
    sectionTitle: "Arm contouring",
    q: "What is the most frequent chronic complication after brachioplasty?",
    a: "Scar widening.",
    e: "The source distinguishes this chronic complication from hypertrophic scarring as the most common overall complication.",
    p: "893"
  },

  {
    id: "body-abdominoplasty-seroma",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-complications",
    sectionTitle: "Abdominoplasty complications",
    q: "What is the most frequent complication of abdominoplasty combined with liposuction?",
    a: "Seroma formation.",
    e: "The source identifies seroma formation as the most frequent complication.",
    p: "893"
  },

  {
    id: 'liposuction-necrotizing-fasciitis-red-flags',
    lessonId: 'liposuction',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'What is the priority when a patient develops erythema, grey drainage and early sepsis after liposuction?',
    a: 'Suspect necrotising infection and arrange urgent surgical exploration and debridement with systemic antibiotics.',
    e: 'Do not delay for imaging when clinical suspicion is high. Rapid progression and systemic toxicity require emergency source control and multidisciplinary critical care.',
    p: '892',
  },

  {
    id: 'supraumbilical-bulge-after-abdominoplasty',
    lessonId: 'abdominoplasty',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'What may cause a persistent supraumbilical bulge after abdominoplasty?',
    a: 'Residual rectus diastasis or inadequate plication of the rectus muscle complex.',
    e: 'Assess the abdominal wall dynamically and distinguish muscle separation from visceral or focal hernia. Correct the underlying anatomy rather than removing more skin.',
    p: '893',
  },

  {
    id: "body-suction-lipectomy-localized-fat",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "body-contouring",
    sectionTitle: "Body contouring and liposuction",
    q: "What procedure is appropriate in the source's example of a patient with good skin and muscle tone and localized excess fat?",
    a: "Suction lipectomy.",
    e: "The source recommends suction lipectomy for this presentation.",
    p: "893"
  },

  {
    id: "body-tumescent-ratio",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "What wetting-solution-to-aspirate ratio defines the tumescent technique?",
    a: "Two to three cc of wetting solution per 1 cc of aspirate.",
    e: "The ratio is reproduced from the source.",
    p: "892"
  },

  {
    id: "body-lidocaine-peak",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "body-contouring",
    sectionTitle: "Body contouring and liposuction",
    q: "When do serum lidocaine concentrations peak after liposuction?",
    a: "Approximately 12 hours postoperatively.",
    e: "The source gives an approximate postoperative peak at 12 hours.",
    p: "891"
  },

  {
    id: "body-suprapubic-necrosis",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-complications",
    sectionTitle: "Abdominoplasty complications",
    q: "Which area of the abdominoplasty incision is most at risk for ischemia and necrosis?",
    a: "The suprapubic region; the lower midline flap is most at risk.",
    e: "The source identifies the suprapubic lower midline flap as most vulnerable.",
    p: "893"
  },

  {
    id: 'liposuction-fatal-complication',
    lessonId: 'liposuction',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which fatal complication is highlighted as a leading cause of death after liposuction in the source?',
    a: 'Thromboembolism; abdominal-wall perforation, anaesthetic events and infection are also serious causes.',
    e: 'Treat this as a source-era board point, not a universal current ranking. Prevention requires careful selection, VTE risk assessment and prophylaxis, safe technique and appropriate monitoring.',
    p: '892',
  },

  {
    id: 'autologous-fat-graft-survival',
    lessonId: 'fat-grafting',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which injection principle improves survival of an autologous fat graft?',
    a: 'Place small parcels to maximise contact with a well-vascularised recipient bed and avoid overfilling.',
    e: 'Graft survival depends on diffusion and revascularisation. Use controlled micro-aliquots in multiple tissue planes rather than large boluses.',
    p: '891',
  },

  {
    id: "body-abdominoplasty-nerves",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "abdominoplasty-nerve-risk",
    sectionTitle: "Abdominoplasty and nerve injury",
    q: "Which nerves are at risk during abdominoplasty according to the source?",
    a: "Ilioinguinal, iliohypogastric and intercostal nerves.",
    e: "These are the nerves listed in the source.",
    p: "893"
  },

  {
    id: 'liposuction-selected-therapeutic-indications',
    lessonId: 'liposuction',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which non-cosmetic conditions may be treated with suction lipectomy in selected patients?',
    a: 'Axillary hyperhidrosis, HIV-associated lipodystrophy, selected lymphoedema cases and Madelung disease.',
    e: 'These are selected indications, not universal first-line treatments. Confirm the diagnosis, evidence, expected benefit and alternatives before offering surgery.',
    p: '893',
  },

  {
    id: "body-thigh-lift-sfs",
    lessonId: "abdominoplasty",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "thigh-lift",
    sectionTitle: "Thigh lift",
    q: "Which technique does the source state decreases recurrence after thigh lift?",
    a: "Superficial fascial system suspension, anchoring the skin flap to Colles fascia.",
    e: "The source specifies superficial fascial system suspension and anchoring to Colles fascia.",
    p: "892"
  },

  {
    id: 'umbilical-skin-vascular-supply',
    lessonId: 'abdominoplasty',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Which vascular sources contribute to umbilical skin perfusion?',
    a: 'Deep inferior epigastric perforators, vessels associated with the ligamentum teres and the medial umbilical ligament.',
    e: 'Preserve the relevant vascular connections during flap elevation and umbilical transposition. Previous surgery and scar patterns can alter the expected blood supply.',
    p: '893',
  },

  {
    id: 'abdominoplasty-vte-risk',
    lessonId: 'abdominoplasty',
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: 'skin-laser-high-yield',
    sectionTitle: 'Skin rejuvenation, resurfacing and laser safety',
    q: 'Why is venous thromboembolism prevention especially important in abdominoplasty?',
    a: 'Abdominoplasty is a high-risk aesthetic procedure for VTE, particularly with patient and combined-procedure risk factors.',
    e: 'Use individual risk stratification, mechanical and pharmacological prophylaxis when indicated, early mobilisation and careful operative planning; do not rely on a single procedure ranking.',
    p: '891',
  },

  {
    id: "body-tumescent-blood-loss",
    lessonId: "liposuction",
    topic: "Trunk & Lower Extremity High Yield",
    world: "Trunk & Lower Extremity",
    sectionId: "liposuction-techniques",
    sectionTitle: "Liposuction techniques",
    q: "With tumescence during suction lipectomy, what proportion of the aspirate is expected to be blood?",
    a: "Approximately 1%.",
    e: "The source gives 1% of the total aspirate.",
    p: "892"
  },

  {
    id: "hand-fingernail-embryology",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "At what gestational age does the source state that fingernails become identifiable?",
    a: "At 17 weeks of gestation.",
    e: "The source specifies the 17th week.",
    p: "934"
  },

  {
    id: "hand-volkmann-anterior-interosseous",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Does Volkmann ischemic contracture involve the anterior interosseous nerve according to the source?",
    a: "No.",
    e: "The source gives a direct negative answer.",
    p: "938"
  },

  {
    id: "hand-lunate-dislocation-classification",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source classify lunate dislocations?",
    a: "Midcarpal lunocapitate, complete lunate and perilunate dislocations.",
    e: "These are the three categories listed in the source.",
    p: "937"
  },

  {
    id: "hand-complete-lunate-vs-perilunate",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source distinguish a complete lunate injury from a perilunate injury?",
    a: "A complete lunate injury includes radiolunate joint dislocation.",
    e: "The source identifies concurrent radiolunate dislocation as the distinguishing feature.",
    p: "937"
  },

  {
    id: "hand-preganglionic-postganglionic-injury",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source distinguish preganglionic from postganglionic nerve injury?",
    a: "Preganglionic injury is associated with nerve-root avulsion and cannot be reconstructed with nerve repair or grafting. Sensory nerve conduction remains intact, while somatosensory-evoked potentials are absent.",
    e: "This answer follows the source's distinction and test findings.",
    p: "928"
  },

  {
    id: "hand-lumbrical-plus-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source recommend treating lumbrical-plus deformity?",
    a: "Division of the lumbrical.",
    e: "The source gives lumbrical division as treatment.",
    p: "935"
  },

  {
    id: "hand-scaphhoid-vascularity",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How is the scaphoid vascularized, and which part is most vulnerable to avascular necrosis?",
    a: "Perforators enter distally and supply the proximal part last; proximal-pole fractures therefore have a high risk of avascular necrosis.",
    e: "The vascular pattern and risk are described in the source.",
    p: "937"
  },

  {
    id: "hand-ulnar-nerve-compression-sites",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What are the common sites of ulnar nerve compression listed in the source?",
    a: "Osborne band at the cubital tunnel, Guyon canal, arcade of Struthers and the origin of flexor carpi ulnaris.",
    e: "These sites are listed in the source.",
    p: "938"
  },

  {
    id: "hand-kanavel-signs",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What are the Kanavel signs of flexor tenosynovitis?",
    a: "Fusiform finger swelling, a partially flexed resting posture, tenderness over the flexor tendon sheath and pain with passive extension.",
    e: "These are the four signs listed in the source.",
    p: "936"
  },

  {
    id: "hand-dupuytren-natatory-cord",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What deformity is caused by the natatory cord in Dupuytren disease?",
    a: "Adduction contractures of the digits; the cord passes transversely across the palm at the level of the webspaces.",
    e: "The source describes this course and effect.",
    p: "934"
  },

  {
    id: "hand-dupuytren-spiral-cord-bundle",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What effect does contraction of the spiral cord have on the digital neurovascular bundle?",
    a: "It displaces the bundle medially and superficially.",
    e: "This displacement is stated in the source.",
    p: "934"
  },

  {
    id: "hand-ulnar-nerve-gap-transposition",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What initial step does the source recommend for a traumatic ulnar nerve injury with a 2-cm gap?",
    a: "Ulnar nerve transposition to gain length; the source notes that it can provide up to 4 cm proximally and about 2 cm at the distal forearm and wrist.",
    e: "The procedure and length figures are stated in the source.",
    p: "934"
  },

  {
    id: "hand-posterior-interosseous-nerve",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is another name for the deep branch of the radial nerve?",
    a: "The posterior interosseous nerve.",
    e: "The source gives this synonym.",
    p: "938"
  },

  {
    id: "hand-lumbrical-plus-deformity",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is lumbrical-plus deformity?",
    a: "PIP extension occurs when the patient attempts to make a fist; the source associates it with FDP release, particularly of the index finger.",
    e: "The definition and described association follow the source.",
    p: "935"
  },

  {
    id: "hand-osborne-ligament",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is Osborne ligament, and why is it clinically relevant?",
    a: "A fascial band bridging the two heads of flexor carpi ulnaris and the medial epicondyle; it is a common site of ulnar nerve compression.",
    e: "The source identifies it as a common ulnar nerve compression site.",
    p: "928"
  },

  {
    id: "hand-arcade-struthers",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the arcade of Struthers?",
    a: "Fascial bands extending from the medial intermuscular septum that can compress the ulnar nerve.",
    e: "This is the source's description.",
    p: "938"
  },

  {
    id: "hand-dorsoulnar-sensation-localization",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the clinical significance of preserved dorsoulnar hand sensation in ulnar nerve compression?",
    a: "The dorsoulnar hand is supplied by ulnar nerve fibres that arise approximately 6 cm proximal to Guyon canal.",
    e: "The source uses this sensory territory to localize the level of compression.",
    p: "938"
  },

  {
    id: "hand-septic-arthritis-organism",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the most common organism causing septic arthritis of the hand or wrist in the source?",
    a: "Staphylococcus aureus; Streptococcus is listed as the next most common.",
    e: "The organism order follows the source.",
    p: "935"
  },

  {
    id: "hand-pacinian-corpuscles",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What sensation is detected by Pacinian corpuscles?",
    a: "Vibration.",
    e: "This is the sensory modality stated in the source.",
    p: "949"
  },

  {
    id: "hand-guyon-canal-symptoms",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What symptoms suggest ulnar nerve compression at Guyon canal?",
    a: "Weak grip, limited finger abduction and adduction, difficulty crossing the fingers and reduced sensation in the ulnar-sided digits.",
    e: "These symptoms are listed in the source.",
    p: "938"
  },

  {
    id: "hand-flexor-tendon-delayed-rupture",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What treatment does the source recommend for delayed rupture of a flexor tendon repair?",
    a: "Staged tendon reconstruction, beginning with placement of a Hunter rod.",
    e: "The source describes staged reconstruction with initial Hunter rod placement.",
    p: "928"
  },

  {
    id: "hand-upper-limb-development-timing",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "When does upper-extremity development begin, and when is the hand recognizable?",
    a: "Upper-extremity development begins at 4 weeks; the hand is recognizable by the fifth week.",
    e: "The timing is reproduced from the source.",
    p: "934"
  },

  {
    id: "hand-flexor-tenosynovitis-incisions",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Where does the source describe incisions for flexor tenosynovitis drainage?",
    a: "A palmar incision to inspect the proximal A1 pulley and a distal incision to visualise at least A4 and A5.",
    e: "The source describes these proximal and distal exposure points.",
    p: "936"
  },

  {
    id: "hand-parona-space-anatomy",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Where is Parona space located, and with which spaces does it communicate?",
    a: "Between pronator quadratus and the FDP tendons; it communicates with the radial and ulnar palmar bursae and the midpalmar space.",
    e: "This anatomical description follows the source.",
    p: "937"
  },

  {
    id: "hand-radial-nerve-compression-sites",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which anatomical sites can compress the radial nerve according to the source?",
    a: "Arcade of Frohse, vascular leash of Henry, ECRB, proximal supinator and distal supinator.",
    e: "The source lists these compression sites.",
    p: "938"
  },

  {
    id: "hand-dupuytren-pip-cords",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which cords are most likely to cause a PIP contracture in fifth-finger Dupuytren disease?",
    a: "Central, lateral and spiral cords.",
    e: "The source lists these three cords.",
    p: "934"
  },

  {
    id: "hand-dupuytren-mp-contracture",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which Dupuytren cord primarily causes MP joint contracture according to the source?",
    a: "The pretendinous cord.",
    e: "The source states that the pretendinous cord causes MP contracture but does not contribute to PIP contracture.",
    p: "934"
  },

  {
    id: "hand-limb-anterior-posterior-zpa",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which embryological structure determines anterior–posterior limb morphology?",
    a: "The zone of polarizing activity.",
    e: "This is the structure named in the source.",
    p: "934"
  },

  {
    id: "hand-limb-development-aer",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which embryological structure drives growth and differentiation of the developing limb?",
    a: "The apical ectodermal ridge.",
    e: "The source identifies the apical ectodermal ridge as the structure responsible for limb growth and differentiation.",
    p: "934"
  },

  {
    id: "hand-flexor-repair-best-zone",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which flexor tendon repair zone is associated with the best prognosis in the source?",
    a: "Zone V.",
    e: "The source identifies zone V.",
    p: "936"
  },

  {
    id: "hand-greater-arc-injury-bones",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which fractures may accompany a greater-arc perilunate injury?",
    a: "Radial styloid, scaphoid, capitate, hamate, triquetrum and ulnar styloid fractures.",
    e: "The source lists these associated fractures in high-energy greater-arc injuries.",
    p: "937"
  },

  {
    id: "hand-human-bite-organism",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which organism does the source associate with human bite wounds to the hand?",
    a: "Eikenella corrodens.",
    e: "The source names this organism.",
    p: "935"
  },

  {
    id: "hand-median-nerve-compression-sites",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which sites should be released when decompressing the median nerve in the forearm and wrist?",
    a: "Lacertus fibrosus, the two heads of pronator teres, the proximal arch of FDS and the carpal canal; the source also lists the ligament of Struthers.",
    e: "The source enumerates these potential compression sites.",
    p: "937"
  },

  {
    id: "hand-ulnar-tunnel-release-structures",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which structures are divided during release of the ulnar tunnel according to the source?",
    a: "The pisohamate ligament and volar carpal ligament.",
    e: "These are the two structures named in the source.",
    p: "927"
  },

  {
    id: "hand-lesser-arc-injury-structures",
    lessonId: "hand-surgery",
    topic: "Hand Anatomy, Nerve & Tendon High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which structures are involved in a lesser-arc perilunate injury?",
    a: "The scapholunate, lunotriquetral and lunocapitate intervals.",
    e: "These intervals are listed in the source.",
    p: "937"
  },

  {
    id: "hand-syndactyly-release-timing",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "By what age does the source state that infants with syndactyly typically undergo release?",
    a: "Typically by 18 months.",
    e: "The source gives this timing.",
    p: "938"
  },

  {
    id: "hand-lymphedema-praecox-tarda",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source distinguish lymphedema praecox from lymphedema tarda?",
    a: "Lymphedema praecox is a hereditary form that typically presents around puberty, is often bilateral and has a chronic course. Lymphedema tarda is primary lymphedema that begins in middle age.",
    e: "The timing and clinical description follow the source.",
    p: "927"
  },

  {
    id: "hand-simple-vs-complex-syndactyly",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source distinguish simple from complex syndactyly?",
    a: "Complex syndactyly includes fusion of both skin and bone.",
    e: "This is the distinction given in the source.",
    p: "938"
  },

  {
    id: "hand-volkmann-population",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "In which patient group does the source describe Volkmann contracture?",
    a: "Children with supracondylar fractures associated with brachial artery compromise.",
    e: "This population and association are described in the source.",
    p: "951"
  },

  {
    id: "hand-congenital-three-common-anomalies",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What are the three most common congenital hand anomalies listed in the source?",
    a: "Polydactyly, syndactyly and trigger thumb.",
    e: "The source lists these three anomalies.",
    p: "933"
  },

  {
    id: "hand-intrinsic-plus-deformity",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What characterizes an intrinsic-plus hand deformity?",
    a: "Intrinsic muscle contracture with MP flexion and PIP extension.",
    e: "This is the posture described in the source.",
    p: "951"
  },

  {
    id: "hand-constriction-band-recurrence",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What does the source state about genetic transmission of constriction band syndrome?",
    a: "It states that there is no genetic transmission.",
    e: "This is the source's statement about recurrence risk in future siblings.",
    p: "933"
  },

  {
    id: "hand-central-ray-deficiency",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What features does the source associate with typical central hand deficiency?",
    a: "Absence of the third ray; it is usually bilateral and may be associated with cleft lip/palate, congenital heart disease, syndactyly and foot involvement.",
    e: "The associated findings are listed in the source.",
    p: "938"
  },

  {
    id: "hand-carpenter-syndrome",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What features of Carpenter syndrome are listed in the source?",
    a: "Simple syndactyly, brachydactyly, broad thumbs and craniosynostosis.",
    e: "The feature list follows the source.",
    p: "950"
  },

  {
    id: "hand-pfeiffer-syndrome",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What features of Pfeiffer syndrome are listed in the source?",
    a: "Partial syndactyly, broad thumbs and midface hypoplasia.",
    e: "The source lists these features.",
    p: "950"
  },

  {
    id: "hand-volkmann-posture",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What hand posture does the source describe in Volkmann contracture?",
    a: "Wrist flexion, thumb flexion and adduction, MP extension and PIP/DIP flexion.",
    e: "The posture is reproduced from the source.",
    p: "951"
  },

  {
    id: "hand-syndactyly-inheritance",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What inheritance pattern does the source give for syndactyly?",
    a: "Sporadic.",
    e: "The source states that syndactyly is sporadic.",
    p: "950"
  },

  {
    id: "hand-stener-lesion-definition",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is a Stener lesion of the thumb?",
    a: "The ulnar collateral ligament of the thumb MP joint tears and retracts proximally, with the adductor aponeurosis interposed and preventing healing.",
    e: "This is the anatomical description in the source.",
    p: "951"
  },

  {
    id: "hand-camptodactyly-definition",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is camptodactyly?",
    a: "A nontraumatic flexion deformity of the PIP joint, usually bilateral and involving the small finger.",
    e: "This is the source's description.",
    p: "938"
  },

  {
    id: "hand-ectrodactyly-definition",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is ectrodactyly?",
    a: "Partial or total absence of fingers, suggesting a central hand deficiency.",
    e: "This is the definition given in the source.",
    p: "938"
  },

  {
    id: "hand-boutonniere-traumatic",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the anatomical basis of traumatic boutonniere deformity?",
    a: "Central slip disruption at the PIP joint with volar migration of the lateral bands; PIP flexion is accompanied by DIP extension.",
    e: "This mechanism is described in the source.",
    p: "950"
  },

  {
    id: "hand-volkmann-late-finding",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the most frequent finding in late Volkmann contracture according to the source?",
    a: "Flexor muscle fibrosis.",
    e: "The source identifies flexor muscle fibrosis.",
    p: "951"
  },

  {
    id: "hand-radial-club-hand-type-iv-thumb",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the thumb status in type IV radial club hand according to the source?",
    a: "The thumb and radius are absent; the scaphoid and trapezium are usually absent, and index pollicization may be performed.",
    e: "These anatomical findings and the reconstructive option are stated in the source.",
    p: "954"
  },

  {
    id: "hand-radial-club-hand-ulna-centralization",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the treatment principle for the ulna in radial club hand surgery?",
    a: "Centralization of the ulna.",
    e: "The source gives this operative principle.",
    p: "954"
  },

  {
    id: "hand-stener-lesion-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What treatment does the source give for a Stener lesion?",
    a: "Open reduction and internal fixation.",
    e: "This is the treatment listed in the source.",
    p: "951"
  },

  {
    id: "hand-amniotic-band-associated-anomalies",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which associated anomalies are listed with amniotic band syndrome?",
    a: "Clubfoot, cleft lip/palate, craniofacial defects, hemangioma and meningocele.",
    e: "The list is taken from the source.",
    p: "933"
  },

  {
    id: "hand-delta-phalanx-clinodactyly",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which congenital deformity is associated with a delta phalanx?",
    a: "Clinodactyly.",
    e: "This association is stated in the source.",
    p: "950"
  },

  {
    id: "hand-retrovascular-cord-dip",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which Dupuytren cord causes DIP joint contracture according to the source?",
    a: "The retrovascular cord, located dorsal to the neurovascular bundle and palmar to Cleland ligament.",
    e: "The cord and its relationship to the neurovascular bundle are stated in the source.",
    p: "950"
  },

  {
    id: "hand-volkmann-nerve",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which nerve is most commonly involved in Volkmann contracture according to the source?",
    a: "The median nerve.",
    e: "The source identifies median nerve neuropathy as the most common.",
    p: "951"
  },

  {
    id: "hand-dupuytren-nonoperative-options",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which nonoperative options for Dupuytren disease are listed in the source?",
    a: "Collagenase, cortisone, skeletal traction and extension splinting.",
    e: "These options are listed in the source.",
    p: "955"
  },

  {
    id: "hand-radial-club-hand-associated-syndromes",
    lessonId: "hand-surgery",
    topic: "Hand Congenital & Deformity High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which syndromes does the source list as associated with radial club hand?",
    a: "VATER, Holt–Oram and TAR syndromes.",
    e: "The source lists these associations.",
    p: "954"
  },

  {
    id: "hand-thumb-mp-laceration-zone",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "A laceration over the thumb MP joint is likely to involve which extensor zone and tendon?",
    a: "Zone V; the EPL is likely to be injured.",
    e: "This is the source's anatomical association.",
    p: "953"
  },

  {
    id: "hand-absent-thumb-reconstruction-age",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "At what age does the source recommend thumb reconstruction when the thumb is completely absent?",
    a: "At 1 year of age.",
    e: "The source specifies 1 year.",
    p: "927"
  },

  {
    id: "hand-c7-compression-pattern",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does C7 nerve compression present according to the source?",
    a: "Weakness in radial-nerve-supplied muscles, including triceps, and in median-nerve-distribution muscles such as pronator teres, FCR, FDS and FPL.",
    e: "The source lists these muscle groups.",
    p: "953"
  },

  {
    id: "hand-gustilo-classification",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the Gustilo–Anderson classification describe open lower-extremity fractures?",
    a: "Type I: low-energy injury with a soft-tissue defect under 1 cm. Type II: defect over 1 cm with moderate soft-tissue damage. Type III: defect over 1 cm with extensive soft-tissue damage. IIIA: local coverage possible; IIIB: local coverage not possible; IIIC: vascular injury requiring repair.",
    e: "The card reproduces the source's classification and subtype definitions.",
    p: "927"
  },

  {
    id: "hand-slac-classification",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "How does the source classify SLAC wrist?",
    a: "Stage I: radioscaphoid; Stage II: radial midcarpal; Stage III: ulnar midcarpal; Stage IV: pancarpal.",
    e: "The stages are reproduced from the source.",
    p: "933"
  },

  {
    id: "hand-infantile-digital-fibromatosis",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What are the characteristic features and treatment of infantile digital fibromatosis?",
    a: "Rapidly growing fibrous lesions on the lateral or dorsal fingers of children, with intracytoplasmic inclusion bodies on pathology; the source gives wide excision as treatment.",
    e: "The description and treatment are stated in the source.",
    p: "927"
  },

  {
    id: "hand-crest-components",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What are the components of CREST syndrome?",
    a: "Calcinosis, Raynaud phenomenon, oesophageal dysfunction, sclerodactyly and telangiectasias.",
    e: "The acronym components are reproduced from the source.",
    p: "953"
  },

  {
    id: "hand-kite-flap-thumb",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What flap can be used to cover an exposed dorsal IP joint of the thumb?",
    a: "The kite flap.",
    e: "The source names the kite flap for this defect.",
    p: "950"
  },

  {
    id: "hand-scleroderma-hand-features",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What hand findings does the source associate with scleroderma?",
    a: "Joint stiffness and shiny oedema of the hands; dysphagia may also be associated.",
    e: "These features are listed in the source.",
    p: "953"
  },

  {
    id: "hand-initial-lymphedema-management",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What initial management does the source recommend for lymphedema?",
    a: "Elevation and compression; intermittent pneumatic compression may also be considered.",
    e: "This is the initial management listed in the source.",
    p: "927"
  },

  {
    id: "hand-kienbock-disease",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is Kienböck disease?",
    a: "Avascular necrosis of the lunate.",
    e: "This is the definition stated in the source.",
    p: "953"
  },

  {
    id: "hand-high-flow-malformation-imaging",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the best diagnostic study for a high-flow vascular malformation in an extremity according to the source?",
    a: "Magnetic resonance angiography (MRA).",
    e: "The source specifies MRA.",
    p: "938"
  },

  {
    id: "hand-slac-end-stage-scapholunate",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the end-stage result of scapholunate dissociation?",
    a: "Scapholunate advanced collapse (SLAC) wrist.",
    e: "The source identifies SLAC wrist as the end-stage result.",
    p: "953"
  },

  {
    id: "hand-littler-flap",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the Littler flap?",
    a: "A neurovascular island flap based on the digital neurovascular bundle of the long or ring finger.",
    e: "This is the source's description.",
    p: "936"
  },

  {
    id: "hand-ring-avulsion-failure",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the next step after failure of ring-avulsion replantation according to the source?",
    a: "Ray amputation, including most or all of the metacarpal.",
    e: "This is the management stated in the source.",
    p: "936"
  },

  {
    id: "hand-kite-flap-blood-supply",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What is the vascular basis of the kite flap?",
    a: "The first or second dorsal metacarpal artery.",
    e: "The source identifies either dorsal metacarpal artery as the flap's basis.",
    p: "950"
  },

  {
    id: "hand-gustilo-iiic-insensate-foot",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What management option should be considered for a Gustilo IIIC injury with an insensate foot in the source?",
    a: "Below-knee amputation.",
    e: "This is the option stated in the source.",
    p: "927"
  },

  {
    id: "hand-ra-surgery-sequence",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What operative sequence does the source recommend for patients with rheumatoid arthritis affecting multiple joints of the upper limb?",
    a: "A proximal-to-distal sequence: elbow arthroplasty before wrist arthrodesis, followed by MP joint arthroplasties.",
    e: "The sequence is reproduced from the source.",
    p: "951"
  },

  {
    id: "hand-unstable-dorsal-pip-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What procedure does the source list for unstable dorsal PIP joint dislocations?",
    a: "Volar plate arthroplasty.",
    e: "This is the treatment named in the source.",
    p: "953"
  },

  {
    id: "hand-slac-dockworker-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What procedure does the source recommend for a dockworker with SLAC wrist and radioscaphoid arthrosis?",
    a: "Scaphoid excision with four-corner arthrodesis of the lunate, capitate, hamate and triquetrum.",
    e: "The source gives this procedure for the described high-demand worker.",
    p: "933"
  },

  {
    id: "hand-distal-third-exposed-bone-flap",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What reconstruction option does the source give for a distal-third extremity defect with exposed bone?",
    a: "A fasciocutaneous flap.",
    e: "The source specifies a fasciocutaneous flap.",
    p: "935"
  },

  {
    id: "hand-perilunate-lunate-shape",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What shape does the lunate have on the AP radiograph in a perilunate dislocation according to the source?",
    a: "Triangular.",
    e: "The source gives this radiographic appearance.",
    p: "953"
  },

  {
    id: "hand-radial-nerve-palsy-tendon-transfers",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What tendon transfers does the source list for radial nerve palsy?",
    a: "Pronator teres to ECRB for wrist extension; FCR, FCU or FDS (third and fourth digits) to EDC for finger extension; and PL or FCR to EPL for thumb extension.",
    e: "The transfer options are reproduced from the source.",
    p: "933"
  },

  {
    id: "hand-volar-pip-dislocation-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What treatment does the source describe for a volar PIP dislocation with volar subluxation of the middle phalanx?",
    a: "Repair of the lateral band and central slip; the source describes this injury as classically irreducible by closed means.",
    e: "The structures and treatment are stated in the source.",
    p: "953"
  },

  {
    id: "hand-vasculitis-digital-gangrene",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What treatment does the source describe for distal fingertip gangrene in severe peripheral vasculitis?",
    a: "Venous bypass; amputation is reserved as a last resort.",
    e: "This is the sequence stated in the source.",
    p: "953"
  },

  {
    id: "hand-split-nail-treatment",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "What treatment does the source recommend for split-nail deformity?",
    a: "Full-thickness nail grafting from the toe.",
    e: "The source states that the injured nail bed does not support growth of a new nail plate and gives toe nail grafting as treatment.",
    p: "938"
  },

  {
    id: "hand-replantation-success-factors",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which factors influence the success of digit replantation according to the source?",
    a: "Mechanism of injury is most important; crush and avulsion injuries have lower success rates. Cooling the amputated part improves success.",
    e: "The source identifies mechanism and cooling as relevant factors.",
    p: "938"
  },

  {
    id: "hand-moberg-thumb-pulp",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which flap does the source list for a volar thumb-pad defect?",
    a: "A Moberg flap, a volar advancement flap composed entirely of palmar thumb skin.",
    e: "This description is taken from the source.",
    p: "933"
  },

  {
    id: "hand-thenar-flap-index-volar",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which flap does the source recommend for volar index-finger skin when dorsal skin of the long finger is unavailable?",
    a: "A thenar flap; the source notes that the index and long fingers flex easily into the thenar crease.",
    e: "This is the flap and rationale stated in the source.",
    p: "933"
  },

  {
    id: "hand-hypothenar-flap-ring-small",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which flap option does the source give for volar skin defects of the ring and small fingers?",
    a: "Hypothenar flaps.",
    e: "The source names hypothenar flaps for these defects.",
    p: "933"
  },

  {
    id: "hand-gastrocnemius-flap-coverage",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which leg defects can be covered by a gastrocnemius flap according to the source?",
    a: "Upper-third and some middle-third leg defects.",
    e: "This is the coverage territory described in the source.",
    p: "935"
  },

  {
    id: "hand-lateral-gastrocnemius-nerve-risk",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which nerve may be injured during harvest of a lateral gastrocnemius flap?",
    a: "The common peroneal nerve; the source reports an incidence of approximately 8%.",
    e: "The nerve and approximate incidence are given in the source.",
    p: "928"
  },

  {
    id: "hand-volar-pip-dislocation-injuries",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which structures are injured in a volar PIP joint dislocation according to the source?",
    a: "The volar plate, collateral ligament and accessory collateral ligament.",
    e: "These structures are listed in the source.",
    p: "953"
  },

  {
    id: "hand-failed-mcp-reduction-structures",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which structures may prevent closed reduction of a dorsal index MCP joint dislocation?",
    a: "The lumbrical muscle, volar plate and FDP tendon.",
    e: "These are the structures listed in the source.",
    p: "938"
  },

  {
    id: "hand-syndactyly-common-webspace",
    lessonId: "hand-surgery",
    topic: "Hand Trauma & Reconstruction High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and extremity surgery",
    q: "Which webspace is most frequently affected by syndactyly in the source?",
    a: "The third webspace.",
    e: "This is the webspace identified in the source.",
    p: "950"
  },

  {
    id: "hand-acute-cts-after-distal-radius-orif",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "After distal radius fracture fixation, what may cause thumb pain and numbness, and what treatment does the source list?",
    a: "Acute carpal tunnel syndrome; the source lists carpal tunnel release.",
    e: "This diagnosis and treatment are stated in the source.",
    p: "954"
  },

  {
    id: "hand-boutonniere-stage-one",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "How does the source manage a stage I boutonnière deformity?",
    a: "Splint the PIP joint at 0 degrees.",
    e: "This is the treatment stated in the source.",
    p: "955"
  },

  {
    id: "hand-moberg-advancement-length",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What advancement distance does the source give for a Moberg flap?",
    a: "Approximately 1.5 cm.",
    e: "The source gives this advancement distance.",
    p: "955"
  },

  {
    id: "hand-anatomic-snuffbox-borders",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What are the tendon borders of the anatomical snuffbox?",
    a: "Volar border: APL and EPB. Dorsal border: EPL.",
    e: "The source lists these tendons as the borders.",
    p: "953"
  },

  {
    id: "hand-glomus-tumour-clinical-sign",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What clinical finding may be seen with a glomus tumour of the nail bed?",
    a: "Blue discolouration of the nail bed and distal phalanx erosion.",
    e: "These findings are listed in the source.",
    p: "952"
  },

  {
    id: "hand-thenar-flap-fingertip-defects",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What defects does the source describe as indications for a thenar flap?",
    a: "Coverage of fingertip defects of the index and middle fingers.",
    e: "This is the indication stated in the source.",
    p: "955"
  },

  {
    id: "hand-camitz-opponensplasty",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What does the Camitz opponensplasty involve according to the source?",
    a: "Transfer of palmaris longus to assist thumb abduction/opposition.",
    e: "The source describes palmaris longus transfer as an abductorplasty.",
    p: "954"
  },

  {
    id: "hand-thumb-osteomyelitis-after-epl",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What procedure does the source describe for osteomyelitis of the thumb proximal phalanx after EPL repair?",
    a: "Decortication, removal of all affected bone and IV antibiotics.",
    e: "These treatment elements are listed in the source.",
    p: "952"
  },

  {
    id: "hand-venous-arterialization-before-amputation",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What procedure may be considered before amputation in severe ischaemic peripheral vascular disease according to the source?",
    a: "Distal venous arterialisation bypass.",
    e: "The source lists this procedure.",
    p: "954"
  },

  {
    id: "hand-giant-cell-tumour-radiograph",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What radiographic appearance does the source describe for giant cell tumours of the hand?",
    a: "Radiolucent, expansile lesions of the epiphysis; the source notes that the tumour may be multifocal.",
    e: "This appearance is described in the source.",
    p: "955"
  },

  {
    id: "hand-pantrapezial-arthritis-xray",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What radiographic findings does the source describe in pantrapezial arthritis?",
    a: "Narrowing and arthritic changes at the CMC and STT joints.",
    e: "These findings are listed in the source.",
    p: "955"
  },

  {
    id: "hand-adactyly-toe-transfer",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What reconstruction does the source suggest for a 2-year-old with a functional thumb but absence of the other digits at the MP level?",
    a: "Second toe-to-hand transfer.",
    e: "This is the procedure specified in the source scenario.",
    p: "952"
  },

  {
    id: "hand-thumb-intrinsics-extension",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "What role do the intrinsic muscles have in thumb extension according to the source?",
    a: "They can extend the thumb IP joint to a neutral position.",
    e: "This function is stated in the source.",
    p: "953"
  },

  {
    id: "hand-mucous-cyst-location",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Where are mucous cysts typically located in the hand?",
    a: "At the DIP joint; the source describes them as ganglia associated with Heberden nodes.",
    e: "This location and association are stated in the source.",
    p: "952"
  },

  {
    id: "hand-giant-cell-tumour-location",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Where does the source describe giant cell tumours of the hand as occurring?",
    a: "The palmar wrist, hand and fingers.",
    e: "These locations are listed in the source.",
    p: "952"
  },

  {
    id: "hand-posterior-interosseous-nerve-location",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Where is the posterior interosseous nerve located at the wrist?",
    a: "Deep to the extensor tendons, in the radial floor of the fourth compartment, ulnar and deep to EPL.",
    e: "This anatomical relationship is described in the source.",
    p: "955"
  },

  {
    id: "hand-last-carpal-ossification",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which carpal bone is last to appear on radiographs, and at what age does the source give its appearance?",
    a: "The pisiform, at approximately 6.5 years.",
    e: "The bone and age are stated in the source.",
    p: "955"
  },

  {
    id: "hand-earliest-carpal-ossification",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which carpal bones are first visible on radiographs according to the source?",
    a: "The capitate and hamate.",
    e: "The source identifies these as the earliest visible carpal bones.",
    p: "955"
  },

  {
    id: "hand-calcaneal-osteomyelitis-imaging",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which imaging study does the source list for evaluation of calcaneal osteomyelitis?",
    a: "MRI.",
    e: "The source specifies MRI.",
    p: "952"
  },

  {
    id: "hand-huber-opponensplasty",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which muscle is used in the Huber opponensplasty?",
    a: "Abductor digiti minimi.",
    e: "The source names this muscle.",
    p: "954"
  },

  {
    id: "hand-digital-nerve-graft-source",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which nerve graft does the source suggest for a 2.7-cm digital nerve defect?",
    a: "The terminal branch of the posterior interosseous nerve.",
    e: "This donor nerve is named in the source.",
    p: "955"
  },

  {
    id: "hand-recurrent-paronychia-organism",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which organism does the source associate with recurrent paronychia?",
    a: "Candida albicans.",
    e: "The source names this organism.",
    p: "955"
  },

  {
    id: "hand-bunnell-opponensplasty",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which tendon is transferred in the Bunnell opponensplasty?",
    a: "The ring-finger FDS tendon.",
    e: "This is the transfer named in the source.",
    p: "954"
  },

  {
    id: "hand-burkhalter-opponensplasty",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which tendon is transferred in the Burkhalter opponensplasty?",
    a: "The EIP tendon.",
    e: "The source identifies EIP transfer.",
    p: "954"
  },

  {
    id: "hand-phalen-miller-opponensplasty",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Which tendon transfer is described as the Phalen–Miller opponensplasty?",
    a: "Transfer of the ECU tendon.",
    e: "This is the transfer given in the source.",
    p: "954"
  },

  {
    id: "hand-moberg-digits-limitation",
    lessonId: "hand-surgery",
    topic: "Hand & Wrist Clinical Problems High Yield",
    world: "Hand Surgery",
    sectionId: "hand-surgery",
    sectionTitle: "Hand and wrist clinical problems",
    q: "Why does the source state that a Moberg-type advancement flap cannot be used in the fingers?",
    a: "The digits do not have the dual arterial supply described for the thumb.",
    e: "This is the anatomical limitation stated in the source.",
    p: "955"
  },

  {
    id: "facial-nerve-distal-stimulation-window",
    lessonId: "facial-nerve-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "After facial nerve transection, for how long may the distal nerve stump remain electrically stimulable?",
    a: "The source describes approximately 72 hours, but this is a historical teaching point rather than a rigid clinical deadline.",
    e: "If immediate repair is not possible, identify and preserve the nerve ends. Timing and repair strategy depend on injury pattern, viability and operative findings.",
    p: "899"
  },

  {
    id: 'microtia-inner-ear-hearing',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Does microtia usually imply an associated inner-ear malformation?',
    a: 'No. The inner ear is often preserved; conductive hearing loss commonly relates to external or middle-ear abnormalities.',
    e: 'Do not assume normal hearing: arrange age-appropriate audiological assessment and evaluate the external auditory canal and middle ear.',
    p: '880',
  },

  {
    id: 'microtia-developmental-window',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'During which developmental period can microtia result from auricular maldevelopment?',
    a: 'During the first trimester, approximately 4.5–10 weeks of gestation.',
    e: 'This is a high-yield embryological window from the source. Clinical assessment should also look for associated craniofacial and systemic anomalies.',
    p: '883',
  },

  {
    id: 'antia-buch-helical-rim',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'For which auricular defects is the Antia–Buch flap useful?',
    a: 'Selected helical-rim defects, using adjacent chondrocutaneous advancement from the helical and postauricular regions.',
    e: 'Plan the advancement to preserve helical continuity and avoid excessive ear shortening or distortion. Defect size and location determine whether another reconstruction is preferable.',
    p: '880',
  },

  {
    id: "mandibular-osteoradionecrosis-fracture",
    lessonId: "mandibular-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "How is advanced mandibular osteoradionecrosis with a pathological fracture generally treated?",
    a: "Segmental mandibulectomy with vascularised free-tissue reconstruction is often required.",
    e: "Define the extent of necrotic bone and soft-tissue disease. Reconstruction must restore continuity, lining and external coverage while considering prior radiotherapy and recipient vessels.",
    p: "899"
  },

  {
    id: 'upper-ear-burn-framework',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'How may a chronic complete upper-auricular defect after a burn be reconstructed?',
    a: 'Restore the framework with costal cartilage, cover it with a temporoparietal fascia flap and provide skin graft coverage.',
    e: 'Assess the scarred recipient bed, hairline, vascularity and available skin. The framework, vascularised cover and external skin are separate reconstructive requirements.',
    p: '883',
  },

  {
    id: "central-upper-lip-large-defect",
    lessonId: "lip-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "How may a defect involving approximately 75% of the central upper lip be reconstructed?",
    a: "A combination of bilateral Karapandzic flaps and a central Abbe flap may be used in selected cases.",
    e: "Plan oral aperture, sphincter function, vermilion alignment, philtral anatomy and microstomia risk. The exact design depends on defect geometry and tissue availability.",
    p: "899"
  },

  {
    id: 'avulsed-pinna-arterial-anastomosis',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'On which surface of an avulsed pinna are arterial anastomoses most appropriately sought?',
    a: 'On the posterior surface, where the larger auricular arteries enter the pinna.',
    e: 'The source highlights posterior entry of the larger vessels. In replantation, assess the mechanism, ischaemia time, available vessels and venous outflow, and plan microsurgical salvage urgently.',
    p: '880',
  },

  {
    id: 'involutional-ectropion-mechanism',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What anatomical changes contribute to involutional lower-eyelid ectropion?',
    a: 'Horizontal lid laxity, canthal tendon attenuation and disinsertion or laxity of the lower-lid retractors.',
    e: 'Examine snap-back, distraction, medial and lateral canthal tendon support, and the position of the punctum. Identify all contributing components before choosing repair.',
    p: '883',
  },

  {
    id: 'jones-test-dcr-interpretation',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What does a negative Jones I test followed by dye recovery on Jones II suggest?',
    a: 'The drainage pathway is not functioning normally, but irrigation demonstrates a patent route into the nose.',
    e: 'Interpret the result with the irrigation endpoint and clinical findings; the source associates this pattern with nasolacrimal duct obstruction and consideration of DCR.',
    p: '883–884',
  },

  {
    id: "upper-lip-philtrum-abbe-flap",
    lessonId: "lip-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "What is a useful reconstructive option for a tight, deficient philtrum after bilateral cleft lip repair?",
    a: "A central Abbe flap may help recreate philtral tissue and improve upper-lip length and competence in selected cases.",
    e: "Plan the flap around oral competence, lip proportions, pedicle division timing and the lower-lip donor site. Avoid over-tightening or reducing oral aperture.",
    p: "903"
  },

  {
    id: 'cryptotia-release-reconstruction',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What is the reconstructive principle for cryptotia?',
    a: 'Release the buried superior auricle and recreate the retroauricular sulcus with local tissue or skin graft coverage.',
    e: 'The exact technique depends on skin deficiency and cartilage position. The source describes detachment from the temporal skin and a retroauricular skin graft.',
    p: '881',
  },

  {
    id: 'chemical-burn-cicatricial-ectropion',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What may be required for chronic ectropion with anterior lamellar shortage after a chemical burn?',
    a: 'Release the scar contracture and replace deficient anterior lamella with a full-thickness skin graft.',
    e: 'Restore adequate skin length and support. Assess the posterior lamella and canthal tendons as well; a skin graft alone is not sufficient if deeper shortening or horizontal laxity persists.',
    p: '883',
  },

  {
    id: 'orbital-floor-orif-posterior-lamella-shortening',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What may cause chronic lower-lid retraction after orbital floor ORIF?',
    a: 'Shortening or scarring of the posterior lamella, including the capsulopalpebral fascia and conjunctiva.',
    e: 'Assess vertical shortage, canthal support and midface position. Reconstruction may require scar release and posterior lamellar lengthening with appropriate support.',
    p: '885',
  },

  {
    id: 'microtia-reconstruction-timing-canal',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'What timing and sequencing principles are given for microtia reconstruction?',
    a: 'The source describes auricular reconstruction around 6–7 years; canal creation is usually staged after the auricle.',
    e: 'Treat this as a source-era guide, not a universal rule. Timing depends on framework choice, rib-cartilage maturity, anatomy, hearing needs and the reconstructive team’s protocol.',
    p: '882',
  },

  {
    id: "facial-reanimation-gracilis-vector",
    lessonId: "facial-reanimation",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "What vector should a free gracilis transfer reproduce for smile reanimation?",
    a: "The vector should approximate the pull of the zygomaticus major muscle.",
    e: "Position the muscle and its insertion to create a natural smile vector. Consider timing, nerve source, excursion, tension and rehabilitation.",
    p: "899"
  },

  {
    id: "marginal-vs-segmental-mandibulectomy",
    lessonId: "mandibular-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "When may marginal rather than segmental mandibulectomy be considered for oral cancer?",
    a: "Marginal mandibulectomy may be considered when tumour abuts the mandible without invading its medullary bone and adequate clearance is achievable; bone invasion generally requires segmental resection.",
    e: "The decision depends on imaging, intraoperative findings, tumour biology, mandibular height and the ability to obtain clear margins. Do not use a single contact-versus-invasion rule without full assessment.",
    p: "898"
  },

  {
    id: "bone-anchored-hearing-aid-ear-reconstruction",
    lessonId: "ear-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "When should placement of a bone-anchored hearing device be coordinated with microtia reconstruction?",
    a: "It is generally planned after the auricular reconstruction when the implant site may overlap the operative field or future framework position.",
    e: "Coordinate the sequence with otology and the reconstructive team. Assess hearing rehabilitation needs and the planned incision, framework and mastoid anatomy.",
    p: "898"
  },

  {
    id: 'common-canaliculus-medial-canthal-tendon',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Where does the common canaliculus enter the lacrimal sac relative to the medial canthal tendon?',
    a: 'It enters the lacrimal sac posterior to the medial canthal tendon.',
    e: 'This relationship is important during medial canthal and lacrimal surgery. Protect the canaliculi and lacrimal sac when dissecting around the medial canthus.',
    p: '883',
  },

  {
    id: "medial-canthus-reconstruction-fixation",
    lessonId: "eyelid-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "Where should the medial canthal tendon be reattached in reconstruction?",
    a: "Posterior and superior to the posterior crest of the lacrimal fossa, restoring the normal posterior vector.",
    e: "Accurate posterior positioning is essential to avoid telecanthus and poor eyelid apposition. Assess the lacrimal drainage system and medial orbital support.",
    p: "897"
  },

  {
    id: 'auricular-hillocks-derivatives',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Which auricular structures arise from the first and second arch hillocks?',
    a: 'First arch: tragus, helical root and superior helix. Second arch: antihelix, antitragus, inferior helix and lobule.',
    e: 'The six hillocks form around the first pharyngeal cleft. Their fusion and migration help explain the complex anatomy of congenital auricular anomalies.',
    p: '881',
  },

  {
    id: "facial-nerve-parotid-landmark",
    lessonId: "head-neck-parotid",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "Which bony landmark can help identify the facial nerve trunk during parotid surgery?",
    a: "The tympanomastoid suture is a useful landmark for locating the facial nerve trunk.",
    e: "Combine landmarks with careful dissection and stimulation as appropriate. Anatomical variation is common; never rely on a single landmark alone.",
    p: "918"
  },

  {
    id: 'goldenhar-microtia-association',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Which findings are classically associated with Goldenhar syndrome?',
    a: 'Hemifacial microsomia, microtia, preauricular tags or sinuses, mandibular hypoplasia and cervical vertebral anomalies.',
    e: 'Also called oculo-auriculo-vertebral spectrum. Assess hearing, eyes, facial skeletal development and the cervical spine as part of multidisciplinary care.',
    p: '881',
  },

  {
    id: "hemiglossectomy-radial-forearm-flap",
    lessonId: "tongue-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "Which free flap is commonly suited to a hemiglossectomy defect?",
    a: "A radial forearm free flap is a common option because it provides thin, pliable tissue with a long pedicle.",
    e: "The final choice depends on defect volume, tongue mobility, donor-site factors and the need to restore speech and swallowing.",
    p: "897"
  },

  {
    id: 'nasal-skin-vascular-supply',
    lessonId: 'head-neck-nasal-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Which internal- and external-carotid branches contribute to nasal skin vascularity?',
    a: 'External carotid: facial artery branches, including lateral nasal and superior labial. Internal carotid: dorsal nasal and anterior ethmoidal branches.',
    e: 'The nasal skin has a rich anastomotic network. Vascularity varies by region and prior surgery; plan incisions and flaps with the relevant pedicle and tissue layers in mind.',
    p: '879',
  },

  {
    id: "nasal-lining-mucoperichondrial-flap",
    lessonId: "nasal-reconstruction",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "Which local tissue may provide lining for a large full-thickness nasal sidewall defect?",
    a: "A mucoperichondrial flap based on the anterior ethmoidal arterial supply may provide lining in selected defects.",
    e: "A full-thickness nasal reconstruction requires lining, structural support and external cover. Confirm the defect extent and vascular pedicle before choosing the lining flap.",
    p: "898"
  },

  {
    id: "branchial-fistula-hypoglossal-risk",
    lessonId: "head-neck-congenital",
    topic: "Reconstructive High Yield",
    world: "Head & Neck",
    sectionId: "reconstructive-high-yield",
    sectionTitle: "Reconstructive anatomy, flaps and functional restoration",
    q: "Which nerve may be at risk during excision of a second branchial cleft fistula?",
    a: "The hypoglossal nerve (CN XII) may be at risk because the tract courses superiorly in the neck and crosses its path.",
    e: "Map the tract and adjacent carotid, hypoglossal and glossopharyngeal anatomy. Protect the nerve during complete excision.",
    p: "899"
  },

  {
    id: 'auricular-sensory-nerve-territories',
    lessonId: 'head-neck-ear-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Which nerves supply the superior cranial ear and the concha/posterior external canal?',
    a: 'Lesser occipital nerve: superior cranial surface. Auricular branch of vagus (Arnold nerve): concha and posterior external canal.',
    e: 'Also remember the great auricular nerve over much of the lower auricle and the auriculotemporal nerve over the anterosuperior external ear.',
    p: '882–883',
  },

  {
    id: 'involutional-ectropion-correction',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Which operations may correct involutional ectropion?',
    a: 'Lateral canthal tightening or canthoplasty, often with a lateral tarsal strip; selected cases need a lateral wedge.',
    e: 'Treat horizontal laxity and retractor disinsertion when present. Add medial spindle or anterior lamellar lengthening only when the examination identifies those specific problems.',
    p: '883',
  },

  {
    id: 'facial-palsy-eyelid-protection',
    lessonId: 'eyelid-reconstruction',
    topic: 'Reconstructive High Yield',
    world: 'Head & Neck',
    sectionId: 'reconstructive-high-yield',
    sectionTitle: 'Reconstructive anatomy, flaps and functional restoration',
    q: 'Why is eyelid protection essential in facial nerve palsy?',
    a: 'Orbicularis weakness causes lagophthalmos and may cause paralytic ectropion, exposing the cornea.',
    e: 'Assess corneal sensation and exposure. Use lubrication and nocturnal protection, and escalate to temporary or definitive eyelid loading, canthal support or tarsorrhaphy when required.',
    p: '884',
  },

  {
    id: "micro-lcfa-origin",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "From which artery does the lateral circumflex femoral artery arise?",
    a: "The profunda femoris artery.",
    e: "This origin is stated in the source.",
    p: "962"
  },

  {
    id: "micro-saphenous-artery-origin",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "From which artery does the saphenous artery arise?",
    a: "The descending genicular artery.",
    e: "This origin is stated in the source.",
    p: "962"
  },

  {
    id: "micro-anticoagulation-patency",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Has a particular anticoagulation regimen or suture technique been consistently proven to improve microsurgical anastomotic patency or free-flap survival?",
    a: "No. The source states that no form of anticoagulation or suture technique has been consistently proven superior.",
    e: "This is the conclusion stated in the source.",
    p: "960"
  },

  {
    id: "micro-reversed-sural-pivot",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "How far above the lateral malleolus should the reversed sural flap pivot be placed according to the source?",
    a: "At least 5 cm above the lateral malleolus.",
    e: "The source gives this distance to reduce the risk of disrupting peroneal perforators.",
    p: "974"
  },

  {
    id: "micro-diep-trunk-flexion",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What change in trunk flexion strength does the source describe after DIEP harvest?",
    a: "A decrease in flexion strength.",
    e: "This is the functional change listed in the source.",
    p: "974"
  },

  {
    id: "micro-diep-tram-analgesia",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What difference in postoperative analgesic use does the source report between DIEP and free TRAM breast reconstruction?",
    a: "Less postoperative analgesic use after DIEP flap reconstruction.",
    e: "The source reports lower analgesic use with DIEP.",
    p: "974"
  },

  {
    id: "micro-sfa-becomes-popliteal",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What does the superficial femoral artery become at the knee?",
    a: "The popliteal artery.",
    e: "The source gives this continuation.",
    p: "962"
  },

  {
    id: "micro-alt-arterial-supply",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What is the arterial supply of the anterolateral thigh flap in the source?",
    a: "The descending branch of the lateral circumflex femoral artery.",
    e: "This is the vessel listed in the source.",
    p: "961"
  },

  {
    id: "micro-tfl-arterial-supply",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What is the arterial supply of the tensor fascia lata flap?",
    a: "The ascending branch of the lateral circumflex femoral artery.",
    e: "This is the vessel listed in the source.",
    p: "961"
  },

  {
    id: "micro-lateral-arm-flap-supply",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What is the blood supply of the lateral arm flap and reverse lateral arm flap?",
    a: "Lateral arm flap: posterior radial collateral artery. Reverse lateral arm flap: radial recurrent artery.",
    e: "The source distinguishes these two arterial supplies.",
    p: "959"
  },

  {
    id: "micro-parascapular-flap-supply",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What is the blood supply of the parascapular flap?",
    a: "The circumflex scapular artery.",
    e: "This is the vessel named in the source.",
    p: "981"
  },

  {
    id: "micro-gracilis-arterial-supply",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What is the dominant arterial supply of the gracilis flap?",
    a: "The ascending branch of the medial circumflex femoral artery.",
    e: "The source specifies the ascending branch of the medial circumflex artery.",
    p: "961"
  },

  {
    id: "micro-gracilis-type-pedicles",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What Mathes–Nahai muscle-flap type is the gracilis, and what supplies its secondary pedicle?",
    a: "Type II; the secondary pedicle is supplied by the superficial femoral artery and vein.",
    e: "The source describes one dominant and one secondary pedicle and names the secondary vessels.",
    p: "969"
  },

  {
    id: "micro-gracilis-motor-innervation",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What nerve supplies motor innervation to the gracilis muscle?",
    a: "The anterior branch of the obturator nerve.",
    e: "The source states that the nerve travels between adductor longus and adductor brevis.",
    p: "984"
  },

  {
    id: "micro-tfl-motor-innervation",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What nerve supplies motor innervation to the tensor fascia lata?",
    a: "The inferior branch of the superior gluteal nerve.",
    e: "This is the motor supply listed in the source.",
    p: "984"
  },

  {
    id: "micro-reversed-radial-forearm-venous-drainage",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What provides venous drainage for the reversed radial forearm flap?",
    a: "The radial venae comitantes.",
    e: "The source identifies these veins.",
    p: "982"
  },

  {
    id: "micro-sickle-cell-risk",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "What vascular risk does the source identify for microsurgery in patients with sickle cell disease?",
    a: "Sludging that can compromise flap perfusion.",
    e: "The source describes sludging as the vascular concern.",
    p: "960"
  },

  {
    id: "micro-thrombotic-complications-window",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "When do approximately 90% of thrombotic complications in microsurgery occur?",
    a: "During the first 24 hours.",
    e: "The source gives the first 24 hours as the period in which most thrombotic complications occur.",
    p: "961"
  },

  {
    id: "micro-free-flap-compromise-timing",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "When is vascular compromise most likely to occur after free-flap reconstruction according to the source?",
    a: "At 1–2 days.",
    e: "The source gives this postoperative interval.",
    p: "961"
  },

  {
    id: "micro-radial-forearm-osteocutaneous-perforators",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Where do perforators arise to supply the osteocutaneous radial forearm flap?",
    a: "Between brachioradialis and flexor carpi radialis.",
    e: "The source identifies this interval.",
    p: "949"
  },

  {
    id: "micro-sural-nerve-vein-relation",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Where does the sural nerve lie in relation to the short saphenous vein in the source description?",
    a: "Lateral to the superficial sural artery and the short saphenous vein.",
    e: "This anatomical relationship is stated in the source.",
    p: "974"
  },

  {
    id: "micro-abdominal-flap-morbidity",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which abdominal breast flap has the greatest and lowest functional morbidity in the source?",
    a: "Greatest: bilateral pedicled TRAM. Lowest: free SIEA flap.",
    e: "The comparison is reproduced from the source.",
    p: "961"
  },

  {
    id: "micro-gastrocnemius-flap-arteries",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which arteries supply the gastrocnemius muscle flap?",
    a: "The medial and lateral sural arteries.",
    e: "The source lists both sural arteries.",
    p: "980"
  },

  {
    id: "micro-rectus-femoris-pedicle",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which artery supplies the rectus femoris flap in the source?",
    a: "The lateral circumflex femoral artery.",
    e: "This vessel is listed in the source.",
    p: "969"
  },

  {
    id: "micro-vastus-lateralis-pedicle",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which artery supplies the vastus lateralis flap in the source?",
    a: "The lateral circumflex femoral artery.",
    e: "This vessel is listed in the source.",
    p: "969"
  },

  {
    id: "micro-diep-fat-necrosis",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which flap does the source associate with greater fat necrosis: DIEP or free TRAM?",
    a: "DIEP.",
    e: "The source identifies DIEP as having greater fat necrosis.",
    p: "974"
  },

  {
    id: "micro-tram-abdominal-wall-morbidity",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which flap has greater abdominal-wall morbidity: free TRAM or DIEP?",
    a: "Free TRAM.",
    e: "The source identifies free TRAM as having greater abdominal-wall morbidity.",
    p: "974"
  },

  {
    id: "micro-gluteal-thigh-flap-ischial",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which flap may be used for an ischial pressure sore when the ipsilateral profunda femoris artery has previously been ligated?",
    a: "The gluteal thigh flap, based on the inferior gluteal artery.",
    e: "This is the flap and pedicle specified in the source.",
    p: "982"
  },

  {
    id: "micro-lateral-arm-sensate-bone-flap",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which free flap can provide bone and a sensate skin paddle for floor-of-mouth reconstruction?",
    a: "The lateral arm flap; the source lists the radial collateral artery and posterior brachial cutaneous nerve (C5–C6).",
    e: "These flap components are stated in the source.",
    p: "981"
  },

  {
    id: "micro-scapular-flap-skin-bone-mobility",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which head-and-neck free flap allows the greatest movement of skin in relation to bone according to the source?",
    a: "The scapular free flap.",
    e: "The source identifies the scapular free flap.",
    p: "983"
  },

  {
    id: "micro-carbonaceous-facial-debris-laser",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which laser does the source recommend for carbonaceous material embedded in facial skin?",
    a: "Nd:YAG laser.",
    e: "The source also mentions road asphalt and amateur tattoo ink as examples.",
    p: "962"
  },

  {
    id: "micro-alt-muscle-harvest",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which muscle may be included with an anterolateral thigh flap?",
    a: "Vastus lateralis.",
    e: "The source identifies vastus lateralis.",
    p: "961"
  },

  {
    id: "micro-rectus-femoris-motor-innervation",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which nerve supplies the rectus femoris muscle?",
    a: "The femoral nerve.",
    e: "The source identifies the femoral nerve.",
    p: "984"
  },

  {
    id: "micro-lateral-arm-humerus",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which part of the humerus is used in the lateral arm flap?",
    a: "The posterolateral portion.",
    e: "This is the anatomical portion given in the source.",
    p: "981"
  },

  {
    id: "micro-type-three-muscle-flaps",
    lessonId: "microsurgery",
    topic: "Microsurgery & Flap High Yield",
    world: "Microsurgery and flap surgery",
    sectionId: "microsurgery",
    sectionTitle: "Microsurgery and flap surgery",
    q: "Which two muscle flaps does the source give as examples of type III muscle flaps?",
    a: "Gluteus maximus and rectus abdominis.",
    e: "The source lists both as type III muscle flaps with dual dominant pedicles.",
    p: "970"
  },

  {
    id: "lambdoid-vs-positional-plagiocephaly",
    lessonId: "craniosynostosis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "craniosynostosis-and-skull-shape-patterns",
    sectionTitle: "Craniosynostosis and skull-shape patterns",
    q: "How can lambdoid synostosis be distinguished clinically from deformational posterior plagiocephaly?",
    a: "Lambdoid synostosis typically produces a trapezoid skull, occipital flattening, a palpable suture ridge and inferior displacement of the ear. Positional plagiocephaly more often produces a parallelogram shape with anterior displacement of the ipsilateral ear.",
    e: "Use overall skull shape, ear position, mastoid prominence and suture examination; confirm uncertain cases with appropriate imaging.",
    p: "913–914"
  },

  {
    id: "sna-snb-differential",
    lessonId: "orthognathic-surgery",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "orthognathic-assessment-and-facial-proportions",
    sectionTitle: "Orthognathic assessment and facial proportions",
    q: "How do SNA and SNB help distinguish maxillary retrusion from mandibular retrusion?",
    a: "A reduced SNA with a relatively normal SNB suggests maxillary retrusion; a normal SNA with reduced SNB suggests mandibular retrusion.",
    e: "Interpret angles alongside occlusion, facial profile, vertical pattern and dentoalveolar compensation. Population norms and cranial-base variation limit reliance on a single measurement.",
    p: "911, 922"
  },

  {
    id: "primary-palate-embryology",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "cleft-embryology-and-anatomy",
    sectionTitle: "Cleft embryology and anatomy",
    q: "How does the primary palate develop, and what causes a primary palate cleft?",
    a: "The primary palate develops from the intermaxillary segment; clefting reflects failure of normal fusion between the medial nasal and maxillary components.",
    e: "The primary palate includes the premaxillary region anterior to the incisive foramen. Distinguish primary from secondary palate defects when describing a cleft.",
    p: "897, 917"
  },

  {
    id: "vertical-maxillary-excess-treatment",
    lessonId: "orthognathic-surgery",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "orthognathic-assessment-and-facial-proportions",
    sectionTitle: "Orthognathic assessment and facial proportions",
    q: "How is significant vertical maxillary excess with a retruded chin commonly corrected?",
    a: "Le Fort I maxillary impaction, with genioplasty when required to improve chin projection and lower facial balance.",
    e: "Plan using incisor show, lip competence, occlusion, maxillary position, mandibular autorotation and facial proportions. The operation must be based on cephalometric and clinical assessment.",
    p: "915"
  },

  {
    id: "cleft-lip-alar-displacement",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "cleft-embryology-and-anatomy",
    sectionTitle: "Cleft embryology and anatomy",
    q: "In a complete unilateral cleft lip, in which direction is the affected alar base displaced?",
    a: "Laterally, inferiorly and posteriorly.",
    e: "The deficient piriform rim contributes to loss of alar support. Assess the nasal floor, septum, alar cartilage, columella and maxillary segment position.",
    p: "905"
  },

  {
    id: "hemifacial-microsomia-macrostomia-priority",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "tessier-clefts-and-craniofacial-microsomia",
    sectionTitle: "Tessier clefts and craniofacial microsomia",
    q: "In an infant with hemifacial microsomia and macrostomia, which deformity may be prioritised for early correction?",
    a: "Macrostomia may be corrected early to restore oral competence and commissure anatomy; skeletal reconstruction is planned according to growth and functional needs.",
    e: "Treatment is staged and individualised. Assess the mandible, soft tissue, facial nerve, ear and hearing, airway and feeding.",
    p: "907"
  },

  {
    id: "frontonasal-encephalocele-communication",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "congenital-nasal-masses-and-midline-lesions",
    sectionTitle: "Congenital nasal masses and midline lesions",
    q: "Through which structure may a frontonasal encephalocele communicate with the cranial cavity?",
    a: "The foramen cecum region.",
    e: "A midline nasal mass must be investigated for intracranial communication before biopsy or excision. MRI and CT are selected according to the suspected soft-tissue and bony anatomy.",
    p: "918"
  },

  {
    id: "treacher-collins-phenotype",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "syndromic-craniosynostosis-and-craniofacial-dysplasia",
    sectionTitle: "Syndromic craniosynostosis and craniofacial dysplasia",
    q: "What are the characteristic craniofacial findings in Treacher Collins syndrome?",
    a: "Malar and mandibular hypoplasia, micrognathia, down-slanting palpebral fissures, lower-eyelid coloboma and external-ear abnormalities.",
    e: "It is commonly associated with first- and second-arch developmental abnormalities and may cause airway, feeding, hearing and ocular problems. The source describes an autosomal-dominant inheritance pattern.",
    p: "905, 909"
  },

  {
    id: "pierre-robin-sequence-triad",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "pierre-robin-sequence-and-neonatal-airway",
    sectionTitle: "Pierre Robin sequence and neonatal airway",
    q: "What are the defining features of Pierre Robin sequence?",
    a: "Micrognathia or retrognathia, glossoptosis and upper-airway obstruction; cleft palate is frequently associated.",
    e: "The immediate concern is airway compromise, especially during sleep and feeding. Assess respiratory effort, oxygenation, feeding and associated airway anomalies.",
    p: "908, 912"
  },

  {
    id: "craniofacial-distraction-zones",
    lessonId: "distraction-osteogenesis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "distraction-osteogenesis-principles",
    sectionTitle: "Distraction osteogenesis principles",
    q: "What are the principal histological zones within a distraction gap?",
    a: "A central fibrous zone, adjacent transitional zones of progressive ossification, and peripheral zones of more mature remodelling bone.",
    e: "Successful distraction depends on stable fixation, an adequate latency period, controlled distraction rate and rhythm, and sufficient consolidation.",
    p: "905"
  },

  {
    id: "binder-syndrome-features",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "syndromic-craniosynostosis-and-craniofacial-dysplasia",
    sectionTitle: "Syndromic craniosynostosis and craniofacial dysplasia",
    q: "What are the typical features of Binder syndrome?",
    a: "Nasomaxillary hypoplasia, a flat nasal dorsum and tip, short or retracted columella, deficient anterior nasal spine and Class III malocclusion.",
    e: "Assess nasal airway, maxillary position, occlusion and facial profile. Treatment may require staged nasal and skeletal reconstruction.",
    p: "912, 923"
  },

  {
    id: "nasal-mass-differential",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "congenital-nasal-masses-and-midline-lesions",
    sectionTitle: "Congenital nasal masses and midline lesions",
    q: "What clinical features may suggest a nasal encephalocele rather than a solid congenital nasal mass?",
    a: "An encephalocele may be soft, compressible, bluish and pulsatile, and may transilluminate; a positive Furstenberg sign can occur.",
    e: "Clinical examination alone is not sufficient. Imaging is required to define intracranial communication and plan safe management.",
    p: "904"
  },

  {
    id: "secondary-palate-embryology",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "cleft-embryology-and-anatomy",
    sectionTitle: "Cleft embryology and anatomy",
    q: "What embryological failure causes a secondary cleft palate?",
    a: "Failure of the palatal shelves to elevate and fuse with each other and with the nasal septum.",
    e: "The secondary palate forms posterior to the incisive foramen. The levator muscle sling is abnormally oriented in cleft palate and must be reconstructed to restore velopharyngeal function.",
    p: "897, 917"
  },

  {
    id: "sagittal-synostosis-scaphocephaly",
    lessonId: "craniosynostosis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "craniosynostosis-and-skull-shape-patterns",
    sectionTitle: "Craniosynostosis and skull-shape patterns",
    q: "What is the characteristic skull shape in sagittal craniosynostosis?",
    a: "Scaphocephaly: a long, narrow, keel-shaped skull with anteroposterior elongation.",
    e: "Sagittal synostosis is the commonest isolated single-suture craniosynostosis. Examine the entire skull and assess for raised intracranial pressure and associated anomalies.",
    p: "906, 911–912"
  },

  {
    id: "midline-nasal-mass-imaging",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "congenital-nasal-masses-and-midline-lesions",
    sectionTitle: "Congenital nasal masses and midline lesions",
    q: "What is the essential next step before treating a congenital midline nasal mass in a child?",
    a: "Obtain appropriate imaging to exclude an intracranial connection, such as an encephalocele.",
    e: "Do not biopsy or blindly excise a suspected midline dermoid or encephalocele before defining its extent and intracranial relationship.",
    p: "899, 904, 918"
  },

  {
    id: "pierre-robin-initial-airway",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "pierre-robin-sequence-and-neonatal-airway",
    sectionTitle: "Pierre Robin sequence and neonatal airway",
    q: "What is the initial positional management for an infant with Pierre Robin sequence and tongue-base airway obstruction?",
    a: "Prone or side positioning may relieve obstruction by allowing the tongue to fall forward, with close monitoring.",
    e: "This is not a substitute for a structured airway assessment. If obstruction persists, investigate synchronous airway lesions and escalate to nasopharyngeal airway, tongue–lip adhesion, mandibular distraction or tracheostomy according to severity.",
    p: "908, 912"
  },

  {
    id: "apert-vs-crouzon",
    lessonId: "craniosynostosis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "syndromic-craniosynostosis-and-craniofacial-dysplasia",
    sectionTitle: "Syndromic craniosynostosis and craniofacial dysplasia",
    q: "What is the key clinical feature that helps distinguish Apert syndrome from Crouzon syndrome?",
    a: "Apert syndrome has characteristic syndactyly of the hands and feet; Crouzon syndrome generally has normal extremities.",
    e: "Both may have craniosynostosis, midface retrusion and exorbitism. Assess airway, vision, intracranial pressure, hearing and limb anomalies.",
    p: "907, 909, 917"
  },

  {
    id: "levator-sling-cleft-palate",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "velopharyngeal-function-and-orthognathic-planning",
    sectionTitle: "Velopharyngeal function and orthognathic planning",
    q: "What is the key muscular principle in functional cleft palate repair?",
    a: "Reconstruct the levator veli palatini into a transverse muscular sling to support velopharyngeal closure.",
    e: "The levator is the principal muscle for elevating the soft palate. Abnormal anterior insertion and orientation contribute to VPI; the tensor veli palatini is not the main muscle of velopharyngeal closure.",
    p: "922"
  },

  {
    id: "pierre-robin-escalation",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "pierre-robin-sequence-and-neonatal-airway",
    sectionTitle: "Pierre Robin sequence and neonatal airway",
    q: "What options may be considered when positioning does not adequately relieve airway obstruction in Pierre Robin sequence?",
    a: "A nasopharyngeal airway, tongue–lip adhesion, mandibular distraction osteogenesis or tracheostomy may be considered.",
    e: "Choose according to the site and severity of obstruction, polysomnography, associated airway anomalies, feeding and the infant’s overall condition. Mandibular distraction is most useful when tongue-base obstruction is driven by mandibular deficiency.",
    p: "908, 912"
  },

  {
    id: "bicoronal-synostosis-brachycephaly",
    lessonId: "craniosynostosis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "craniosynostosis-and-skull-shape-patterns",
    sectionTitle: "Craniosynostosis and skull-shape patterns",
    q: "What skull shape is associated with bilateral coronal synostosis?",
    a: "Brachycephaly or turribrachycephaly, with a shortened anteroposterior dimension and increased vertical height.",
    e: "The forehead is typically broad and flattened. Coronal synostosis may be syndromic, particularly with FGFR-related conditions.",
    p: "906, 908, 922"
  },

  {
    id: "goldenhar-hemifacial-microsomia",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "syndromic-craniosynostosis-and-craniofacial-dysplasia",
    sectionTitle: "Syndromic craniosynostosis and craniofacial dysplasia",
    q: "Which anomalies should be sought in a child with Goldenhar syndrome?",
    a: "Hemifacial microsomia, mandibular hypoplasia, microtia or preauricular tags, epibulbar dermoids and cervical vertebral or scapular anomalies.",
    e: "This is part of the oculo-auriculo-vertebral spectrum. Assess facial symmetry, hearing, eyes, spine and airway; severity may be unilateral or bilateral.",
    p: "905, 907"
  },

  {
    id: "van-der-woude-syndrome",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "syndromic-clefting-and-associated-anomalies",
    sectionTitle: "Syndromic clefting and associated anomalies",
    q: "Which clinical finding is characteristic of van der Woude syndrome?",
    a: "Lower-lip pits associated with cleft lip and/or palate.",
    e: "It is an inherited clefting syndrome. Examine the lower lip and take a family history; provide genetic counselling and assess associated anomalies.",
    p: "912"
  },

  {
    id: "metopic-synostosis-trigonocephaly",
    lessonId: "craniosynostosis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "craniosynostosis-and-skull-shape-patterns",
    sectionTitle: "Craniosynostosis and skull-shape patterns",
    q: "Which cranial suture fusion causes trigonocephaly?",
    a: "Premature fusion of the metopic suture, producing a triangular forehead and a palpable midline ridge.",
    e: "Assess orbital shape, hypotelorism and associated intracranial or developmental concerns. The source notes an association with corpus callosum abnormalities; evaluate clinically rather than assuming this is present in every child.",
    p: "906–908"
  },

  {
    id: "cleft-lip-embryology",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "cleft-embryology-and-anatomy",
    sectionTitle: "Cleft embryology and anatomy",
    q: "Which embryological prominences fail to fuse in cleft lip?",
    a: "The maxillary prominence fails to fuse with the medial nasal prominence.",
    e: "This explains the relationship of the cleft to the philtrum and nasal ala. A complete unilateral cleft also affects the underlying alveolus and piriform rim.",
    p: "917"
  },

  {
    id: "velopharyngeal-closure-muscles",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "velopharyngeal-function-and-orthognathic-planning",
    sectionTitle: "Velopharyngeal function and orthognathic planning",
    q: "Which muscles contribute to velopharyngeal closure?",
    a: "Levator veli palatini, musculus uvulae, palatopharyngeus and the superior pharyngeal constrictor.",
    e: "The tensor veli palatini mainly tenses the palate and assists Eustachian tube function; it is not a primary velopharyngeal sphincter muscle.",
    p: "922"
  },

  {
    id: "pediatric-distraction-bone-formation",
    lessonId: "distraction-osteogenesis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "distraction-osteogenesis-principles",
    sectionTitle: "Distraction osteogenesis principles",
    q: "Which technical principles help optimise bone formation during paediatric distraction osteogenesis?",
    a: "Preserve medullary blood supply with a low-energy corticotomy, avoid excessive immediate intraoperative distraction and ensure stable fixation.",
    e: "The source highlights limiting immediate distraction to a small amount. The distraction rate and rhythm should be individualised to age, bone and site, with radiographic monitoring.",
    p: "911"
  },

  {
    id: "tessier-three-cleft",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "tessier-clefts-and-craniofacial-microsomia",
    sectionTitle: "Tessier clefts and craniofacial microsomia",
    q: "Which Tessier cleft follows the region of a unilateral cleft lip and may extend toward the medial canthus?",
    a: "Tessier No. 3, a naso-ocular cleft involving the region between the medial upper lip, nasal ala and medial canthus.",
    e: "The deformity may include nasal shortening, medial canthal displacement and nasolacrimal abnormalities. Define the full soft-tissue and skeletal extent before reconstruction.",
    p: "902, 917"
  },

  {
    id: "tessier-seven-macrostomia",
    lessonId: "craniofacial-anomalies",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "tessier-clefts-and-craniofacial-microsomia",
    sectionTitle: "Tessier clefts and craniofacial microsomia",
    q: "Which Tessier cleft is classically associated with macrostomia?",
    a: "Tessier No. 7, a lateral facial cleft extending from the oral commissure toward the ear and often associated with zygomatic arch hypoplasia.",
    e: "Assess facial nerve function, commissure position, orbicularis continuity, mandibular development and associated first- and second-arch anomalies.",
    p: "902, 917–918"
  },

  {
    id: "cleft-maxillary-advancement-vpi",
    lessonId: "cleft-lip-palate",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "velopharyngeal-function-and-orthognathic-planning",
    sectionTitle: "Velopharyngeal function and orthognathic planning",
    q: "Why can maxillary advancement worsen velopharyngeal function in a patient with repaired cleft palate?",
    a: "Advancing the maxilla increases the distance the soft palate must reach to achieve closure, potentially unmasking or worsening velopharyngeal insufficiency.",
    e: "Assess speech, nasoendoscopy or videofluoroscopy, palatal mobility and existing VPI before planning advancement. The risk is particularly relevant in patients with pre-existing cleft-related midface hypoplasia.",
    p: "897, 905, 914"
  },

  {
    id: "large-midface-advancement-distraction",
    lessonId: "distraction-osteogenesis",
    topic: "Craniofacial High Yield",
    world: "Craniofacial",
    sectionId: "distraction-osteogenesis-principles",
    sectionTitle: "Distraction osteogenesis principles",
    q: "Why may distraction osteogenesis be preferred for a large midface advancement in syndromic craniosynostosis?",
    a: "It permits gradual advancement of a large distance while allowing soft tissues to adapt; it is often considered for movements exceeding approximately 10 mm.",
    e: "The vector, device, airway, occlusion, stability and risk of relapse must be planned. The exact threshold is case-dependent rather than an absolute rule.",
    p: "907, 914"
  },

  {
    id: "retrobulbar-haematoma-emergency",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "A patient develops proptosis, a tense orbit, raised intraocular pressure and reduced vision after trauma. What is the immediate treatment?",
    a: "Perform urgent lateral canthotomy and cantholysis for suspected orbital compartment syndrome.",
    e: "This is a vision-threatening emergency. Do not delay decompression for imaging when the diagnosis is clinically clear; obtain urgent ophthalmology support and reassess vision and pressure.",
    p: "897, 923"
  },

  {
    id: "frontal-sinus-anterior-table",
    lessonId: "frontal-sinus-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "frontal-sinus-fractures",
    sectionTitle: "Frontal sinus fractures",
    q: "How may an isolated anterior-table frontal sinus fracture be managed when the posterior table is intact and the nasofrontal outflow tract is patent?",
    a: "Selected nondisplaced or minimally displaced injuries may be observed; displaced contour deformity may require anterior-table repair.",
    e: "Management depends on displacement, cosmetic deformity, posterior-table integrity, CSF leak and outflow-tract patency. Follow-up is required for delayed complications.",
    p: "919"
  },

  {
    id: "bilateral-subcondylar-treatment",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "How should bilateral subcondylar fractures be managed?",
    a: "Management is individualised; options include functional closed treatment with early mobilisation or ORIF in selected displaced fractures with significant malocclusion or loss of ramal height.",
    e: "The source describes ORIF through preauricular approaches, but this should not be interpreted as mandatory for every bilateral subcondylar fracture. Consider age, displacement, occlusion and joint function.",
    p: "920"
  },

  {
    id: "noe-persistent-epiphora-workup",
    lessonId: "naso-orbito-ethmoid-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "naso-orbito-ethmoid-fractures-and-lacrimal-injury",
    sectionTitle: "Naso-orbito-ethmoid fractures and lacrimal injury",
    q: "How should persistent epiphora after NOE fracture repair be investigated?",
    a: "Assess lacrimal drainage, commonly with dacryocystography or other appropriate lacrimal imaging; perform dacryocystorhinostomy if obstruction is confirmed and symptoms persist.",
    e: "Exclude ocular surface causes and eyelid malposition. DCR is not automatic for every NOE fracture.",
    p: "904"
  },

  {
    id: "midface-condyle-fixation-sequence",
    lessonId: "panfacial-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "panfacial-fractures-and-operative-sequencing",
    sectionTitle: "Panfacial fractures and operative sequencing",
    q: "In a patient with midface fractures and bilateral condylar neck fractures, what sequence may be used to restore facial height and occlusion?",
    a: "Stabilise and restore the mandibular/condylar framework first when needed to establish the occlusal reference, then reconstruct the midface.",
    e: "The sequence is guided by fracture pattern and the reliability of occlusion. Some cases require a bottom-up or outside-in approach; no single sequence fits every panfacial injury.",
    p: "911"
  },

  {
    id: "noe-lacrimal-system-management",
    lessonId: "naso-orbito-ethmoid-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "naso-orbito-ethmoid-fractures-and-lacrimal-injury",
    sectionTitle: "Naso-orbito-ethmoid fractures and lacrimal injury",
    q: "In an NOE fracture without a laceration over the lacrimal system, should the nasolacrimal duct routinely be explored or reconstructed?",
    a: "No. The lacrimal system is generally observed unless there is evidence of direct injury or persistent obstruction.",
    e: "Avoid unnecessary manipulation. Assess medial canthal tendon position and epiphora; persistent symptoms require targeted investigation.",
    p: "904"
  },

  {
    id: "mandibular-fracture-cervical-spine",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "What associated injury must be considered in a patient with a mandibular fracture?",
    a: "Cervical spine injury; maintain precautions and investigate according to the trauma mechanism and examination.",
    e: "Do not focus solely on the facial skeleton. Also assess airway, intracranial injury, thoracic trauma and other associated injuries.",
    p: "903"
  },

  {
    id: "orbital-blowout-operative-indications",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "What clinical findings support operative repair of an orbital floor blowout fracture?",
    a: "Persistent symptomatic diplopia, positive forced-duction testing or clinically significant extraocular muscle entrapment are important indications.",
    e: "Also assess enophthalmos, hypoglobus, defect size, paediatric trapdoor injury and the evolution of symptoms. Timing depends on the injury and clinical course.",
    p: "914"
  },

  {
    id: "orbital-apex-syndrome-distinction",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "What distinguishes orbital apex syndrome from superior orbital fissure syndrome?",
    a: "Orbital apex syndrome includes optic nerve dysfunction and visual loss in addition to the cranial nerve deficits of superior orbital fissure syndrome.",
    e: "Any reduction in visual acuity or colour vision, or a relative afferent pupillary defect, requires urgent specialist assessment.",
    p: "909–910, 919"
  },

  {
    id: "frontal-sinus-fracture-complications",
    lessonId: "frontal-sinus-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "frontal-sinus-fractures",
    sectionTitle: "Frontal sinus fractures",
    q: "What early and late complications should be monitored after frontal sinus fracture?",
    a: "Early complications include CSF leak, meningitis and sinusitis; late complications include mucocele, osteomyelitis and orbital infection.",
    e: "Long-term follow-up is important, particularly when the outflow tract is injured or sinus drainage is uncertain.",
    p: "920"
  },

  {
    id: "zmc-late-enophthalmos-cause",
    lessonId: "zygomaticomaxillary-complex-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "zygomaticomaxillary-complex-fractures",
    sectionTitle: "Zygomaticomaxillary complex fractures",
    q: "What is a common correctable cause of late enophthalmos after orbital floor and zygomatic arch fracture repair?",
    a: "Inadequate reduction with persistent increase in orbital volume or malposition of the orbital walls.",
    e: "Assess CT for orbital volume, posterior ledge position, implant placement and ZMC alignment. Late enophthalmos is not simply a soft-tissue problem.",
    p: "918, 923"
  },

  {
    id: "septal-haematoma-saddle-nose",
    lessonId: "nasal-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "nasal-and-naso-orbito-ethmoid-trauma",
    sectionTitle: "Nasal and naso-orbito-ethmoid trauma",
    q: "What is a serious late consequence of an untreated septal haematoma?",
    a: "Septal cartilage necrosis, potentially causing septal perforation and saddle-nose deformity.",
    e: "This is why early recognition and drainage are essential after nasal trauma, particularly in children.",
    p: "901"
  },

  {
    id: "panfacial-trauma-cervical-injury",
    lessonId: "panfacial-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "panfacial-fractures-and-operative-sequencing",
    sectionTitle: "Panfacial fractures and operative sequencing",
    q: "What is an important associated injury to screen for in high-energy panfacial trauma?",
    a: "Cervical spine injury, in addition to traumatic brain injury and other multisystem injuries.",
    e: "Use the trauma protocol and maintain spinal precautions until clearance. A facial injury can distract from life-threatening associated injuries.",
    p: "921"
  },

  {
    id: "facial-trauma-primary-survey",
    lessonId: "facial-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "initial-assessment-and-life-threatening-injuries",
    sectionTitle: "Initial assessment and life-threatening injuries",
    q: "What is the first priority when assessing a patient with major facial trauma?",
    a: "Follow the trauma primary survey: secure the airway while protecting the cervical spine, assess breathing and circulation, then disability and exposure.",
    e: "Facial bleeding, swelling, unstable midface or mandibular injuries, loose teeth and blood or vomit can rapidly threaten the airway. Do not let facial reconstruction priorities delay resuscitation.",
    p: "921"
  },

  {
    id: "septal-haematoma-urgent-drainage",
    lessonId: "nasal-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "nasal-and-naso-orbito-ethmoid-trauma",
    sectionTitle: "Nasal and naso-orbito-ethmoid trauma",
    q: "What is the immediate management of a septal haematoma after nasal trauma?",
    a: "Urgent incision and drainage, with appropriate evacuation, haemostasis and measures to prevent re-accumulation.",
    e: "A septal haematoma separates the mucoperichondrium from cartilage, risking cartilage necrosis and infection. Arrange prompt reassessment and antibiotics when clinically indicated.",
    p: "901"
  },

  {
    id: "frontal-sinus-outflow-obstruction",
    lessonId: "frontal-sinus-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "frontal-sinus-fractures",
    sectionTitle: "Frontal sinus fractures",
    q: "What is the management principle when the frontal sinus outflow tract is irreversibly obstructed?",
    a: "Consider frontal sinus obliteration or another definitive outflow strategy according to the injury pattern and specialist assessment.",
    e: "Remove sinus mucosa when obliteration is chosen and ensure the nasofrontal outflow tract is securely excluded. Modern management is individualised and may include endoscopic approaches.",
    p: "903, 919"
  },

  {
    id: "noe-fracture-medial-canthal-tendon",
    lessonId: "naso-orbito-ethmoid-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "naso-orbito-ethmoid-fractures-and-lacrimal-injury",
    sectionTitle: "Naso-orbito-ethmoid fractures and lacrimal injury",
    q: "What key structure must be assessed and anatomically restored in an NOE fracture?",
    a: "The medial canthal tendon and its bony attachment, including the central fragment that carries the tendon.",
    e: "Loss of medial canthal support causes telecanthus and canthal malposition. Classify the injury by central fragment integrity and tendon attachment.",
    p: "902–904"
  },

  {
    id: "bilateral-condylar-fracture-openbite",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "What occlusal deformity is typical of bilateral condylar fractures?",
    a: "Anterior open bite due to loss of posterior mandibular vertical height.",
    e: "Assess ramal height, mandibular range of motion, pain and associated symphyseal or parasymphyseal fractures.",
    p: "905"
  },

  {
    id: "unilateral-condylar-fracture-signs",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "What occlusal findings suggest a unilateral condylar fracture?",
    a: "The chin deviates toward the fractured side, with premature molar contact on that side and a contralateral posterior open bite.",
    e: "The pattern reflects loss of posterior ramal height and unopposed contralateral muscle pull. Confirm with appropriate imaging and assess mandibular movement.",
    p: "905, 920"
  },

  {
    id: "superior-orbital-fissure-syndrome",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "Which cranial nerves are affected in superior orbital fissure syndrome?",
    a: "Cranial nerves III, IV, V1 and VI, causing ophthalmoplegia, ptosis and sensory loss over the forehead and upper eyelid.",
    e: "Vision is usually preserved if the optic nerve is not involved. Assess visual acuity, pupils, ocular movements and V1 sensation.",
    p: "909–910, 919"
  },

  {
    id: "orbital-blowout-ct-assessment",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "Which CT findings are important when assessing an orbital blowout fracture?",
    a: "Define the floor defect, herniated orbital contents, muscle entrapment, globe position and associated facial fractures.",
    e: "A large defect or reduced orbital support increases the risk of delayed enophthalmos, but imaging must be interpreted with the clinical examination and ocular motility findings.",
    p: "914"
  },

  {
    id: "frontal-sinus-cranialization-indications",
    lessonId: "frontal-sinus-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "frontal-sinus-fractures",
    sectionTitle: "Frontal sinus fractures",
    q: "Which frontal sinus fracture features may require cranialization?",
    a: "Severe posterior-table comminution, significant dural injury or persistent CSF leak may require cranialization.",
    e: "This is a joint decision with neurosurgery. The operation includes management of the posterior table, sinus mucosa, nasofrontal outflow tract and dural defect.",
    p: "902–903, 919"
  },

  {
    id: "zmc-reduction-key-landmark",
    lessonId: "zygomaticomaxillary-complex-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "zygomaticomaxillary-complex-fractures",
    sectionTitle: "Zygomaticomaxillary complex fractures",
    q: "Which internal bony landmark is particularly useful when assessing reduction of a ZMC fracture?",
    a: "The lateral orbital wall, including alignment around the sphenozygomatic region, is a useful key landmark.",
    e: "Do not rely only on the frontozygomatic suture or infraorbital rim. Check malar projection, orbital volume, arch contour and occlusion.",
    p: "915"
  },

  {
    id: "mandibular-fracture-common-sites",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "Which sites are commonly involved in mandibular fractures?",
    a: "The angle, body and parasymphysis are common sites; the condyle is also frequently involved, especially with transmitted force.",
    e: "Examine the entire mandible because fractures may be multiple. Assess occlusion, dentition, inferior alveolar nerve function and associated cervical spine injury.",
    p: "916, 922"
  },

  {
    id: "retrobulbar-haematoma-release-structure",
    lessonId: "orbital-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "orbital-trauma-and-vision-threatening-emergencies",
    sectionTitle: "Orbital trauma and vision-threatening emergencies",
    q: "Which structure is released first during emergency decompression of a retrobulbar haematoma?",
    a: "The lateral canthal tendon is released by lateral canthotomy, followed by inferior cantholysis when required.",
    e: "The aim is rapid reduction of orbital pressure and restoration of perfusion. Confirm adequate release and reassess vision immediately.",
    p: "923"
  },

  {
    id: "zmc-three-point-fixation",
    lessonId: "zygomaticomaxillary-complex-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "zygomaticomaxillary-complex-fractures",
    sectionTitle: "Zygomaticomaxillary complex fractures",
    q: "Which three-point fixation sites are commonly used in open reduction of a displaced ZMC fracture?",
    a: "The frontozygomatic suture, infraorbital rim and zygomaticomaxillary buttress.",
    e: "The number and location of fixation points depend on fracture stability and comminution. Restore malar projection, orbital volume and arch position, then reassess occlusion and ocular function.",
    p: "906"
  },

  {
    id: "condylar-fracture-pediatric-growth",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "Why are condylar fractures particularly important in children?",
    a: "The mandibular condyle is an important growth region; injury can cause growth disturbance, asymmetry and later malocclusion.",
    e: "Management aims to restore function and movement while minimising ankylosis and growth disturbance. Treatment is usually more conservative in children than in adults, depending on displacement and function.",
    p: "920"
  },

  {
    id: "mandibular-fracture-muscle-displacement",
    lessonId: "mandibular-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "mandibular-fractures-and-occlusion",
    sectionTitle: "Mandibular fractures and occlusion",
    q: "Why can the anterior mandibular segment move downward and posteriorly in bilateral parasymphyseal fractures?",
    a: "Suprahyoid muscle forces, including the digastric and geniohyoid, can pull the anterior segment inferiorly and posteriorly.",
    e: "Displacement depends on fracture orientation and muscle attachments. Evaluate airway, floor of mouth, tongue position and occlusion.",
    p: "906, 908, 913"
  },

  {
    id: "panfacial-occlusion-reference",
    lessonId: "panfacial-fractures",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "panfacial-fractures-and-operative-sequencing",
    sectionTitle: "Panfacial fractures and operative sequencing",
    q: "Why is restoration of occlusion important during panfacial fracture reconstruction?",
    a: "Occlusion provides a key reference for restoring mandibular position, lower facial height and maxillomandibular relationships.",
    e: "Use dental models, arch bars or other occlusal references when appropriate. Re-establish stable facial buttresses and verify symmetry, projection and orbital dimensions.",
    p: "906, 911"
  },

  {
    id: "panfacial-trauma-cervical-spine",
    lessonId: "facial-trauma",
    topic: "Facial Trauma High Yield",
    world: "Trauma",
    sectionId: "initial-assessment-and-life-threatening-injuries",
    sectionTitle: "Initial assessment and life-threatening injuries",
    q: "Why must cervical spine injury be considered in major or panfacial trauma?",
    a: "High-energy facial trauma can coexist with cervical spine injury; maintain spinal precautions until it is appropriately excluded.",
    e: "The source reports a clinically important association with spinal injury. Assess neurological status and use imaging according to trauma protocols and mechanism.",
    p: "921"
  },

  {
    id: "burn-secondary-healing-hypertrophic-scar",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "After what period of open-wound healing does the source report a higher risk of hypertrophic scarring after burns?",
    a: "After 3 weeks.",
    e: "The source states that open wounds persisting beyond 3 weeks have a higher chance of hypertrophic scarring.",
    p: "973"
  },

  {
    id: "burn-wound-sepsis-organism-load",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "At what tissue bacterial concentration does the source state that wound sepsis occurs?",
    a: "10⁵ organisms per gram of tissue.",
    e: "The source gives this concentration.",
    p: "973"
  },

  {
    id: "burn-oral-commissure-electrical-splint",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "How long does the source recommend splinting after an oral commissure electrical burn in a 3-year-old child?",
    a: "Six months to prevent microstomia.",
    e: "The source gives this duration and purpose.",
    p: "981"
  },

  {
    id: "burn-silver-nitrate-adverse-effect",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What adverse effect and limitation does the source associate with silver nitrate?",
    a: "Hyponatremia; it penetrates tissue poorly.",
    e: "Both points are stated in the source.",
    p: "966"
  },

  {
    id: "burn-silver-sulfadiazine-adverse-effect",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What adverse effect does the source associate with topical silver sulfadiazine?",
    a: "Neutropenia.",
    e: "The source lists neutropenia.",
    p: "966"
  },

  {
    id: "burn-mafenide-adverse-effects",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What adverse effects and useful property does the source associate with mafenide acetate (Sulfamylon)?",
    a: "It may cause metabolic acidosis and pain, but has excellent penetration of burn eschar.",
    e: "The source lists these adverse effects and this property.",
    p: "966"
  },

  {
    id: "burn-zones-of-injury",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What are the three zones of burn injury from superficial to deep?",
    a: "Zone of coagulation, zone of stasis and zone of hyperemia.",
    e: "The sequence is reproduced from the source.",
    p: "973"
  },

  {
    id: "burn-phosphorus-chemical",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What does the source list for treatment of phosphorus burns?",
    a: "Copper sulfate irrigation.",
    e: "This is the agent named in the source.",
    p: "979"
  },

  {
    id: "burn-factor-viii-major-surgery",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What factor VIII level does the source require before major surgery in a patient with haemophilia A?",
    a: "80% of normal factor VIII levels.",
    e: "The source specifies 80% of normal.",
    p: "973"
  },

  {
    id: "burn-cardiac-output-response",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What happens to cardiac output after a burn injury according to the source?",
    a: "It decreases, associated in the source with decreased plasma volume and increased systemic vascular resistance.",
    e: "The source gives this haemodynamic response.",
    p: "985"
  },

  {
    id: "burn-glucose-response",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What happens to glucose concentration after a burn injury according to the source?",
    a: "It increases; the source states that glucose should not be added to resuscitation fluids.",
    e: "This is the source's stated metabolic response and fluid note.",
    p: "985"
  },

  {
    id: "burn-large-burn-immune-effects",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What immune changes does the source describe after a large second- or third-degree burn?",
    a: "Decreased leukocyte function, T-helper lymphocyte production, immunoglobulins and B-lymphocyte activity; increased complement activation and T-suppressor lymphocytes, with decreased circulating complement.",
    e: "This answer consolidates the changes listed in the source.",
    p: "980"
  },

  {
    id: "burn-marjolin-ulcer",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What is a Marjolin ulcer?",
    a: "Malignant degeneration of the edge of a chronic wound into carcinoma.",
    e: "This is the definition given in the source.",
    p: "973"
  },

  {
    id: "burn-fluid-status-urine-output",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What is the best measure of fluid status in burn patients according to the source, and what adult urine-output target is given?",
    a: "Urine output; ideally 0.5 mL/kg/hour in adults.",
    e: "The source identifies urine output and gives this target.",
    p: "959"
  },

  {
    id: "burn-frostbite-rewarming",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What is the initial treatment of frostbite in the source?",
    a: "Rapid rewarming in a water bath at 104–108°F; avoid a radiant heat source.",
    e: "The method and temperature range are given in the source.",
    p: "960"
  },

  {
    id: "burn-parkland-formula",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What is the Parkland formula and how is the fluid divided over the first 24 hours?",
    a: "4 mL × body weight (kg) × %TBSA burned during the first 24 hours; give half in the first 8 hours and the remainder over the next 16 hours.",
    e: "This reproduces the source's formula and timing. The source specifies second- and third-degree burns in its detailed description.",
    p: "978"
  },

  {
    id: "burn-radiated-skin-changes",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What pathological changes does the source describe in irradiated skin?",
    a: "Reduced acute inflammatory response, fibroblast proliferation and neutrophil function; decreased tissue oxygenation; increased vessel thrombosis.",
    e: "The listed changes are reproduced from the source.",
    p: "959"
  },

  {
    id: "burn-pressure-ulcer-pressure",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What pressure mechanism does the source identify as the most important factor in decubitus ulcer development?",
    a: "Prolonged pressure above end-capillary pressure, given as 32 mmHg.",
    e: "This threshold is stated in the source.",
    p: "959"
  },

  {
    id: "burn-contralateral-ischial-pressure-sore",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What pressure-related problem may develop after flap coverage of one ischial pressure sore?",
    a: "A pressure sore may develop on the opposite side because weight is transferred to the contralateral side.",
    e: "This is the complication described in the source.",
    p: "973"
  },

  {
    id: "burn-ischial-pressure-sore-recurrence",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What recurrence rate does the source report for an ischial pressure sore after debridement and coverage?",
    a: "80% within 9–18 months.",
    e: "The rate and time interval are reported in the source.",
    p: "968"
  },

  {
    id: "burn-hydrofluoric-acid",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What treatment does the source list for a hydrofluoric acid burn?",
    a: "Administration of 10% calcium gluconate gel and local injection.",
    e: "This is the treatment stated in the source.",
    p: "979"
  },

  {
    id: "burn-dorsal-hand-treatment",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "What treatment does the source recommend for a burn on the dorsum of the hand?",
    a: "Early excision and split-thickness skin grafting.",
    e: "This is the treatment stated in the source.",
    p: "974"
  },

  {
    id: "burn-contracture-timeline",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "When does wound contracture begin and how long does it continue according to the source?",
    a: "It begins 4–5 days after injury and continues until at least 21 days after injury.",
    e: "The timing is reproduced from the source.",
    p: "967"
  },

  {
    id: "burn-phenol-chemical",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which agents does the source list for phenol burns?",
    a: "Polyethylene glycol or vegetable oil.",
    e: "These agents are listed in the source.",
    p: "979"
  },

  {
    id: "burn-contracture-cell",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which cell type is predominantly involved in wound contracture?",
    a: "Fibroblasts; the source also notes that TGF-β may contribute.",
    e: "The source identifies fibroblasts and mentions TGF-β.",
    p: "967"
  },

  {
    id: "burn-sirs-criteria",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which clinical findings does the source list for systemic inflammatory response syndrome?",
    a: "Temperature below 96.8°F or above 101.5°F, pulse above 90/min, respiratory rate above 20/min, or leukocyte count below 4,000 or above 12,000.",
    e: "The thresholds are transcribed from the source; they are historical source criteria.",
    p: "973"
  },

  {
    id: "burn-ear-mafenide-dressing",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which dressing does the source recommend for ear burns to help prevent suppurative chondritis?",
    a: "Mafenide acetate dressing changes.",
    e: "The source specifies mafenide acetate.",
    p: "986"
  },

  {
    id: "burn-tgf-beta-fibroblasts",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which humoral factor is described as stimulating collagen-producing fibroblasts?",
    a: "Transforming growth factor beta (TGF-β).",
    e: "The source identifies TGF-β.",
    p: "973"
  },

  {
    id: "burn-frostbite-nsaid",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which medication class does the source identify as useful in initial frostbite management?",
    a: "NSAIDs, such as ibuprofen, for antiprostaglandin activity.",
    e: "The source describes this mechanism and example.",
    p: "960"
  },

  {
    id: "burn-infection-common-pathogens",
    lessonId: "burns",
    topic: "Burns & Wound Healing High Yield",
    world: "Burns and wound healing",
    sectionId: "burns",
    sectionTitle: "Burns and wound healing",
    q: "Which three pathogens does the source list as the most common causes of burn-wound infection?",
    a: "MRSA, Pseudomonas and Klebsiella.",
    e: "The three organisms are listed in the source.",
    p: "960"
  },

  {
    id: "comprehensive-herpetic-whitlow-hiv",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "An HIV-positive patient has painful erythematous vesicles on a fingertip. What diagnosis, diagnostic finding and treatment does the source describe?",
    a: "Herpes simplex infection; Tzanck smear may show giant cells or intranuclear inclusions; treat with an antiviral such as acyclovir.",
    e: "The diagnosis, diagnostic findings and example treatment are given in the source.",
    p: "960"
  },

  {
    id: "comprehensive-mathes-nahai-flap-classification",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "How does the source classify muscle flaps using the Mathes–Nahai system?",
    a: "Type I: one dominant pedicle. Type II: one dominant and one minor pedicle. Type III: two dominant pedicles. Type IV: multiple segmental pedicles. Type V: one dominant and minor segmental pedicles.",
    e: "This is the classification reproduced from the source.",
    p: "958"
  },

  {
    id: "comprehensive-delayed-facial-reanimation",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "How does the source describe lower-face reanimation 3 years after Bell palsy when eye coverage is good?",
    a: "Neurotised free muscle transfer using cross-facial nerve grafts; the source notes facial muscle atrophy after 18 months without innervation.",
    e: "The timing and reconstructive option follow the source.",
    p: "957"
  },

  {
    id: "comprehensive-scorpion-sting-management",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "How does the source distinguish management of scorpion stings in adults and children?",
    a: "Adults: usually observation and cold compresses. Children: hospitalisation with monitoring for arrhythmias, muscle spasms and airway compromise.",
    e: "This age-specific management is stated in the source.",
    p: "980"
  },

  {
    id: "comprehensive-phentolamine-epinephrine",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "How does the source recommend reversing epinephrine-induced vasoconstriction?",
    a: "Injection of phentolamine.",
    e: "This is the reversal agent named in the source.",
    p: "959"
  },

  {
    id: "comprehensive-adjacent-transfer-coding",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "If a lesion is excised and an adjacent tissue transfer is used for closure at the same operation, how does the source describe coding?",
    a: "Code the flap closure only, not both the excision and adjacent tissue transfer.",
    e: "This is the coding rule stated in the source.",
    p: "956"
  },

  {
    id: "comprehensive-cat-bite-prophylaxis",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What antibiotic prophylaxis does the source list for cat bites?",
    a: "Amoxicillin–clavulanate; for penicillin allergy, the source lists moxifloxacin or ciprofloxacin with clindamycin.",
    e: "These options are reproduced from the source and are not presented as an updated prescribing guideline.",
    p: "958"
  },

  {
    id: "comprehensive-hemangioma-cellular-growth",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What cellular process characterises growth in haemangiomas according to the source?",
    a: "Hyperplasia.",
    e: "The source gives hyperplasia as the mechanism.",
    p: "980"
  },

  {
    id: "comprehensive-amateur-tattoo-characteristics",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What characterises amateur tattoos according to the source?",
    a: "Irregular placement of dye in the superficial dermis, with small pigment particles.",
    e: "The source contrasts these with larger pigment particles in professional tattoos.",
    p: "980"
  },

  {
    id: "comprehensive-secondary-lymphedema-worldwide",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What does the source identify as the most common worldwide cause of secondary lymphedema?",
    a: "Filariasis due to Wuchereria bancrofti.",
    e: "The source identifies this parasitic cause.",
    p: "957"
  },

  {
    id: "comprehensive-five-alpha-reductase",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What effect does increased 5-alpha-reductase activity have according to the source?",
    a: "Alopecia.",
    e: "This is the effect stated in the source.",
    p: "956"
  },

  {
    id: "comprehensive-garlic-bleeding",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What effect of garlic supplements on surgery is stated in the source?",
    a: "Increased risk of bleeding.",
    e: "The source identifies increased bleeding risk.",
    p: "956"
  },

  {
    id: "comprehensive-office-anesthesia-equipment",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What equipment does the source list as essential in an office-based anesthesia suite?",
    a: "Suction, appropriately sized airway equipment including laryngoscope blades, positive-pressure ventilation, IV equipment, pharmacological antagonists, basic resuscitation medications and defibrillator equipment.",
    e: "This is a concise consolidation of the equipment list in the source.",
    p: "956"
  },

  {
    id: "comprehensive-component-separation-closure-width",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What fascial defect widths does the source state can be closed with component separation at different abdominal levels?",
    a: "Epigastric region: 10 cm; mid-abdomen: 20 cm; lower abdomen: 6 cm.",
    e: "These measurements are reproduced from the source.",
    p: "957"
  },

  {
    id: "comprehensive-male-pattern-hair-cycle",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What hair-cycle changes does the source associate with male-pattern alopecia?",
    a: "A lengthened telogen phase and a shortened anagen phase.",
    e: "The source describes these changes.",
    p: "956"
  },

  {
    id: "comprehensive-epithelial-migration",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What initiates epithelial migration during healing of an incision according to the source?",
    a: "Loss of contact inhibition between cells.",
    e: "This mechanism is stated in the source.",
    p: "957"
  },

  {
    id: "comprehensive-kasabach-merritt-syndrome",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What is Kasabach–Merritt syndrome, and which treatments does the source list?",
    a: "Marked thrombocytopenia associated with one or more haemangiomas; the source lists embolisation, compression, interferon, steroids or radiation.",
    e: "This definition and treatment list are reproduced from the source.",
    p: "980"
  },

  {
    id: "comprehensive-scurvy-collagen-crosslinking",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What is the biochemical mechanism of impaired collagen formation in vitamin C deficiency?",
    a: "Vitamin C is required for hydroxylation of proline and lysine during collagen cross-linking.",
    e: "The source describes this biochemical role.",
    p: "958"
  },

  {
    id: "comprehensive-charles-procedure",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What is the Charles procedure for lower-extremity lymphedema?",
    a: "Excision of skin down to fascia followed by immediate autografting using the excised skin; the source notes that it is rarely used.",
    e: "This is the description in the source.",
    p: "957"
  },

  {
    id: "comprehensive-epipen-digital-injection",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What management does the source recommend after accidental digital self-injection of epinephrine with an autoinjector?",
    a: "Observation; the source states that vasoconstriction lasts about 90 minutes and resolves spontaneously, with no documented digital necrosis in the cited account.",
    e: "This answer reflects the 2016 source and should not replace assessment of a real injury or current local protocols.",
    p: "959"
  },

  {
    id: "comprehensive-hair-transplant-growth",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What pattern of hair growth after transplantation does the source describe?",
    a: "Initial growth for about one month, followed by hair loss; normal growth resumes after about 3 months, with permanent growth into the area by 6 months.",
    e: "The timing sequence is reproduced from the source.",
    p: "956"
  },

  {
    id: "comprehensive-hamilton-six-alopecia",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What procedure does the source recommend for a patient with Hamilton class VI alopecia?",
    a: "Scalp reduction, followed by recreation of the anterior hairline.",
    e: "This is the procedure sequence given in the source.",
    p: "956"
  },

  {
    id: "comprehensive-azt-needlestick-risk-reduction",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What reduction in HIV transmission risk does the source report when AZT is used within 2 hours after a needlestick?",
    a: "80%.",
    e: "This is the risk reduction reported in the source.",
    p: "960"
  },

  {
    id: "comprehensive-heparin-induced-thrombocytopenia",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What should be suspected when thrombotic events occur after heparin therapy, and what initial test does the source mention?",
    a: "Heparin-induced thrombocytopenia; check the platelet count first.",
    e: "The source explicitly states this association and first check.",
    p: "959"
  },

  {
    id: "comprehensive-smoking-cessation-window",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What smoking-cessation interval does the source advise around surgery?",
    a: "Stop smoking 4–8 weeks before surgery and for 4 weeks after surgery.",
    e: "This is the interval reported in the 2016 source; it is retained as a source-specific fact, not a current universal protocol.",
    p: "957"
  },

  {
    id: "comprehensive-doxorubicin-extravasation",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What topical treatment does the source list for doxorubicin extravasation?",
    a: "Topical dimethyl sulfoxide.",
    e: "This is the treatment listed in the source.",
    p: "958"
  },

  {
    id: "comprehensive-hiv-needlestick-transmission",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "What transmission rate after an HIV-contaminated needlestick does the source report?",
    a: "0.3%.",
    e: "This is the rate stated in the source.",
    p: "960"
  },

  {
    id: "comprehensive-physician-patient-relationship",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "When does the physician–patient relationship begin according to the source?",
    a: "When a physician has any professional contact with a patient; the source notes that it need not be in person.",
    e: "This is the definition given in the source.",
    p: "956"
  },

  {
    id: "comprehensive-electrical-injury-compartment",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which diagnosis should be ruled out after an electrical injury to an extremity, and what treatment does the source list?",
    a: "Compartment syndrome; the source lists fasciotomy as treatment.",
    e: "The diagnosis and treatment are stated in the source.",
    p: "957"
  },

  {
    id: "comprehensive-hydroxyapatite-cranioplasty-risk",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which factors does the source associate with increased complication rates when hydroxyapatite is used for cranioplasty?",
    a: "Radiation, paediatric patients, frontal-region defects and defects larger than 25 cm².",
    e: "These risk factors are listed in the source.",
    p: "957"
  },

  {
    id: "comprehensive-mid-thoracic-spinal-flap",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which flap does the source recommend for mid-thoracic spinal defects?",
    a: "Latissimus dorsi flap.",
    e: "The source specifies the latissimus dorsi flap.",
    p: "958"
  },

  {
    id: "comprehensive-factor-v-leiden",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which genetic mutation does the source identify as the most common inherited risk factor for venous thromboembolism?",
    a: "Factor V Leiden, associated with activated protein C resistance.",
    e: "The source names Factor V Leiden.",
    p: "956"
  },

  {
    id: "comprehensive-succinylcholine-burns",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which induction agent does the source advise avoiding in significant burns, and why?",
    a: "Succinylcholine, because it can cause hyperkalaemia through massive potassium release from skeletal muscle.",
    e: "The source gives this mechanism and precaution.",
    p: "957"
  },

  {
    id: "comprehensive-cat-bite-organism",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which organism does the source identify as the most common cause of cat-bite infection?",
    a: "Pasteurella species.",
    e: "This organism is named in the source.",
    p: "958"
  },

  {
    id: "comprehensive-anagen-duration",
    lessonId: "comprehensive",
    topic: "Comprehensive & Perioperative High Yield",
    world: "Comprehensive",
    sectionId: "comprehensive",
    sectionTitle: "Perioperative and comprehensive topics",
    q: "Which phase of the hair cycle represents active growth, and what duration does the source give?",
    a: "The anagen phase; the source gives a duration of 3 years.",
    e: "The phase and duration are stated in the source.",
    p: "956"
  },

];

export const chapter93Cards: PearlsCard[] = rows.map((r) => ({
  id: `pearls:ch93:${r.id}`,
  lessonId: r.lessonId,
  topic: r.topic,
  world: r.world,
  sectionId: r.sectionId,
  sectionTitle: r.sectionTitle,
  question: r.q,
  answer: r.a,
  explanation: r.e,
  tags: ['chapter-93', 'high-yield', r.topic.toLowerCase(), r.id],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 93,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));
