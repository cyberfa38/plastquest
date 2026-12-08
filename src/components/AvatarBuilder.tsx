import { useEffect, useState } from 'react';
import { Check, ChevronDown, Sparkles } from 'lucide-react';

export type AvatarConfig = {
  presentation: 'masculine' | 'feminine' | 'neutral';
  skinTone: string;
  hairStyle: 'short' | 'curly' | 'long' | 'bob' | 'buzz' | 'none';
  hairColor: string;
  beard: 'none' | 'stubble' | 'short' | 'full';
  accessory: 'none' | 'glasses' | 'headband';
};
const KEY='plastquest-avatar-v1';
export const DEFAULT_AVATAR:AvatarConfig={presentation:'masculine',skinTone:'#C98F68',hairStyle:'short',hairColor:'#30231F',beard:'short',accessory:'none'};
const tones=[['Warm beige','#E8B995'],['Olive','#C98F68'],['Tan','#A96F4D'],['Deep brown','#70452F'],['Dark','#422B25']];
const hairs=[['Dark','#30231F'],['Brown','#68432E'],['Blonde','#C6A15B'],['Copper','#A95736'],['Silver','#9A9DA5'],['Black','#17191E']];
const styles:AvatarConfig['hairStyle'][]=['short','curly','long','bob','buzz','none'];
const beards:AvatarConfig['beard'][]=['none','stubble','short','full'];
function AvatarArt({value,size=160}:{value:AvatarConfig;size?:number}){
 const long=value.hairStyle==='long',bob=value.hairStyle==='bob',curly=value.hairStyle==='curly',buzz=value.hairStyle==='buzz';
 const facePath=value.presentation==="masculine"?"M80 29Q119 29 116 74L108 103Q99 120 80 121Q61 120 52 103L44 74Q41 29 80 29Z":"M80 30Q117 30 116 75Q115 111 80 121Q45 111 44 75Q43 30 80 30Z";
 return <svg width={size} height={size} viewBox="0 0 160 160" role="img" aria-label="Your custom PLASTQUEST avatar">
  <defs><linearGradient id="avatar-bg" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#243C4B"/><stop offset="1" stopColor="#4B3A70"/></linearGradient><clipPath id="avatar-face"><ellipse cx="80" cy="75" rx="37" ry="45"/></clipPath></defs>
  <circle cx="80" cy="80" r="77" fill="url(#avatar-bg)"/><path d="M25 160c4-34 24-48 55-48s51 14 55 48" fill="#DDE7F0"/><path d="M58 117l22 19 22-19 12 43H46z" fill="#fff"/><path d="M74 123h12l-6 17z" fill="#5C7E91"/>
  {(long||bob)&&<path d={long?'M42 52Q42 15 80 17Q121 18 119 58L116 128Q105 143 96 129L100 59H58L62 130Q43 139 39 121Z':'M43 51Q43 18 80 18Q119 18 117 57L111 103H49Z'} fill={value.hairColor}/>}
  <path d={facePath} fill={value.skinTone}/>
  <g clipPath="url(#avatar-face)"><path d="M45 84q12 11 23 0m24 0q12 11 23 0" stroke="#57392F" strokeWidth="2" fill="none" strokeLinecap="round"/><ellipse cx="66" cy="72" rx="3" ry="4" fill="#30231F"/><ellipse cx="94" cy="72" rx="3" ry="4" fill="#30231F"/>{value.presentation==="feminine"&&<path d="M60 66l-4-3m10 2l-1-4m34 4l1-4m4 5l4-3" stroke="#30231F" strokeWidth="1.5" strokeLinecap="round"/>}<path d="M80 76l-4 13h8" stroke="#9A6046" strokeWidth="2" fill="none" strokeLinecap="round"/><path d="M70 99q10 7 20 0" stroke="#8E4F49" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  {value.beard!=='none'&&<path d={value.beard==='full'?'M48 91Q51 119 80 124Q109 119 112 91L105 111Q80 137 55 111Z':value.beard==='short'?'M51 94Q56 119 80 120Q104 119 109 94L100 109Q80 124 60 109Z':'M55 97Q80 111 105 97L100 109Q80 118 60 109Z'} fill={value.hairColor} opacity={value.beard==='stubble'?.45:1}/>}</g>
  {!long&&!bob&&value.hairStyle!=='none'&&<path d={curly?'M44 65Q30 28 54 30Q60 9 78 23Q95 8 107 29Q133 31 116 68L109 54Q97 42 80 48Q62 42 51 58Z':buzz?'M45 61Q42 25 80 24Q118 25 115 61L104 49H56Z':'M44 62Q37 25 79 21Q120 23 116 61L107 47Q90 38 80 43Q63 38 53 49Z'} fill={value.hairColor}/>}
  {value.accessory==='glasses'&&<g fill="none" stroke="#25313A" strokeWidth="3"><rect x="49" y="66" width="27" height="19" rx="7"/><rect x="84" y="66" width="27" height="19" rx="7"/><path d="M76 74h8"/></g>}
  {value.accessory==='headband'&&<path d="M44 57Q80 35 116 57" fill="none" stroke="#E5B84B" strokeWidth="7"/>}
  <path d="M55 118l25 21 25-21" fill="none" stroke="#A8BAC7" strokeWidth="3"/>
 </svg>;
}
export function AvatarPreview({value,size=160}:{value:AvatarConfig;size?:number}){return <div className="pq-avatar-art"><AvatarArt value={value} size={size}/></div>}
export default function AvatarBuilder({value,onChange,title='Create your surgeon avatar',compact=false}:{value?:AvatarConfig;onChange?:(v:AvatarConfig)=>void;title?:string;compact?:boolean}){
 const [avatar,setAvatar]=useState<AvatarConfig>(value||DEFAULT_AVATAR);
 const [saved,setSaved]=useState(false);
 useEffect(()=>{if(value){setAvatar(value);return;}try{const raw=localStorage.getItem(KEY);if(raw)setAvatar({...DEFAULT_AVATAR,...JSON.parse(raw)});}catch{}},[value]);
 const update=(patch:Partial<AvatarConfig>)=>{const next={...avatar,...patch};setAvatar(next);onChange?.(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}setSaved(false);};
 useEffect(()=>{let active=true;void fetch('/api/account/avatar',{credentials:'include',cache:'no-store'}).then(async r=>{if(!r.ok)return null;return await r.json()}).then(async data=>{if(!active)return;if(data?.avatar&&typeof data.avatar==='object'){const next={...DEFAULT_AVATAR,...data.avatar};setAvatar(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{} }else{let local=avatar;try{const raw=localStorage.getItem(KEY);if(raw)local={...DEFAULT_AVATAR,...JSON.parse(raw)}}catch{}await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar:local})});}}).catch(()=>{});return()=>{active=false}},[]);
 const save=async()=>{try{const r=await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar})});if(r.ok)setSaved(true);}catch{}};
 return <section className={'pq-avatar-builder '+(compact?'compact':'')}>
  <header><div><span className="eyebrow"><Sparkles size={13}/> YOUR SURGEON IDENTITY</span><h2>{title}</h2><p>Build a fun illustrated character. This is an avatar, not a photo or a statement about your identity.</p></div><AvatarPreview value={avatar} size={compact?112:142}/></header>
  <div className="pq-avatar-field"><b>Avatar style</b><div className="pq-avatar-choices">{(['masculine','feminine','neutral'] as const).map(x=><button key={x} className={avatar.presentation===x?'selected':''} onClick={()=>update({presentation:x})}>{x[0].toUpperCase()+x.slice(1)}{avatar.presentation===x&&<Check size={14}/>}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Skin tone</b><div className="pq-avatar-swatches">{tones.map(([name,color])=><button key={color} title={name} aria-label={name} className={avatar.skinTone===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({skinTone:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Hair style</b><div className="pq-avatar-choices">{styles.map(x=><button key={x} className={avatar.hairStyle===x?'selected':''} onClick={()=>update({hairStyle:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Hair colour</b><div className="pq-avatar-swatches">{hairs.map(([name,color])=><button key={color} title={name} aria-label={name} className={avatar.hairColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({hairColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Facial hair</b><div className="pq-avatar-choices">{beards.map(x=><button key={x} className={avatar.beard===x?'selected':''} onClick={()=>update({beard:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Accessory</b><div className="pq-avatar-choices">{(['none','glasses','headband'] as const).map(x=><button key={x} className={avatar.accessory===x?'selected':''} onClick={()=>update({accessory:x})}>{x==='none'?'None':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <footer><button className="complete-topic" onClick={()=>void save()}>Save avatar</button>{saved&&<small>Avatar saved to your account.</small>}</footer>
 </section>;
}
