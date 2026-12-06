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
    id: 'pectoralis-major-innervation',
    lessonId: 'breast-anatomy-embryology',
    topic: 'Breast anatomy and embryology',
    world: 'Breast',
    sectionId: 'chest-wall-and-muscles',
    sectionTitle: 'Pectoral muscle anatomy and innervation',
    q: 'Which nerves supply pectoralis major, and how do their territories differ?',
    a: 'The lateral pectoral nerve (C5–C7) supplies mainly the clavicular and upper sternocostal fibres; the medial pectoral nerve (C8–T1) supplies pectoralis minor and much of the lower sternocostal pectoralis major.',
    e: 'The two nerves communicate and their territories overlap. The medial pectoral nerve commonly pierces pectoralis minor before reaching pectoralis major. Preserve the neurovascular anatomy during axillary and chest-wall dissection.',
    p: '872',
  },
  {
    id: 'dynamic-pectoralis-assessment',
    lessonId: 'breast-assessment',
    topic: 'Breast assessment',
    world: 'Breast',
    sectionId: 'clinical-assessment',
    sectionTitle: 'Clinical examination and functional assessment',
    q: 'How can pectoralis major function be assessed dynamically after mastectomy?',
    a: 'Ask the patient to place both hands on the hips and press inward against resistance; observe and palpate the pectoral contraction.',
    e: 'Compare both sides for muscle bulk, contraction and animation. Interpret the finding alongside operative history and the planned implant or reconstruction plane; this manoeuvre does not replace imaging when structural injury is suspected.',
    p: '872',
  },
  {
    id: 'post-reduction-mammographic-patterns',
    lessonId: 'breast-reduction',
    topic: 'Breast reduction',
    world: 'Breast',
    sectionId: 'postoperative-imaging',
    sectionTitle: 'Postoperative imaging and surveillance',
    q: 'Which mammographic changes may be expected after reduction mammoplasty?',
    a: 'Parenchymal redistribution, architectural distortion and scarring, focal asymmetry, fat necrosis, oil cysts and evolving dystrophic calcifications.',
    e: 'These findings can mimic malignancy. Compare with prior studies and use diagnostic imaging or biopsy when a finding is new, suspicious or not confidently explained; continue routine screening according to age and individual risk.',
    p: '873',
  },
  {
    id: 'galactorrhea-before-augmentation',
    lessonId: 'breast-assessment',
    topic: 'Breast assessment',
    world: 'Breast',
    sectionId: 'clinical-assessment',
    sectionTitle: 'Clinical examination and functional assessment',
    q: 'How should spontaneous milky nipple discharge be assessed before elective breast augmentation?',
    a: 'Clarify pregnancy or recent lactation and medication use; assess prolactin, thyroid and renal function as clinically indicated.',
    e: 'Also characterise laterality, spontaneity and duct number. Persistent unilateral, single-duct, bloody or serous discharge needs a breast-focused diagnostic pathway rather than being attributed to hyperprolactinaemia.',
    p: '873',
  },

  {
    id: 'hanging-columella-correction',
    lessonId: 'rhinoplasty',
    topic: 'Rhinoplasty',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'What structures may be adjusted to correct a hanging columella?',
    a: 'The caudal septum and medial crura may be conservatively shortened or repositioned after identifying the cause.',
    e: 'Assess septal length, medial-crural position, tip support and the upper-lip relationship. Avoid a one-size-fits-all resection because excessive shortening can weaken tip support.',
    p: '877',
  },
  {
    id: 'nasal-local-flap-selection',
    lessonId: 'head-neck-nasal-reconstruction',
    topic: 'Nasal reconstruction',
    world: 'Head & Neck',
    sectionId: 'nasal-reconstruction-planning',
    sectionTitle: 'Vascular anatomy and local flap planning',
    q: 'Which local flaps may be considered for small lateral alar and lateral nasal-wall defects?',
    a: 'A superiorly based nasolabial flap may suit a lateral alar defect; cheek advancement may suit selected lateral-wall defects above the ala.',
    e: 'Choose by defect size, depth, lining and framework loss, adjacent tissue laxity and subunit boundaries. A skin flap alone does not replace missing lining or structural support.',
    p: '877',
  },
  {
    id: 'thick-skin-rhinoplasty',
    lessonId: 'rhinoplasty',
    topic: 'Rhinoplasty',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'Why can thick, sebaceous nasal skin limit rhinoplasty definition?',
    a: 'It is less likely to redrape closely over the underlying framework, limiting visible tip refinement.',
    e: 'Set realistic expectations and preserve adequate structural support. Aggressive cartilage resection to compensate for a thick envelope can create weakness without producing predictable definition.',
    p: '878',
  },
  {
    id: 'nasal-tip-sensory-innervation',
    lessonId: 'rhinoplasty',
    topic: 'Rhinoplasty',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'Which nerve supplies sensation to the nasal tip?',
    a: 'The external nasal branch of the anterior ethmoidal nerve, from the nasociliary division of V1.',
    e: 'The infraorbital nerve (V2) supplies much of the lower lateral nose and columella; supratrochlear and infratrochlear branches of V1 supply the upper dorsum and radix.',
    p: '879',
  },
  {
    id: 'nasal-skin-vascular-supply',
    lessonId: 'head-neck-nasal-reconstruction',
    topic: 'Nasal reconstruction',
    world: 'Head & Neck',
    sectionId: 'nasal-reconstruction-planning',
    sectionTitle: 'Vascular anatomy and local flap planning',
    q: 'Which internal- and external-carotid branches contribute to nasal skin vascularity?',
    a: 'External carotid: facial artery branches, including lateral nasal and superior labial. Internal carotid: dorsal nasal and anterior ethmoidal branches.',
    e: 'The nasal skin has a rich anastomotic network. Vascularity varies by region and prior surgery; plan incisions and flaps with the relevant pedicle and tissue layers in mind.',
    p: '879',
  },
  {
    id: 'inverted-v-deformity',
    lessonId: 'rhinoplasty',
    topic: 'Rhinoplasty',
    world: 'Aesthetic Surgery',
    sectionId: 'rhinoplasty-clinical-refinement',
    sectionTitle: 'Nasal framework, envelope and tip refinement',
    q: 'What causes an inverted-V deformity after rhinoplasty, and what may correct it?',
    a: 'Upper lateral cartilage collapse or separation from the nasal bones; spreader grafts can restore middle-vault support.',
    e: 'Assess the internal nasal valve and dorsal aesthetic lines. The operative plan depends on whether the problem is structural collapse, scar contracture or a combination.',
    p: '880',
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
