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
  {topicId:'congenital-cleft-lip-palate',world:'Congenital',topic:'Cleft lip and palate',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Cleft lip and palate chapter — exact chapter number/title pending TOC verification',mappingStatus:'provisional',mappingNotes:'Do not assert exact chapter numbering until the actual TOC is inspected.',coverageTargets:['embryology','classification','associated-anomalies','multidisciplinary-assessment','timing','primary-repair-principles','complications','long-term-care']},
  {topicId:'congenital-craniosynostosis',world:'Congenital',topic:'Craniosynostosis',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Craniosynostosis chapter — exact chapter number/title pending TOC verification',mappingStatus:'provisional',mappingNotes:'Provisional topic mapping; chapter metadata must be checked against source.',coverageTargets:['suture-anatomy','classification','syndromic-assessment','raised-icp','imaging','timing','operative-principles','complications']},
  {topicId:'trauma-atls-primary-survey',world:'Trauma',topic:'ATLS and primary survey',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Trauma/initial assessment section — exact chapter mapping pending TOC verification',mappingStatus:'provisional',mappingNotes:'Cross-cutting competency; verify whether the Q&A Companion has a dedicated chapter.',coverageTargets:['ABCDE','airway','hemorrhage','c-spine','secondary-survey','documentation','team-priorities','reassessment']},
  {topicId:'burns-assessment-tbsa',world:'Burns',topic:'Burn assessment and TBSA',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Burns chapter — exact chapter number/title pending TOC verification',mappingStatus:'provisional',mappingNotes:'Chapter and question coverage to be verified from source TOC and chapter.',coverageTargets:['depth','TBSA','rule-of-nines','Lund-Browder','special-areas','inhalation-injury','resuscitation','referral']},
  {topicId:'hand-anatomy-examination',world:'Hand Surgery',topic:'Hand anatomy and examination',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Hand examination/anatomy section — exact chapter mapping pending TOC verification',mappingStatus:'provisional',mappingNotes:'Verify exact chapter and question coverage.',coverageTargets:['vascular','sensory','motor','tendon-testing','nerve-testing','documentation','imaging','special-tests']},
  {topicId:'tumours-melanoma',world:'Tumours',topic:'Melanoma',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Melanoma chapter — exact chapter number/title pending TOC verification',mappingStatus:'provisional',mappingNotes:'Verify chapter metadata and source coverage before authoring complete bank.',coverageTargets:['risk-factors','clinical-diagnosis','biopsy','Breslow','staging','margins','sentinel-node','reconstruction','follow-up']},
  {topicId:'reconstruction-ladder',world:'Reconstruction',topic:'Reconstructive ladder',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Reconstructive principles/soft-tissue coverage section — exact mapping pending TOC verification',mappingStatus:'provisional',mappingNotes:'May span multiple chapters; use cross-chapter source mapping once TOC inspected.',coverageTargets:['reconstructive-ladder','reconstructive-elevator','wound-bed','defect-analysis','tissue-matching','donor-morbidity','flap-selection','decision-making']},
  {topicId:'aesthetic-facial-anatomy',world:'Aesthetic',topic:'Facial anatomy',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Facial anatomy/aesthetic face section — exact chapter mapping pending TOC verification',mappingStatus:'provisional',mappingNotes:'Verify facial anatomy content and related aesthetic chapters.',coverageTargets:['facial-nerve','vascular-supply','SMAS','retaining-ligaments','fat-compartments','skin','danger-zones','functional-anatomy']},
  {topicId:'breast-assessment',world:'Breast',topic:'Breast assessment',sourceTitle:'Essentials of Plastic Surgery: Q&A Companion',chapterMapping:'Breast assessment chapter/section — exact chapter mapping pending TOC verification',mappingStatus:'provisional',mappingNotes:'Verify source chapter scope; breast assessment may cross benign, oncologic, reconstructive and aesthetic chapters.',coverageTargets:['history','examination','imaging','malignancy-exclusion','classification','indications','patient-selection','counselling']},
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
