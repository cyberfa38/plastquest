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
  section: string;
  title: string;
  q: string;
  a: string;
  e: string;
  p: string;
};

const lesson = 'pressure-sores';

const rows: Row[] = [
  {
    id: 'sci-pressure-sore-fever',
    section: 'ps-investigations',
    title: 'Fever in spinal cord injury',
    q: 'A patient with spinal cord injury and a chronic pressure sore develops fever. Which infection sources should be actively investigated before attributing the fever to the pressure wound?',
    a: 'Urinary tract infection and pneumonia are important and common alternative sources. Assess the urinary and respiratory systems as well as the pressure wound; do not assume the ulcer is the cause of fever.',
    e: 'The Pearls chapter emphasises that fever in this population is often due to urinary or pulmonary infection. This is a differential-diagnosis reminder, not a reason to overlook cellulitis, abscess, osteomyelitis or sepsis from the wound.',
    p: '832',
  },
  {
    id: 'spasticity-reflex-pathway',
    section: 'ps-intrinsic',
    title: 'Spasticity after spinal cord injury',
    q: 'What neurological mechanism contributes to spasticity after spinal cord injury?',
    a: 'Loss of descending inhibitory control over spinal reflex circuits can produce increased reflex excitability, hypertonia and hyperreflexia.',
    e: 'Spasticity can increase focal pressure and shear, place tension on wound edges, interfere with positioning and contribute to contractures. Identify reversible triggers such as infection, urinary retention, constipation, pain or skin injury before escalating treatment.',
    p: '833',
  },
  {
    id: 'pressure-sore-spasticity-management',
    section: 'ps-intrinsic',
    title: 'Managing spasticity around pressure sore reconstruction',
    q: 'Which treatment approaches may be used when spasticity threatens pressure sore healing or flap protection?',
    a: 'Use a multidisciplinary plan that may include positioning, stretching and rehabilitation, oral antispastic medication such as baclofen, intrathecal baclofen in selected severe cases, and focal chemodenervation or neurolysis when appropriate.',
    e: 'Treatment is individualised to the pattern and cause of spasticity. The older source also lists diazepam, phenol or alcohol and neurosurgical procedures; these are not interchangeable first-line options. Involve rehabilitation and relevant specialists, and address triggers before escalating therapy.',
    p: '833',
  },
  {
    id: 'denervated-wound-neuropeptides',
    section: 'ps-medical',
    title: 'Neuropeptides and healing in denervated tissue',
    q: 'Which sensory neuropeptide pathway is discussed as a possible contributor to impaired wound healing in denervated tissue?',
    a: 'Nerve growth factor (NGF) supports sensory-neuron signalling and substance P release. Substance P has inflammatory-cell chemoattractant and vasodilatory effects that may support normal wound healing.',
    e: 'The chapter describes reduced substance P in wounds in some denervated or spinal cord injury models. This is a proposed biological mechanism, not an established bedside biomarker or a proven indication for substance P treatment.',
    p: '833–834',
  },
  {
    id: 'sensate-flap-pressure-sore-evidence',
    section: 'ps-sacral',
    title: 'Sensate flaps for pressure sore reconstruction',
    q: 'Can a sensate flap be used to restore protective sensation in selected pressure sore reconstructions, and is recurrence prevention proven?',
    a: 'A sensate flap may be considered in selected patients, such as some people with a low spinal cord injury, to restore protective sensation. However, strong evidence that this approach reduces pressure sore recurrence is lacking.',
    e: 'Sensation does not replace pressure relief, skin surveillance, appropriate seating, continence care or long-term prevention. Discuss the potential functional rationale without promising a reduction in recurrence.',
    p: '834',
  },
];

export const chapter88Cards: PearlsCard[] = rows.map((r) => ({
  id: `pearls:ch88:${r.id}`,
  lessonId: lesson,
  topic: 'Pressure sores',
  world: 'Trunk & Lower Extremity',
  sectionId: r.section,
  sectionTitle: r.title,
  question: r.q,
  answer: r.a,
  explanation: r.e,
  tags: ['pressure-sores', 'chapter-88', r.id],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 88,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));
