import { describe, expect, it } from 'vitest';
import catalogue from './institutions.tr.v1.json';
import { searchTurkeyInstitutions, type TurkeyInstitutionCatalogue } from './institutionSearch';

const data = catalogue as TurkeyInstitutionCatalogue;

describe('Turkey institution catalogue search', () => {
  it.each([
    ['Mer', 'university', 'Mersin Üniversitesi'],
    ['Cer', 'university', 'İstanbul Üniversitesi-Cerrahpaşa'],
    ['Cerrahpasa', 'university', 'İstanbul Üniversitesi-Cerrahpaşa'],
    ['Katip', 'university', 'İzmir Katip Çelebi Üniversitesi'],
    ['Medipol', 'university', 'İstanbul Medipol Üniversitesi'],
    ['Dokuz Eylul', 'university', 'Dokuz Eylül Üniversitesi'],
    ['Tarsus', 'university', 'Tarsus Üniversitesi'],
    ['Amasya', 'university', 'Amasya Üniversitesi'],
  ])('finds %s in the university catalogue', (query, type, expected) => {
    const results = searchTurkeyInstitutions(data, query, type as 'university', 20);
    expect(results.map(item => item.name)).toContain(expected);
  });

  it('returns hospitals separately from universities', () => {
    const results = searchTurkeyInstitutions(data, 'Mersin', 'hospital', 30);
    expect(results.some(item => item.name.includes('Mersin Üniversitesi Sağlık'))).toBe(true);
    expect(results.every(item => item.type === 'hospital')).toBe(true);
  });

  it('does not include ROR provider aliases in the static snapshot', () => {
    expect(data.institutions.some(item => item.source === 'ROR')).toBe(false);
    const zonguldak = data.institutions.filter(item => item.name.includes('Zonguldak'));
    expect(zonguldak.some(item => item.name.includes('Bülent Ecevit'))).toBe(true);
    expect(zonguldak.some(item => item.aliases.some(alias => alias.name === 'Zonguldak Bülent Ecevit University'))).toBe(false);
  });
});
