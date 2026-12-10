import { describe, expect, it } from 'vitest';
import { freeFlaps } from '../src/data/freeFlapAtlas';
import {
  createFreeFlapDrills,
  hasAnatomicalRootCollision,
  normalizeDrillText,
} from '../src/engines/freeFlapDrillEngine';

describe('Free Flap Drill Engine', () => {
  it('generates the expected 28 questions from the 12 flap records', () => {
    const drills = createFreeFlapDrills(freeFlaps, 'phase-0');
    expect(freeFlaps).toHaveLength(12);
    expect(drills).toHaveLength(28);
    expect(drills.filter((drill) => drill.kind === 'pedicle')).toHaveLength(12);
    expect(drills.filter((drill) => drill.kind === 'indication')).toHaveLength(12);
    expect(drills.filter((drill) => drill.kind === 'mathes')).toHaveLength(4);
  });

  it('keeps four unique options and a resolvable correctOptionId in every question', () => {
    for (const drill of createFreeFlapDrills(freeFlaps, 'unique-options')) {
      expect(drill.options).toHaveLength(4);
      expect(new Set(drill.options.map((option) => normalizeDrillText(option.text))).size).toBe(4);
      expect(drill.options.filter((option) => option.id === drill.correctOptionId)).toHaveLength(1);
    }
  });

  it('uses distractors from other flap records for pedicle and indication questions', () => {
    const drills = createFreeFlapDrills(freeFlaps, 'data-driven');
    for (const drill of drills) {
      if (drill.kind === 'mathes') continue;
      const correct = drill.options.find((option) => option.id === drill.correctOptionId);
      expect(correct).toBeDefined();
      const otherFlaps = freeFlaps.filter((flap) => flap.id !== drill.flapId);
      const sourceValues = drill.kind === 'pedicle'
        ? otherFlaps.map((flap) => normalizeDrillText(flap.pedicle))
        : otherFlaps.flatMap((flap) => flap.indications.map(normalizeDrillText));
      for (const option of drill.options.filter((item) => item.id !== drill.correctOptionId)) {
        expect(sourceValues).toContain(normalizeDrillText(option.text));
      }
    }
  });

  it('rejects normalized duplicate, substring and named anatomical-root collisions', () => {
    expect(normalizeDrillText('Radial-artery, and Venae Comitantes')).toBe('radial artery and venae comitantes');
    expect(hasAnatomicalRootCollision('Radial artery and venae comitantes', 'radial-artery')).toBe(true);
    expect(hasAnatomicalRootCollision('Peroneal artery', 'The peroneal artery with venae comitantes')).toBe(true);
    expect(hasAnatomicalRootCollision('Thoracodorsal artery', 'Thoracodorsal artery branches')).toBe(true);
    expect(hasAnatomicalRootCollision('Radial artery', 'Ulnar artery')).toBe(false);
  });

  it('contains no anatomical-root collision between a correct answer and its distractors', () => {
    for (const drill of createFreeFlapDrills(freeFlaps, 'collision-audit')) {
      const correct = drill.options.find((option) => option.id === drill.correctOptionId);
      expect(correct).toBeDefined();
      for (const option of drill.options.filter((item) => item.id !== drill.correctOptionId)) {
        expect(
          hasAnatomicalRootCollision(correct!.text, option.text),
          `${drill.id}: "${correct!.text}" collides with "${option.text}"`,
        ).toBe(false);
      }
    }
  });

  it('balances correct answers across A, B, C and D', () => {
    const drills = createFreeFlapDrills(freeFlaps, 'balanced-answers');
    const distribution = [0, 0, 0, 0];
    for (const drill of drills) {
      const correctIndex = drill.options.findIndex((option) => option.id === drill.correctOptionId);
      expect(correctIndex).toBeGreaterThanOrEqual(0);
      distribution[correctIndex] += 1;
    }
    expect(distribution).toEqual([7, 7, 7, 7]);
    const positions = drills.map((drill) => drill.options.findIndex((option) => option.id === drill.correctOptionId));
    expect(positions).not.toEqual(positions.map((_, index) => index % 4));
  });

  it('keeps Mathes–Nahai questions on the same correctOptionId contract with unique Type I–V choices', () => {
    const mathesDrills = createFreeFlapDrills(freeFlaps, 'mathes-contract').filter((drill) => drill.kind === 'mathes');
    expect(mathesDrills).toHaveLength(4);
    for (const drill of mathesDrills) {
      const optionTexts = drill.options.map((option) => option.text);
      expect(new Set(optionTexts).size).toBe(4);
      expect(optionTexts.every((option) => /^Type [1-5]$/.test(option))).toBe(true);
      const correct = drill.options.filter((option) => option.id === drill.correctOptionId);
      expect(correct).toHaveLength(1);
      expect(correct[0].text).toBe(drill.explanation.split(':')[0]);
    }
  });

  it('produces identical questions, options and answer positions for the same seed', () => {
    expect(createFreeFlapDrills(freeFlaps, 20261210)).toEqual(
      createFreeFlapDrills(freeFlaps, 20261210),
    );
    expect(createFreeFlapDrills(freeFlaps, 'seed-a')).not.toEqual(
      createFreeFlapDrills(freeFlaps, 'seed-b'),
    );
  });
});
