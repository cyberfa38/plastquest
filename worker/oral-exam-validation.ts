export const ORAL_EXAM_RUBRIC_KEYS = [
  "safety_and_prioritisation",
  "clinical_knowledge",
  "investigations_and_diagnosis",
  "management_and_reconstruction",
  "communication_and_structure",
] as const;

export function isValidOralExamFinalReport(value: any, history: Array<{question:string;answer:string}>): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const text = (item: unknown): item is string => typeof item === "string" && item.trim().length > 0;
  const stringArray = (item: unknown): item is string[] =>
    Array.isArray(item) && item.every(entry => typeof entry === "string");
  // The aggregate score is server-derived from the five validated rubric values.
  // Gemini's optional aggregate field must never block or override that calculation.
  if (!text(value.summary) || !text(value.idealOralAnswer)) return false;
  if (!Array.isArray(value.strengths) || !stringArray(value.strengths)) return false;
  if (!Array.isArray(value.criticalOmissions) || !stringArray(value.criticalOmissions)) return false;
  if (!Array.isArray(value.weakPointTags) || !stringArray(value.weakPointTags)) return false;
  if (!value.rubricScores || typeof value.rubricScores !== "object" || Array.isArray(value.rubricScores)) return false;
  if (!ORAL_EXAM_RUBRIC_KEYS.every(key =>
    typeof value.rubricScores[key] === "number" &&
    Number.isFinite(value.rubricScores[key]) &&
    value.rubricScores[key] >= 0 &&
    value.rubricScores[key] <= 10
  )) return false;
  if (!text(value.caseSummary) || !text(value.likelyDiagnosisAndClassification)) return false;
  if (!stringArray(value.prioritizedAssessment) || !stringArray(value.focusedHistoryAndExamination)) return false;
  if (!Array.isArray(value.investigations) || !value.investigations.every((item:any) =>
    item && text(item.test) && text(item.purpose) && text(item.expectedFinding))) return false;
  if (!Array.isArray(value.stepByStepManagement) || !value.stepByStepManagement.every((item:any) =>
    item && text(item.step) && text(item.action) && text(item.rationale))) return false;
  if (!stringArray(value.biologicalOptimization) || !stringArray(value.perioperativePlan) ||
      !stringArray(value.rehabilitationAndFollowUp)) return false;
  if (!Array.isArray(value.complicationsAndMonitoring) || !value.complicationsAndMonitoring.every((item:any) =>
    item && text(item.complication) && text(item.monitoring) && text(item.action))) return false;
  if (!Array.isArray(value.questionReviews) || value.questionReviews.length !== 5 || history.length !== 5) return false;
  return value.questionReviews.every((item:any) =>
    item &&
    text(item.question) &&
    text(item.candidateAnswer) &&
    text(item.idealAnswer) &&
    stringArray(item.missingPoints) &&
    stringArray(item.expectedPoints) &&
    text(item.whyItMatters)
  );
}

function oralQuestionReviewSchema() {
  return { type: "OBJECT", properties: {
    idealAnswer: {type:"STRING"}, missingPoints:{type:"ARRAY",items:{type:"STRING"}},
    expectedPoints:{type:"ARRAY",items:{type:"STRING"}}, whyItMatters:{type:"STRING"}
  }, required:["idealAnswer","missingPoints","expectedPoints","whyItMatters"] };
}

export const ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA = { type:"OBJECT", properties:{
  summary:{type:"STRING"}, strengths:{type:"ARRAY",items:{type:"STRING"}},
  criticalOmissions:{type:"ARRAY",items:{type:"STRING"}}, weakPointTags:{type:"ARRAY",items:{type:"STRING"}},
  rubricScores:{type:"OBJECT",properties:{
    safety_and_prioritisation:{type:"NUMBER"},clinical_knowledge:{type:"NUMBER"},
    investigations_and_diagnosis:{type:"NUMBER"},management_and_reconstruction:{type:"NUMBER"},
    communication_and_structure:{type:"NUMBER"}
  },required:[...ORAL_EXAM_RUBRIC_KEYS]},
  questionReviews:{type:"ARRAY",items:oralQuestionReviewSchema()}
},required:["summary","strengths","criticalOmissions","weakPointTags","rubricScores","questionReviews"]};

export const ORAL_EXAM_FULL_RESPONSE_SCHEMA = { type:"OBJECT", properties:{
  ...ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA.properties,
  caseSummary:{type:"STRING"},prioritizedAssessment:{type:"ARRAY",items:{type:"STRING"}},
  focusedHistoryAndExamination:{type:"ARRAY",items:{type:"STRING"}},
  investigations:{type:"ARRAY",items:{type:"OBJECT",properties:{test:{type:"STRING"},purpose:{type:"STRING"},expectedFinding:{type:"STRING"}},required:["test","purpose","expectedFinding"]}},
  likelyDiagnosisAndClassification:{type:"STRING"},
  stepByStepManagement:{type:"ARRAY",items:{type:"OBJECT",properties:{step:{type:"STRING"},action:{type:"STRING"},rationale:{type:"STRING"}},required:["step","action","rationale"]}},
  biologicalOptimization:{type:"ARRAY",items:{type:"STRING"}},perioperativePlan:{type:"ARRAY",items:{type:"STRING"}},
  complicationsAndMonitoring:{type:"ARRAY",items:{type:"OBJECT",properties:{complication:{type:"STRING"},monitoring:{type:"STRING"},action:{type:"STRING"}},required:["complication","monitoring","action"]}},
  rehabilitationAndFollowUp:{type:"ARRAY",items:{type:"STRING"}},idealOralAnswer:{type:"STRING"},
  questionReviews:{type:"ARRAY",items:{type:"OBJECT",properties:{question:{type:"STRING"},candidateAnswer:{type:"STRING"},idealAnswer:{type:"STRING"},missingPoints:{type:"ARRAY",items:{type:"STRING"}},expectedPoints:{type:"ARRAY",items:{type:"STRING"}},whyItMatters:{type:"STRING"}},required:["question","candidateAnswer","idealAnswer","missingPoints","expectedPoints","whyItMatters"]}}
},required:["summary","strengths","criticalOmissions","weakPointTags","rubricScores","questionReviews","caseSummary","prioritizedAssessment","focusedHistoryAndExamination","investigations","likelyDiagnosisAndClassification","stepByStepManagement","biologicalOptimization","perioperativePlan","complicationsAndMonitoring","rehabilitationAndFollowUp","idealOralAnswer"]};

export function isValidOralExamDynamicReport(value:any, history:Array<{question:string;answer:string}>):boolean {
  const text=(item:unknown):item is string=>typeof item==="string"&&item.trim().length>0;
  const strings=(item:unknown):item is string[]=>Array.isArray(item)&&item.every(entry=>typeof entry==="string");
  if(!value||typeof value!=="object"||Array.isArray(value)||!text(value.summary))return false;
  if(!strings(value.strengths)||!strings(value.criticalOmissions)||!strings(value.weakPointTags))return false;
  if(!value.rubricScores||!ORAL_EXAM_RUBRIC_KEYS.every(key=>typeof value.rubricScores[key]==="number"&&Number.isFinite(value.rubricScores[key])&&value.rubricScores[key]>=0&&value.rubricScores[key]<=10))return false;
  if(!Array.isArray(value.questionReviews)||value.questionReviews.length!==5||history.length!==5)return false;
  return value.questionReviews.every((item:any)=>item&&text(item.idealAnswer)&&strings(item.missingPoints)&&strings(item.expectedPoints)&&text(item.whyItMatters));
}
