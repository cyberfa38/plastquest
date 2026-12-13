import { useState } from 'react';
import { useI18n } from '../../i18n';
import { isQuestionVisualApprovedForLearners, isVisualApprovedForLearners, resolveLocalizedText, type LessonVisualBlock, type QuestionVisualAttachment, type VisualAssetRef, type VisualHotspot, type VisualPlacement } from '../visualSchema';

function ApprovedImage({asset,onZoom}:{asset:VisualAssetRef;onZoom?:()=>void}){
 const {language,t}=useI18n();
 return <button type="button" className="pq-lesson-visual-image" onClick={onZoom} aria-label={t('lessonVisual.zoom')}><img src={asset.srcWebp} width={asset.width} height={asset.height} loading="lazy" decoding="async" alt={resolveLocalizedText(asset.alt,language)||t('lessonVisual.imageAlt')}/><span>{t('lessonVisual.zoom')}</span></button>;
}
function HotspotList({hotspots}:{hotspots:VisualHotspot[]}){
 const {language,t}=useI18n();const [active,setActive]=useState<string|null>(null);const selected=hotspots.find(x=>x.id===active);
 if(!hotspots.length)return null;
 return <div className="pq-lesson-hotspots"><div className="pq-lesson-hotspot-list" aria-label={t('lessonVisual.hotspot')}>{hotspots.map((item,index)=><button key={item.id} type="button" className={active===item.id?'active':''} onClick={()=>setActive(active===item.id?null:item.id)}><span>{index+1}</span>{resolveLocalizedText(item.label,language)}</button>)}</div>{selected&&<div className="pq-lesson-hotspot-detail"><b>{resolveLocalizedText(selected.label,language)}</b><p>{resolveLocalizedText(selected.description,language)}</p>{selected.clinicalPearl&&<small>{resolveLocalizedText(selected.clinicalPearl,language)}</small>}</div>}</div>;
}
function VisualCard({block}:{block:LessonVisualBlock}){
 const {language,t}=useI18n();const [zoom,setZoom]=useState<VisualAssetRef|null>(null);const [stepIndex,setStepIndex]=useState(0);const [visibleLayers,setVisibleLayers]=useState(()=> (block.layers||[]).filter(x=>x.defaultVisible!==false).map(x=>x.id));const step=block.steps?.[stepIndex];const asset=step?.asset||block.primaryAsset;const title=resolveLocalizedText(block.title,language);
 return <figure className="pq-lesson-visual-card"><figcaption><b>{title}</b>{block.caption&&<span>{resolveLocalizedText(block.caption,language)}</span>}</figcaption>
 {block.mode==='before-after'?<div className="pq-lesson-before-after">{[block.primaryAsset,block.secondaryAsset].map((item,index)=>item&&<div key={item.assetId}><img src={item.srcWebp} loading="lazy" width={item.width} height={item.height} alt={resolveLocalizedText(item.alt,language)}/><small>{t(index===0?'lessonVisual.before':'lessonVisual.after')}</small></div>)}</div>
 :block.mode==='layers'?<div className="pq-lesson-layers"><div className="pq-lesson-layer-stack">{(block.layers||[]).filter(layer=>visibleLayers.includes(layer.id)).map(layer=><img key={layer.id} src={layer.asset.srcWebp} loading="lazy" width={layer.asset.width} height={layer.asset.height} alt={resolveLocalizedText(layer.asset.alt,language)}/>)}</div><div className="pq-lesson-layer-controls">{(block.layers||[]).map(layer=><button key={layer.id} type="button" aria-pressed={visibleLayers.includes(layer.id)} onClick={()=>setVisibleLayers(current=>current.includes(layer.id)?current.filter(id=>id!==layer.id):[...current,layer.id])}>{resolveLocalizedText(layer.label,language)}</button>)}</div></div>
 :asset?<><ApprovedImage asset={asset} onZoom={()=>setZoom(asset)}/>{block.mode==='sequence'&&<div className="pq-lesson-sequence-controls"><button type="button" disabled={stepIndex===0} onClick={()=>setStepIndex(i=>i-1)}>{t('lessonVisual.previous')}</button><span>{t('lessonVisual.step')} {stepIndex+1}/{block.steps?.length}</span><button type="button" disabled={stepIndex>=(block.steps?.length||1)-1} onClick={()=>setStepIndex(i=>i+1)}>{t('lessonVisual.next')}</button><p>{step&&resolveLocalizedText(step.description,language)}</p></div>}{(block.mode==='hotspots'||block.mode==='sequence')&&<HotspotList hotspots={step?.hotspots||block.hotspots||[]}/>}</>:null}
 {zoom&&<div className="pq-lesson-zoom-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={()=>setZoom(null)}><button type="button" onClick={()=>setZoom(null)} aria-label={t('lessonVisual.close')}>×</button><img src={zoom.srcWebp} width={zoom.width} height={zoom.height} alt={resolveLocalizedText(zoom.alt,language)}/></div>}</figure>;
}
export function LessonVisualHost({blocks,placement}:{blocks?:LessonVisualBlock[];placement:VisualPlacement}){
 if(!blocks?.length)return null;
 return <div className="pq-lesson-visual-host">{blocks.filter(block=>block.placement===placement&&isVisualApprovedForLearners(block)).map(block=><VisualCard key={block.id} block={block}/>)}</div>;
}
export function QuestionVisualFigure({visual}:{visual:QuestionVisualAttachment}){
 const {language}=useI18n();if(!isQuestionVisualApprovedForLearners(visual))return null;
 return <figure className="pq-question-visual"><img src={visual.asset.srcWebp} width={visual.asset.width} height={visual.asset.height} loading="lazy" alt={resolveLocalizedText(visual.asset.alt,language)}/>{visual.caption&&<figcaption>{resolveLocalizedText(visual.caption,language)}</figcaption>}{visual.hotspots?.length?<HotspotList hotspots={visual.hotspots}/>:null}</figure>;
}
