import { useEffect, useId, useState } from 'react';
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
 const uid=useId().replace(/:/g,'');const bgId=uid+'bg',skinId=uid+'skin',coatId=uid+'coat',hairId=uid+'hair',clipId=uid+'face';
 const long=value.hairStyle==='long',bob=value.hairStyle==='bob',curly=value.hairStyle==='curly',buzz=value.hairStyle==='buzz';
 const facePath=value.presentation==="masculine"?"M80 29Q119 29 116 74L108 103Q99 120 80 121Q61 120 52 103L44 74Q41 29 80 29Z":"M80 30Q117 30 116 75Q115 111 80 121Q45 111 44 75Q43 30 80 30Z";
 return <svg width={size} height={size} viewBox="0 0 160 160" role="img" aria-label="Your custom PLASTQUEST avatar">
  <defs>
   <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#183C55"/><stop offset=".55" stopColor="#354B78"/><stop offset="1" stopColor="#76518A"/></linearGradient>
   <linearGradient id={skinId} x1=".1" y1="0" x2=".9" y2="1"><stop stopColor="#fff" stopOpacity=".2"/><stop offset=".55" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#2A1720" stopOpacity=".2"/></linearGradient>
   <linearGradient id={coatId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFFFF"/><stop offset=".58" stopColor="#E5EFF7"/><stop offset="1" stopColor="#AFC5D8"/></linearGradient>
   <linearGradient id={hairId} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF" stopOpacity=".22"/><stop offset=".28" stopColor={value.hairColor}/><stop offset="1" stopColor="#17141B"/></linearGradient>
   <clipPath id={clipId}><path d={facePath}/></clipPath>
  </defs>
  <circle cx="80" cy="80" r="78" fill={`url(#${bgId})`}/>
  <circle cx="80" cy="80" r="72" fill="none" stroke="#BDEBFF" strokeOpacity=".22" strokeWidth="1"/>
  <circle cx="80" cy="80" r="65" fill="none" stroke="#FFFFFF" strokeOpacity=".12" strokeWidth="1.5"/>
  <path d="M28 47Q80 12 132 47" fill="none" stroke="#FFFFFF" strokeOpacity=".12" strokeWidth="2"/>
  <circle cx="30" cy="88" r="2" fill="#D9F5FF" opacity=".75"/><circle cx="129" cy="72" r="2.5" fill="#F6DDAA" opacity=".85"/>
  <path d="M18 160Q22 119 54 112L80 132L106 112Q138 119 142 160Z" fill={`url(#${coatId})`}/>
  <path d="M58 116L80 137L102 116L111 160H49Z" fill="#F8FBFF"/>
  <path d="M69 117L80 137L91 117L85 160H75Z" fill="#D9E7F2"/>
  <path d="M74 124L80 139L86 124" fill="none" stroke="#7895AC" strokeWidth="2"/>
  <path d="M48 127L60 120L70 160H50Z" fill="#DCE8F2" opacity=".8"/>
  <path d="M112 127L100 120L90 160H110Z" fill="#DCE8F2" opacity=".8"/>
  <path d="M56 119L68 126L61 143L48 128Z" fill="#FFFFFF" stroke="#B8CAD9" strokeWidth="1"/>
  <path d="M104 119L92 126L99 143L112 128Z" fill="#FFFFFF" stroke="#B8CAD9" strokeWidth="1"/>
  <path d="M80 137L80 159" stroke="#AFC3D4" strokeWidth="1.5" opacity=".8"/>
  <path d="M109 137Q119 139 119 153" fill="none" stroke="#3D7189" strokeWidth="3" strokeLinecap="round"/>
  <circle cx="119" cy="154" r="4" fill="#D8EDF5" stroke="#3D7189" strokeWidth="2"/>
  <path d="M67 114L80 126L93 114L88 108H72Z" fill={value.skinTone}/>
  {(long||bob)&&<path d={long?'M40 59Q36 14 80 14Q125 14 120 61L119 134Q109 146 98 130L101 59H58L62 133Q42 142 39 123Z':'M42 57Q39 15 80 15Q122 16 119 60L112 106H48Z'} fill={`url(#${hairId})`}/>}
  <ellipse cx="44" cy="79" rx="6" ry="11" fill={value.skinTone} stroke="#8B5745" strokeOpacity=".22" strokeWidth="1.2"/><ellipse cx="116" cy="79" rx="6" ry="11" fill={value.skinTone} stroke="#8B5745" strokeOpacity=".22" strokeWidth="1.2"/>
  <path d={facePath} fill={value.skinTone}/>
  <path d={facePath} fill={`url(#${skinId})`}/>
  <g clipPath={`url(#${clipId})`}>
   <ellipse cx="54" cy="86" rx="9" ry="15" fill="#E58B78" opacity=".17"/><ellipse cx="106" cy="86" rx="9" ry="15" fill="#E58B78" opacity=".17"/>
   <path d="M55 69Q65 62 75 67M85 67Q95 62 105 69" stroke="#FFFFFF" strokeOpacity=".16" strokeWidth="1.5" fill="none"/>
   <path d="M55 65Q65 59 74 64M86 64Q96 59 105 65" stroke={value.hairColor} strokeWidth="4" strokeLinecap="round" fill="none"/>
   <ellipse cx="66" cy="76" rx="5.1" ry="6.2" fill="#FFFFFF" opacity=".94"/><ellipse cx="94" cy="76" rx="5.1" ry="6.2" fill="#FFFFFF" opacity=".94"/>
   <ellipse cx="66.5" cy="76" rx="3.1" ry="4.4" fill="#302B35"/><ellipse cx="93.5" cy="76" rx="3.1" ry="4.4" fill="#302B35"/>
   <circle cx="67.4" cy="74.2" r="1.4" fill="#FFFFFF"/><circle cx="94.4" cy="74.2" r="1.4" fill="#FFFFFF"/>
   {value.presentation==="feminine"&&<path d="M59 68L55 64M66 66L65 62M101 66L102 62M108 68L112 64" stroke={value.hairColor} strokeWidth="1.8" strokeLinecap="round"/>}
   <path d="M80 78L76 91Q80 94 84 91" fill="none" stroke="#8B5745" strokeWidth="2" strokeLinecap="round"/>
   <path d="M77 92Q80 94 83 92" fill="none" stroke="#FFFFFF" strokeOpacity=".32" strokeWidth="1.2" strokeLinecap="round"/>
   <path d="M70 100Q80 107 90 100" fill="none" stroke="#8B454B" strokeWidth="2.7" strokeLinecap="round"/>
   <path d="M73 104Q80 108 87 104" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="1"/>
   {value.beard!=='none'&&<path d={value.beard==='full'?'M48 91Q51 119 80 125Q109 119 112 91L105 112Q80 139 55 112Z':value.beard==='short'?'M51 94Q56 119 80 121Q104 119 109 94L100 110Q80 126 60 110Z':'M55 97Q80 111 105 97L100 109Q80 119 60 109Z'} fill={value.hairColor} opacity={value.beard==='stubble'?.48:.94}/>}
  </g>
  {!long&&!bob&&value.hairStyle!=='none'&&<path d={curly?'M43 66Q28 31 50 29Q55 8 76 23Q96 7 108 28Q133 29 117 68L108 53Q96 42 80 47Q62 41 51 57Z':buzz?'M45 61Q42 25 80 24Q118 25 115 61L104 49H56Z':'M43 64Q35 25 78 20Q121 21 117 63L107 47Q94 37 80 43Q63 38 52 51Z'} fill={value.hairColor}/>}
  {value.accessory==='glasses'&&<g fill="none" stroke="#263746" strokeWidth="3"><rect x="49" y="68" width="27" height="19" rx="7"/><rect x="84" y="68" width="27" height="19" rx="7"/><path d="M76 76h8"/></g>}
  {value.accessory==='headband'&&<path d="M44 56Q80 34 116 56" fill="none" stroke="#E9BD62" strokeWidth="8"/ >}
  <path d="M57 119L80 139L103 119" fill="none" stroke="#A9BDCC" strokeWidth="2"/>
  <path d="M43 145Q51 140 59 146M101 146Q109 140 117 145" fill="none" stroke="#FFFFFF" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round"/>
  <path d="M30 151Q46 143 58 151M102 151Q114 143 130 151" stroke="#FFFFFF" strokeOpacity=".28" strokeWidth="2" fill="none"/>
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
