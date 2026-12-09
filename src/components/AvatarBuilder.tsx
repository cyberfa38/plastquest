import { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar, Style } from '@dicebear/core';
import openPeeps from '@dicebear/styles/open-peeps.json' with { type: 'json' };

// Open Peeps stores most hair silhouettes in the "ink" color group, while only
// a subset uses "headContrast". Route hair fills to the dedicated hair palette
// across every head variant, without recoloring outlines or facial details.
const openPeepsHairColorStyle = (() => {
 const definition = JSON.parse(JSON.stringify(openPeeps)) as typeof openPeeps;
 const headVariants = (definition as any).components?.head?.variants;
 if (headVariants && typeof headVariants === 'object') {
  const remapHairFills = (node: unknown): void => {
   if (!node || typeof node !== 'object') return;
   const record = node as Record<string, unknown>;
   const attributes = record.attributes as Record<string, unknown> | undefined;
   const fill = attributes?.fill as Record<string, unknown> | undefined;
   if (fill?.type === 'color' && fill.name === 'ink') fill.name = 'headContrast';
   Object.values(record).forEach(remapHairFills);
  };
  Object.values(headVariants).forEach(remapHairFills);
 }
 return definition;
})();
import { Check, RefreshCw, Sparkles } from 'lucide-react';

