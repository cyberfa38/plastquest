// CI refresh: validate Perineal Reconstruction search registration.
// CI refresh: validate Posterior Trunk Reconstruction search registration.
// CI refresh: validate Chest Wall Reconstruction search registration.
// CI refresh: validate Breast Assessment search registration.
// CI refresh: validate Nipple-Areolar Reconstruction search registration.
// CI refresh: validate current Secondary Breast Reconstruction search registration.
// CI refresh: validate current Gynecomastia searchable lesson registration.
// CI refresh: validate the current searchable lesson registry.
import type { PlasticSurgeryLesson } from '../LearningEngine/lessonSchema';
import { pearlsFlashcards } from './pearlsFlashcards';
import { mastopexyLesson } from '../LearningEngine/mastopexyLesson';
import { augmentationMastopexyLesson } from '../LearningEngine/augmentationMastopexyLesson';
import { breastReductionLesson } from '../LearningEngine/breastReductionLesson';
import { gynecomastiaLesson } from '../LearningEngine/gynecomastiaLesson';
import { breastCancerLesson } from '../LearningEngine/breastCancerLesson';
import { autologousBreastReconstructionLesson } from '../LearningEngine/autologousBreastReconstructionLesson';
import { implantBasedBreastReconstructionLesson } from '../LearningEngine/implantBasedBreastReconstructionLesson';
import { secondaryBreastReconstructionLesson } from '../LearningEngine/secondaryBreastReconstructionLesson';
import { nippleAreolarReconstructionLesson } from '../LearningEngine/nippleAreolarReconstructionLesson';
import { breastAssessmentLesson } from '../LearningEngine/breastAssessmentLesson';
import { oncoplasticBreastSurgeryLesson } from '../LearningEngine/oncoplasticBreastSurgeryLesson';
import { chestWallReconstructionLesson } from '../LearningEngine/chestWallReconstructionLesson';
import { abdominalWallReconstructionLesson } from '../LearningEngine/abdominalWallReconstructionLesson';
import { posteriorTrunkReconstructionLesson } from '../LearningEngine/posteriorTrunkReconstructionLesson';
import { perinealReconstructionLesson } from '../LearningEngine/perinealReconstructionLesson';
import { genitourinaryReconstructionLesson } from '../LearningEngine/genitourinaryReconstructionLesson';
import { pressureSoresLesson } from '../LearningEngine/pressureSoresLesson';
import { lowerExtremityReconstructionLesson } from '../LearningEngine/lowerExtremityReconstructionLesson';
import { footUlcersLesson } from '../LearningEngine/footUlcersLesson';
import { lymphedemaLesson } from '../LearningEngine/lymphedemaLesson';
import { handAnatomyBiomechanicsLesson } from '../LearningEngine/handAnatomyBiomechanicsLesson';
import { congenitalHandAnomaliesLesson } from '../LearningEngine/congenitalHandAnomaliesLesson';
import { carpalBoneFracturesLesson } from '../LearningEngine/carpalBoneFracturesLesson';
import { carpalInstabilityLesson } from '../LearningEngine/carpalInstabilityLesson';
import { distalRadiusFracturesLesson } from '../LearningEngine/distalRadiusFracturesLesson';
import { metacarpalPhalangealFracturesLesson } from '../LearningEngine/metacarpalPhalangealFracturesLesson';
import { fingertipNailBedLesson } from '../LearningEngine/fingertipNailBedLesson';
import { flexorTendonInjuriesLesson } from '../LearningEngine/flexorTendonInjuriesLesson';
import { extensorTendonInjuriesLesson } from '../LearningEngine/extensorTendonInjuriesLesson';
import { peripheralNerveInjuriesLesson } from '../LearningEngine/peripheralNerveInjuriesLesson';
import { peripheralNerveReconstructionLesson } from '../LearningEngine/peripheralNerveReconstructionLesson';
import { nerveTransfersLesson } from '../LearningEngine/nerveTransfersLesson';
import { brachialPlexusLesson } from '../LearningEngine/brachialPlexusLesson';
import { targetedMuscleReinnervationLesson } from '../LearningEngine/targetedMuscleReinnervationLesson';
import { replantationLesson } from '../LearningEngine/replantationLesson';
import { handFingerAmputationsLesson } from '../LearningEngine/handFingerAmputationsLesson';
import { handTransplantationLesson } from '../LearningEngine/handTransplantationLesson';
import { handRehabilitationLesson } from '../LearningEngine/handRehabilitationLesson';
import { thumbReconstructionLesson } from '../LearningEngine/thumbReconstructionLesson';
import { handSoftTissueCoverageLesson } from '../LearningEngine/handSoftTissueCoverageLesson';
import { compartmentSyndromeLesson } from '../LearningEngine/compartmentSyndromeLesson';
import { compressionNeuropathiesLesson } from '../LearningEngine/compressionNeuropathiesLesson';
import { dupuytrenDiseaseLesson } from '../LearningEngine/dupuytrenDiseaseLesson';
import { tendonTransfersLesson } from '../LearningEngine/tendonTransfersLesson';
import { handInfectionsLesson } from '../LearningEngine/handInfectionsLesson';
import { handMassesLesson } from '../LearningEngine/handMassesLesson';
import { rheumatoidArthritisHandLesson } from '../LearningEngine/rheumatoidArthritisHandLesson';
import { osteoarthritisHandLesson } from '../LearningEngine/osteoarthritisHandLesson';
import { upperExtremityVascularLesson } from '../LearningEngine/upperExtremityVascularLesson';
import { aestheticFacialAnatomyLesson } from '../LearningEngine/aestheticFacialAnatomyLesson';
import { facialAnalysisLesson } from '../LearningEngine/facialAnalysisLesson';
import { skinCareLesson } from '../LearningEngine/skinCareLesson';
import { neurotoxinsLesson } from '../LearningEngine/neurotoxinsLesson';
import { softTissueFillersLesson } from '../LearningEngine/softTissueFillersLesson';
import { chemicalPeelsLesson } from '../LearningEngine/chemicalPeelsLesson';
import { rhinoplastyLesson } from '../LearningEngine/rhinoplastyLesson';
import { secondaryRhinoplastyLesson } from '../LearningEngine/secondaryRhinoplastyLesson';
import { blepharoplastyLesson } from '../LearningEngine/blepharoplastyLesson';
import { browLiftLesson } from '../LearningEngine/browLiftLesson';
import { blepharoptosisLesson } from '../LearningEngine/blepharoptosisLesson';
import { faceLiftLesson } from '../LearningEngine/faceLiftLesson';
import { neckLiftLesson } from '../LearningEngine/neckLiftLesson';
import { perioralRejuvenationLesson } from '../LearningEngine/perioralRejuvenationLesson';
import { genioplastyLesson } from '../LearningEngine/genioplastyLesson';
import { fatGraftingLesson } from '../LearningEngine/fatGraftingLesson';
import { hairTransplantationLesson } from '../LearningEngine/hairTransplantationLesson';
import { softTissueSarcomaLesson } from '../LearningEngine/softTissueSarcomaLesson';
import { liposuctionLesson } from '../LearningEngine/liposuctionLesson';
import { brachioplastyLesson } from '../LearningEngine/brachioplastyLesson';
import { medialThighLiftLesson } from '../LearningEngine/medialThighLiftLesson';
import { abdominoplastyLesson } from '../LearningEngine/abdominoplastyLesson';
import { massiveWeightLossBodyContouringLesson } from '../LearningEngine/massiveWeightLossBodyContouringLesson';
import { buttockAugmentationLesson } from '../LearningEngine/buttockAugmentationLesson';
import { maleAestheticPlasticSurgeryLesson } from '../LearningEngine/maleAestheticPlasticSurgeryLesson';
import { femaleAestheticGenitalPlasticSurgeryLesson } from '../LearningEngine/femaleAestheticGenitalPlasticSurgeryLesson';
import { basicHandExaminationLesson } from '../LearningEngine/basicHandExaminationLesson';
import reconstructivePilotSource from '../LearningEngine/ReconstructivePrinciplesPilot.tsx?raw';
import tissueexpansionpilotPilotSource from '../LearningEngine/TissueExpansionPilot.tsx?raw';
import vcatransplantimmunologypilotPilotSource from '../LearningEngine/VcaTransplantImmunologyPilot.tsx?raw';
import microsurgerypilotPilotSource from '../LearningEngine/MicrosurgeryPilot.tsx?raw';
import biomaterialspilotPilotSource from '../LearningEngine/BiomaterialsPilot.tsx?raw';
import negativepressurewoundtherapypilotPilotSource from '../LearningEngine/NegativePressureWoundTherapyPilot.tsx?raw';
import laserspilotPilotSource from '../LearningEngine/LasersPilot.tsx?raw';
import anesthesiapilotPilotSource from '../LearningEngine/AnesthesiaPilot.tsx?raw';
import painmanagementpilotPilotSource from '../LearningEngine/PainManagementPilot.tsx?raw';
import photographypilotPilotSource from '../LearningEngine/PhotographyPilot.tsx?raw';
import complicationpreventionpilotPilotSource from '../LearningEngine/ComplicationPreventionPilot.tsx?raw';
import skinanatomypilotPilotSource from '../LearningEngine/SkinAnatomyPilot.tsx?raw';
import woundclosurepilotPilotSource from '../LearningEngine/WoundClosurePilot.tsx?raw';
import scarmanagementpilotPilotSource from '../LearningEngine/ScarManagementPilot.tsx?raw';
import skingraftingpilotPilotSource from '../LearningEngine/SkinGraftingPilot.tsx?raw';
import skincancermelanomapilotPilotSource from '../LearningEngine/SkinCancerMelanomaPilot.tsx?raw';
import burnspilotPilotSource from '../LearningEngine/BurnsPilot.tsx?raw';
import vascularanomaliespilotPilotSource from '../LearningEngine/VascularAnomaliesPilot.tsx?raw';
import congenitalmelanocyticnevipilotPilotSource from '../LearningEngine/CongenitalMelanocyticNeviPilot.tsx?raw';
import melanomapilotPilotSource from '../LearningEngine/MelanomaPilot.tsx?raw';
import nonmelanomaskincancerpilotPilotSource from '../LearningEngine/NonMelanomaSkinCancerPilot.tsx?raw';
import headandneckembryologypilotPilotSource from '../LearningEngine/HeadAndNeckEmbryologyPilot.tsx?raw';
import migrainesurgerypilotPilotSource from '../LearningEngine/MigraineSurgeryPilot.tsx?raw';
import craniosynostosispilotPilotSource from '../LearningEngine/CraniosynostosisPilot.tsx?raw';
import craniofacialcleftspilotPilotSource from '../LearningEngine/CraniofacialCleftsPilot.tsx?raw';
import distractionosteogenesispilotPilotSource from '../LearningEngine/DistractionOsteogenesisPilot.tsx?raw';
import cleftlippilotPilotSource from '../LearningEngine/CleftLipPilot.tsx?raw';
import cleftpalatepilotPilotSource from '../LearningEngine/CleftPalatePilot.tsx?raw';
import pierrerobinsequencepilotPilotSource from '../LearningEngine/PierreRobinSequencePilot.tsx?raw';
import velopharyngealdysfunctionpilotPilotSource from '../LearningEngine/VelopharyngealDysfunctionPilot.tsx?raw';
import microtiapilotPilotSource from '../LearningEngine/MicrotiaPilot.tsx?raw';
import prominentearpilotPilotSource from '../LearningEngine/ProminentEarPilot.tsx?raw';
import facialsofttissuetraumapilotPilotSource from '../LearningEngine/FacialSoftTissueTraumaPilot.tsx?raw';
import basicoralsurgerypilotPilotSource from '../LearningEngine/BasicOralSurgeryPilot.tsx?raw';
import { woundHealingLessonScaffold, woundClosureLessonScaffold, scarManagementLessonScaffold, complexWoundManagementLessonScaffold, suturesAndNeedlesLessonScaffold, basicsOfFlapsLessonScaffold, perforatorFlapsLessonScaffold, reconstructiveLadderLessonScaffold, tissueExpansionLessonScaffold, negativePressureWoundTherapyLessonScaffold, biomaterialsLessonScaffold, microsurgeryLessonScaffold, vcaTransplantImmunologyLessonScaffold, lasersLessonScaffold, anesthesiaLessonScaffold, painManagementLessonScaffold, photographyLessonScaffold, complicationPreventionLessonScaffold, skinAnatomyLessonScaffold, skinGraftingLessonScaffold, skinCancerMelanomaLessonScaffold, burnsLessonScaffold, vascularAnomaliesLessonScaffold, congenitalMelanocyticNeviLessonScaffold, melanomaFocusedLessonScaffold, nonMelanomaSkinCancerLessonScaffold, headAndNeckEmbryologyLessonScaffold, migraineSurgeryLessonScaffold, craniosynostosisLessonScaffold, craniofacialCleftsLessonScaffold } from '../LearningEngine/lessonSchema';
import { basicOralSurgeryLesson } from '../LearningEngine/basicOralSurgeryLesson';
import { cleftLipLessonScaffold } from '../LearningEngine/cleftLipLesson';
import { cleftPalateLessonScaffold } from '../LearningEngine/cleftPalateLesson';
import { distractionOsteogenesisLessonScaffold } from '../LearningEngine/distractionOsteogenesisLesson';
import { facialSoftTissueTraumaLessonScaffold } from '../LearningEngine/facialSoftTissueTraumaLesson';
import { facialTraumaLesson } from '../LearningEngine/facialTraumaLesson';
import { facialFracturesLesson } from '../LearningEngine/facialFracturesLesson';
import { nasalReconstructionLesson } from '../LearningEngine/nasalReconstructionLesson';
import { eyelidReconstructionLesson } from '../LearningEngine/eyelidReconstructionLesson';
import { earReconstructionLesson } from '../LearningEngine/earReconstructionLesson';
import { lipReconstructionLesson } from '../LearningEngine/lipReconstructionLesson';
import { mandibularReconstructionLesson } from '../LearningEngine/mandibularReconstructionLesson';
import { pharyngealOesophagealReconstructionLesson } from '../LearningEngine/pharyngealOesophagealReconstructionLesson';
import { facialReanimationLesson } from '../LearningEngine/facialReanimationLesson';
import { nasalTraumaLesson } from '../LearningEngine/nasalTraumaLesson';
import { mandibularFracturesLesson } from '../LearningEngine/mandibularFracturesLesson';
import { breastAnatomyEmbryologyLesson } from '../LearningEngine/breastAnatomyEmbryologyLesson';
import { congenitalBreastDeformitiesLesson } from '../LearningEngine/congenitalBreastDeformitiesLesson';
import { breastAugmentationLesson } from '../LearningEngine/breastAugmentationLesson';
import { headNeckCancerLesson } from '../LearningEngine/headNeckCancerLesson';
import { scalpCalvarialReconstructionLesson } from '../LearningEngine/scalpCalvarialReconstructionLesson';
import { cheekReconstructionLesson } from '../LearningEngine/cheekReconstructionLesson';
import { faceTransplantationLesson } from '../LearningEngine/faceTransplantationLesson';
import { giantHairyNevusLesson } from '../LearningEngine/giantHairyNevusLesson';
import { microtiaLessonScaffold } from '../LearningEngine/microtiaLesson';
import { pierreRobinSequenceLesson } from '../LearningEngine/pierreRobinSequenceLesson';
import { prominentEarLessonScaffold } from '../LearningEngine/prominentEarLesson';
import { velopharyngealDysfunctionLessonScaffold } from '../LearningEngine/velopharyngealDysfunctionLesson';

