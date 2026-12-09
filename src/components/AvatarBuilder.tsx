import { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar, Style } from '@dicebear/core';
import openPeeps from '@dicebear/styles/open-peeps.json' with { type: 'json' };
import { Check, ChevronDown, Sparkles } from 'lucide-react';

export type AvatarConfig = {
  presentation: 'masculine' | 'feminine' | 'neutral';
  skinTone: string;
  hairStyle: 'short' | 'curly' | 'long' | 'bob' | 'buzz' | 'none';
  hairColor: string;
  beard: 'none' | 'stubble' | 'short' | 'full';
  accessory: 'none' | 'glasses' | 'headband';
  outfit: 'white-coat' | 'scrubs' | 'surgical-gown' | 'casual';
  clothingColor: string;
};
const KEY='plastquest-avatar-v1';
export const DEFAULT_AVATAR:AvatarConfig={presentation:'masculine',skinTone:'#C98F68',hairStyle:'short',hairColor:'#30231F',beard:'short',accessory:'none',outfit:'white-coat',clothingColor:'#E4EEF6'};
const isChoice=<T extends string>(value:unknown,choices:readonly T[]):value is T=>typeof value==='string'&&choices.includes(value as T);
function normalizeAvatarConfig(raw:unknown):AvatarConfig{
 const value=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw as Record<string,unknown>:{};
 const color=(candidate:unknown,fallback:string)=>typeof candidate==='string'&&/^#?[0-9a-fA-F]{6}$/.test(candidate)?(candidate.startsWith('#')?candidate:'#'+candidate):fallback;
 return {
  presentation:isChoice(value.presentation,['masculine','feminine','neutral'] as const)?value.presentation:'masculine',
  skinTone:color(value.skinTone,DEFAULT_AVATAR.skinTone),
  hairStyle:isChoice(value.hairStyle,['short','curly','long','bob','buzz','none'] as const)?value.hairStyle:DEFAULT_AVATAR.hairStyle,
  hairColor:color(value.hairColor,DEFAULT_AVATAR.hairColor),
  beard:isChoice(value.beard,['none','stubble','short','full'] as const)?value.beard:DEFAULT_AVATAR.beard,
  accessory:isChoice(value.accessory,['none','glasses','headband'] as const)?value.accessory:DEFAULT_AVATAR.accessory,
  outfit:isChoice(value.outfit,['white-coat','scrubs','surgical-gown','casual'] as const)?value.outfit:DEFAULT_AVATAR.outfit,
  clothingColor:color(value.clothingColor,DEFAULT_AVATAR.clothingColor)
 };
}
const tones=[['Warm beige','#E8B995'],['Olive','#C98F68'],['Tan','#A96F4D'],['Deep brown','#70452F'],['Dark','#422B25']];
const hairs=[['Dark','#30231F'],['Brown','#68432E'],['Blonde','#C6A15B'],['Copper','#A95736'],['Silver','#9A9DA5'],['Black','#17191E']];
const styles:AvatarConfig['hairStyle'][]=['short','curly','long','bob','buzz','none'];
const outfitOptions=[
 {id:'white-coat',label:'White coat',colors:[['Classic white','#E4EEF6'],['Warm white','#F5F1E8']]},
 {id:'scrubs',label:'Scrubs',colors:[['Surgical blue','#397CA8'],['Teal','#168F8A'],['Navy','#243B64'],['Green','#39765A'],['Burgundy','#873F58']]},
 {id:'surgical-gown',label:'Surgical gown',colors:[['Sterile blue','#78AFC8'],['Surgical green','#5B947A'],['Deep teal','#287D79']]},
 {id:'casual',label:'Casual',colors:[['Charcoal','#46515F'],['Black','#242B36'],['Olive','#68765A'],['Sand','#C7AD8A']]}
] as const;
const beards:AvatarConfig['beard'][]=['none','stubble','short','full'];
function AvatarArt({value,size=160}:{value:AvatarConfig;size?:number}){
 const avatar=useMemo(()=>{
  const tags:string[]=['mood:positive'];
  const headVariants = {
   short:['short1','short2','short3','short4','short5','pomp','mohawk','mohawk2','grayShort','flatTopLong'],
   curly:['longCurly','longAfro','afro','twists','twists2','dreads1','dreads2','cornrows','cornrows2','bantuKnots'],
   long:['long','longBangs','longAfro','longCurly','bun','bun2','buns','grayBun','twists'],
   bob:['medium1','medium2','medium3','mediumBangs','mediumBangs2','mediumBangs3','mediumStraight','bangs','bangs2','grayMedium'],
   buzz:['shaved1','shaved2','shaved3','flatTop','flatTopLong','mohawk','mohawk2'],
   none:['noHair1','noHair2','noHair3']
  } as const;
  const facialHairVariants = {
   stubble:['chin','moustache1','moustache2','moustache3','moustache4'],
   short:['goatee1','goatee2','full','moustache5','moustache6','moustache7'],
   full:['full2','full3','full4','full','goatee1','goatee2','moustache8','moustache9']
  } as const;
  const expressionVariants=['calm','cheeky','cute','driven','explaining','lovingGrin1','lovingGrin2','smile','smileBig','smileTeethGap'] as const;
  if(value.presentation==='masculine')tags.push('facialHair');
  if(value.presentation==='feminine'||value.presentation==='neutral')tags.push('!facialHair');
  if(value.accessory==='headband')tags.push('headwear:headband');
  // Appearance colours must never participate in the seed: changing a swatch
  // should recolour the same character, not roll a different face or hairstyle.
  const seed=[value.presentation,value.hairStyle,value.beard,value.accessory].join('-');
  return new Avatar(new Style(openPeeps),{
   seed,
   size,
   backgroundColor:['102b45','244d70','35466b'],
   skinColor:[value.skinTone.replace('#','')],
   headContrastColor:[value.hairColor.replace('#','')],
   headContrastColorFill:'solid',
   headContrastColorOrder:'fixed',
   inkColor:['302820'],
   clothingColor:[value.clothingColor.replace('#','')],
   clothingColorFill:'solid',
   clothingColorOrder:'fixed',
   ...(value.accessory!=='headband'?{headVariant:headVariants[value.hairStyle]}:{}),
   expressionVariant:expressionVariants,
   ...(value.beard!=='none'?{facialHairVariant:facialHairVariants[value.beard]}:{}),
   facialHairProbability:value.beard==='none'?0:100,
   ...(value.accessory==='glasses'?{accessoriesVariant:['glasses','glasses2','glasses3','glasses4','glasses5']}:{}),
   accessoriesProbability:value.accessory==='glasses'?100:0,
   maskProbability:0,
   tags
  }).toDataUri();
 },[value,size]);
 const garment=value.clothingColor;
 const ink='#302820';
 return <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={`Illustrated surgeon avatar wearing ${value.outfit}`} xmlns="http://www.w3.org/2000/svg">
  <image href={avatar} x="0" y="0" width="120" height="120" preserveAspectRatio="xMidYMid meet"/>
  {value.outfit==='white-coat'&&<g stroke={ink} strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
   <path d="M18 120 Q19 91 38 82 L51 77 L60 84 L69 77 L82 82 Q101 91 102 120Z" fill={garment}/>
   <path d="M48 79 L60 91 L53 120 L37 120 L45 94 L36 86Z" fill="#F8FAFC"/>
   <path d="M72 79 L60 91 L67 120 L83 120 L75 94 L84 86Z" fill="#F8FAFC"/>
   <path d="M48 79 L60 91 L54 99 L43 86Z M72 79 L60 91 L66 99 L77 86Z" fill="#DCE6EF"/>
   <path d="M60 91 L60 119 M77 101 L88 101 L87 111 L75 111Z" fill="none"/>
   <path d="M58 101 L62 101 M58 108 L62 108" fill="none"/>
  </g>}
  {value.outfit==='scrubs'&&<g stroke={ink} strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
   <path d="M18 120 Q19 91 38 82 L51 77 L60 89 L69 77 L82 82 Q101 91 102 120Z" fill={garment}/>
   <path d="M48 79 L60 94 L72 79 L67 77 L60 85 L53 77Z" fill="#D9E7EA"/>
   <path d="M60 94 L60 120 M27 101 L39 101 L39 111 L26 111Z M81 101 L94 101 L94 111 L81 111Z" fill="none"/>
  </g>}
  {value.outfit==='surgical-gown'&&<g stroke={ink} strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
   <path d="M18 120 Q19 91 38 82 L51 77 L60 88 L69 77 L82 82 Q101 91 102 120Z" fill={garment}/>
   <path d="M49 79 L60 91 L48 108 L42 91Z" fill="#D7E9EF"/>
   <path d="M71 79 L60 91 L72 108 L78 91Z" fill="#D7E9EF"/>
   <path d="M60 91 L60 120 M48 108 L72 108" fill="none"/>
   <path d="M44 113 Q51 109 56 114 M64 114 Q69 109 76 113" fill="none"/>
  </g>}
  {value.outfit==='casual'&&<g stroke={ink} strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
   <path d="M18 120 Q19 91 38 82 L51 77 L60 85 L69 77 L82 82 Q101 91 102 120Z" fill={garment}/>
   <path d="M49 79 Q60 98 71 79" fill="none" strokeWidth="2.2"/>
   <path d="M39 91 L45 97 M81 91 L75 97" fill="none"/>
   <path d="M60 100 L60 120" fill="none" strokeDasharray="2 3"/>
  </g>}
 </svg>;
}
export function AvatarPreview({value,size=160}:{value:AvatarConfig;size?:number}){return <div className="pq-avatar-art"><AvatarArt value={value} size={size}/></div>}
export default function AvatarBuilder({value,onChange,title='Create your surgeon avatar',compact=false}:{value?:AvatarConfig;onChange?:(v:AvatarConfig)=>void;title?:string;compact?:boolean}){
 const [avatar,setAvatar]=useState<AvatarConfig>(()=>normalizeAvatarConfig(value||DEFAULT_AVATAR));
 const avatarRef=useRef(avatar);
 const hasUserEdited=useRef(false);
 const [saved,setSaved]=useState(false);
 const [isEditing,setIsEditing]=useState(true);
 useEffect(()=>{avatarRef.current=avatar},[avatar]);
 useEffect(()=>{if(value){hasUserEdited.current=true;const next=normalizeAvatarConfig(value);setAvatar(next);avatarRef.current=next;return;}try{const raw=localStorage.getItem(KEY);if(raw&&!hasUserEdited.current){const next=normalizeAvatarConfig(JSON.parse(raw));setAvatar(next);avatarRef.current=next;}}catch{}},[value]);
 const update=(patch:Partial<AvatarConfig>)=>{hasUserEdited.current=true;const next={...avatarRef.current,...patch};avatarRef.current=next;setAvatar(next);onChange?.(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}setSaved(false);};
 useEffect(()=>{let active=true;void fetch('/api/account/avatar',{credentials:'include',cache:'no-store'}).then(async r=>{if(!r.ok)return null;return await r.json()}).then(async data=>{if(!active||hasUserEdited.current)return;if(data?.avatar&&typeof data.avatar==='object'){const next=normalizeAvatarConfig(data.avatar);setAvatar(next);avatarRef.current=next;try{localStorage.setItem(KEY,JSON.stringify(next));}catch{} }else{let local=avatarRef.current;try{const raw=localStorage.getItem(KEY);if(raw)local=normalizeAvatarConfig(JSON.parse(raw))}catch{}await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar:local})});}}).catch(()=>{});return()=>{active=false}},[]);
 const save=async()=>{try{const r=await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar})});if(r.ok){setSaved(true);if(compact)setIsEditing(false);}}catch{}};
 if(compact&&!isEditing)return <section className="pq-avatar-builder compact pq-avatar-collapsed">
  <AvatarPreview value={avatar} size={72}/>
  <div className="pq-avatar-collapsed-copy"><b>Your surgeon avatar</b><small>{saved?'Saved to your account':'Avatar ready'}</small></div>
  <button type="button" className="complete-topic pq-avatar-edit-trigger" onClick={()=>{setIsEditing(true);setSaved(false)}}><Sparkles size={14}/> Edit avatar</button>
 </section>;
 return <section className={'pq-avatar-builder '+(compact?'compact':'')}>
  <header><div><span className="eyebrow"><Sparkles size={13}/> YOUR SURGEON IDENTITY</span><h2>{title}</h2><p>Build a fun illustrated character. This is an avatar, not a photo or a statement about your identity.</p></div><AvatarPreview value={avatar} size={compact?112:142}/></header>
  <div className="pq-avatar-field"><b>Avatar style</b><div className="pq-avatar-choices">{(['masculine','feminine','neutral'] as const).map(x=><button key={x} className={avatar.presentation===x?'selected':''} onClick={()=>update({presentation:x,...(x==='masculine'?{}:{beard:'none'})})}>{x[0].toUpperCase()+x.slice(1)}{avatar.presentation===x&&<Check size={14}/>}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Skin tone</b><div className="pq-avatar-swatches">{tones.map(([name,color])=><button key={color} title={name} aria-label={name} className={avatar.skinTone===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({skinTone:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Hair colour</b><div className="pq-avatar-swatches">{hairs.map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.hairColor===color} className={avatar.hairColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({hairColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Hair style</b><div className="pq-avatar-choices">{styles.map(x=><button type="button" key={x} className={avatar.hairStyle===x?'selected':''} onClick={()=>update({hairStyle:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  {avatar.presentation==='masculine'&&<div className="pq-avatar-field"><b>Facial hair</b><div className="pq-avatar-choices">{beards.map(x=><button key={x} className={avatar.beard===x?'selected':''} onClick={()=>update({beard:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>}
  <div className="pq-avatar-field"><b>Outfit</b><div className="pq-avatar-choices">{outfitOptions.map(x=><button type="button" key={x.id} className={avatar.outfit===x.id?'selected':''} onClick={()=>update({outfit:x.id,clothingColor:x.colors[0][1]})}>{x.label}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Outfit colour</b><div className="pq-avatar-swatches">{(outfitOptions.find(x=>x.id===avatar.outfit)?.colors||outfitOptions[0].colors).map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.clothingColor===color} className={avatar.clothingColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({clothingColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Accessory</b><div className="pq-avatar-choices">{(['none','glasses','headband'] as const).map(x=><button key={x} className={avatar.accessory===x?'selected':''} onClick={()=>update({accessory:x})}>{x==='none'?'None':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <footer><button className="complete-topic" onClick={()=>void save()}>Save avatar</button>{saved&&<small>Avatar saved to your account.</small>}</footer>
 </section>;
}
