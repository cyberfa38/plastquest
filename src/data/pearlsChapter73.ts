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
  section: string;
  title: string;
  q: string;
  a: string;
  e: string;
  p: string;
  tags?: string[];
};

const microsurgery: Row[] = [
  {
    id: 'flap-definition',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'What distinguishes a flap from a free skin graft?',
    a: 'A flap is transferred with its own blood supply preserved or re-established; a free skin graft is transferred without an intrinsic vascular pedicle and must revascularise from the recipient bed.',
    e: 'A flap may be pedicled or free. A free flap is detached and then connected to recipient vessels by microsurgical anastomosis.',
    p: '697'
  },
  {
    id: 'free-flap-expectations',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'Which patient and defect factors should be assessed before planning free tissue transfer?',
    a: 'Physiological reserve, comorbidities, vascular status, thrombotic and bleeding risks, defect size and tissue requirements, recipient vessels, donor-site morbidity, and the ability to tolerate prolonged surgery and postoperative monitoring.',
    e: 'Age alone is not an absolute contraindication. The decision balances reconstructive benefit, operative risk, alternatives and the patient’s goals.',
    p: '697, 704'
  },
  {
    id: 'ischemia-time-caveat',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'Why should textbook warm-ischaemia times for different flap tissues not be treated as universal clinical cut-offs?',
    a: 'Ischaemic tolerance depends on tissue composition, temperature, metabolic demand, perfusion, preservation conditions and patient factors; a fixed number cannot guarantee viability.',
    e: 'The chapter lists different historical reference times for muscle, bone, skin and bowel. In practice, minimise warm ischaemia, coordinate the sequence of transfer and reperfusion, and follow tissue-specific protocols.',
    p: '697–698'
  },
  {
    id: 'cooling-ischemia',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'How does controlled cooling affect tissue tolerance to temporary ischaemia?',
    a: 'Cooling lowers metabolic demand and can extend tissue tolerance, but it does not make prolonged ischaemia harmless.',
    e: 'Avoid direct freezing or uncontrolled cooling. Preserve the tissue appropriately and prioritise early restoration of circulation.',
    p: '698'
  },
  {
    id: 'end-to-side-indication',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'When is an end-to-side arterial anastomosis particularly useful in free-flap reconstruction?',
    a: 'When distal flow through the recipient artery must be preserved, when only one suitable recipient vessel is available, or when vessel calibre mismatch makes end-to-end anastomosis less suitable.',
    e: 'The decision depends on recipient-vessel quality, distal perfusion, geometry and the reconstructive setting. Neither end-to-end nor end-to-side is universally superior.',
    p: '698'
  },
  {
    id: 'anastomosis-patency-comparison',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'Is end-to-end anastomosis consistently more patent than end-to-side anastomosis?',
    a: 'No. Available comparative evidence generally reports similar patency when each technique is appropriately selected and performed.',
    e: 'Choose the configuration that protects distal circulation and permits a tension-free, non-kinked anastomosis.',
    p: '698'
  },
  {
    id: 'anastomosis-halving',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'What is the principle of the halving or 0–180-degree suture technique?',
    a: 'Place two initial stay sutures approximately opposite each other, then divide each remaining gap progressively into halves with evenly spaced sutures.',
    e: 'The method helps distribute sutures uniformly and can assist when donor and recipient vessel diameters differ. Accurate visualisation of the back wall remains essential.',
    p: '700'
  },
  {
    id: 'anastomosis-triangulation',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'How does the triangulation technique organise the first sutures of a microvascular anastomosis?',
    a: 'Three initial stay sutures are placed approximately 120 degrees apart to create three working segments.',
    e: 'The stay sutures provide traction and help expose the lumen, reducing the chance of inadvertently catching the opposite vessel wall.',
    p: '700'
  },
  {
    id: 'anastomosis-back-wall-up',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'When may a back-wall-up approach be considered for a microvascular anastomosis?',
    a: 'For delicate vessels or vessels that cannot be rotated sufficiently because of short length or limited mobility.',
    e: 'The technique is demanding because matching full-thickness bites and maintaining even spacing on the far wall are difficult.',
    p: '700'
  },
  {
    id: 'size-mismatch-strategies',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-grafts', title: 'Vein grafts and size discrepancy',
    q: 'What techniques can help manage a substantial donor–recipient vessel size discrepancy?',
    a: 'Adjust suture spacing, bevel or spatulate the smaller vessel, reduce the larger lumen selectively, use an end-to-side configuration, or interpose a suitably sized vein graft.',
    e: 'Avoid relying on a single historical maximum mismatch ratio. The aim is a smooth lumen without narrowing, tension, turbulence-producing geometry or intimal injury.',
    p: '700–701'
  },
  {
    id: 'supermicrosurgery',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-equipment', title: 'Equipment and safe vessel handling',
    q: 'What is meant by supermicrosurgery, and where is it clinically used?',
    a: 'It refers to anastomosis of very small vessels, commonly below about 0.8–1 mm, and is used in procedures such as lymphaticovenous bypass and perforator-to-perforator free tissue transfer.',
    e: 'The diameter threshold varies between definitions and publications. It requires suitable magnification, fine instruments and microsurgical expertise.',
    p: '701'
  },
  {
    id: 'coupler-selection',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'Which venous anastomoses are most suitable for a mechanical coupler?',
    a: 'Relatively size-matched, soft and pliable veins with adequate wall quality and length for secure device placement.',
    e: 'Marked mismatch, thick or diseased vessel walls, and inadequate vessel length may make a coupler unsuitable. Device use does not remove the need for sound vessel preparation and monitoring.',
    p: '701'
  },
  {
    id: 'coupler-evidence',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'What is the evidence-based way to compare a venous coupler with a hand-sewn anastomosis?',
    a: 'Couplers can shorten anastomosis time in selected veins; current comparative studies generally show similar flap outcomes, but results depend on selection, technique and study design.',
    e: 'A 2025 meta-analysis and a 2026 single-centre randomised study support time efficiency, without establishing that couplers are universally superior or appropriate for every vessel.',
    p: '701'
  },
  {
    id: 'vessel-size-suture',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-equipment', title: 'Equipment and safe vessel handling',
    q: 'What principle should guide microsuture and needle selection?',
    a: 'Select the smallest suture and needle that permit secure, accurate coaptation for the vessel diameter and wall characteristics.',
    e: 'The textbook lists typical 8-0 to 12-0 materials and example sizes, but these are teaching references rather than mandatory rules. Needle trauma and operator control matter.',
    p: '700'
  },
  {
    id: 'anastomosis-wall-injury',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'How can technical handling during anastomosis promote thrombosis?',
    a: 'Intimal injury exposes thrombogenic subendothelial structures; uneven or overly tight sutures, repeated punctures, excessive sutures and back-wall stitches can impair the lumen.',
    e: 'Use atraumatic handling, accurate full-thickness bites, even spacing, appropriate knot tension and a clear view of the back wall.',
    p: '702'
  },
  {
    id: 'vasospasm-management',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-equipment', title: 'Equipment and safe vessel handling',
    q: 'What are common intraoperative measures for microsurgical vasospasm?',
    a: 'Remove external traction or compression, maintain warmth and moisture, and consider topical vasodilators such as papaverine or an appropriate local calcium-channel blocker according to local practice.',
    e: 'Papaverine is used topically in microsurgery. Correct the underlying mechanical stimulus and handle the vessel gently; repeated forceful dilation can injure the intima.',
    p: '698–699'
  },
  {
    id: 'adventitia-stripping',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-equipment', title: 'Equipment and safe vessel handling',
    q: 'Why may loose adventitia be trimmed near a microvascular anastomosis?',
    a: 'To prevent loose adventitial tissue from entering the lumen and to reduce local mechanical irritation that may contribute to thrombosis or vasospasm.',
    e: 'Dissection should be precise and conservative. Excessive stripping can damage the vessel wall and its supporting tissues.',
    p: '698'
  },
  {
    id: 'thrombosis-mechanism',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'What is the basic sequence leading from endothelial injury to microvascular thrombosis?',
    a: 'Endothelial disruption exposes thrombogenic subendothelial matrix, promotes platelet adhesion and activation, and supports fibrin formation and thrombus propagation.',
    e: 'Vasospasm, stenosis, stasis and a hypercoagulable state can amplify the process and threaten flap perfusion.',
    p: '702–703'
  },
  {
    id: 'virchow-triad',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'What are the three components of Virchow’s triad?',
    a: 'Endothelial injury, abnormal blood flow or stasis, and hypercoagulability.',
    e: 'Assess all three domains when investigating recurrent or unexpected microvascular thrombosis.',
    p: '703'
  },
  {
    id: 'thrombosis-mechanical-causes',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'Besides anastomotic technique, what operative factors can precipitate free-flap pedicle thrombosis?',
    a: 'Pedicle kinking, twisting, tension or compression; thermal or traction injury; infection; vasospasm; hypotension and patient-specific thrombophilia.',
    e: 'A patent anastomosis does not exclude a problem elsewhere along the pedicle or within the inset. Reassess the entire vascular pathway.',
    p: '703'
  },
  {
    id: 'heparin-mechanism-risk',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anticoag-nerve', title: 'Anticoagulation and microneural repair',
    q: 'How does unfractionated heparin reduce coagulation, and what important adverse effects must be considered?',
    a: 'It potentiates antithrombin activity, inhibiting thrombin and factor Xa; important risks include bleeding, haematoma and heparin-induced thrombocytopenia.',
    e: 'Anticoagulation decisions must balance thrombotic risk against bleeding and flap-compressing haematoma risk. Monitor according to the indication and local protocol.',
    p: '702'
  },
  {
    id: 'aspirin-mechanism',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anticoag-nerve', title: 'Anticoagulation and microneural repair',
    q: 'What is the antiplatelet mechanism of aspirin?',
    a: 'Aspirin irreversibly inhibits platelet cyclo-oxygenase-1, reducing thromboxane A2 synthesis and platelet aggregation.',
    e: 'The effect lasts for the life of the affected platelet. Whether aspirin is indicated after a particular flap depends on the clinical context and bleeding risk.',
    p: '702'
  },
  {
    id: 'dextran-caution',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anticoag-nerve', title: 'Anticoagulation and microneural repair',
    q: 'Why is routine dextran administration not a default thrombosis-prevention strategy after free-flap surgery?',
    a: 'Its clinical benefit is uncertain and it can cause important adverse effects, including bleeding, pulmonary oedema and hypersensitivity reactions.',
    e: 'Prioritise sound flap design, recipient-vessel quality, meticulous anastomosis and appropriate monitoring. Use antithrombotic medication only for an individualised indication.',
    p: '702'
  },
  {
    id: 'no-reflow',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'What is the no-reflow phenomenon after ischaemia and reperfusion?',
    a: 'Persistent microcirculatory failure despite restoration of large-vessel inflow, related to endothelial and cellular swelling, platelet aggregation, microvascular obstruction and interstitial oedema.',
    e: 'A technically patent anastomosis does not guarantee tissue perfusion. Assess the whole flap and consider the cause before selecting salvage measures.',
    p: '702'
  },
  {
    id: 'thrombolysis-salvage',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'When might thrombolytic therapy be considered during free-flap salvage?',
    a: 'In selected cases of persistent or recurrent intravascular thrombosis after surgical assessment and correction of a treatable mechanical or anastomotic cause.',
    e: 'Thrombolysis is not a routine first response. It carries significant bleeding risk and requires microsurgical judgement, careful patient selection and an established local protocol.',
    p: '702–703'
  },
  {
    id: 'acland-test',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-anastomosis', title: 'Microvascular anastomosis',
    q: 'What does the Acland strip test assess after a microvascular anastomosis?',
    a: 'It assesses flow through the anastomosis by gently emptying a short vessel segment and observing whether it refills after proximal occlusion is released.',
    e: 'Perform the manoeuvre gently with fine forceps to avoid intimal injury. Interpret it with direct inspection and the wider perfusion assessment.',
    p: '703'
  },
  {
    id: 'vein-graft-remodelling',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-grafts', title: 'Vein grafts and size discrepancy',
    q: 'What biological adaptation can occur when a vein graft is used in an arterial position?',
    a: 'The vein remodels in response to arterial pressure and flow; smooth-muscle and intimal changes can produce wall thickening and altered compliance.',
    e: 'Graft calibre and length can change over time. Plan adequate length without redundancy, twisting or tension.',
    p: '703–704'
  },
  {
    id: 'hypercoagulable-patient',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'Is an inherited thrombophilia an absolute contraindication to free tissue transfer?',
    a: 'No. Free-flap reconstruction may be possible after individual assessment of the specific thrombophilia, previous thrombotic events, bleeding risk and perioperative plan.',
    e: 'A specialist multidisciplinary plan may be required. The historical series cited in the textbook should not be used as a universal success estimate or anticoagulation protocol.',
    p: '703–704'
  },
  {
    id: 'smoking-free-flap',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'How should smoking be discussed with a patient undergoing free-flap reconstruction?',
    a: 'Smoking cessation should be strongly encouraged because smoking increases wound-healing and donor/recipient interface complications, even though its effect on flap loss varies across studies and flap contexts.',
    e: 'Do not describe smoking as either harmless or an automatic contraindication. Explain the specific risks and support cessation.',
    p: '704'
  },
  {
    id: 'magnification-choice',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-equipment', title: 'Equipment and safe vessel handling',
    q: 'Can high-power surgical loupes be used for microvascular anastomosis?',
    a: 'They may be used for selected larger vessels by an experienced surgeon, but the microscope provides greater magnification and control for smaller or more delicate vessels.',
    e: 'The textbook describes successful loupe anastomosis in vessels above about 1 mm. Newer comparative evidence is heterogeneous; choose equipment according to vessel size, visibility and operator expertise.',
    p: '704'
  },
  {
    id: 'paediatric-elderly-microsurgery',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-selection', title: 'Indications and patient selection',
    q: 'Are childhood or older age alone reasons to exclude a patient from microsurgical reconstruction?',
    a: 'No. Assess vessel calibre, physiological reserve, comorbidities, operative tolerance and the expected functional benefit rather than using age alone.',
    e: 'Children can undergo microsurgery despite small vessels, while older patients may have important vascular or cardiac comorbidity that needs optimisation.',
    p: '704'
  },
  {
    id: 'monitoring-clinical-signs',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'What clinical findings suggest a healthy perfused flap?',
    a: 'Appropriate colour, warmth, turgor and capillary refill, supported by a detectable Doppler signal and other site-appropriate assessment.',
    e: 'No single parameter is sufficient. Compare with the baseline and assess trends, the flap type and the monitoring method available.',
    p: '699'
  },
  {
    id: 'arterial-vs-venous-flap',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'How do arterial insufficiency and venous congestion typically differ on clinical examination?',
    a: 'Arterial insufficiency often produces a pale, cool, poorly turgid flap with delayed refill and reduced bleeding; venous congestion more often produces a dusky or blue, swollen flap with brisk refill and dark bleeding.',
    e: 'These are patterns, not infallible rules. Temperature alone is unreliable, and any suspected compromise requires immediate escalation.',
    p: '699'
  },
  {
    id: 'monitoring-modalities',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'Which methods can supplement clinical examination when monitoring a free flap?',
    a: 'Handheld Doppler, implantable Doppler, pinprick assessment when appropriate, tissue oximetry or near-infrared spectroscopy, and selected imaging or perfusion technologies.',
    e: 'The clinical examination remains central. Adjuncts are selected according to flap accessibility, local expertise and the risk of false alarms or signal loss.',
    p: '699'
  },
  {
    id: 'implantable-doppler-limits',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'What is an important limitation of an implantable Doppler probe?',
    a: 'A lost signal may be caused by probe displacement, cuff problems or equipment malfunction rather than true vascular compromise.',
    e: 'Treat an abnormal signal seriously but correlate it with clinical findings and promptly verify the cause. Do not allow a potentially false signal to delay appropriate assessment.',
    p: '699'
  },
  {
    id: 'nirs-principle',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'What does near-infrared spectroscopy measure when used for free-flap monitoring?',
    a: 'It estimates tissue oxygenation from the relative absorption of near-infrared light by oxygenated and deoxygenated haemoglobin.',
    e: 'A falling trend may signal impaired perfusion before obvious clinical changes, but readings must be interpreted with the clinical picture and device limitations.',
    p: '699'
  },
  {
    id: 'buried-flap-monitoring',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-monitoring', title: 'Postoperative flap monitoring',
    q: 'How can a buried free flap be monitored when direct skin-paddle examination is not possible?',
    a: 'Use a suitable implantable Doppler on the vascular pedicle or create a safely designed external monitoring segment when appropriate.',
    e: 'Select the monitoring strategy before inset. Ensure that any externalised segment has reliable vascularity and does not compromise the definitive reconstruction.',
    p: '699'
  },
  {
    id: 'urgent-salvage',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'What is the immediate response to suspected acute vascular compromise of a free flap?',
    a: 'Urgently alert the microsurgical team, assess the flap and pedicle, correct reversible external causes, and proceed promptly to operative exploration when compromise is suspected.',
    e: 'Do not wait for a routine observation interval or nonessential investigations when the clinical picture indicates threatened flap perfusion. Early restoration of flow is time-critical.',
    p: '699, 702–703'
  },
  {
    id: 'reexploration-salvage-evidence',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'What is the key principle when deciding whether to re-explore a potentially failing free flap?',
    a: 'Act promptly when vascular compromise is suspected; the chance of salvage is time-dependent, and no universal safe delay should be assumed.',
    e: 'A 2025 retrospective extremity series reported a 71.7% salvage rate among re-explored flaps and found earlier intervention associated with salvage. Its cohort does not define a universal time threshold for all flaps.',
    p: '699, 703–704'
  },
  {
    id: 'leech-therapy-indication',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-salvage', title: 'Flap failure and urgent salvage',
    q: 'When may medicinal leech therapy be considered for a flap?',
    a: 'For selected cases of venous congestion when surgical correction or additional venous outflow is not feasible or has been exhausted, as a temporising measure.',
    e: 'Leeches create controlled blood loss and provide anticoagulant substances, but they do not correct an obstructed pedicle. Monitor bleeding and haemoglobin, and address Aeromonas infection risk with local microbiology-guided prophylaxis.',
    p: '704–706'
  },
  {
    id: 'functional-muscle-tension',
    lessonId: 'foundations-microsurgery', topic: 'Microsurgery', section: 'ms-grafts', title: 'Vein grafts and size discrepancy',
    q: 'Besides adequate vascular and neural coaptation, what is critical when inseting a free functional muscle transfer?',
    a: 'Restore an appropriate resting muscle tension and length–tension relationship.',
    e: 'Incorrect tension can markedly reduce contraction amplitude and functional power even when the muscle survives and nerve regeneration occurs.',
    p: '704'
  }
];

