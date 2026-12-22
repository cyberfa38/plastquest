import { useEffect, type CSSProperties, type RefObject } from 'react';
import { Check, Users, Swords, MessageCircle, ChevronRight } from 'lucide-react';

type Notice={
 id:string;signature:string;title:string;detail:string;
 kind:'friend'|'challenge'|'rounds'|'message';createdAt?:string;conversationId?:string;unreadCount?:number;
 readAt?:string|null;notificationId?:string;
};
type AccessState='loading'|'signed-out'|'ready'|'unavailable';
type Props={
 panelRef:RefObject<HTMLElement>;
 panelPosition?:CSSProperties;
 accessState:AccessState;
 unreadCount:number;
 items:Notice[];
 read:string[];
 onMarkAll:()=>void|Promise<void>;
 onGo:(item:Notice)=>void|Promise<void>;
};
export default function NotificationPanel({panelRef,panelPosition,accessState,unreadCount,items,read,onMarkAll,onGo}:Props){
 useEffect(()=>{
  // The parent opens the dialog before this lazy chunk has loaded.
  // Restore the original initial-focus behavior once the dialog exists.
  const panel=panelRef.current;
  const first=panel?.querySelector<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
  (first||panel)?.focus();
 },[panelRef]);
 return <section ref={panelRef} id="pq-notification-dialog" className="pq-notification-panel" style={panelPosition} role="dialog" aria-label="Notifications" aria-modal="false" tabIndex={-1}>
  <header><div><strong>Notifications</strong><small>{accessState==='loading'?'Checking for updates':unreadCount+' unread'}</small></div>{accessState==='ready'&&items.length>0&&<button type="button" onClick={()=>void onMarkAll()}><Check size={14}/> Mark all read</button>}</header>
  {accessState==='loading'?<p className="pq-notification-empty">Checking your latest updates…</p>:
   accessState==='signed-out'?<p className="pq-notification-empty">Sign in to see friend requests, exam challenges and Rounds activity.</p>:
   accessState==='unavailable'?<p className="pq-notification-empty">Notifications are temporarily unavailable. Please try again shortly.</p>:
   items.length===0?<p className="pq-notification-empty">You’re all caught up. Friend requests, exam challenges, direct messages and Rounds activity will appear here.</p>:
   <div className="pq-notification-list">{items.map(item=><button type="button" key={item.id} className={'pq-notification-item '+((item.kind==='rounds'||item.kind==='message'?!item.readAt:!read.includes(item.signature))?'unread':'')} onClick={()=>void onGo(item)}>
    <span className="pq-notification-icon">{item.kind==='friend'?<Users size={17}/>:item.kind==='challenge'?<Swords size={17}/>:<MessageCircle size={17}/>}</span><span className="pq-notification-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><ChevronRight size={15}/>
   </button>)}</div>}
 </section>;
}
