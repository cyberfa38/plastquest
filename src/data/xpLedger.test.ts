import { describe, expect, it } from 'vitest';
import { mergeXPLedgers, normalizeXPLedger, reconcileXPUpdate } from './xpLedger';

describe('XP event ledger', () => {
  it('captures a local XP increase as one unique fallback event', () => {
    const previous = normalizeXPLedger({ xp: 100 });
    const next = reconcileXPUpdate(
      previous,
      { ...previous, xp: 135 },
      'device-a:event-1',
      '2026-12-10T08:00:00Z',
    );
    expect(next.xp).toBe(135);
    expect(next.xpBase).toBe(100);
    expect(next.xpEvents).toEqual([
      { id: 'device-a:event-1', amount: 35, createdAt: '2026-12-10T08:00:00Z', source: 'quest' },
    ]);
  });

  it('uses the same stable event ID and source for local XP and leaderboard delivery', () => {
    const previous = normalizeXPLedger({ xp: 100 });
    const next = reconcileXPUpdate(
      previous,
      { ...previous, xp: 110 },
      'topic:Breast::Melanoma',
      '2026-12-10T08:00:00Z',
      [{ id: 'topic:Breast::Melanoma', source: 'learn', amount: 10, metadata: { topic: 'Breast::Melanoma' } }],
    );
    expect(next.xp).toBe(110);
    expect(next.xpEvents).toEqual([
      {
        id: 'topic:Breast::Melanoma',
        amount: 10,
        createdAt: '2026-12-10T08:00:00Z',
        source: 'learn',
        metadata: { topic: 'Breast::Melanoma' },
      },
    ]);
  });

  it('keeps one-time achievement rewards on deterministic ledger IDs', () => {
    const previous = normalizeXPLedger({ xp: 100 });
    const next = reconcileXPUpdate(
      previous,
      { ...previous, xp: 160 },
      'unused-random-id',
      '2026-12-10T08:00:00Z',
      [{ id: 'achievement:first-topic', source: 'achievement', amount: 50 }],
    );
    expect(next.xp).toBe(160);
    expect(next.xpEvents[0]).toMatchObject({
      id: 'achievement:first-topic',
      amount: 50,
      source: 'achievement',
    });
    expect(next.xpEvents[1]).toMatchObject({ id: 'unused-random-id', amount: 10, source: 'quest' });
  });

  it('does not create a second event for an increase already represented by merged events', () => {
    const previous = normalizeXPLedger({
      xp: 110,
      xpBase: 100,
      xpEvents: [{ id: 'device-a:event-1', amount: 10, createdAt: '2026-12-10T08:00:00Z', source: 'learn' }],
    });
    const merged = {
      xp: 150,
      xpBase: 100,
      xpEvents: [
        ...previous.xpEvents,
        { id: 'device-b:event-1', amount: 40, createdAt: '2026-12-10T08:05:00Z', source: 'case' as const },
      ],
    };
    const next = reconcileXPUpdate(previous, merged, 'unneeded-new-event', '2026-12-10T08:06:00Z');
    expect(next.xp).toBe(150);
    expect(next.xpEvents).toHaveLength(2);
  });

  it('keeps a legacy XP total as its baseline', () => {
    expect(normalizeXPLedger({ xp: 788 })).toEqual({
      xp: 788,
      xpBase: 788,
      xpEvents: [],
    });
  });
  it('preserves local-only events through normalization and cross-device merges', () => {
    const local = normalizeXPLedger({
      xp: 125, xpBase: 100,
      xpEvents: [{ id: 'flap-drill:2026-12-11', amount: 25, createdAt: '2026-12-11T08:00:00Z', source: 'recall', localOnly: true }],
    });
    expect(local.xpEvents[0].localOnly).toBe(true);
    const merged = mergeXPLedgers(local, { xp: 125, xpBase: 100, xpEvents: [] });
    expect(merged.xpEvents[0].localOnly).toBe(true);
    const duplicateMerge = mergeXPLedgers(local, { xp: 125, xpBase: 100, xpEvents: [{ id: 'flap-drill:2026-12-11', amount: 25, createdAt: '2026-12-11T08:00:00Z', source: 'recall' }] });
    expect(duplicateMerge.xpEvents[0].localOnly).toBe(true);
  });

  it('does not mint a duplicate event when a server baseline and achievement event arrive together', () => {
    const previous = normalizeXPLedger({ xp: 100, xpBase: 100, xpEvents: [] });
    const next = reconcileXPUpdate(
      previous,
      { ...previous, xp: 175, xpBase: 150 },
      'unused-fallback',
      '2026-12-11T08:00:00Z',
      [{ id: 'achievement:first-topic', source: 'achievement', amount: 25 }],
    );
    expect(next.xp).toBe(175);
    expect(next.xpBase).toBe(150);
    expect(next.xpEvents).toHaveLength(1);
    expect(next.xpEvents[0]).toMatchObject({ id: 'achievement:first-topic', amount: 25, source: 'achievement' });
  });

});
