import type { PlasticSurgeryLesson } from './lessonSchema';

export const rheumatoidArthritisHandLesson: PlasticSurgeryLesson = {
  id: 'hand-rheumatoid-arthritis',
  topic: 'Rheumatoid arthritis of the hand',
  world: 'Hand & Upper Extremity',
  summary: 'Understand inflammatory synovial disease, the characteristic patterns of wrist and digital deformity, tendon complications, multidisciplinary medical care and function-led reconstructive decisions in the rheumatoid hand.',
  objectives: [
    'Explain the synovial pathophysiology of rheumatoid arthritis and how pannus damages cartilage, bone, tendons and stabilising soft tissues.',
    'Recognise the characteristic clinical and radiographic patterns in the wrist, MCP, PIP, DIP and thumb.',
    'Explain the mechanisms of ulnar drift, volar MCP subluxation, boutonnière and swan-neck deformities.',
    'Identify flexor and extensor tendon attrition, tenosynovitis, trigger digit and compressive neuropathy.',
    'Plan a structured assessment, investigations and multidisciplinary medical optimisation.',
    'Select conservative or operative treatment according to pain, function, joint surface, tendon integrity, deformity flexibility and patient goals.',
    'Compare soft-tissue reconstruction, arthrodesis, arthroplasty and wrist/DRUJ salvage procedures.',
    'Anticipate perioperative risks, rehabilitation needs and complications.'
  ],
  prerequisites: ['Hand anatomy and biomechanics', 'Basic hand examination', 'Extensor tendon injuries', 'Flexor tendon injuries', 'Compression neuropathies'],
  tags: ['rheumatoid arthritis', 'inflammatory arthritis', 'hand', 'wrist', 'synovitis', 'pannus', 'ulnar drift', 'boutonniere', 'swan neck', 'Mannerfelt lesion', 'Vaughn-Jackson syndrome', 'arthroplasty', 'arthrodesis'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 55,
  uemsCompetencies: [
    'BASIC: explain inflammatory arthritis pathophysiology and patterns; recognise DRUJ subluxation, carpal translocation, MCP subluxation and ulnar drift, boutonnière, swan-neck and thumb deformities; assess an arthritic hand and demonstrate splinting, exercises and occupational-therapy principles.',
    'INTERMEDIATE: perform a detailed inflammatory-arthritis hand examination; explain small-joint replacement biomechanics and the roles of soft-tissue reconstruction, fusion, replacement, interposition and excision arthroplasty; plan treatment priorities within an MDT.',
    'ADVANCED: select surgical and non-surgical strategies for complex wrist, tendon and small-joint disease; manage imbalance disorders and apply detailed treatment algorithms.'
  ],
  sourceReviewStatus: 'inspected',
  sources: [
    { sourceId: 'essentials-2022-ch98', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 98: Rheumatoid Arthritis', pageRange: 'pp. 1363–1376', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch98', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 98: Rheumatoid Arthritis', pageRange: 'pp. 857–865', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Osteoarthritis and Inflammatory Arthritis', pageRange: 'pp. 88–89', mappingVerified: true, contentInspected: true }
  ],
  sections: [
    {
      id: 'orientation',
      title: 'Clinical importance and treatment priorities',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'Rheumatoid arthritis is a systemic inflammatory disease that can progressively damage the synovium, tendon sheaths, joints and supporting soft tissues of the hand and wrist. The surgeon may be asked to treat pain, loss of function, tendon rupture, nerve compression or progressive instability. Modern disease-modifying treatment has reduced the need for some operations, so surgical planning must begin with the patient’s current disease control and functional priorities.',
      bullets: [
        'Pain relief is the most predictable surgical benefit.',
        'Improved function is important but less predictable than pain relief.',
        'A visible deformity alone is not an indication for surgery when the patient has little pain and useful function.',
        'A threatened or established tendon rupture, progressive nerve compression or destructive synovitis may require earlier intervention.'
      ],
      checkpoint: {
        question: 'A patient has severe ulnar drift but little pain and retains useful grip and pinch. Is deformity correction automatically indicated?',
        expectedAnswer: 'No. The decision should be based on pain, function, progression, patient goals and the risks of reconstruction.',
        explanation: 'An operation can reduce a deformity yet worsen useful function. The patient’s symptoms and functional priorities should drive the decision.'
      }
    },
    {
      id: 'pathophysiology',
      title: 'Synovitis, pannus and tissue destruction',
      kind: 'anatomy',
      estimatedMinutes: 4,
      content: 'The principal target is the synovium and tenosynovium. An immune-mediated inflammatory response involves T cells, B cells and macrophages, with increased inflammatory cytokine activity including TNF-alpha and IL-1. Activated synovium produces matrix-degrading enzymes, including matrix metalloproteinases, collagenases and cathepsins. The synovium becomes hypertrophic and forms pannus, which invades and erodes cartilage, marginal bone, capsule, ligaments and tendon tissue. Local inflammatory signalling also promotes osteoclast-mediated bone erosion.',
      bullets: [
        'Synovitis produces joint swelling, pain, stiffness and progressive capsular damage.',
        'Tenosynovitis can cause tendon adhesions, triggering, compression neuropathy and attritional rupture.',
        'Marginal bone erosions occur at relatively unprotected joint surfaces.',
        'Soft-tissue failure and altered tendon balance contribute to deformity before end-stage joint destruction.'
      ],
      checkpoint: {
        question: 'Which tissue is the primary target in rheumatoid arthritis, and what is the name given to hypertrophic inflamed synovium?',
        expectedAnswer: 'The primary target is synovium; hypertrophic inflamed synovium is called pannus.',
        explanation: 'Pannus releases inflammatory and matrix-degrading mediators that damage adjacent cartilage, bone and soft tissues.'
      }
    },
    {
      id: 'clinical-assessment',
      title: 'History, examination and diagnostic assessment',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Ask about the duration and distribution of pain, morning stiffness, swelling, fatigue, systemic symptoms, previous flares, medication history, response to disease-modifying therapy and the effect on daily activities. Establish hand dominance, work, hobbies, self-care needs and the patient’s most important functional goals. Examine both hands and wrists, including the elbow and shoulder when symptoms or deformity suggest more proximal disease.',
      bullets: [
        'Inspect for symmetrical swelling, synovitis, rheumatoid nodules, ulnar drift, carpal alignment and digital deformity.',
        'Palpate the wrist, DRUJ, MCP and PIP joints for tenderness, synovial thickening, instability and crepitus.',
        'Record active and passive range of motion, joint suppleness, tendon continuity, extensor tracking, grip and pinch.',
        'Assess median and ulnar nerve function, vascular status, skin quality and pressure areas.',
        'Look for systemic clues such as nodules, ocular inflammation, respiratory symptoms, vasculitis or constitutional illness.'
      ],
      checkpoint: {
        question: 'Why must active and passive motion both be documented when assessing a rheumatoid finger deformity?',
        expectedAnswer: 'They help distinguish tendon imbalance and a correctable deformity from fixed joint or soft-tissue contracture.',
        explanation: 'A supple deformity may respond to splinting or soft-tissue balancing, whereas a fixed deformity may require release or joint reconstruction.'
      }
    },
    {
      id: 'investigations',
      title: 'Laboratory assessment and imaging',
      kind: 'comparison',
      estimatedMinutes: 4,
      content: 'Investigations support diagnosis, assess inflammatory activity and define the structural damage that will influence reconstruction. Rheumatoid factor may be negative in a patient with genuine rheumatoid arthritis, so a negative result does not exclude the diagnosis. Anti-CCP antibodies are more specific and are useful when the clinical picture is uncertain. Interpret inflammatory markers in the context of symptoms and current treatment.',
      table: {
        headers: ['Investigation', 'Useful information', 'Important limitation'],
        rows: [
          ['Rheumatoid factor', 'Supports the diagnosis in the appropriate clinical setting', 'A negative result does not exclude rheumatoid arthritis'],
          ['Anti-CCP antibody', 'High diagnostic specificity when positive', 'A negative result does not exclude the disease'],
          ['ESR and CRP', 'Inflammatory activity and trend over time', 'May be normal despite active local disease or altered by treatment'],
          ['Bilateral hand and wrist radiographs', 'Joint-space loss, marginal erosions, periarticular osteopenia, subluxation, carpal alignment and ankylosis', 'Early soft-tissue synovitis may be present before clear erosive change'],
          ['Ultrasound with Doppler', 'Synovitis, tenosynovitis, effusion and tendon integrity', 'Operator dependent; interpret with clinical findings'],
          ['MRI', 'Early synovitis, marrow change, tendon and soft-tissue pathology', 'Use when the result is likely to change management']
        ]
      },
      bullets: [
        'Typical radiographic findings include periarticular osteopenia, soft-tissue swelling, marginal erosions and joint-space narrowing.',
        'MCP and PIP involvement is generally more prominent than DIP involvement.',
        'Radiocarpal disease is often more severe than midcarpal disease.',
        'Compare both sides and assess the whole wrist rather than focusing only on the visibly deformed digit.'
      ],
      checkpoint: {
        question: 'A patient has a convincing inflammatory hand pattern but a negative rheumatoid factor. What is the correct interpretation?',
        expectedAnswer: 'Rheumatoid arthritis remains possible; the result does not exclude the diagnosis.',
        explanation: 'A proportion of patients remain seronegative. Diagnosis requires clinical assessment supported by appropriate laboratory and imaging findings.'
      }
    },
    {
      id: 'wrist-druj',
      title: 'Wrist and distal radioulnar joint disease',
      kind: 'anatomy',
      estimatedMinutes: 4,
      content: 'Early wrist disease may involve the scaphoid waist, scapholunate ligament, ulnar styloid and distal radioulnar joint. With progression, radiocarpal and then midcarpal surfaces may be destroyed; radiocarpal involvement is often more severe. Erosion of the volar radial rim can allow volar carpal subluxation. Carpal ulnar translocation and radial deviation may develop, while distal ulna destruction and dorsal subluxation produce the prominent caput ulnae pattern.',
      bullets: [
        'Assess forearm rotation, DRUJ stability, ulnar-sided pain, carpal alignment and grip.',
        'Caput ulnae can create sharp attritional contact against extensor tendons.',
        'Determine whether the midcarpal joint is preserved before considering a limited radiocarpal fusion.',
        'Record bone stock and soft-tissue quality before planning fusion or replacement.'
      ],
      checkpoint: {
        question: 'Why is a prominent, unstable distal ulna clinically important in the rheumatoid wrist?',
        expectedAnswer: 'It can cause pain and attritional tendon damage, particularly to the extensor tendons.',
        explanation: 'A prominent distal ulna and adjacent bony edges can abrade tendons in the presence of chronic tenosynovitis.'
      }
    },
    {
      id: 'mcp-mechanics',
      title: 'MCP joint deformity: ulnar drift and volar subluxation',
      kind: 'algorithm',
      estimatedMinutes: 5,
      content: 'The characteristic MCP pattern is ulnar deviation of the fingers with volar subluxation of the proximal phalanges. Several forces act together. Radial deviation of the carpus changes the direction of pull of the extrinsic extensor tendons. Repeated pinch forces push the fingers ulnarly. Pannus weakens the dorsoradial capsule, radial sagittal bands and radial collateral ligaments. The extensor tendons then slip ulnarly into the valleys between the metacarpal heads, reinforcing the deforming force. Intrinsic tightness contributes to volar subluxation and loss of MCP extension.',
      bullets: [
        'The wrist commonly drifts radially while the digits drift ulnarly at the MCP joints.',
        'MCP subluxation is typically volar, not dorsal.',
        'Radial sagittal-band attenuation permits ulnar extensor tendon displacement.',
        'Examine whether the extensor tendons can be actively or passively centralised and whether the joint surfaces remain salvageable.'
      ],
      checkpoint: {
        question: 'Which soft-tissue structures commonly fail on the radial side of a rheumatoid MCP joint and allow the extensor tendon to subluxate ulnarly?',
        expectedAnswer: 'The dorsoradial capsule, radial sagittal band and radial collateral ligament become attenuated or damaged.',
        explanation: 'Loss of radial restraint allows the extensor tendon to move into the intermetacarpal valley and increases ulnar deviation.'
      }
    },
    {
      id: 'finger-deformities',
      title: 'Boutonnière and swan-neck deformities',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Boutonnière deformity is characterised by PIP flexion with DIP hyperextension. The primary pathology is at the PIP joint: dorsal pannus damages or ruptures the central slip, while the lateral bands migrate volarly and become PIP flexors and DIP extensors. Swan-neck deformity is characterised by PIP hyperextension with DIP flexion. It can arise from pathology at the MCP, PIP or DIP level, including volar-plate attenuation, FDS insertion rupture, terminal extensor tendon failure or MCP volar subluxation with secondary intrinsic tightness.',
      table: {
        headers: ['Feature', 'Boutonnière', 'Swan neck'],
        rows: [
          ['PIP joint', 'Flexion', 'Hyperextension'],
          ['DIP joint', 'Hyperextension', 'Flexion'],
          ['Primary mechanism', 'Central-slip failure with volar migration of lateral bands', 'Volar restraint failure, FDS/terminal tendon pathology or MCP-driven intrinsic tightness'],
          ['Functional effect', 'Grip and pinch may remain possible', 'A fixed deformity can severely impair grip and pinch']
        ]
      },
      bullets: [
        'Assess whether the PIP joint is supple or fixed before selecting treatment.',
        'Begin with splinting and therapy when the deformity is correctable.',
        'Surgery is considered when conservative treatment fails and the joint remains suitable for balancing.',
        'A fixed swan-neck deformity can be particularly disabling.'
      ],
      checkpoint: {
        question: 'A patient has PIP hyperextension and DIP flexion. What is the deformity, and which joint level may be the origin?',
        expectedAnswer: 'This is a swan-neck deformity; the initiating pathology may be at the MCP, PIP or DIP joint.',
        explanation: 'Unlike boutonnière deformity, swan-neck deformity can arise from several levels of the digital extensor-flexor balance.'
      }
    },
    {
      id: 'thumb-deformity',
      title: 'Rheumatoid thumb and CMC disease',
      kind: 'text',
      estimatedMinutes: 3,
      content: 'The common rheumatoid thumb boutonnière or Z-pattern combines MCP flexion with IP hyperextension and radial abduction of the metacarpal. Dorsal synovial erosion can damage the extensor pollicis brevis insertion and allow volar subluxation of the extensor pollicis longus. A less common swan-neck pattern combines MCP hyperextension, IP flexion and metacarpal adduction, often with CMC subluxation. Assess the CMC joint, MCP stability, IP motion, pinch and the ability to oppose the thumb.',
      bullets: [
        'Mild flexible boutonnière-pattern deformity may be treated by tendon balancing.',
        'More advanced MCP deformity may require MCP arthrodesis.',
        'Thumb CMC pain and instability may require a separate basal-joint reconstruction strategy.',
        'Do not select an operation from the deformity label alone; assess the joint surfaces and functional pinch.'
      ],
      checkpoint: {
        question: 'What is the typical rheumatoid thumb boutonnière pattern?',
        expectedAnswer: 'MCP flexion with IP hyperextension, often accompanied by radial abduction of the metacarpal.',
        explanation: 'The pattern reflects extensor mechanism imbalance around the MCP and IP joints.'
      }
    },
    {
      id: 'tenosynovitis-tendon',
      title: 'Tenosynovitis, tendon rupture and triggering',
      kind: 'key-points',
      estimatedMinutes: 5,
      content: 'Chronic tenosynovitis weakens tendons and increases friction against eroded or prominent bone. Tendon attrition may present suddenly as loss of active motion. A new extension deficit must not automatically be labelled a tendon rupture: consider a stiff volarly subluxated MCP joint, posterior interosseous nerve palsy and ulnar/volar extensor tendon subluxation at the MCP joint.',
      bullets: [
        'Mannerfelt lesion: attritional rupture of flexor pollicis longus over a sharp scaphoid-related bony edge.',
        'Vaughn-Jackson pattern: sequential extensor tendon rupture, usually beginning with the little finger and progressing ulnar to radial at the wrist.',
        'Extensor rupture requires treatment of the attritional cause as well as restoration of tendon function.',
        'Triggering may arise from focal synovitis or a rheumatoid nodule anywhere along the flexor sheath, not only at the A1 pulley.',
        'Carpal tunnel syndrome may result from bulky flexor tenosynovitis within the tunnel.'
      ],
      checkpoint: {
        question: 'A patient with rheumatoid arthritis suddenly loses little-finger MCP extension and then develops ring-finger extension loss. What tendon complication should be suspected?',
        expectedAnswer: 'Vaughn-Jackson syndrome caused by sequential attritional rupture of the extensor tendons.',
        explanation: 'The usual sequence begins on the ulnar side and progresses towards the radial digits. The underlying bony attrition and tenosynovitis must also be addressed.'
      }
    },
    {
      id: 'systemic-risk',
      title: 'Systemic disease and preoperative risk',
      kind: 'clinical-application',
      estimatedMinutes: 4,
      content: 'Rheumatoid arthritis can affect the lungs, heart, eyes, blood counts, peripheral nerves, vessels and skin. Relevant manifestations include interstitial lung disease or pleural disease, pericarditis, ocular inflammation, vasculitis, neuropathy and rheumatoid nodules. Felty syndrome is associated with splenomegaly and leukopenia. Preoperative assessment must identify active systemic disease and medication-related risks.',
      bullets: [
        'Temporomandibular joint restriction or ankylosis can make airway access difficult.',
        'Cricoarytenoid inflammation can cause airway symptoms and complicate intubation.',
        'Atlantoaxial instability may make neck extension unsafe during airway management.',
        'Coordinate anaesthetic assessment and investigate suspected cervical, pulmonary, cardiac or haematological involvement.',
        'Use targeted tests rather than ordering every investigation routinely; the clinical history and planned procedure determine the work-up.'
      ],
      checkpoint: {
        question: 'Which cervical-spine problem must be considered before general anaesthesia in a patient with longstanding rheumatoid arthritis?',
        expectedAnswer: 'Atlantoaxial instability, which can make neck extension during intubation hazardous.',
        explanation: 'Cervical instability may be clinically silent, so symptoms, examination and anaesthetic planning must be considered together.'
      }
    },
    {
      id: 'medical-management',
      title: 'Medical treatment and multidisciplinary care',
      kind: 'comparison',
      estimatedMinutes: 4,
      content: 'Disease control is led by rheumatology and is central to preserving hand function and reducing the need for surgery. NSAIDs and analgesics relieve symptoms but do not prevent structural disease progression. Corticosteroids may be used for selected flares or local inflammation, with attention to cumulative adverse effects. Conventional and biologic disease-modifying antirheumatic drugs suppress disease activity through different mechanisms. Treatment should be individualised to disease activity, comorbidity, response and toxicity.',
      bullets: [
        'Methotrexate is a commonly used conventional DMARD; other conventional and biologic agents are selected by the rheumatology team.',
        'Splinting, exercises, joint protection, occupational therapy and aids for daily living support function.',
        'Hand therapy should address pain, swelling, joint protection, deformity control and postoperative retraining.',
        'Do not stop or alter antirheumatic medication without a coordinated perioperative plan.'
      ],
      checkpoint: {
        question: 'Do NSAIDs prevent the structural progression of rheumatoid arthritis?',
        expectedAnswer: 'No. They provide symptomatic relief but do not modify the underlying disease course.',
        explanation: 'Disease-modifying treatment is required to control the inflammatory process and limit progressive joint and soft-tissue damage.'
      }
    },
    {
      id: 'surgical-indications',
      title: 'When to operate and how to set goals',
      kind: 'algorithm',
      estimatedMinutes: 3,
      content: 'Optimise medical treatment and conservative care before elective reconstruction whenever possible. Consider surgery for persistent pain, progressive function-limiting deformity, instability, tendon rupture, nerve compression or destructive synovitis despite appropriate nonoperative management. Pain relief is the most predictable goal. Functional improvement is important but less predictable. Cosmetic correction alone is a weak indication, particularly when the patient remains comfortable and functional.',
      bullets: [
        'Prioritise painful joints and threatened tendon function.',
        'Define the patient’s most important tasks before planning reconstruction.',
        'Assess disease activity, joint surfaces, deformity flexibility, tendon balance, bone stock and soft-tissue quality.',
        'Urgent tendon or nerve problems may justify earlier surgery than elective deformity correction.',
        'Discuss realistic trade-offs: pain, motion, stability, strength, recurrence and rehabilitation burden.'
      ],
      checkpoint: {
        question: 'What is the most predictable benefit of surgery for a painful rheumatoid hand?',
        expectedAnswer: 'Pain relief is the most predictable benefit; functional improvement is less predictable.',
        explanation: 'The operation should be planned around the patient’s symptoms and goals, with an honest discussion of the limits of functional restoration.'
      }
    },
    {
      id: 'tendon-nerve-surgery',
      title: 'Tendon and nerve procedures',
      kind: 'text',
      estimatedMinutes: 5,
      content: 'For extensor tendon attrition, expose the involved compartments, perform appropriate tenosynovectomy, remove or smooth the offending bony prominence and protect the tendon from recurrent abrasion. Tendon transfer is generally preferred to direct repair when the tendon has attritionally ruptured. The transfer pattern depends on which tendons remain functional. For a Mannerfelt lesion, remove the scaphoid-related attritional prominence and reconstruct the FPL using an appropriate tendon transfer or graft; thumb IP arthrodesis is an alternative in selected cases.',
      bullets: [
        'Vaughn-Jackson reconstruction must address the distal ulna/DRUJ and other friction points, not just the absent tendon function.',
        'An isolated EPL rupture may be reconstructed with EIP transfer after the attritional cause is treated.',
        'Rheumatoid trigger digit is usually managed by flexor-sheath exposure and synovectomy; routine A1 pulley division can worsen MCP ulnar drift.',
        'Rheumatoid carpal tunnel syndrome often requires an extended release with flexor tenosynovectomy rather than a limited standard incision.',
        'Early synovectomy may be considered when active tenosynovitis threatens tendon integrity.'
      ],
      checkpoint: {
        question: 'Why is tendon transfer alone inadequate for an attritional extensor tendon rupture at the rheumatoid wrist?',
        expectedAnswer: 'The bony prominence and inflamed synovium that caused the rupture must also be treated.',
        explanation: 'If the friction point remains, the transferred tendon may suffer the same attritional damage.'
      }
    },
    {
      id: 'digital-reconstruction',
      title: 'Correcting digital deformity and MCP imbalance',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Treatment depends on joint suppleness and cartilage preservation. Begin with splinting and therapy when the deformity is flexible. For a supple swan-neck deformity that remains symptomatic after splinting, a static block to PIP hyperextension using an FDS slip or another suitable balancing procedure may be considered; intrinsic release may be needed when MCP-driven tightness is present. A fixed PIP joint may first need serial splinting, casting or release to restore suppleness before balancing is attempted. Boutonnière correction similarly depends on central-slip integrity, lateral-band position and joint stiffness.',
      table: {
        headers: ['Problem', 'Potential strategy', 'Key selection point'],
        rows: [
          ['Flexible swan neck', 'Splinting; selected FDS or lateral-band restraint; intrinsic release when indicated', 'PIP joint must be supple and the deforming mechanism identified'],
          ['Fixed swan neck', 'Restore PIP suppleness first, then consider balancing or fusion', 'A stiff joint is unlikely to respond to soft-tissue balancing alone'],
          ['Flexible boutonnière', 'Splinting and selected extensor-mechanism balancing', 'Assess central slip and lateral-band position'],
          ['Fixed boutonnière', 'Improve motion first; selected central-slip shortening and lateral-band repositioning', 'Avoid applying a soft-tissue procedure to an irreducible joint without addressing stiffness'],
          ['MCP ulnar drift with preserved cartilage', 'Intrinsic release, cross-intrinsic transfer, ulnar sagittal-band release, radial sagittal-band tightening and radial collateral repair', 'Soft-tissue correction may stretch out or recur over time']
        ]
      },
      checkpoint: {
        question: 'A rheumatoid MCP joint has ulnar drift but preserved articular cartilage. Is joint replacement mandatory?',
        expectedAnswer: 'No. Soft-tissue balancing and tendon centralisation may be performed without replacing a preserved joint.',
        explanation: 'Joint replacement is reserved for unsalvageable articular surfaces; soft-tissue reconstruction can address deforming forces when cartilage remains useful.'
      }
    },
    {
      id: 'joint-surgery',
      title: 'Arthrodesis, arthroplasty and wrist salvage',
      kind: 'comparison',
      estimatedMinutes: 5,
      content: 'Choose joint reconstruction according to pain, stability, soft-tissue support, bone stock, loading pattern and the value of retained motion. Arthrodesis is generally more predictable and has fewer complications but sacrifices motion. Arthroplasty can preserve motion and relieve pain but is less predictable and depends on adequate soft-tissue balance. Silicone implants are commonly favoured in rheumatoid small joints because of their flexibility and the poor soft-tissue support that can make more rigid surface-replacement designs unreliable.',
      table: {
        headers: ['Joint / procedure', 'Main principle', 'Important limitation'],
        rows: [
          ['Index PIP', 'Arthrodesis is generally favoured in advanced disease', 'Key-pinch lateral loading makes replacement less stable'],
          ['Long, ring and small PIP', 'Arthrodesis or silicone arthroplasty may be considered', 'Fusion sacrifices motion; arthroplasty has higher complication and recurrence risk'],
          ['MCP', 'Silicone arthroplasty with careful soft-tissue balancing may restore alignment and motion', 'The implant alone cannot overcome unbalanced tendons and weak soft tissues'],
          ['Darrach procedure', 'Distal ulna resection for selected painful DRUJ disease', 'May contribute to carpal translocation and an unstable painful ulna stump'],
          ['Sauvé-Kapandji procedure', 'DRUJ fusion with a proximal ulnar pseudarthrosis to preserve forearm rotation', 'The ulna stump can remain unstable and symptomatic'],
          ['Total wrist arthrodesis', 'Reliable pain relief and stability for advanced pancarpal disease', 'Wrist flexion and extension are sacrificed'],
          ['Radioscapholunate fusion', 'Limited fusion when radiocarpal disease is painful but midcarpal surfaces are preserved', 'Not appropriate when the midcarpus is also degenerative']
        ]
      },
      bullets: [
        'Index PIP replacement is generally avoided because key pinch creates substantial lateral loading and soft-tissue support is often inadequate.',
        'For MCP arthroplasty, correct the extensor tendon and collateral-ligament imbalance at the same operation when indicated.',
        'Poor bone stock can compromise fixation; evaluate it before selecting a plate or fusion construct.',
        'The distal ulna stump can be unstable after both Darrach and Sauvé-Kapandji procedures.'
      ],
      checkpoint: {
        question: 'Why is index PIP arthroplasty generally avoided in advanced rheumatoid disease?',
        expectedAnswer: 'The index finger experiences high lateral loading during key pinch, and rheumatoid soft-tissue support is often inadequate to stabilise a replacement.',
        explanation: 'Arthrodesis provides a more predictable stable post for pinch, although it sacrifices PIP motion.'
      }
    },
    {
      id: 'perioperative-rehabilitation',
      title: 'Perioperative planning, complications and rehabilitation',
      kind: 'key-points',
      estimatedMinutes: 4,
      content: 'Plan surgery jointly with rheumatology, anaesthesia and hand therapy. Medication management must balance infection and wound-healing risk against the risk of a disease flare that can impair rehabilitation. The appropriate plan depends on the specific drug, half-life, disease activity, procedure and current local guidance; no single withholding interval applies to every biologic agent. Discuss corticosteroid exposure and the need for perioperative steroid management with the treating team.',
      bullets: [
        'Assess airway, cervical spine, TMJ, cricoarytenoid symptoms and cardiopulmonary disease before anaesthesia.',
        'Agree on medication continuation or interruption with the rheumatologist; do not apply a blanket rule to all DMARDs.',
        'Plan splinting, oedema control, wound care, tendon protection and staged return to activity.',
        'Potential complications include infection, wound problems, implant loosening or fracture, recurrent deformity, tendon rupture, nerve symptoms, stiffness and painful ulna-stump instability.',
        'Set measurable functional goals such as dressing, hygiene, writing, grip, pinch and work-related tasks.'
      ],
      checkpoint: {
        question: 'Who should agree the perioperative plan for biologic therapy in a patient undergoing rheumatoid hand reconstruction?',
        expectedAnswer: 'The surgeon and rheumatologist should agree the plan, with anaesthesia and other relevant teams involved as needed.',
        explanation: 'Stopping treatment may increase flare risk, while continuing some agents may increase infection risk. The decision must be drug- and patient-specific.'
      }
    }
  ],
  knowledgeCheck: [
    {
      id: 'ra-hand-q01',
      type: 'single-best-answer',
      prompt: 'Which tissue is the primary target of rheumatoid arthritis in the hand and wrist?',
      options: ['Articular cartilage', 'Synovium and tenosynovium', 'Subchondral bone', 'The extensor retinaculum', 'The digital nerves'],
      correctIndex: 1,
      answer: 'Synovium and tenosynovium are the primary targets.',
      explanation: 'The inflammatory process begins in synovial and tenosynovial tissue. Hypertrophic pannus then damages cartilage, bone, capsule, ligaments and tendons.',
      sourceTopic: 'RA pathophysiology',
      weakPointTags: ['rheumatoid pathophysiology', 'synovitis'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q02',
      type: 'single-best-answer',
      prompt: 'A patient has symmetrical MCP and wrist synovitis, prolonged morning stiffness and a negative rheumatoid factor. Which interpretation is most appropriate?',
      options: ['Rheumatoid arthritis is excluded', 'The patient must have osteoarthritis', 'Rheumatoid arthritis remains possible and requires clinical assessment', 'The patient has septic arthritis until proven otherwise', 'A negative rheumatoid factor proves psoriatic arthritis'],
      correctIndex: 2,
      answer: 'Rheumatoid arthritis remains possible and requires clinical assessment.',
      explanation: 'Rheumatoid factor is not positive in every patient. A negative result does not exclude the disease; anti-CCP testing, inflammatory markers, imaging and the overall clinical pattern help the diagnostic assessment.',
      sourceTopic: 'RA diagnosis',
      weakPointTags: ['seronegative rheumatoid arthritis', 'diagnostic reasoning'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q03',
      type: 'single-best-answer',
      prompt: 'Which laboratory test has particularly high specificity for rheumatoid arthritis when positive?',
      options: ['Antinuclear antibody', 'Anti-CCP antibody', 'Serum urate', 'Creatine kinase', 'Anti-centromere antibody'],
      correctIndex: 1,
      answer: 'Anti-CCP antibody has high specificity for rheumatoid arthritis.',
      explanation: 'Anti-CCP is useful when the clinical pattern suggests rheumatoid arthritis. A negative result still does not rule out the diagnosis.',
      sourceTopic: 'RA laboratory assessment',
      weakPointTags: ['rheumatoid investigations', 'anti-CCP'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q04',
      type: 'single-best-answer',
      prompt: 'Which radiographic pattern is most characteristic of established rheumatoid arthritis of the hand?',
      options: ['Asymmetrical DIP osteophytes with subchondral sclerosis', 'Periarticular osteopenia with marginal erosions and symmetrical MCP/PIP involvement', 'Isolated first CMC joint-space loss', 'Pencil-in-cup deformity with acro-osteolysis', 'Diffuse calcification of the digital arteries only'],
      correctIndex: 1,
      answer: 'Periarticular osteopenia with marginal erosions and symmetrical MCP/PIP involvement is characteristic.',
      explanation: 'Rheumatoid disease commonly produces soft-tissue swelling, periarticular osteopenia, marginal erosions and joint-space narrowing, with MCP and PIP involvement more prominent than DIP disease.',
      sourceTopic: 'RA imaging',
      weakPointTags: ['rheumatoid radiology', 'joint pattern'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q05',
      type: 'single-best-answer',
      prompt: 'Which combination best describes the characteristic MCP deformity in established rheumatoid arthritis?',
      options: ['Dorsal subluxation with radial deviation', 'Volar subluxation with ulnar deviation', 'Volar subluxation with radial deviation', 'Dorsal subluxation with ulnar deviation', 'Fixed extension without deviation'],
      correctIndex: 1,
      answer: 'Volar subluxation with ulnar deviation is the characteristic MCP pattern.',
      explanation: 'Capsular and sagittal-band attenuation, radial carpal deviation, tendon displacement and pinch forces combine to produce volar subluxation and ulnar drift.',
      sourceTopic: 'MCP deformity',
      weakPointTags: ['MCP deformity', 'ulnar drift'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q06',
      type: 'single-best-answer',
      prompt: 'Which combination of wrist findings is most consistent with advanced rheumatoid wrist disease?',
      options: ['Ulnar deviation of the carpus with volar ulna subluxation', 'Radial deviation and ulnar translocation of the carpus with dorsal distal-ulna prominence', 'Isolated scaphoid nonunion with a normal DRUJ', 'Dorsal carpal translation with preserved radiocarpal joint', 'Isolated DIP joint destruction'],
      correctIndex: 1,
      answer: 'Radial deviation and ulnar translocation of the carpus with dorsal distal-ulna prominence are characteristic advanced findings.',
      explanation: 'Progressive radiocarpal destruction can produce carpal ulnar translocation and radial deviation. DRUJ disease may cause dorsal ulna subluxation and caput ulnae.',
      sourceTopic: 'Wrist and DRUJ disease',
      weakPointTags: ['rheumatoid wrist', 'caput ulnae'],
      difficulty: 'core',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q07',
      type: 'single-best-answer',
      prompt: 'A patient has PIP flexion and DIP hyperextension due to central-slip attenuation and volar migration of the lateral bands. What is the deformity?',
      options: ['Swan-neck deformity', 'Boutonnière deformity', 'Mallet finger', 'Intrinsic-plus deformity', 'Z-thumb deformity'],
      correctIndex: 1,
      answer: 'This is a boutonnière deformity.',
      explanation: 'Boutonnière deformity combines PIP flexion with DIP hyperextension. Central-slip failure and volar displacement of the lateral bands produce this pattern.',
      sourceTopic: 'Digital deformities',
      weakPointTags: ['boutonniere', 'extensor mechanism'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q08',
      type: 'single-best-answer',
      prompt: 'Which statement best distinguishes the mechanism of a rheumatoid swan-neck deformity from a boutonnière deformity?',
      options: ['Swan neck always begins with central-slip rupture at the PIP joint', 'Swan neck may arise from MCP, PIP or DIP pathology, whereas boutonnière originates at the PIP joint', 'Swan neck is caused only by DIP osteoarthritis', 'Boutonnière is caused by volar-plate rupture at the PIP joint', 'Both deformities require primary MCP joint destruction'],
      correctIndex: 1,
      answer: 'Swan-neck deformity may arise from MCP, PIP or DIP pathology, whereas boutonnière deformity originates at the PIP joint.',
      explanation: 'Swan neck can follow terminal tendon failure, volar-plate attenuation, FDS insertion rupture or MCP-driven intrinsic tightness. Boutonnière is caused by central-slip pathology at the PIP joint.',
      sourceTopic: 'Digital deformities',
      weakPointTags: ['swan neck', 'boutonniere mechanisms'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q09',
      type: 'single-best-answer',
      prompt: 'Which pattern is typical of the common rheumatoid thumb boutonnière deformity?',
      options: ['MCP hyperextension with IP flexion and metacarpal adduction', 'MCP flexion with IP hyperextension and radial metacarpal abduction', 'MCP extension with IP extension and ulnar metacarpal abduction', 'Isolated IP flexion with a stable CMC joint', 'CMC flexion with MCP and IP extension'],
      correctIndex: 1,
      answer: 'The common rheumatoid thumb boutonnière pattern combines MCP flexion, IP hyperextension and radial metacarpal abduction.',
      explanation: 'Synovial erosion around the MCP extensor mechanism can damage the EPB insertion and permit volar subluxation of the EPL, producing the Z-shaped thumb posture.',
      sourceTopic: 'Rheumatoid thumb',
      weakPointTags: ['rheumatoid thumb', 'thumb deformity'],
      difficulty: 'core',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q10',
      type: 'single-best-answer',
      prompt: 'A patient with longstanding rheumatoid arthritis develops sudden loss of thumb IP flexion. Imaging shows a sharp scaphoid-related prominence adjacent to the flexor pollicis longus. What is the likely lesion?',
      options: ['Vaughn-Jackson syndrome', 'Mannerfelt lesion', 'Posterior interosseous nerve palsy', 'Sagittal-band rupture', 'Trigger thumb from isolated A1 pulley stenosis'],
      correctIndex: 1,
      answer: 'This is a Mannerfelt lesion, caused by attritional rupture of the flexor pollicis longus.',
      explanation: 'The FPL can rupture where it rubs against a sharp scaphoid-related bony edge. Reconstruction must also remove or protect the attritional prominence.',
      sourceTopic: 'Flexor tendon rupture',
      weakPointTags: ['Mannerfelt lesion', 'FPL rupture'],
      difficulty: 'core',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q11',
      type: 'single-best-answer',
      prompt: 'A patient develops sequential extensor tendon rupture beginning in the little finger and progressing towards the index finger at the wrist. What is this pattern called?',
      options: ['Mannerfelt lesion', 'Vaughn-Jackson syndrome', 'Lumbrical-plus deformity', 'Quadriga effect', 'Wartenberg syndrome'],
      correctIndex: 1,
      answer: 'This is Vaughn-Jackson syndrome.',
      explanation: 'Vaughn-Jackson syndrome is sequential attritional rupture of the extensor tendons, typically beginning with the little finger and progressing from ulnar to radial. The distal-ulna and tenosynovitis-related friction must be treated.',
      sourceTopic: 'Extensor tendon rupture',
      weakPointTags: ['Vaughn-Jackson syndrome', 'extensor rupture'],
      difficulty: 'core',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q12',
      type: 'single-best-answer',
      prompt: 'A patient with rheumatoid arthritis has triggering caused by focal tenosynovitis along the flexor sheath. Which operative principle is most appropriate?',
      options: ['Routine isolated A1 pulley release', 'Flexor-sheath exposure and synovectomy while preserving the pulley when possible', 'Primary MCP arthrodesis', 'Extensor tendon transfer', 'Excision of the A2 pulley'],
      correctIndex: 1,
      answer: 'Flexor-sheath exposure and synovectomy are preferred, while routine A1 pulley division should be avoided where possible.',
      explanation: 'The inflammatory nodule or tenosynovitis may lie anywhere along the sheath. Dividing the A1 pulley can worsen ulnar deviation by changing the flexor tendon line of pull.',
      sourceTopic: 'Rheumatoid trigger digit',
      weakPointTags: ['trigger digit', 'A1 pulley'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q13',
      type: 'single-best-answer',
      prompt: 'A patient with rheumatoid arthritis has median nerve compression caused by bulky flexor tenosynovitis within the carpal tunnel. Which procedure best addresses the underlying pathology?',
      options: ['Limited-incision carpal tunnel release alone', 'Extended carpal tunnel release with flexor tenosynovectomy', 'Guyon canal release', 'Pronator teres release alone', 'MCP joint arthroplasty'],
      correctIndex: 1,
      answer: 'An extended carpal tunnel release with flexor tenosynovectomy addresses the compression and its underlying cause.',
      explanation: 'Inflamed hypertrophic synovium occupies space within the carpal tunnel. A limited release alone may leave the pathological tenosynovium untreated.',
      sourceTopic: 'Carpal tunnel syndrome',
      weakPointTags: ['rheumatoid carpal tunnel', 'tenosynovectomy'],
      difficulty: 'core',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q14',
      type: 'single-best-answer',
      prompt: 'A patient has painful, progressive rheumatoid hand deformity despite appropriate medical and conservative treatment. Which outcome is the most predictable after surgery?',
      options: ['Complete restoration of normal anatomy', 'Pain relief', 'Guaranteed improvement in grip strength', 'Permanent prevention of disease progression', 'Improved appearance without functional trade-off'],
      correctIndex: 1,
      answer: 'Pain relief is the most predictable outcome of surgery.',
      explanation: 'Function may improve, but the result is less predictable and depends on joint damage, tendon balance, systemic disease and rehabilitation. Surgery cannot guarantee normal anatomy or stop systemic disease progression.',
      sourceTopic: 'Surgical indications',
      weakPointTags: ['surgical indications', 'outcome counselling'],
      difficulty: 'foundational',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q15',
      type: 'single-best-answer',
      prompt: 'A patient has MCP ulnar drift with preserved articular cartilage and a correctable extensor tendon subluxation. Which strategy is most appropriate?',
      options: ['Immediate MCP silicone arthroplasty in every digit', 'Soft-tissue balancing and extensor tendon centralisation without routine joint replacement', 'Total wrist arthrodesis', 'Index PIP arthrodesis', 'Excision of all radial collateral ligaments'],
      correctIndex: 1,
      answer: 'Soft-tissue balancing and extensor tendon centralisation can correct the deforming forces while preserving the joint.',
      explanation: 'When cartilage is preserved, intrinsic release, cross-intrinsic transfer, sagittal-band balancing and radial collateral support may be used. Joint replacement is not mandatory.',
      sourceTopic: 'MCP reconstruction',
      weakPointTags: ['MCP reconstruction', 'soft-tissue balancing'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q16',
      type: 'single-best-answer',
      prompt: 'Why is arthroplasty generally avoided for an advanced rheumatoid index PIP joint?',
      options: ['The index PIP joint is rarely affected', 'Key-pinch loading and poor soft-tissue support make replacement unstable', 'The index finger does not contribute to pinch', 'Arthrodesis cannot relieve pain', 'Silicone implants cannot be used in any rheumatoid joint'],
      correctIndex: 1,
      answer: 'Key-pinch loading and inadequate soft-tissue support make index PIP replacement unreliable.',
      explanation: 'The index PIP joint experiences substantial lateral force during key pinch. Arthrodesis provides a more predictable stable post, although it sacrifices motion.',
      sourceTopic: 'PIP joint reconstruction',
      weakPointTags: ['index PIP', 'arthrodesis versus arthroplasty'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q17',
      type: 'single-best-answer',
      prompt: 'A patient has painful long-finger PIP arthritis with poor soft-tissue support but useful remaining motion. Which statement best describes the trade-off between arthrodesis and silicone arthroplasty?',
      options: ['Arthroplasty is always more predictable and has fewer complications', 'Arthrodesis preserves motion better than arthroplasty', 'Arthrodesis is generally more predictable but sacrifices motion; arthroplasty preserves motion with greater complication risk', 'Neither procedure can relieve pain', 'Pyrocarbon replacement is the preferred option in all rheumatoid PIP joints'],
      correctIndex: 2,
      answer: 'Arthrodesis is generally more predictable but sacrifices motion; arthroplasty preserves motion with greater complication risk.',
      explanation: 'The choice depends on the digit, loading, bone stock, soft-tissue stability, patient priorities and willingness to accept revision risk.',
      sourceTopic: 'PIP joint reconstruction',
      weakPointTags: ['PIP arthroplasty', 'arthrodesis'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q18',
      type: 'single-best-answer',
      prompt: 'Before general anaesthesia for rheumatoid hand reconstruction, which combination of findings requires particular airway and cervical-spine attention?',
      options: ['Carpal tunnel syndrome and trigger finger', 'TMJ restriction, cricoarytenoid involvement and atlantoaxial instability', 'DIP osteophytes and Heberden nodes', 'Isolated MCP ulnar drift', 'A positive anti-CCP result alone'],
      correctIndex: 1,
      answer: 'TMJ restriction, cricoarytenoid involvement and atlantoaxial instability require particular attention.',
      explanation: 'These manifestations can make airway access and intubation difficult or unsafe. Preoperative assessment should be tailored to symptoms, examination and the planned anaesthetic.',
      sourceTopic: 'Preoperative assessment',
      weakPointTags: ['rheumatoid anaesthesia', 'atlantoaxial instability'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q19',
      type: 'single-best-answer',
      prompt: 'A patient taking a biologic DMARD is scheduled for elective MCP reconstruction. What is the safest perioperative medication approach?',
      options: ['Stop every antirheumatic drug for one month', 'Continue every biologic without review', 'Agree a drug-specific plan with the rheumatologist, balancing infection risk against flare risk', 'Replace the biologic with high-dose systemic steroids without consultation', 'Delay surgery until all medication has been stopped for six months'],
      correctIndex: 2,
      answer: 'Agree a drug-specific plan with the rheumatologist, balancing infection risk against flare risk.',
      explanation: 'The appropriate interruption depends on the agent, its half-life, disease activity and the operation. Stopping treatment can provoke a flare that compromises recovery and rehabilitation.',
      sourceTopic: 'Perioperative medication management',
      weakPointTags: ['DMARDs', 'perioperative planning'],
      difficulty: 'advanced',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    },
    {
      id: 'ra-hand-q20',
      type: 'single-best-answer',
      prompt: 'A patient has painful radiocarpal disease with preserved midcarpal joint surfaces. Which motion-preserving salvage option may be considered?',
      options: ['Total wrist arthrodesis', 'Radioscapholunate arthrodesis', 'Isolated MCP arthroplasty', 'PIP joint fusion', 'Darrach procedure alone'],
      correctIndex: 1,
      answer: 'Radioscapholunate arthrodesis may be considered when the midcarpal joint surfaces are preserved.',
      explanation: 'A limited radiocarpal fusion can preserve motion through a healthy midcarpal joint. It is unsuitable when the midcarpus is also degenerative.',
      sourceTopic: 'Wrist salvage',
      weakPointTags: ['wrist arthrodesis', 'rheumatoid wrist'],
      difficulty: 'board',
      reviewStatus: 'content-inspected',
      sourceId: 'essentials-2022-ch98'
    }
  ],
  version: '1.0.0',
  lastReviewed: '2026-12-03'
};
