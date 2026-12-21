export type RankingPeriod = "weekly" | "monthly" | "lifetime";

/** Returns UTC SQLite-compatible bounds for ranking aggregation periods. */
export function periodBounds(period: RankingPeriod, now = new Date()) {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  if (period === "weekly") {
    const day = (start.getUTCDay() + 6) % 7;
    start.setUTCDate(start.getUTCDate() - day);
  }
  if (period === "monthly") start.setUTCDate(1);

  const end = new Date(start);
  if (period === "weekly") end.setUTCDate(end.getUTCDate() + 7);
  else if (period === "monthly") end.setUTCMonth(end.getUTCMonth() + 1);
  else end.setTime(0);

  const sqliteUtc = (value: Date) => value.toISOString().slice(0, 19).replace("T", " ");
  return { start: sqliteUtc(start), end: sqliteUtc(end) };
}
