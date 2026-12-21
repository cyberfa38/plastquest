import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import LessonRenderer from './LessonRenderer';
import { PilotLessonHost, isPilotLessonTopic } from './pilotLessonCatalog';
import { woundHealingLessonScaffold, complexWoundManagementLessonScaffold, suturesAndNeedlesLessonScaffold, woundClosureLessonScaffold, scarManagementLessonScaffold, basicsOfFlapsLessonScaffold, perforatorFlapsLessonScaffold, tissueExpansionLessonScaffold, reconstructiveLadderLessonScaffold, microsurgeryLessonScaffold } from './lessonSchema';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import type { PlasticSurgeryLesson } from './lessonSchema';

type Props = {
  topic: string;
  sectionId: string | null;
  studyStage: number;
  setStudyStage: Dispatch<SetStateAction<number>>;
  studyRating: number;
  setStudyRating: Dispatch<SetStateAction<number>>;
  onExit: (sectionId?: string | null, progress?: { completed: number; total: number; percent: number; sectionIndex: number }) => void;
  onPilotComplete: () => void;
  onCompleteStep: () => void;
  onCompleteSession: () => void;
};

type LessonLoader = () => Promise<PlasticSurgeryLesson>;
const lessonLoaders: Partial<Record<string, LessonLoader>> = {
  "facial trauma": () => import('./facialTraumaLesson').then(module => module.facialTraumaLesson),
  "facial fractures": () => import('./facialFracturesLesson').then(module => module.facialFracturesLesson),
  "mandibular fractures": () => import('./mandibularFracturesLesson').then(module => module.mandibularFracturesLesson),
  "nasal reconstruction": () => import('./nasalReconstructionLesson').then(module => module.nasalReconstructionLesson),
  "eyelid reconstruction": () => import('./eyelidReconstructionLesson').then(module => module.eyelidReconstructionLesson),
  "ear reconstruction": () => import('./earReconstructionLesson').then(module => module.earReconstructionLesson),
  "lip reconstruction": () => import('./lipReconstructionLesson').then(module => module.lipReconstructionLesson),
  "mandibular reconstruction": () => import('./mandibularReconstructionLesson').then(module => module.mandibularReconstructionLesson),
  "pharyngeal and oesophageal reconstruction": () => import('./pharyngealOesophagealReconstructionLesson').then(module => module.pharyngealOesophagealReconstructionLesson),
  "facial reanimation": () => import('./facialReanimationLesson').then(module => module.facialReanimationLesson),
  "aesthetic facial anatomy": () => import('./aestheticFacialAnatomyLesson').then(module => module.aestheticFacialAnatomyLesson),
  "facial analysis": () => import('./facialAnalysisLesson').then(module => module.facialAnalysisLesson),
  "skin care": () => import('./skinCareLesson').then(module => module.skinCareLesson),
  "neurotoxins": () => import('./neurotoxinsLesson').then(module => module.neurotoxinsLesson),
  "soft-tissue fillers": () => import('./softTissueFillersLesson').then(module => module.softTissueFillersLesson),
  "chemical peels": () => import('./chemicalPeelsLesson').then(module => module.chemicalPeelsLesson),
  "rhinoplasty": () => import('./rhinoplastyLesson').then(module => module.rhinoplastyLesson),
  "secondary rhinoplasty": () => import('./secondaryRhinoplastyLesson').then(module => module.secondaryRhinoplastyLesson),
  "brow lift": () => import('./browLiftLesson').then(module => module.browLiftLesson),
  "blepharoplasty": () => import('./blepharoplastyLesson').then(module => module.blepharoplastyLesson),
  "blepharoptosis": () => import('./blepharoptosisLesson').then(module => module.blepharoptosisLesson),
  "face lift": () => import('./faceLiftLesson').then(module => module.faceLiftLesson),
  "neck lift": () => import('./neckLiftLesson').then(module => module.neckLiftLesson),
  "perioral rejuvenation": () => import('./perioralRejuvenationLesson').then(module => module.perioralRejuvenationLesson),
  "genioplasty": () => import('./genioplastyLesson').then(module => module.genioplastyLesson),
  "fat grafting": () => import('./fatGraftingLesson').then(module => module.fatGraftingLesson),
  "hair transplantation": () => import('./hairTransplantationLesson').then(module => module.hairTransplantationLesson),
  "soft-tissue sarcoma": () => import('./softTissueSarcomaLesson').then(module => module.softTissueSarcomaLesson),
  "liposuction": () => import('./liposuctionLesson').then(module => module.liposuctionLesson),
  "brachioplasty": () => import('./brachioplastyLesson').then(module => module.brachioplastyLesson),
  "medial thigh lift": () => import('./medialThighLiftLesson').then(module => module.medialThighLiftLesson),
  "abdominoplasty": () => import('./abdominoplastyLesson').then(module => module.abdominoplastyLesson),
  "body contouring after massive weight loss": () => import('./massiveWeightLossBodyContouringLesson').then(module => module.massiveWeightLossBodyContouringLesson),
  "nasal trauma": () => import('./nasalTraumaLesson').then(module => module.nasalTraumaLesson),
  "nasal and ear trauma": () => import('./nasalTraumaLesson').then(module => module.nasalTraumaLesson),
  "principles of head and neck cancer: staging and management": () => import('./headNeckCancerLesson').then(module => module.headNeckCancerLesson),
  "scalp and calvarial reconstruction": () => import('./scalpCalvarialReconstructionLesson').then(module => module.scalpCalvarialReconstructionLesson),
  "face transplantation": () => import('./faceTransplantationLesson').then(module => module.faceTransplantationLesson),
  "cheek reconstruction": () => import('./cheekReconstructionLesson').then(module => module.cheekReconstructionLesson),
  "breast anatomy and embryology": () => import('./breastAnatomyEmbryologyLesson').then(module => module.breastAnatomyEmbryologyLesson),
  "congenital breast deformities": () => import('./congenitalBreastDeformitiesLesson').then(module => module.congenitalBreastDeformitiesLesson),
  "breast augmentation": () => import('./breastAugmentationLesson').then(module => module.breastAugmentationLesson),
  "mastopexy": () => import('./mastopexyLesson').then(module => module.mastopexyLesson),
  "augmentation-mastopexy": () => import('./augmentationMastopexyLesson').then(module => module.augmentationMastopexyLesson),
  "breast reduction": () => import('./breastReductionLesson').then(module => module.breastReductionLesson),
  "gynecomastia": () => import('./gynecomastiaLesson').then(module => module.gynecomastiaLesson),
  "breast cancer": () => import('./breastCancerLesson').then(module => module.breastCancerLesson),
  "autologous breast reconstruction": () => import('./autologousBreastReconstructionLesson').then(module => module.autologousBreastReconstructionLesson),
  "autologous reconstruction": () => import('./autologousBreastReconstructionLesson').then(module => module.autologousBreastReconstructionLesson),
  "implant-based breast reconstruction": () => import('./implantBasedBreastReconstructionLesson').then(module => module.implantBasedBreastReconstructionLesson),
  "implant reconstruction": () => import('./implantBasedBreastReconstructionLesson').then(module => module.implantBasedBreastReconstructionLesson),
  "secondary breast reconstruction": () => import('./secondaryBreastReconstructionLesson').then(module => module.secondaryBreastReconstructionLesson),
  "secondary reconstruction": () => import('./secondaryBreastReconstructionLesson').then(module => module.secondaryBreastReconstructionLesson),
  "nipple-areola reconstruction": () => import('./nippleAreolarReconstructionLesson').then(module => module.nippleAreolarReconstructionLesson),
  "breast assessment": () => import('./breastAssessmentLesson').then(module => module.breastAssessmentLesson),
  "oncoplastic techniques": () => import('./oncoplasticBreastSurgeryLesson').then(module => module.oncoplasticBreastSurgeryLesson),
  "chest wall reconstruction": () => import('./chestWallReconstructionLesson').then(module => module.chestWallReconstructionLesson),
  "abdominal wall reconstruction": () => import('./abdominalWallReconstructionLesson').then(module => module.abdominalWallReconstructionLesson),
  "posterior trunk reconstruction": () => import('./posteriorTrunkReconstructionLesson').then(module => module.posteriorTrunkReconstructionLesson),
  "perineal reconstruction": () => import('./perinealReconstructionLesson').then(module => module.perinealReconstructionLesson),
  "genitourinary reconstruction": () => import('./genitourinaryReconstructionLesson').then(module => module.genitourinaryReconstructionLesson),
  "pressure sores": () => import('./pressureSoresLesson').then(module => module.pressureSoresLesson),
  "lower extremity reconstruction": () => import('./lowerExtremityReconstructionLesson').then(module => module.lowerExtremityReconstructionLesson),
  "foot ulcers": () => import('./footUlcersLesson').then(module => module.footUlcersLesson),
  "lymphedema": () => import('./lymphedemaLesson').then(module => module.lymphedemaLesson),
  "basic hand examination": () => import('./basicHandExaminationLesson').then(module => module.basicHandExaminationLesson),
  "hand anatomy and biomechanics": () => import('./handAnatomyBiomechanicsLesson').then(module => module.handAnatomyBiomechanicsLesson),
  "congenital hand anomalies": () => import('./congenitalHandAnomaliesLesson').then(module => module.congenitalHandAnomaliesLesson),
  "carpal fractures": () => import('./carpalBoneFracturesLesson').then(module => module.carpalBoneFracturesLesson),
  "carpal instability and dislocations": () => import('./carpalInstabilityLesson').then(module => module.carpalInstabilityLesson),
  "metacarpal and phalangeal fractures": () => import('./metacarpalPhalangealFracturesLesson').then(module => module.metacarpalPhalangealFracturesLesson),
  "fractures and dislocations": () => import('./metacarpalPhalangealFracturesLesson').then(module => module.metacarpalPhalangealFracturesLesson),
  "fingertip and nail-bed injuries": () => import('./fingertipNailBedLesson').then(module => module.fingertipNailBedLesson),
  "flexor tendon injuries": () => import('./flexorTendonInjuriesLesson').then(module => module.flexorTendonInjuriesLesson),
  "extensor tendon injuries": () => import('./extensorTendonInjuriesLesson').then(module => module.extensorTendonInjuriesLesson),
  "peripheral nerve reconstruction": () => import('./peripheralNerveReconstructionLesson').then(module => module.peripheralNerveReconstructionLesson),
  "tendon transfers": () => import('./tendonTransfersLesson').then(module => module.tendonTransfersLesson),
  "hand infections": () => import('./handInfectionsLesson').then(module => module.handInfectionsLesson),
  "benign and malignant masses of the hand": () => import('./handMassesLesson').then(module => module.handMassesLesson),
  "rheumatoid arthritis of the hand": () => import('./rheumatoidArthritisHandLesson').then(module => module.rheumatoidArthritisHandLesson),
  "osteoarthritis of the hand": () => import('./osteoarthritisHandLesson').then(module => module.osteoarthritisHandLesson),
  "upper-extremity vascular disorders": () => import('./upperExtremityVascularLesson').then(module => module.upperExtremityVascularLesson),
  "nerve transfers": () => import('./nerveTransfersLesson').then(module => module.nerveTransfersLesson),
  "brachial plexus": () => import('./brachialPlexusLesson').then(module => module.brachialPlexusLesson),
  "targeted muscle reinnervation": () => import('./targetedMuscleReinnervationLesson').then(module => module.targetedMuscleReinnervationLesson),
  "replantation": () => import('./replantationLesson').then(module => module.replantationLesson),
  "hand and finger amputations": () => import('./handFingerAmputationsLesson').then(module => module.handFingerAmputationsLesson),
  "hand transplantation": () => import('./handTransplantationLesson').then(module => module.handTransplantationLesson),
  "hand rehabilitation": () => import('./handRehabilitationLesson').then(module => module.handRehabilitationLesson),
  "thumb reconstruction": () => import('./thumbReconstructionLesson').then(module => module.thumbReconstructionLesson),
  "soft-tissue coverage of the hand and upper extremity": () => import('./handSoftTissueCoverageLesson').then(module => module.handSoftTissueCoverageLesson),
  "dupuytren disease": () => import('./dupuytrenDiseaseLesson').then(module => module.dupuytrenDiseaseLesson),
  "compression neuropathies": () => import('./compressionNeuropathiesLesson').then(module => module.compressionNeuropathiesLesson),
  "compartment syndrome": () => import('./compartmentSyndromeLesson').then(module => module.compartmentSyndromeLesson),
  "initial assessment and resuscitation": () => import('./initialAssessmentResuscitationLesson').then(module => module.initialAssessmentResuscitationLesson),
  "soft-tissue trauma": () => import('./softTissueTraumaLesson').then(module => module.softTissueTraumaLesson),
  "open fractures and orthoplastic care": () => import('./openFracturesOrthoplasticCareLesson').then(module => module.openFracturesOrthoplasticCareLesson),
  "mangled extremity and salvage decisions": () => import('./mangledExtremitySalvageLesson').then(module => module.mangledExtremitySalvageLesson),
  "vascular injury": () => import('./vascularInjuryLesson').then(module => module.vascularInjuryLesson),
  "eyelid and ocular emergencies": () => import('./eyelidOcularEmergenciesLesson').then(module => module.eyelidOcularEmergenciesLesson),
  "hand trauma": () => import('./handTraumaLesson').then(module => module.handTraumaLesson),
  "crush and degloving": () => import('./crushDeglovingLesson').then(module => module.crushDeglovingLesson),
  "tetanus and rabies considerations": () => import('./tetanusRabiesLesson').then(module => module.tetanusRabiesLesson),
  "distal radius fractures": () => import('./distalRadiusFracturesLesson').then(module => module.distalRadiusFracturesLesson),
  "wound healing": () => import('./lessonSchema').then(module => module.woundHealingLessonScaffold),
  "sutures and needles": () => import('./lessonSchema').then(module => module.suturesAndNeedlesLessonScaffold),
  "basics of flaps": () => import('./lessonSchema').then(module => module.basicsOfFlapsLessonScaffold),
  "perforator flaps": () => import('./lessonSchema').then(module => module.perforatorFlapsLessonScaffold),
  "tissue expansion": () => import('./lessonSchema').then(module => module.tissueExpansionLessonScaffold),
  "microsurgery": () => import('./lessonSchema').then(module => module.microsurgeryLessonScaffold),
  "reconstructive ladder": () => import('./lessonSchema').then(module => module.reconstructiveLadderLessonScaffold),
  "complex wound management": () => import('./lessonSchema').then(module => module.complexWoundManagementLessonScaffold),
  "wound closure": () => import('./lessonSchema').then(module => module.woundClosureLessonScaffold),
  "scar management": () => import('./lessonSchema').then(module => module.scarManagementLessonScaffold),
  "buttock augmentation": () => import('./buttockAugmentationLesson').then(module => module.buttockAugmentationLesson),
  "male aesthetic plastic surgery": () => import('./maleAestheticPlasticSurgeryLesson').then(module => module.maleAestheticPlasticSurgeryLesson),
  "female aesthetic genital surgery": () => import('./femaleAestheticGenitalPlasticSurgeryLesson').then(module => module.femaleAestheticGenitalPlasticSurgeryLesson),
  "gender affirmation surgery": () => import('./genderAffirmationSurgeryLesson').then(module => module.genderAffirmationSurgeryLesson),
  "noninvasive body contouring": () => import('./noninvasiveBodyContouringLesson').then(module => module.noninvasiveBodyContouringLesson),
};

