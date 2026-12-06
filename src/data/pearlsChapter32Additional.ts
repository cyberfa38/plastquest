import type { Flashcard } from './flashcards';

// Additional Pearls-derived recall cards; management points are cross-checked against contemporary evidence.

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
): PearlsCard => ({
  id: `pearls:ch32:additional:${id}`,
  lessonId: 'hand-infections',
  topic: 'Hand infections',
  world: 'Hand & Upper Extremity',
  sectionId, sectionTitle, question, answer, explanation, tags,
  sourceReviewStatus: 'clinically-validated',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 32, sourcePages: pages, sourceEdition: '3rd edition (2016)',
});

export const chapter32AdditionalCards: PearlsCard[] = [
  card('fight-bite-assumption', 'infection-overview', 'Bite wounds',
    'Why should a small wound over an MCP joint after a clenched-fist injury be treated as a potentially deep injury?',
    'The tooth may have penetrated the extensor mechanism, joint capsule or metacarpal head when the fist was clenched, while the skin wound can appear deceptively minor.',
    'Examine the wound with the hand positioned to reproduce the injury mechanism. A superficial-looking wound does not exclude joint inoculation or cartilage injury.',
    ['fight bite', 'MCP joint', 'deep injury'], '294–295'),
  card('fight-bite-management', 'infection-overview', 'Bite wounds',
    'What are the key management principles for a suspected human fight bite over an MCP joint?',
    'Urgent hand-surgical assessment, thorough irrigation and exploration as indicated, debridement, appropriate cultures, antimicrobial cover for human oral flora, and usually leaving the wound open.',
    'Eikenella and anaerobes may be involved. Amoxicillin–clavulanate is commonly used when appropriate to local guidance and allergy status; do not close a contaminated hand bite primarily.',
    ['human bite', 'Eikenella', 'source control'], '294–295'),
  card('animal-bite-imaging', 'infection-overview', 'Bite wounds',
    'What should plain radiographs assess after a penetrating animal bite to the hand?',
    'A retained tooth fragment or other foreign body, fracture, joint involvement and—when infection is established—possible bone changes or soft-tissue gas.',
    'A puncture wound can conceal a retained fragment. Imaging complements, but does not replace, careful examination and wound exploration when clinically indicated.',
    ['animal bite', 'radiograph', 'foreign body'], '295'),
  card('acute-paronychia-abscess', 'infection-overview', 'Paronychia',
    'How does the presence of a fluctuant abscess change the management of acute paronychia?',
    'A drainable collection requires drainage; without an abscess, local soaks and appropriate topical treatment may be sufficient, with oral antibiotics reserved for selected cases.',
    'Do not automatically remove the nail plate. Nail removal is considered when there is substantial subungual extension or the nail plate prevents adequate drainage.',
    ['acute paronychia', 'abscess', 'drainage'], '296'),
  card('chronic-paronychia-concept', 'infection-overview', 'Paronychia',
    'What is the central pathophysiological concept in chronic paronychia?',
    'It is primarily an irritant inflammatory dermatitis caused by disruption of the nail-fold barrier, often related to repeated wet work or irritant exposure.',
    'Candida may colonise damaged tissue but is not necessarily the primary cause. Reduce moisture and irritants, restore the barrier and use anti-inflammatory treatment when appropriate.',
    ['chronic paronychia', 'irritant dermatitis', 'nail fold'], '296'),
  card('pft-treatment-escalation', 'flexor-tenosynovitis', 'Pyogenic flexor tenosynovitis',
    'When may a closely monitored non-operative trial be considered in early pyogenic flexor tenosynovitis?',
    'In selected patients presenting very early with mild findings, under urgent hand-surgical supervision, using intravenous antibiotics, elevation, splintage and frequent repeat examination.',
    'There is no universally validated treatment algorithm. Progression, advanced presentation, systemic illness or failure to improve promptly requires urgent operative drainage; observation must never become a reason for delay.',
    ['pyogenic flexor tenosynovitis', 'antibiotics', 'surgical decision'], '298',),
  card('pft-imaging-principle', 'flexor-tenosynovitis', 'Pyogenic flexor tenosynovitis',
    'Should imaging be allowed to delay treatment when the clinical picture strongly suggests pyogenic flexor tenosynovitis?',
    'No. The diagnosis is primarily clinical, and urgent specialist assessment and treatment take priority.',
    'Plain radiographs may identify a foreign body, fracture or gas. Ultrasound can help in uncertain cases, but imaging is not a prerequisite and must not delay escalation.',
    ['tenosynovitis', 'imaging', 'urgent assessment'], '298'),
  card('small-joint-septic-arthritis-treatment', 'septic-arthritis', 'Septic arthritis',
    'What are the core treatment goals in septic arthritis of a finger joint?',
    'Prompt drainage or washout of infected joint fluid, appropriate antimicrobial therapy guided by cultures, and early supervised mobilisation once infection control permits.',
    'Cartilage damage and stiffness can develop quickly. Reassessment is essential, and repeat washout may be needed if infection persists.',
    ['septic arthritis', 'washout', 'hand therapy'], '303–304'),
  card('hand-osteomyelitis-workup', 'osteomyelitis-and-implants', 'Osteomyelitis',
    'What should be obtained during operative debridement when hand osteomyelitis is suspected?',
    'Deep tissue and bone samples for microbiology, with histopathology when indicated, before tailoring antimicrobial treatment whenever the patient’s condition allows.',
    'Superficial swabs may not represent the bone pathogen. Combine source control with culture-directed antimicrobial therapy and assess the stability and viability of the involved bone.',
    ['hand osteomyelitis', 'bone culture', 'debridement'], '303'),
  card('water-exposure-pathogens', 'infection-overview', 'Unusual infections',
    'Which exposure history should change the microbiological differential in a hand wound exposed to natural water?',
    'Freshwater or brackish/seawater exposure should raise concern for organisms such as Aeromonas, Vibrio species and Mycobacterium marinum, depending on the environment.',
    'Ask specifically about the type of water, timing and occupational or recreational exposure. Alert the microbiology laboratory when atypical organisms are suspected because special culture conditions or prolonged incubation may be required.',
    ['water exposure', 'Aeromonas', 'Vibrio', 'Mycobacterium marinum'], '302'),
];
