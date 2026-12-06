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
    topic: 'High-Yield Breast Surgery',
    world: 'Breast',
    sectionId: 'chest-wall-and-muscles',
    sectionTitle: 'Pectoral muscle innervation',
    q: 'Which nerves supply pectoralis major, and how do their territories differ?',
    a: 'The lateral pectoral nerve (C5–C7) supplies mainly the clavicular and upper sternocostal fibres; the medial pectoral nerve (C8–T1) supplies pectoralis minor and much of the lower sternocostal pectoralis major.',
    e: 'The two nerves communicate and their territories overlap. The medial pectoral nerve commonly pierces pectoralis minor before reaching pectoralis major. Preserve the neurovascular anatomy during axillary and chest-wall dissection.',
    p: '872',
  },
  {
    id: 'dynamic-pectoralis-assessment',
    lessonId: 'breast-assessment',
    topic: 'High-Yield Breast Surgery',
    world: 'Breast',
    sectionId: 'ba-inspection',
    sectionTitle: 'Dynamic chest-wall examination',
    q: 'How can pectoralis major function be assessed dynamically after mastectomy?',
    a: 'Ask the patient to place both hands on the hips and press inward against resistance; observe and palpate the pectoral contraction.',
    e: 'Compare both sides for muscle bulk, contraction and animation. Interpret the finding alongside operative history and the planned implant or reconstruction plane; this manoeuvre does not replace imaging when structural injury is suspected.',
    p: '872',
  },
  {
    id: 'post-reduction-mammographic-patterns',
    lessonId: 'breast-reduction',
    topic: 'High-Yield Breast Surgery',
    world: 'Breast',
    sectionId: 'br-postoperative-care',
    sectionTitle: 'Post-reduction breast imaging',
    q: 'Which mammographic changes may be expected after reduction mammoplasty?',
    a: 'Parenchymal redistribution, architectural distortion and scarring, focal asymmetry, fat necrosis, oil cysts and evolving dystrophic calcifications.',
    e: 'These findings can mimic malignancy. Compare with prior studies and use diagnostic imaging or biopsy when a finding is new, suspicious or not confidently explained; continue routine screening according to age and individual risk.',
    p: '873',
  },
  {
    id: 'galactorrhea-before-augmentation',
    lessonId: 'breast-assessment',
    topic: 'High-Yield Breast Surgery',
    world: 'Breast',
    sectionId: 'ba-investigations',
    sectionTitle: 'Nipple discharge before elective surgery',
    q: 'How should spontaneous milky nipple discharge be assessed before elective breast augmentation?',
    a: 'Clarify pregnancy or recent lactation and medication use; assess prolactin, thyroid and renal function as clinically indicated.',
    e: 'Also characterise laterality, spontaneity and duct number. Persistent unilateral, single-duct, bloody or serous discharge needs a breast-focused diagnostic pathway rather than being attributed to hyperprolactinaemia.',
    p: '873',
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
  tags: ['chapter-93', 'high-yield', 'breast', r.id],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 93,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));
