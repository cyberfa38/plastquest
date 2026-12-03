import type { PlasticSurgeryLesson } from './lessonSchema';

export const compressionNeuropathiesLesson: PlasticSurgeryLesson = {
  id: 'hand-compression-neuropathies',
  topic: 'Compression neuropathies',
  world: 'Hand & Upper Extremity',
  summary: 'A structured approach to median, radial and ulnar nerve entrapment in the upper limb, from clinical localisation and investigations to nonoperative care and surgical decompression.',
  objectives: [
    'Localise median, radial and ulnar nerve compression from sensory and motor findings',
    'Differentiate carpal tunnel syndrome from proximal median nerve compression and anterior interosseous syndrome',
    'Distinguish radial tunnel pain from posterior interosseous motor palsy and superficial radial sensory neuropathy',
    'Assess cubital tunnel and Guyon canal syndromes, including the three Guyon canal zones',
    'Choose appropriate investigations and interpret electrodiagnostic studies in their clinical context',
    'Select nonoperative treatment or surgical decompression and explain the relevant operative anatomy',
    'Recognise recurrent compression, complications and important diagnostic mimics'
  ],
  prerequisites: ['Hand anatomy and biomechanics', 'Basic hand examination', 'Peripheral nerve injuries'],
  tags: ['compression neuropathy', 'entrapment neuropathy', 'median nerve', 'radial nerve', 'ulnar nerve', 'carpal tunnel', 'cubital tunnel', 'Guyon canal', 'pronator syndrome', 'radial tunnel'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 70,
  uemsCompetencies: [
    'Nerve-related disorders: diagnosis and management of nerve compression, nerve palsy and traumatic nerve injuries',
    'BASIC knowledge: topographic anatomy of peripheral nerves and pathophysiology of nerve compressive disorders',
    'BASIC clinical skills: assess nerve-related disorders and use relevant specialist investigations, including electrophysiological studies and ultrasound',
    'BASIC technical procedures: perform or manage carpal tunnel release and simple cubital tunnel decompression',
    'INTERMEDIATE clinical skills: use clinical assessment and management algorithms and assess nerve function with tools such as Semmes-Weinstein monofilaments'
  ],
  sourceReviewStatus: 'reviewed',
  sources: [
    {
      sourceId: 'essentials-2022-ch92',
      title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd edition (2022)',
      chapter: 'Chapter 92: Upper Extremity Compression Syndromes',
      pageRange: '1272–1286',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'essentials-qa-2023-ch92',
      title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd edition (2023)',
      chapter: 'Chapter 92: Upper Extremity Compression Syndromes',
      pageRange: '810–811',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'uems-2024',
      title: 'UEMS European Training Requirements for PRAS, Version 2/2024',
      chapter: 'Nerve and Nerve-related Disorders',
      pageRange: 'pp. 91–93; microsurgical repair of nerves pp. 122–123',
      mappingVerified: true,
      contentInspected: true
    }
  ],
  sections: [
    {
      id: 'orientation',
      title: 'How to approach an upper-limb compression neuropathy',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'A compression neuropathy develops when a peripheral nerve is exposed to pressure, traction, repetitive friction or local tethering. Symptoms depend on the nerve, the site of compression and the balance between sensory and motor fascicles involved. Early dysfunction may be intermittent and sensory. Persistent or severe compression can produce weakness, muscle wasting and less reversible axonal injury. A useful clinical approach is to identify the affected nerve, localise the lesion along its course, grade functional loss and then decide whether the cause can be treated without surgery or requires decompression.',
      bullets: [
        'Map sensory change before assigning a named syndrome.',
        'Test muscles supplied proximal and distal to the suspected compression site.',
        'Look for a space-occupying lesion, vascular abnormality, bony prominence or repetitive external pressure.',
        'Do not equate pain around a nerve with objective motor palsy.'
      ],
      checkpoint: {
        question: 'What are the first two clinical tasks when a patient presents with suspected nerve compression?',
        expectedAnswer: 'Identify which nerve is involved and localise the compression along its anatomical course.',
        explanation: 'A named syndrome should follow a defensible sensory and motor localisation.'
      }
    },
    {
      id: 'pathophysiology',
      title: 'Pathophysiology and severity',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'External compression can impair intraneural microcirculation and axonal transport. Reversible dysfunction may present as intermittent paraesthesia or conduction block. More sustained compression can cause focal demyelination, and severe or prolonged injury may lead to axonal loss, denervation and muscle atrophy. Symptoms can also arise from tethering and adhesions even when a simple static pressure mechanism is not demonstrated. Clinical severity is therefore judged from symptom duration, constant versus intermittent sensory loss, objective weakness, wasting and functional decline rather than from one test result alone.',
      bullets: [
        'Intermittent sensory symptoms may occur before fixed weakness.',
        'Constant numbness, objective weakness and muscle atrophy suggest more advanced nerve dysfunction.',
        'Electrodiagnostic findings must be interpreted alongside the examination.',
        'A normal study does not exclude every clinically suspected entrapment syndrome.'
      ],
      checkpoint: {
        question: 'Why should a patient with visible thenar wasting not be treated as having only mild carpal tunnel syndrome?',
        expectedAnswer: 'Thenar wasting indicates motor denervation and advanced functional impairment.',
        explanation: 'The presence of objective motor loss changes the urgency and expected recovery discussion.'
      }
    },
    {
      id: 'nerve-localisation',
      title: 'Median, radial and ulnar nerve localisation',
      kind: 'anatomy',
      estimatedMinutes: 4,
      content: 'The median nerve supplies sensation to the palmar thumb, index, middle and radial half of the ring finger. Its palmar cutaneous branch leaves the main nerve proximal to the carpal tunnel and supplies the thenar skin. The ulnar nerve supplies the small finger and ulnar half of the ring finger; its dorsal cutaneous branch leaves proximal to Guyon canal. The superficial radial nerve supplies the dorsoradial hand, whereas the posterior interosseous nerve is predominantly motor and has no cutaneous sensory territory. These branch points explain why the thenar eminence and dorsoulnar hand can help distinguish proximal compression from compression at the wrist.',
      table: {
        headers: ['Nerve / branch', 'Key sensory territory', 'Useful motor targets'],
        rows: [
          ['Median nerve', 'Palmar thumb, index, middle and radial ring finger', 'Thumb opposition; FPL and index FDP for proximal lesions'],
          ['Ulnar nerve', 'Small finger and ulnar ring finger; dorsal ulnar hand proximal to Guyon canal', 'Interossei, adductor pollicis and ulnar FDP'],
          ['Superficial radial nerve', 'Dorsoradial hand', 'No motor function'],
          ['Posterior interosseous nerve', 'No cutaneous sensory territory', 'Finger and thumb extensors']
        ]
      },
      checkpoint: {
        question: 'Why is sensation over the thenar eminence usually preserved in carpal tunnel syndrome?',
        expectedAnswer: 'The palmar cutaneous branch of the median nerve leaves the main nerve proximal to the carpal tunnel.',
        explanation: 'This branch travels superficial to the flexor retinaculum and is not compressed within the tunnel.'
      }
    },
    {
      id: 'clinical-assessment',
      title: 'History and focused examination',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'Ask about nocturnal symptoms, repetitive hand or elbow activity, sustained joint positions, occupational exposure, previous trauma or surgery, symptom progression and functional limitations. Establish whether paraesthesia, pain or weakness is the dominant complaint. Examine the full nerve territory rather than only the site of pain. Compare sides, test intrinsic and extrinsic muscles, look for wasting, assess two-point discrimination or Semmes-Weinstein monofilaments, and perform syndrome-specific provocative tests. Examine the cervical spine and proximal limb when symptoms do not fit a single distal nerve lesion.',
      bullets: [
        'Document objective motor and sensory findings before any local anaesthetic injection.',
        'Look for atrophy, clawing, loss of opposition, weak pinch or finger extension.',
        'Check for tenderness, subluxation, masses and vascular abnormalities along the nerve.',
        'Consider more than one compression site when the pattern is not explained by a single lesion.'
      ],
      checkpoint: {
        question: 'A patient reports numbness in the hand but the sensory pattern does not follow one peripheral nerve. What should you do next?',
        expectedAnswer: 'Repeat a systematic neurological examination and assess for proximal or alternative diagnoses rather than forcing a distal entrapment diagnosis.',
        explanation: 'Cervical disease, plexopathy and systemic neuropathy can mimic or coexist with focal entrapment.'
      }
    },
    {
      id: 'investigations',
      title: 'Investigations and interpretation',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Nerve conduction studies and electromyography help confirm localisation, quantify physiological impairment and identify associated axonal loss or alternative neuropathy. They do not replace clinical assessment and can be normal in some proximal median and radial tunnel presentations. Ultrasound can show nerve enlargement, altered mobility and a space-occupying lesion; Doppler may be useful when a vascular cause is suspected. MRI is useful for selected deep masses or complex anatomy. Plain radiographs or CT are appropriate when a bony cause such as a hook of hamate fracture or supracondylar process is suspected. Choose the investigation according to the suspected site and the question that will change management.',
      bullets: [
        'Use electrodiagnostic testing to support localisation and severity, not as an isolated diagnosis.',
        'Consider ultrasound for nerve morphology, dynamic subluxation and soft-tissue masses.',
        'Use radiographs or CT when a bony abnormality is suspected.',
        'Do not order every imaging modality routinely.'
      ],
      checkpoint: {
        question: 'What imaging test can help identify a ganglion or other space-occupying lesion around Guyon canal?',
        expectedAnswer: 'Ultrasound, with Doppler when a vascular lesion is possible, or MRI can identify a space-occupying lesion.',
        explanation: 'Imaging should investigate the suspected cause because treatment may require more than simple nerve release.'
      }
    },
    {
      id: 'median-nerve-overview',
      title: 'Median nerve compression: sites and clinical logic',
      kind: 'anatomy',
      estimatedMinutes: 3,
      content: 'The median nerve can be compressed in the distal arm, antecubital fossa, proximal forearm or carpal tunnel. Potential proximal sites include the ligament of Struthers, the bicipital aponeurosis (lacertus fibrosus), the pronator teres and the fibrous arch of flexor digitorum superficialis. The anterior interosseous nerve branches in the proximal forearm. At the wrist, the median nerve passes beneath the transverse carpal ligament. The level of compression is reflected by which muscles are weak and whether sensation over the thenar eminence is affected.',
      bullets: [
        'Thenar skin sensory loss points proximal to the carpal tunnel.',
        'FPL or index FDP weakness suggests a lesion proximal to the anterior interosseous motor branches.',
        'Isolated median sensory symptoms in the radial digits with thenar skin spared are typical of carpal tunnel syndrome.'
      ],
      checkpoint: {
        question: 'Which sensory finding most strongly argues against an isolated carpal tunnel lesion?',
        expectedAnswer: 'Reduced sensation over the thenar eminence.',
        explanation: 'The palmar cutaneous branch arises proximal to the tunnel.'
      }
    },
    {
      id: 'carpal-tunnel-presentation',
      title: 'Carpal tunnel syndrome: presentation and examination',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Carpal tunnel syndrome is the most common upper-extremity compression neuropathy. Patients commonly report nocturnal pain, tingling or numbness in the median-innervated digits, often aggravated by repetitive hand use or sustained wrist positions. The thenar eminence is usually spared because its palmar cutaneous supply does not pass through the tunnel. Examine light touch, two-point discrimination, thumb opposition and abductor pollicis brevis strength. Thenar atrophy is a late sign. Phalen and Tinel tests may reproduce symptoms, but neither should be interpreted in isolation.',
      bullets: [
        'Ask whether symptoms wake the patient at night.',
        'Map the thumb, index, middle and radial half of the ring finger.',
        'Check thumb opposition and thenar bulk.',
        'Preserved thenar eminence sensation supports a lesion within the carpal tunnel.'
      ],
      checkpoint: {
        question: 'Which muscle group is particularly important to assess for motor impairment in carpal tunnel syndrome?',
        expectedAnswer: 'The thenar muscles, especially abductor pollicis brevis and opponens pollicis.',
        explanation: 'Weakness or wasting indicates motor involvement of the recurrent motor branch of the median nerve.'
      }
    },
    {
      id: 'carpal-tunnel-severity',
      title: 'Carpal tunnel syndrome: severity and electrodiagnosis',
      kind: 'comparison',
      estimatedMinutes: 3,
      content: 'Symptoms range from intermittent paraesthesia to constant sensory loss and thenar weakness or atrophy. Electrodiagnostic testing may demonstrate prolonged distal sensory and motor latencies across the wrist. The measured values depend on technique, laboratory reference ranges and comparison studies; do not apply a single number without the laboratory context. The combination of clinical findings and physiological severity helps determine whether observation, splinting, injection or surgical release is appropriate.',
      table: {
        headers: ['Clinical pattern', 'Typical interpretation', 'Management implication'],
        rows: [
          ['Intermittent nocturnal paraesthesia, no weakness', 'Milder clinical presentation', 'Begin with conservative measures when appropriate'],
          ['Persistent sensory loss or abnormal discrimination', 'More established sensory dysfunction', 'Assess electrodiagnostic severity and discuss decompression'],
          ['Thenar weakness or atrophy', 'Motor involvement / advanced disease', 'Do not delay specialist assessment for prolonged conservative treatment']
        ]
      },
      checkpoint: {
        question: 'Can a single nerve conduction latency value determine treatment by itself?',
        expectedAnswer: 'No. It must be interpreted with symptoms, examination, technical factors and the full electrodiagnostic study.',
        explanation: 'Clinical severity and functional loss remain central to treatment selection.'
      }
    },
    {
      id: 'carpal-tunnel-conservative',
      title: 'Carpal tunnel syndrome: nonoperative treatment',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'For mild or intermittent symptoms without progressive motor deficit, initial care can include a neutral-position wrist splint, activity modification and ergonomic adjustment. A corticosteroid injection into the carpal tunnel can provide temporary relief in selected patients and may help guide expectations about decompression, but it is not a definitive solution for every patient. Explain recurrence and the possibility that symptoms will persist. Reassess sensory function and thenar strength rather than relying only on the patient’s pain score.',
      bullets: [
        'Use a neutral wrist splint, particularly at night.',
        'Reduce repetitive or sustained wrist positions when these provoke symptoms.',
        'Discuss injection benefits, limits and potential complications.',
        'Progressive weakness, atrophy or persistent sensory loss requires timely surgical assessment.'
      ],
      checkpoint: {
        question: 'What is the usual position of the wrist splint for conservative carpal tunnel treatment?',
        expectedAnswer: 'The wrist is kept in a neutral position.',
        explanation: 'Neutral positioning avoids the increased tunnel pressure associated with sustained flexion or extension.'
      }
    },
    {
      id: 'carpal-tunnel-release',
      title: 'Carpal tunnel syndrome: indications and release',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Surgical decompression is considered for persistent symptoms despite appropriate conservative care, significant electrodiagnostic impairment, progressive sensory loss or objective thenar weakness. The key step is complete division of the transverse carpal ligament while protecting the median nerve and its variable recurrent motor branch. Open release provides direct visualisation and allows additional procedures through the same exposure when indicated. Endoscopic release may reduce scar tenderness and allow earlier return to work, but offers less direct visual control of anatomical variants and carries a risk of nerve injury or incomplete release. The choice depends on surgeon expertise, anatomy and patient factors.',
      bullets: [
        'Identify the median nerve and protect the recurrent motor branch.',
        'Release the transverse carpal ligament completely.',
        'Avoid routine epineurotomy or internal neurolysis in uncomplicated primary release.',
        'Discuss scar tenderness, pillar pain, nerve injury, incomplete release and persistent symptoms.'
      ],
      checkpoint: {
        question: 'What is the most important anatomical structure to protect because its course is variable during carpal tunnel release?',
        expectedAnswer: 'The recurrent motor branch of the median nerve.',
        explanation: 'The branch may pass in different relationships to the transverse carpal ligament.'
      }
    },
    {
      id: 'recurrent-carpal-tunnel',
      title: 'Persistent, recurrent and new carpal tunnel symptoms',
      kind: 'pitfall',
      estimatedMinutes: 3,
      content: 'Persistent symptoms after release suggest that the original compression may not have been fully relieved; incomplete division of the transverse carpal ligament is a common cause. Recurrent symptoms after an initial period of improvement may result from scar formation, adhesions or flexor tenosynovitis. New symptoms immediately after surgery raise concern for iatrogenic nerve injury or a different diagnosis. Before revision surgery, clarify whether symptoms were persistent, recurrent or new, review the original operative note, repeat the examination and use electrodiagnostic studies or imaging when they will clarify the cause.',
      bullets: [
        'Persistent: symptoms never meaningfully resolved; look for incomplete release or an alternative diagnosis.',
        'Recurrent: symptoms return after a period of improvement; consider scar and adhesions.',
        'New: a new deficit after surgery requires assessment for iatrogenic injury.'
      ],
      checkpoint: {
        question: 'What is a common cause of persistent symptoms after carpal tunnel release?',
        expectedAnswer: 'Incomplete division of the transverse carpal ligament.',
        explanation: 'The nerve may remain compressed if the ligament has not been fully released.'
      }
    },
    {
      id: 'pronator-syndrome',
      title: 'Pronator syndrome',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Pronator syndrome is proximal median nerve compression in the forearm. Potential sites include the lacertus fibrosus, the pronator teres heads and the fibrous arch of flexor digitorum superficialis; a ligament of Struthers may also be relevant in selected anatomy. Patients report proximal volar forearm pain with paraesthesia in the median sensory territory. Unlike isolated carpal tunnel syndrome, sensation over the thenar eminence may be reduced because the palmar cutaneous branch is affected proximal to its take-off. Weakness can involve FPL and the index FDP. Electrodiagnostic studies are often normal or less helpful than in carpal tunnel syndrome.',
      bullets: [
        'Look for proximal forearm pain and tenderness.',
        'Test resisted pronation and middle-finger FDS function when appropriate.',
        'Thenar eminence sensory disturbance supports a proximal median lesion.',
        'Exclude cervical radiculopathy and other proximal neuropathies.'
      ],
      checkpoint: {
        question: 'Which sensory finding helps distinguish pronator syndrome from carpal tunnel syndrome?',
        expectedAnswer: 'Reduced sensation over the thenar eminence.',
        explanation: 'A proximal median nerve lesion can involve the palmar cutaneous branch before it leaves the main nerve.'
      }
    },
    {
      id: 'ain-syndrome',
      title: 'Anterior interosseous nerve syndrome',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Anterior interosseous nerve syndrome is a motor neuropathy affecting flexor pollicis longus, the index and sometimes middle-finger flexor digitorum profundus, and pronator quadratus. Cutaneous sensation remains normal because the anterior interosseous nerve is a motor branch. The characteristic examination finding is loss of a normal tip-to-tip pinch, producing a flattened or pulp-to-pulp pinch when the patient attempts an OK sign. Consider a compressive lesion as well as neuritis, including neuralgic amyotrophy, particularly when severe pain precedes weakness.',
      bullets: [
        'Test thumb interphalangeal flexion and index distal interphalangeal flexion separately.',
        'Check pronator quadratus function.',
        'Sensation should remain normal.',
        'Consider neuritis when pain precedes weakness and no focal compressive cause is found.'
      ],
      checkpoint: {
        question: 'Does isolated anterior interosseous nerve syndrome cause cutaneous sensory loss?',
        expectedAnswer: 'No. It is a motor syndrome and cutaneous sensation remains intact.',
        explanation: 'The anterior interosseous nerve carries motor and articular branches but no cutaneous sensory territory.'
      }
    },
    {
      id: 'radial-nerve-overview',
      title: 'Radial nerve compression: sites and branches',
      kind: 'anatomy',
      estimatedMinutes: 3,
      content: 'The radial nerve divides near the elbow into a superficial sensory branch and a deep branch that continues as the posterior interosseous nerve after passing through the supinator. Potential compression sites include the proximal radial tunnel, the radial recurrent vascular leash of Henry, the proximal margin of extensor carpi radialis brevis and the arcade of Frohse. The arcade of Frohse, formed by the proximal edge of the superficial supinator, is a common site of deep branch compression. The clinical pattern depends on whether the painful radial tunnel or the motor posterior interosseous branch is affected.',
      bullets: [
        'The superficial radial branch is sensory.',
        'The posterior interosseous nerve supplies most finger and thumb extensors.',
        'The posterior interosseous nerve has no cutaneous sensory territory.',
        'Anatomical variants and local bands may affect the site and severity of compression.'
      ],
      checkpoint: {
        question: 'What is a common site of posterior interosseous nerve compression?',
        expectedAnswer: 'The arcade of Frohse at the proximal edge of the superficial supinator.',
        explanation: 'This fibrous edge can compress the deep radial nerve branch as it enters the supinator.'
      }
    },
    {
      id: 'radial-tunnel',
      title: 'Radial tunnel syndrome',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Radial tunnel syndrome typically causes aching pain over the proximal dorsolateral forearm, sometimes radiating distally. Symptoms are aggravated by repetitive forearm rotation, elbow extension or resisted finger and wrist activity. Resisted middle-finger extension with the elbow extended can reproduce pain over the radial tunnel. Objective finger extension weakness is not the defining feature; apparent weakness may be pain-limited. Electrodiagnostic studies are often normal. Lateral epicondylitis is an important differential diagnosis because the pain location can overlap.',
      bullets: [
        'Localise tenderness to the radial tunnel rather than only the lateral epicondyle.',
        'Use the resisted middle-finger extension test as one part of the examination.',
        'A local anaesthetic block may help confirm the pain generator in selected cases.',
        'Begin with activity modification and symptom control when there is no progressive motor deficit.'
      ],
      checkpoint: {
        question: 'Is true extensor paralysis expected in isolated radial tunnel syndrome?',
        expectedAnswer: 'No. Radial tunnel syndrome is primarily a pain syndrome; objective motor palsy suggests posterior interosseous nerve dysfunction or another lesion.',
        explanation: 'Pain inhibition can look like weakness, but it is not the same as denervation.'
      }
    },
    {
      id: 'pin-syndrome',
      title: 'Posterior interosseous nerve syndrome',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Posterior interosseous nerve syndrome is a motor neuropathy causing weakness of finger and thumb extension. Wrist extension may be retained, often with radial deviation, because extensor carpi radialis longus is supplied proximal to the posterior interosseous nerve. There is no cutaneous sensory deficit attributable to the posterior interosseous nerve. The arcade of Frohse is a common compression point. Differentiate this syndrome from radial tunnel syndrome, which causes pain without a true motor palsy.',
      bullets: [
        'Test MCP extension, thumb extension and wrist extension pattern.',
        'Preserved cutaneous sensation is expected.',
        'Consider a compressive lesion, mass or inflammatory cause.',
        'Imaging can help identify structural compression when the clinical pattern or course warrants it.'
      ],
      checkpoint: {
        question: 'What is the key clinical difference between radial tunnel syndrome and posterior interosseous nerve syndrome?',
        expectedAnswer: 'Radial tunnel syndrome is mainly painful, whereas posterior interosseous nerve syndrome causes objective motor weakness of finger and thumb extension.',
        explanation: 'The posterior interosseous nerve is a motor branch without a cutaneous sensory territory.'
      }
    },
    {
      id: 'wartenberg-syndrome',
      title: 'Wartenberg syndrome: superficial radial nerve',
      kind: 'comparison',
      estimatedMinutes: 3,
      content: 'Wartenberg syndrome is compression of the superficial radial sensory nerve as it emerges from beneath brachioradialis near the distal forearm. Patients experience pain, tingling or numbness over the dorsoradial wrist and hand, often with a local Tinel sign. Motor function is preserved. Important differentials include De Quervain tenosynovitis and intersection syndrome. Initial treatment includes avoiding external compression, activity modification and splinting; selected patients may benefit from injection or surgical release of the constricting fascia.',
      bullets: [
        'The superficial radial nerve is sensory only.',
        'Look for tenderness and Tinel sign proximal to the radial styloid.',
        'Do not confuse Wartenberg syndrome with Wartenberg sign, which is little-finger abduction due to ulnar intrinsic weakness.'
      ],
      checkpoint: {
        question: 'Does Wartenberg syndrome cause finger extension weakness?',
        expectedAnswer: 'No. It affects the superficial radial sensory branch, so motor function is preserved.',
        explanation: 'Finger extension weakness suggests a motor nerve lesion such as posterior interosseous neuropathy.'
      }
    },
    {
      id: 'cubital-tunnel-presentation',
      title: 'Cubital tunnel syndrome: presentation and examination',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Cubital tunnel syndrome is the second most common upper-extremity compression neuropathy after carpal tunnel syndrome. Symptoms include paraesthesia over the small finger, ulnar half of the ring finger and ulnar side of the hand, sometimes extending proximally along the forearm. Repeated elbow flexion, direct pressure, nerve subluxation, trauma and space-occupying lesions can contribute. Examine finger abduction and adduction, first dorsal interosseous bulk, adductor pollicis, small-finger FDP and sensation over both palmar and dorsal ulnar territories. Percussion or compression over the cubital tunnel and sustained elbow flexion may reproduce symptoms.',
      bullets: [
        'Check Froment sign, Wartenberg sign, intrinsic wasting and clawing.',
        'Test small-finger DIP flexion to assess the ulnar FDP.',
        'Look for ulnar nerve subluxation during elbow motion.',
        'Assess sensation over the dorsal ulnar hand as well as the digits.'
      ],
      checkpoint: {
        question: 'What does a positive Froment sign indicate in ulnar neuropathy?',
        expectedAnswer: 'Weak adductor pollicis causes the patient to flex the thumb interphalangeal joint to compensate during key pinch.',
        explanation: 'The flexor pollicis longus substitutes for weak thumb adduction.'
      }
    },
    {
      id: 'cubital-tunnel-investigations',
      title: 'Cubital tunnel syndrome: investigations and severity',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Nerve conduction studies may show slowed conduction across the elbow or prolonged distal latencies. False-negative studies occur, so a normal result does not automatically exclude a convincing clinical syndrome. Ultrasound can demonstrate nerve enlargement or dynamic subluxation and can identify structural abnormalities. Radiographs may help assess deformity or osteophytes after trauma or arthritis. Grade severity clinically by sensory loss, weakness, intrinsic atrophy and clawing, and interpret tests in that context.',
      bullets: [
        'Electrodiagnostic testing supports localisation and severity.',
        'Ultrasound can assess nerve calibre and movement during elbow flexion.',
        'Investigate suspected masses, deformity or post-traumatic structural causes.',
        'Do not delay surgery in severe progressive motor deficit solely to complete a prolonged splint trial.'
      ],
      checkpoint: {
        question: 'Can a normal nerve conduction study completely exclude cubital tunnel syndrome?',
        expectedAnswer: 'No. False-negative studies can occur, and the diagnosis remains clinical.',
        explanation: 'Interpret the test with the symptom pattern and examination findings.'
      }
    },
    {
      id: 'cubital-tunnel-conservative',
      title: 'Cubital tunnel syndrome: nonoperative treatment',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'Mild symptoms without progressive motor deficit may be managed initially by avoiding prolonged elbow flexion and direct pressure over the medial elbow. A soft elbow pad can reduce external pressure. A night splint may limit elbow flexion; the position and duration should be tolerable and individualised. Reassess sensory symptoms and intrinsic strength. Severe or progressive weakness, muscle wasting or advanced denervation should prompt timely surgical discussion rather than a prolonged trial of conservative treatment.',
      bullets: [
        'Avoid sustained elbow flexion and leaning on the medial elbow.',
        'Use an elbow pad or night splint in selected patients.',
        'Explain that splinting may be poorly tolerated and less useful in severe disease.',
        'Escalate when weakness or atrophy progresses.'
      ],
      checkpoint: {
        question: 'What is the main behavioural advice for early cubital tunnel syndrome?',
        expectedAnswer: 'Avoid prolonged elbow flexion and direct pressure over the medial elbow.',
        explanation: 'Both can increase mechanical irritation of the ulnar nerve at the cubital tunnel.'
      }
    },
    {
      id: 'cubital-tunnel-surgery',
      title: 'Cubital tunnel syndrome: surgical decompression',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Surgical treatment is considered when symptoms persist despite appropriate nonoperative care or when objective weakness, atrophy or significant nerve dysfunction is present. Decompression must address all relevant constricting points along the nerve: the medial intermuscular septum, arcade of Struthers, Osborne ligament, the proximal fascia between the heads of flexor carpi ulnaris and the fascial bands within the FCU tunnel. Options include in-situ decompression, medial epicondylectomy and anterior subcutaneous, intramuscular or submuscular transposition. The choice depends on nerve stability, anatomy, primary versus recurrent disease and surgeon judgement. Protect the medial antebrachial cutaneous nerve branches and avoid creating new points of tension or kinking.',
      bullets: [
        'Identify the full compression pathway rather than releasing only one visible band.',
        'Avoid injury to the medial antebrachial cutaneous nerve.',
        'Assess nerve stability through elbow flexion and extension.',
        'Submuscular transposition is generally a selected option for recurrent or complex cases, not an automatic first operation.'
      ],
      checkpoint: {
        question: 'Which cutaneous nerve is particularly at risk during a medial approach to cubital tunnel decompression?',
        expectedAnswer: 'The medial antebrachial cutaneous nerve.',
        explanation: 'Injury can cause painful neuroma and persistent medial forearm sensory symptoms.'
      }
    },
    {
      id: 'guyon-canal',
      title: 'Ulnar tunnel syndrome at Guyon canal',
      kind: 'text',
      estimatedMinutes: 4,
      content: 'Guyon canal is a fibro-osseous passage at the volar ulnar wrist. The ulnar nerve divides into superficial sensory and deep motor branches within or near the canal. Compression produces different patterns according to the level: Zone I is proximal to the bifurcation and affects both motor and sensory function; Zone II affects the deep motor branch and causes motor loss; Zone III affects the superficial sensory branch and causes sensory loss. Sensation over the dorsoulnar hand is usually preserved because the dorsal cutaneous branch arises proximal to the canal.',
      bullets: [
        'Zone I: mixed motor and sensory deficit.',
        'Zone II: isolated deep motor branch deficit.',
        'Zone III: isolated superficial sensory deficit.',
        'Check for a ganglion, ulnar artery aneurysm or thrombosis, hypothenar hammer injury, hamate fracture and anomalous muscle.'
      ],
      checkpoint: {
        question: 'Which Guyon canal zone produces an isolated deep motor deficit?',
        expectedAnswer: 'Zone II.',
        explanation: 'The deep motor branch is compressed after the ulnar nerve bifurcates.'
      }
    },
    {
      id: 'guyon-canal-investigations',
      title: 'Guyon canal: diagnostic work-up',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'Map intrinsic muscle weakness and sensory change to identify the affected zone. Test two-point discrimination or Semmes-Weinstein thresholds and assess the hypothenar muscles and interossei. Plain radiographs can identify a hook of hamate fracture; CT is useful when a bony lesion is suspected. Ultrasound with Doppler can identify a ganglion, vascular abnormality or aneurysm, while MRI helps define a deep soft-tissue lesion. Electrodiagnostic testing can help localise the lesion and distinguish proximal ulnar neuropathy from a distal canal lesion.',
      bullets: [
        'Preserved dorsal ulnar hand sensation supports a lesion within Guyon canal.',
        'Normal small-finger FDP strength also supports a distal lesion rather than cubital tunnel compression.',
        'Look for vascular lesions before planning a simple decompression.',
        'The cause may require treatment of a mass or artery as well as nerve release.'
      ],
      checkpoint: {
        question: 'Why is dorsal ulnar hand sensation often preserved in Guyon canal syndrome?',
        expectedAnswer: 'The dorsal cutaneous branch of the ulnar nerve leaves the main nerve proximal to Guyon canal.',
        explanation: 'The sensory branch to the dorsoulnar hand is therefore outside the compression zone.'
      }
    },
    {
      id: 'guyon-canal-treatment',
      title: 'Guyon canal: treatment and operative principles',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Initial management of mild symptoms may include activity modification, rest, splinting and treatment of the underlying cause. Persistent or progressive neuropathy, objective motor loss or a space-occupying lesion may require exploration and decompression. Release the volar carpal ligament and ensure the deep motor branch is not left compressed beneath the pisohamate ligament or distal fascial arch. If an ulnar artery aneurysm or thrombosis is present, the vascular lesion may need reconstruction or resection with an appropriate interposition graft. A carpal tunnel release can alter the shape of Guyon canal in some patients, but it should not be assumed to replace direct decompression when a fixed lesion is present.',
      bullets: [
        'Treat a ganglion, fracture or vascular lesion as part of the operative plan.',
        'Release both the canal and the distal deep motor branch when indicated.',
        'Counsel about vascular reconstruction and donor-site issues when an arterial graft is required.',
        'Reassess motor recovery and sensibility after decompression.'
      ],
      checkpoint: {
        question: 'Why should a suspected ulnar artery aneurysm be identified before Guyon canal decompression?',
        expectedAnswer: 'Because the vascular lesion may require specific arterial treatment in addition to nerve decompression.',
        explanation: 'A simple nerve release would not correct the underlying aneurysm or thrombosis.'
      }
    },
    {
      id: 'differential-diagnosis',
      title: 'Important mimics and combined lesions',
      kind: 'comparison',
      estimatedMinutes: 3,
      content: 'Not every hand paraesthesia is a focal entrapment neuropathy. Cervical radiculopathy, brachial plexopathy, generalized peripheral neuropathy, tendon disease and joint pathology can produce overlapping symptoms. Radial tunnel syndrome must be distinguished from lateral epicondylitis. Wartenberg syndrome is a superficial radial sensory neuropathy, whereas Wartenberg sign is little-finger abduction due to ulnar intrinsic weakness. AIN syndrome is motor only and may reflect neuritis rather than mechanical compression. Consider proximal and distal compression together when findings do not fit one site.',
      table: {
        headers: ['Condition', 'Dominant finding', 'Key distinction'],
        rows: [
          ['Carpal tunnel syndrome', 'Median sensory symptoms in radial digits', 'Thenar eminence sensation usually spared'],
          ['Pronator syndrome', 'Proximal volar forearm pain and median symptoms', 'Thenar skin may be involved'],
          ['AIN syndrome', 'Weak FPL / index FDP pinch', 'Normal cutaneous sensation'],
          ['Radial tunnel syndrome', 'Proximal dorsolateral forearm pain', 'Pain without objective extensor palsy'],
          ['PIN syndrome', 'Finger and thumb extension weakness', 'No cutaneous sensory territory'],
          ['Wartenberg syndrome', 'Dorsoradial hand paraesthesia', 'Superficial radial sensory branch; motor preserved'],
          ['Cubital tunnel syndrome', 'Ulnar digit symptoms with intrinsic weakness', 'Elbow-level ulnar neuropathy'],
          ['Guyon canal syndrome', 'Ulnar hand sensory and/or motor deficit', 'Dorsal ulnar hand sensation often spared']
        ]
      },
      checkpoint: {
        question: 'What is the difference between Wartenberg syndrome and Wartenberg sign?',
        expectedAnswer: 'Wartenberg syndrome is compression of the superficial radial sensory nerve; Wartenberg sign is little-finger abduction due to ulnar intrinsic muscle weakness.',
        explanation: 'The similar names describe different nerves and clinical findings.'
      }
    },
    {
      id: 'outcomes-complications',
      title: 'Outcomes, complications and follow-up',
      kind: 'complications',
      estimatedMinutes: 3,
      content: 'Recovery after decompression depends on the severity and duration of nerve dysfunction, the presence of axonal loss, patient comorbidity and whether the nerve remains exposed to the original mechanical cause. Sensory symptoms may improve before strength, and longstanding muscle atrophy may not fully recover. Complications include incomplete decompression, recurrent compression, scar sensitivity, neuroma, iatrogenic nerve injury, vascular injury, persistent neuropathic pain and stiffness from protective immobilisation. Document baseline and serial motor and sensory findings, review wound healing and tailor rehabilitation to the operation performed.',
      bullets: [
        'Explain that longstanding denervation can limit motor recovery.',
        'Monitor sensory recovery, strength, dexterity and patient-reported function.',
        'Investigate persistent or new symptoms rather than assuming expected recovery.',
        'Use hand therapy to maintain motion and optimise return to activity.'
      ],
      checkpoint: {
        question: 'Which preoperative factor most strongly limits the chance of full motor recovery after longstanding compression?',
        expectedAnswer: 'Established axonal loss with denervation and muscle atrophy.',
        explanation: 'Decompression removes the mechanical insult but cannot guarantee recovery of chronically damaged axons or muscle.'
      }
    },
    {
      id: 'clinical-algorithm',
      title: 'Integrated localisation and management algorithm',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'Start with the patient’s symptom map and occupation. Identify whether the sensory territory is median, ulnar or superficial radial. Test the relevant motor groups and determine whether the lesion is proximal to or distal to major branch points. Select electrodiagnostic testing or imaging to answer a focused question. Treat mild disease without progressive motor loss conservatively when appropriate. Offer decompression for persistent symptoms, progressive neurological deficit or a correctable space-occupying cause. In theatre, release the known compression points while protecting variable motor and cutaneous branches.',
      bullets: [
        'Median digits with thenar skin spared: consider carpal tunnel syndrome.',
        'Median symptoms with thenar skin loss: consider proximal median compression.',
        'Motor-only pinch weakness with normal sensation: consider AIN syndrome.',
        'Pain over radial tunnel without true extensor weakness: consider radial tunnel syndrome.',
        'Finger extensor palsy without cutaneous sensory loss: consider PIN syndrome.',
        'Ulnar symptoms with dorsal hand sensation spared: consider Guyon canal.',
        'Ulnar digit symptoms with dorsal ulnar hand involvement: consider cubital tunnel or a more proximal lesion.'
      ],
      checkpoint: {
        question: 'What should determine the choice between conservative treatment and surgery?',
        expectedAnswer: 'Symptom persistence, objective sensory or motor deficit, electrodiagnostic severity, structural cause and functional impact.',
        explanation: 'Treatment should match the severity, site and cause of compression rather than a test result alone.'
      }
    },
    {
      id: 'oral-synthesis',
      title: 'Clinical synthesis',
      kind: 'recall',
      estimatedMinutes: 2,
      content: 'A concise clinical presentation should state the suspected nerve and level, the defining sensory and motor findings, relevant provocative tests, the investigations needed to confirm localisation or identify a structural cause, and the reason for choosing conservative treatment or surgery. For an operative plan, name the compression points to release and the nerve branches at risk. Explain prognosis in relation to symptom duration, objective weakness and evidence of axonal loss.',
      bullets: [
        'Name the nerve and anatomical level.',
        'Give the key positive and negative findings that localise the lesion.',
        'Interpret tests in the context of the examination.',
        'State the treatment threshold and the operative structures to protect.'
      ],
      checkpoint: {
        question: 'What makes an upper-limb compression neuropathy answer clinically convincing?',
        expectedAnswer: 'A clear localisation supported by sensory and motor findings, focused investigations and a treatment plan matched to severity and cause.',
        explanation: 'A syndrome label alone is not enough; the examiner needs to hear the reasoning that links findings to the chosen management.'
      }
    }
  ],
  knowledgeCheck: [
    {
      id: 'compression-q01', type: 'single-best-answer',
      prompt: 'A patient has nocturnal paraesthesia in the thumb, index and middle fingers. Sensation over the thenar eminence is normal. Which site is most likely involved?',
      options: ['Pronator teres region', 'Carpal tunnel', 'Lacertus fibrosus', 'Supracondylar process with ligament of Struthers', 'Anterior interosseous nerve'],
      correctIndex: 1, answer: 'Carpal tunnel.',
      explanation: 'The palmar cutaneous branch leaves the median nerve proximal to the tunnel and supplies the thenar skin. Preserved thenar eminence sensation therefore supports compression within the carpal tunnel rather than a more proximal median lesion.',
      sourceTopic: 'carpal-tunnel-presentation', weakPointTags: ['median-nerve', 'carpal-tunnel'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q02', type: 'single-best-answer',
      prompt: 'A patient with median-distribution paraesthesia also has reduced sensation over the thenar eminence. Which diagnosis best explains this finding?',
      options: ['Isolated carpal tunnel syndrome', 'Proximal median nerve compression in the forearm', 'Superficial radial neuropathy', 'Guyon canal syndrome', 'Posterior interosseous neuropathy'],
      correctIndex: 1, answer: 'Proximal median nerve compression in the forearm.',
      explanation: 'The palmar cutaneous branch originates proximal to the carpal tunnel. A lesion proximal to that branch can affect thenar skin sensation, unlike an isolated lesion within the tunnel.',
      sourceTopic: 'pronator-syndrome', weakPointTags: ['median-nerve', 'localisation'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q03', type: 'single-best-answer',
      prompt: 'Which muscle weakness is most characteristic of anterior interosseous nerve syndrome?',
      options: ['Abductor pollicis brevis', 'First dorsal interosseous', 'Flexor pollicis longus', 'Extensor digitorum communis', 'Extensor carpi ulnaris'],
      correctIndex: 2, answer: 'Flexor pollicis longus.',
      explanation: 'The anterior interosseous nerve supplies flexor pollicis longus, the index and sometimes middle-finger FDP, and pronator quadratus. The syndrome is motor only, so cutaneous sensation remains intact.',
      sourceTopic: 'ain-syndrome', weakPointTags: ['median-nerve', 'ain'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q04', type: 'single-best-answer',
      prompt: 'A patient cannot make a firm tip-to-tip OK sign because thumb IP and index DIP flexion are weak. Cutaneous sensation is normal. Which nerve is affected?',
      options: ['Recurrent motor branch of median nerve', 'Anterior interosseous nerve', 'Superficial radial nerve', 'Ulnar deep motor branch', 'Posterior interosseous nerve'],
      correctIndex: 1, answer: 'Anterior interosseous nerve.',
      explanation: 'The anterior interosseous nerve is a motor branch of the median nerve. Weak FPL and index FDP produce a flattened or pulp-to-pulp pinch, while cutaneous sensation is preserved.',
      sourceTopic: 'ain-syndrome', weakPointTags: ['ain', 'clinical-localisation'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q05', type: 'single-best-answer',
      prompt: 'Which structure is a common site of posterior interosseous nerve compression?',
      options: ['Ligament of Osborne', 'Pisohamate ligament', 'Arcade of Frohse', 'Transverse carpal ligament', 'Lacertus fibrosus'],
      correctIndex: 2, answer: 'Arcade of Frohse.',
      explanation: 'The arcade of Frohse is the proximal fibrous edge of the superficial supinator. The deep radial branch passes through this region and may be compressed there.',
      sourceTopic: 'radial-nerve-overview', weakPointTags: ['radial-nerve', 'pin'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q06', type: 'single-best-answer',
      prompt: 'A patient has aching pain over the proximal dorsolateral forearm. Resisted middle-finger extension reproduces pain, but there is no objective finger extensor palsy. Which diagnosis is most likely?',
      options: ['Posterior interosseous nerve syndrome', 'Radial tunnel syndrome', 'Wartenberg syndrome', 'Cubital tunnel syndrome', 'Anterior interosseous nerve syndrome'],
      correctIndex: 1, answer: 'Radial tunnel syndrome.',
      explanation: 'Radial tunnel syndrome is primarily a pain syndrome. Pain-limited effort can appear weak, but true finger and thumb extensor palsy suggests posterior interosseous neuropathy instead.',
      sourceTopic: 'radial-tunnel', weakPointTags: ['radial-nerve', 'radial-tunnel'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q07', type: 'single-best-answer',
      prompt: 'Which finding best distinguishes posterior interosseous nerve palsy from a superficial radial sensory neuropathy?',
      options: ['Dorsoradial hand paraesthesia', 'Preserved sensation with finger and thumb extension weakness', 'Tinel sign proximal to the radial styloid', 'Pain over the first dorsal compartment', 'Normal finger extension'],
      correctIndex: 1, answer: 'Preserved sensation with finger and thumb extension weakness.',
      explanation: 'The posterior interosseous nerve is motor and has no cutaneous sensory territory. The superficial radial branch is sensory and causes dorsoradial paraesthesia without motor weakness.',
      sourceTopic: 'pin-syndrome', weakPointTags: ['radial-nerve', 'branch-localisation'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q08', type: 'single-best-answer',
      prompt: 'A patient reports burning and numbness over the dorsoradial wrist and hand. Finger and thumb extension are normal. Tinel testing is positive just proximal to the radial styloid. Which diagnosis is most likely?',
      options: ['Posterior interosseous nerve syndrome', 'Radial tunnel syndrome', 'Wartenberg syndrome', 'Cubital tunnel syndrome', 'Carpal tunnel syndrome'],
      correctIndex: 2, answer: 'Wartenberg syndrome.',
      explanation: 'Wartenberg syndrome is compression of the superficial radial sensory nerve as it emerges from beneath brachioradialis. The sensory territory is dorsoradial, and motor function remains intact.',
      sourceTopic: 'wartenberg-syndrome', weakPointTags: ['radial-nerve', 'wartenberg'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q09', type: 'single-best-answer',
      prompt: 'Which finding is most characteristic of cubital tunnel syndrome?',
      options: ['Thenar eminence sensory loss', 'Weak small-finger DIP flexion with ulnar digit paraesthesia', 'Isolated thumb IP flexion weakness with normal sensation', 'Dorsoradial hand numbness', 'Pain over the lateral epicondyle without paraesthesia'],
      correctIndex: 1, answer: 'Weak small-finger DIP flexion with ulnar digit paraesthesia.',
      explanation: 'The ulnar nerve supplies the small-finger FDP as well as the intrinsic hand muscles. Cubital tunnel compression may cause sensory change in the small and ulnar ring fingers, intrinsic weakness and, in more advanced cases, wasting or clawing.',
      sourceTopic: 'cubital-tunnel-presentation', weakPointTags: ['ulnar-nerve', 'cubital-tunnel'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q10', type: 'single-best-answer',
      prompt: 'During cubital tunnel decompression, which sensory nerve should be protected to reduce the risk of painful medial forearm neuroma?',
      options: ['Lateral antebrachial cutaneous nerve', 'Medial antebrachial cutaneous nerve', 'Posterior antebrachial cutaneous nerve', 'Superficial radial nerve', 'Palmar cutaneous branch of the median nerve'],
      correctIndex: 1, answer: 'Medial antebrachial cutaneous nerve.',
      explanation: 'The medial antebrachial cutaneous nerve and its branches cross the medial elbow operative field. Injury can cause painful neuroma and persistent medial forearm dysaesthesia.',
      sourceTopic: 'cubital-tunnel-surgery', weakPointTags: ['ulnar-nerve', 'cubital-surgery'], difficulty: 'advanced', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q11', type: 'single-best-answer',
      prompt: 'Which option is usually reserved for selected recurrent cubital tunnel cases rather than routine primary decompression?',
      options: ['Night-time activity modification', 'Simple in-situ decompression', 'Anterior submuscular transposition', 'Soft elbow pad', 'Avoidance of sustained elbow flexion'],
      correctIndex: 2, answer: 'Anterior submuscular transposition.',
      explanation: 'Simple in-situ decompression is commonly used for primary cases. Submuscular transposition is a more extensive operation and is often reserved for selected recurrent or complex cases after reassessing the cause of persistent compression.',
      sourceTopic: 'cubital-tunnel-surgery', weakPointTags: ['ulnar-nerve', 'cubital-treatment'], difficulty: 'advanced', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q12', type: 'single-best-answer',
      prompt: 'Which group lists the five potential cubital tunnel compression sites?',
      options: [
        'Arcade of Frohse, leash of Henry, ECRB edge, radiocapitellar fascia and supinator',
        'Medial intermuscular septum, arcade of Struthers, Osborne ligament, proximal FCU fascia and fascial bands within the FCU tunnel',
        'Lacertus fibrosus, pronator teres, FDS arch, transverse carpal ligament and Guyon canal',
        'Pisohamate ligament, hook of hamate, ulnar artery, hypothenar fascia and palmar carpal ligament',
        'Biceps aponeurosis, brachialis, supinator, extensor retinaculum and radial styloid'
      ],
      correctIndex: 1, answer: 'Medial intermuscular septum, arcade of Struthers, Osborne ligament, proximal FCU fascia and fascial bands within the FCU tunnel.',
      explanation: 'The ulnar nerve can be compressed at several points along the medial elbow and proximal forearm. Decompression must address the actual constricting sites while protecting the medial antebrachial cutaneous nerve and avoiding new tension or kinking.',
      sourceTopic: 'cubital-tunnel-surgery', weakPointTags: ['ulnar-nerve', 'cubital-anatomy'], difficulty: 'advanced', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q13', type: 'single-best-answer',
      prompt: 'A patient has isolated weakness of the ulnar intrinsic muscles but normal sensation over the dorsoulnar hand. Which site best explains this pattern?',
      options: ['Cubital tunnel', 'Guyon canal Zone II', 'Guyon canal Zone III', 'Proximal ulnar nerve above the dorsal cutaneous branch', 'Lower trunk brachial plexopathy'],
      correctIndex: 1, answer: 'Guyon canal Zone II.',
      explanation: 'Zone II affects the deep motor branch after the ulnar nerve divides. The dorsal cutaneous branch leaves proximal to Guyon canal, so dorsal ulnar hand sensation remains intact.',
      sourceTopic: 'guyon-canal', weakPointTags: ['ulnar-nerve', 'guyon-zones'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q14', type: 'single-best-answer',
      prompt: 'Which Guyon canal zone produces a mixed motor and sensory deficit?',
      options: ['Zone I', 'Zone II', 'Zone III', 'The cubital tunnel', 'The distal FCU tunnel'],
      correctIndex: 0, answer: 'Zone I.',
      explanation: 'Zone I is proximal to the bifurcation of the ulnar nerve and therefore affects both the deep motor and superficial sensory pathways.',
      sourceTopic: 'guyon-canal', weakPointTags: ['ulnar-nerve', 'guyon-zones'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q15', type: 'single-best-answer',
      prompt: 'Which Guyon canal zone produces an isolated superficial sensory deficit?',
      options: ['Zone I', 'Zone II', 'Zone III', 'The cubital tunnel', 'The arcade of Struthers'],
      correctIndex: 2, answer: 'Zone III.',
      explanation: 'Zone III surrounds the superficial sensory branch after the ulnar nerve divides. It causes sensory symptoms without deep motor branch weakness.',
      sourceTopic: 'guyon-canal', weakPointTags: ['ulnar-nerve', 'guyon-zones'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q16', type: 'single-best-answer',
      prompt: 'A patient with suspected Guyon canal compression has a palpable ulnar-sided wrist mass. Which investigation best characterises a possible ganglion or vascular lesion?',
      options: ['Chest radiograph', 'Ultrasound with Doppler', 'CT of the cervical spine', 'Bone scan of the hand', 'Routine wrist stress radiographs only'],
      correctIndex: 1, answer: 'Ultrasound with Doppler.',
      explanation: 'Ultrasound can identify a ganglion and Doppler can assess vascular flow when an ulnar artery aneurysm or thrombosis is suspected. MRI may be added when a deeper soft-tissue mass needs definition.',
      sourceTopic: 'guyon-canal-investigations', weakPointTags: ['ulnar-nerve', 'guyon-investigations'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q17', type: 'single-best-answer',
      prompt: 'Which statement about radial tunnel syndrome is most accurate?',
      options: [
        'It causes a fixed sensory loss in the dorsal first web space',
        'It usually produces objective finger extensor paralysis',
        'Electrodiagnostic studies are often normal and the dominant symptom is proximal forearm pain',
        'It is compression of the superficial radial sensory nerve at the radial styloid',
        'It is another name for carpal tunnel syndrome'
      ],
      correctIndex: 2, answer: 'Electrodiagnostic studies are often normal and the dominant symptom is proximal forearm pain.',
      explanation: 'Radial tunnel syndrome is mainly a pain syndrome and may have normal electrodiagnostic testing. True extensor weakness suggests posterior interosseous nerve palsy rather than isolated radial tunnel pain.',
      sourceTopic: 'radial-tunnel', weakPointTags: ['radial-nerve', 'radial-tunnel'], difficulty: 'advanced', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q18', type: 'single-best-answer',
      prompt: 'Which statement correctly distinguishes Wartenberg syndrome from Wartenberg sign?',
      options: [
        'Both are caused by superficial radial nerve compression',
        'Wartenberg syndrome is sensory superficial radial neuropathy; Wartenberg sign is little-finger abduction caused by ulnar intrinsic weakness',
        'Wartenberg syndrome is PIN palsy; Wartenberg sign is radial tunnel pain',
        'Wartenberg syndrome is ulnar neuropathy at Guyon canal; Wartenberg sign is carpal tunnel syndrome',
        'Both are signs of median nerve compression'
      ],
      correctIndex: 1, answer: 'Wartenberg syndrome is sensory superficial radial neuropathy; Wartenberg sign is little-finger abduction caused by ulnar intrinsic weakness.',
      explanation: 'The two eponyms describe different findings. Wartenberg syndrome affects the superficial radial sensory branch. Wartenberg sign is an ulnar motor finding due to intrinsic muscle weakness.',
      sourceTopic: 'differential-diagnosis', weakPointTags: ['radial-nerve', 'ulnar-nerve', 'eponyms'], difficulty: 'core', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q19', type: 'single-best-answer',
      prompt: 'A patient develops rapidly increasing median-distribution pain and sensory loss after a displaced distal radius fracture. What is the most appropriate response?',
      options: [
        'Observe for six weeks before reassessment',
        'Arrange urgent assessment for acute carpal tunnel syndrome and prompt decompression when confirmed',
        'Treat only with a night wrist splint',
        'Perform isolated pronator teres release',
        'Start hand strengthening exercises immediately'
      ],
      correctIndex: 1, answer: 'Arrange urgent assessment for acute carpal tunnel syndrome and prompt decompression when confirmed.',
      explanation: 'Acute carpal tunnel syndrome after wrist trauma is a limb-threatening compressive neuropathy for median nerve function. Progressive severe pain and sensory loss require urgent recognition and timely release rather than routine outpatient observation.',
      sourceTopic: 'carpal-tunnel-release', weakPointTags: ['median-nerve', 'acute-cts', 'trauma'], difficulty: 'advanced', reviewStatus: 'content-inspected'
    },
    {
      id: 'compression-q20', type: 'single-best-answer',
      prompt: 'A patient reports little-finger and ulnar ring-finger paraesthesia, medial elbow discomfort and weakness of the hand intrinsics. Sensation over the dorsal ulnar hand is also reduced. Which site is most likely?',
      options: ['Guyon canal Zone II', 'Guyon canal Zone III', 'Cubital tunnel', 'Carpal tunnel', 'Superficial radial nerve'],
      correctIndex: 2, answer: 'Cubital tunnel.',
      explanation: 'Cubital tunnel compression is proximal to the dorsal cutaneous branch of the ulnar nerve and can therefore affect dorsal ulnar hand sensation as well as the ulnar digits and intrinsic motor function. Guyon canal lesions usually spare the dorsal ulnar hand.',
      sourceTopic: 'cubital-tunnel-presentation', weakPointTags: ['ulnar-nerve', 'localisation'], difficulty: 'core', reviewStatus: 'content-inspected'
    }
  ],
  version: '1.0.0',
  lastReviewed: '2026-12-03'
};
