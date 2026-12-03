import type { PlasticSurgeryLesson } from './lessonSchema';

export const tendonTransfersLesson: PlasticSurgeryLesson = {
  id: 'tendon-transfers',
  topic: 'Tendon transfers',
  world: 'Hand & Upper Extremity',
  summary: 'A practical framework for restoring lost hand function through tendon transfer: donor selection, timing, preoperative readiness, nerve-palsy patterns, operative planning, rehabilitation and complications.',
  objectives: [
    'Explain the purpose of tendon transfer and distinguish restoration of function from restoration of movement alone.',
    'Apply the donor-selection principles of single function, adequate power, expendability, excursion, line of pull and synergy.',
    'Identify indications, contraindications and prerequisites for immediate or delayed tendon transfer.',
    'Plan tendon transfers for median, ulnar and radial nerve palsy according to the specific functional deficit.',
    'Select appropriate donors for thumb opposition, key pinch, claw correction, wrist extension, finger extension and thumb extension.',
    'Describe postoperative protection, retraining, complications and realistic outcome counselling.',
  ],
  prerequisites: ['Hand anatomy and biomechanics', 'Basic hand examination', 'Flexor tendon injuries', 'Extensor tendon injuries', 'Peripheral nerve reconstruction'],
  tags: ['tendon transfer', 'SPEEPS', 'median nerve palsy', 'ulnar nerve palsy', 'radial nerve palsy', 'opponensplasty', 'claw hand', 'Brand transfer', 'Boyes transfer', 'EIP to EPL', 'rehabilitation'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 58,
  uemsCompetencies: [
    'INTERMEDIATE knowledge: principles of tendon transfer and tendon biomechanics',
    'ADVANCED clinical skill: assess complex tendon loss and nerve palsy and plan individualised tendon transfers',
    'INTERMEDIATE technical procedure: tendon transfer (EIP to EPL)',
    'ADVANCED technical procedures: radial nerve set, opponensplasty, intrinsic replacement for claw hand and adductorplasty for key pinch',
  ],
  sourceReviewStatus: 'reviewed',
  sources: [
    { sourceId: 'essentials-2022-ch82', title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)', chapter: 'Chapter 82: Tendon Transfers', pageRange: '1153–1162', mappingVerified: true, contentInspected: true },
    { sourceId: 'essentials-qa-2023-ch82', title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)', chapter: 'Chapter 82: Tendon Transfers', pageRange: '728–734', mappingVerified: true, contentInspected: true },
    { sourceId: 'uems-2024-hand-tendon', title: 'UEMS European Training Requirements for PRAS, Version 2/2024', chapter: 'Hand Surgery — Tendon and Tendon-related Disorders', pageRange: '90–91', mappingVerified: true, contentInspected: true },
  ],
  sections: [
    {
      id: 'purpose-and-definition', title: 'Purpose and definition', kind: 'text', estimatedMinutes: 2,
      content: 'A tendon transfer partially or completely detaches the insertion of a functioning tendon–muscle unit and reattaches it to a nonfunctioning unit. The aim is to restore a lost function, not simply to create movement. The operation is a functional substitution: a healthy motor is redirected to perform a task that the original motor can no longer perform.',
      bullets: ['Identify the exact functional deficit before choosing a donor.', 'A transfer cannot create passive movement that the joint does not already have.', 'Each transfer should ideally restore one function.'],
      checkpoint: { question: 'What is the principal aim of tendon transfer?', expectedAnswer: 'To restore a specific lost function, not merely to produce movement.', explanation: 'The source distinguishes functional restoration from movement alone.' }
    },
    {
      id: 'readiness-four-prerequisites', title: 'Four prerequisites before transfer', kind: 'key-points', estimatedMinutes: 3,
      content: 'Four conditions must be addressed before a tendon transfer: supple joints, stable soft-tissue coverage, an appropriate expendable donor tendon and control of the underlying medical disease. The joints must have enough passive range to support the intended function. The tendon must glide through healthy, noninflamed tissue. The donor must be available without sacrificing a critical remaining action.',
      bullets: ['Correct joint contractures and restore passive range first.', 'Allow scars and soft-tissue coverage to become stable and pliable.', 'Confirm that a suitable donor exists and that the donor deficit is acceptable.', 'Control active systemic disease, such as rheumatoid synovitis, before reconstruction.'],
      checkpoint: { question: 'Should a tendon transfer be used to correct a fixed joint contracture?', expectedAnswer: 'No. Restore passive joint mobility before tendon transfer.', explanation: 'Postoperative active range cannot exceed the passive range available before surgery.' }
    },
    {
      id: 'donor-principles', title: 'Donor selection: SPEEPS', kind: 'comparison', estimatedMinutes: 4,
      content: 'The Q&A Companion summarises six donor principles as SPEEPS: Single function, Power, Expendable, Excursion, Pull and Synergistic action. A donor should ideally have MRC grade V power; grade IV may be adequate. Its excursion should be similar to the recipient, its line of pull should reproduce the desired vector, and its original action must be expendable. A donor and recipient that normally work together are easier to retrain.',
      table: {
        headers: ['Principle', 'Clinical meaning'],
        rows: [
          ['Single function', 'One transferred tendon should restore one function'],
          ['Power', 'Adequate donor strength; ideally MRC V, sometimes IV'],
          ['Expendable', 'Do not sacrifice a critical remaining action'],
          ['Excursion', 'Match the excursion required by the recipient'],
          ['Pull', 'Reproduce the recipient vector and avoid unnecessary pulleys'],
          ['Synergy', 'Prefer muscle actions that naturally work together']
        ]
      },
      checkpoint: { question: 'What does the final S in SPEEPS represent?', expectedAnswer: 'Synergy between the donor and recipient actions.', explanation: 'Synergistic actions make motor retraining easier.' }
    },
    {
      id: 'excursion-and-power', title: 'Excursion, power and the line of pull', kind: 'anatomy', estimatedMinutes: 3,
      content: 'The transferred unit should provide an excursion and force comparable to the function being replaced. The source lists relative excursion values for common muscle–tendon units and describes a practical 3–5–7 rule: approximately 3.3 cm at wrist level, 5 cm at the MCP level and 7 cm at the fingertips. These are guides rather than substitutes for assessing the actual donor and recipient. A tendon may be rerouted to reproduce the required vector.',
      bullets: ['Do not choose a donor solely because it is anatomically nearby.', 'Consider muscle power, excursion and moment arm together.', 'A poor vector can make an otherwise strong donor ineffective.', 'Preserve at least one functioning wrist flexor and one functioning wrist extensor.'],
      checkpoint: { question: 'What does the 3–5–7 rule describe?', expectedAnswer: 'Approximate tendon excursion requirements at wrist, MCP and fingertip levels.', explanation: 'The source gives approximately 3.3 cm, 5 cm and 7 cm, respectively.' }
    },
    {
      id: 'synergy-and-retraining', title: 'Synergy and motor retraining', kind: 'clinical-application', estimatedMinutes: 2,
      content: 'Two groups of tendon actions tend to work together. The source groups supination, wrist flexion, finger extension and adduction together; and pronation, wrist extension, finger flexion and abduction together. Transfers within a synergistic group are easier to retrain. Rehabilitation must teach the patient to activate the donor for its new task.',
      bullets: ['Explain the new action before surgery.', 'Assess the patient’s motivation and ability to participate in retraining.', 'Do not assume that a technically successful transfer automatically produces a useful learned movement.'],
      checkpoint: { question: 'Why is synergy useful when choosing a donor?', expectedAnswer: 'The patient can more easily retrain a donor whose original action naturally works with the new action.', explanation: 'Synergistic muscle groups tend to act together.' }
    },
    {
      id: 'indications', title: 'Indications', kind: 'key-points', estimatedMinutes: 3,
      content: 'Nerve injury is the most common indication. Transfer may be considered when nerve repair or grafting is impossible, has failed, or when reinnervation is expected to take so long that motor endplate fibrosis may occur. Tendon injury is an indication when repair or grafting is not possible because of scarring or adhesions, or has failed. Other indications include combined nerve and tendon injury, an unrepairable muscle-belly injury, selected spastic imbalance and controlled medical disease with tendon rupture or paralysis.',
      bullets: ['Nerve injury: irreparable, failed reconstruction, delayed presentation or prolonged reinnervation distance.', 'Tendon injury: irreparable or failed repair/graft with an unsuitable tendon bed.', 'Spasticity: selected stable imbalance; results are less predictable in cerebral palsy.', 'Medical disease: examples include controlled leprosy, stable post-polio weakness and rheumatoid tendon rupture after the cause is addressed.'],
      checkpoint: { question: 'What is the most common indication for tendon transfer?', expectedAnswer: 'Nerve injury.', explanation: 'The chapter identifies nerve injury as the most common indication.' }
    },
    {
      id: 'contraindications', title: 'Contraindications and reasons to defer', kind: 'pitfall', estimatedMinutes: 3,
      content: 'Do not proceed while joints are stiff or contracted, the wound bed is inflamed, no appropriate donor is available, or there is no meaningful functional deficit. Uncontrolled systemic disease should be treated first. Fluctuating or athetoid movement makes the result unpredictable. Poor motivation or unreliable participation in postoperative therapy is a major concern. Advanced age is a relative contraindication because retraining may be more difficult.',
      bullets: ['A stiff joint is not corrected by transferring a tendon.', 'Active infection or inflammation increases the risk of adhesions.', 'Fluctuating spasticity is a major warning against unpredictable transfer.', 'Check that the patient’s functional problem justifies the donor-site trade-off.'],
      checkpoint: { question: 'Which movement disorder makes tendon transfer particularly unpredictable?', expectedAnswer: 'Fluctuating spasticity or athetoid movement.', explanation: 'The functional deficit and available movement vary, making the result unreliable.' }
    },
    {
      id: 'preoperative-assessment', title: 'Preoperative assessment', kind: 'text', estimatedMinutes: 3,
      content: 'Take a focused history of injury timing and level, previous nerve or tendon procedures, recovery, prior therapy, specific task limitations and systemic disease. Examine the full neuromuscular pattern, not just the absent action. Record passive and active range, contractures, scar maturity, sensation, skeletal stability and soft-tissue condition. Test each potential donor and assess palmaris longus availability when relevant. Discuss motivation, expectations and the ability to complete hand therapy.',
      bullets: ['Document the functional goal in the patient’s own terms.', 'Map intact and paralysed muscles and test donor strength individually.', 'Assess passive joint range before planning active reconstruction.', 'Review nerve recovery studies and the expected reinnervation timeline.'],
      checkpoint: { question: 'Why must the entire neuromuscular pattern be examined?', expectedAnswer: 'To identify viable donors, avoid sacrificing essential functions and tailor the transfer to the true deficit.', explanation: 'A transfer plan must be based on the full pattern of remaining muscle function.' }
    },
    {
      id: 'timing', title: 'Immediate versus delayed transfer', kind: 'comparison', estimatedMinutes: 4,
      content: 'Immediate transfer may be appropriate when the prognosis for nerve or muscle recovery is poor, such as major muscle destruction or proximal nerve destruction with a large segmental loss. A PT-to-ECRB transfer may also provide temporary internal wrist support while a high radial nerve injury recovers. Definitive delayed transfer is usually planned after the expected recovery period has passed. The chapter estimates nerve recovery using the distance from injury to muscle in millimetres plus 30 days.',
      table: {
        headers: ['Timing', 'When considered'],
        rows: [
          ['Immediate', 'Poor recovery prognosis or temporary internal splinting while awaiting prolonged recovery'],
          ['Delayed', 'After the expected nerve recovery period, once the limb and soft tissues are ready']
        ]
      },
      bullets: ['Do not declare a distal muscle irrecoverable simply because early clinical movement is absent.', 'Use serial clinical assessment and electrodiagnostic information when appropriate.', 'The expected recovery period depends on distance to the target muscle.'],
      checkpoint: { question: 'What is the source’s simple estimate for expected nerve recovery time?', expectedAnswer: 'Distance from injury to muscle in millimetres plus 30 days.', explanation: 'This is the calculation described in the Janis chapter.' }
    },
    {
      id: 'delayed-transfer-readiness', title: 'Readiness for delayed transfer', kind: 'algorithm', estimatedMinutes: 2,
      content: 'Before delayed transfer, confirm skeletal stability, supple soft-tissue coverage, adequate joint mobility, at least protective sensation and correction of contractures. The expected nerve recovery period should have elapsed or the remaining deficit should otherwise be established. The donor must be healthy and expendable.',
      bullets: ['Stable skeleton.', 'Soft-tissue coverage is supple and stable.', 'Joints are mobile and contractures corrected.', 'Protective sensation is present.', 'Nerve recovery prognosis and donor availability are established.'],
      checkpoint: { question: 'Name two prerequisites beyond donor strength before delayed transfer.', expectedAnswer: 'For example, skeletal stability and supple soft-tissue coverage; joint mobility and protective sensation are also required.', explanation: 'The source lists all of these before delayed transfer.' }
    },
    {
      id: 'alternatives', title: 'Alternatives to tendon transfer', kind: 'comparison', estimatedMinutes: 2,
      content: 'Correct the underlying cause whenever possible. Nerve deficits may be treated with nerve repair, grafting or nerve transfer. Tendon injuries may be treated with primary repair or tendon grafting when the ends and bed are suitable. Free functional muscle transfer is an option for combined or muscle-belly loss. Static or dynamic splinting, tenodesis and arthrodesis may provide useful function when transfer is unsuitable.',
      table: {
        headers: ['Option', 'Role'],
        rows: [
          ['Nerve repair / graft / nerve transfer', 'Restore native motor input when feasible'],
          ['Primary tendon repair / tendon graft', 'Restore the original tendon pathway when suitable'],
          ['Free functional muscle transfer', 'Replace major muscle loss or combined deficits'],
          ['Static / dynamic splint', 'External support or simulated tendon action'],
          ['Tenodesis / arthrodesis', 'Provide a stable functional position when motor reconstruction is unsuitable']
        ]
      },
      checkpoint: { question: 'What is a key advantage of primary tendon repair over tendon transfer when feasible?', expectedAnswer: 'The original muscle and tendon action is restored, so no new motor retraining is required.', explanation: 'The source notes that the original muscles already have the correct power, amplitude and direction of pull.' }
    },
    {
      id: 'median-opposition', title: 'Median nerve palsy: thumb opposition', kind: 'clinical-application', estimatedMinutes: 4,
      content: 'Thumb opposition combines abduction, flexion and pronation. Median nerve palsy may remove this function. Donor options include EIP, ring-finger FDS, palmaris longus with palmar fascia (Camitz) and abductor digiti minimi (Huber). EIP is radial-innervated and can be routed around the ulnar side of the hand. Ring FDS is routed around the FCU but is unavailable in high median nerve injury. Camitz provides a weaker motor action and mainly augments abduction. Huber provides thenar bulk but contributes relatively little pure abduction.',
      bullets: ['All options are directed to the APB insertion on the dorsoradial aspect of the thumb metacarpal head.', 'Check the donor nerve supply and avoid a donor affected by the same injury.', 'The Q&A Companion favours EIP in the described delayed median nerve injury scenario; Huber is more commonly used in children with thumb hypoplasia.'],
      checkpoint: { question: 'Why may EIP be a useful donor for opponensplasty after median nerve injury?', expectedAnswer: 'It is supplied by the radial nerve and is therefore often preserved when median-innervated thenar muscles are denervated.', explanation: 'Donor innervation must be independent of the injured nerve where possible.' }
    },
    {
      id: 'median-flexion', title: 'Median nerve palsy: thumb and finger flexion', kind: 'clinical-application', estimatedMinutes: 3,
      content: 'High median nerve injury may impair FPL function and index FDP function. Delayed FPL rupture may also be unsuitable for grafting when the proximal tendon is densely adherent. The chapter lists BR, ECRL and ring-finger FDS as possible donors to distal FPL, with BR commonly used. For index DIP flexion, BR, ECRL or ring-finger FDS may be used, with ECRL commonly listed. An end-to-side transfer may be considered when native function is expected to recover.',
      bullets: ['Match the donor to the required power and excursion.', 'Consider alternate innervation and donor-site morbidity.', 'Do not sacrifice a tendon that is needed for another essential function.'],
      checkpoint: { question: 'Which donor is most commonly used for FPL reconstruction in the chapter?', expectedAnswer: 'Brachioradialis (BR).', explanation: 'BR is described as commonly used and has minimal donor-site deficit.' }
    },
    {
      id: 'ulnar-key-pinch', title: 'Ulnar nerve palsy: key pinch', kind: 'clinical-application', estimatedMinutes: 3,
      content: 'Loss of adductor pollicis and first dorsal interosseous function impairs thumb adduction and key pinch. The chapter describes ECRB (Smith) and BR (Boyes) routed between the index and middle metacarpals and around the index metacarpal as a pulley. A tendon graft may be needed for length. Long- or ring-finger FDS (Littler) is another option, but it has weaker power and a less favourable vector; ring FDS may be unavailable in high ulnar nerve injury.',
      bullets: ['Insert the transfer at the ulnar base of the thumb proximal phalanx.', 'Assess donor availability and the need for an intercalary graft.', 'Avoid using a donor whose function is already compromised by the ulnar lesion.'],
      checkpoint: { question: 'Where is the insertion for a key-pinch adductorplasty?', expectedAnswer: 'The ulnar base of the thumb proximal phalanx.', explanation: 'This restores the adduction force required for key pinch.' }
    },
    {
      id: 'ulnar-claw-and-bouvier', title: 'Ulnar nerve palsy: claw correction and Bouvier test', kind: 'clinical-application', estimatedMinutes: 4,
      content: 'Intrinsic muscle loss causes MCP hyperextension with PIP and DIP flexion. The choice of insertion depends on the extensor mechanism and the Bouvier test. Block MCP hyperextension and ask the patient to extend the IP joints. If IP extension becomes possible, the test is positive and the extensor mechanism is intact. If IP extension remains impossible, the test is negative. A lateral-band insertion is more anatomical and may suit a negative test, but can add excessive extensor power. Proximal phalanx insertion adds no power to the extensor mechanism.',
      bullets: ['The modified Stiles–Bunnell transfer uses long-finger FDS split into four slips.', 'FDS harvest may weaken grip and can cause PIP hyperextension.', 'FCR, ECRL, ECRB or BR with a tendon graft can provide four slips and may preserve grip better.', 'Consider whether the patient is satisfied with a splint before complex reconstruction.'],
      checkpoint: { question: 'What does a positive Bouvier test indicate?', expectedAnswer: 'When MCP hyperextension is blocked, the patient can actively extend the IP joints; the extensor mechanism is intact.', explanation: 'This guides the insertion choice for claw correction.' }
    },
    {
      id: 'radial-wrist-extension', title: 'Radial nerve palsy: wrist extension', kind: 'clinical-application', estimatedMinutes: 3,
      content: 'Radial nerve palsy may remove wrist extension. Pronator teres is transferred to ECRB. PT is detached at its insertion and routed subcutaneously superficial to brachioradialis. If radial nerve recovery is expected, the transfer may be attached end-to-side to ECRB; if recovery is not expected, the source describes end-to-end attachment to the divided ECRB.',
      bullets: ['PT-to-ECRB restores active wrist extension.', 'The transfer may act as an internal splint while nerve recovery is awaited.', 'Do not confuse a temporary supportive transfer with a decision that nerve recovery is impossible.'],
      checkpoint: { question: 'Which donor is used to restore wrist extension in the radial nerve set?', expectedAnswer: 'Pronator teres to extensor carpi radialis brevis (PT to ECRB).', explanation: 'This is the wrist-extension component in the described radial nerve transfer sets.' }
    },
    {
      id: 'radial-finger-extension', title: 'Radial nerve palsy: finger MCP extension', kind: 'clinical-application', estimatedMinutes: 3,
      content: 'Loss of EDC function prevents active MCP extension. Donors include FCU, FCR or long-finger FDS. FCU is routed around the ulnar border of the wrist; its disadvantage is loss of ulnar deviation with wrist flexion. FCR is routed around the radial border. Long-finger FDS may be used in multiple tendon ruptures associated with rheumatoid arthritis. EDC tendons are divided at the myotendinous junction and woven into the donor.',
      bullets: ['Preserve an adequate wrist flexor and avoid creating a major donor deficit.', 'Consider the functional cost of FCU sacrifice.', 'In rheumatoid attrition rupture, address synovitis and bony prominence as part of the plan.'],
      checkpoint: { question: 'What is a recognised disadvantage of FCU-to-EDC transfer?', expectedAnswer: 'Loss of ulnar deviation with wrist flexion.', explanation: 'The FCU normally contributes to wrist flexion and ulnar deviation.' }
    },
    {
      id: 'radial-thumb-extension', title: 'Radial nerve palsy: thumb extension and abduction', kind: 'clinical-application', estimatedMinutes: 3,
      content: 'Loss of EPL, EPB and APL function impairs thumb extension and abduction. Donors include PL to EPL, ring-finger FDS to EPL, FCR to EPB and APL, and EIP to EPL. EIP-to-EPL is also used for EPL rupture after rheumatoid disease or distal radius fracture. Remove an attritional bony spicule or prominent hardware when present. The EIP route avoids the damaged third extensor compartment in the typical distal radius fracture scenario.',
      bullets: ['PL may be absent in some patients; confirm it clinically.', 'FCR to EPB and APL can provide independent radial abduction.', 'EIP to EPL is a named UEMS intermediate-level procedure.', 'Check index extension and the integrity of the remaining EDC before sacrificing EIP.'],
      checkpoint: { question: 'Which tendon transfer is explicitly listed by UEMS as an intermediate technical procedure?', expectedAnswer: 'EIP to EPL tendon transfer.', explanation: 'UEMS lists tendon transfer (EI–EPL) under INTERMEDIATE procedures.' }
    },
    {
      id: 'radial-combinations', title: 'Radial nerve palsy: transfer combinations', kind: 'comparison', estimatedMinutes: 3,
      content: 'The chapter lists several combinations. Brand uses FCR to EDC, PT to ECRB and PL to EPL. The FCU-transfer set substitutes FCU to EDC. Boyes uses middle FDS to EDC, ring FDS to EIP and EPL, and FCR to APL and EPB. Merle d’Aubigné uses FCU to EPL and EDC, PT to ECRB, and PL to APL and EPB. The best combination depends on available donors and acceptable donor-site loss.',
      table: {
        headers: ['Set', 'Transfers'],
        rows: [
          ['Brand', 'FCR→EDC; PT→ECRB; PL→EPL'],
          ['FCU set', 'FCU→EDC; PT→ECRB; PL→EPL'],
          ['Boyes', 'Middle FDS→EDC; ring FDS→EIP and EPL; FCR→APL and EPB'],
          ['Merle d’Aubigné', 'FCU→EPL and EDC; PT→ECRB; PL→APL and EPB']
        ]
      },
      checkpoint: { question: 'Which donor should generally be preserved when planning a radial nerve transfer set?', expectedAnswer: 'Avoid sacrificing both wrist flexors; preserve adequate wrist flexion and balance.', explanation: 'Using both FCR and FCU can create unacceptable loss of wrist flexion.' }
    },
    {
      id: 'operative-planning', title: 'Operative planning and tensioning', kind: 'algorithm', estimatedMinutes: 3,
      content: 'Plan the transfer around one clearly defined function, an expendable donor, a direct route and a suitable insertion. Avoid inflamed tissue and unnecessary pulleys. Select end-to-side attachment if native recovery is expected and end-to-end if it is not, where the chapter specifies this distinction for PT-to-ECRB. Tension the transfer to reproduce useful resting posture and movement without over-tightening.',
      bullets: ['Confirm donor strength and recipient deficit immediately before transfer.', 'Protect the donor pedicle and avoid twisting or kinking the tendon.', 'Use a secure tendon weave where required; the source describes Pulvertaft weave for tendon transfers.', 'Check the planned movement and resting tension before closure.'],
      checkpoint: { question: 'What is the risk of over-tensioning a transfer?', expectedAnswer: 'It may restrict motion, overload the transfer or contribute to failure; tension must match the intended function.', explanation: 'Tension and moment arm are key determinants of transfer strength and function.' }
    },
    {
      id: 'postoperative-care', title: 'Postoperative care and rehabilitation', kind: 'algorithm', estimatedMinutes: 3,
      content: 'The chapter’s protocol begins with a bulky splint in the operating room, holding the transferred tendon at a no-tension length. At 1–2 weeks, review the wounds and change the splint. At 4 weeks, begin gentle active range of motion in a thermoplastic splint. At 6 weeks, begin muscle retraining. At 8 weeks, start strengthening and wean the splint. Full activity is listed at 12 weeks. Individual protocols must follow the operation and treating hand-therapy team.',
      table: {
        headers: ['Time', 'Source protocol'],
        rows: [
          ['In theatre', 'Bulky splint; transferred tendon at no-tension length'],
          ['1–2 weeks', 'Wound review and splint change'],
          ['4 weeks', 'Gentle active ROM; thermoplastic splint'],
          ['6 weeks', 'Muscle retraining and activation'],
          ['8 weeks', 'Strengthening and splint weaning'],
          ['12 weeks', 'Full activity']
        ]
      },
      checkpoint: { question: 'When does the chapter begin muscle retraining?', expectedAnswer: 'At approximately 6 weeks.', explanation: 'The source protocol starts muscle retraining at 6 weeks.' }
    },
    {
      id: 'complications', title: 'Complications and their management', kind: 'complications', estimatedMinutes: 3,
      content: 'Adhesions are associated with passage through an inflamed tissue bed; management includes hand therapy and tenolysis after inflammation resolves. Transfer rupture is associated with excessive tension or inadequate immobilisation and requires prompt operative repair. Weakness may result from poor donor power, donor injury or atrophy, inadequate tension or a short moment arm. Revision may require resetting tension or moving the insertion farther from the joint axis.',
      bullets: ['Adhesions: therapy; consider tenolysis when inflammation has resolved.', 'Rupture: assess tension and immobilisation; repair promptly.', 'Weakness: reassess donor power, tension and moment arm.', 'Avoid interpreting every poor result as a technical failure; donor selection and rehabilitation matter.'],
      checkpoint: { question: 'What are two common causes of transfer weakness?', expectedAnswer: 'Poor donor power and inadequate tension; inadequate moment arm is another cause.', explanation: 'The chapter lists donor power, tension and moment arm as key factors.' }
    },
    {
      id: 'outcomes-and-counselling', title: 'Outcomes and counselling', kind: 'clinical-pearl', estimatedMinutes: 2,
      content: 'The chapter notes that outcome data are limited and large comparative studies are few. Reported results are generally good or excellent in selected series, but outcomes vary by nerve distribution, procedure, donor choice and rehabilitation. Discuss the possibility of loss of some donor action, altered grip or wrist balance, adhesions, rupture, weakness and the need for retraining. Do not present a series result as a guaranteed individual outcome.',
      bullets: ['Counsel about the trade-off between restored function and donor-site loss.', 'Set a realistic functional goal rather than promising normal strength.', 'Explain the importance of splinting and supervised retraining.'],
      checkpoint: { question: 'Should published series outcomes be presented as a guarantee for an individual patient?', expectedAnswer: 'No. Explain the limitations of the evidence and individual factors that affect outcome.', explanation: 'The source explicitly notes limited comparative outcome data.' }
    },
    {
      id: 'integrated-case-plan', title: 'Integrated clinical planning', kind: 'case', estimatedMinutes: 3,
      content: 'A patient has persistent wrist, finger MCP and thumb extension loss after a high radial nerve injury. First establish the injury level, repair history and expected nerve recovery. Examine passive wrist and finger range, sensation, soft-tissue condition and donor strength. Define the three functional goals separately. Consider PT to ECRB for wrist extension, a suitable wrist flexor or FDS donor for EDC, and PL, FDS or EIP for thumb extension according to donor availability. Preserve an adequate wrist flexor and explain the staged rehabilitation plan.',
      bullets: ['Do not select a named transfer set before examining the available donors.', 'Avoid sacrificing both wrist flexors.', 'Separate temporary internal splinting from definitive reconstruction.', 'Link each donor to one clearly stated functional goal.'],
      checkpoint: { question: 'What is the first step before choosing a radial nerve transfer combination?', expectedAnswer: 'Define the functional deficits and examine the full pattern of remaining donor muscles, joint mobility and nerve recovery.', explanation: 'The plan must be individualised to the deficit and available donors.' }
    },
    {
      id: 'examiner-pitfalls', title: 'Examiner pitfalls and final checklist', kind: 'recall', estimatedMinutes: 2,
      content: 'A safe oral answer should state the functional deficit, the cause and recovery prognosis, the passive joint range, soft-tissue readiness, donor strength and expendability, the intended transfer vector, donor-site trade-offs, timing, rehabilitation and complications. Do not propose transfer through inflamed tissue or across a stiff joint. Do not use a donor affected by the same nerve lesion without confirming recovery. Do not forget to discuss the patient’s motivation and ability to retrain.',
      bullets: ['Function first; donor second.', 'Supple joints and stable soft tissue are mandatory.', 'Apply SPEEPS to every donor.', 'One tendon transfer, one function.', 'Plan therapy before surgery, not after it.'],
      checkpoint: { question: 'Name the six SPEEPS principles without looking.', expectedAnswer: 'Single function, Power, Expendable, Excursion, Pull and Synergy.', explanation: 'This is the donor-selection mnemonic used in the Q&A Companion.' }
    },
  ],
  knowledgeCheck: [
    { id:'tendon-transfer-q01', type:'single-best-answer', difficulty:'foundational', prompt:'What is the primary goal of a tendon transfer?', options:['Increase passive joint range','Restore a specific lost function','Improve tendon vascularity','Replace joint cartilage','Prevent all future contractures'], correctIndex:1, answer:'Restore a specific lost function', explanation:'The transfer redirects a functioning motor to restore a function that has been lost.', sourceTopic:'Purpose and definition', weakPointTags:['principles','functional-goal'] },
    { id:'tendon-transfer-q02', type:'single-best-answer', difficulty:'foundational', prompt:'Which of the following is NOT one of the six SPEEPS donor principles?', options:['Single function','Power','Expendable','Excursion','Vascularity'], correctIndex:4, answer:'Vascularity', explanation:'SPEEPS means Single function, Power, Expendable, Excursion, Pull and Synergy.', sourceTopic:'Donor selection', weakPointTags:['SPEEPS','donor-selection'] },
    { id:'tendon-transfer-q03', type:'single-best-answer', difficulty:'core', prompt:'What is the preferred MRC power of a donor muscle?', options:['Grade II','Grade III','Grade IV or V only','Ideally grade V; grade IV may be adequate','Any grade if the tendon is long'], correctIndex:3, answer:'Ideally grade V; grade IV may be adequate', explanation:'The Q&A Companion states that grade V is ideal and grade IV may be adequate.', sourceTopic:'Donor selection', weakPointTags:['donor-power','MRC'] },
    { id:'tendon-transfer-q04', type:'single-best-answer', difficulty:'foundational', prompt:'Which prerequisite should be corrected before tendon transfer?', options:['A fixed joint contracture','A mature scar','A stable skeleton','An expendable donor','A defined functional deficit'], correctIndex:0, answer:'A fixed joint contracture', explanation:'Passive joint mobility must be restored; transfer cannot create range beyond the preoperative passive range.', sourceTopic:'Prerequisites', weakPointTags:['joint-mobility','contraindications'] },
    { id:'tendon-transfer-q05', type:'single-best-answer', difficulty:'core', prompt:'Which is the most common indication for tendon transfer?', options:['Isolated skin loss','Nerve injury','Acute uncomplicated tendon laceration','Joint instability','Primary bone loss'], correctIndex:1, answer:'Nerve injury', explanation:'The Janis chapter identifies nerve injury as the most common indication.', sourceTopic:'Indications', weakPointTags:['indications'] },
    { id:'tendon-transfer-q06', type:'single-best-answer', difficulty:'core', prompt:'Which clinical state is a major reason to avoid tendon transfer because the result is unpredictable?', options:['Stable post-polio weakness','Controlled leprosy','Fluctuating spasticity','Mature pliable soft-tissue coverage','A supple joint'], correctIndex:2, answer:'Fluctuating spasticity', explanation:'Variable or athetoid movement makes the functional deficit unpredictable.', sourceTopic:'Contraindications', weakPointTags:['contraindications','spasticity'] },
    { id:'tendon-transfer-q07', type:'single-best-answer', difficulty:'core', prompt:'According to the Janis chapter, how is expected nerve recovery time estimated?', options:['Distance in centimetres plus 7 days','Distance in millimetres plus 30 days','Distance in millimetres multiplied by 30','A fixed 6-week period','A fixed 12-month period'], correctIndex:1, answer:'Distance in millimetres plus 30 days', explanation:'The source describes measuring injury-to-muscle distance in millimetres and adding 30 days.', sourceTopic:'Timing', weakPointTags:['timing','nerve-recovery'] },
    { id:'tendon-transfer-q08', type:'single-best-answer', difficulty:'core', prompt:'Which is a prerequisite for delayed tendon transfer?', options:['Active wound-bed inflammation','Uncorrected contracture','Protective sensation','Unstable skeleton','A scarred, adherent tendon bed'], correctIndex:2, answer:'Protective sensation', explanation:'The source lists adequate, at least protective, sensation among the requirements.', sourceTopic:'Delayed transfer readiness', weakPointTags:['preoperative-readiness'] },
    { id:'tendon-transfer-q09', type:'single-best-answer', difficulty:'core', prompt:'Which donor is radial-nerve innervated and may be used for thumb opposition after median nerve palsy?', options:['Ring-finger FDS','Abductor digiti minimi','EIP','Palmaris longus','Flexor carpi ulnaris'], correctIndex:2, answer:'EIP', explanation:'EIP is radial-innervated and is often available after median nerve injury.', sourceTopic:'Median nerve palsy', weakPointTags:['opponensplasty','median-nerve'] },
    { id:'tendon-transfer-q10', type:'single-best-answer', difficulty:'core', prompt:'Which tendon is commonly used as the donor for reconstruction of FPL function in the Janis chapter?', options:['Brachioradialis','Abductor digiti minimi','Extensor digiti minimi','Palmaris longus','Pronator quadratus'], correctIndex:0, answer:'Brachioradialis', explanation:'BR is commonly used for distal FPL reconstruction and has minimal donor-site deficit.', sourceTopic:'Median nerve palsy', weakPointTags:['FPL','donor-selection'] },
    { id:'tendon-transfer-q11', type:'single-best-answer', difficulty:'core', prompt:'Where should a tendon for key-pinch adductorplasty be inserted?', options:['Radial base of thumb distal phalanx','Ulnar base of thumb proximal phalanx','Dorsal index extensor hood','Base of the fifth metacarpal','Distal phalanx of the index finger'], correctIndex:1, answer:'Ulnar base of thumb proximal phalanx', explanation:'The source places the insertion at the ulnar base of the thumb proximal phalanx.', sourceTopic:'Ulnar nerve palsy', weakPointTags:['key-pinch','adductorplasty'] },
    { id:'tendon-transfer-q12', type:'single-best-answer', difficulty:'core', prompt:'During the Bouvier test, what does a positive result mean?', options:['IP extension remains impossible after blocking MCP hyperextension','IP extension becomes possible when MCP hyperextension is blocked','The PIP joint is fixed','The FDP is intact','The lumbricals are functioning normally'], correctIndex:1, answer:'IP extension becomes possible when MCP hyperextension is blocked', explanation:'A positive test suggests that the extensor mechanism is intact.', sourceTopic:'Ulnar claw', weakPointTags:['Bouvier-test','claw-hand'] },
    { id:'tendon-transfer-q13', type:'single-best-answer', difficulty:'core', prompt:'Which transfer is used to restore wrist extension in radial nerve palsy?', options:['FCR to EDC','PT to ECRB','PL to EPL','EIP to EPL','BR to FPL'], correctIndex:1, answer:'PT to ECRB', explanation:'Pronator teres is transferred to extensor carpi radialis brevis.', sourceTopic:'Radial nerve palsy', weakPointTags:['radial-nerve','wrist-extension'] },
    { id:'tendon-transfer-q14', type:'single-best-answer', difficulty:'core', prompt:'What is a recognised disadvantage of FCU to EDC transfer?', options:['Loss of thumb opposition','Loss of ulnar deviation with wrist flexion','Loss of index DIP flexion','Loss of pronation','Loss of elbow flexion'], correctIndex:1, answer:'Loss of ulnar deviation with wrist flexion', explanation:'FCU normally contributes to wrist flexion and ulnar deviation.', sourceTopic:'Radial nerve palsy', weakPointTags:['donor-morbidity','FCU'] },
    { id:'tendon-transfer-q15', type:'single-best-answer', difficulty:'core', prompt:'Which tendon transfer is listed by UEMS as an intermediate technical procedure?', options:['PT to ECRB','EIP to EPL','FCU to EDC','FDS to lateral bands','BR to FPL'], correctIndex:1, answer:'EIP to EPL', explanation:'UEMS specifically lists tendon transfer (EI–EPL) under INTERMEDIATE procedures.', sourceTopic:'UEMS competency', weakPointTags:['UEMS','EIP-EPL'] },
    { id:'tendon-transfer-q16', type:'single-best-answer', difficulty:'advanced', prompt:'When PT to ECRB is performed and radial nerve recovery is expected, which attachment is described in the source?', options:['End-to-end into divided ECRB','End-to-side into ECRB','Pulvertaft weave into FCU','Bone anchor to the radius','Tenodesis to the retinaculum'], correctIndex:1, answer:'End-to-side into ECRB', explanation:'The chapter describes end-to-side attachment when recovery is expected and end-to-end when it is not.', sourceTopic:'Radial nerve palsy', weakPointTags:['operative-technique','PT-ECRB'] },
    { id:'tendon-transfer-q17', type:'single-best-answer', difficulty:'advanced', prompt:'At what point does the source postoperative protocol begin muscle retraining?', options:['Immediately after surgery','At 1 week','At 4 weeks','At 6 weeks','At 12 weeks'], correctIndex:3, answer:'At 6 weeks', explanation:'The listed protocol begins muscle retraining at approximately 6 weeks.', sourceTopic:'Rehabilitation', weakPointTags:['rehabilitation','timing'] },
    { id:'tendon-transfer-q18', type:'single-best-answer', difficulty:'advanced', prompt:'Which factor is associated with tendon-transfer adhesions?', options:['A healthy, noninflamed tissue bed','Passage through inflamed tissue','Adequate immobilisation','A supple joint','A synergistic donor'], correctIndex:1, answer:'Passage through inflamed tissue', explanation:'The chapter links adhesions to a tendon passing through an inflamed tissue bed.', sourceTopic:'Complications', weakPointTags:['adhesions','complications'] },
    { id:'tendon-transfer-q19', type:'single-best-answer', difficulty:'advanced', prompt:'A patient with combined median and ulnar nerve palsy has persistent thenar wasting. Which donor is favoured in the Q&A scenario if it remains functional?', options:['Ring-finger FDS','Abductor digiti minimi','EIP','FCU','FPL'], correctIndex:2, answer:'EIP', explanation:'EIP is supplied by the radial nerve and avoids using a donor that may share the injured median or ulnar innervation.', sourceTopic:'Combined nerve palsy', weakPointTags:['combined-palsy','donor-innervation'] },
    { id:'tendon-transfer-q20', type:'single-best-answer', difficulty:'advanced', prompt:'Which situation is most likely to cause failure of a tendon transfer?', options:['A pliable mature soft-tissue envelope','A supple joint with a defined functional deficit','A stiff swan-neck deformity without prior correction of joint stiffness','A stable skeleton and protective sensation','A motivated patient able to attend therapy'], correctIndex:2, answer:'A stiff swan-neck deformity without prior correction of joint stiffness', explanation:'Joint suppleness is essential; the source recommends correcting stiffness before a delayed transfer.', sourceTopic:'Complications and planning', weakPointTags:['joint-stiffness','failure-prevention'] },
  ],
  version: '1.0',
  lastReviewed: '2026-12-03',
};