export type LessonSearchEntry = {
  id: string; lessonId: string; topic: string; world: string; sectionTitle: string;
  kind: string; text: string; tags: string[]; sources: string[]; reviewStatus: string;
  flashcardId?: string; flashcardQuestion?: string; flashcardAnswer?: string;
};
const lessons: PlasticSurgeryLesson[] = [woundHealingLessonScaffold, woundClosureLessonScaffold, scarManagementLessonScaffold, complexWoundManagementLessonScaffold, suturesAndNeedlesLessonScaffold, basicsOfFlapsLessonScaffold, perforatorFlapsLessonScaffold, reconstructiveLadderLessonScaffold, tissueExpansionLessonScaffold, negativePressureWoundTherapyLessonScaffold, biomaterialsLessonScaffold, microsurgeryLessonScaffold, vcaTransplantImmunologyLessonScaffold, lasersLessonScaffold, anesthesiaLessonScaffold, painManagementLessonScaffold, photographyLessonScaffold, complicationPreventionLessonScaffold, skinAnatomyLessonScaffold, skinGraftingLessonScaffold, skinCancerMelanomaLessonScaffold, burnsLessonScaffold, vascularAnomaliesLessonScaffold, congenitalMelanocyticNeviLessonScaffold, melanomaFocusedLessonScaffold, nonMelanomaSkinCancerLessonScaffold, headAndNeckEmbryologyLessonScaffold, migraineSurgeryLessonScaffold, craniosynostosisLessonScaffold, craniofacialCleftsLessonScaffold, basicOralSurgeryLesson, cleftLipLessonScaffold, cleftPalateLessonScaffold, distractionOsteogenesisLessonScaffold, facialSoftTissueTraumaLessonScaffold, facialTraumaLesson, facialFracturesLesson, nasalReconstructionLesson, eyelidReconstructionLesson, earReconstructionLesson, lipReconstructionLesson, mandibularReconstructionLesson, pharyngealOesophagealReconstructionLesson, facialReanimationLesson, nasalTraumaLesson, mandibularFracturesLesson, headNeckCancerLesson, scalpCalvarialReconstructionLesson, cheekReconstructionLesson, faceTransplantationLesson, breastAnatomyEmbryologyLesson, congenitalBreastDeformitiesLesson, breastAugmentationLesson, mastopexyLesson, augmentationMastopexyLesson, breastReductionLesson, gynecomastiaLesson, breastCancerLesson, autologousBreastReconstructionLesson, implantBasedBreastReconstructionLesson, secondaryBreastReconstructionLesson, nippleAreolarReconstructionLesson, breastAssessmentLesson, oncoplasticBreastSurgeryLesson, chestWallReconstructionLesson, abdominalWallReconstructionLesson, posteriorTrunkReconstructionLesson, perinealReconstructionLesson, genitourinaryReconstructionLesson, pressureSoresLesson, lowerExtremityReconstructionLesson, footUlcersLesson, lymphedemaLesson, handAnatomyBiomechanicsLesson, basicHandExaminationLesson, congenitalHandAnomaliesLesson, carpalBoneFracturesLesson, carpalInstabilityLesson, distalRadiusFracturesLesson, metacarpalPhalangealFracturesLesson, fingertipNailBedLesson, flexorTendonInjuriesLesson, extensorTendonInjuriesLesson, peripheralNerveInjuriesLesson, peripheralNerveReconstructionLesson, nerveTransfersLesson, brachialPlexusLesson, targetedMuscleReinnervationLesson, replantationLesson, handFingerAmputationsLesson, handTransplantationLesson, handRehabilitationLesson, thumbReconstructionLesson, handSoftTissueCoverageLesson, compartmentSyndromeLesson, compressionNeuropathiesLesson, dupuytrenDiseaseLesson, tendonTransfersLesson, handInfectionsLesson, handMassesLesson, rheumatoidArthritisHandLesson, osteoarthritisHandLesson, upperExtremityVascularLesson, aestheticFacialAnatomyLesson, facialAnalysisLesson, skinCareLesson, neurotoxinsLesson, softTissueFillersLesson, chemicalPeelsLesson, rhinoplastyLesson, secondaryRhinoplastyLesson, browLiftLesson, blepharoplastyLesson, blepharoptosisLesson, faceLiftLesson, neckLiftLesson, perioralRejuvenationLesson, genioplastyLesson, fatGraftingLesson, hairTransplantationLesson, softTissueSarcomaLesson, liposuctionLesson, brachioplastyLesson, medialThighLiftLesson, abdominoplastyLesson, massiveWeightLossBodyContouringLesson, buttockAugmentationLesson, maleAestheticPlasticSurgeryLesson, femaleAestheticGenitalPlasticSurgeryLesson, giantHairyNevusLesson, microtiaLessonScaffold, pierreRobinSequenceLesson, prominentEarLessonScaffold, velopharyngealDysfunctionLessonScaffold];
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
  {id:'pilot:tissue-expansion',lessonId:'pilot:tissue-expansion',topic:'Tissue expansion',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(tissueexpansionpilotPilotSource),tags:['tissue expansion','expansion','skin','flap','defect'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:vascularized-composite-allografts-and-transplant-immunology',lessonId:'pilot:vascularized-composite-allografts-and-transplant-immunology',topic:'Vascularized composite allografts and transplant immunology',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(vcatransplantimmunologypilotPilotSource),tags:['VCA','allotransplantation','immunology','composite tissue'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:microsurgery',lessonId:'pilot:microsurgery',topic:'Microsurgery',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(microsurgerypilotPilotSource),tags:['microsurgery','anastomosis','free flap','thrombosis'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:biomaterials',lessonId:'pilot:biomaterials',topic:'Biomaterials',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(biomaterialspilotPilotSource),tags:['biomaterials','implants','mesh','scaffold'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:negative-pressure-wound-therapy',lessonId:'pilot:negative-pressure-wound-therapy',topic:'Negative Pressure Wound Therapy',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(negativepressurewoundtherapypilotPilotSource),tags:['NPWT','negative pressure','wound therapy','VAC'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:lasers',lessonId:'pilot:lasers',topic:'Lasers',world:'Aesthetic Surgery',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(laserspilotPilotSource),tags:['laser','energy based devices','skin resurfacing'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:anesthesia',lessonId:'pilot:anesthesia',topic:'Anesthesia',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(anesthesiapilotPilotSource),tags:['anesthesia','airway','local anesthetic','sedation'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:pain-management-in-plastic-surgery',lessonId:'pilot:pain-management-in-plastic-surgery',topic:'Pain management in plastic surgery',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(painmanagementpilotPilotSource),tags:['pain','analgesia','opioid','regional anesthesia'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:photography',lessonId:'pilot:photography',topic:'Photography',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(photographypilotPilotSource),tags:['medical photography','consent','documentation'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:complication-prevention',lessonId:'pilot:complication-prevention',topic:'Complication prevention',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(complicationpreventionpilotPilotSource),tags:['complications','prevention','patient safety'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:skin-anatomy',lessonId:'pilot:skin-anatomy',topic:'Skin anatomy',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(skinanatomypilotPilotSource),tags:['skin','epidermis','dermis','subcutaneous'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:wound-closure',lessonId:'pilot:wound-closure',topic:'Wound closure',world:'Foundations',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(woundclosurepilotPilotSource),tags:['wound closure','sutures','healing'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:scar-management',lessonId:'pilot:scar-management',topic:'Scar management',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(scarmanagementpilotPilotSource),tags:['scar','keloid','hypertrophic scar'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:skin-grafting',lessonId:'pilot:skin-grafting',topic:'Skin grafting',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(skingraftingpilotPilotSource),tags:['skin graft','STSG','FTSG','graft take'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:benign-premalignant-skin-lesions',lessonId:'pilot:benign-premalignant-skin-lesions',topic:'Benign and Premalignant Skin Lesions',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(skincancermelanomapilotPilotSource),tags:['benign skin lesions','naevi','epidermal cyst','lipoma','dermatofibroma','actinic keratosis','Bowen disease'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:burns',lessonId:'pilot:burns',topic:'Burns',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(burnspilotPilotSource),tags:['burn','TBSA','resuscitation','escharotomy'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:vascular-anomalies',lessonId:'pilot:vascular-anomalies',topic:'Vascular anomalies',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(vascularanomaliespilotPilotSource),tags:['vascular anomalies','ISSVA','hemangioma','malformation'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:congenital-melanocytic-nevi',lessonId:'pilot:congenital-melanocytic-nevi',topic:'Congenital melanocytic nevi',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(congenitalmelanocyticnevipilotPilotSource),tags:['congenital nevus','melanocytic','melanoma'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:melanoma',lessonId:'pilot:melanoma',topic:'Melanoma',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(melanomapilotPilotSource),tags:['melanoma','Breslow','ulceration','sentinel node'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:non-melanoma-skin-cancer',lessonId:'pilot:non-melanoma-skin-cancer',topic:'Non-melanoma skin cancer',world:'Skin & Soft Tissue',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(nonmelanomaskincancerpilotPilotSource),tags:['BCC','SCC','basal cell','squamous cell'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:head-and-neck-embryology',lessonId:'pilot:head-and-neck-embryology',topic:'Head and neck embryology',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(headandneckembryologypilotPilotSource),tags:['embryology','pharyngeal arches','neural crest'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:surgical-treatment-of-migraine-headaches',lessonId:'pilot:surgical-treatment-of-migraine-headaches',topic:'Surgical treatment of migraine headaches',world:'Aesthetic Surgery',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(migrainesurgerypilotPilotSource),tags:['migraine','nerve decompression','trigger sites'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:craniosynostosis',lessonId:'pilot:craniosynostosis',topic:'Craniosynostosis',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(craniosynostosispilotPilotSource),tags:['craniosynostosis','suture','sagittal','coronal'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:craniofacial-clefts',lessonId:'pilot:craniofacial-clefts',topic:'Craniofacial clefts',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(craniofacialcleftspilotPilotSource),tags:['craniofacial cleft','Tessier','facial cleft'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:distraction-osteogenesis',lessonId:'pilot:distraction-osteogenesis',topic:'Distraction osteogenesis',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(distractionosteogenesispilotPilotSource),tags:['distraction osteogenesis','latency','activation','consolidation'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:cleft-lip',lessonId:'pilot:cleft-lip',topic:'Cleft lip',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(cleftlippilotPilotSource),tags:['cleft lip','Millard','rotation advancement'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:cleft-palate',lessonId:'pilot:cleft-palate',topic:'Cleft palate',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(cleftpalatepilotPilotSource),tags:['cleft palate','velopharyngeal','repair'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:pierre-robin-sequence',lessonId:'pilot:pierre-robin-sequence',topic:'Pierre Robin sequence',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(pierrerobinsequencepilotPilotSource),tags:['Pierre Robin','micrognathia','glossoptosis','airway'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:velopharyngeal-dysfunction',lessonId:'pilot:velopharyngeal-dysfunction',topic:'Velopharyngeal dysfunction',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(velopharyngealdysfunctionpilotPilotSource),tags:['velopharyngeal insufficiency','speech','nasendoscopy'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:microtia',lessonId:'pilot:microtia',topic:'Microtia',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(microtiapilotPilotSource),tags:['microtia','auricular reconstruction','atresia'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:prominent-ear',lessonId:'pilot:prominent-ear',topic:'Prominent ear',world:'Aesthetic Surgery',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(prominentearpilotPilotSource),tags:['otoplasty','prominent ear','antihelical fold'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:otoplasty',lessonId:'pilot:prominent-ear',topic:'Otoplasty',world:'Aesthetic Surgery',sectionTitle:'Shared Prominent Ear / Otoplasty lesson',kind:'interactive-pilot',text:extractPilotText(prominentearpilotPilotSource),tags:['otoplasty','prominent ear','antihelical fold'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:facial-soft-tissue-trauma',lessonId:'pilot:facial-soft-tissue-trauma',topic:'Facial soft-tissue trauma',world:'Trauma & Emergency',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(facialsofttissuetraumapilotPilotSource),tags:['facial laceration','soft tissue','facial nerve','parotid duct'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
  {id:'pilot:basic-oral-surgery',lessonId:'pilot:basic-oral-surgery',topic:'Basic oral surgery',world:'Head & Neck',sectionTitle:'Interactive pilot lesson',kind:'interactive-pilot',text:extractPilotText(basicoralsurgerypilotPilotSource),tags:['oral surgery','extraction','oral cavity'],sources:['PLASTQUEST interactive pilot lesson; source mapping retained in lesson content'],reviewStatus:'source-inspected'},
];
export const flashcardLessonCatalog = lessons;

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
  ...pearlsFlashcards.map(card => ({
    id: 'flashcard:' + card.id,
    flashcardId: card.id,
    flashcardQuestion: card.question,
    flashcardAnswer: card.answer,
    lessonId: card.lessonId,
    topic: card.topic,
    world: card.world,
    sectionTitle: card.sectionTitle,
    kind: 'flashcard',
    text: clean([card.question, card.answer, card.explanation, ...card.tags, card.sourceTitle, 'Chapter ' + card.sourceChapter, card.sourcePages].join(' ')),
    tags: [...card.tags, 'flashcard', 'Pearls of Wisdom'],
    sources: [card.sourceTitle + ' · Chapter ' + card.sourceChapter + ' · p. ' + card.sourcePages + ' · ' + card.sourceEdition],
    reviewStatus: card.sourceReviewStatus,
  })),
];
