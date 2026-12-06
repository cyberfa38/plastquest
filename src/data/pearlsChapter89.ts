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

const lesson = 'gender-affirmation-surgery';

const rows: Row[] = [
  {
    id: 'feminising-hormone-expected-effects',
    section: 'hormone-therapy',
    title: 'Expected effects of feminising hormone therapy',
    q: 'Which physical changes may occur with feminising gender-affirming hormone therapy?',
    a: 'Oestrogen-based therapy, usually combined with androgen suppression when indicated, may produce breast development, redistribution of body fat, reduced muscle mass, softer skin and reduced libido. The degree and timing of change vary between individuals.',
    e: 'Breast development is variable and may continue over an extended period. Do not promise a particular cup size or assume hormone therapy alone will achieve the patient’s desired chest contour; assess the actual tissue envelope.',
    p: '836',
  },
  {
    id: 'masculinising-hormone-effects-fertility',
    section: 'hormone-therapy',
    title: 'Masculinising hormone effects and fertility',
    q: 'What changes and reproductive implications should be discussed before testosterone therapy?',
    a: 'Testosterone may increase muscle mass, facial and body hair, acne and libido, deepen the voice, cause clitoral enlargement and vaginal atrophy, and stop menstruation. Fertility may be reduced and the effect may be temporary or persistent.',
    e: 'Discuss fertility goals and preservation options before treatment when relevant. Testosterone-induced voice deepening may persist after stopping therapy; menstrual suppression does not guarantee infertility.',
    p: '836',
  },
  {
    id: 'chest-anatomy-top-surgery',
    section: 'chest-masculinization-selection',
    title: 'Chest anatomy relevant to top surgery',
    q: 'Which anatomical differences between typical male and female chests are relevant when planning chest masculinisation?',
    a: 'The male chest is often broader with more developed pectoral musculature. The areola is typically smaller, and the nipple-to-inframammary-fold distance is often shorter.',
    e: 'These are population-level tendencies, not rules for an individual patient. Plan nipple position, size and contour from the patient’s own chest dimensions, skin envelope and goals.',
    p: '836',
  },
  {
    id: 'binding-skin-elasticity',
    section: 'chest-masculinization-selection',
    title: 'Breast binding and skin elasticity',
    q: 'Why is a history of long-term chest binding relevant when planning chest masculinisation?',
    a: 'Repeated binding may reduce skin elasticity. A less elastic skin envelope may not retract adequately after glandular tissue removal, increasing the need for skin excision.',
    e: 'Ask about binding as part of the chest history, but base technique selection on examination of skin quality, ptosis, tissue volume and nipple–areola position rather than history alone.',
    p: '837',
  },
  {
    id: 'neoclitoris-dorsal-glans',
    section: 'transfeminine-genital',
    title: 'Neoclitoris formation in vaginoplasty',
    q: 'Which tissue is commonly used to construct the neoclitoris during penile-inversion vaginoplasty?',
    a: 'A sensate portion of the dorsal glans penis is commonly used to create the neoclitoris.',
    e: 'Preserving the neurovascular supply and sensation is a key technical goal. The exact design is individualised to anatomy and operative technique.',
    p: '837',
  },
  {
    id: 'intestinal-vaginoplasty-benefits',
    section: 'transfeminine-genital',
    title: 'Potential advantages of intestinal vaginoplasty',
    q: 'What are the potential advantages of using a bowel segment for neovaginal reconstruction?',
    a: 'A vascularised bowel segment provides a naturally moist mucosal lining and may reduce the need for lubrication. Some patients may require less intensive dilation than after skin-based reconstruction, but dilation and follow-up may still be necessary.',
    e: 'Do not promise freedom from dilation or stenosis. The choice depends on patient goals, previous surgery, abdominal suitability, bowel risks and the reconstructive team’s experience.',
    p: '837',
  },
  {
    id: 'intestinal-vaginoplasty-drawbacks',
    section: 'transfeminine-genital',
    title: 'Drawbacks of intestinal vaginoplasty',
    q: 'What important disadvantages should be discussed before sigmoid or other intestinal vaginoplasty?',
    a: 'It requires intra-abdominal surgery and bowel anastomosis, with risks such as bowel leak, ileus, infection and bowel-related complications. A defunctionalised segment may develop diversion colitis; mucus production, malodour and bleeding can also occur.',
    e: 'The older Pearls chapter additionally notes friable mucosa with postcoital bleeding and a theoretical long-term neoplasia concern. Explain the actual risks for the selected bowel segment and the need for long-term follow-up.',
    p: '837',
  },
  {
    id: 'vaginoplasty-rectal-injury',
    section: 'transfeminine-genital',
    title: 'Rectal injury during vaginoplasty',
    q: 'How should a recognised rectal injury during vaginoplasty be managed?',
    a: 'Recognise and assess the injury immediately, obtain appropriate surgical assistance, and perform a secure repair, commonly in two layers, with drainage or diversion considered according to the injury and contamination.',
    e: 'The exact repair and need for diversion depend on injury level, size, tissue viability, contamination and patient stability. A rectal injury requires a clear postoperative infection and fistula surveillance plan.',
    p: '837',
  },
  {
    id: 'rectovaginal-fistula-diversion',
    section: 'transfeminine-genital',
    title: 'Rectovaginal fistula after vaginoplasty',
    q: 'What additional procedure may be required in a patient with a rectovaginal fistula after vaginoplasty?',
    a: 'A diverting faecal stoma may be required in selected patients, alongside control of infection and a planned fistula repair strategy.',
    e: 'Diversion is not automatic for every fistula. The decision depends on fistula size and location, tissue condition, sepsis, symptoms and the planned definitive reconstruction.',
    p: '837',
  },
  {
    id: 'perioperative-estrogen-vte',
    section: 'hormone-therapy',
    title: 'Perioperative oestrogen and VTE risk',
    q: 'Should gender-affirming oestrogen therapy automatically be stopped before every operation to prevent venous thromboembolism?',
    a: 'No. Routine cessation is not supported as a universal rule. Discuss continuation or temporary modification individually with the patient and hormone prescriber, considering formulation, personal VTE history, other risk factors, procedure, mobility and the thromboprophylaxis plan.',
    e: 'The 2016 Pearls chapter recommends stopping oestrogen for approximately two weeks, but this is dated and should not be copied as a blanket instruction. WPATH SOC8 and perioperative guidance favour collaboration and shared, individualised risk assessment.',
    p: '837',
  },
  {
    id: 'metoidioplasty-suspensory-release',
    section: 'metoidioplasty',
    title: 'Metoidioplasty lengthening manoeuvre',
    q: 'Which releases are described to mobilise and lengthen the hormonally enlarged clitoris during metoidioplasty?',
    a: 'Release of the suspensory ligament and division or release of ventral chordae are used to mobilise the clitoral shaft.',
    e: 'The aim is to increase the visible length while preserving neurovascular structures and sensation. The achievable length remains limited by native anatomy and tissue characteristics.',
    p: '838',
  },
  {
    id: 'metoidioplasty-urethral-flap',
    section: 'urethral-reconstruction',
    title: 'Urethral lengthening in metoidioplasty',
    q: 'Which local tissue may be used to lengthen the urethra during metoidioplasty?',
    a: 'Labia minora tissue, including vaginal musculomucosal flaps, may be used to construct the lengthened urethral segment.',
    e: 'The urethral reconstruction must be well vascularised and tension-free. The patient should understand the risks of fistula, stricture and an unsatisfactory urinary stream.',
    p: '838',
  },
  {
    id: 'metoidioplasty-urethral-complications',
    section: 'metoidioplasty',
    title: 'Metoidioplasty: key urethral complications',
    q: 'Which two complications are classically emphasised after metoidioplasty?',
    a: 'Urethrocutaneous fistula and urethral stricture.',
    e: 'These can compromise standing micturition and may require catheterisation, endoscopic treatment or staged surgical revision. Explain that standing urination is not guaranteed.',
    p: '838',
  },
  {
    id: 'rfff-phalloplasty-donor-tradeoff',
    section: 'phalloplasty-flaps',
    title: 'Radial forearm flap: principal trade-off',
    q: 'What are the principal advantages and donor-site disadvantage of the radial forearm free flap for phalloplasty?',
    a: 'It provides thin, pliable tissue suitable for a tube-within-a-tube design and can be sensate after nerve coaptation. The major trade-off is a conspicuous forearm donor-site defect, often requiring skin grafting.',
    e: 'Assess forearm vascular anatomy, skin quality, donor-site acceptability and the patient’s willingness to accept a visible scar. The flap is not automatically the best choice for every patient.',
    p: '838',
  },
  {
    id: 'alt-phalloplasty-tubularisation',
    section: 'phalloplasty-flaps',
    title: 'ALT flap bulk in phalloplasty',
    q: 'Why can an anterolateral thigh flap be difficult to use for a tube-within-a-tube phalloplasty?',
    a: 'The ALT flap may be too thick or bulky for reliable tubularisation of both the neophallus and an internal urethra, particularly in patients with substantial thigh subcutaneous fat.',
    e: 'Preoperative pinch thickness and donor-site anatomy matter. Primary or staged thinning may be considered selectively, but can threaten flap perfusion; urethral reconstruction may need a separate strategy.',
    p: '838',
  },
  {
    id: 'latissimus-phalloplasty-sensation',
    section: 'phalloplasty-flaps',
    title: 'Latissimus dorsi flap: sensory limitation',
    q: 'What important functional limitation is associated with a latissimus dorsi myocutaneous flap used for phalloplasty?',
    a: 'The flap is generally insensate unless an appropriate sensory nerve is included and coapted; it does not inherently provide the same sensory potential as a sensate radial forearm flap.',
    e: 'Flap choice should account for sensation, bulk, donor-site morbidity, vascular reliability and urethral reconstruction. Do not assume that all transferred skin will become sensate.',
    p: '838',
  },
  {
    id: 'phalloplasty-nerve-coaptation',
    section: 'phalloplasty-flaps',
    title: 'Sensory nerve coaptation in phalloplasty',
    q: 'Which donor and recipient nerves are described for providing protective and erogenous sensation after radial forearm phalloplasty?',
    a: 'The medial and lateral antebrachial cutaneous nerves may be coapted to recipient nerves such as the ilioinguinal nerve for protective sensation and the dorsal clitoral nerve for erogenous sensation.',
    e: 'Nerve selection and coaptation are individualised to anatomy and surgical design. Sensory recovery is variable and should never be guaranteed.',
    p: '838',
  },
  {
    id: 'phalloplasty-vascular-anastomoses',
    section: 'phalloplasty-flaps',
    title: 'Radial forearm flap vascular anastomoses',
    q: 'What recipient vessels are described in the Pearls chapter for radial forearm free-flap phalloplasty?',
    a: 'The radial artery may be anastomosed end-to-side to the common or superficial femoral artery, and the cephalic vein may be anastomosed to the great saphenous vein.',
    e: 'These are described configurations, not mandatory universal choices. Recipient-vessel selection depends on prior surgery, vascular anatomy, flap pedicle length and the operating team’s plan.',
    p: '838',
  },
  {
    id: 'gender-nasal-morphology',
    section: 'middle-third-feminization',
    title: 'Nasal profile differences in facial gender analysis',
    q: 'Which nasal profile features are traditionally described when comparing masculine and feminine nasal morphology?',
    a: 'The feminine nose is often described as smaller, with a more obtuse nasolabial angle and a more upturned tip. The masculine nose is described as having a more acute nasofrontal angle.',
    e: 'These are descriptive tendencies, not diagnostic rules or universal aesthetic ideals. Surgical planning should respect the patient’s ancestry, baseline anatomy, nasal function and personal goals.',
    p: '839',
  },
  {
    id: 'gender-mandibular-morphology',
    section: 'lower-third-feminization',
    title: 'Mandibular morphology in facial gender analysis',
    q: 'Which mandibular features are traditionally described as more masculine compared with a feminine lower face?',
    a: 'A more acute gonial angle and greater lateral flaring are traditionally associated with a masculine lower face. A feminine lower face is often described as narrower and more tapered, with a smaller chin.',
    e: 'These are population-level descriptions rather than prescriptive ideals. Assess occlusion, nerve position, skeletal strength and the patient’s desired facial identity before contouring.',
    p: '839',
  },
  {
    id: 'voice-feminization-surgery',
    section: 'thyroid-cartilage-reduction',
    title: 'Voice feminisation surgery',
    q: 'What are the main surgical principles used to raise vocal pitch in voice feminisation surgery?',
    a: 'Techniques may shorten the effective vibrating vocal-fold length, increase vocal-fold tension or reduce the vibrating mass.',
    e: 'Voice surgery is distinct from thyroid cartilage reduction. Oestrogen therapy does not reliably raise an established adult vocal pitch; patients need specialist voice assessment and counselling about pitch, resonance, vocal quality and airway risks.',
    p: '840',
  },
];

export const chapter89Cards: PearlsCard[] = rows.map((r) => ({
  id: `pearls:ch89:${r.id}`,
  lessonId: lesson,
  topic: 'Gender affirmation surgery',
  world: 'Aesthetic Surgery',
  sectionId: r.section,
  sectionTitle: r.title,
  question: r.q,
  answer: r.a,
  explanation: r.e,
  tags: ['gender-affirmation-surgery', 'chapter-89', r.id],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 89,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));
