import { useState } from 'react';
import { useI18n } from '../i18n';
import { canPublishFlapVisual, type FlapAtlasVisual } from '../data/flapAtlasSchema';

export default function FlapAtlasVisualViewer({ visual }: { visual?: FlapAtlasVisual }) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string | null>(null);
  if (!visual || !canPublishFlapVisual(visual)) return <div className="flap-visual-coming-soon" role="status"><span className="eyebrow">VISUAL ATLAS</span><strong>{t('flapAtlas.visual.pendingTitle')}</strong><p>{t('flapAtlas.visual.pendingDescription')}</p></div>;
  const active = visual.landmarks.find(item => item.id === selected);
  return <figure className="flap-ai-visual">
    <div className="flap-ai-visual-stage">
      <img src={visual.src} alt={t(visual.altKey)} loading="lazy" decoding="async"/>
      {visual.landmarks.filter(item => item.reviewStatus === 'clinically_reviewed').map(item => <button key={item.id} type="button" className={'flap-ai-hotspot layer-'+item.layer} style={{left:(item.x/10)+'%',top:(item.y/10)+'%'}} aria-label={t(item.labelKey)} aria-pressed={selected===item.id} onClick={()=>setSelected(selected===item.id?null:item.id)}><span/></button>)}
      {active && <div className="flap-ai-hotspot-label">{t(active.labelKey)}</div>}
    </div>
    <figcaption><span>{t('flapAtlas.visual.aiLabel')}</span><small>{t('flapAtlas.visual.clinicalNote')}</small></figcaption>
  </figure>;
}
