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
): PearlsCard => ({
  id: `pearls:ch33:additional:${id}`,
  lessonId: 'hand-dupuytren-disease',
  topic: 'Dupuytren disease',
  world: 'Hand & Upper Extremity',
  sectionId, sectionTitle, question, answer, explanation, tags,
  sourceReviewStatus: 'clinically-validated',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 33, sourcePages: pages, sourceEdition: '3rd edition (2016)',
});

export const chapter33AdditionalCards: PearlsCard[] = [
  card('risk-associations', 'risk-factors', 'Risk factors and associations',
    'Which patient factors are associated with Dupuytren disease?',
    'Family history, diabetes, smoking, alcohol use and epilepsy are reported associations.',
    'These are epidemiological associations, not proof that any single factor caused the disease in an individual patient.',
    ['risk factors', 'family history', 'diabetes'], '305–306'),
  card('digit-predilection', 'clinical-pattern', 'Clinical pattern',
    'Which digits are most commonly affected by Dupuytren disease?',
    'The ring and little fingers.',
    'The disease usually begins in the palm and may extend distally along the affected rays, producing MCP and PIP flexion contractures.',
    ['ring finger', 'little finger', 'clinical pattern'], '305'),
  card('mcp-adduction-dip-cords', 'cord-anatomy', 'Cord anatomy',
    'Which pathological structures may cause MCP adduction and DIP flexion in Dupuytren disease?',
    'Natatory cords limit finger abduction; a retrovascular cord may contribute to DIP flexion.',
    'Recognising the cord responsible for each deformity helps distinguish a simple flexion contracture from more complex digital involvement.',
    ['natatory cord', 'retrovascular cord', 'DIP joint'], '307'),
  card('unaffected-ligaments', 'cord-anatomy', 'Cord anatomy',
    'Which normal digital ligaments are generally spared by Dupuytren disease?',
    'Cleland and Landsmeer ligaments, and the superficial and deep transverse palmar ligaments.',
    'Distinguishing involved pathological fascial bands from spared normal ligaments is important when planning safe dissection.',
    ['Cleland ligament', 'Landsmeer ligament', 'palmar ligaments'], '307'),
  card('palmar-nodule-differential', 'differential-diagnosis', 'Differential diagnosis',
    'What important lesions should be considered in the differential diagnosis of an isolated palmar nodule?',
    'Ganglion, epidermal inclusion cyst and epithelioid sarcoma, among other causes.',
    'Do not assume every palmar lump is Dupuytren disease. Atypical, enlarging, painful or fixed masses need appropriate assessment and investigation.',
    ['palmar nodule', 'differential diagnosis', 'epithelioid sarcoma'], '308'),
  card('boutonniere-differential', 'differential-diagnosis', 'Differential diagnosis',
    'Which joint posture may suggest boutonnière deformity rather than an isolated Dupuytren PIP contracture?',
    'PIP flexion with DIP hyperextension.',
    'Assess DIP mobility and the extensor mechanism. A contracted oblique retinacular ligament may limit passive DIP flexion when the PIP is extended.',
    ['boutonnière deformity', 'PIP contracture', 'DIP joint'], '308'),
  card('treatment-indication-function', 'treatment-selection', 'Treatment selection',
    'What is the principal indication for intervention in Dupuytren contracture?',
    'Progressive contracture that significantly interferes with hand function, after shared decision-making.',
    'A 30-degree MCP contracture or a positive tabletop test can support referral, but neither should replace assessment of function, patient goals, joint involvement and treatment risks.',
    ['treatment indication', 'function', 'shared decision-making'], '309'),
  card('early-nodule-observation', 'treatment-selection', 'Treatment selection',
    'How should an isolated Dupuytren nodule without contracture or functional impairment usually be managed?',
    'Observation and counselling; routine intervention is not indicated.',
    'Current guidance does not support established treatments such as splinting or radiotherapy as reliable ways to prevent progression. Reassess if contracture or functional limitation develops.',
    ['early disease', 'observation', 'radiotherapy'], '309'),
  card('pnf-vs-fasciectomy', 'treatment-options', 'Treatment options',
    'How do percutaneous needle fasciotomy and limited fasciectomy differ in their trade-offs?',
    'Needle fasciotomy offers less invasive, faster recovery but more recurrence; limited fasciectomy is more durable but has greater operative morbidity.',
    'Treatment choice depends on cord anatomy, joint involved, recurrence risk, comorbidity, recovery priorities and patient preference. No single technique suits every contracture.',
    ['needle fasciotomy', 'limited fasciectomy', 'recurrence'], '310–311'),
  card('radiotherapy-evidence', 'treatment-options', 'Treatment options',
    'Is radiotherapy an established routine treatment for Dupuytren disease?',
    'No. Evidence is insufficient to recommend routine radiotherapy; use should be restricted to appropriate research or governance settings.',
    'Do not present radiotherapy as a standard alternative to observation or established contracture-release procedures.',
    ['radiotherapy', 'evidence', 'treatment options'], '308–309'),
];
