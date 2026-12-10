import { afterEach, describe, expect, it, vi } from 'vitest';
import { queueRankingXPBatch } from './ranking';

describe('leaderboard XP event queue', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('splits a reward into server-approved chunks and remembers sent IDs', async () => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    vi.stubGlobal('navigator', { onLine: true });
    const requests: { amount: number; idempotencyKey: string }[] = [];
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      requests.push({ amount: body.amount, idempotencyKey: body.idempotencyKey });
      return new Response(JSON.stringify({ awarded: body.amount }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }));

    const event = { source: 'learn' as const, amount: 25, idempotencyKey: 'topic:test' };
    await queueRankingXPBatch('user-1', event);
    await queueRankingXPBatch('user-1', event);

    expect(requests).toEqual([
      { amount: 10, idempotencyKey: 'topic:test:part:1' },
      { amount: 10, idempotencyKey: 'topic:test:part:2' },
      { amount: 5, idempotencyKey: 'topic:test:part:3' },
    ]);
  });
});
