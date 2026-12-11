export type RankingXPSource = 'learn'|'recall'|'case'|'oral'|'review'|'boss'|'quest'|'achievement';
export type RankingXPEvent = { source: RankingXPSource; amount: number; idempotencyKey: string; metadata?: Record<string,unknown>; retryAfter?: number };

const queueKey=(userId:string)=>'plastquest-ranking-xp-queue:'+userId;
const sentKey=(userId:string)=>'plastquest-ranking-xp-sent:'+userId;
const flushingUsers=new Set<string>();
const sourceCaps:Record<RankingXPSource,number>={learn:10,recall:15,case:30,oral:75,review:10,boss:50,quest:60,achievement:100};

function readQueue(userId:string):RankingXPEvent[]{
  try{
    const value=JSON.parse(localStorage.getItem(queueKey(userId))||'[]');
    return Array.isArray(value)?value.filter((item):item is RankingXPEvent=>!!item&&typeof item.idempotencyKey==='string'&&typeof item.source==='string'&&Number.isFinite(item.amount)): [];
  }catch{return [];}
}
function writeQueue(userId:string,events:RankingXPEvent[]){
  try{localStorage.setItem(queueKey(userId),JSON.stringify(events));return true;}catch{return false;}
}
function readSent(userId:string):Set<string>{
  try{
    const value=JSON.parse(localStorage.getItem(sentKey(userId))||'[]');
    return new Set(Array.isArray(value)?value.filter((item):item is string=>typeof item==='string'):[]);
  }catch{return new Set();}
}
function markSent(userId:string,idempotencyKey:string){
  try{
    const sent=readSent(userId);
    sent.add(idempotencyKey);
    localStorage.setItem(sentKey(userId),JSON.stringify([...sent].slice(-2500)));
  }catch{/* Server idempotency remains the fallback if storage is unavailable. */}
}

/** Queue first, then attempt delivery. Idempotency keys make retries safe. */
export async function queueRankingXP(userId:string|undefined,event:RankingXPEvent):Promise<void>{
  if(!userId||!event.idempotencyKey)return;
  const sent=readSent(userId);
  if(sent.has(event.idempotencyKey))return;
  const queue=readQueue(userId);
  if(!queue.some(item=>item.idempotencyKey===event.idempotencyKey)){
    queue.push(event);
    writeQueue(userId,queue);
  }
  await flushRankingXP(userId);
}

/** Split larger local rewards into server-allowed chunks without changing the parent event identity. */
export async function queueRankingXPBatch(userId:string|undefined,event:RankingXPEvent):Promise<void>{
  if(!userId||!event.idempotencyKey||!Number.isFinite(event.amount)||event.amount<=0)return;
  const cap=sourceCaps[event.source];
  const total=Math.floor(event.amount);
  const parts=Math.ceil(total/cap);
  for(let index=0;index<parts;index++){
    const amount=Math.min(cap,total-index*cap);
    const idempotencyKey=parts===1?event.idempotencyKey:`${event.idempotencyKey}:part:${index+1}`;
    await queueRankingXP(userId,{...event,amount,idempotencyKey});
  }
}

/** Retry transient failures; a source that reached its UTC daily cap waits until the next day. */
export async function flushRankingXP(userId:string|undefined):Promise<{sent:number;pending:number}>{
  if(!userId)return {sent:0,pending:0};
  if(typeof navigator!=='undefined'&&!navigator.onLine)return {sent:0,pending:readQueue(userId).length};
  if(flushingUsers.has(userId))return {sent:0,pending:readQueue(userId).length};
  flushingUsers.add(userId);
  let sent=0;
  const processed=new Set<string>();
  try{
    while(true){
      const queue=readQueue(userId);
      const event=queue.find(item=>!processed.has(item.idempotencyKey)&&(item.retryAfter||0)<=Date.now());
      if(!event)break;
      processed.add(event.idempotencyKey);
      try{
        const response=await fetch('/api/ranking/xp',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(event)});
        const result=await response.json().catch(()=>({})) as {error?:string};
        const current=readQueue(userId);
        const index=current.findIndex(item=>item.idempotencyKey===event.idempotencyKey);
        if(response.ok){
          if(index>=0)current.splice(index,1);
          writeQueue(userId,current);
          markSent(userId,event.idempotencyKey);
          sent++;
        }else if(response.status===429&&(result.error==='daily_xp_cap'||result.error==='daily_xp_global_cap')){
          const tomorrow=new Date();
          tomorrow.setUTCHours(24,0,0,0);
          if(index>=0)current[index]={...current[index],retryAfter:tomorrow.getTime()};
          writeQueue(userId,current);
        }else if(response.status===403&&result.error==='server_verified_xp_required'){
          // Permanently reject legacy client-minted events instead of retrying them forever.
          if(index>=0)current.splice(index,1);
          writeQueue(userId,current);
          markSent(userId,event.idempotencyKey);
        }else{
          break;
        }
      }catch{
        break;
      }
    }
    return {sent,pending:readQueue(userId).length};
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