const flapPrinciples: Row[] = [
  {
    id: 'muscle-mathes-nahai',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-tissue-composition', title: 'Classification by tissue composition',
    q: 'What are the five Mathes–Nahai vascular patterns of muscle?',
    a: 'Type I: one dominant pedicle; Type II: one dominant and secondary pedicles; Type III: two dominant pedicles; Type IV: segmental pedicles; Type V: one dominant pedicle with secondary segmental pedicles.',
    e: 'The classification predicts how much of the muscle can remain perfused when individual pedicles are divided. It should be applied to the specific muscle, not assumed from the flap name.',
    p: '697'
  },
  {
    id: 'angiosome-flap-planning',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'How does the angiosome concept help with flap planning?',
    a: 'It describes a three-dimensional territory of skin and deep tissue supplied by a source artery and its branches, helping predict the tissue territory available for transfer.',
    e: 'Interconnections between adjacent territories influence perfusion beyond a single source vessel. Individual patient anatomy and flap design still determine reliability.',
    p: '708'
  },
  {
    id: 'fasciocutaneous-classification',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-classification', title: 'Vascular classification: random, axial and perforator flaps',
    q: 'What are the Cormack–Lamberty types of fasciocutaneous flap vascularisation?',
    a: 'Type A: multiple perforators; Type B: a dominant or solitary perforator; Type C: segmental perforators.',
    e: 'Do not confuse this system with other named perforator-course classifications. Always state which classification you are using.',
    p: '707'
  },
  {
    id: 'random-flap-basis',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-classification', title: 'Vascular classification: random, axial and perforator flaps',
    q: 'What is the vascular basis of a random-pattern cutaneous flap?',
    a: 'The subdermal vascular plexus rather than a named axial artery running along the flap.',
    e: 'Traditional length-to-width ratios are historical design guides, not universal safety guarantees. Site, tissue laxity, vascularity, flap dimensions and prior surgery all matter.',
    p: '709'
  },
  {
    id: 'delay-random-flap',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-delay', title: 'The delay phenomenon',
    q: 'Why can surgical delay improve the reliability of a flap?',
    a: 'A staged partial interruption of blood supply can precondition the tissue and improve perfusion through the remaining vascular connections, including choke-vessel adaptation.',
    e: 'Delay timing and technique depend on the flap, its vascular anatomy and the recipient site. It is planned conditioning, not uncontrolled ischaemia.',
    p: '697'
  },
  {
    id: 'arc-rotation',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-movement', title: 'Local flap movement and design geometry',
    q: 'What does the arc of rotation describe for a flap?',
    a: 'The range through which a flap can move around its pivot point, commonly the vascular pedicle, while reaching the intended defect.',
    e: 'Adequate reach must be assessed together with pedicle geometry, tension, kinking and inset compression.',
    p: '707'
  },
  {
    id: 'flap-survival-ischemia-reperfusion',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-physiology', title: 'Flap physiology and regulation of skin blood flow',
    q: 'What is ischaemia–reperfusion injury in flap surgery?',
    a: 'Tissue injury that occurs when blood flow is restored after an ischaemic period, involving oxidative stress, endothelial dysfunction, inflammation and microvascular disturbance.',
    e: 'The textbook mentions xanthine oxidase as one source of free radicals. The overall process is multifactorial; minimise ischaemia and avoid a simplistic single-enzyme explanation.',
    p: '707'
  },
  {
    id: 'vascularized-bone-advantages',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-tissue-composition', title: 'Classification by tissue composition',
    q: 'What are the main advantages of a vascularised bone flap over a nonvascularised bone graft in selected complex defects?',
    a: 'It transfers living perfused bone, which can incorporate and remodel, maintain bone volume and strength, and may tolerate a compromised or irradiated recipient environment better.',
    e: 'Choice depends on defect length and geometry, vascular status, donor morbidity, soft-tissue requirements and microsurgical risk.',
    p: '704'
  },
  {
    id: 'muscle-flap-gracilis',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-tissue-composition', title: 'Classification by tissue composition',
    q: 'Which nerve supplies the gracilis muscle, and why is this relevant to functional muscle transfer?',
    a: 'The obturator nerve supplies the gracilis; its motor nerve can be coapted to a suitable recipient motor nerve for functional transfer.',
    e: 'Successful functional transfer requires appropriate vascularity, nerve coaptation, muscle resting tension, excursion and rehabilitation.',
    p: '705–707'
  },
  {
    id: 'gracilis-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What is the dominant vascular pedicle of the gracilis muscle?',
    a: 'The dominant pedicle is the ascending branch of the medial circumflex femoral system.',
    e: 'The muscle is located immediately posterior to adductor longus. Confirm anatomy and pedicle pattern during operative planning.',
    p: '705–706'
  },
  {
    id: 'radial-forearm-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'Where does the radial forearm flap pedicle run in relation to the forearm muscles?',
    a: 'The radial artery pedicle runs in the interval between brachioradialis and flexor carpi radialis.',
    e: 'The radial forearm flap is a reliable fasciocutaneous option, but donor hand circulation must be assessed before sacrificing the radial artery.',
    p: '705'
  },
  {
    id: 'lateral-arm-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'Which vessel supplies the lateral arm flap, and through which septum does it course?',
    a: 'The posterior radial collateral artery travels in the lateral intermuscular septum between brachialis and the lateral head of triceps.',
    e: 'The posterior brachial cutaneous nerve contributes sensory innervation to the flap and may be included when a sensate reconstruction is required.',
    p: '705–706, 709–710'
  },
  {
    id: 'fibula-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What is the vascular pedicle of the free fibula flap, and where are its periosteal perforators commonly found?',
    a: 'The flap is based on the peroneal (fibular) vessels; periosteal perforators are commonly found along the posteromedial aspect of the fibula.',
    e: 'Preoperative assessment must consider lower-limb arterial anatomy and the vascular supply of the foot. The usable bone and skin-paddle design depend on individual anatomy.',
    p: '706'
  },
  {
    id: 'parascapular-vessel',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'Which artery is the vascular basis of the parascapular flap?',
    a: 'The circumflex scapular artery.',
    e: 'The circumflex scapular system also supplies the scapular and parascapular regions; choose the skin paddle according to the needed tissue and pedicle anatomy.',
    p: '706'
  },
  {
    id: 'latissimus-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What is the dominant pedicle of the latissimus dorsi flap?',
    a: 'The thoracodorsal artery and accompanying veins.',
    e: 'The thoracodorsal system is the dominant vascular supply. Assess prior axillary surgery, pedicle integrity and the functional impact of muscle harvest.',
    p: '708'
  },
  {
    id: 'trapezius-pedicle-nerve',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What are the principal vascular and motor nerve supplies of the trapezius flap?',
    a: 'A major vascular supply is from the transverse cervical system, and motor innervation is provided by the spinal accessory nerve (cranial nerve XI).',
    e: 'Flap design should account for the vascular territories and the functional importance of the spinal accessory nerve.',
    p: '708–710'
  },
  {
    id: 'pectoralis-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What is the dominant pedicle of the pectoralis major myocutaneous flap?',
    a: 'The pectoral branch of the thoracoacromial artery with its accompanying veins.',
    e: 'The flap is useful for selected head-and-neck and chest-wall defects. Preserve the pedicle during elevation and consider prior chest surgery or radiation.',
    p: '709'
  },
  {
    id: 'groin-flap-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'Which artery supplies the classic groin flap?',
    a: 'The superficial circumflex iliac artery.',
    e: 'Modern groin-region flap designs may be perforator-based and vary in their vascular anatomy; distinguish the classic axial groin flap from SCIA perforator designs.',
    p: '706'
  },
  {
    id: 'forehead-flap-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'Which artery is the principal pedicle of the paramedian forehead flap?',
    a: 'The supratrochlear artery.',
    e: 'The paramedian forehead flap is an axial-pattern flap. The chapter’s generic “forehead flap” vessel wording should not be confused with the specific supratrochlear-based paramedian design.',
    p: '707, 709'
  },
  {
    id: 'nasolabial-flap-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What is a key arterial supply to the classic nasolabial flap?',
    a: 'The angular artery, a terminal branch of the facial artery.',
    e: 'Actual design and perfusion may incorporate a broader perinasal vascular network. Preserve the planned pedicle and avoid overgeneralising a single vessel in every variant.',
    p: '709'
  },
  {
    id: 'deltopectoral-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What provides the principal vascular supply to the classic deltopectoral flap?',
    a: 'Perforating branches of the internal thoracic (internal mammary) artery, classically from the upper intercostal spaces.',
    e: 'The flap is predominantly an axial fasciocutaneous flap. Reach and distal perfusion depend on design and the integrity of the perforator network.',
    p: '707'
  },
  {
    id: 'reverse-sural-pedicle',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-vascular-anatomy', title: 'Cutaneous circulation: plexuses and angiosomes',
    q: 'What vascular network supports the reverse sural flap?',
    a: 'The reverse sural flap relies on the distal communication between the sural vascular network and peroneal artery perforators, with the sural neurovascular axis contributing to its design.',
    e: 'Do not rely on a single textbook phrase such as “median superficial sural artery” as a complete description. Confirm distal perforator connections, venous drainage and pivot-point safety.',
    p: '709'
  },
  {
    id: 'soleus-gastrocnemius-reach',
    lessonId: 'foundations-basics-of-flaps', topic: 'Flap principles and vascular anatomy', section: 'flap-choice', title: 'Principles of flap choice',
    q: 'Which head of gastrocnemius usually provides greater distal reach, and what is a commonly used blood supply description for soleus?',
    a: 'The medial head of gastrocnemius usually has greater reach; soleus has a segmental supply from the posterior tibial and peroneal systems, with proximal contributions from the popliteal system.',
    e: 'The Pearls entry “popliteal” is an oversimplification. Soleus is a segmentally supplied muscle, so preserve the relevant pedicles when designing a rotation flap.',
    p: '708'
  }
];

