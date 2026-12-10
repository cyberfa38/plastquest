export type XPEvent = { id: string; amount: number; createdAt: string };

type XPState = {
  xp?: unknown;
  xpBase?: unknown;
  xpEvents?: unknown;
};

const safeNumber = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;

export function cleanXPEvents(value: unknown): XPEvent[] {
  if (!Array.isArray(value)) return [];
  const events = new Map<string, XPEvent>();
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    if (typeof candidate.id !== 'string' || !candidate.id.trim()) continue;
    const amount = safeNumber(candidate.amount);
    if (!amount) continue;
    events.set(candidate.id, {
      id: candidate.id,
      amount,
      createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : '',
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
    if (!previous || event.amount > previous.amount) events.set(event.id, event);
  }
  const xpEvents = [...events.values()];
  const xpBase = Math.max(local.xpBase, remote.xpBase);
  return { xpBase, xpEvents, xp: xpBase + totalXPEvents(xpEvents) };
}

/**
 * Capture any XP increase made by an ordinary AppState update as one immutable event.
 * Increases already explained by merged events or a migrated baseline are not counted twice.
 */
export function reconcileXPUpdate<T extends XPState>(
  previousValue: T,
  nextValue: T,
  eventId: string,
  createdAt: string,
): T & ReturnType<typeof normalizeXPLedger> {
  if (nextValue === previousValue) return previousValue as T & ReturnType<typeof normalizeXPLedger>;
  const previous = normalizeXPLedger(previousValue);
  const next = normalizeXPLedger(nextValue);
  const previousEventIds = new Set(previous.xpEvents.map(event => event.id));
  const baselineDelta = next.xpBase - previous.xpBase;
  const eventDelta = totalXPEvents(next.xpEvents) - totalXPEvents(previous.xpEvents);
  const xpDelta = safeNumber(nextValue.xp) - previous.xp;
  const unexplainedDelta = Math.max(0, xpDelta - baselineDelta - eventDelta);
  const xpEvents = [...next.xpEvents];
  if (unexplainedDelta > 0 && !previousEventIds.has(eventId) && !xpEvents.some(event => event.id === eventId)) {
    xpEvents.push({ id: eventId, amount: unexplainedDelta, createdAt });
  }
  return {
    ...nextValue,
    xpBase: next.xpBase,
    xpEvents,
    xp: next.xpBase + totalXPEvents(xpEvents),
  };
}
