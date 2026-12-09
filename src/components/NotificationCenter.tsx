import {useEffect,useMemo,useState} from 'react';
import {Bell,Check,Users,Swords,ChevronRight} from 'lucide-react';

type Notice={id:string;signature:string;title:string;detail:string;kind:'friend'|'challenge';createdAt?:string};
const STORAGE_KEY='plastquest-notifications-read-v1';
function readSignatures():string[]{try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(v)?v.filter((x:any)=>typeof x==='string'):[]}catch{return[]}}
export default function NotificationCenter(){
 const [items,setItems]=useState<Notice[]>([]);
 const [read,setRead]=useState<string[]>(readSignatures);
 const [open,setOpen]=useState(false);
 const [signedIn,setSignedIn]=useState(false);
 useEffect(()=>{
  let active=true;
  const load=async()=>{
   try{
    const [friends,challenges]=await Promise.all([
     fetch('/api/ranking/friends/requests',{credentials:'include',cache:'no-store'}),
     fetch('/api/challenges',{credentials:'include',cache:'no-store'})
    ]);
    if(friends.status===401||challenges.status===401){if(active)setSignedIn(false);return;}
    if(!active)return;
    setSignedIn(friends.ok||challenges.ok);
    const next:Notice[]=[];
    if(friends.ok){const d=await friends.json();for(const f of (d.requests||[])){const id=String(f.user_id);next.push({id:'friend:'+id,signature:'friend:'+id,title:'New friend request',detail:String(f.display_name||'A member')+' wants to connect.',kind:'friend',createdAt:f.created_at});}}
    if(challenges.ok){const d=await challenges.json();for(const c of (d.challenges||[])){
      const incoming=Number(c.is_incoming)===1;
      if(c.status==='pending'&&incoming){const id=String(c.id);next.push({id:'challenge:'+id+':pending',signature:'challenge:'+id+':pending',title:'New exam challenge',detail:String(c.challenger_name||'A friend')+' challenged you: '+String(c.title||'Boss Exam'),kind:'challenge',createdAt:c.created_at});}
      if(c.status==='completed'){const id=String(c.id);next.push({id:'challenge:'+id+':completed',signature:'challenge:'+id+':completed',title:'Challenge completed',detail:'Your challenge “'+String(c.title||'Boss Exam')+'” has a result.',kind:'challenge',createdAt:c.updated_at||c.created_at});}
     }}
    setItems(next.sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))));
   }catch{if(active)setItems([]);}
  };
  void load();const timer=window.setInterval(()=>void load(),60000);
  const refresh=()=>void load();window.addEventListener('focus',refresh);
  return()=>{active=false;window.clearInterval(timer);window.removeEventListener('focus',refresh)};
 },[]);
 const unread=useMemo(()=>items.filter(x=>!read.includes(x.signature)),[items,read]);
 const markAll=()=>{const merged=Array.from(new Set([...read,...items.map(x=>x.signature)]));setRead(merged);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(merged));}catch{}};
 const go=(item:Notice)=>{markAll();setOpen(false);window.dispatchEvent(new CustomEvent('plastquest:navigate',{detail:{page:item.kind==='friend'?'Leaderboard':'Friend Challenges'}}));};
 if(!signedIn)return null;
 return <div className="pq-notification-center">
  <button className="pq-notification-trigger" type="button" aria-label={unread.length?'Notifications, '+unread.length+' unread':'Notifications'} aria-expanded={open} onClick={()=>{setOpen(v=>!v);if(!open)markAll();}}>
   <Bell size={19}/>{unread.length>0&&<span className="pq-notification-count">{unread.length>99?'99+':unread.length}</span>}
  </button>
  {open&&<section className="pq-notification-panel" role="dialog" aria-label="Notifications">
   <header><div><strong>Notifications</strong><small>{unread.length} unread</small></div><button type="button" onClick={markAll}><Check size={14}/> Mark all read</button></header>
   {items.length===0?<p className="pq-notification-empty">You’re all caught up. Friend requests and exam challenges will appear here.</p>:
    <div className="pq-notification-list">{items.map(item=><button type="button" key={item.id} className={'pq-notification-item '+(!read.includes(item.signature)?'unread':'')} onClick={()=>go(item)}>
      <span className="pq-notification-icon">{item.kind==='friend'?<Users size={17}/>:<Swords size={17}/>}</span><span className="pq-notification-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><ChevronRight size={15}/>
    </button>)}</div>}
  </section>}
 </div>;
}
