import { useEffect, useState, type ComponentType } from 'react';

type PilotProps = { onComplete: () => void };
type PilotComponent = ComponentType<PilotProps>;
type PilotModule = { default: PilotComponent };
type PilotLoader = () => Promise<PilotModule>;

/**
 * Single registration point for source-reviewed interactive pilot lessons.
 * Literal dynamic imports keep interactive pilots out of the initial Study Room bundle.
 */
const pilotLessonCatalog: Record<string, PilotLoader> = {
  'Reconstructive ladder': () => import('./ReconstructivePrinciplesPilot'),
  'Tissue expansion': () => import('./TissueExpansionPilot'),
  'Vascularized composite allografts and transplant immunology': () => import('./VcaTransplantImmunologyPilot'),
  'Microsurgery': () => import('./MicrosurgeryPilot'),
  'Biomaterials': () => import('./BiomaterialsPilot'),
  'Negative Pressure Wound Therapy': () => import('./NegativePressureWoundTherapyPilot'),
  'Lasers': () => import('./LasersPilot'),
  'Anesthesia': () => import('./AnesthesiaPilot'),
  'Pain management in plastic surgery': () => import('./PainManagementPilot'),
  'Photography': () => import('./PhotographyPilot'),
  'Complication prevention': () => import('./ComplicationPreventionPilot'),
  'Skin anatomy': () => import('./SkinAnatomyPilot'),
  'Wound closure': () => import('./WoundClosurePilot'),
  'Scar management': () => import('./ScarManagementPilot'),
  'Skin grafting': () => import('./SkinGraftingPilot'),
  'Benign and Premalignant Skin Lesions': () => import('./SkinCancerMelanomaPilot'),
  'Burns': () => import('./BurnsPilot'),
  'Vascular anomalies': () => import('./VascularAnomaliesPilot'),
  'Congenital melanocytic nevi': () => import('./CongenitalMelanocyticNeviPilot'),
  'Melanoma': () => import('./MelanomaPilot'),
  'Non-melanoma skin cancer': () => import('./NonMelanomaSkinCancerPilot'),
  'Head and neck embryology': () => import('./HeadAndNeckEmbryologyPilot'),
  'Surgical treatment of migraine headaches': () => import('./MigraineSurgeryPilot'),
  'Craniosynostosis': () => import('./CraniosynostosisPilot'),
  'Craniofacial clefts': () => import('./CraniofacialCleftsPilot'),
  'Distraction osteogenesis': () => import('./DistractionOsteogenesisPilot'),
  'Cleft lip': () => import('./CleftLipPilot'),
  'Cleft palate': () => import('./CleftPalatePilot'),
  'Pierre Robin sequence': () => import('./PierreRobinSequencePilot'),
  'Velopharyngeal dysfunction': () => import('./VelopharyngealDysfunctionPilot'),
  'Microtia': () => import('./MicrotiaPilot'),
  'Prominent ear': () => import('./ProminentEarPilot'),
  'Otoplasty': () => import('./ProminentEarPilot'),
  'Facial soft-tissue trauma': () => import('./FacialSoftTissueTraumaPilot'),
  'Basic oral surgery': () => import('./BasicOralSurgeryPilot'),
};

export function isPilotLessonTopic(topic: string): boolean {
  return Object.prototype.hasOwnProperty.call(pilotLessonCatalog, topic);
}

export function PilotLessonHost({ topic, onComplete }: { topic: string; onComplete: () => void }) {
  const [Lesson, setLesson] = useState<PilotComponent | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLesson(null);
    setFailed(false);
    const loader = pilotLessonCatalog[topic];
    if (!loader) return () => { active = false; };
    void loader().then(module => {
      if (active) setLesson(() => module.default);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [topic]);

  if (failed) return <section className="exam-empty" role="alert">Interactive lesson could not be loaded. Please try again.</section>;
  if (!Lesson) return <div className="module-loading" role="status" aria-live="polite">Loading interactive lesson…</div>;
  return <Lesson onComplete={onComplete} />;
}
