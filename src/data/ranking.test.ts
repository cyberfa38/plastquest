import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushRankingXP, queueRankingXP, queueRankingXPBatch } from './ranking';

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

  it('keeps an event queued until tomorrow when the combined XP cap is reached', async () => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    vi.stubGlobal('navigator', { onLine: true });
    vi.stubGlobal('fetch', vi.fn(async () => new Response(
      JSON.stringify({ error: 'daily_xp_global_cap', cap: 500 }),
      { status: 429, headers: { 'content-type': 'application/json' } },
    )));
    values.set('plastquest-ranking-xp-queue:user-global-cap', JSON.stringify([{
      source: 'case', amount: 30, idempotencyKey: 'case:global-cap-event',
    }]));
    const result = await flushRankingXP('user-global-cap');
    const queue = JSON.parse(values.get('plastquest-ranking-xp-queue:user-global-cap') || '[]');
    expect(result).toEqual({ sent: 0, pending: 1 });
    expect(queue).toHaveLength(1);
    expect(queue[0].retryAfter).toBeGreaterThan(Date.now());
  });

  it('does not lose an event enqueued while another event is being sent', async () => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    vi.stubGlobal('navigator', { onLine: true });
    let releaseFirst!: (response: Response) => void;
    let signalFirstStarted!: () => void;
    const firstStarted = new Promise<void>(resolve => { signalFirstStarted = resolve; });
    const requests: string[] = [];
    vi.stubGlobal('fetch', vi.fn((_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      requests.push(body.idempotencyKey);
      if (requests.length === 1) {
        signalFirstStarted();
        return new Promise<Response>(resolve => { releaseFirst = resolve; });
      }
      return Promise.resolve(new Response(JSON.stringify({ awarded: body.amount }), { status: 200 }));
    }));

    const first = queueRankingXP('user-2', { source: 'learn', amount: 10, idempotencyKey: 'event-one' });
    await firstStarted;
    const second = queueRankingXP('user-2', { source: 'case', amount: 30, idempotencyKey: 'event-two' });
    releaseFirst(new Response(JSON.stringify({ awarded: 10 }), { status: 200 }));

    await Promise.all([first, second]);
    expect(requests).toEqual(['event-one', 'event-two']);
    expect(JSON.parse(values.get('plastquest-ranking-xp-queue:user-2') || '[]')).toEqual([]);
  });
});