export default function StudyRoomLessonContent({ topic, sectionId, studyStage, setStudyStage, studyRating, setStudyRating, onExit, onPilotComplete, onCompleteStep, onCompleteSession }: Props) {
  const topicName = topic.split('::')[1].trim();
  const normalizedTopic = topicName.toLowerCase();
  const loader = lessonLoaders[normalizedTopic];
  const [lesson, setLesson] = useState<PlasticSurgeryLesson | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLesson(null);
    setLoadFailed(false);
    if (!loader) return () => { active = false; };
    void loader().then((loadedLesson) => {
      if (active) setLesson(loadedLesson);
    }).catch(() => {
      if (active) setLoadFailed(true);
    });
    return () => { active = false; };
  }, [loader, normalizedTopic]);

  if (loader) {
    if (loadFailed) return <section className="exam-empty" role="alert">Lesson could not be loaded. Please try again.</section>;
    if (!lesson) return <div className="module-loading" role="status" aria-live="polite">Loading lesson…</div>;
    return <LessonRenderer lesson={lesson} initialSectionId={sectionId} onExit={onExit} savedTopic={topic}/>;
  }

  if (isPilotLessonTopic(topicName)) return <PilotLessonHost topic={topicName} onComplete={onPilotComplete}/>;

  return (
    <section className="study-session-card"><div className="eyebrow">FRAMEWORK SESSION · CONTENT IN DEVELOPMENT</div><h1>{topic.split('::')[1]}</h1><p className="session-development-note">This is a guided study framework, not a complete lesson yet. Use it to structure your own notes; lesson content and question bank are still being developed.</p><p>{topic.split('::')[0]} · EBOPRAS preparation</p><div className="study-step-progress">{['LEARN','RECALL','APPLY','PRESENT'].map((s,i)=><button className={i<=studyStage?'active':''} key={s} onClick={()=>setStudyStage(i)}><span>{i+1}</span>{s}</button>)}</div><div className="study-stage-content"><div className="study-stage-kicker">STEP {studyStage+1} / 4</div><h2>{['Learn the framework','Recall without notes','Apply to a clinical case','Present like an examiner is listening'][studyStage]}</h2><p>{['Review anatomy, definitions, classification and key principles.','Close your notes. Recall the key points and identify gaps.','Build a clinical approach: history, examination, investigations, diagnosis and treatment.','Give a concise oral answer in English. Use clear headings and defend your decisions.'][studyStage]}</p><ul>{[['Anatomy and core concepts','Classification','Indications and principles'],['Key facts from memory','Important classifications','Common pitfalls'],['History and examination','Investigations','Treatment plan and alternatives'],['Structured opening','Rationale and complications','Follow-up and safety-net']][studyStage].map(x=><li key={x}><CheckCircle2 size={16}/>{x}</li>)}</ul></div><div className="study-stage-actions">{studyStage>0&&<button className="secondary-action" onClick={()=>setStudyStage(studyStage-1)}>Previous</button>}{(studyStage===1||studyStage===2)&&<div className="study-rating"><small>{studyStage===1?'Recall confidence':'Clinical application confidence'}</small>{[1,2,3,4,5].map(n=><button className={studyRating===n?'selected':''} key={n} onClick={()=>setStudyRating(n)}>{n}</button>)}</div>}{studyStage<3?<button className="complete-topic" onClick={onCompleteStep}>Complete step · save progress <ChevronRight size={16}/></button>:<button className="complete-topic" onClick={onCompleteSession}>Complete session · +40 XP</button>}</div></section>
  );
}
