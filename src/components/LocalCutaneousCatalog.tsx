import {useEffect,useRef,useState} from 'react';
import {useI18n} from '../i18n';
import PedicledFlapActions from './PedicledFlapActions';
import './styles.local-cutaneous.css';

type Lang='en'|'tr'|'de'|'es'|'fr';
type Copy=Record<Lang,string>;
type Pin={x:number;y:number;label:Copy};
type Entry={id:string;name:Copy;type:Copy;region:Copy;image:string;designImage:string;closureImage:string;visible:boolean;anatomyPins:Pin[];designPins:Pin[];clinical:Record<Lang,string[]>};
const c=(en:string,tr:string,de:string,es:string,fr:string):Copy=>({en,tr,de,es,fr});
const limberg:Entry={
 id:'rhomboid-limberg-dufourmentel',
 name:c('Rhomboid flap — Limberg / Dufourmentel','Romboid flep — Limberg / Dufourmentel','Rhomboidlappen — Limberg / Dufourmentel','Colgajo romboidal — Limberg / Dufourmentel','Lambeau losangique — Limberg / Dufourmentel'),
 type:c('Random-pattern transposition','Random patern transpozisyon','Random-Pattern-Transpositionslappen','Transposición de patrón aleatorio','Transposition à motif aléatoire'),
 region:c('Cheek · malar · temple · dorsum of hand · trunk / sacrum','Yanak · malar · şakak · el dorsumu · gövde / sakrum','Wange · Malarregion · Schläfe · Handrücken · Rumpf / Sakrum','Mejilla · malar · sien · dorso de mano · tronco / sacro','Joue · malaire · tempe · dos de la main · tronc / sacrum'),
 image:'/assets/flaps/local-wave1/rhomboid-anatomy.webp',
 designImage:'/assets/flaps/local-wave1/rhomboid-design.webp',
 closureImage:'/assets/flaps/local-wave1/rhomboid-closure.webp',
 visible:false,
 anatomyPins:[
  {x:56,y:57,label:c('60° / 120° rhombus; four equal sides','60° / 120° eşkenar dörtgen; dört eşit kenar','60° / 120°-Raute; vier gleich lange Seiten','Rombo de 60° / 120°; cuatro lados iguales','Losange de 60° / 120° ; quatre côtés égaux')},
  {x:56,y:48,label:c('Short diagonal equals one side length','Kısa diyagonal bir kenar uzunluğuna eşittir','Kurze Diagonale entspricht einer Seitenlänge','La diagonal corta equivale a un lado','La petite diagonale équivaut à un côté')},
  {x:74,y:50,label:c('One-side-length extension and parallel return','Bir kenar boyu uzatma ve paralel dönüş','Verlängerung um eine Seitenlänge und parallele Rückführung','Extensión de un lado y retorno paralelo','Prolongement d’un côté et retour parallèle')},
  {x:75,y:40,label:c('Pivot / flap tip','Pivot / flep ucu','Drehpunkt / Lappenspitze','Pivote / punta del colgajo','Pivot / pointe du lambeau')}
 ],
 designPins:[
  {x:56,y:57,label:c('60° / 120° Limberg defect geometry','60° / 120° Limberg defekt geometrisi','60° / 120°-Limberg-Defektgeometrie','Geometría del defecto Limberg de 60° / 120°','Géométrie du défaut de Limberg à 60° / 120°')},
  {x:74,y:50,label:c('Flap extension and parallel return limb','Flep uzantısı ve paralel dönüş kolu','Lappenverlängerung und paralleler Rückführungsschenkel','Extensión del colgajo y rama de retorno paralela','Prolongement du lambeau et branche de retour parallèle')},
  {x:75,y:40,label:c('Pivot point','Pivot noktası','Drehpunkt','Punto de pivote','Point pivot')},
  {x:41,y:72,label:c('Donor closure vector: parallel to LME, perpendicular to RSTL','Donör kapanma vektörü: LME’ye paralel, RSTL’ye dik','Spender-Verschlussvektor: parallel zu LME, senkrecht zu RSTL','Vector de cierre donante: paralelo a LME, perpendicular a RSTL','Vecteur de fermeture donneur : parallèle aux LME, perpendiculaire aux RSTL')}
 ],
 clinical:{
 en:[
  'Classic Limberg geometry: a rhombus with 60° and 120° angles, four equal sides, and a short diagonal equal to one side length. Extend the short diagonal by one side length, then return one side length parallel to the adjacent defect edge.',
  'RSTL / LME is the decisive design rule. Four transposition-flap orientations are possible for one rhombus. Choose the orientation in which the primary donor-site closure tension vector is parallel to the Lines of Maximal Extensibility (LME), and therefore perpendicular to the relaxed skin tension lines (RSTL); the donor scar then lies along the RSTL.',
  'Dufourmentel modification: the flap can be designed from either the acute or obtuse angle. The flap tip is narrowed by using the bisector between the short diagonal and the extended limb (approximately 30°–60°), producing a smaller standing cone and a more balanced tension distribution.',
  'Indications include cheek / malar, temple, dorsum of hand, trunk and sacrum. A standing cone at the rotation base may be revised secondarily. Do not direct traction toward free margins such as the lower eyelid, alar rim or lip.'
 ],
 tr:[
  'Klasik Limberg geometrisi: 60° ve 120° açılı, dört kenarı eşit ve kısa diyagonali bir kenar uzunluğuna eşit eşkenar dörtgen. Kısa diyagonal bir kenar boyu uzatılır; ardından bitişik defekt kenarına paralel bir kenar boyu geri dönülür.',
  'RSTL / LME kritik tasarım kuralıdır. Bir eşkenar dörtgen için dört olası transpozisyon flebi yönelimi vardır. Donör alan primer kapanma gerilim vektörünün LME’ye paralel, dolayısıyla RSTL’ye dik olduğu yön seçilir; böylece donör skarı RSTL boyunca uzanır.',
  'Dufourmentel modifikasyonu: flep dar veya geniş açıdan tasarlanabilir. Kısa diyagonal ile uzatılmış kolun açıortayı kullanılarak flep ucu yaklaşık 30°–60° daraltılır; daha küçük standing cone ve daha dengeli gerilim dağılımı sağlanır.',
  'Endikasyonlar yanak / malar bölge, şakak, el dorsumu, gövde ve sakrumdur. Rotasyon tabanında standing cone gelişirse ikincil rötuş yapılabilir. Alt göz kapağı, alar kenar ve dudak gibi serbest kenarlara doğru çekme vektörü oluşturulmaz.'
 ],
 de:[
  'Klassische Limberg-Geometrie: eine Raute mit 60°- und 120°-Winkeln, vier gleich langen Seiten und einer kurzen Diagonale von einer Seitenlänge. Die kurze Diagonale wird um eine Seitenlänge verlängert; anschließend erfolgt eine parallele Rückführung entlang der benachbarten Defektkante über eine Seitenlänge.',
  'RSTL / LME ist die entscheidende Designregel. Für eine Raute sind vier Lappenorientierungen möglich. Gewählt wird die Orientierung, bei der der primäre Verschlussspannungsvektor der Spenderstelle parallel zu den Lines of Maximal Extensibility (LME) und damit senkrecht zu den RSTL verläuft; die Spendernarbe liegt dadurch entlang der RSTL.',
  'Dufourmentel-Modifikation: Der Lappen kann von einem spitzen oder stumpfen Winkel aus entworfen werden. Die Spitze wird über die Winkelhalbierende zwischen kurzer Diagonale und Verlängerung auf etwa 30°–60° verjüngt. Dadurch entstehen ein kleinerer Standing Cone und eine ausgewogenere Spannungsverteilung.',
  'Indikationen sind Wange / Malarregion, Schläfe, Handrücken, Rumpf und Sakrum. Ein Standing Cone an der Rotationsbasis kann sekundär korrigiert werden. Zug in Richtung freier Ränder wie Unterlid, Nasenflügelrand oder Lippe ist zu vermeiden.'
 ],
 es:[
  'Geometría clásica de Limberg: rombo con ángulos de 60° y 120°, cuatro lados iguales y diagonal corta igual a la longitud de un lado. Se prolonga la diagonal corta un lado y se retorna un lado en paralelo al borde adyacente del defecto.',
  'RSTL / LME es la regla decisiva del diseño. Para un rombo existen cuatro orientaciones posibles del colgajo de transposición. Se elige aquella en la que el vector de tensión del cierre primario del área donante sea paralelo a las líneas de máxima extensibilidad (LME) y, por tanto, perpendicular a las RSTL; así la cicatriz donante queda a lo largo de las RSTL.',
  'Modificación de Dufourmentel: el colgajo puede diseñarse desde un ángulo agudo u obtuso. La punta se estrecha usando la bisectriz entre la diagonal corta y la prolongación (aproximadamente 30°–60°), con un cono de redundancia menor y una distribución de tensión más equilibrada.',
  'Indicaciones: mejilla / región malar, sien, dorso de la mano, tronco y sacro. Un cono de redundancia en la base de rotación puede corregirse secundariamente. Evitar vectores de tracción hacia bordes libres como párpado inferior, reborde alar o labio.'
 ],
 fr:[
  'Géométrie classique de Limberg : losange aux angles de 60° et 120°, quatre côtés égaux et petite diagonale égale à la longueur d’un côté. Prolonger la petite diagonale d’une longueur de côté, puis revenir parallèlement au bord adjacent du défaut sur une longueur de côté.',
  'RSTL / LME constitue la règle de conception essentielle. Quatre orientations de lambeau de transposition sont possibles pour un losange. Choisir celle où le vecteur de tension de fermeture primaire du site donneur est parallèle aux lignes de maximale extensibilité (LME), donc perpendiculaire aux RSTL ; la cicatrice donneuse suit alors les RSTL.',
  'Modification de Dufourmentel : le lambeau peut être dessiné à partir d’un angle aigu ou obtus. La pointe est affinée selon la bissectrice entre la petite diagonale et le prolongement (environ 30°–60°), réduisant le standing cone et équilibrant mieux les tensions.',
  'Indications : joue / région malaire, tempe, dos de la main, tronc et sacrum. Un standing cone à la base de rotation peut être corrigé secondairement. Éviter toute traction vers les bords libres comme la paupière inférieure, le rebord alaire ou la lèvre.'
 ]}
};
const bilobed:Entry={
 id:'bilobed-zitelli',
 name:c('Bilobed flap — Zitelli modification','Bilobed flep — Zitelli modifikasyonu','Bilobulärer Lappen — Zitelli-Modifikation','Colgajo bilobulado — modificación de Zitelli','Lambeau bilobé — modification de Zitelli'),
 type:c('Double-lobed random-pattern transposition','Çift loblu random patern transpozisyon','Doppellappiger Random-Pattern-Transpositionslappen','Transposición de patrón aleatorio de doble lóbulo','Transposition à motif aléatoire à deux lobes'),
 region:c('Distal third of nose · tip · ala · sidewall','Burun distal 1/3 · tip · ala · yan duvar','Distales Nasendrittel · Spitze · Ala · Seitenwand','Tercio distal nasal · punta · ala · pared lateral','Tiers distal du nez · pointe · aile · paroi latérale'),
 image:'/assets/flaps/local-wave1/bilobed-anatomy.webp',
 designImage:'/assets/flaps/local-wave1/bilobed-design.webp',
 closureImage:'/assets/flaps/local-wave1/bilobed-closure.webp',
 visible:false,
 anatomyPins:[
  {x:52,y:46,label:c('First lobe: about 90–100% of defect diameter','Birinci lob: defekt çapının yaklaşık %90–100’ü','Erster Lappen: etwa 90–100 % des Defektdurchmessers','Primer lóbulo: aproximadamente 90–100 % del diámetro del defecto','Premier lobe : environ 90–100 % du diamètre du défaut')},
  {x:70,y:35,label:c('Second lobe: about 50–75% of first-lobe width','İkinci lob: birinci lob genişliğinin yaklaşık %50–75’i','Zweiter Lappen: etwa 50–75 % der Breite des ersten','Segundo lóbulo: aproximadamente 50–75 % de la anchura del primero','Deuxième lobe : environ 50–75 % de la largeur du premier')},
  {x:64,y:60,label:c('Pivot approximately one defect radius from edge','Pivot defekt kenarından yaklaşık bir defekt yarıçapı uzakta','Drehpunkt etwa einen Defektradius vom Rand entfernt','Pivote a aproximadamente un radio del defecto del borde','Pivot à environ un rayon du défaut du bord')}
 ],
 designPins:[
  {x:52,y:46,label:c('Zitelli total arc: 90°–100°; each lobe about 45°','Zitelli toplam arkı: 90°–100°; her lob yaklaşık 45°','Zitelli-Gesamtbogen: 90°–100°; jeder Lappen etwa 45°','Arco total de Zitelli: 90°–100°; cada lóbulo unos 45°','Arc total de Zitelli : 90°–100° ; chaque lobe environ 45°')},
  {x:64,y:60,label:c('Excise pivot-based Burrow triangle before rotation','Rotasyon öncesi pivot tabanındaki Burrow üçgenini eksize et','Burrow-Dreieck am Drehpunkt vor der Rotation exzidieren','Extirpar el triángulo de Burrow del pivote antes de rotar','Exciser le triangle de Burrow au pivot avant la rotation')},
  {x:70,y:35,label:c('Second lobe closes primarily','İkinci lob primer kapatılır','Zweiter Lappen wird primär verschlossen','El segundo lóbulo se cierra de forma primaria','Le deuxième lobe est fermé directement')}
 ],
 clinical:{
 en:['Zitelli (1989) reduced the total rotation arc to 90°–100° (approximately 45° per lobe), instead of Esser’s older 180° arc, reducing dog-ear formation and alar distortion.','Plan the first lobe at approximately 90–100% of the defect diameter and the second at approximately 50–75% of the first-lobe width. The second lobe is harvested from lax nasal sidewall / dorsum skin and closed primarily. Place the pivot about one defect radius from the defect edge; excise the pivot-based Burrow (standing-cone) triangle before rotation.','Classically used for distal-third nasal defects (tip, ala, sidewall) up to about 1.5 cm. Keep the defect / flap at least 5 mm from the free alar rim to reduce alar notching. Wide undermining in a submuscular / supraperichondrial plane helps reduce trapdoor (pincushioning).'],
 tr:['Zitelli (1989), Esser’in eski 180° arkı yerine toplam rotasyon arkını 90°–100°’ye (her lob yaklaşık 45°) düşürür; böylece dog-ear ve alar distorsiyon azalır.','Birinci lob defekt çapının yaklaşık %90–100’ü, ikinci lob birinci lob genişliğinin yaklaşık %50–75’i planlanır. İkinci lob gevşek nazal yan duvar / dorsum derisinden alınır ve primer kapatılır. Pivot defekt kenarından yaklaşık bir defekt yarıçapı uzağa konur; rotasyon öncesi pivot tabanındaki Burrow (standing cone) üçgeni eksize edilir.','Klasik endikasyon distal 1/3 burun (tip, ala, yan duvar) yaklaşık 1,5 cm’ye kadar defektlerdir. Alar notching riskini azaltmak için defekt / flep serbest alar kenardan en az 5 mm uzakta olmalıdır. Trapdoor (pincushioning) riskini azaltmak için submusküler / supraperikondriyal planda geniş undermining yapılır.'],
 de:['Zitelli (1989) reduzierte den gesamten Rotationsbogen gegenüber dem älteren 180°-Bogen nach Esser auf 90°–100° (etwa 45° pro Lappen), wodurch Dog-ear-Bildung und Alardeformität vermindert werden.','Der erste Lappen entspricht etwa 90–100 % des Defektdurchmessers, der zweite etwa 50–75 % der Breite des ersten. Der zweite Lappen wird aus lockerer Haut von Nasenseitenwand / Nasenrücken entnommen und primär verschlossen. Der Drehpunkt liegt etwa einen Defektradius vom Defektrand entfernt; das Burrow-Dreieck am Drehpunkt wird vor der Rotation exzidiert.','Klassische Indikation sind Defekte des distalen Nasendrittels (Spitze, Ala, Seitenwand) bis etwa 1,5 cm. Zur Vermeidung eines Alar-Notching sollte der Defekt / Lappen mindestens 5 mm vom freien Alarrand entfernt sein. Weite submuskuläre / supraperichondriale Unterminierung reduziert das Trapdoor-Phänomen.'],
 es:['Zitelli (1989) redujo el arco total de rotación a 90°–100° (unos 45° por lóbulo), frente al antiguo arco de 180° de Esser, disminuyendo el dog-ear y la distorsión alar.','El primer lóbulo mide aproximadamente el 90–100 % del diámetro del defecto y el segundo el 50–75 % de la anchura del primero. El segundo se obtiene de piel laxa de la pared lateral / dorso nasal y se cierra de forma primaria. El pivote se sitúa a un radio del defecto del borde; se extirpa el triángulo de Burrow en el pivote antes de rotar.','Indicación clásica: defectos del tercio distal nasal (punta, ala, pared lateral) de hasta aproximadamente 1,5 cm. Mantener el defecto / colgajo al menos a 5 mm del borde alar libre para reducir la escotadura alar. Una amplia disección submuscular / suprapericóndrica ayuda a prevenir el efecto trapdoor.'],
 fr:['Zitelli (1989) a réduit l’arc total de rotation à 90°–100° (environ 45° par lobe), au lieu de l’ancien arc de 180° d’Esser, diminuant le dog-ear et la distorsion alaire.','Le premier lobe mesure environ 90–100 % du diamètre du défaut et le second 50–75 % de la largeur du premier. Le second est prélevé sur la peau lâche de la paroi latérale / du dorsum nasal et fermé directement. Placer le pivot à environ un rayon du défaut du bord ; exciser le triangle de Burrow au pivot avant la rotation.','Indication classique : défauts du tiers distal du nez (pointe, aile, paroi latérale) jusqu’à environ 1,5 cm. Garder le défaut / lambeau à au moins 5 mm du bord libre alaire pour limiter l’encoche alaire. Un décollement large en plan sous-musculaire / suprapérichondrial aide à prévenir l’effet trapdoor.']
 }
};
const labels={
 en:{heading:'Local Cutaneous Flaps',sub:'Geometric local flaps · clinical review pending',back:'← All flaps',clean:'Clean View',pins:'Show pins',geometry:'Geometry & Design',transfer:'Transfer & Closure',type:'Flap type',region:'Ideal region',pending:'Clinical review pending',pendingText:'Visuals and catalogue entries remain hidden until clinical approval.'},
 tr:{heading:'Lokal Kutanöz Flepler',sub:'Geometrik lokal flepler · klinik inceleme bekleniyor',back:'← Tüm Fleplere Dön',clean:'Temiz Görünüm',pins:'Pinleri göster',geometry:'Geometri ve Tasarım',transfer:'Transfer ve Kapanma',type:'Flep tipi',region:'İdeal bölge',pending:'Klinik onay bekleniyor',pendingText:'Görseller ve katalog kayıtları klinik onay gelene kadar gizli kalır.'},
 de:{heading:'Lokale kutane Lappen',sub:'Geometrische lokale Lappen · klinische Prüfung ausstehend',back:'← Alle Lappen',clean:'Klare Ansicht',pins:'Pins anzeigen',geometry:'Geometrie & Design',transfer:'Transfer & Verschluss',type:'Lappentyp',region:'Ideale Region',pending:'Klinische Prüfung ausstehend',pendingText:'Bilder und Katalogeinträge bleiben bis zur klinischen Freigabe verborgen.'},
 es:{heading:'Colgajos cutáneos locales',sub:'Colgajos locales geométricos · pendiente de revisión clínica',back:'← Todos los colgajos',clean:'Vista limpia',pins:'Mostrar marcadores',geometry:'Geometría y diseño',transfer:'Transferencia y cierre',type:'Tipo de colgajo',region:'Región ideal',pending:'Pendiente de aprobación clínica',pendingText:'Las imágenes y entradas permanecen ocultas hasta la aprobación clínica.'},
 fr:{heading:'Lambeaux cutanés locaux',sub:'Lambeaux locaux géométriques · revue clinique en attente',back:'← Tous les lambeaux',clean:'Vue épurée',pins:'Afficher les repères',geometry:'Géométrie et dessin',transfer:'Transfert et fermeture',type:'Type de lambeau',region:'Région idéale',pending:'Validation clinique en attente',pendingText:'Les images et les entrées restent masquées jusqu’à validation clinique.'}
} as const;
export default function LocalCutaneousCatalog(){
 const {language}=useI18n();const lang=(['en','tr','de','es','fr'].includes(language)?language:'en') as Lang;
 const [selectedId,setSelectedId]=useState<string|null>(null);const [view,setView]=useState<'geometry'|'transfer'>('geometry');const [clean,setClean]=useState(false);const [selectedPin,setSelectedPin]=useState<number>(1);const [coords,setCoords]=useState<Record<string,{x:number;y:number}>>({});
 const detailRef=useRef<HTMLElement|null>(null);
 const editor=typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('pinEditor')==='1';
 const entries=[limberg,bilobed];
 useEffect(()=>{if(selectedId)detailRef.current?.scrollIntoView({behavior:'smooth',block:'start'});},[selectedId]);
 const text=labels[lang];
 const visible=entries.filter(entry=>entry.visible);
 const selected=entries.find(entry=>entry.id===selectedId);
 const pins=selected?(view==='geometry'?selected.anatomyPins:selected.designPins):[];const pos=(pin:Pin,index:number)=>coords[selectedId+':'+view+':'+index]||{x:pin.x,y:pin.y};
 return <section className="local-cutaneous-catalog">
  <header className="local-catalog-intro"><div className="eyebrow">LOCAL FLAP ATLAS</div><h2>{text.heading}</h2><p>{text.sub}</p></header>
  {visible.length===0&&<div className="local-catalog-pending" role="status"><b>{text.pending}</b><p>{text.pendingText}</p></div>}
  <div className="local-catalog-grid">{visible.map(entry=><button type="button" className="local-catalog-card" key={entry.id} onClick={()=>{setSelectedId(entry.id);setView('geometry');setClean(false);setSelectedPin(1)}}><img src={entry.image} alt="" loading="lazy"/><span><b>{entry.name[lang]}</b><small>{text.type}: {entry.type[lang]}</small><small>{text.region}: {entry.region[lang]}</small></span></button>)}</div>
  {selected&&<section className="local-catalog-detail" ref={detailRef as any} tabIndex={-1}>
   <header className="local-detail-heading"><div><button type="button" className="local-back-button" onClick={()=>setSelectedId(null)}>{text.back}</button><h3>{selected.name[lang]}</h3><small>{selected.type[lang]}</small></div><button type="button" onClick={()=>setClean(v=>!v)}>{clean?text.pins:text.clean}</button></header>
   <div className="local-detail-tabs" role="tablist"><button type="button" role="tab" aria-selected={view==='geometry'} onClick={()=>{setView('geometry');setSelectedPin(1)}}>{text.geometry}</button><button type="button" role="tab" aria-selected={view==='transfer'} onClick={()=>{setView('transfer');setSelectedPin(1)}}>{text.transfer}</button></div>
   {editor&&<div className="local-pin-editor"><small>Pin editor enabled · coordinates are image percentages</small><button type="button" onClick={()=>void navigator.clipboard.writeText(JSON.stringify({flapId:selected.id,view,pins:pins.map((pin,index)=>({index:index+1,...pos(pin,index),label:pin.label}))},null,2))}>Copy pin JSON</button></div>}
   <div className="local-detail-layout"><div className="local-image-stage"><img src={view==='geometry'?selected.designImage:selected.closureImage} alt={selected.name[lang]}/>{!clean&&pins.map((pin,index)=><button key={index} type="button" className={'local-number-pin'+(selectedPin===index+1?' is-selected':'')} style={{left:pos(pin,index).x+'%',top:pos(pin,index).y+'%'}} aria-label={pin.label[lang]} aria-pressed={selectedPin===index+1} onClick={()=>setSelectedPin(index+1)} onPointerDown={event=>{if(!editor)return;event.preventDefault();event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={event=>{if(!editor||event.buttons!==1)return;const rect=event.currentTarget.parentElement?.getBoundingClientRect();if(!rect)return;setCoords(old=>({...old,[selected.id+':'+view+':'+index]:{x:Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100)),y:Math.max(0,Math.min(100,(event.clientY-rect.top)/rect.height*100))}}))}}>{index+1}</button>)}</div><aside className="local-pin-legend"><ol>{pins.map((pin,index)=><li key={index}><button type="button" aria-pressed={selectedPin===index+1} onClick={()=>setSelectedPin(index+1)}><b>{index+1}.</b> {pin.label[lang]}</button></li>)}</ol><p>{pins[selectedPin-1]?.label[lang]||''}</p></aside></div>
   <div className="local-clinical-copy">{selected.clinical[lang].map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>
   <PedicledFlapActions flapId={selected.id} flapName={selected.name[lang]}/>
  </section>}
 </section>;
}
