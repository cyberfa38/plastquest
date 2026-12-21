import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {Bell,Check,Users,Swords,MessageCircle,ChevronRight} from 'lucide-react';

type Notice={
 id:string;signature:string;title:string;detail:string;
 kind:'friend'|'challenge'|'rounds'|'message';createdAt?:string;conversationId?:string;unreadCount?:number;
 readAt?:string|null;notificationId?:string;
};
type AccessState='loading'|'signed-out'|'ready'|'unavailable';
const STORAGE_KEY='plastquest-notifications-read-v1';
function readSignatures(userId?:string):string[]{if(!userId)return[];try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY+':'+userId)||'[]');return Array.isArray(v)?v.filter((x:any)=>typeof x==='string'):[]}catch{return[]}}
function roundsCopy(item:any):{title:string;detail:string}{
 const actor=String(item.actorDisplayName||item.actorHandle||'A surgeon');
 let action='';
 try{action=String(JSON.parse(item.payloadJson||'{}').action||'')}catch{}
 switch(item.kind){
  case 'new_follower':return {title:'New follower',detail:actor+' followed your profile.'};
  case 'new_post':{let adminAlert=false;try{adminAlert=JSON.parse(item.payloadJson||'{}').adminAlert===true}catch{}return adminAlert?{title:'New Rounds topic published',detail:actor+' opened a new community discussion. Tap to review it.'}:{title:'New clinical discussion',detail:actor+' shared a new case or surgical discussion.'};}
  case 'comment':return {title:'New case comment',detail:actor+' commented on your clinical discussion.'};
  case 'reply':return {title:'New reply',detail:actor+' replied to your comment.'};
  case 'reaction':return {title:'Clinical reaction',detail:actor+' reacted to your contribution.'};
  case 'moderation':return {title:'Moderation update',detail:action?('A moderator '+action.replace(/_/g,' ')+' your content.'): 'A moderator reviewed your content.'};
  default:return {title:'Rounds update',detail:actor+' interacted with your community activity.'};
 }
}
export default function NotificationCenter({userId}:{userId?:string}){
 const [items,setItems]=useState<Notice[]>([]);
 const [read,setRead]=useState<string[]>(()=>readSignatures(userId));
 const [open,setOpen]=useState(false);
 const [panelPosition,setPanelPosition]=useState<CSSProperties|undefined>(undefined);
 const [accessState,setAccessState]=useState<AccessState>('loading');
 const [serverUnreadCount,setServerUnreadCount]=useState(0);
 const [messageUnreadCount,setMessageUnreadCount]=useState(0);
 const triggerRef=useRef<HTMLButtonElement>(null);
 const panelRef=useRef<HTMLElement>(null);
 useEffect(()=>{
  if(!open)return;
  const trigger=triggerRef.current;
  if(!trigger)return;
  const updatePosition=()=>{
   if(!window.matchMedia('(max-width:700px)').matches){setPanelPosition(undefined);return;}
   const viewport=window.visualViewport;
   const rect=trigger.getBoundingClientRect();
   const leftEdge=viewport?.offsetLeft||0;
   const topEdge=viewport?.offsetTop||0;
   const visibleWidth=viewport?.width||document.documentElement.clientWidth||window.innerWidth;
   const visibleHeight=viewport?.height||window.innerHeight;
   const width=Math.min(360,Math.max(0,visibleWidth-24));
   const left=Math.max(leftEdge+12,Math.min(rect.right-width, leftEdge+visibleWidth-width-12));
   const maxHeight=Math.max(120,Math.min(480,visibleHeight-24));
   const top=Math.max(topEdge+8,Math.min(rect.bottom+8,topEdge+visibleHeight-maxHeight-8));
   setPanelPosition({position:'fixed',top,left,width,maxWidth:width,maxHeight,boxSizing:'border-box'});
  };
  updatePosition();
  const viewport=window.visualViewport;
  viewport?.addEventListener('resize',updatePosition);
  viewport?.addEventListener('scroll',updatePosition);
  window.addEventListener('resize',updatePosition);
  window.addEventListener('orientationchange',updatePosition);
  return()=>{
   viewport?.removeEventListener('resize',updatePosition);
   viewport?.removeEventListener('scroll',updatePosition);
   window.removeEventListener('resize',updatePosition);
   window.removeEventListener('orientationchange',updatePosition);
  };
 },[open]);
 useEffect(()=>{
  if(!open)return;
  const previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const panel=panelRef.current;
  const focusable=()=>Array.from(panel?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')||[]).filter(el=>el.offsetParent!==null);
  const first=focusable()[0];
  (first||panel)?.focus();
  const onKeyDown=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){
    event.preventDefault();
    setOpen(false);
    triggerRef.current?.focus();
    return;
   }
   if(event.key!=='Tab')return;
   const elements=focusable();
   if(!elements.length){event.preventDefault();panel?.focus();return;}
   const firstElement=elements[0],lastElement=elements[elements.length-1];
   if(event.shiftKey&&(document.activeElement===firstElement||!panel?.contains(document.activeElement))){
    event.preventDefault();lastElement.focus();
   }else if(!event.shiftKey&&(document.activeElement===lastElement||!panel?.contains(document.activeElement))){
    event.preventDefault();firstElement.focus();
   }
  };
  document.addEventListener('keydown',onKeyDown);
  return()=>{
   document.removeEventListener('keydown',onKeyDown);
   if(document.activeElement===document.body||panel?.contains(document.activeElement))triggerRef.current?.focus();
   else if(previousFocus?.isConnected)previousFocus.focus();
  };
 },[open]);
 useEffect(()=>{
  let active=true;
  setItems([]);
  setOpen(false);
  setAccessState(userId?'loading':'signed-out');
  setServerUnreadCount(0);
  setMessageUnreadCount(0);
  setRead(readSignatures(userId));
  if(!userId){setAccessState('signed-out');return()=>{active=false};}
  const load=async()=>{
   try{
    const [friends,challenges,rounds,messages]=await Promise.all([
     fetch('/api/ranking/friends/requests',{credentials:'include',cache:'no-store'}),
     fetch('/api/challenges',{credentials:'include',cache:'no-store'}),
     fetch('/api/rounds/notifications?limit=30',{credentials:'include',cache:'no-store'}),
     fetch('/api/messages/conversations',{credentials:'include',cache:'no-store'})
    ]);
    if(!active)return;
    const authorized=friends.ok||challenges.ok||rounds.ok||messages.ok;
    if(!authorized&&friends.status===401&&challenges.status===401&&rounds.status===401&&messages.status===401){
     setItems([]);setAccessState('signed-out');return;
    }
    if(!authorized){setAccessState('unavailable');return;}
    const next:Notice[]=[];
    if(friends.ok){
     const d=await friends.json();
     for(const f of (d.requests||[])){
      const id=String(f.user_id);
      next.push({id:'friend:'+id,signature:'friend:'+id,title:'New friend request',detail:String(f.display_name||'A member')+' wants to connect.',kind:'friend',createdAt:f.created_at});
     }
    }
    if(challenges.ok){
     const d=await challenges.json();
     for(const c of (d.challenges||[])){
      const id=String(c.id);
      if(c.status==='pending'&&Number(c.is_incoming)===1)next.push({id:'challenge:'+id+':pending',signature:'challenge:'+id+':pending',title:'New exam challenge',detail:String(c.challenger_name||'A friend')+' challenged you: '+String(c.title||'Boss Exam'),kind:'challenge',createdAt:c.created_at});
      if(c.status==='completed')next.push({id:'challenge:'+id+':completed',signature:'challenge:'+id+':completed',title:'Challenge completed',detail:'Your challenge “'+String(c.title||'Boss Exam')+'” has a result.',kind:'challenge',createdAt:c.updated_at||c.created_at});
     }
    }
    if(messages.ok){
     const d=await messages.json();
     const unread=(d.conversations||[]).filter((conversation:any)=>Number(conversation.unreadCount)>0);
     setMessageUnreadCount(unread.reduce((sum:number,conversation:any)=>sum+Math.max(0,Number(conversation.unreadCount)||0),0));
     for(const conversation of unread){
      const id=String(conversation.id);
      const sender=String(conversation.otherDisplayName||'A colleague');
      const preview=String(conversation.lastMessage||'').trim().slice(0,110);
      next.push({id:'message:'+id,signature:'message:'+id+':'+String(conversation.lastMessageAt||''),title:'New message from '+sender,detail:preview||'You have an unread direct message.',kind:'message',createdAt:conversation.lastMessageAt||conversation.updatedAt,conversationId:id,unreadCount:Math.max(0,Number(conversation.unreadCount)||0)});
     }
    }else setMessageUnreadCount(0);
    if(rounds.ok){
     const d=await rounds.json();
     setServerUnreadCount(Number(d.unreadCount)||0);
     for(const n of (d.notifications||[])){
      const copy=roundsCopy(n);
      next.push({id:'rounds:'+String(n.id),signature:'rounds:'+String(n.id),title:copy.title,detail:copy.detail,kind:'rounds',createdAt:n.createdAt,readAt:n.readAt||null,notificationId:String(n.id)});
     }
    }
    if(!rounds.ok)setServerUnreadCount(0);
    setItems(next.sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))));
    setAccessState('ready');
   }catch{if(active)setAccessState('unavailable');}
  };
  void load();const timer=window.setInterval(()=>void load(),60000);
  const refresh=()=>void load();window.addEventListener('focus',refresh);
  return()=>{active=false;window.clearInterval(timer);window.removeEventListener('focus',refresh)};
 },[userId]);
 const togglePanel=()=>{if(open){setOpen(false);return;}setOpen(true);};
 const unreadCount=items.filter(x=>x.kind!=='rounds'&&x.kind!=='message'&&!read.includes(x.signature)).length+serverUnreadCount+messageUnreadCount;
 const persistRead=(signatures:string[])=>{const bounded=signatures.slice(-500);setRead(bounded);try{if(userId)localStorage.setItem(STORAGE_KEY+':'+userId,JSON.stringify(bounded));}catch{}};
 const markAll=async()=>{
  const localItems=items.filter(x=>x.kind!=='rounds').map(x=>x.signature);
  persistRead(Array.from(new Set([...read,...localItems])));
  const unreadMessages=items.filter(item=>item.kind==='message'&&item.conversationId);
  await Promise.all(unreadMessages.map(item=>fetch('/api/messages/'+encodeURIComponent(item.conversationId!),{credentials:'include',cache:'no-store'}).catch(()=>null)));
  setMessageUnreadCount(0);
  setItems(current=>current.map(item=>item.kind==='message'?{...item,readAt:new Date().toISOString()}:item));
  if(serverUnreadCount>0){
   await fetch('/api/rounds/notifications/read',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({markAll:true})}).catch(()=>null);
   setItems(current=>current.map(item=>item.kind==='rounds'?{...item,readAt:new Date().toISOString()}:item));
   setServerUnreadCount(0);
  }
 };
 const go=async(item:Notice)=>{
  if(item.kind==='rounds'&&item.notificationId){
   await fetch('/api/rounds/notifications/read',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({notificationId:item.notificationId})}).catch(()=>null);
   setItems(current=>current.map(n=>n.id===item.id?{...n,readAt:new Date().toISOString()}:n));
   if(!item.readAt)setServerUnreadCount(count=>Math.max(0,count-1));
  }else if(item.kind==='message'){
   if(item.conversationId)await fetch('/api/messages/'+encodeURIComponent(item.conversationId),{credentials:'include',cache:'no-store'}).catch(()=>null);
   setMessageUnreadCount(count=>Math.max(0,count-(item.unreadCount||1)));
   setItems(current=>current.map(n=>n.id===item.id?{...n,readAt:new Date().toISOString()}:n));
  }else if(!read.includes(item.signature))persistRead([...read,item.signature]);
  setOpen(false);
  window.dispatchEvent(new CustomEvent('plastquest:navigate',{detail:{page:item.kind==='friend'?'Leaderboard':item.kind==='challenge'?'Friend Challenges':'Rounds',...(item.kind==='message'?{tab:'messages'}:{})}}));
 };
 return <div className="pq-notification-center">
  <button ref={triggerRef} className="pq-notification-trigger" type="button" aria-label={unreadCount?'Notifications, '+unreadCount+' unread':'Notifications'} aria-haspopup="dialog" aria-controls="pq-notification-dialog" aria-expanded={open} onClick={togglePanel}>
   <Bell size={19}/>{unreadCount>0&&<span className="pq-notification-count">{unreadCount>99?'99+':unreadCount}</span>}
  </button>
  {open&&<section ref={panelRef} id="pq-notification-dialog" className="pq-notification-panel" style={panelPosition} role="dialog" aria-label="Notifications" aria-modal="false" tabIndex={-1}>
   <header><div><strong>Notifications</strong><small>{accessState==='loading'?'Checking for updates':unreadCount+' unread'}</small></div>{accessState==='ready'&&items.length>0&&<button type="button" onClick={()=>void markAll()}><Check size={14}/> Mark all read</button>}</header>
   {accessState==='loading'?<p className="pq-notification-empty">Checking your latest updates…</p>:
    accessState==='signed-out'?<p className="pq-notification-empty">Sign in to see friend requests, exam challenges and Rounds activity.</p>:
    accessState==='unavailable'?<p className="pq-notification-empty">Notifications are temporarily unavailable. Please try again shortly.</p>:
    items.length===0?<p className="pq-notification-empty">You’re all caught up. Friend requests, exam challenges, direct messages and Rounds activity will appear here.</p>:
    <div className="pq-notification-list">{items.map(item=><button type="button" key={item.id} className={'pq-notification-item '+((item.kind==='rounds'||item.kind==='message'?!item.readAt:!read.includes(item.signature))?'unread':'')} onClick={()=>void go(item)}>
      <span className="pq-notification-icon">{item.kind==='friend'?<Users size={17}/>:item.kind==='challenge'?<Swords size={17}/>:<MessageCircle size={17}/>}</span><span className="pq-notification-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><ChevronRight size={15}/>
    </button>)}</div>}
  </section>}
 </div>;
}
