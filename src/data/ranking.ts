export type RankingXPSource = 'learn'|'recall'|'case'|'oral'|'review'|'boss'|'quest'|'achievement';
export type RankingXPEvent = { source: RankingXPSource; amount: number; idempotencyKey: string; metadata?: Record<string,unknown> };

/** Send a validated activity event to the server ledger. Offline failures are intentionally non-blocking. */
export async function awardRankingXP(event: RankingXPEvent): Promise<{awarded:number;duplicate?:boolean}|null> {
  try {
    const response = await fetch('/api/ranking/xp', {
      method:'POST', credentials:'include',
      headers:{'content-type':'application/json'},
      body:JSON.stringify(event)
    });
    if(!response.ok) return null;
    const result=await response.json() as {awarded?:number;duplicate?:boolean};
    return {awarded:result.awarded||0,duplicate:result.duplicate};
  } catch { return null; }
}
