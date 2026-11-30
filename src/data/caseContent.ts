export type CaseSection = { title: string; bullets: string[]; oralAnswer?: string };
export type UniversalCaseContent = {
  id: string;
  sections: CaseSection[];
  examinerQuestions: { question: string; keyPoints: string[] }[];
  sourceNote: string;
};

export const traumaCaseContent: Record<string, UniversalCaseContent> = {
  'trauma-humerus': {
    id: 'trauma-humerus',
    sourceNote: 'Synthesised from the uploaded Plastic Surgery Case Review (radial nerve injury chapter) and Board Review material. Source-specific points are kept separate from general clinical framing.',
    sections: [
      { title: 'Image interpretation', bullets: ['Humeral shaft fracture on radiographs; identify level, pattern, displacement and whether it is open or closed.', 'Clinical finding: wrist drop suggests radial nerve dysfunction. Do not assume the nerve is transected in a closed injury.'] },
      { title: 'Immediate priorities', bullets: ['ABCDE if this is a trauma presentation.', 'Check and document distal perfusion, skin condition, compartment concerns, and all nerve functions before and after manipulation or splinting.', 'Look for an open wound or evidence of penetrating injury. Open injuries with radial nerve dysfunction require exploration because transection must be considered.'] },
      { title: 'Focused examination', bullets: ['Radial nerve: elbow extension where relevant, wrist extension, MCP extension, thumb extension and sensation over the dorsal first web space.', 'Also examine median and ulnar nerves, vascular status, pain, swelling and associated injuries.', 'Record a baseline motor and sensory examination; repeat after reduction or immobilisation.'] },
      { title: 'Investigations', bullets: ['AP and lateral radiographs of the humerus to define fracture level and pattern.', 'For a closed injury, serial clinical examination is central. EMG/NCS may be used if recovery is unclear; the case-review source discusses EMG around 3 months.', 'Investigate additional injuries according to trauma mechanism and examination.'] },
      { title: 'Diagnosis and decision', bullets: ['Closed humeral shaft fracture with radial nerve palsy: commonly observe initially if no indication for exploration.', 'Open injury, penetrating injury, suspected nerve transection, or another clear surgical indication changes the plan toward exploration.', 'The source notes recovery in more than 75% of closed humeral-fracture radial nerve palsies by 3–4 months; immediate exploration is not recommended for routine closed cases.'] },
      { title: 'Management plan', bullets: ['Fracture management: choose appropriate immobilisation or fixation based on fracture pattern, stability, alignment, associated injuries and patient factors.', 'For closed radial nerve palsy: protect the wrist/hand with splinting, maintain passive range of motion, therapy, and serial motor/sensory review.', 'If there is no clinical improvement by about 12 weeks, reassess with electrodiagnostic testing. Fibrillations with motor unit potentials suggest ongoing recovery; fibrillations without motor unit potentials may support operative intervention.', 'Options if nerve recovery fails: exploration, neurolysis when indicated, direct repair or graft, nerve transfer, and/or tendon transfer depending on timing, level, findings and functional goals.'] },
      { title: 'Complications and rehabilitation', bullets: ['Fracture malunion/nonunion, stiffness, shoulder/elbow dysfunction, neuropathic pain and incomplete nerve recovery.', 'Splinting and hand therapy prevent contracture and preserve passive motion while awaiting nerve recovery.', 'After nerve or tendon reconstruction, rehabilitation and motor re-education are essential.'] }
    ],
    examinerQuestions: [
      { question: 'Would you explore the radial nerve immediately in a closed humeral shaft fracture?', keyPoints: ['Usually no, if the injury is closed and there is no separate indication.', 'Observe clinically; spontaneous recovery is common.', 'Escalate if recovery is absent or the pattern suggests nerve discontinuity.'] },
      { question: 'What does EMG show at follow-up?', keyPoints: ['Fibrillation potentials indicate denervation.', 'Motor unit potentials indicate evidence of recovery.', 'Interpret with clinical progress and timing.'] },
      { question: 'What are your reconstructive options for persistent radial palsy?', keyPoints: ['Nerve exploration/repair or graft when appropriate.', 'Nerve transfer in selected cases.', 'Tendon transfer for functional restoration; discuss donor selection and therapy.'] }
    ]
  },
  'trauma-ankle-3c': {
    id: 'trauma-ankle-3c',
    sourceNote: 'Synthesised from uploaded Essentials of Plastic Surgery lower-extremity reconstruction chapter and Plastic Surgery Case Review open lower-extremity wound principles. Confirm local trauma/vascular protocols.',
    sections: [
      { title: 'Image interpretation', bullets: ['High-energy open ankle injury with severe soft-tissue loss and arterial injury.', 'Describe wound location, contamination, exposed bone/tendon/joint, fracture pattern, tissue viability and distal perfusion.'] },
      { title: 'Immediate priorities', bullets: ['ATLS/ABCDE and control life-threatening bleeding.', 'Urgent limb assessment: colour, temperature, capillary refill, pulses/Doppler, motor and sensory function.', 'Activate orthopaedic, vascular and plastic surgery teams early; document time-critical ischaemia and antibiotics/tetanus status.'] },
      { title: 'Investigations', bullets: ['Radiographs of ankle/foot and the full injured segment as indicated.', 'Vascular assessment: Doppler and CTA when it will not delay urgent revascularisation; operative exploration may be appropriate for clear vascular injury.', 'Assess associated injuries and physiological status; labs and cross-match according to severity.'] },
      { title: 'Diagnosis/classification', bullets: ['Gustilo–Anderson type III open fracture with arterial injury requiring repair (IIIC).', 'Classification is finalised after operative debridement; soft-tissue severity and perfusion are major prognostic factors.'] },
      { title: 'Definitive strategy', bullets: ['Urgent, thorough debridement of devitalised skin, muscle and bone; reassess viability and plan serial debridement when uncertain.', 'Restore arterial inflow urgently and coordinate vascular repair with skeletal stabilisation.', 'Stabilise fracture, often with temporary external fixation in the initial damage-control setting; definitive fixation depends on injury and soft-tissue plan.', 'Aim for early definitive, durable coverage once the wound is clean and the patient is stable. Use local/regional or free flap according to defect, zone of injury, vessels, and required tissue.', 'If single-vessel runoff remains, protect the remaining perfusion and plan anastomosis carefully; source material notes end-to-side anastomosis when only one vessel supplies the foot.'] },
      { title: 'Reconstruction goals', bullets: ['Debride to healthy tissue and obtain a clean wound bed.', 'Restore stability, structure, vascularity and function; obliterate dead space; cover vital structures with durable tissue.', 'Plan recipient vessels outside the zone of injury; long pedicle or vein graft may be needed.', 'Discuss limb salvage versus amputation in a multidisciplinary, patient-centred way; injury severity alone should not dictate the decision.'] },
      { title: 'Complications and follow-up', bullets: ['Infection/osteomyelitis, flap failure, vascular compromise, nonunion/malunion, chronic pain and functional loss.', 'Monitor flap, distal perfusion, wound, fixation and infection; coordinate rehabilitation and weight-bearing plan.'] }
    ],
    examinerQuestions: [
      { question: 'What makes this Gustilo IIIC?', keyPoints: ['Open fracture with arterial injury requiring repair, irrespective of soft-tissue coverage requirements.', 'Classification should be confirmed after adequate operative assessment.'] },
      { question: 'What is your sequence?', keyPoints: ['Resuscitation and haemorrhage control.', 'Antibiotics/tetanus and urgent debridement.', 'Vascular restoration and skeletal stabilisation coordinated.', 'Definitive soft-tissue coverage when the wound and patient are ready.'] },
      { question: 'When do you consider amputation?', keyPoints: ['Non-reconstructible vascular injury, overwhelming tissue destruction, severe contamination/infection, failed salvage, unacceptable expected function or patient preference.', 'Use multidisciplinary assessment and shared decision-making; avoid relying on a score alone.'] }
    ]
  }
};
