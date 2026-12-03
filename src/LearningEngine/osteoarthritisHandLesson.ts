import type { PlasticSurgeryLesson } from './lessonSchema';

export const osteoarthritisHandLesson: PlasticSurgeryLesson = {
  id: 'hand-osteoarthritis',
  topic: 'Osteoarthritis of the hand',
  world: 'Hand & Upper Extremity',
  summary: 'Assess degenerative disease of the hand and wrist, interpret joint-specific clinical and radiographic patterns, and select symptom-led nonoperative or reconstructive treatment.',
  objectives: [
    'Explain primary and secondary osteoarthritis and the relationship between cartilage degeneration, abnormal loading and joint instability.',
    'Recognise the typical distribution of hand osteoarthritis and distinguish it from inflammatory arthropathy.',
    'Perform a structured history and examination of the thumb base, finger joints and wrist.',
    'Select and interpret standard and specialised radiographic views, including Robert’s view and Eaton staging.',
    'Plan conservative treatment and identify when injections or surgery may be appropriate.',
    'Compare procedures for thumb CMC, MCP, PIP, DIP and wrist arthritis.',
    'Select arthrodesis, arthroplasty, denervation, excision or partial wrist salvage according to joint, loading, stability and patient goals.',
    'Counsel patients about complications, rehabilitation and realistic functional outcomes.'
  ],
  prerequisites: ['Hand anatomy and biomechanics', 'Basic hand examination', 'Carpal instability and dislocations', 'Rheumatoid arthritis of the hand'],
  tags: ['osteoarthritis', 'hand arthritis', 'thumb CMC', 'basal joint', 'Eaton classification', 'Heberden nodes', 'Bouchard nodes', 'trapeziectomy', 'LRTI', 'arthrodesis', 'arthroplasty', 'SLAC', 'SNAC'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 65,
  uemsCompetencies: [
    'BASIC: explain osteoarthritis pathophysiology and recognise patterns; assess an arthritic hand; demonstrate splinting, exercises and occupational-therapy principles.',
    'INTERMEDIATE: explain and manage common hand and wrist osteoarthritis, especially thumb basal-joint disease; perform arthritic-joint assessment and understand joint injection and reconstruction options.',
    'ADVANCED: plan management of complex and secondary osteoarthritis, including wrist and small-joint reconstruction and arthrodesis/arthroplasty selection.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch99', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 99: Osteoarthritis', pageRange: 'pp. 1377–1388', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch99', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 99: Osteoarthritis', pageRange: 'pp. 865–873', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Osteoarthritis and Inflammatory Arthritis', pageRange: 'pp. 88–89', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'orientation',
      title: 'Clinical priorities and disease pattern',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Hand osteoarthritis is a degenerative joint disorder associated with cartilage loss, subchondral bone change, osteophytes and variable synovial inflammation. It may be primary or secondary to trauma, instability, infection or abnormal joint loading. Symptoms and radiographic severity do not always match. Treatment must target the painful, function-limiting joint rather than the X-ray appearance alone.',
      bullets: [
        'Pain relief is the main reason to consider surgery.',
        'Functional goals include pinch, grip, dexterity, sleep and daily activities.',
        'A visible node or radiographic deformity does not automatically require surgery.',
        'Always consider trauma, instability and alternative inflammatory or crystal arthropathies.'
      ],
      checkpoint: {
        question: 'A patient has marked DIP osteophytes on radiographs but no pain or functional limitation. Is surgery indicated?',
        expectedAnswer: 'Not routinely. Treatment is guided by symptoms and functional impairment, not radiographic appearance alone.',
        explanation: 'Radiographic severity and symptoms may be poorly correlated. An asymptomatic joint does not need an operation simply because it looks abnormal.'
      }
    },
    {
      id: 'pathophysiology',
      title: 'Pathophysiology and primary versus secondary disease',
      kind: 'anatomy',
      estimatedMinutes: 4,
      content: 'Osteoarthritis involves progressive failure of the whole joint organ. Articular cartilage loses its normal structure and load-distributing properties. Subchondral bone remodels and becomes sclerotic; cysts and osteophytes may develop. Mechanical overload, ligament laxity and altered joint alignment increase focal contact stress and accelerate degeneration. Primary disease is multifactorial and associated with age, genetics and joint loading. Secondary disease follows an identifiable cause such as fracture, ligament injury, infection or repetitive trauma.',
      bullets: [
        'Cartilage loss leads to reduced joint space on established radiographs.',
        'Subchondral sclerosis, cysts and marginal osteophytes are typical later findings.',
        'Early radiographs may show apparent joint-space widening from effusion.',
        'Secondary OA requires recognition of the original injury or instability because it can change the reconstructive plan.'
      ],
      checkpoint: {
        question: 'A young patient develops MCP arthritis years after an intra-articular fracture. How should this disease be classified?',
        expectedAnswer: 'Secondary osteoarthritis due to previous joint trauma.',
        explanation: 'A clear traumatic cause distinguishes secondary OA from primary age- and loading-related disease.'
      }
    },
    {
      id: 'distribution',
      title: 'Joint distribution and clinical presentation',
      kind: 'comparison',
      estimatedMinutes: 4,
      content: 'The DIP joints are the most frequently affected joints of the hand overall. In the first ray, the thumb CMC joint is the characteristic site. PIP involvement is also common, while MCP and wrist OA are less common and should prompt consideration of trauma, instability or another cause. Pain is usually aggravated by use, loading and repetitive movement. Morning stiffness is generally less prominent and shorter than in inflammatory arthritis; pain may increase later in the day and disturb sleep.',
      table: {
        headers: ['Site', 'Typical pattern', 'Clinical clue'],
        rows: [
          ['DIP', 'Commonly affected; Heberden nodes', 'Osteophytes, nail change and mucous cyst'],
          ['PIP', 'Bouchard nodes', 'Painful stiffness and loss of motion'],
          ['Thumb CMC', 'Common first-ray site', 'Weak key pinch, jar opening difficulty, metacarpal adduction'],
          ['MCP', 'Uncommon unless secondary', 'Look for previous trauma or infection'],
          ['Wrist', 'Often secondary', 'Previous distal radius fracture, carpal instability, SLAC or SNAC']
        ]
      },
      checkpoint: {
        question: 'Which joint is most commonly affected by osteoarthritis in the first ray?',
        expectedAnswer: 'The first carpometacarpal joint.',
        explanation: 'The thumb basal joint is essential for opposition, pinch and power grip and is a characteristic site of first-ray OA.'
      }
    },
    {
      id: 'history-exam',
      title: 'History and physical examination',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Ask about the site and duration of pain, relationship to loading, morning stiffness, night pain, swelling, previous injury, infection, instability, occupation, hand dominance and functional demands. Ask about difficulty with key pinch, opening jars, turning keys, writing and fine dexterity. Examine both hands and wrists, comparing active and passive movement and localising tenderness with joint loading.',
      bullets: [
        'Inspect swelling, angulation, Heberden and Bouchard nodes, thumb adduction, dorsal CMC prominence and mucous cysts.',
        'Palpate each joint and identify the point of maximal tenderness; assess crepitus and instability.',
        'Assess active and passive range of motion, grip, key pinch and opposition.',
        'Perform a comprehensive motor, sensory and vascular examination.',
        'Use Watson scaphoid-shift testing when scapholunate instability is suspected.',
        'Assess DRUJ translation and pain with radioulnar compression when ulnar-sided wrist symptoms are present.',
        'Look for synovitis, skin changes, triggering or systemic clues that suggest a different diagnosis.'
      ],
      checkpoint: {
        question: 'Why should you compare active and passive range of motion in a patient with hand OA?',
        expectedAnswer: 'To document true joint restriction and distinguish pain-limited movement from fixed stiffness or mechanical block.',
        explanation: 'Both measurements help define joint damage, functional limitation and the likely benefit of reconstruction.'
      }
    },
    {
      id: 'investigations',
      title: 'Radiographs and advanced imaging',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Plain radiographs are the principal investigation. Obtain appropriate hand and wrist views and image the symptomatic joint in more than one plane. Typical findings include joint-space narrowing, subchondral sclerosis or eburnation, cysts, osteophytes and subluxation. Early disease may show joint-space widening related to effusion. Special thumb views help define the trapezial articulations and dynamic laxity.',
      table: {
        headers: ['Investigation', 'Clinical use', 'Key point'],
        rows: [
          ['Hand X-ray: PA, lateral, oblique', 'Joint-space, bone and alignment assessment', 'Correlate each abnormality with symptoms'],
          ['Robert’s view', 'True AP view of the thumb base', 'Hand hyperpronated; demonstrates all four trapezial articulations'],
          ['Eaton stress view', 'Dynamic thumb CMC laxity', 'Patient presses the thumbs together during PA imaging'],
          ['Bett’s/Gedda’s view', 'Trapeziometacarpal and trapezial articulation assessment', 'PA view in pronation and flexion'],
          ['Wrist X-ray: PA, lateral, oblique', 'Radiocarpal, ulnocarpal, DRUJ and intercarpal disease', 'Look for SLAC, SNAC and post-traumatic collapse'],
          ['Ultrasound', 'Effusion, cyst, synovial change and osteophytes', 'Useful for selected soft-tissue questions and image-guided injection'],
          ['CT', 'Cortical defects, cysts and bony anatomy', 'May clarify bone loss that affects reconstruction'],
          ['MRI', 'Unclear cartilage or soft-tissue pathology', 'Not routinely required when clinical assessment and radiographs are diagnostic']
        ]
      },
      bullets: [
        'Symptoms do not necessarily correlate with radiographic severity.',
        'Assess the STT joint when planning thumb CMC surgery.',
        'If wrist pain is diffuse, examine all relevant articulations rather than assuming isolated radiocarpal OA.'
      ],
      checkpoint: {
        question: 'Which specialised radiographic view provides a true AP image of the thumb and demonstrates all four trapezial articulations?',
        expectedAnswer: 'Robert’s view.',
        explanation: 'The hand is hyperpronated with the dorsum of the thumb against the cassette to obtain a true AP projection.'
      }
    },
    {
      id: 'differential',
      title: 'Differential diagnosis and associated conditions',
      kind: 'clinical-application',
      estimatedMinutes: 3,
      content: 'Do not label every painful swollen hand as OA. Consider rheumatoid or psoriatic arthritis, crystal disease, infection, post-traumatic instability, tendon disorders and nerve compression. First CMC OA may coexist with carpal tunnel syndrome. Wrist degeneration may reflect distal radius malunion, scapholunate ligament injury, scaphoid nonunion or avascular necrosis.',
      bullets: [
        'Prominent prolonged morning stiffness and active synovitis should prompt assessment for inflammatory arthritis.',
        'Acute hot joint with systemic features requires urgent exclusion of infection or crystal arthritis.',
        'MCP-predominant OA is unusual without trauma or infection.',
        'Consider carpal tunnel syndrome in patients with thumb CMC OA and median nerve symptoms.'
      ],
      checkpoint: {
        question: 'A patient has painful MCP arthritis without typical DIP or thumb CMC disease. What should you investigate in the history?',
        expectedAnswer: 'Previous joint trauma, fracture, ligament injury or infection, and alternative inflammatory or crystal disease.',
        explanation: 'MCP OA is uncommon as a primary pattern, so an underlying cause should be sought.'
      }
    },
    {
      id: 'nonoperative',
      title: 'Nonoperative management',
      kind: 'algorithm',
      estimatedMinutes: 4,
      content: 'Conservative treatment is first line for most symptomatic hand OA. Explain joint protection, pacing and activity modification. Use heat, rest during flares, hand therapy, range-of-motion exercises and selected splints. Analgesia may include paracetamol and topical or oral NSAIDs when appropriate to the patient’s comorbidities and risk profile. Intra-articular corticosteroid injection may provide temporary relief in selected painful joints and can be image guided. Disease-modifying antirheumatic drugs do not treat ordinary hand OA.',
      bullets: [
        'Preserve movement and muscle function; avoid prolonged unnecessary immobilisation.',
        'A thumb CMC orthosis may reduce pain during pinch and daily tasks.',
        'Consider renal, gastrointestinal and cardiovascular risks before prescribing NSAIDs.',
        'Minimise opioid use because of adverse effects and dependence risk.',
        'Evidence for hyaluronic acid and autologous fat injection is limited; do not present these as established standard care.',
        'Joint injection can also help localise the symptomatic articulation when the pain source is uncertain.'
      ],
      checkpoint: {
        question: 'Are disease-modifying antirheumatic drugs an established treatment for ordinary hand osteoarthritis?',
        expectedAnswer: 'No. They have not demonstrated a meaningful routine benefit for hand OA symptoms.',
        explanation: 'DMARDs target inflammatory disease mechanisms and are not standard disease-modifying treatment for ordinary degenerative hand OA.'
      }
    },
    {
      id: 'operative-principles',
      title: 'Principles and indications for surgery',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'Consider surgery when pain, deformity or functional loss remains unacceptable despite appropriate nonoperative treatment. Identify the exact painful joint and define a measurable functional goal. Discuss the trade-off between pain relief, stability, motion, strength, recovery time and revision risk. Arthrodesis offers reliable stability and pain relief but sacrifices motion. Arthroplasty aims to relieve pain while retaining movement, but depends on bone stock, soft-tissue balance and loading.',
      bullets: [
        'The main indication is persistent pain that affects function or sleep.',
        'Do not operate for radiographic change alone.',
        'Choose the procedure according to joint, hand dominance, occupation, age, loading and adjacent-joint disease.',
        'Treat every involved arthritic surface; untreated adjacent disease can cause persistent pain after reconstruction.'
      ],
      checkpoint: {
        question: 'What is the principal indication for surgery in hand osteoarthritis?',
        expectedAnswer: 'Persistent, function-limiting pain despite appropriate conservative treatment.',
        explanation: 'The purpose of surgery is to improve the patient’s function by relieving pain and, where possible, restoring useful stability or motion.'
      }
    },
    {
      id: 'thumb-cmc',
      title: 'Thumb CMC osteoarthritis and Eaton staging',
      kind: 'anatomy',
      estimatedMinutes: 6,
      content: 'The first CMC is a saddle joint that permits flexion, extension and opposition. Its stability depends on a complex ligament system; the dorsoradial and deep anterior oblique ligaments are important stabilisers. Primary OA is associated with progressive ligament attenuation and altered loading. Secondary OA may follow trauma or direct cartilage injury. Patients report pain at the thumb base, weak key pinch and difficulty opening jars. Examination may show dorsal CMC subluxation, metacarpal adduction into the palm, compensatory MCP hyperextension and pain with distraction, torque or loading. Always assess the STT articulation because untreated STT disease can cause persistent pain after trapeziectomy.',
      table: {
        headers: ['Eaton stage', 'Radiographic pattern'],
        rows: [
          ['I', 'Joint space may be widened by effusion; less than one-third CMC subluxation'],
          ['II', 'Mild narrowing, minimal sclerosis and small osteophytes/cysts; more than one-third subluxation'],
          ['III', 'More marked sclerosis, subchondral cysts and larger osteophytes'],
          ['IV', 'Stage III changes with ST joint narrowing, sclerosis and cysts'],
          ['V', 'Pantrapezial arthritis']
        ]
      },
      bullets: [
        'Radiographic stage alone does not dictate surgery.',
        'Dynamic instability without established cartilage loss is a different problem from advanced arthritic destruction.',
        'A painful thumb base should be assessed together with the STT joint and MCP compensation.'
      ],
      checkpoint: {
        question: 'A young patient has painful first CMC instability but preserved joint surfaces on radiographs. Should you perform trapeziectomy?',
        expectedAnswer: 'No. Consider stabilising the ligamentous support, such as volar beak ligament reconstruction, in an appropriately selected patient.',
        explanation: 'Trapeziectomy removes an otherwise preserved joint. Ligament reconstruction may address instability when there is no established degenerative surface disease.'
      }
    },
    {
      id: 'thumb-cmc-treatment',
      title: 'Thumb CMC reconstruction options',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'For early symptomatic instability with preserved cartilage, selected patients may benefit from ligament reconstruction or a metacarpal extension osteotomy. Once symptomatic articular degeneration is established, options include trapeziectomy with or without suspension or interposition, CMC arthrodesis in selected high-demand patients, and selected implant arthroplasty. The aim is to remove or bypass painful surfaces while maintaining a stable thumb column.',
      table: {
        headers: ['Procedure', 'Typical role', 'Important limitation'],
        rows: [
          ['Volar beak ligament reconstruction', 'Painful instability with preserved or minimally changed cartilage', 'Not suitable when established moderate-to-advanced joint degeneration remains untreated'],
          ['Metacarpal extension osteotomy', 'Selected early disease with favourable joint surfaces', 'Depends on correct patient selection and altered load distribution'],
          ['Trapeziectomy alone', 'Symptomatic degenerative basal-joint disease', 'Metacarpal migration, weakness or instability may occur'],
          ['Trapeziectomy with suspension/interposition (e.g. LRTI or suspensionplasty)', 'Selected patients after trapezial resection', 'No consistent evidence that every patient benefits from added ligament reconstruction/interposition'],
          ['CMC arthrodesis', 'Selected younger, high-demand patients needing a stable pinch post', 'Nonunion, hardware symptoms and adjacent-joint loading'],
          ['Implant arthroplasty', 'Selected isolated disease with suitable anatomy', 'Instability, subluxation, dislocation, wear or revision risk']
        ]
      },
      bullets: [
        'In advanced disease involving both CMC and STT surfaces, a procedure addressing only the CMC joint may leave pain behind.',
        'After trapeziectomy, assess metacarpal collapse and scaphoid contact through wrist motion.',
        'No single trapeziectomy adjunct is mandatory for every patient; choose according to anatomy, functional demands and reliable surgeon experience.'
      ],
      checkpoint: {
        question: 'A patient has advanced thumb CMC arthritis with associated STT degeneration. Why may an isolated CMC implant or fusion fail to relieve all pain?',
        expectedAnswer: 'Because the STT arthritic surface remains untreated and may continue to generate pain.',
        explanation: 'All symptomatic arthritic articulations must be identified and addressed in the operative plan.'
      }
    },
    {
      id: 'mcp-thumb',
      title: 'MCP joint and thumb MCP arthritis',
      kind: 'comparison',
      estimatedMinutes: 3,
      content: 'Finger MCP osteoarthritis is uncommon unless it is secondary to trauma or infection. In a young active patient with severe post-traumatic MCP disease and preserved soft-tissue balance, pyrocarbon arthroplasty may preserve useful motion. Silicone implants are more often considered in older, lower-demand patients with poor soft-tissue stability. Thumb MCP arthritis is different: stability and strong pinch are essential, and arthrodesis is often the preferred option.',
      bullets: [
        'For thumb MCP fusion, a functional position is commonly around 10–20 degrees of flexion, with rotation and abduction adjusted to the patient.',
        'Fixation options include K-wires with tension-band wiring or a cannulated screw.',
        'For finger MCP arthroplasty, assess bone stock, collateral support and extensor mechanism balance.',
        'Do not apply one implant choice to every MCP joint.'
      ],
      checkpoint: {
        question: 'Why is arthrodesis commonly favoured for symptomatic thumb MCP arthritis?',
        expectedAnswer: 'It provides a stable, pain-relieving post for pinch.',
        explanation: 'The thumb MCP joint must resist substantial forces during opposition and pinch; a stable fusion can be more useful than a painful unstable joint.'
      }
    },
    {
      id: 'pip',
      title: 'PIP joint osteoarthritis',
      kind: 'comparison',
      estimatedMinutes: 4,
      content: 'PIP OA may be primary or post-traumatic and can cause painful stiffness, deformity and loss of dexterity. Arthrodesis is reliable and provides a stable painless joint but sacrifices motion. Arthroplasty may preserve motion in carefully selected patients with adequate bone stock and balanced flexor and extensor mechanisms. Border digits, particularly the index finger, experience high lateral forces during pinch; instability can compromise an implant. Pyrocarbon may be considered in selected cases, but careful selection and counselling are essential.',
      table: {
        headers: ['Option', 'Advantages', 'Limitations'],
        rows: [
          ['Arthrodesis', 'Reliable pain relief and stability', 'Permanent loss of PIP motion'],
          ['Pyrocarbon arthroplasty', 'Potential to preserve motion', 'Requires good bone stock and balanced soft tissues; instability and fracture are concerns'],
          ['Silicone arthroplasty', 'Flexible implant option in selected digits', 'May fail under high lateral loading, especially in a dominant index finger'],
          ['Denervation or injection', 'May reduce pain in selected patients', 'Does not correct structural deformity or instability']
        ]
      },
      checkpoint: {
        question: 'Why is silicone PIP arthroplasty a poor choice for many dominant index-finger joints?',
        expectedAnswer: 'High lateral forces during key pinch can cause instability and implant failure.',
        explanation: 'The index finger is a border digit exposed to substantial lateral loading. Arthrodesis may provide a more dependable stable post.'
      }
    },
    {
      id: 'dip-mucous',
      title: 'DIP arthritis, Heberden nodes and mucous cysts',
      kind: 'clinical-application',
      estimatedMinutes: 4,
      content: 'DIP OA is common and may produce Heberden nodes, osteophytes, deviation and mucous cysts. The severity of radiographic deformity does not reliably predict symptoms. Many patients do not need surgery. A symptomatic mucous cyst may cause pain, impending skin rupture, infection risk or nail deformity from pressure on the germinal matrix. Treatment may include careful cyst excision, osteophyte debridement and capsular treatment while preserving the terminal extensor tendon and protecting the nail matrix.',
      bullets: [
        'Cheilectomy can preserve motion in selected painful osteophyte-related disease.',
        'DIP arthrodesis is a reliable definitive option for painful advanced arthritis or recurrent symptomatic deformity.',
        'A typical DIP fusion position is neutral to about 10 degrees of flexion, adjusted to digit and task.',
        'Preserve at least half of the terminal extensor tendon insertion where possible.',
        'Use an incision that permits safe access and tension-free closure; an H- or Y-shaped approach or a small rotation flap may help selected defects.',
        'Avoid violating the germinal matrix and counsel that pre-existing nail deformity may persist.'
      ],
      checkpoint: {
        question: 'A patient has a DIP mucous cyst with nail grooving and thin overlying skin. What structures must be protected during excision?',
        expectedAnswer: 'The germinal nail matrix and the terminal extensor tendon insertion.',
        explanation: 'Injury to the matrix can worsen permanent nail deformity, while excessive tendon resection can impair DIP extension.'
      }
    },
    {
      id: 'wrist-oa',
      title: 'Wrist osteoarthritis and collapse patterns',
      kind: 'anatomy',
      estimatedMinutes: 5,
      content: 'Wrist OA is commonly secondary to trauma, malalignment or avascular necrosis. Causes include distal radius fracture with loss of radial height, scapholunate ligament injury producing SLAC, scaphoid nonunion producing SNAC, and isolated DRUJ, ulnocarpal or intercarpal disease. Identify which articulation is painful and which joint surfaces remain preserved before choosing salvage.',
      table: {
        headers: ['Pattern', 'Underlying problem', 'Key assessment'],
        rows: [
          ['SLAC wrist', 'Chronic scapholunate ligament injury with progressive radioscaphoid and later midcarpal degeneration', 'Scapholunate widening, carpal alignment and stage of capitate involvement'],
          ['SNAC wrist', 'Chronic scaphoid nonunion with progressive radioscaphoid and periscaphoid degeneration', 'Nonunion site, collapse and preserved radiolunate/capitate surfaces'],
          ['Pisotriquetral OA', 'Often post-traumatic or related to prominent hardware', 'Specific pisotriquetral view; consider diagnostic injection'],
          ['DRUJ OA', 'Post-traumatic or degenerative distal radioulnar disease', 'Forearm rotation, ulnar-sided pain and distal ulna stability'],
          ['Post-distal radius OA', 'Malunion and altered joint loading', 'Radial height, tilt, articular congruity and ulnar variance']
        ]
      },
      checkpoint: {
        question: 'A patient has wrist arthritis after chronic scaphoid nonunion. What collapse pattern should you consider?',
        expectedAnswer: 'Scaphoid nonunion advanced collapse (SNAC).',
        explanation: 'Chronic scaphoid nonunion changes carpal mechanics and causes a characteristic progression of degenerative joint disease.'
      }
    },
    {
      id: 'wrist-salvage',
      title: 'Wrist salvage procedures',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Wrist salvage must be matched to the pattern of preserved and diseased surfaces. A partial fusion preserves motion through remaining healthy joints but is inappropriate when those surfaces are also arthritic. Proximal row carpectomy requires a preserved lunate fossa and capitate head. Four-corner fusion requires a well-preserved radiolunate articulation. Total wrist arthrodesis provides dependable pain relief, strength and stability in advanced pancarpal disease but sacrifices flexion and extension. Selected DRUJ procedures include distal ulna excision, Sauvé-Kapandji or ulnar head arthroplasty depending on pathology and functional needs.',
      table: {
        headers: ['Procedure', 'Selection principle', 'Trade-off'],
        rows: [
          ['Radioscapholunate fusion', 'Radiocarpal disease with preserved midcarpal joint', 'Partial motion retained through midcarpus'],
          ['Proximal row carpectomy', 'Preserved capitate head and lunate fossa', 'Long-term radiocapitate degeneration may develop'],
          ['Four-corner fusion', 'Selected SLAC/SNAC with preserved radiolunate joint', 'Fusion and hardware risks; some wrist motion retained'],
          ['Midcarpal fusion', 'Isolated painful midcarpal disease', 'Motion loss depends on fusion pattern'],
          ['Pisiform excision', 'Symptomatic isolated pisotriquetral arthritis', 'Usually relieves pain while preserving wrist motion'],
          ['DRUJ procedure', 'Symptomatic isolated distal radioulnar disease', 'Choose among distal ulna resection, Sauvé-Kapandji or ulnar head replacement according to stability and rotation needs'],
          ['Total wrist arthrodesis', 'Advanced diffuse wrist arthritis requiring strength and stability', 'Reliable pain relief but no wrist flexion/extension'],
          ['Total wrist arthroplasty', 'Selected lower-demand patients with suitable bone and soft tissues', 'Implant longevity, loading and revision concerns']
        ]
      },
      checkpoint: {
        question: 'What must be preserved for proximal row carpectomy to be a suitable option?',
        expectedAnswer: 'The capitate head and lunate fossa of the distal radius must have acceptable articular surfaces.',
        explanation: 'These surfaces form the new radiocapitate articulation after removal of the proximal carpal row.'
      }
    },
    {
      id: 'complications-rehab',
      title: 'Complications, rehabilitation and counselling',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'Discuss the expected recovery and the possibility that surgery may improve pain without restoring normal anatomy or full motion. Rehabilitation is joint- and procedure-specific. Protect fusions until union, maintain motion in uninvolved joints, manage oedema and scar, and progressively retrain pinch and grip. Monitor for nonunion, hardware irritation, stiffness, tendon or nerve injury, implant subsidence, instability, dislocation, infection and persistent pain from untreated adjacent-joint disease.',
      bullets: [
        'After trapeziectomy, counsel about temporary weakness and prolonged recovery; recovery may take several months.',
        'After arthrodesis, confirm union before unrestricted loading.',
        'After arthroplasty, protect the implant and maintain balanced soft-tissue function.',
        'Set patient-specific goals such as jar opening, key pinch, dressing, writing and work tasks.',
        'A persistent pain source may reflect untreated STT, adjacent wrist or other joint disease.'
      ],
      checkpoint: {
        question: 'A patient has persistent pain after thumb trapeziectomy despite a stable reconstruction. Which adjacent articulation should be reviewed?',
        expectedAnswer: 'The scaphotrapeziotrapezoid (STT) joint and the scaphoid–trapezoid interface.',
        explanation: 'Unrecognised adjacent arthritic surfaces can remain symptomatic after an otherwise technically successful basal-joint procedure.'
      }
    }
  ],
  knowledgeCheck: [
    { id:'hand-oa-q01', type:'single-best-answer', prompt:'Which joint is most commonly affected by osteoarthritis in the first ray?', options:['Thumb IP joint','First CMC joint','First MCP joint','Second PIP joint','Scapholunate joint'], correctIndex:1, answer:'The first CMC joint.', explanation:'The thumb basal joint is a characteristic site of first-ray OA and is essential for opposition, pinch and power grip.', sourceTopic:'Joint distribution', weakPointTags:['thumb CMC','joint distribution'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q02', type:'single-best-answer', prompt:'Which pattern of pain is most typical of hand osteoarthritis?', options:['Severe morning stiffness that improves through the day','Pain mainly with loading and use, often worse later in the day','Constant fever with acute joint redness','Pain only at rest with no relation to movement','Migratory pain with systemic vasculitis'], correctIndex:1, answer:'Pain mainly with loading and use, often worse later in the day.', explanation:'Mechanical pain with use and repetitive movement is typical. Morning stiffness is usually less prominent than in inflammatory arthritis.', sourceTopic:'Clinical presentation', weakPointTags:['OA history','mechanical pain'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q03', type:'single-best-answer', prompt:'Where are Heberden nodes found?', options:['MCP joints','PIP joints','DIP joints','Thumb CMC joint','Wrist'], correctIndex:2, answer:'At the DIP joints.', explanation:'Heberden nodes are associated with DIP OA; Bouchard nodes are associated with PIP OA.', sourceTopic:'Clinical examination', weakPointTags:['Heberden nodes','DIP OA'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q04', type:'single-best-answer', prompt:'Where are Bouchard nodes found?', options:['DIP joints','PIP joints','MCP joints','Thumb IP joint only','DRUJ'], correctIndex:1, answer:'At the PIP joints.', explanation:'Bouchard nodes are bony enlargements associated with PIP osteoarthritis.', sourceTopic:'Clinical examination', weakPointTags:['Bouchard nodes','PIP OA'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q05', type:'single-best-answer', prompt:'Which radiographic change may appear early in osteoarthritis before established joint-space narrowing?', options:['Joint-space widening related to effusion','Periarticular marginal erosions','Diffuse osteopenia','Ankylosis','Pencil-in-cup deformity'], correctIndex:0, answer:'Joint-space widening related to effusion.', explanation:'Although established OA shows joint-space narrowing, sclerosis and osteophytes, early effusion may make the joint space appear widened.', sourceTopic:'Imaging', weakPointTags:['OA radiology','early radiographic findings'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q06', type:'single-best-answer', prompt:'Which view provides a true AP image of the thumb and demonstrates all four trapezial articulations?', options:['Waters view','Towne view','Robert’s view','Bett’s view','Eaton stress view'], correctIndex:2, answer:'Robert’s view.', explanation:'The hand is hyperpronated with the dorsum of the thumb against the cassette, producing a true AP projection of the thumb base.', sourceTopic:'Thumb imaging', weakPointTags:['Robert view','thumb radiographs'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q07', type:'single-best-answer', prompt:'Which radiographic view is used to assess dynamic laxity of the thumb CMC joint?', options:['Robert’s view','Eaton stress view','Bett’s view','Clenched-fist wrist view','Scaphoid view'], correctIndex:1, answer:'Eaton stress view.', explanation:'The patient presses the thumbs together during PA imaging, which can demonstrate dynamic CMC laxity.', sourceTopic:'Thumb imaging', weakPointTags:['Eaton stress view','thumb instability'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q08', type:'single-best-answer', prompt:'A patient has thumb-base pain, weak key pinch, dorsal CMC prominence and compensatory MCP hyperextension. Which diagnosis is most likely?', options:['Thumb MCP collateral ligament rupture','First CMC osteoarthritis','De Quervain tenosynovitis','Scaphoid nonunion','Thumb flexor tendon rupture'], correctIndex:1, answer:'First CMC osteoarthritis.', explanation:'Basal-joint OA commonly causes pain with pinch and loading, dorsal subluxation, metacarpal adduction and compensatory MCP hyperextension.', sourceTopic:'Thumb CMC assessment', weakPointTags:['thumb CMC diagnosis','clinical pattern'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q09', type:'single-best-answer', prompt:'What is the principal indication for surgery in hand osteoarthritis?', options:['Radiographic osteophytes','Cosmetic deformity alone','Persistent pain affecting function despite conservative care','Any loss of joint space','Presence of Heberden nodes'], correctIndex:2, answer:'Persistent pain affecting function despite conservative care.', explanation:'Surgery should address meaningful pain and functional limitation. Imaging alone is not an indication.', sourceTopic:'Surgical indications', weakPointTags:['surgical indications','patient selection'], difficulty:'foundational', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q10', type:'single-best-answer', prompt:'Which treatment is not an established routine therapy for ordinary hand osteoarthritis?', options:['Activity modification','Hand therapy and splinting','Topical NSAIDs when appropriate','Disease-modifying antirheumatic drugs','Selected intra-articular corticosteroid injection'], correctIndex:3, answer:'Disease-modifying antirheumatic drugs.', explanation:'DMARDs have not shown a meaningful routine benefit for ordinary hand OA and should not be used as standard treatment for degenerative disease.', sourceTopic:'Nonoperative treatment', weakPointTags:['conservative treatment','DMARDs'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q11', type:'single-best-answer', prompt:'A young patient has painful thumb CMC instability but preserved articular surfaces. Which operation may address the underlying instability without removing the joint?', options:['Trapeziectomy','Volar beak ligament reconstruction','Total wrist fusion','Thumb MCP arthrodesis','Proximal row carpectomy'], correctIndex:1, answer:'Volar beak ligament reconstruction.', explanation:'Selected patients with instability and preserved cartilage may benefit from ligament reconstruction. Trapeziectomy is not appropriate when the joint surface is preserved.', sourceTopic:'Thumb CMC surgery', weakPointTags:['CMC instability','ligament reconstruction'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q12', type:'single-best-answer', prompt:'A patient has advanced thumb CMC OA with associated STT degeneration. What must the surgical plan address?', options:['Only the CMC joint in every case','The STT and scaphoid–trapezoid surfaces as well as the symptomatic CMC disease','Only the thumb MCP joint','The radiocarpal joint in all patients','The median nerve alone'], correctIndex:1, answer:'The STT and scaphoid–trapezoid surfaces must also be assessed and treated when symptomatic.', explanation:'Leaving adjacent arthritic surfaces untreated can cause persistent pain after an otherwise successful basal-joint procedure.', sourceTopic:'Thumb CMC surgery', weakPointTags:['STT arthritis','trapeziectomy planning'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q13', type:'single-best-answer', prompt:'Which complication may follow isolated trapezial resection?', options:['Distal migration of the first metacarpal','Proximal metacarpal migration with weakness or instability','Immediate ankylosis of the wrist','Median nerve transection is inevitable','Ulnar drift of all fingers'], correctIndex:1, answer:'Proximal migration of the first metacarpal with possible weakness or instability.', explanation:'Loss of trapezial height can permit metacarpal subsidence. Suspension or interposition strategies may be considered in selected cases.', sourceTopic:'Thumb CMC surgery', weakPointTags:['trapeziectomy complications','metacarpal subsidence'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q14', type:'single-best-answer', prompt:'In a young active patient with severe post-traumatic middle-finger MCP OA and good soft-tissue balance, which option may best preserve motion?', options:['Ray amputation','Pyrocarbon arthroplasty','Routine silicone arthroplasty','Thumb CMC fusion','DIP cheilectomy'], correctIndex:1, answer:'Pyrocarbon arthroplasty may be considered.', explanation:'For selected young, active patients with post-traumatic finger MCP OA, pyrocarbon may offer motion with better stability than silicone. Patient and soft-tissue selection are essential.', sourceTopic:'MCP reconstruction', weakPointTags:['MCP arthroplasty','pyrocarbon'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q15', type:'single-best-answer', prompt:'Why is thumb MCP arthrodesis often preferred for advanced symptomatic thumb MCP arthritis?', options:['It preserves full MCP motion','It provides a stable post for pinch','It prevents all future CMC arthritis','It restores normal joint cartilage','It avoids all hardware complications'], correctIndex:1, answer:'It provides a stable post for pinch.', explanation:'The thumb MCP joint must resist substantial loading during pinch. A stable fusion can provide reliable pain relief and function.', sourceTopic:'Thumb MCP reconstruction', weakPointTags:['thumb MCP fusion','pinch stability'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q16', type:'single-best-answer', prompt:'Why may silicone arthroplasty fail in a dominant index-finger PIP joint?', options:['The index finger is never used in pinch','High lateral forces during key pinch can destabilise the implant','Silicone cannot tolerate any flexion','The index PIP joint has no collateral ligaments','The DIP joint always becomes fused'], correctIndex:1, answer:'High lateral forces during key pinch can destabilise the implant.', explanation:'The index finger is a border digit exposed to substantial lateral loading. Arthrodesis may be more reliable when a stable painless post is required.', sourceTopic:'PIP reconstruction', weakPointTags:['index PIP','silicone arthroplasty'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q17', type:'single-best-answer', prompt:'What is a typical position for DIP arthrodesis in osteoarthritis?', options:['30–40 degrees flexion','Neutral to about 10 degrees flexion','60 degrees flexion','Full extension with hyperextension','90 degrees flexion'], correctIndex:1, answer:'Neutral to about 10 degrees of flexion.', explanation:'DIP fusion angles are generally lower than PIP fusion angles and should be adjusted for digit and functional requirements.', sourceTopic:'DIP reconstruction', weakPointTags:['DIP arthrodesis','fusion position'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-qa-2023-ch99' },
    { id:'hand-oa-q18', type:'single-best-answer', prompt:'A patient has a painful wrist after chronic scaphoid nonunion with progressive carpal degeneration. Which pattern is most likely?', options:['SLAC wrist','SNAC wrist','Kienböck disease','Madelung deformity','Isolated pisotriquetral arthritis'], correctIndex:1, answer:'SNAC wrist.', explanation:'Chronic scaphoid nonunion causes a characteristic pattern of progressive collapse and secondary degenerative change.', sourceTopic:'Wrist OA', weakPointTags:['SNAC wrist','wrist arthritis'], difficulty:'core', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q19', type:'single-best-answer', prompt:'Which articular surfaces must be preserved for proximal row carpectomy?', options:['Radiolunate joint only','Capitate head and lunate fossa','Scaphoid and trapezium','Distal radioulnar joint','Pisotriquetral joint'], correctIndex:1, answer:'The capitate head and lunate fossa.', explanation:'These surfaces form the new radiocapitate articulation after proximal row removal. Significant arthritis at either surface makes the procedure unsuitable.', sourceTopic:'Wrist salvage', weakPointTags:['proximal row carpectomy','wrist salvage selection'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' },
    { id:'hand-oa-q20', type:'single-best-answer', prompt:'Which is a reliable option for advanced diffuse pancarpal osteoarthritis when pain relief and stability are the main goals?', options:['Isolated pisiform excision','Total wrist arthrodesis','Volar beak ligament reconstruction','DIP cheilectomy','Thumb CMC arthroplasty'], correctIndex:1, answer:'Total wrist arthrodesis.', explanation:'Total wrist fusion provides dependable pain relief, strength and stability, but sacrifices wrist flexion and extension.', sourceTopic:'Wrist salvage', weakPointTags:['total wrist fusion','pancarpal arthritis'], difficulty:'advanced', reviewStatus:'content-inspected', sourceId:'essentials-2022-ch99' }
  ],
  version: '1.0.0',
  lastReviewed: '2026-12-03'
};
