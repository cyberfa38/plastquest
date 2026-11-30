/**
 * Source index for Plastic Surgery Case Review — Oral Board Study Guide (2014).
 * This file records TOC-level case titles only; it is NOT clinical teaching content.
 * Facial-fracture cases 1–5 are intentionally excluded per project decision.
 * Case-specific teaching content must be extracted and source-verified before publication.
 */
export type CaseReview2014Entry = {
  sourceCase: number;
  title: string;
  section: string;
  disposition: 'new' | 'merge' | 'extend';
  existingCaseId?: string;
  plannedCaseId?: string;
  status: 'indexed' | 'content-not-yet-extracted';
};

export const caseReview2014Excluded = [
  { sourceCase: 1, title: 'Zygoma Fractures' },
  { sourceCase: 2, title: 'Mandible Fractures' },
  { sourceCase: 3, title: 'Frontal Sinus Fractures' },
  { sourceCase: 4, title: 'Le Fort Fractures' },
  { sourceCase: 5, title: 'Pediatric Mandible Fractures' },
] as const;

export const caseReview2014Cases: CaseReview2014Entry[] = [
  { sourceCase: 6, title: 'Lip Cancer and Reconstruction', section: 'Face Cancer', disposition: 'new', plannedCaseId: 'case-review-lip-cancer', status: 'indexed' },
  { sourceCase: 7, title: 'Nose Cancer and Reconstruction', section: 'Face Cancer', disposition: 'new', plannedCaseId: 'case-review-nose-cancer', status: 'indexed' },
  { sourceCase: 8, title: 'Eyelid Cancer and Reconstruction', section: 'Face Cancer', disposition: 'new', plannedCaseId: 'case-review-eyelid-cancer', status: 'indexed' },
  { sourceCase: 9, title: 'Ear Cancer and Reconstruction', section: 'Face Cancer', disposition: 'new', plannedCaseId: 'case-review-ear-cancer', status: 'indexed' },
  { sourceCase: 10, title: 'Cheek Cancer and Reconstruction', section: 'Face Cancer', disposition: 'new', plannedCaseId: 'case-review-cheek-cancer', status: 'indexed' },
  { sourceCase: 11, title: 'Unilateral Cleft Lip', section: 'Face Congenital', disposition: 'extend', existingCaseId: 'cleft-lip', status: 'indexed' },
  { sourceCase: 12, title: 'Bilateral Cleft Lip', section: 'Face Congenital', disposition: 'new', plannedCaseId: 'case-review-bilateral-cleft-lip', status: 'indexed' },
  { sourceCase: 13, title: 'Cleft Palate', section: 'Face Congenital', disposition: 'new', plannedCaseId: 'case-review-cleft-palate', status: 'indexed' },
  { sourceCase: 14, title: 'Microtia', section: 'Face Congenital', disposition: 'new', plannedCaseId: 'case-review-microtia', status: 'indexed' },
  { sourceCase: 15, title: 'Aging Face and Neck', section: 'Face Cosmetic', disposition: 'new', plannedCaseId: 'case-review-aging-face-neck', status: 'indexed' },
  { sourceCase: 16, title: 'Aging Upper Face (Brow and Lids)', section: 'Face Cosmetic', disposition: 'extend', existingCaseId: 'blepharoplasty', status: 'indexed' },
  { sourceCase: 17, title: 'Lower Lid Ectropion (Cicatricial)', section: 'Face Cosmetic', disposition: 'new', plannedCaseId: 'case-review-cicatricial-ectropion', status: 'indexed' },
  { sourceCase: 18, title: 'Lower Lid Ectropion (Senile or Paralytic)', section: 'Face Cosmetic', disposition: 'new', plannedCaseId: 'case-review-senile-paralytic-ectropion', status: 'indexed' },
  { sourceCase: 19, title: 'Rhinoplasty', section: 'Face Cosmetic', disposition: 'extend', existingCaseId: 'rhinoplasty', status: 'indexed' },
  { sourceCase: 20, title: 'Facial Paralysis', section: 'Face Cosmetic', disposition: 'extend', existingCaseId: 'facial-palsy', status: 'indexed' },
  { sourceCase: 21, title: 'Open Wound: Upper Third of Leg', section: 'Lower Extremity', disposition: 'extend', existingCaseId: 'trauma-tibia-3c', status: 'indexed' },
  { sourceCase: 22, title: 'Open Wound: Middle Third of Leg', section: 'Lower Extremity', disposition: 'extend', existingCaseId: 'trauma-leg-middle', status: 'indexed' },
  { sourceCase: 23, title: 'Open Wound: Lower Third of Leg', section: 'Lower Extremity', disposition: 'extend', existingCaseId: 'trauma-leg-distal', status: 'indexed' },
  { sourceCase: 24, title: 'Foot and Ankle Reconstruction', section: 'Lower Extremity', disposition: 'extend', existingCaseId: 'trauma-plantar-crush', status: 'indexed' },
  { sourceCase: 25, title: 'Breast Cancer Reconstruction', section: 'Breast', disposition: 'extend', existingCaseId: 'breast-radiation', status: 'indexed' },
  { sourceCase: 26, title: 'Tuberous Breast Deformity', section: 'Breast', disposition: 'extend', existingCaseId: 'breast-tubular', status: 'indexed' },
  { sourceCase: 27, title: 'Breast Augmentation', section: 'Breast', disposition: 'new', plannedCaseId: 'case-review-breast-augmentation', status: 'indexed' },
  { sourceCase: 28, title: 'Mastopexy/Augmentation', section: 'Breast', disposition: 'new', plannedCaseId: 'case-review-mastopexy-augmentation', status: 'indexed' },
  { sourceCase: 29, title: 'Breast Reduction', section: 'Breast', disposition: 'extend', existingCaseId: 'breast-reduction', status: 'indexed' },
  { sourceCase: 30, title: 'Gynecomastia', section: 'Breast', disposition: 'extend', existingCaseId: 'breast-gynecomastia', status: 'indexed' },
  { sourceCase: 31, title: 'Ischial Pressure Sores', section: 'Trunk', disposition: 'new', plannedCaseId: 'case-review-ischial-pressure-sores', status: 'indexed' },
  { sourceCase: 32, title: 'Body Contouring after Massive Weight Loss', section: 'Trunk', disposition: 'extend', existingCaseId: 'massive-weight-loss', status: 'indexed' },
  { sourceCase: 33, title: 'Major Liposuction', section: 'Trunk', disposition: 'new', plannedCaseId: 'case-review-major-liposuction', status: 'indexed' },
  { sourceCase: 34, title: 'Abdominal Wall Defect', section: 'Trunk', disposition: 'new', plannedCaseId: 'case-review-abdominal-wall-defect', status: 'indexed' },
  { sourceCase: 35, title: 'Sternal Wound Infection', section: 'Trunk', disposition: 'new', plannedCaseId: 'case-review-sternal-wound-infection', status: 'indexed' },
  { sourceCase: 36, title: 'Chest Wall Defect', section: 'Trunk', disposition: 'extend', existingCaseId: 'sternum-defect', status: 'indexed' },
  { sourceCase: 37, title: 'Perineal Reconstruction', section: 'Trunk', disposition: 'new', plannedCaseId: 'case-review-perineal-reconstruction', status: 'indexed' },
  { sourceCase: 38, title: 'Abdominoplasty', section: 'Trunk', disposition: 'extend', existingCaseId: 'abdominoplasty-fdl', status: 'indexed' },
  { sourceCase: 39, title: 'Acute Burn Injury', section: 'Burn', disposition: 'extend', existingCaseId: 'burn-escharotomy', status: 'indexed' },
  { sourceCase: 40, title: 'Hand Burn', section: 'Burn', disposition: 'extend', existingCaseId: 'burn-hand-necrosis', status: 'indexed' },
  { sourceCase: 41, title: 'Scalp Burn Reconstruction', section: 'Burn', disposition: 'extend', existingCaseId: 'burn-scalp', status: 'indexed' },
  { sourceCase: 42, title: 'Neck Burn Contracture', section: 'Burn', disposition: 'new', plannedCaseId: 'case-review-neck-burn-contracture', status: 'indexed' },
  { sourceCase: 43, title: 'Flexor Tendon Laceration', section: 'Hand', disposition: 'new', plannedCaseId: 'case-review-flexor-tendon-laceration', status: 'indexed' },
  { sourceCase: 44, title: 'Soft-Tissue Defect of the Hand', section: 'Hand', disposition: 'extend', existingCaseId: 'hand-degloving', status: 'indexed' },
  { sourceCase: 45, title: 'Radial Nerve Injury', section: 'Hand', disposition: 'extend', existingCaseId: 'trauma-humerus', status: 'indexed' },
  { sourceCase: 46, title: 'Dupuytren Contracture', section: 'Hand', disposition: 'new', plannedCaseId: 'case-review-dupuytren', status: 'indexed' },
  { sourceCase: 47, title: 'Syndactyly', section: 'Hand', disposition: 'extend', existingCaseId: 'syndactyly', status: 'indexed' },
  { sourceCase: 48, title: 'Metacarpal and Phalangeal Fractures', section: 'Hand', disposition: 'extend', existingCaseId: 'hand-metacarpal', status: 'indexed' },
  { sourceCase: 49, title: 'Carpal Tunnel Syndrome', section: 'Hand', disposition: 'new', plannedCaseId: 'case-review-carpal-tunnel', status: 'indexed' },
  { sourceCase: 50, title: 'Tendon Transfers', section: 'Hand', disposition: 'new', plannedCaseId: 'case-review-tendon-transfers', status: 'indexed' },
];
