import { describe, expect, it } from 'vitest';
import { filterFreeFlaps, freeFlaps } from './freeFlapAtlas';

describe('Free Flap Atlas editorial and search integrity', () => {
  it('contains no learner-facing source narration or provenance leakage', () => {
    expect(JSON.stringify(freeFlaps)).not.toMatch(/inspected source|the source\\b|according to|chapter\\s+\\d+|janis|uems/i);
  });

  it('searches dominant and secondary pedicles, nerves and clinical indications', () => {
    expect(filterFreeFlaps(freeFlaps, { query: 'thoracodorsal' }).map(flap => flap.id)).toEqual(expect.arrayContaining(['ld', 'serratus']));
    expect(filterFreeFlaps(freeFlaps, { query: 'peroneal' }).map(flap => flap.id)).toContain('fibula');
    expect(filterFreeFlaps(freeFlaps, { query: 'deep inferior epigastric' }).map(flap => flap.id)).toContain('diep');
    expect(filterFreeFlaps(freeFlaps, { query: 'lateral circumflex femoral' }).map(flap => flap.id)).toContain('alt');
    expect(filterFreeFlaps(freeFlaps, { query: 'circumflex' }).length).toBeGreaterThan(1);
  });

  it('combines region, tissue and Mathes–Nahai filters', () => {
    const result = filterFreeFlaps(freeFlaps, { region: 'Breast & Trunk', tissue: 'Muscle', mathes: 5 });
    expect(result.map(flap => flap.id)).toEqual(['ld']);
  });

  it('keeps every flap structurally complete with unique IDs', () => {
    expect(new Set(freeFlaps.map(flap => flap.id)).size).toBe(freeFlaps.length);
    for (const flap of freeFlaps) {
      expect(flap.id.trim()).not.toBe('');
      expect(flap.pedicle.trim()).not.toBe('');
      expect(flap.indications.length).toBeGreaterThan(0);
      expect(flap.morbidity.length).toBeGreaterThan(0);
      expect(flap.pearls.length).toBeGreaterThan(0);
    }
  });
});
