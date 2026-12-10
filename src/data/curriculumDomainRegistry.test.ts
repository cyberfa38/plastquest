import { describe, expect, it } from 'vitest';
import { getDomains, getTopicById, getTopicsByDomain, resolveLegacyTopicId } from './curriculumDomainRegistry';
import { resolveLegacyProgressTopicIds } from './legacyCurriculumProgress';

describe('curriculum registry read-only wrapper', () => {
  it('exposes all eight typed domains and 145 topics', () => {
    expect(getDomains()).toHaveLength(8);
    const allTopics = getDomains().flatMap(domain => getTopicsByDomain(domain.id));
    expect(allTopics).toHaveLength(145);
    expect(allTopics.every(topic => topic.legacyTitle === topic.title)).toBe(true);
    expect(getTopicById('facial-fractures')?.legacyTitle).toBe('Facial fractures');
  });
  it('resolves canonical titles, legacy world keys and known historic lesson labels', () => {
    expect(resolveLegacyTopicId('Wound healing')).toBe('wound-healing');
    expect(resolveLegacyTopicId('Head & Neck::Facial fractures')).toBe('facial-fractures');
    expect(resolveLegacyTopicId('study::Breast::Autologous breast reconstruction')).toBe('autologous-reconstruction');
    expect(resolveLegacyTopicId('Implant-based breast reconstruction')).toBe('implant-reconstruction');
    expect(resolveLegacyTopicId('Hand Surgery::Hand trauma')).toBe('hand-trauma');
    expect(resolveLegacyTopicId('Aesthetic::Brow Lift')).toBe('brow-lift');
    expect(resolveLegacyTopicId('Trauma::Nasal and ear trauma')).toBe('nasal-and-ear-trauma');
    expect(resolveLegacyTopicId('unknown-world::unreleased topic')).toBeUndefined();
  });
  it('projects actual persisted progress shapes without mutating or deleting legacy keys', () => {
    const completedTopics = ['Foundations::Wound healing', 'Breast::Autologous reconstruction', 'legacy-world::unknown topic'];
    const studyProgress = {
      'study::Head & Neck::Facial fractures': { mastery: 75 },
      'study::Breast::Autologous breast reconstruction': { mastery: 50 }
    };
    const beforeCompleted = [...completedTopics];
    const beforeStudy = Object.keys(studyProgress);
    const result = resolveLegacyProgressTopicIds({ completedTopics, studyProgress });
    expect(result).toEqual(['wound-healing', 'autologous-reconstruction', 'facial-fractures']);
    expect(completedTopics).toEqual(beforeCompleted);
    expect(Object.keys(studyProgress)).toEqual(beforeStudy);
  });
});
