/** 
 * Source-aligned MCQ bank architecture.
 * Chapter references are provisional until the Q&A Companion TOC/chapter text is inspected.
 * Do not mark source mapping verified based on this provisional catalog.
 */
import type { LessonQuestion } from './lessonSchema';

export type MCQReviewStatus = 'draft' | 'source-mapped' | 'content-inspected' | 'clinically-reviewed' | 'approved';
export type MCQDifficulty = 'foundational' | 'core' | 'advanced' | 'board';
export type MCQQuestionRecord = LessonQuestion & {
  topicId: string;
  sourceId: string;
  sourceChapter: string;
  sourceConcept: string;
  weakPointTags: string[];
  difficulty: MCQDifficulty;
  reviewStatus: MCQReviewStatus;
  reviewer?: string;
  reviewedAt?: string;
};

export type QASourceMapping = {
  topicId: string;
  world: string;
  topic: string;
  sourceTitle: string;
  chapterMapping: string;
  mappingStatus: 'provisional' | 'verified';
  mappingNotes: string;
  coverageTargets: string[];
};

export const qACompanionMappings: QASourceMapping[] = [
  {topicId:'wound-healing',world:'Foundations',topic:'Wound Healing',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 1 Wound Healing (p. 3)',mappingStatus:'verified',mappingNotes:'Chapter mapping verified; chapter content and question coverage inspected. Question bank uses original items mapped to learning concepts; clinical review remains pending.',coverageTargets:['healing-phases','inflammatory-cells','skin-collagen','remodeling','early-wound-collagen','tensile-strength','growth-factors','wound-contraction','epithelialization','healing-types','connective-tissue-disorders','vitamin-support','smoking-cessation','nicotine-effects','chemotherapy-timing','biofilm','abnormal-scarring','keloid-treatment','failure-to-heal','smoking-impact']},

  {topicId:'congenital-cleft-lip-palate',world:'Congenital',topic:'Cleft lip and palate',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapters 29 Cleft Lip (p. 262) and 30 Cleft Palate (p. 271)',mappingStatus:'verified',mappingNotes:'Chapter numbering and titles verified against the Q&A Companion contents file.',coverageTargets:['embryology','classification','associated-anomalies','multidisciplinary-assessment','timing','primary-repair-principles','complications','long-term-care']},
  {topicId:'congenital-craniosynostosis',world:'Congenital',topic:'Craniosynostosis',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 26 Craniosynostosis (p. 241)',mappingStatus:'provisional',mappingNotes:'TOC mapping verified; question concepts still need chapter-level inspection.',coverageTargets:['suture-anatomy','classification','syndromic-assessment','raised-icp','imaging','timing','operative-principles','complications']},
  {topicId:'trauma-atls-primary-survey',world:'Trauma',topic:'ATLS and primary survey',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Cross-cutting trauma assessment; Q&A TOC includes Chapter 34 Facial Soft Tissue Trauma (p. 305), Chapter 35 Facial Skeletal Trauma (p. 312), and Chapter 36 Mandibular Fractures (p. 325); ATLS-specific chapter not identified',mappingStatus:'provisional',mappingNotes:'Cross-cutting competency; verify whether the Q&A Companion has a dedicated chapter.',coverageTargets:['ABCDE','airway','hemorrhage','c-spine','secondary-survey','documentation','team-priorities','reassessment']},
  {topicId:'burns-assessment-tbsa',world:'Burns',topic:'Burn assessment and TBSA',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 21 Burns (p. 199)',mappingStatus:'provisional',mappingNotes:'Chapter and question coverage to be verified from source TOC and chapter.',coverageTargets:['depth','TBSA','rule-of-nines','Lund-Browder','special-areas','inhalation-injury','resuscitation','referral']},
  {topicId:'hand-anatomy-examination',world:'Hand Surgery',topic:'Hand anatomy and examination',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 70 Hand Anatomy and Biomechanics (p. 619) and Chapter 71 Basic Hand Examination (p. 631)',mappingStatus:'provisional',mappingNotes:'TOC mapping verified; chapter question coverage remains to be inspected.',coverageTargets:['vascular','sensory','motor','tendon-testing','nerve-testing','documentation','imaging','special-tests']},
  {topicId:'tumours-melanoma',world:'Tumours',topic:'Melanoma',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 20 Basal Cell Carcinoma, Squamous Cell Carcinoma, and Melanoma (p. 182)',mappingStatus:'provisional',mappingNotes:'TOC mapping verified; chapter question coverage remains to be inspected.',coverageTargets:['risk-factors','clinical-diagnosis','biopsy','Breslow','staging','margins','sentinel-node','reconstruction','follow-up']},
  {topicId:'reconstruction-ladder',world:'Reconstruction',topic:'Reconstructive ladder',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Cross-chapter: Chapter 2 General Management of Complex Wounds (p. 13), Chapter 4 Basics of Flaps (p. 29), Chapter 5 Perforator Flaps (p. 46), Chapter 19 Skin Grafting (p. 175)',mappingStatus:'provisional',mappingNotes:'Cross-chapter TOC mapping verified; individual chapter coverage still pending review.',coverageTargets:['reconstructive-ladder','reconstructive-elevator','wound-bed','defect-analysis','tissue-matching','donor-morbidity','flap-selection','decision-making']},
  {topicId:'aesthetic-facial-anatomy',world:'Aesthetic',topic:'Facial anatomy',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 101 Aesthetic Facial Anatomy (p. 889)',mappingStatus:'provisional',mappingNotes:'TOC mapping verified; question coverage remains to be inspected.',coverageTargets:['facial-nerve','vascular-supply','SMAS','retaining-ligaments','fat-compartments','skin','danger-zones','functional-anatomy']},
  {topicId:'breast-assessment',world:'Breast',topic:'Breast assessment',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Chapter 49 Breast Anatomy and Embryology (p. 447), plus relevant chapters 50–60 on deformities, aesthetic surgery, cancer, and reconstruction',mappingStatus:'provisional',mappingNotes:'Verify source chapter scope; breast assessment may cross benign, oncologic, reconstructive and aesthetic chapters.',coverageTargets:['history','examination','imaging','malignancy-exclusion','classification','indications','patient-selection','counselling']},
];

export const mcqGenerationBlueprint = `Write original PLASTQUEST single-best-answer MCQs using the supplied topic objectives, verified source chapter, and coverage targets. Do not copy, closely paraphrase, or reproduce any copyrighted source question or answer explanation. Create new clinical stems and plausible distractors. Each question must have 4 options, one defensible best answer, an explanation of why it is correct, and brief distractor rationale where clinically useful. Include source concept/topic tags, weak-point tags, difficulty, and review status='draft'. Avoid unsupported facts; flag uncertain claims for source review. Balance factual recall, interpretation, decision-making, complications, and applied clinical reasoning. Do not award XP/mastery before clinical approval.`;

export function questionReviewEligible(q: MCQQuestionRecord): boolean {
  return q.reviewStatus === 'clinically-reviewed' || q.reviewStatus === 'approved';
}
export function questionBankCoverage(mapping: QASourceMapping, bank: MCQQuestionRecord[]) {
  const scoped = bank.filter(q => q.topicId === mapping.topicId);
  const covered = new Set(scoped.map(q => q.sourceConcept));
  const missingTargets = mapping.coverageTargets.filter(t => !covered.has(t));
  return { topicId:mapping.topicId, totalQuestions:scoped.length, reviewedQuestions:scoped.filter(questionReviewEligible).length, approvedQuestions:scoped.filter(q=>q.reviewStatus==='approved').length, targetCount:mapping.coverageTargets.length, coveredTargetCount:mapping.coverageTargets.length-missingTargets.length, coveragePercent:mapping.coverageTargets.length?Math.round((mapping.coverageTargets.length-missingTargets.length)/mapping.coverageTargets.length*100):0, missingTargets, mappingStatus:mapping.mappingStatus };
}
export function buildMCQDraft(input: Omit<MCQQuestionRecord,'reviewStatus'|'previewOnly'>): MCQQuestionRecord {
  return {...input,reviewStatus:'draft',previewOnly:true};
}
