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
 const maskComponent=(definition as any).components?.mask;
 if(maskComponent?.attributes){
  // Move the medical mask down slightly so it clears the eyes.
  maskComponent.attributes.transform='translate(207.5 336.9)';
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
  expression: 'smile' | 'smileBig' | 'cheeky' | 'serious' | 'awe';
  beard: 'none' | 'stubble' | 'short' | 'full';
  accessory: 'none' | 'glasses' | 'headband' | 'mask';
  outfit: 'scrubs';
  clothingColor: string;
};
const KEY='plastquest-avatar-v1';
const SAVED_KEY='plastquest-avatar-saved-v1';
const SYNC_PENDING_KEY='plastquest-avatar-sync-pending-v1';
function readSavedAvatar():AvatarConfig{try{const raw=localStorage.getItem(KEY);return raw?normalizeAvatarConfig(JSON.parse(raw)):DEFAULT_AVATAR;}catch{return DEFAULT_AVATAR;}}
function hasSavedAvatar():boolean{try{return localStorage.getItem(SAVED_KEY)==='true';}catch{return false;}}
export const DEFAULT_AVATAR:AvatarConfig={presentation:'masculine',characterId:1,skinTone:'#E8B995',hairStyle:'none',hairColor:'#30231F',expression:'smile',beard:'none',accessory:'none',outfit:'scrubs',clothingColor:'#2878B8'};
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
  expression:isChoice(value.expression,['smile','smileBig','cheeky','serious','awe'] as const)?value.expression:DEFAULT_AVATAR.expression,
  beard:isChoice(value.beard,['none','stubble','short','full'] as const)?value.beard:DEFAULT_AVATAR.beard,
  accessory:isChoice(value.accessory,['none','glasses','headband','mask'] as const)?value.accessory:DEFAULT_AVATAR.accessory,
  outfit:'scrubs',
  clothingColor:color(value.clothingColor,DEFAULT_AVATAR.clothingColor)
 };
}
const tones=[['Warm beige','#E8B995'],['Olive','#C98F68'],['Tan','#A96F4D'],['Deep brown','#70452F'],['Dark','#422B25']];
const hairs=[['Black','#30231F'],['Brown','#68432E'],['Blonde','#C6A15B'],['Copper','#A95736'],['Silver','#9A9DA5']];
const hairstylesByPresentation = { masculine:['none','short','curly','buzz','long'], feminine:['long','bob','curly','short','buzz','none'] } as const;
const scrubColors=[
 ['Royal blue','#2878B8'],['Yellow','#E3B52B'],['Navy','#243B64'],
 ['Teal','#168F8A'],['Deep teal','#126B68'],['Emerald','#23865A'],
 ['Forest green','#356B4A'],['Purple','#7156A5'],['Burgundy','#873F58'],
 ['Charcoal','#46515F'],['Black','#17191E'],['White','#F5F7FA']
] as const;
const beards:AvatarConfig['beard'][]=['none','stubble','short','full'];
const expressionVariants=['smile','smileBig','cheeky','serious','awe'] as const;
function AvatarArt({value,size=160}:{value:AvatarConfig;size?:number}){
 const avatar=useMemo(()=>{
  const tags:string[]=['mood:positive'];
  const headVariantsByPresentation = {
   masculine: {
    short:['short1','short2','short3','short4','short5','pomp','mohawk','mohawk2','grayShort','flatTopLong','flatTop'],
    curly:['afro','twists','twists2','dreads1','dreads2','cornrows','cornrows2','bantuKnots'],
    long:['medium1','medium2','medium3','long','longCurly','longAfro'],
    bob:['medium1','medium2','medium3','mediumStraight','grayMedium'],
    buzz:['shaved1','shaved2','shaved3','flatTop','flatTopLong','mohawk','mohawk2'],
    none:['noHair1','noHair2','noHair3']
   },
   feminine: {
    short:['short1','short2','short3','mediumStraight','medium1','medium2','medium3','bangs','bangs2'],
    curly:['longCurly','longAfro','bantuKnots','twists','twists2','cornrows','cornrows2'],
    long:['long','longBangs','longAfro','longCurly','bun','bun2','buns','grayBun'],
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
    backgroundColor:['355a78','456b89','557c99'],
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
    maskVariant:['medicalMask','respirator'],
    maskProbability:value.accessory==='mask'?100:0,
    tags
  };
  return new Avatar(new Style(openPeepsHairColorStyle),avatarOptions as never).toDataUri();
 },[value,size]);
 // Use the native Open Peeps outfit only. The former custom scrub overlay
 // duplicated the garment and made the two colour-matched layers look stacked.
 return <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Illustrated surgeon avatar wearing scrubs" xmlns="http://www.w3.org/2000/svg">
  <image href={avatar} x="0" y="0" width="120" height="120" preserveAspectRatio="xMidYMid meet"/>
 </svg>;
}
export function AvatarPreview({value,size=160}:{value:AvatarConfig;size?:number}){return <div className="pq-avatar-art"><AvatarArt value={value} size={size}/></div>}
export default function AvatarBuilder({value,onChange,title='Create your surgeon avatar',compact=false}:{value?:AvatarConfig;onChange?:(v:AvatarConfig)=>void;title?:string;compact?:boolean}){
 const [avatar,setAvatar]=useState<AvatarConfig>(()=>normalizeAvatarConfig(value||readSavedAvatar()));
 const avatarRef=useRef(avatar);
 const hasUserEdited=useRef(false);
 const [saved,setSaved]=useState(false);
 const [isEditing,setIsEditing]=useState(()=>!hasSavedAvatar());
 useEffect(()=>{avatarRef.current=avatar},[avatar]);
 useEffect(()=>{if(value){hasUserEdited.current=true;const next=normalizeAvatarConfig(value);setAvatar(next);avatarRef.current=next;return;}try{const raw=localStorage.getItem(KEY);if(raw&&!hasUserEdited.current){const next=normalizeAvatarConfig(JSON.parse(raw));setAvatar(next);avatarRef.current=next;}}catch{}},[value]);
 const update=(patch:Partial<AvatarConfig>)=>{hasUserEdited.current=true;const next={...avatarRef.current,...patch};avatarRef.current=next;setAvatar(next);onChange?.(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}setSaved(false);};
 useEffect(()=>{let active=true;void fetch('/api/account/avatar',{credentials:'include',cache:'no-store'}).then(async r=>{if(!r.ok)return null;return await r.json()}).then(async data=>{if(!active||hasUserEdited.current)return;let local=avatarRef.current;try{const raw=localStorage.getItem(KEY);if(raw)local=normalizeAvatarConfig(JSON.parse(raw))}catch{}if(hasSavedAvatar()&&localStorage.getItem(SYNC_PENDING_KEY)==='true'){const sync=await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar:local})});if(sync.ok){localStorage.removeItem(SYNC_PENDING_KEY);}return;}if(data?.avatar&&typeof data.avatar==='object'){const serverAvatar=normalizeAvatarConfig(data.avatar);setAvatar(serverAvatar);avatarRef.current=serverAvatar;try{localStorage.setItem(KEY,JSON.stringify(serverAvatar));localStorage.setItem(SAVED_KEY,'true');}catch{}setSaved(true);setIsEditing(false);}else if(hasSavedAvatar()){const sync=await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar:local})});if(sync.ok){try{localStorage.removeItem(SYNC_PENDING_KEY);}catch{}}}}).catch(()=>{});return()=>{active=false}},[]);
 const save=async()=>{const current=normalizeAvatarConfig(avatarRef.current);try{localStorage.setItem(KEY,JSON.stringify(current));localStorage.setItem(SAVED_KEY,'true');localStorage.setItem(SYNC_PENDING_KEY,'true');}catch{}setAvatar(current);setSaved(true);if(compact)setIsEditing(false);try{const response=await fetch('/api/account/avatar',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({avatar:current})});if(response.ok){try{localStorage.removeItem(SYNC_PENDING_KEY);}catch{}}}catch{/* Keep the pending marker so the latest local avatar is synced on the next visit. */}};
 if(compact&&!isEditing)return <section className="pq-avatar-builder compact pq-avatar-collapsed">
  <AvatarPreview value={avatar} size={72}/>
  <div className="pq-avatar-collapsed-copy"><b>Your surgeon avatar</b><small>{saved?'Saved':'Avatar ready'}</small></div>
  <button type="button" className="complete-topic pq-avatar-edit-trigger" onClick={()=>{setIsEditing(true);setSaved(false)}}><Sparkles size={14}/> Edit avatar</button>
 </section>;
 return <section className={'pq-avatar-builder '+(compact?'compact':'')}>
  <header><div><span className="eyebrow"><Sparkles size={13}/> YOUR SURGEON IDENTITY</span><h2>{title}</h2><p>Choose a base character, then customize the details without changing that character.</p><button type="button" className="complete-topic pq-avatar-refresh" onClick={()=>{let next=avatarRef.current.characterId;while(next===avatarRef.current.characterId)next=Math.floor(Math.random()*100000)+1;update({characterId:next});}}><RefreshCw size={14}/> New character</button></div><AvatarPreview value={avatar} size={compact?112:142}/></header>
  <div className="pq-avatar-field"><b>Character appearance</b><div className="pq-avatar-choices">{(['masculine','feminine'] as const).map(x=><button type="button" key={x} className={avatar.presentation===x?'selected':''} aria-pressed={avatar.presentation===x} onClick={()=>update({presentation:x,hairStyle:x==='feminine'?'long':'none',beard:'none',expression:'smile',skinTone:tones[0][1],hairColor:hairs[0][1],accessory:'none'})}>{x==='masculine'?'Masculine':'Feminine'}{avatar.presentation===x&&<Check size={14}/>}</button>)}</div></div>
  <div className="pq-avatar-field"><b>Skin tone</b><div className="pq-avatar-swatches">{tones.map(([name,color])=><button key={color} title={name} aria-label={name} className={avatar.skinTone===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({skinTone:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Hair colour</b><div className="pq-avatar-swatches">{hairs.map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.hairColor===color} className={avatar.hairColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({hairColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Expression</b><div className="pq-avatar-choices">{expressionVariants.map(x=><button type="button" key={x} className={avatar.expression===x?'selected':''} aria-pressed={avatar.expression===x} onClick={()=>update({expression:x})}>{({smile:'Smile',smileBig:'Big smile',cheeky:'Cheeky',serious:'Serious',awe:'Surprised'} as const)[x]}</button>)}</div></div>
  <div className="pq-avatar-field"><b>{avatar.presentation==='masculine'?'Masculine hairstyles':'Feminine hairstyles'}</b><div className="pq-avatar-choices">{hairstylesByPresentation[avatar.presentation].map(x=><button type="button" key={x} className={avatar.hairStyle===x?'selected':''} aria-pressed={avatar.hairStyle===x} onClick={()=>update({hairStyle:x as AvatarConfig['hairStyle']})}>{x==='none'?'No hair':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  {avatar.presentation==='masculine'&&<div className="pq-avatar-field"><b>Facial hair</b><div className="pq-avatar-choices">{beards.map(x=><button key={x} className={avatar.beard===x?'selected':''} onClick={()=>update({beard:x})}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>}
  <div className="pq-avatar-field"><b>Outfit</b><div className="pq-avatar-choices"><button type="button" className="selected" aria-pressed="true">Scrubs</button></div></div>
  <div className="pq-avatar-field"><b>Scrubs colour</b><div className="pq-avatar-swatches pq-scrub-swatches">{scrubColors.map(([name,color])=><button type="button" key={color} title={name} aria-label={name} aria-pressed={avatar.clothingColor===color} className={avatar.clothingColor===color?'selected':''} style={{'--swatch':color} as React.CSSProperties} onClick={()=>update({clothingColor:color})}/>)}</div></div>
  <div className="pq-avatar-field"><b>Accessory</b><div className="pq-avatar-choices">{(['none','glasses','headband','mask'] as const).map(x=><button type="button" key={x} className={avatar.accessory===x?'selected':''} aria-pressed={avatar.accessory===x} onClick={()=>update({accessory:x})}>{x==='none'?'None':x==='mask'?'Medical mask':x[0].toUpperCase()+x.slice(1)}</button>)}</div></div>
  <footer><button className="complete-topic" onClick={()=>void save()}>Save avatar</button>{saved&&<small>Avatar saved.</small>}</footer>
 </section>;
}
