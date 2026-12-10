export type RankingXPSource = 'learn'|'recall'|'case'|'oral'|'review'|'boss'|'quest'|'achievement';
export type RankingXPEvent = { source: RankingXPSource; amount: number; idempotencyKey: string; metadata?: Record<string,unknown> };

const queueKey=(userId:string)=>'plastquest-ranking-xp-queue:'+userId;
const flushingUsers=new Set<string>();

function readQueue(userId:string):RankingXPEvent[]{
  try{
    const value=JSON.parse(localStorage.getItem(queueKey(userId))||'[]');
    return Array.isArray(value)?value.filter((item):item is RankingXPEvent=>!!item&&typeof item.idempotencyKey==='string'&&typeof item.source==='string'&&Number.isFinite(item.amount)): [];
  }catch{return [];}
}
function writeQueue(userId:string,events:RankingXPEvent[]){
  try{localStorage.setItem(queueKey(userId),JSON.stringify(events));return true;}catch{return false;}
}

/** Queue first, then attempt delivery. Idempotency keys make retries safe. */
export async function queueRankingXP(userId:string|undefined,event:RankingXPEvent):Promise<void>{
  if(!userId||!event.idempotencyKey)return;
  const queue=readQueue(userId);
  if(!queue.some(item=>item.idempotencyKey===event.idempotencyKey)){
    queue.push(event);
    writeQueue(userId,queue);
  }
  await flushRankingXP(userId);
}

/** Deliver queued events in order; stop on the first failure and retry on the next online/focus event. */
export async function flushRankingXP(userId:string|undefined):Promise<{sent:number;pending:number}>{
  if(!userId||typeof navigator!=='undefined'&&!navigator.onLine)return {sent:0,pending:0};
  if(flushingUsers.has(userId))return {sent:0,pending:readQueue(userId).length};
  flushingUsers.add(userId);
  let sent=0;
  try{
    const queue=readQueue(userId);
    while(queue.length){
      const event=queue[0];
      try{
        const response=await fetch('/api/ranking/xp',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(event)});
        if(!response.ok)break;
        await response.json();
        queue.shift();
        writeQueue(userId,queue);
        sent++;
      }catch{break;}
    }
    return {sent,pending:queue.length};
  }finally{flushingUsers.delete(userId);}
}

/** Backwards-compatible one-shot sender for callers that do not need offline queuing. */
export async function awardRankingXP(event:RankingXPEvent):Promise<{awarded:number;duplicate?:boolean}|null>{
  try{
    const response=await fetch('/api/ranking/xp',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(event)});
    if(!response.ok)return null;
    const result=await response.json() as {awarded?:number;duplicate?:boolean};
    return {awarded:result.awarded||0,duplicate:result.duplicate};
  }catch{return null;}
}