export type AvatarConfig = {
  presentation: 'masculine' | 'feminine';
  characterId: number;
  skinTone: string;
  hairStyle: 'short' | 'curly' | 'long' | 'bob' | 'buzz' | 'none';
  hairColor: string;
  expression: 'calm' | 'smile' | 'smileBig' | 'smileTeethGap' | 'cheeky' | 'explaining' | 'serious' | 'concerned' | 'awe' | 'tired';
  beard: 'none' | 'stubble' | 'short' | 'full';
  accessory: 'none' | 'glasses' | 'headband';
  outfit: 'scrubs';
  clothingColor: string;
};
const KEY='plastquest-avatar-v1';
export const DEFAULT_AVATAR:AvatarConfig={presentation:'masculine',characterId:1,skinTone:'#C98F68',hairStyle:'short',hairColor:'#30231F',expression:'smile',beard:'short',accessory:'none',outfit:'scrubs',clothingColor:'#2878B8'};
const isChoice=<T extends string>(value:unknown,choices:readonly T[]):value is T=>typeof value==='string'&&choices.includes(value as T);
function normalizeAvatarConfig(raw:unknown):AvatarConfig{
 const value=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw as Record<string,unknown>:{};
 const color=(candidate:unknown,fallback:string)=>typeof candidate==='string'&&/^#?[0-9a-fA-F]{6}$/.test(candidate)?(candidate.startsWith('#')?candidate:'#'+candidate):fallback;
 return {
  presentation:isChoice(value.presentation,['masculine','feminine'] as const)?value.presentation:'masculine',
  characterId:Number.isInteger(value.characterId)&&Number(value.characterId)>=1&&Number(value.characterId)<=100000?Number(value.characterId):DEFAULT_AVATAR.characterId,
  skinTone:color(value.skinTone,DEFAULT_AVATAR.skinTone),
  hairStyle:isChoice(value.hairStyle,['short','curly','long','bob','buzz','none'] as const)?value.hairStyle:DEFAULT_AVATAR.hairStyle,
  hairColor:color(value.hairColor,DEFAULT_AVATAR.hairColor),
  expression:isChoice(value.expression,['calm','smile','smileBig','smileTeethGap','cheeky','explaining','serious','concerned','awe','tired'] as const)?value.expression:DEFAULT_AVATAR.expression,
  beard:isChoice(value.beard,['none','stubble','short','full'] as const)?value.beard:DEFAULT_AVATAR.beard,
  accessory:isChoice(value.accessory,['none','glasses','headband'] as const)?value.accessory:DEFAULT_AVATAR.accessory,
  outfit:'scrubs',
  clothingColor:color(value.clothingColor,DEFAULT_AVATAR.clothingColor)
 };
}
const tones=[['Warm beige','#E8B995'],['Olive','#C98F68'],['Tan','#A96F4D'],['Deep brown','#70452F'],['Dark','#422B25']];
const hairs=[['Dark','#30231F'],['Brown','#68432E'],['Blonde','#C6A15B'],['Copper','#A95736'],['Silver','#9A9DA5'],['Black','#17191E']];
const hairstylesByPresentation = { masculine:['short','curly','long','buzz','none'], feminine:['short','curly','long','bob','buzz','none'] } as const;
const scrubColors=[
 ['Royal blue','#2878B8'],['Yellow','#E3B52B'],['Navy','#243B64'],
 ['Teal','#168F8A'],['Deep teal','#126B68'],['Emerald','#23865A'],
 ['Forest green','#356B4A'],['Purple','#7156A5'],['Burgundy','#873F58'],
 ['Charcoal','#46515F'],['Black','#17191E'],['White','#F5F7FA']
] as const;
const beards:AvatarConfig['beard'][]=['none','stubble','short','full'];
function AvatarArt({value,size=160}:{value:AvatarConfig;size?:number}){
 const avatar=useMemo(()=>{
  const tags:string[]=['mood:positive'];
  const headVariantsByPresentation = {
   masculine: {
    short:['short1','short2','short3','short4','short5','pomp','mohawk','mohawk2','grayShort','flatTopLong','flatTop','medium1','medium2','medium3'],
    curly:['afro','twists','twists2','dreads1','dreads2','cornrows','cornrows2','longCurly','bantuKnots','longAfro'],
    long:['long','longCurly','longAfro','longBangs','twists','twists2','dreads1','dreads2','bun','bun2','buns'],
    bob:['medium1','medium2','medium3','mediumStraight','grayMedium'],
    buzz:['shaved1','shaved2','shaved3','flatTop','flatTopLong','mohawk','mohawk2'],
    none:['noHair1','noHair2','noHair3']
   },
   feminine: {
    short:['short1','short2','short3','mediumStraight','medium1','medium2','medium3','pomp','grayShort','bangs','bangs2'],
    curly:['longCurly','longAfro','afro','bantuKnots','twists','twists2','cornrows','cornrows2','dreads1','dreads2'],
    long:['long','longBangs','longAfro','longCurly','bun','bun2','buns','grayBun','twists','twists2','dreads1','dreads2'],
    bob:['mediumBangs','mediumBangs2','mediumBangs3','mediumStraight','bangs','bangs2','medium1','medium2'],
    buzz:['shaved1','shaved2','shaved3'],
    none:['noHair1','noHair2','noHair3']
   },
 } as const;
  const facialHairVariants = {
   stubble:['chin','moustache1','moustache2','moustache3','moustache4'],
   short:['goatee1','goatee2','full','moustache5','moustache6','moustache7'],
   full:['full2','full3','full4','full','goatee1','goatee2','moustache8','moustache9']
  } as const;
  const expressionVariants=['calm','smile','smileBig','smileTeethGap','cheeky','explaining','serious','concerned','awe','tired'] as const;
  if(value.presentation==='masculine'&&value.beard!=='none')tags.push('facialHair');
  if(value.presentation==='feminine')tags.push('!facialHair');
  if(value.accessory==='headband')tags.push('headwear:headband');
  // Keep independent controls independent: beard and accessory changes must not
  // reroll the head artwork. Colour swatches are applied to this same stable drawing.
  // The character identity is independent from hair, beard, skin and outfit controls.
  const seed=`plastquest-${value.presentation}-${value.characterId}`;
  const avatarOptions = {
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
    ...(value.accessory!=='headband'?{headVariant:headVariantsByPresentation[value.presentation][value.hairStyle]}:{}),
    expressionVariant:[value.expression],
    ...(value.beard!=='none'?{facialHairVariant:facialHairVariants[value.beard]}:{}),
    facialHairProbability:value.beard==='none'?0:100,
    ...(value.accessory==='glasses'?{accessoriesVariant:['glasses','glasses2','glasses3','glasses4','glasses5']}:{}),
    accessoriesProbability:value.accessory==='glasses'?100:0,
    maskProbability:0,
    tags
  };
  return new Avatar(new Style(openPeepsHairColorStyle),avatarOptions as never).toDataUri();
 },[value,size]);
 const garment=value.clothingColor;
 const ink='#302820';
 return <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Illustrated surgeon avatar wearing V-neck scrubs" xmlns="http://www.w3.org/2000/svg">
  <image href={avatar} x="0" y="0" width="120" height="120" preserveAspectRatio="xMidYMid meet"/>
  <g transform="translate(3 2)" stroke={ink} strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">
   {/* Slightly wider, lower V-neck; even-odd cutout reveals the neck underneath. */}
   <path d="M12 120 L21 108 Q26 104 34 101 L45 97 L60 109 L75 97 L86 101 Q94 104 99 108 L108 120 Z M45 97 L60 109 L75 97 L69 94 L60 103 L51 94 Z" fill={garment} fillRule="evenodd"/>
   {/* Wider V-neck binding */}
   <path d="M45 97 L60 109 L75 97" fill="none" stroke="#DCE7E9" strokeWidth="2.2"/>
   {/* Sleeve hems and shoulder seams */}
   <path d="M21 108 L34 112 M99 108 L86 112 M34 101 L34 112 M86 101 L86 112" fill="none" opacity=".8"/>
   {/* Chest pocket and pen slot */}
   <path d="M75 108 L90 108 L89 118 Q82 120 76 118 Z" fill="none"/>
   <path d="M83 108 L83 114" fill="none" strokeWidth="1.1"/>
   {/* Centre seam */}
   <path d="M60 109 L60 120" fill="none" opacity=".55" strokeWidth="1"/>
  </g>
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
  <header><div><span className="eyebrow"><Sparkles size={13}/> YOUR SURGEON IDENTITY</span><h2>{title}</h2><p>Choose a base character, then customize the details without changing that character.</p><button type="button" className="complete-topic pq-avatar-refresh" onClick={()=>{let next=avatarRef.current.characterId;while(next===avatarRef.current.characterId)next=Math.floor(Math.random()*100000)+1;update({characterId:next});}}><RefreshCw size={14}/> New character</button></div><AvatarPreview value={avatar} size={compact?112:142}/></header>
  <div className="pq-avatar-field"><b>Character appearance</b><div className="pq-avatar-choices">{(['masculine','feminine'] as const).map(x=><button type="button" key={x} className={avatar.presentation===x?'selected':''} aria-pressed={avatar.presentation===x} onClick={()=>update({presentation:x,...(x==='feminine'?{beard:'none'}:{})})}>{x==='masculine'?'Masculine':'Feminine'}{avatar.presentation===x&&<Check size={14}/>}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Skin tone</b><div className="pq-avatar-swatches">{tones.map(([name,color])=><button key={color} title={name} aria-label={name} className={avatar.skinTone===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({skinTone:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Hair colour</b><div className="pq-avatar-swatches">{hairs.map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.hairColor===color} className={avatar.hairColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({hairColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Expression</b><div className="pq-avatar-choices">{expressionVariants.map(x=><button type="button" key={x} className={avatar.expression===x?'selected':''} aria-pressed={avatar.expression===x} onClick={()=>update({expression:x})}>{({calm:'Neutral',smile:'Smile',smileBig:'Big smile',smileTeethGap:'Open smile',cheeky:'Cheeky',explaining:'Explaining',serious:'Serious',concerned:'Concerned',awe:'Surprised',tired:'Tired'} as const)[x]}</button>)}</div></div>
  <div className="pq-avatar-field"><b>{avatar.presentation==='masculine'?'Masculine hairstyles':'Feminine hairstyles'}</b><div className="pq-avatar-choices">{hairstylesByPresentation[avatar.presentation].map(x=><button type="button" key={x} className={avatar.hairStyle===x?'selected':''} aria-pressed={avatar.hairStyle===x} onClick={()=>update({hairStyle:x as AvatarConfig['hairStyle']})}>{x==='none'?'No hair':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  {avatar.presentation==='masculine'&&<div className="pq-avatar-field"><b>Facial hair</b><div className="pq-avatar-choices">{beards.map(x=><button key={x} className={avatar.beard===x?'selected':''} onClick={()=>update({beard:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>}
  <div className="pq-avatar-field"><b>Outfit</b><div className="pq-avatar-choices"><button type="button" className="selected" aria-pressed="true">Scrubs</button></div></div>
  <div className="pq-avatar-field"><b>Scrubs colour</b><div className="pq-avatar-swatches pq-scrub-swatches">{scrubColors.map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.clothingColor===color} className={avatar.clothingColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({clothingColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Accessory</b><div className="pq-avatar-choices">{(['none','glasses','headband'] as const).map(x=><button key={x} className={avatar.accessory===x?'selected':''} onClick={()=>update({accessory:x})}>{x==='none'?'None':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <footer><button className="complete-topic" onClick={()=>void save()}>Save avatar</button>{saved&&<small>Avatar saved to your account.</small>}</footer>
 </section>;
}
