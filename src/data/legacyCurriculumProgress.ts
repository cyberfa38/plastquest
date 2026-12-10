import { resolveLegacyTopicId } from './curriculumDomainRegistry';

/**
 * Read-only projection of legacy progress keys into immutable topic IDs.
 * The input object/arrays are never modified and original storage keys remain intact.
 */
export function resolveLegacyProgressTopicIds(progress: {
  readonly completedTopics?: readonly string[];
  readonly studyProgress?: Readonly<Record<string, unknown>>;
}): readonly string[] {
  const ids = new Set<string>();
  for (const key of progress.completedTopics ?? []) {
    const id = resolveLegacyTopicId(key);
    if (id) ids.add(id);
  }
  for (const key of Object.keys(progress.studyProgress ?? {})) {
    const id = resolveLegacyTopicId(key);
    if (id) ids.add(id);
  }
  return [...ids];
}
