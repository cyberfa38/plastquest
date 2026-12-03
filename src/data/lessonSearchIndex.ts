import type { PlasticSurgeryLesson } from '../LearningEngine/lessonSchema';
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
export const lessonSearchIndex: LessonSearchEntry[] = lessons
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
  .filter(entry => entry.text.length > 30);