const perforator: Row[] = [
  {
    id: 'cta-perforator-mapping',
    lessonId: 'foundations-perforator-flaps', topic: 'Perforator flap planning', section: 'pf-mapping-imaging', title: '5. Preoperative mapping and perfusion imaging',
    q: 'What is the role of CT angiography in preoperative planning for selected free flaps?',
    a: 'CTA can map perforator position and course, particularly for donor sites with variable anatomy such as DIEP, ALT and some fibula flap designs.',
    e: 'CTA is not mandatory for every patient. Choose handheld Doppler, duplex ultrasound, CTA or MRA according to the anatomy, clinical question, radiation exposure and available expertise.',
    p: '704'
  },
  {
    id: 'alt-pedicle',
    lessonId: 'foundations-perforator-flaps', topic: 'Perforator flap planning', section: 'pf-workhorse-flaps', title: '4. Workhorse flaps: ALT and DIEP',
    q: 'What is the dominant source vessel of the anterolateral thigh flap?',
    a: 'The descending branch of the lateral circumflex femoral artery is the usual dominant source of the ALT flap.',
    e: 'Perforators may be musculocutaneous through vastus lateralis or septocutaneous. The individual course must be identified during planning and dissection.',
    p: '706, 709'
  },
  {
    id: 'vastus-lateralis-pedicle',
    lessonId: 'foundations-perforator-flaps', topic: 'Perforator flap planning', section: 'pf-workhorse-flaps', title: '4. Workhorse flaps: ALT and DIEP',
    q: 'Which branch usually supplies the vastus lateralis and gives rise to many ALT perforators?',
    a: 'The descending branch of the lateral circumflex femoral artery.',
    e: 'This anatomical relationship explains why some ALT perforators require intramuscular dissection through vastus lateralis.',
    p: '706, 709'
  },
  {
    id: 'deep-inferior-epigastric-origin',
    lessonId: 'foundations-perforator-flaps', topic: 'Perforator flap planning', section: 'pf-workhorse-flaps', title: '4. Workhorse flaps: ALT and DIEP',
    q: 'From which major artery does the deep inferior epigastric artery arise?',
    a: 'The external iliac artery.',
    e: 'The deep inferior epigastric system is the principal vascular basis of the DIEP flap. Preoperative vascular mapping may help define its variable anatomy.',
    p: '708'
  }
];

const rows: Row[] = [...microsurgery, ...flapPrinciples, ...perforator];

export const chapter73Cards: PearlsCard[] = rows.map(r => ({
  id: `pearls:ch73:${r.id}`,
  lessonId: r.lessonId,
  topic: r.topic,
  world: 'Foundations',
  sectionId: r.section,
  sectionTitle: r.title,
  question: r.q,
  answer: r.a,
  explanation: r.e,
  tags: ['microsurgery-and-flaps', r.section, r.id, ...(r.tags ?? [])],
  sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 73,
  sourcePages: r.p,
  sourceEdition: '3rd edition (2016)',
}));

export default chapter73Cards;
