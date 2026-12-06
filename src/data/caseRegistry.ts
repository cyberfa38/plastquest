import { cases, type CaseItem } from './caseCatalog';

export type CaseExperience =
  | 'gustilo'
  | 'radial-humerus'
  | 'facial-trauma-boss'
  | 'panfacial-boss'
  | 'universal'
  | 'detailed';

export type CaseRegistryEntry = CaseItem & { experience: CaseExperience };

export const DEFAULT_CASE_EXPERIENCE: CaseExperience = 'detailed';

/**
 * Case routing is declared once here. Unlisted catalog entries use the
 * detailed-case renderer; the six universal entries have structured content
 * in caseContent.ts and are used to exercise the reusable case engine.
 */
const caseExperienceOverrides: Record<string, CaseExperience> = {
  'trauma-humerus': 'radial-humerus',
  'trauma-ankle-3c': 'gustilo',
  'facial-trauma': 'facial-trauma-boss',
  'panfacial-trauma': 'panfacial-boss',
  'trauma-tibia-3c': 'universal',
  'hand-degloving': 'universal',
  'trauma-leg-middle': 'universal',
  'trauma-leg-distal': 'universal',
  'facial-trauma-nerve': 'universal',
  'trauma-plantar-crush': 'universal',
};

export const caseRegistry: CaseRegistryEntry[] = cases.map((caseItem) => ({
  ...caseItem,
  experience: caseExperienceOverrides[caseItem.id] ?? DEFAULT_CASE_EXPERIENCE,
}));

const casesById = new Map(caseRegistry.map((caseItem) => [caseItem.id, caseItem]));

export function getCaseById(id: string): CaseRegistryEntry | undefined {
  return casesById.get(id);
}

export function getCaseWorlds(): string[] {
  return ['All', ...new Set(caseRegistry.map((caseItem) => caseItem.world))];
}

export function getCasesByWorld(world: string): CaseRegistryEntry[] {
  return world === 'All'
    ? caseRegistry
    : caseRegistry.filter((caseItem) => caseItem.world === world);
}
