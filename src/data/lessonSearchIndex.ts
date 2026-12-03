import type { PlasticSurgeryLesson } from '../LearningEngine/lessonSchema';
import reconstructivePilotSource from '../LearningEngine/ReconstructivePrinciplesPilot.tsx?raw';
import handExaminationPilotSource from '../LearningEngine/HandExaminationPilot.tsx?raw';
import flexorTendonPilotSource from '../LearningEngine/FlexorTendonPilot.tsx?raw';
import extensorTendonPilotSource from '../LearningEngine/ExtensorTendonPilot.tsx?raw';
import peripheralNervePilotSource from '../LearningEngine/PeripheralNervePilot.tsx?raw';
import handFracturesPilotSource from '../LearningEngine/HandFracturesPilot.tsx?raw';
import { woundHealingLessonScaffold, woundClosureLessonScaffold, scarManagementLessonScaffold, complexWoundManagementLessonScaffold, suturesAndNeedlesLessonScaffold, basicsOfFlapsLessonScaffold, perforatorFlapsLessonScaffold, reconstructiveLadderLessonScaffold, tissueExpansionLessonScaffold, negativePressureWoundTherapyLessonScaffold, biomaterialsLessonScaffold, microsurgeryLessonScaffold, vcaTransplantImmunologyLessonScaffold, lasersLessonScaffold, anesthesiaLessonScaffold, painManagementLessonScaffold, photographyLessonScaffold, complicationPreventionLessonScaffold, skinAnatomyLessonScaffold, skinGraftingLessonScaffold, skinCancerMelanomaLessonScaffold, burnsLessonScaffold, vascularAnomaliesLessonScaffold, congenitalMelanocyticNeviLessonScaffold, melanomaFocusedLessonScaffold, nonMelanomaSkinCancerLessonScaffold, headAndNeckEmbryologyLessonScaffold, migraineSurgeryLessonScaffold, craniosynostosisLessonScaffold, craniofacialCleftsLessonScaffold } from '../LearningEngine/lessonSchema';
import { basicOralSurgeryLesson } from '../LearningEngine/basicOralSurgeryLesson';
import { cleftLipLessonScaffold } from '../LearningEngine/cleftLipLesson';
import { cleftPalateLessonScaffold } from '../LearningEngine/cleftPalateLesson';
import { distractionOsteogenesisLessonScaffold } from '../LearningEngine/distractionOsteogenesisLesson';
import { facialSoftTissueTraumaLessonScaffold } from '../LearningEngine/facialSoftTissueTraumaLesson';
import { facialTraumaLesson } from '../LearningEngine/facialTraumaLesson';
import { facialFracturesLesson } from '../LearningEngine/facialFracturesLesson';
import { giantHairyNevusLesson } from '../LearningEngine/giantHairyNevusLesson';
import { microtiaLessonScaffold } from '../LearningEngine/microtiaLesson';
import { pierreRobinSequenceLesson } from '../LearningEngine/pierreRobinSequenceLesson';
import { prominentEarLessonScaffold } from '../LearningEngine/prominentEarLesson';
import { velopharyngealDysfunctionLessonScaffold } from '../LearningEngine/velopharyngealDysfunctionLesson';

