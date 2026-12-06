export type BossExamQuestion = {
  topic: string;
  title: string;
  question: string;
  options: string[];
  correct: number;
  feedback: string;
  source: string;
};

export type BossExamDefinition = {
  id: string;
  name: string;
  emoji: string;
  topics: string[];
  questions: BossExamQuestion[];
};

/**
 * First registry-backed pilot. Question wording and source labels are retained
 * from the existing BreastBossExam component; this is a structural migration,
 * not a new clinical-content review.
 */
export const breastBossExamPilot: BossExamDefinition = {
  id: 'boss-breast',
  name: 'Breast',
  emoji: '🫶',
  topics: [
    'Preoperative assessment',
    'Red flags',
    'Reduction planning',
    'NAC safety',
    'Radiated breast',
    'Tubular deformity',
    'Gynecomastia',
    'Complication management',
  ],
  questions: [
    { topic: 'Breast reduction and mastopexy', title: 'Preoperative assessment', question: 'A patient requests reduction mammoplasty. What should your assessment include?', options: ['Only breast volume', 'Symptoms, goals, medical and breast history, examination, measurements, photographs, risk factors and screening status', 'Choose the pedicle before examination', 'Promise a specific cup size'], correct: 1, feedback: 'Clarify symptoms and expectations; assess breast shape, skin, nipple position, asymmetry, measurements, comorbidities, smoking, medications, and appropriate breast screening.', source: 'Core breast surgery principles' },
    { topic: 'Breast assessment', title: 'Red flags', question: 'A 24-year-old presents with unilateral breast enlargement and a palpable eccentric mass. What is the appropriate approach?', options: ['Proceed with cosmetic excision', 'Focused history and examination, investigate the mass appropriately and exclude pathology before elective surgery', 'Assume benign gynecomastia', 'Treat with liposuction alone'], correct: 1, feedback: 'A unilateral eccentric mass, hard lesion, nipple changes or nodes are red flags. Investigate rather than treating as routine aesthetic enlargement.', source: 'Core clinical assessment' },
    { topic: 'Breast reduction and mastopexy', title: 'Reduction planning', question: 'Which factors guide choice of reduction technique and pedicle?', options: ['Surgeon preference alone', 'Breast dimensions, degree of ptosis, skin envelope, nipple-areola position, tissue resection and perfusion considerations', 'Cup size alone', 'Patient age alone'], correct: 1, feedback: 'Technique is individualised. Consider anatomy, planned resection, nipple transposition, vascularity, scars, sensation and patient priorities.', source: 'Core reduction mammoplasty principles' },
    { topic: 'Breast reduction and mastopexy', title: 'NAC safety', question: 'During a large reduction, what is the key principle for nipple-areola complex safety?', options: ['Maximise transposition distance regardless of pedicle', 'Preserve a reliable blood supply and assess viability; consider free nipple graft when indicated by risk and plan', 'Remove the NAC routinely', 'Close under tension'], correct: 1, feedback: 'Protect perfusion, avoid pedicle kinking or excessive tension, and recognise when a free nipple graft may be appropriate. Discuss its trade-offs.', source: 'Core operative safety principles' },
    { topic: 'Breast reconstruction', title: 'Radiated breast', question: 'A patient has a previously irradiated chest and wants breast reconstruction. Which principle is important?', options: ['Implants are always preferred', 'Radiation increases tissue risk; discuss implant and autologous options and individualise based on tissue quality, goals and risks', 'Radiation has no effect on reconstruction', 'Never offer reconstruction'], correct: 1, feedback: 'Radiation can compromise soft tissue and increase implant-related complications. Autologous tissue may be advantageous in selected patients; shared decision-making is essential.', source: 'Core reconstructive principles' },
    { topic: 'Congenital breast deformities', title: 'Tubular deformity', question: 'A tubular breast has a constricted base, lower-pole deficiency and areolar herniation. What is the operative concept?', options: ['Implant alone always corrects all components', 'Release constriction, reshape/redistribute gland, address areola and asymmetry, and add volume if needed', 'Only reduce the areola', 'Only perform mastopexy'], correct: 1, feedback: 'Treat the constricted base and glandular shape, correct areolar herniation, address asymmetry, and decide on volume augmentation individually.', source: 'Core aesthetic breast principles' },
    { topic: 'Gynecomastia', title: 'Gynecomastia', question: 'A male patient has persistent breast enlargement. What is the initial approach?', options: ['Immediate excision in all patients', 'History (medications, endocrine/systemic causes), examination and selective investigations; then classify tissue and plan treatment', 'Liposuction without examination', 'Ignore unilateral symptoms'], correct: 1, feedback: 'Assess onset, pain, drugs, systemic/endocrine causes and red flags. Determine glandular versus fatty components and severity; treatment depends on cause and anatomy.', source: 'Core gynecomastia assessment' },
    { topic: 'Breast reduction and mastopexy', title: 'Complication management', question: 'Post-reduction, the NAC appears dusky and congested. What is your immediate response?', options: ['Ignore and discharge', 'Urgently assess perfusion, remove constricting dressings, relieve tension if appropriate and evaluate for operative intervention', 'Apply tight compression', 'Wait a week'], correct: 1, feedback: 'Recognise threatened NAC perfusion early. Check for compression, tension, hematoma or pedicle compromise and act promptly; document and reassess.', source: 'Core postoperative safety' },
  ],
};
