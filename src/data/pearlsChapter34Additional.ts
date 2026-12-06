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
  id: `pearls:ch34:additional:${id}`,
  lessonId: 'hand-compression-neuropathies',
  topic: 'Nerve compression syndromes',
  world: 'Hand & Upper Extremity',
  sectionId, sectionTitle, question, answer, explanation, tags,
  sourceReviewStatus: 'clinically-validated',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 34, sourcePages: pages, sourceEdition: '3rd edition (2016)',
});

export const chapter34AdditionalCards: PearlsCard[] = [
  card('cts6-clinical-diagnosis', 'carpal-tunnel-presentation', 'Carpal tunnel syndrome',
    'How should a typical presentation of carpal tunnel syndrome be diagnosed?',
    'Primarily by history and examination; a validated clinical tool such as CTS-6 can support the diagnosis.',
    'The 2024 AAOS guideline supports CTS-6 instead of routine ultrasound or nerve conduction studies in typical cases. Tests are useful when the presentation is uncertain, atypical or recurrent.',
    ['carpal tunnel syndrome', 'CTS-6', 'diagnosis'], '319–320'),
  card('cts-electrodiagnostics-indications', 'carpal-tunnel-severity', 'Carpal tunnel investigations',
    'When are nerve conduction studies and ultrasound useful in suspected carpal tunnel syndrome?',
    'When the diagnosis is uncertain, the presentation is atypical, severity needs clarification, or recurrent disease and alternative pathology are being considered.',
    'Do not order tests automatically for every classic presentation. Electrodiagnostic studies can help identify concomitant neuropathy or radiculopathy and provide a baseline when clinically needed.',
    ['carpal tunnel syndrome', 'electrodiagnostic studies', 'ultrasound'], '319–320'),
  card('cts-steroid-injection-counselling', 'carpal-tunnel-conservative', 'Carpal tunnel treatment',
    'What should patients be told about the expected duration of benefit from corticosteroid injection for carpal tunnel syndrome?',
    'It may provide short-term symptom relief, but it does not provide sustained long-term improvement.',
    'The 2024 AAOS guideline finds no long-term benefit. Injection may be considered for temporary relief in selected patients, but should not be presented as disease-modifying treatment or a durable substitute for indicated decompression.',
    ['carpal tunnel syndrome', 'corticosteroid injection', 'counselling'], '320'),
  card('ntos-diagnostic-approach', 'clinical-assessment', 'Thoracic outlet syndrome',
    'What should form the basis of diagnosing neurogenic thoracic outlet syndrome?',
    'A compatible history and neurological examination, reproduction of symptoms with appropriate provocative manoeuvres, and exclusion of more likely alternative diagnoses.',
    'No single pulse manoeuvre establishes neurogenic TOS. INTOS consensus supports the elevated arm stress test and supraclavicular Tinel sign as supportive tests; cervical or chest radiographs help identify a cervical rib, while electrodiagnostic studies and ultrasound may help assess alternatives or vascular involvement.',
    ['neurogenic thoracic outlet syndrome', 'EAST', 'Tinel sign'], '314–315'),
  card('ntos-first-line-treatment', 'clinical-algorithm', 'Thoracic outlet treatment',
    'What is the usual first-line treatment for neurogenic thoracic outlet syndrome without significant objective weakness or muscle atrophy?',
    'A structured programme of conservative management, usually for 3–6 months before considering surgery.',
    'INTOS consensus recommends earlier surgical consideration when there is significant muscle atrophy or weakness. Treatment should be directed by a specialist team after excluding cervical, shoulder and distal nerve causes.',
    ['neurogenic thoracic outlet syndrome', 'conservative treatment', 'surgery'], '315'),
  card('crps-budapest-criteria', 'differential-diagnosis', 'Complex regional pain syndrome',
    'What are the essential elements of the Budapest clinical criteria for complex regional pain syndrome?',
    'Disproportionate continuing pain; symptoms in at least 3 of 4 categories; observed signs in at least 2 categories; and no better diagnosis.',
    'The four categories are sensory, vasomotor, sudomotor/edema, and motor/trophic. Diagnosis is clinical and requires careful exclusion of mimics; a scan is not a substitute for the criteria.',
    ['CRPS', 'Budapest criteria', 'diagnosis'], '314'),
  card('crps-bone-scan-limit', 'differential-diagnosis', 'Complex regional pain syndrome',
    'Is three-phase bone scintigraphy required to diagnose complex regional pain syndrome?',
    'No. It may provide supportive information in selected cases, but CRPS is diagnosed clinically using the Budapest criteria.',
    'A normal scan does not exclude CRPS and an abnormal scan is not diagnostic. Investigations are mainly used when needed to assess alternative diagnoses.',
    ['CRPS', 'bone scintigraphy', 'diagnostic limitation'], '314'),
  card('cubital-surgery-selection', 'cubital-tunnel-surgery', 'Cubital tunnel surgery',
    'Does every patient undergoing cubital tunnel surgery require anterior transposition of the ulnar nerve?',
    'No. In-situ decompression is appropriate for many patients; transposition is selected for specific anatomical or clinical reasons, such as symptomatic nerve instability.',
    'Comparative evidence has not established one universally superior technique. Transposition can carry additional morbidity, so the choice should reflect nerve stability, anatomy, prior surgery and surgeon judgement.',
    ['cubital tunnel', 'in-situ decompression', 'ulnar nerve transposition'], '317'),
  card('pronator-vs-cts-localisation', 'pronator-syndrome', 'Pronator syndrome',
    'Which clinical features help distinguish proximal median nerve compression from carpal tunnel syndrome?',
    'Proximal forearm pain and sensory symptoms that may include the thenar eminence favour proximal median nerve compression; nocturnal paraesthesia is more typical of carpal tunnel syndrome.',
    'The palmar cutaneous branch leaves the median nerve proximal to the carpal tunnel, so thenar eminence sensation is usually spared in isolated CTS but may be affected by a more proximal lesion. Findings are variable and must be interpreted with the full examination.',
    ['pronator syndrome', 'carpal tunnel syndrome', 'median nerve'], '320–321'),
  card('wartenberg-vs-dequervain', 'wartenberg-syndrome', 'Superficial radial nerve',
    'How can superficial radial sensory nerve entrapment be distinguished from de Quervain tenosynovitis?',
    'Superficial radial nerve entrapment causes sensory paraesthesia over the dorsoradial hand without motor weakness; de Quervain disease produces pain related to the first dorsal extensor compartment and resisted thumb movement.',
    'A positive Finkelstein-type manoeuvre is not specific by itself. Map sensory symptoms, palpate the first dorsal compartment and assess pain with resisted thumb extension to avoid confusing neuritis with tendon disease.',
    ['Wartenberg syndrome', 'de Quervain', 'differential diagnosis'], '324'),
];
