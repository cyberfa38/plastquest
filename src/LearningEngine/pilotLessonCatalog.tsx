import type { ComponentType } from 'react';
import ReconstructivePrinciplesPilot from './ReconstructivePrinciplesPilot';
import HandExaminationPilot from './HandExaminationPilot';
import FlexorTendonPilot from './FlexorTendonPilot';
import ExtensorTendonPilot from './ExtensorTendonPilot';
import PeripheralNervePilot from './PeripheralNervePilot';
import HandFracturesPilot from './HandFracturesPilot';
import TissueExpansionPilot from './TissueExpansionPilot';
import VcaTransplantImmunologyPilot from './VcaTransplantImmunologyPilot';
import MicrosurgeryPilot from './MicrosurgeryPilot';
import BiomaterialsPilot from './BiomaterialsPilot';
import NegativePressureWoundTherapyPilot from './NegativePressureWoundTherapyPilot';
import LasersPilot from './LasersPilot';
import AnesthesiaPilot from './AnesthesiaPilot';
import PainManagementPilot from './PainManagementPilot';
import PhotographyPilot from './PhotographyPilot';
import ComplicationPreventionPilot from './ComplicationPreventionPilot';
import SkinAnatomyPilot from './SkinAnatomyPilot';
import WoundClosurePilot from './WoundClosurePilot';
import ScarManagementPilot from './ScarManagementPilot';
import SkinGraftingPilot from './SkinGraftingPilot';
import SkinCancerMelanomaPilot from './SkinCancerMelanomaPilot';
import BurnsPilot from './BurnsPilot';
import VascularAnomaliesPilot from './VascularAnomaliesPilot';
import CongenitalMelanocyticNeviPilot from './CongenitalMelanocyticNeviPilot';
import GiantHairyNevusPilot from './GiantHairyNevusPilot';
import MelanomaPilot from './MelanomaPilot';
import NonMelanomaSkinCancerPilot from './NonMelanomaSkinCancerPilot';
import HeadAndNeckEmbryologyPilot from './HeadAndNeckEmbryologyPilot';
import MigraineSurgeryPilot from './MigraineSurgeryPilot';
import CraniosynostosisPilot from './CraniosynostosisPilot';
import CraniofacialCleftsPilot from './CraniofacialCleftsPilot';
import DistractionOsteogenesisPilot from './DistractionOsteogenesisPilot';
import CleftLipPilot from './CleftLipPilot';
import CleftPalatePilot from './CleftPalatePilot';
import VelopharyngealDysfunctionPilot from './VelopharyngealDysfunctionPilot';
import MicrotiaPilot from './MicrotiaPilot';
import ProminentEarPilot from './ProminentEarPilot';
import FacialSoftTissueTraumaPilot from './FacialSoftTissueTraumaPilot';
import BasicOralSurgeryPilot from './BasicOralSurgeryPilot';
import PierreRobinSequencePilot from './PierreRobinSequencePilot';

type PilotProps = { onComplete: () => void };
type PilotComponent = ComponentType<PilotProps>;

/**
 * Single registration point for source-reviewed interactive pilot lessons.
 * Keep keys aligned with the visible curriculum topic labels.
 */
const pilotLessonCatalog: Record<string, PilotComponent> = {
  'Reconstructive ladder': ReconstructivePrinciplesPilot,
  'Tissue expansion': TissueExpansionPilot,
  'Vascularized composite allografts and transplant immunology': VcaTransplantImmunologyPilot,
  'Microsurgery': MicrosurgeryPilot,
  'Biomaterials': BiomaterialsPilot,
  'Negative Pressure Wound Therapy': NegativePressureWoundTherapyPilot,
  'Lasers': LasersPilot,
  'Anesthesia': AnesthesiaPilot,
  'Pain management in plastic surgery': PainManagementPilot,
  'Photography': PhotographyPilot,
  'Complication prevention': ComplicationPreventionPilot,
  'Skin anatomy': SkinAnatomyPilot,
  'Wound closure': WoundClosurePilot,
  'Scar management': ScarManagementPilot,
  'Skin grafting': SkinGraftingPilot,
  'Skin cancer and melanoma': SkinCancerMelanomaPilot,
  'Burns': BurnsPilot,
  'Vascular anomalies': VascularAnomaliesPilot,
  'Congenital melanocytic nevi': CongenitalMelanocyticNeviPilot,
  'Giant hairy nevus': GiantHairyNevusPilot,
  'Melanoma': MelanomaPilot,
  'Non-melanoma skin cancer': NonMelanomaSkinCancerPilot,
  'Head and neck embryology': HeadAndNeckEmbryologyPilot,
  'Surgical treatment of migraine headaches': MigraineSurgeryPilot,
  'Craniosynostosis': CraniosynostosisPilot,
  'Craniofacial clefts': CraniofacialCleftsPilot,
  'Distraction osteogenesis': DistractionOsteogenesisPilot,
  'Cleft lip': CleftLipPilot,
  'Cleft palate': CleftPalatePilot,
  'Pierre Robin sequence': PierreRobinSequencePilot,
  'Velopharyngeal dysfunction': VelopharyngealDysfunctionPilot,
  'Microtia': MicrotiaPilot,
  'Prominent ear': ProminentEarPilot,
  'Facial soft-tissue trauma': FacialSoftTissueTraumaPilot,
  'Basic oral surgery': BasicOralSurgeryPilot,
  'Basic hand examination': HandExaminationPilot,
  'Flexor tendon injuries': FlexorTendonPilot,
  'Extensor tendon injuries': ExtensorTendonPilot,
  'Peripheral nerve injuries': PeripheralNervePilot,
  'Fractures and dislocations': HandFracturesPilot,
};

export function getPilotLessonComponent(topic: string): PilotComponent | undefined {
  return pilotLessonCatalog[topic];
}

export function PilotLessonHost({ topic, onComplete }: { topic: string; onComplete: () => void }) {
  const Lesson = getPilotLessonComponent(topic);
  if (!Lesson) return null;
  return <Lesson onComplete={onComplete} />;
}
