import type { Flashcard } from './flashcards';

type PearlsCard = Flashcard & {
  sourceTitle: string;
  sourceChapter: number;
  sourcePages: string;
  sourceEdition: string;
  sourceReviewStatus: 'source-extracted' | 'clinically-validated';
};

const card = (
  id: string, sectionId: string, sectionTitle: string,
  question: string, answer: string, explanation: string, tags: string[], pages: string,
  status: PearlsCard['sourceReviewStatus'] = 'clinically-validated',
): PearlsCard => ({
  id: `pearls:ch31:${id}`,
  lessonId: 'hand-masses',
  topic: 'Benign and malignant masses of the hand',
  world: 'Hand & Upper Extremity',
  sectionId, sectionTitle, question, answer, explanation, tags,
  sourceReviewStatus: status,
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 31, sourcePages: pages, sourceEdition: '3rd edition (2016)',
});

export const chapter31AdditionalCards: PearlsCard[] = [
  card('soft-tissue-mass-red-flags','mass-assessment','Mass assessment',
    'Which clinical features should raise concern that a hand or upper-limb soft-tissue mass may be malignant?',
    'Rapid or progressive growth, deep location, fixation, recurrence after excision, neurological or vascular symptoms, and unexplained persistent pain.',
    'Size greater than 5 cm is a recognised warning feature, but smaller lesions can still be malignant. A suspicious mass should not undergo unplanned excision.',
    ['soft-tissue mass','red flags','sarcoma'],'283–284'),
  card('ultrasound-superficial-mass','tumour-imaging','Tumour imaging',
    'What is the usual first-line imaging test for an accessible, small, superficial soft-tissue mass with no clinical red flags?',
    'Ultrasound, provided it is performed and interpreted by an experienced service.',
    'Ultrasound can establish whether a lesion is cystic or solid, assess vascularity and define its relationship to superficial structures. Indeterminate or suspicious findings require MRI or specialist referral.',
    ['ultrasound','superficial mass','imaging'],'283–284'),
  card('mri-before-biopsy','sarcoma-imaging-biopsy','Sarcoma work-up',
    'Why should MRI be completed before biopsy when a soft-tissue sarcoma is suspected?',
    'MRI defines the tumour’s local extent and relationship to compartments, bone and neurovascular structures before biopsy-related haemorrhage or oedema can alter the appearance.',
    'The imaging and biopsy sequence should be planned with the specialist sarcoma team. MRI is the preferred local staging modality for suspicious extremity soft-tissue tumours.',
    ['MRI','biopsy sequence','sarcoma'],'283–284'),
  card('core-biopsy-tract-planning','sarcoma-imaging-biopsy','Sarcoma work-up',
    'What principles should guide biopsy of a suspected soft-tissue sarcoma of the hand?',
    'Refer to a sarcoma team, complete appropriate imaging first, and obtain image-guided core needle samples with a tract that can be removed during definitive surgery.',
    'An unplanned excision or poorly placed biopsy can contaminate additional tissue planes and compromise limb-sparing surgery. Open or excisional biopsy is reserved for selected cases after specialist discussion.',
    ['core needle biopsy','biopsy tract','sarcoma MDT'],'283'),
  card('glomus-imaging-selection','vascular-tumours','Glomus tumour',
    'When is imaging useful in a suspected subungual glomus tumour?',
    'MRI or high-frequency ultrasound is useful when the clinical diagnosis is uncertain, the lesion is occult, or precise localisation and extent will affect the surgical approach.',
    'A classic presentation may be diagnosed clinically. MRI is sensitive for small lesions, while ultrasound can provide a practical alternative in experienced hands; neither should delay appropriate treatment when the diagnosis is clear.',
    ['glomus tumour','MRI','ultrasound'],'284'),
  card('nail-unit-melanoma-biopsy','cutaneous-malignancy','Nail-unit melanoma',
    'What is the key diagnostic priority when a pigmented or amelanotic nail-unit lesion is suspicious for melanoma?',
    'Obtain an appropriately planned biopsy that allows reliable histological assessment of the lesion and Breslow thickness; avoid a superficial shave that may transect the tumour.',
    'Nail-unit sampling is technically demanding and should be planned by clinicians experienced in nail surgery and melanoma. Include the relevant nail matrix or bed tissue needed to assess the lesion.',
    ['nail-unit melanoma','biopsy','Breslow thickness'],'290'),
  card('melanoma-slnb-threshold','cutaneous-malignancy','Melanoma staging',
    'What determines whether sentinel lymph node biopsy should be discussed in a patient with cutaneous melanoma of the hand?',
    'The melanoma’s Breslow thickness, ulceration and other staging features—not the fact that the lesion is subungual by itself.',
    'Current melanoma guidance generally discusses SLNB for pT1b disease and recommends it for clinically node-negative tumours thicker than 1 mm. Individual decisions should follow current staging guidance and the melanoma MDT.',
    ['melanoma','sentinel lymph node biopsy','Breslow thickness'],'290','clinically-validated'),
  card('hand-melanoma-amputation-principle','cutaneous-malignancy','Melanoma surgery',
    'Why should amputation level not be determined by a fixed rule such as amputating through the next proximal joint for every subungual melanoma?',
    'Surgery should be individualised to achieve oncologically adequate margins while preserving as much useful digit length and function as safely possible.',
    'Modern management is based on tumour extent, margin requirements, histology and multidisciplinary planning. A blanket amputation rule from an older review is not an appropriate contemporary algorithm.',
    ['subungual melanoma','digit preservation','oncological margins'],'290','clinically-validated'),
];
