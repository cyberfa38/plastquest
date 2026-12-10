import rawRegistry from './curriculumDomainRegistry.json';

export type DomainId = "foundations" | "skin-soft-tissue" | "head-neck" | "breast" | "trunk-lower-extremity" | "hand-upper-extremity" | "aesthetic-surgery" | "trauma-emergency";
export type SubZoneId = "core-principles" | "wounds-scars-burns" | "skin-oncology-vascular" | "craniofacial-congenital" | "head-neck-oncology" | "facial-reconstruction" | "breast-surgery" | "trunk-perineum-lower-limb" | "hand-trauma-tendon-nerve" | "elective-reconstructive-hand" | "facial-aesthetics" | "body-contouring-nonsurgical" | "initial-assessment-emergency" | "orthoplastic-extremity-trauma" | "facial-special-trauma";
export type DonorRegionId = "thigh_anterolateral" | "abdomen_anterior" | "lower_leg_lateral" | "forearm_volar" | "back_posterior" | "thigh_medial" | "scapular_posterior" | "calf_posterior" | "groin_anterior" | "thorax_lateral" | "iliac_crest";
export type BodyView = "anterior" | "both" | "posterior";

export type RegistrySubZone = {
  readonly id: SubZoneId;
  readonly name: string;
};
export type RegistryDomain = {
  readonly id: DomainId;
  readonly name: string;
  readonly emoji: string;
  readonly activeCaseCount: number;
  readonly subZones: readonly RegistrySubZone[];
  readonly bossEligibility: {
    readonly minCasesPassed: number;
    readonly caseDriven: { readonly enabled: boolean; readonly minScore: number };
  };
};
export type RegistryTopic = {
  readonly topicId: string;
  readonly title: string;
  readonly legacyTitle: string;
  readonly primaryDomainId: DomainId;
  readonly subZoneId: SubZoneId;
};
export type RegistryFlap = {
  readonly flapId: string;
  readonly donorRegionId: DonorRegionId;
  readonly bodyView: BodyView;
  readonly recipientRegions: readonly string[];
  readonly linkedTopicIds: readonly string[];
  readonly linkedCaseIds: readonly string[];
  readonly visualKeys: readonly string[];
};

type RegistryShape = {
  readonly version: number;
  readonly sourceOfTruthStatus: string;
  readonly domains: readonly RegistryDomain[];
  readonly topics: readonly Omit<RegistryTopic, 'legacyTitle'>[];
  readonly flaps: readonly RegistryFlap[];
};
const registry = rawRegistry as unknown as RegistryShape;

const topics: readonly RegistryTopic[] = registry.topics.map(topic => ({ ...topic, legacyTitle: topic.title }));
const topicById = new Map(topics.map(topic => [topic.topicId, topic]));
const normalize = (value: string) => value.normalize('NFKC').trim().toLocaleLowerCase('en').replace(/[’']/g, "'").replace(/\s+/g, ' ');

const legacyTitleAliases: Readonly<Record<string, string>> = {
  'autologous breast reconstruction': 'autologous-reconstruction',
  'implant-based breast reconstruction': 'implant-reconstruction',
  'secondary breast reconstruction': 'secondary-reconstruction',
  'nasal and ear trauma': 'nasal-and-ear-trauma',
  'facial soft-tissue trauma': 'facial-soft-tissue-trauma',
  'otoplasty': 'otoplasty'
};
const topicIdByLegacyTitle = new Map<string, string>();
for (const topic of registry.topics) topicIdByLegacyTitle.set(normalize(topic.title), topic.topicId);
for (const [legacyTitle, topicId] of Object.entries(legacyTitleAliases)) {
  if (topicById.has(topicId)) topicIdByLegacyTitle.set(normalize(legacyTitle), topicId);
}

export function getDomains(): readonly RegistryDomain[] {
  return registry.domains;
}

export function getTopicById(topicId: string): RegistryTopic | undefined {
  return topicById.get(topicId);
}

export function getTopicsByDomain(domainId: DomainId): readonly RegistryTopic[] {
  return topics.filter(topic => topic.primaryDomainId === domainId);
}

/** Resolves a legacy title or persisted world::title key without mutating storage. */
export function resolveLegacyTopicId(value: string): string | undefined {
  const input = value.trim();
  if (!input) return undefined;
  if (topicById.has(input)) return input;
  const segments = input.split('::').map(part => part.trim()).filter(Boolean);
  const candidate = segments.length ? segments[segments.length - 1] : input;
  return topicIdByLegacyTitle.get(normalize(candidate));
}
