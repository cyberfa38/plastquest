import type { RankingXPSource } from './ranking';

export type XPEvent = {
  id: string;
  amount: number;
  createdAt: string;
  source?: RankingXPSource;
  metadata?: Record<string, unknown>;
  localOnly?: boolean;
};
export type XPEventMeta = Pick<XPEvent, 'id' | 'amount' | 'source' | 'metadata' | 'localOnly'>;

type XPState = {
  xp?: unknown;
  xpBase?: unknown;
  xpEvents?: unknown;
};

const safeNumber = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;

const validSources: RankingXPSource[] = ['learn', 'recall', 'case', 'oral', 'review', 'boss', 'quest', 'achievement'];

export function cleanXPEvents(value: unknown): XPEvent[] {
  if (!Array.isArray(value)) return [];
  const events = new Map<string, XPEvent>();
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    if (typeof candidate.id !== 'string' || !candidate.id.trim()) continue;
    const amount = safeNumber(candidate.amount);
    if (!amount) continue;
    // Events created by the first ledger release predate source metadata.
    // Route those safely through the general quest cap so they are not stranded.
    const source = validSources.includes(candidate.source as RankingXPSource)
      ? candidate.source as RankingXPSource
      : 'quest';
    const metadata = candidate.metadata && typeof candidate.metadata === 'object' && !Array.isArray(candidate.metadata)
      ? candidate.metadata as Record<string, unknown>
      : undefined;
    events.set(candidate.id, {
      id: candidate.id,
      amount,
      createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : '',
      source,
      ...(metadata ? { metadata } : {}),
      ...(candidate.localOnly === true ? { localOnly: true } : {}),
    });
  }
  return [...events.values()];
}

export const totalXPEvents = (events: XPEvent[]) =>
  events.reduce((total, event) => total + event.amount, 0);

/** Upgrade legacy snapshots without changing their existing XP total. */
export function normalizeXPLedger(value: XPState) {
  const xpEvents = cleanXPEvents(value.xpEvents);
  const eventTotal = totalXPEvents(xpEvents);
  const xpBase = value.xpBase === undefined
    ? Math.max(0, safeNumber(value.xp) - eventTotal)
    : safeNumber(value.xpBase);
  return { xpBase, xpEvents, xp: xpBase + eventTotal };
}

/** Merge independently earned events while retaining the largest legacy baseline. */
export function mergeXPLedgers(localValue: XPState, remoteValue: XPState) {
  const local = normalizeXPLedger(localValue);
  const remote = normalizeXPLedger(remoteValue);
  const events = new Map<string, XPEvent>();
  for (const event of [...remote.xpEvents, ...local.xpEvents]) {
    const previous = events.get(event.id);
    const preferred = !previous || event.amount > previous.amount ? event : previous;
    events.set(event.id, {
      ...preferred,
      ...(previous?.localOnly || event.localOnly ? { localOnly: true } : {}),
    });
  }
  const xpEvents = [...events.values()];
  const xpBase = Math.max(local.xpBase, remote.xpBase);
  return { xpBase, xpEvents, xp: xpBase + totalXPEvents(xpEvents) };
}

/**
 * Capture an XP increase as one or more immutable events. Explicit event metadata
 * keeps local progression and the server leaderboard on the same idempotency keys.
 */
export function reconcileXPUpdate<T extends XPState>(
  previousValue: T,
  nextValue: T,
  eventId: string,
  createdAt: string,
  eventMetadata: XPEventMeta[] = [],
): T & ReturnType<typeof normalizeXPLedger> {
  if (nextValue === previousValue) return previousValue as T & ReturnType<typeof normalizeXPLedger>;
  const previous = normalizeXPLedger(previousValue);
  const next = normalizeXPLedger(nextValue);
  const baselineDelta = next.xpBase - previous.xpBase;
  const eventDelta = totalXPEvents(next.xpEvents) - totalXPEvents(previous.xpEvents);
  const xpDelta = safeNumber(nextValue.xp) - previous.xp;
  let unexplainedDelta = Math.max(0, xpDelta - baselineDelta - eventDelta);
  const xpEvents = [...next.xpEvents];
  const existingIds = new Set(xpEvents.map(event => event.id));

  for (const metadata of eventMetadata) {
    if (unexplainedDelta <= 0) break;
    if (!metadata.id || existingIds.has(metadata.id)) continue;
    const amount = Math.min(unexplainedDelta, safeNumber(metadata.amount));
    if (!amount) continue;
    xpEvents.push({
      id: metadata.id,
      amount,
      createdAt,
      ...(metadata.source ? { source: metadata.source } : {}),
      ...(metadata.metadata ? { metadata: metadata.metadata } : {}),
      ...(metadata.localOnly ? { localOnly: true } : {}),
    });
    existingIds.add(metadata.id);
    unexplainedDelta -= amount;
  }

  // Any reward not explicitly classified is still tracked and safely delivered
  // through the general quest cap, rather than silently disappearing.
  if (unexplainedDelta > 0 && !existingIds.has(eventId)) {
    xpEvents.push({ id: eventId, amount: unexplainedDelta, createdAt, source: 'quest' });
  }

  return {
    ...nextValue,
    xpBase: next.xpBase,
    xpEvents,
    xp: next.xpBase + totalXPEvents(xpEvents),
  };
}
