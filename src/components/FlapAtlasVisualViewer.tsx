import { useState } from 'react';
import { useI18n } from '../i18n';
import { canPublishFlapVisual, type FlapAtlasVisual } from '../data/flapAtlasSchema';

export default function FlapAtlasVisualViewer({ visual }: { visual?: FlapAtlasVisual }) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string | null>(null);
  if (!visual || !canPublishFlapVisual(visual)) return <div className="flap-visual-coming-soon" role="status"><span className="eyebrow">VISUAL ATLAS</span><strong>{t('flapAtlas.visual.pendingTitle')}</strong><p>{t('flapAtlas.visual.pendingDescription')}</p></div>;
  const active = visual.landmarks.find(item => item.id === selected);
  return <figure className="flap-ai-visual">
    <div className="flap-ai-visual-toolbar"><span>{t('flapAtlas.visual.aiLabel')}</span><button type="button" onClick={() => setSelected(null)}>Clean View</button></div>
    <div className="flap-ai-visual-layout">
      <div className="flap-ai-visual-stage">
        <img src={visual.src} alt={t(visual.altKey)} loading="lazy" decoding="async"/>
        {visual.landmarks.filter(item => item.reviewStatus === 'clinically_reviewed').map((item, index) => <button key={item.id} type="button" className={'flap-ai-hotspot layer-'+item.layer} style={{left:(item.x/10)+'%',top:(item.y/10)+'%'}} aria-label={t(item.labelKey)} aria-pressed={selected===item.id} onClick={()=>setSelected(selected===item.id?null:item.id)}><span>{index+1}</span></button>)}
      </div>
      <aside className="flap-ai-visual-legend">
        {active && <section className="flap-ai-selected-detail"><b>{t(active.labelKey)}</b><p>Selected anatomical structure</p></section>}
        <ol>{visual.landmarks.filter(item => item.reviewStatus === 'clinically_reviewed').map((item,index)=><li key={item.id}><button type="button" aria-pressed={selected===item.id} onClick={()=>setSelected(item.id)}><b>{index+1}.</b> {t(item.labelKey)}</button></li>)}</ol>
      </aside>
    </div>
    <figcaption><small>{t('flapAtlas.visual.clinicalNote')}</small></figcaption>
  </figure>;
}
