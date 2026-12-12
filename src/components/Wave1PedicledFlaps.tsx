import { useMemo, useState } from 'react';
import { Copy, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useI18n } from '../i18n';
import PedicledFlapActions from './PedicledFlapActions';
import { flapAtlasWave1 } from '../data/flapAtlasWave1';

type Lang = 'en'|'tr'|'de'|'es'|'fr';
type Point = { readonly id:string; readonly x:number; readonly y:number; readonly label:Record<Lang,string>; readonly note?:Record<Lang,string> };
type Plate = { readonly id:string; readonly file:string; readonly landmarks:readonly Point[] };
const L = (lang:string):Lang => (['en','tr','de','es','fr'].includes(lang)?lang:'en') as Lang;
const names = {
 'pectoralis-major-pmmc': {en:'Pectoralis major myocutaneous flap',tr:'Pektoralis major miyokütan flep',de:'Pectoralis-major-myokutaner Lappen',es:'Colgajo miocutáneo de pectoral mayor',fr:'Lambeau myocutané du grand pectoral'},
 'pedicled-latissimus-dorsi': {en:'Pedicled latissimus dorsi flap',tr:'Pediküllü latissimus dorsi flebi',de:'Gestielter Latissimus-dorsi-Lappen',es:'Colgajo pediculado de dorsal ancho',fr:'Lambeau pédiculé du grand dorsal'}
} as const;
const titles = {
 study:{en:'Study mode',tr:'Kendini test et',de:'Lernmodus',es:'Modo de estudio',fr:'Mode étude'},
 clean:{en:'Clean view',tr:'Temiz görünüm',de:'Klare Ansicht',es:'Vista limpia',fr:'Vue épurée'},
 copy:{en:'Copy Coordinates JSON',tr:'Koordinat JSON’unu kopyala',de:'Koordinaten-JSON kopieren',es:'Copiar JSON de coordenadas',fr:'Copier le JSON des coordonnées'},
 copied:{en:'Copied',tr:'Kopyalandı',de:'Kopiert',es:'Copiado',fr:'Copié'},
 pedicle:{en:'Dominant pedicle',tr:'Dominant pedikül',de:'Dominanter Gefäßstiel',es:'Pedículo dominante',fr:'Pédicule dominant'},
 anatomy:{en:'Anatomy',tr:'Anatomi',de:'Anatomie',es:'Anatomía',fr:'Anatomie'},
 design:{en:'Design & transfer',tr:'Tasarım ve transfer',de:'Design und Transfer',es:'Diseño y transferencia',fr:'Dessin et transfert'},
 notice:{en:'AI Medical Illustration · Educational reference only',tr:'AI Tıbbi İllüstrasyon · Yalnızca eğitim amaçlıdır',de:'KI-medizinische Illustration · Nur zu Bildungszwecken',es:'Ilustración médica con IA · Solo referencia educativa',fr:'Illustration médicale IA · Référence pédagogique uniquement'}
} as const;
const notes:Record<string,Record<Lang,string>> = {
 'thoracoacromial-pectoral-branch':{en:'Dominant pectoral branch runs on the deep surface of pectoralis major.',tr:'Dominant pektoral dal pektoralis major kasının derin yüzünde seyreder.',de:'Der dominante Pektoralast verläuft auf der tiefen Muskelfläche.',es:'La rama pectoral dominante discurre por la superficie profunda.',fr:'La branche pectorale dominante chemine sur la face profonde.'},
 'deep-muscle-surface':{en:'The thoracoacromial pedicle is related to the deep muscle surface.',tr:'Torakoakromiyal pedikül kasın derin yüzüyle ilişkilidir.',de:'Der thorakoakromiale Gefäßstiel liegt an der tiefen Muskelfläche.',es:'El pedículo toracoacromial se relaciona con la superficie muscular profunda.',fr:'Le pédicule thoraco-acromial est situé sur la face profonde du muscle.'},
 'internal-thoracic-perforators':{en:'Secondary supply; distinct from the thoracoacromial pedicle. Medial-perforator turnover is a different design.',tr:'Sekonder kanlanmadır; torakoakromiyal pedikülden ayrıdır. Medial perforatörlü turnover farklı bir tasarımdır.',de:'Sekundäre Versorgung, getrennt vom thorakoakromialen Stiel. Medialer Perforator-Turnover ist ein anderes Design.',es:'Aporte secundario, distinto del pedículo toracoacromial. El volteo medial es un diseño diferente.',fr:'Apport secondaire, distinct du pédicule thoraco-acromial. Le retournement médial est un dessin différent.'},
 'skin-paddle':{en:'Illustrative skin-paddle concept; individual perforator anatomy varies.',tr:'Şematik deri adası konsepti; bireysel perforatör anatomisi değişkendir.',de:'Schematisches Hautinselkonzept; die individuelle Perforatoranatomie variiert.',es:'Concepto ilustrativo de isla cutánea; la anatomía perforante varía.',fr:'Concept illustratif d’îlot cutané ; l’anatomie des perforantes varie.'},
 'rotation-arc':{en:'Illustrative arc only. The safe arc depends on the selected pedicle and recipient site.',tr:'Yalnızca örnek rotasyon arkıdır. Güvenli ark seçilen pedikül ve alıcı alana bağlıdır.',de:'Nur ein beispielhafter Rotationsbogen. Der sichere Bogen hängt von Stiel und Empfängerregion ab.',es:'Arco ilustrativo. El arco seguro depende del pedículo y la zona receptora.',fr:'Arc illustratif. L’arc sûr dépend du pédicule choisi et du site receveur.'},
 'thoracodorsal-pedicle':{en:'Dominant thoracodorsal pedicle enters the deep surface of latissimus dorsi.',tr:'Dominant torakodorsal pedikül latissimus dorsi kasının derin yüzüne girer.',de:'Der dominante thorakodorsale Gefäßstiel tritt in die tiefe Fläche ein.',es:'El pedículo toracodorsal dominante entra por la superficie profunda.',fr:'Le pédicule thoracodorsal dominant pénètre la face profonde.'},
 'thoracodorsal-nerve':{en:'Thoracodorsal nerve accompanies the vascular pedicle and supplies the muscle.',tr:'Torakodorsal sinir vasküler pediküle eşlik eder ve kası innerve eder.',de:'Der N. thoracodorsalis begleitet den Gefäßstiel und innerviert den Muskel.',es:'El nervio toracodorsal acompaña al pedículo e inerva el músculo.',fr:'Le nerf thoracodorsal accompagne le pédicule et innerve le muscle.'},
 'deep-muscle-entry':{en:'Deep entry region; confirm the exact course on the operative anatomy.',tr:'Derin giriş bölgesi; kesin seyir operasyon anatomisinde doğrulanmalıdır.',de:'Eintrittsregion an der tiefen Fläche; Verlauf intraoperativ bestätigen.',es:'Región de entrada profunda; confirmar el trayecto en la anatomía quirúrgica.',fr:'Zone d’entrée profonde ; confirmer le trajet selon l’anatomie opératoire.'},
 'secondary-segmental-supply':{en:'Posterior intercostal and lumbar segmental contributions are secondary (Mathes–Nahai V).',tr:'Posterior interkostal ve lomber segmental katkılar sekonderdir (Mathes–Nahai V).',de:'Posteriore Interkostal- und Lumbalsegmentbeiträge sind sekundär (Mathes–Nahai V).',es:'Los aportes segmentarios intercostales posteriores y lumbares son secundarios (Mathes–Nahai V).',fr:'Les apports segmentaires intercostaux postérieurs et lombaires sont secondaires (Mathes–Nahai V).'}
};
function localized(value:Record<Lang,string>,lang:Lang){return value[lang]||value.en}
export default function Wave1PedicledFlaps(){
 const {t,language}=useI18n(); const lang=L(language);
 const [study,setStudy]=useState(false); const [clean,setClean]=useState(false); const [activeView,setActiveView]=useState<'anatomy'|'design'>('anatomy'); const [selected,setSelected]=useState<string|null>(null);
 const [coords,setCoords]=useState<Record<string,{x:number;y:number}>>({});
 const [copied,setCopied]=useState(false);
 const editor=typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('pinEditor')==='1';
 const entries=flapAtlasWave1.flaps;
 const active=useMemo(()=>entries.find(f=>f.id===selected)||null,[entries,selected]);
 const getPoint=(plate:Plate,p:Point)=>coords[plate.id+':'+p.id]||{x:p.x,y:p.y};
 const copy=async()=>{const result=entries.flatMap(f=>f.visuals.map((v:Plate)=>({flapId:f.id,visualId:v.id,file:v.file,landmarks:v.landmarks.map((p:Point)=>({id:p.id,x:getPoint(v,p).x,y:getPoint(v,p).y}))})));await navigator.clipboard.writeText(JSON.stringify(result,null,2));setCopied(true);};
 const beginDrag=(event:React.PointerEvent<HTMLButtonElement>,plate:Plate,p:Point)=>{if(!editor)return;event.preventDefault();const stage=event.currentTarget.parentElement;if(!stage)return;const move=(e:PointerEvent)=>{const rect=stage.getBoundingClientRect();setCoords(old=>({...old,[plate.id+':'+p.id]:{x:Math.max(0,Math.min(100,((e.clientX-rect.left)/rect.width)*100)),y:Math.max(0,Math.min(100,((e.clientY-rect.top)/rect.height)*100))}}));};const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});};
 return <section className="wave1-atlas">
  <div className="wave1-tools">
   <button type="button" aria-pressed={study} onClick={()=>{setStudy(v=>!v);setClean(false);setSelected(null)}}><GraduationCap size={15}/>{localized(titles.study,lang)}</button>
   <button type="button" aria-pressed={clean} onClick={()=>{setClean(v=>!v);setSelected(null)}}>{clean?<Eye size={15}/>:<EyeOff size={15}/ >}{localized(titles.clean,lang)}</button>
   {editor&&<button type="button" onClick={()=>void copy()}><Copy size={15}/>{copied?localized(titles.copied,lang):localized(titles.copy,lang)}</button>}
  </div>
  {entries.map(f=><article id={'pedicled-flap-'+f.id} className="wave1-flap-card" key={f.id}>
   <header><h2>{localized(names[f.id as keyof typeof names],lang)}</h2><span>Mathes–Nahai {f.mathesNahai}</span></header>
   <p className="wave1-pedicle"><b>{localized(titles.pedicle,lang)}:</b> {f.id==='pectoralis-major-pmmc'?'Thoracoacromial pectoral branch':'Thoracodorsal artery and venae comitantes'}</p>
   <p className="wave1-description">{localized(f.anatomy as Record<Lang,string>,lang)}</p>
   <div className="pedicled-view-tabs" role="tablist"><button type="button" role="tab" aria-selected={activeView==='anatomy'} onClick={()=>setActiveView('anatomy')}>{localized(titles.anatomy,lang)} & Pedicle</button><button type="button" role="tab" aria-selected={activeView==='design'} onClick={()=>setActiveView('design')}>{localized(titles.design,lang)}</button></div><div className="wave1-plates">{(f.visuals as unknown as Plate[]).filter(plate=>activeView==='anatomy'?plate.id.endsWith('anatomy'):plate.id.endsWith('design')).map(plate=><section key={plate.id} className="wave1-plate">
    <h3>{plate.id.endsWith('anatomy')?localized(titles.anatomy,lang):localized(titles.design,lang)}</h3>
    <div className="wave1-stage"><img src={'/assets/flaps/wave1/'+plate.file} alt={localized(names[f.id as keyof typeof names],lang)+' — '+plate.id} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none'}}/>
     {!clean&&plate.landmarks.map((p:Point,i:number)=>{const pos=getPoint(plate,p);return <button key={p.id} type="button" className={'wave1-pin'+(editor?' is-editable':'')} style={{left:pos.x+'%',top:pos.y+'%'}} aria-label={localized(p.label,lang)} onPointerDown={e=>beginDrag(e,plate,p)} onClick={()=>{if(!editor)setSelected(f.id+':'+plate.id+':'+p.id)}}><span>{i+1}</span></button>})}
     {selected&&selected.startsWith(f.id+':'+plate.id+':')&&(()=>{const p=plate.landmarks.find((x:Point)=>selected.endsWith(':'+x.id));return p?<div className="wave1-note"><b>{localized(p.label,lang)}</b><p>{localized(notes[p.id]||notes['skin-paddle'],lang)}</p></div>:null})()}
    </div>
    {!study&&!clean&&<ol className="wave1-legend">{plate.landmarks.map((p:Point,i:number)=><li key={p.id}><button type="button" onClick={()=>setSelected(f.id+':'+plate.id+':'+p.id)}><b>{i+1}.</b> {localized(p.label,lang)}</button></li>)}</ol>}
   </section>)}</div>
   <PedicledFlapActions flapId={f.id} flapName={localized(names[f.id as keyof typeof names],lang)}/>{f.id==='pedicled-latissimus-dorsi'&&<p className="wave1-secondary-note">{localized(notes['secondary-segmental-supply'],lang)}</p>}
  </article>)}
  <p className="wave1-notice">{localized(titles.notice,lang)}</p>
 </section>;
}
