import {useMemo,useState} from 'react';
import {useI18n} from '../i18n';
import {getFlapAnatomyDiagram,type AnatomyLayer} from '../data/flapAnatomyDiagrams';
const layers:AnatomyLayer[]=['landmarks','planes','vascular','nerves'];
export default function FlapAnatomyDiagram({flapId}:{flapId:string}) {
 const {t}=useI18n();
 const diagram=getFlapAnatomyDiagram(flapId);
 const [activeLayers,setActiveLayers]=useState<AnatomyLayer[]>(layers);
 const [hideLabels,setHideLabels]=useState(false);
 const [selected,setSelected]=useState<string|null>(null);
 const selectedHotspot=diagram?.hotspots.find(h=>h.id===selected);
 const reset=()=>{setActiveLayers(layers);setHideLabels(false);setSelected(null);};
 const toggleLayer=(layer:AnatomyLayer)=>setActiveLayers(current=>current.includes(layer)?current.filter(x=>x!==layer):[...current,layer]);
 const visibleHotspots=useMemo(()=>diagram?.hotspots.filter(h=>h.layers.some(layer=>activeLayers.includes(layer)))||[],[diagram,activeLayers]);
 if(!diagram)return null;
 return <section className="fad-panel" aria-label={t('flapAtlas.anatomy.title')}>
  <div className="fad-heading"><div><span className="fad-eyebrow">{t('flapAtlas.anatomy.kicker')}</span><h3>{t('flapAtlas.anatomy.title')}</h3><p>{diagram.orientation} · {t('flapAtlas.anatomy.reviewPending')}</p></div><button type="button" className="fad-reset" onClick={reset}>{t('flapAtlas.anatomy.reset')}</button></div>
  <div className="fad-toolbar" aria-label={t('flapAtlas.anatomy.layers')}>
   {layers.map(layer=><button type="button" key={layer} aria-pressed={activeLayers.includes(layer)} className={activeLayers.includes(layer)?'is-active':''} onClick={()=>toggleLayer(layer)}>{t('flapAtlas.anatomy.layer.'+layer)}</button>)}
   <button type="button" aria-pressed={hideLabels} className={hideLabels?'is-active fad-recall':''} onClick={()=>{setHideLabels(value=>!value);setSelected(null);}}>{hideLabels?t('flapAtlas.anatomy.showLabels'):t('flapAtlas.anatomy.hideLabels')}</button>
  </div>
  <div className="fad-canvas">
   <svg viewBox="0 0 640 440" role="img" aria-label={diagram.orientation+' schematic anatomy; not to scale'}>
    <defs><pattern id="fad-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" className="fad-grid-line" fill="none"/></pattern></defs>
    <rect x="0" y="0" width="640" height="440" fill="url(#fad-grid)"/>
    {diagram.baseShapes.map((shape,i)=><path key={i} d={shape.d} className={'fad-shape fad-'+shape.kind}/>)}
    {activeLayers.includes('planes')&&diagram.planes.map((item,i)=><g key={'p'+i}><path d={item.d} className="fad-plane"/>{!hideLabels&&<title>{item.label}</title>}</g>)}
    {activeLayers.includes('vascular')&&diagram.vascular.map((item,i)=><g key={'v'+i}><path d={item.d} className="fad-vessel"/>{!hideLabels&&<title>{item.label}</title>}</g>)}
    {activeLayers.includes('nerves')&&diagram.nerves.map((item,i)=><g key={'n'+i}><path d={item.d} className="fad-nerve"/>{!hideLabels&&<title>{item.label}</title>}</g>)}
    {activeLayers.includes('landmarks')&&diagram.landmarks.map((item,i)=><g key={'l'+i}><circle cx={item.x} cy={item.y} r="4" className="fad-landmark"/>{!hideLabels&&<text x={item.x+8} y={item.y-8} className="fad-svg-label">{item.label}</text>}</g>)}
   </svg>
   {visibleHotspots.map(h=><button key={h.id} type="button" className={'fad-pin'+(h.dangerZone?' is-danger':'')+(selected===h.id?' is-selected':'')} style={{left:(h.x/640*100)+'%',top:(h.y/440*100)+'%'}} aria-label={h.label+(h.dangerZone?', danger zone':'')} aria-pressed={selected===h.id} title={hideLabels?'':h.label} onClick={()=>setSelected(current=>current===h.id?null:h.id)}><span>{h.dangerZone?'!':'•'}</span></button>)}
  </div>
  {selectedHotspot&&<div className="fad-hotspot-detail" role="status"><div><b>{selectedHotspot.label}</b>{selectedHotspot.dangerZone&&<span>{t('flapAtlas.anatomy.dangerZone')}</span>}</div><p>{selectedHotspot.description}</p></div>}
  <div className="fad-legend"><span><i className="fad-legend-vessel"/> {t('flapAtlas.anatomy.legend.vessels')}</span><span><i className="fad-legend-nerve"/> {t('flapAtlas.anatomy.legend.nerves')}</span><span><i className="fad-legend-danger"/> {t('flapAtlas.anatomy.legend.danger')}</span></div>
  <p className="fad-disclaimer">{t('flapAtlas.anatomy.schematicNotice')}</p>
 </section>;
}
