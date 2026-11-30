/**
 * PLASTQUEST source crosswalk and curriculum registry.
 * Mapping fields intentionally remain "unmapped" until checked against the actual
 * Essentials of Plastic Surgery edition and UEMS 2024 curriculum documents.
 */
export type SourceMappingStatus = 'unmapped' | 'source-mapped' | 'reviewed' | 'learning-ready';
export type CurriculumSource = {
  sourceId: 'essentials' | 'uems-2024' | 'case-bank' | 'guideline';
  title: string;
  editionOrVersion?: string;
  chapter?: string;
  section?: string;
  pages?: string;
  url?: string;
  verified: boolean;
  note?: string;
};
export type CurriculumNode = {
  id: string;
  domain: string;
  topic: string;
  objectives: string[];
  prerequisites: string[];
  sourceStatus: SourceMappingStatus;
  sources: CurriculumSource[];
  uemsCompetencies: string[];
  contentChecklist: {
    coreKnowledge: boolean;
    anatomy: boolean;
    assessmentAndClassification: boolean;
    principlesAndOptions: boolean;
    operativePrinciples: boolean;
    complications: boolean;
    outcomesAndFollowUp: boolean;
    case: boolean;
    recall: boolean;
    oralPresentation: boolean;
    examinerDefence: boolean;
    spacedReview: boolean;
  };
};

const topicSeed: { domain: string; topics: string[] }[] = [
  { domain: 'Congenital', topics: ['Cleft lip and palate','Craniosynostosis','Pierre Robin sequence','Microtia and ear reconstruction','Hypospadias','Vascular anomalies'] },
  { domain: 'Trauma', topics: ['ATLS and primary survey','Facial fractures','Nasal trauma','Soft-tissue injuries','Tendon and nerve injuries','Mangling hand and limb'] },
  { domain: 'Burns', topics: ['Burn assessment and TBSA','Fluid resuscitation','Inhalation injury','Escharotomy','Burn wound excision and grafting','Scar management'] },
  { domain: 'Hand Surgery', topics: ['Hand anatomy and examination','Flexor tendon injuries','Extensor tendon injuries','Peripheral nerve injuries','Fractures and dislocations','Replantation and revascularisation'] },
  { domain: 'Tumours', topics: ['Melanoma','Non-melanoma skin cancer','Soft-tissue sarcoma','DFSP','Benign lesions','Margins and reconstruction'] },
  { domain: 'Reconstruction', topics: ['Reconstructive ladder','Skin grafts','Local flaps','Regional flaps','Free flap principles','Flap monitoring and complications'] },
  { domain: 'Aesthetic', topics: ['Facial anatomy','Rhinoplasty principles','Blepharoplasty','Facelift and neck lift','Body contouring','Aesthetic complications'] },
  { domain: 'Breast', topics: ['Breast assessment','Breast cancer and MDT','Oncoplastic techniques','Implant reconstruction','Autologous reconstruction','Breast reduction and mastopexy'] },
];

const emptyChecklist = {
  coreKnowledge: false, anatomy: false, assessmentAndClassification: false,
  principlesAndOptions: false, operativePrinciples: false, complications: false,
  outcomesAndFollowUp: false, case: false, recall: false,
  oralPresentation: false, examinerDefence: false, spacedReview: false,
};

export const curriculumRegistry: CurriculumNode[] = topicSeed.flatMap(({domain, topics}) =>
  topics.map((topic) => ({
    id: domain.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '--' + topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    domain,
    topic,
    objectives: [],
    prerequisites: [],
    sourceStatus: 'unmapped' as const,
    sources: [],
    uemsCompetencies: [],
    contentChecklist: { ...emptyChecklist },
  }))
);

export const sourceMappingStatusOrder: SourceMappingStatus[] = [
  'unmapped', 'source-mapped', 'reviewed', 'learning-ready',
];

export function getCurriculumNode(domain: string, topic: string): CurriculumNode | undefined {
  return curriculumRegistry.find((node) => node.domain === domain && node.topic === topic);
}

export function getCurriculumCoverage() {
  const total = curriculumRegistry.length;
  const counts = sourceMappingStatusOrder.reduce((acc, status) => {
    acc[status] = curriculumRegistry.filter((node) => node.sourceStatus === status).length;
    return acc;
  }, {} as Record<SourceMappingStatus, number>);
  return { total, counts, mapped: total - counts.unmapped, learningReady: counts['learning-ready'] };
}

export function isLearningReady(node: CurriculumNode): boolean {
  return node.sourceStatus === 'learning-ready'
    && node.sources.some((source) => source.sourceId === 'essentials' && source.verified)
    && Object.values(node.contentChecklist).every(Boolean);
}
