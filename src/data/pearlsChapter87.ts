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

const lesson = 'lower-extremity-reconstruction';

const rows: Row[] = [
  {
    id: 'anterior-thigh-compartment',
    section: 'ler-primary-assessment',
    title: 'Anterior thigh compartment',
    q: 'Which major muscles and motor nerve define the anterior compartment of the thigh?',
    a: 'The quadriceps femoris and sartorius are supplied by the femoral nerve. Iliopsoas and pectineus are also associated with the anterior proximal thigh region, with anatomical variation in pectineus innervation.',
    e: 'The femoral nerve is the principal motor nerve of the anterior thigh. When describing compartment anatomy, distinguish the main muscle group from adjacent proximal muscles and acknowledge the variable innervation of pectineus.',
    p: '823',
  },
  {
    id: 'medial-thigh-compartment',
    section: 'ler-primary-assessment',
    title: 'Medial thigh compartment',
    q: 'Which muscles and nerve are characteristic of the medial compartment of the thigh?',
    a: 'The gracilis and adductor longus, brevis and magnus are the principal adductors; the obturator nerve supplies most of this compartment. The profunda femoris system provides its principal arterial supply.',
    e: 'The hamstring portion of adductor magnus is an important exception: it is supplied by the tibial division of the sciatic nerve rather than the obturator nerve.',
    p: '823',
  },
  {
    id: 'posterior-thigh-compartment',
    section: 'ler-primary-assessment',
    title: 'Posterior thigh compartment',
    q: 'Which muscles form the posterior thigh compartment, and what are their principal nerve and arterial supplies?',
    a: 'Biceps femoris, semitendinosus and semimembranosus are the hamstrings. They are supplied predominantly by the sciatic nerve and receive important perforating branches from the profunda femoris artery.',
    e: 'The short head of biceps femoris is supplied by the common fibular division of the sciatic nerve; most other hamstring muscles are supplied by its tibial division.',
    p: '823',
  },
  {
    id: 'foot-biomechanics-reconstruction',
    section: 'ler-distal-free',
    title: 'Foot biomechanics after reconstruction',
    q: 'What normal gait transition is difficult to reproduce with a soft-tissue flap alone?',
    a: 'The foot must behave as a flexible structure at initial contact and adapt to the ground, then become a relatively rigid lever for push-off through the forefoot.',
    e: 'The intact osteoligamentous architecture contributes to energy conservation and efficient gait. A flap can restore coverage but cannot recreate all the native joint, ligament and load-transfer mechanics.',
    p: '824',
  },
  {
    id: 'lower-limb-bone-sarcoma-site',
    section: 'ler-reconstructive-options',
    title: 'Lower-limb bone sarcoma location',
    q: 'What is a common location for primary bony sarcomas of the lower extremity?',
    a: 'The proximal tibia is a common location.',
    e: 'This region is important for reconstructive planning because wide resection may leave a large periarticular defect and an oncologic endoprosthesis requiring durable soft-tissue coverage.',
    p: '825',
  },
  {
    id: 'bone-sarcoma-salvage-complications',
    section: 'ler-reconstructive-options',
    title: 'Complications after limb-sparing bone sarcoma surgery',
    q: 'Which complications should be anticipated after limb-sparing reconstruction for a distal femoral or proximal tibial bone sarcoma?',
    a: 'Wound-healing problems including skin-flap necrosis, wound infection, nerve palsy and hardware or endoprosthesis failure.',
    e: 'The risk is influenced by the extent of resection, previous or planned radiotherapy, soft-tissue quality, neurovascular dissection and the durability of the reconstruction.',
    p: '825',
  },
  {
    id: 'periarticular-bone-sarcoma-options',
    section: 'ler-reconstructive-options',
    title: 'Reconstruction after periarticular bone sarcoma resection',
    q: 'What are the principal treatment pathways after resection of a distal femoral or proximal tibial bone sarcoma?',
    a: 'Options include limb-sparing reconstruction with an oncologic endoprosthesis and planned soft-tissue coverage, amputation, or rotationplasty in selected children.',
    e: 'The choice depends on oncologic margins, neurovascular involvement, remaining function, skeletal maturity, expected rehabilitation and the patient’s informed preferences. No single pathway is suitable for every tumour.',
    p: '825',
  },
  {
    id: 'knee-endoprosthesis-flap-coverage',
    section: 'ler-reconstructive-options',
    title: 'Flap coverage of a knee endoprosthesis',
    q: 'Why should vascularised flap coverage be planned when an oncologic endoprosthesis is placed around the knee?',
    a: 'Tumour resection may remove adjacent soft tissue, skeletonise neurovascular structures and require broad skin flaps. The remaining envelope may be too thin or poorly vascularised to protect the implant reliably.',
    e: 'Well-vascularised tissue helps provide durable implant coverage and fills dead space. The flap should be planned before resection with the orthopaedic oncology team, not selected only after wound breakdown.',
    p: '825',
  },
  {
    id: 'rotationplasty-principle',
    section: 'ler-reconstructive-options',
    title: 'Rotationplasty',
    q: 'What is the reconstructive principle of rotationplasty after selected paediatric distal femoral or proximal tibial tumour resection?',
    a: 'The distal limb is rotated 180 degrees and reattached so that the ankle functions as a biological knee within a prosthesis.',
    e: 'It is a specialised limb-sparing option for selected children. Suitability depends on tumour clearance, neurovascular anatomy, ankle function, rehabilitation and the child’s and family’s ability to accept the appearance and prosthetic pathway.',
    p: '825',
  },
  {
    id: 'common-peroneal-injury-mechanisms',
    section: 'ler-complications',
    title: 'Mechanisms of common peroneal nerve injury',
    q: 'Which injury mechanisms should raise suspicion of common peroneal nerve damage?',
    a: 'Tibial or fibular fractures, traction or adduction injury around the knee, sharp laceration, gunshot injury and iatrogenic injury around the fibular neck or during fibula harvest.',
    e: 'The nerve is vulnerable as it winds around the fibular neck. Examine ankle dorsiflexion, toe extension, eversion and dorsal-foot sensation, and document the findings before and after intervention.',
    p: '825',
  },
  {
    id: 'common-peroneal-foot-drop',
    section: 'ler-complications',
    title: 'Common peroneal nerve palsy',
    q: 'What characteristic motor deficit follows a significant common peroneal nerve injury?',
    a: 'Weakness or loss of ankle dorsiflexion, toe extension and eversion, producing foot drop and often a steppage gait.',
    e: 'The exact pattern depends on the lesion level and whether the superficial and deep fibular divisions are both affected. Assess tibialis anterior, toe extensors and evertors separately.',
    p: '825–826',
  },
  {
    id: 'peroneal-nerve-repair-and-transfer',
    section: 'ler-complications',
    title: 'Reconstruction after common peroneal nerve disruption',
    q: 'What are the principal reconstructive options after common peroneal nerve disruption?',
    a: 'A clean, low-energy sharp injury may be treated with primary nerve repair, with an interposition nerve graft when a tension-free repair is not possible. Tibialis posterior tendon transfer is an option for persistent foot drop when the donor muscle is functional.',
    e: 'Choice depends on mechanism, continuity, gap length, timing, denervation duration, joint suppleness and donor strength. Tendon transfer is not a substitute for timely nerve assessment in a potentially repairable acute injury.',
    p: '826',
  },
  {
    id: 'below-knee-tourniquet-peroneal-nerve',
    section: 'ler-primary-assessment',
    title: 'Tourniquet position and peroneal nerve safety',
    q: 'Why should a tourniquet cuff be avoided immediately below the knee?',
    a: 'Compression near the fibular head can injure the common peroneal nerve and cause postoperative palsy. When a tourniquet is required, position it proximal to the knee and avoid compressing a vascular bypass graft.',
    e: 'The common peroneal nerve is superficial around the fibular neck. Check the vascular history and document baseline nerve function before tourniquet use.',
    p: '826',
  },
  {
    id: 'large-tibial-bone-gap-options',
    section: 'ler-reconstructive-options',
    title: 'Large segmental tibial bone defects',
    q: 'Which reconstructive strategies may be considered for a large segmental tibial bone defect, for example one exceeding 5 cm?',
    a: 'Options include acute shortening followed by lengthening, distraction osteogenesis or bone transport with a ring external fixator, free vascularised fibula transfer, and the induced-membrane (Masquelet) technique.',
    e: 'Selection depends on defect length and location, infection, vascularity, soft-tissue envelope, limb alignment, patient tolerance of external fixation, donor-site morbidity and the team’s experience.',
    p: '828',
  },
  {
    id: 'acute-shortening-lengthening',
    section: 'ler-reconstructive-options',
    title: 'Acute shortening and later lengthening',
    q: 'How can acute shortening help manage a segmental tibial bone and soft-tissue defect?',
    a: 'Selected defects can be acutely shortened to reduce the gap and facilitate soft-tissue closure, followed later by gradual lengthening or bone transport to restore limb length.',
    e: 'This strategy is only suitable when shortening does not create unacceptable tension, compromise distal perfusion or produce intolerable deformity. Vascular status and alignment must be monitored closely.',
    p: '828',
  },
  {
    id: 'masquelet-first-stage',
    section: 'ler-reconstructive-options',
    title: 'Masquelet technique: first stage',
    q: 'What are the key steps in the first stage of the induced-membrane (Masquelet) technique?',
    a: 'After thorough debridement and stable skeletal fixation, a polymethylmethacrylate (PMMA) spacer is placed in the bone defect to maintain the space and induce a vascularised membrane.',
    e: 'The first stage also requires control of contamination or infection and durable soft-tissue coverage. A spacer does not compensate for inadequate debridement or unstable fixation.',
    p: '828',
  },
  {
    id: 'masquelet-second-stage',
    section: 'ler-reconstructive-options',
    title: 'Masquelet technique: second stage',
    q: 'What is performed during the second stage of the induced-membrane technique?',
    a: 'The PMMA spacer is removed while preserving the induced membrane, and the membrane cavity is filled with cancellous bone graft with stable fixation maintained.',
    e: 'The membrane provides a biologically active chamber. Timing and graft volume are individualised according to infection control, soft-tissue healing, defect size and the patient’s condition.',
    p: '828',
  },
  {
    id: 'vascularised-fibula-bone-gap',
    section: 'ler-reconstructive-options',
    title: 'Free vascularised fibula for tibial bone loss',
    q: 'What is the principal role of a free vascularised fibula graft in a large tibial segmental defect?',
    a: 'It transfers living vascularised bone to bridge a long segmental defect and can provide a biological reconstruction when a conventional nonvascularised graft is unlikely to be sufficient.',
    e: 'Plan recipient vessels, fixation, soft-tissue coverage and donor-leg safety together. The graft may require prolonged protection and can hypertrophy over time under load.',
    p: '828',
  },
  {
    id: 'ilizarov-distraction-rate',
    section: 'ler-reconstructive-options',
    title: 'Ilizarov distraction rate',
    q: 'What is the commonly taught distraction rate for Ilizarov bone transport, and how is it divided?',
    a: 'Approximately 1 mm per day, commonly delivered as four increments of 0.25 mm.',
    e: 'This is a starting framework, not an inflexible prescription. Adjust the rate according to regenerate formation, pain, soft-tissue tension, nerve symptoms and radiographic progression.',
    p: '828',
  },
  {
    id: 'ilizarov-consolidation',
    section: 'ler-reconstructive-options',
    title: 'Ilizarov consolidation phase',
    q: 'When can an Ilizarov frame be removed after distraction osteogenesis?',
    a: 'After adequate consolidation of the regenerate is demonstrated clinically and radiographically; frame removal is not determined by a fixed calendar interval alone.',
    e: 'The textbook describes a consolidation period roughly comparable to the distraction period as a rule of thumb. Actual timing varies with regenerate quality, site, age, stability and loading.',
    p: '828',
  },
  {
    id: 'paprika-sign-bone-viability',
    section: 'ler-osteomyelitis',
    title: 'Paprika sign',
    q: 'What is the paprika sign during debridement of suspected osteomyelitis?',
    a: 'Punctate bleeding from the bone surface after removing nonviable bone, often using a burr, suggesting that the remaining bone is viable.',
    e: 'It is an intraoperative viability clue, not a substitute for the overall assessment of bone quality, extent of infection, deep cultures, imaging and adequate source control.',
    p: '827',
  },
  {
    id: 'transtibial-amputation-length',
    section: 'ler-vascular-amputation',
    title: 'Transtibial residual-limb length',
    q: 'What residual tibial length is commonly used as a planning guide for a below-knee amputation?',
    a: 'The Pearls chapter describes approximately 12–15 cm from the knee joint line as a useful target, but the final level must be individualised.',
    e: 'Preserve the longest length that can heal with durable soft-tissue coverage and fit the intended prosthesis. A very short stump reduces leverage; an excessively distal stump may lack reliable coverage or prosthetic clearance.',
    p: '828',
  },
  {
    id: 'lisfranc-amputation-level',
    section: 'ler-vascular-amputation',
    title: 'Lisfranc amputation level',
    q: 'At which anatomical level is a Lisfranc amputation performed?',
    a: 'Through the tarsometatarsal joints, separating the metatarsal bases from the cuneiforms and cuboid.',
    e: 'This is a midfoot disarticulation, not a transmetatarsal amputation. Residual equinus and varus forces can compromise function, so tendon balancing and durable plantar coverage may be important.',
    p: '828',
  },
  {
    id: 'syme-amputation-level',
    section: 'ler-vascular-amputation',
    title: 'Syme amputation level',
    q: 'What is the defining anatomical level of a Syme amputation?',
    a: 'It is an ankle disarticulation with removal of the malleoli and preservation and secure fixation of the heel pad to create an end-bearing residual limb.',
    e: 'Reliable heel-pad perfusion and stable fixation are essential. Do not confuse Syme ankle disarticulation with a transtibial amputation.',
    p: '828',
  },
];

export const chapter87Cards: PearlsCard[] = rows.map((r) => ({
  id: `pearls:ch87:${r.id}`,
  lessonId: lesson,
  topic: 'Lower extremity reconstruction',
  world: 'Trunk & Lower Extremity',
  sectionId: r.section,
  sectionTitle: r.title,
  question: r.q,
  answer: r.a,
  explanation: r.e,
  tags: ['lower-extremity-reconstruction', 'chapter-87', r.id],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 87,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));