export type LessonSearchEntry = {
  id: string; lessonId: string; topic: string; world: string; sectionTitle: string;
  kind: string; text: string; tags: string[]; sources: string[]; reviewStatus: string;
};
const lessons: PlasticSurgeryLesson[] = [facialFracturesLesson,woundHealingLessonScaffold, woundClosureLessonScaffold, scarManagementLessonScaffold, complexWoundManagementLessonScaffold, suturesAndNeedlesLessonScaffold, basicsOfFlapsLessonScaffold, perforatorFlapsLessonScaffold, reconstructiveLadderLessonScaffold, tissueExpansionLessonScaffold, negativePressureWoundTherapyLessonScaffold, biomaterialsLessonScaffold, microsurgeryLessonScaffold, vcaTransplantImmunologyLessonScaffold, lasersLessonScaffold, anesthesiaLessonScaffold, painManagementLessonScaffold, photographyLessonScaffold, complicationPreventionLessonScaffold, skinAnatomyLessonScaffold, skinGraftingLessonScaffold, skinCancerMelanomaLessonScaffold, burnsLessonScaffold, vascularAnomaliesLessonScaffold, congenitalMelanocyticNeviLessonScaffold, melanomaFocusedLessonScaffold, nonMelanomaSkinCancerLessonScaffold, headAndNeckEmbryologyLessonScaffold, migraineSurgeryLessonScaffold, craniosynostosisLessonScaffold, craniofacialCleftsLessonScaffold, basicOralSurgeryLesson, cleftLipLessonScaffold, cleftPalateLessonScaffold, distractionOsteogenesisLessonScaffold, facialSoftTissueTraumaLessonScaffold, facialTraumaLesson, giantHairyNevusLesson, microtiaLessonScaffold, pierreRobinSequenceLesson, prominentEarLessonScaffold, velopharyngealDysfunctionLessonScaffold];
const clean = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const extractPilotText = (source: string) => {
  const quoted = [
    ...[...source.matchAll(/'([^'\\]{30,})'/g)].map(match => match[1]),
    ...[...source.matchAll(/"([^"\\]{30,})"/g)].map(match => match[1]),
  ];
  const jsxText = [...source.matchAll(/>([^<>]{30,})</g)].map(match => match[1]);
  return [...new Set([...quoted, ...jsxText]
    .map(value => clean(value.replace(/\\n/g, ' ').replace(/\\t/g, ' ')))
    .filter(value => value.length >= 35 && /[a-z]{4}/i.test(value))
    .filter(value => !/^https?:\/\//i.test(value))
    .filter(value => !/^(pilot-content|pilot-header|pilot-source|secondary-action|recall-card|model-answer|case-card|learning-pilot)$/i.test(value))
  )].join(' ');
};
const pilotSearchEntries: LessonSearchEntry[] = [
  {id:'pilot:reconstructive-ladder',lessonId:'pilot:reconstructive-ladder',topic:'Reconstructive ladder',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(reconstructivePilotSource),tags:['reconstruction','decision making','flaps'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapters 2 and 4, pp. 12–20 and 32–55'],reviewStatus:'source-inspected'},
  {id:'pilot:basic-hand-examination',lessonId:'pilot:basic-hand-examination',topic:'Basic hand examination',world:'Hand & Upper Extremity',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(handExaminationPilotSource),tags:['hand examination','tendons','nerve','vascular'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 71, pp. 975–986; UEMS 2024, pp. 84–87'],reviewStatus:'source-inspected'},
  {id:'pilot:flexor-tendon-injuries',lessonId:'pilot:flexor-tendon-injuries',topic:'Flexor tendon injuries',world:'Hand & Upper Extremity',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(flexorTendonPilotSource),tags:['flexor tendon','Verdan zones','repair','rehabilitation'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 80, pp. 1125–1138'],reviewStatus:'source-inspected'},
  {id:'pilot:extensor-tendon-injuries',lessonId:'pilot:extensor-tendon-injuries',topic:'Extensor tendon injuries',world:'Hand & Upper Extremity',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(extensorTendonPilotSource),tags:['extensor tendon','zones','repair','rehabilitation'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 81, pp. 1142–1152'],reviewStatus:'source-inspected'},
  {id:'pilot:peripheral-nerve-injuries',lessonId:'pilot:peripheral-nerve-injuries',topic:'Peripheral nerve injuries',world:'Hand & Upper Extremity',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(peripheralNervePilotSource),tags:['peripheral nerve','Seddon','Sunderland','nerve repair'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 94, pp. 1305–1315'],reviewStatus:'source-inspected'},
  {id:'pilot:hand-fractures',lessonId:'pilot:hand-fractures',topic:'Fractures and dislocations',world:'Hand & Upper Extremity',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(handFracturesPilotSource),tags:['hand fractures','metacarpal','phalangeal','fixation'],sources:['Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 76, pp. 1068–1087'],reviewStatus:'source-inspected'},
];
export const lessonSearchIndex: LessonSearchEntry[] = [
  ...lessons
  .filter(lesson => lesson.sections?.length && lesson.sourceReviewStatus !== 'unmapped')
  .flatMap(lesson => lesson.sections.map(section => {
    const textParts = [
      section.content,
      ...(section.bullets || []),
      ...(section.table?.headers || []),
      ...(section.table?.rows || []).flat(),
      section.checkpoint?.question || '',
      section.checkpoint?.expectedAnswer || '',
      section.checkpoint?.explanation || '',
      ...(section.levelContent ? Object.values(section.levelContent).flatMap(level => [level?.content || '', ...(level?.bullets || [])]) : []),
    ];
    return {
      id: lesson.id + ':' + section.id,
      lessonId: lesson.id,
      topic: lesson.topic,
      world: lesson.world,
      sectionTitle: section.title,
      kind: section.kind,
      text: clean(textParts.filter(Boolean).join(' ')),
      tags: [...lesson.tags, section.kind],
      sources: lesson.sources.map(source => [source.title, source.chapter, source.pageRange].filter(Boolean).join(' · ')),
      reviewStatus: lesson.sourceReviewStatus,
    };
  }))
  .filter(entry => entry.text.length > 30),
  ...pilotSearchEntries,
];
