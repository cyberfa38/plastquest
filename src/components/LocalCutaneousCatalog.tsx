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
 image:'/assets/flaps/local-wave1/rhomboid-design-approved.webp',
 designImage:'/assets/flaps/local-wave1/rhomboid-design-approved.webp',
 closureImage:'/assets/flaps/local-wave1/rhomboid-closure-approved.webp',
 visible:true,
 anatomyPins:[{"x":58.75,"y":65.83,"label":{"en":"Defect corner A — 60°","tr":"Defekt köşesi A — 60°","de":"Defect corner A — 60°","es":"Defect corner A — 60°","fr":"Defect corner A — 60°"}},{"x":47.88,"y":62,"label":{"en":"Short diagonal B–D; one side length","tr":"Kısa diyagonal B–D; bir kenar boyu","de":"Short diagonal B–D; one side length","es":"Short diagonal B–D; one side length","fr":"Short diagonal B–D; one side length"}},{"x":45,"y":47.5,"label":{"en":"Pivot C","tr":"Pivot C","de":"Pivot C","es":"Pivot C","fr":"Pivot C"}},{"x":37.13,"y":72.5,"label":{"en":"Flap tip E and parallel return F","tr":"Flep ucu E ve paralel dönüş F","de":"Flap tip E and parallel return F","es":"Flap tip E and parallel return F","fr":"Flap tip E and parallel return F"}}],
 designPins:[{"x":55.88,"y":51.33,"label":{"en":"RSTL axis: near-vertical","tr":"RSTL ekseni: dikeye yakın","de":"RSTL axis: near-vertical","es":"RSTL axis: near-vertical","fr":"RSTL axis: near-vertical"}},{"x":42.5,"y":60,"label":{"en":"LME donor-closure vector: +15°","tr":"LME donör kapanma vektörü: +15°","de":"LME donor-closure vector: +15°","es":"LME donor-closure vector: +15°","fr":"LME donor-closure vector: +15°"}},{"x":45,"y":47.5,"label":{"en":"Pivot C","tr":"Pivot C","de":"Pivot C","es":"Pivot C","fr":"Pivot C"}},{"x":47.88,"y":62,"label":{"en":"Limberg defect edge","tr":"Limberg defekt kenarı","de":"Limberg defect edge","es":"Limberg defect edge","fr":"Limberg defect edge"}}],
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
 image:'/assets/flaps/local-wave1/bilobed-design-approved.webp',
 designImage:'/assets/flaps/local-wave1/bilobed-design-approved.webp',
 closureImage:'/assets/flaps/local-wave1/bilobed-closure-approved.webp',
 visible:true,
 anatomyPins:[{"x":85.75,"y":50.666666666666664,"label":{"en":"Defect D — 22 px radius, clear of alar rim","tr":"Defekt D — 22 px yarıçap, alar kenardan uzak","de":"Defect D — 22 px radius, clear of alar rim","es":"Defect D — 22 px radius, clear of alar rim","fr":"Defect D — 22 px radius, clear of alar rim"}},{"x":79.5,"y":52.333333333333336,"label":{"en":"Pivot P — Burrow triangle apex; pedicle remains open","tr":"Pivot P — Burrow üçgeni tepesi; pedikül açık kalır","de":"Pivot P — Burrow triangle apex; pedicle remains open","es":"Pivot P — Burrow triangle apex; pedicle remains open","fr":"Pivot P — Burrow triangle apex; pedicle remains open"}},{"x":83,"y":45.333333333333336,"label":{"en":"First lobe L1 — full 21 px radius","tr":"Birinci lob L1 — tam 21 px yarıçap","de":"First lobe L1 — full 21 px radius","es":"First lobe L1 — full 21 px radius","fr":"First lobe L1 — full 21 px radius"}},{"x":78.25,"y":43.666666666666664,"label":{"en":"Second lobe L2 — 15 px half-width; tapered apex","tr":"İkinci lob L2 — 15 px yarı genişlik; sivri tepe","de":"Second lobe L2 — 15 px half-width; tapered apex","es":"Second lobe L2 — 15 px half-width; tapered apex","fr":"Second lobe L2 — 15 px half-width; tapered apex"}}],
 designPins:[{"x":85.75,"y":50.666666666666664,"label":{"en":"Recipient defect D","tr":"Alıcı defekt D","de":"Recipient defect D","es":"Recipient defect D","fr":"Recipient defect D"}},{"x":83,"y":45.333333333333336,"label":{"en":"Rounded first lobe L1 — 45°","tr":"Yuvarlak birinci lob L1 — 45°","de":"Rounded first lobe L1 — 45°","es":"Rounded first lobe L1 — 45°","fr":"Rounded first lobe L1 — 45°"}},{"x":78.25,"y":43.666666666666664,"label":{"en":"Second lobe L2 — 90° total arc","tr":"İkinci lob L2 — toplam 90° ark","de":"Second lobe L2 — 90° total arc","es":"Second lobe L2 — 90° total arc","fr":"Second lobe L2 — 90° total arc"}},{"x":76.125,"y":45.833333333333336,"label":{"en":"Open lateral-inferior pedicle base — no incision to P","tr":"Açık lateral-inferior pedikül tabanı — P'ye insizyon yok","de":"Open lateral-inferior pedicle base — no incision to P","es":"Open lateral-inferior pedicle base — no incision to P","fr":"Open lateral-inferior pedicle base — no incision to P"}},{"x":77.5,"y":39.333333333333336,"label":{"en":"Single straight donor closure line","tr":"Tek düz donör kapanma hattı","de":"Single straight donor closure line","es":"Single straight donor closure line","fr":"Single straight donor closure line"}}],
 clinical:{
 en:['Zitelli (1989) reduced the total rotation arc to 90°–100° (approximately 45° per lobe), instead of Esser’s older 180° arc, reducing dog-ear formation and alar distortion.','Plan the first lobe at approximately 90–100% of the defect diameter and the second at approximately 50–75% of the first-lobe width. The second lobe is harvested from lax nasal sidewall / dorsum skin and closed primarily. Place the pivot about one defect radius from the defect edge; excise the pivot-based Burrow (standing-cone) triangle before rotation.','Classically used for distal-third nasal defects (tip, ala, sidewall) up to about 1.5 cm. Keep the defect / flap at least 5 mm from the free alar rim to reduce alar notching. Wide undermining in a submuscular / supraperichondrial plane helps reduce trapdoor (pincushioning).'],
 tr:['Zitelli (1989), Esser’in eski 180° arkı yerine toplam rotasyon arkını 90°–100°’ye (her lob yaklaşık 45°) düşürür; böylece dog-ear ve alar distorsiyon azalır.','Birinci lob defekt çapının yaklaşık %90–100’ü, ikinci lob birinci lob genişliğinin yaklaşık %50–75’i planlanır. İkinci lob gevşek nazal yan duvar / dorsum derisinden alınır ve primer kapatılır. Pivot defekt kenarından yaklaşık bir defekt yarıçapı uzağa konur; rotasyon öncesi pivot tabanındaki Burrow (standing cone) üçgeni eksize edilir.','Klasik endikasyon distal 1/3 burun (tip, ala, yan duvar) yaklaşık 1,5 cm’ye kadar defektlerdir. Alar notching riskini azaltmak için defekt / flep serbest alar kenardan en az 5 mm uzakta olmalıdır. Trapdoor (pincushioning) riskini azaltmak için submusküler / supraperikondriyal planda geniş undermining yapılır.'],
 de:['Zitelli (1989) reduzierte den gesamten Rotationsbogen gegenüber dem älteren 180°-Bogen nach Esser auf 90°–100° (etwa 45° pro Lappen), wodurch Dog-ear-Bildung und Alardeformität vermindert werden.','Der erste Lappen entspricht etwa 90–100 % des Defektdurchmessers, der zweite etwa 50–75 % der Breite des ersten. Der zweite Lappen wird aus lockerer Haut von Nasenseitenwand / Nasenrücken entnommen und primär verschlossen. Der Drehpunkt liegt etwa einen Defektradius vom Defektrand entfernt; das Burrow-Dreieck am Drehpunkt wird vor der Rotation exzidiert.','Klassische Indikation sind Defekte des distalen Nasendrittels (Spitze, Ala, Seitenwand) bis etwa 1,5 cm. Zur Vermeidung eines Alar-Notching sollte der Defekt / Lappen mindestens 5 mm vom freien Alarrand entfernt sein. Weite submuskuläre / supraperichondriale Unterminierung reduziert das Trapdoor-Phänomen.'],
 es:['Zitelli (1989) redujo el arco total de rotación a 90°–100° (unos 45° por lóbulo), frente al antiguo arco de 180° de Esser, disminuyendo el dog-ear y la distorsión alar.','El primer lóbulo mide aproximadamente el 90–100 % del diámetro del defecto y el segundo el 50–75 % de la anchura del primero. El segundo se obtiene de piel laxa de la pared lateral / dorso nasal y se cierra de forma primaria. El pivote se sitúa a un radio del defecto del borde; se extirpa el triángulo de Burrow en el pivote antes de rotar.','Indicación clásica: defectos del tercio distal nasal (punta, ala, pared lateral) de hasta aproximadamente 1,5 cm. Mantener el defecto / colgajo al menos a 5 mm del borde alar libre para reducir la escotadura alar. Una amplia disección submuscular / suprapericóndrica ayuda a prevenir el efecto trapdoor.'],
 fr:['Zitelli (1989) a réduit l’arc total de rotation à 90°–100° (environ 45° par lobe), au lieu de l’ancien arc de 180° d’Esser, diminuant le dog-ear et la distorsion alaire.','Le premier lobe mesure environ 90–100 % du diamètre du défaut et le second 50–75 % de la largeur du premier. Le second est prélevé sur la peau lâche de la paroi latérale / du dorsum nasal et fermé directement. Placer le pivot à environ un rayon du défaut du bord ; exciser le triangle de Burrow au pivot avant la rotation.','Indication classique : défauts du tiers distal du nez (pointe, aile, paroi latérale) jusqu’à environ 1,5 cm. Garder le défaut / lambeau à au moins 5 mm du bord libre alaire pour limiter l’encoche alaire. Un décollement large en plan sous-musculaire / suprapérichondrial aide à prévenir l’effet trapdoor.']
 }
};

const pmff:Entry={
 id:'paramedian-forehead-flap',
 name:c('Paramedian forehead flap — Burget & Menick','Paramedian alın flebi — Burget & Menick','Paramedianer Stirnlappen — Burget & Menick','Colgajo frontal paramediano — Burget & Menick','Lambeau frontal paramédian — Burget & Menick'),
 type:c('Interpolated axial-pattern flap','İnterpole aksiyel flep','Interpolierter Axialmuster-Lappen','Colgajo interpolado de patrón axial','Lambeau interpolé à pédicule axial'),
 region:c('Distal nose · tip · ala · dorsum · columella','Distal burun · tip · ala · dorsum · kolumella','Distale Nase · Spitze · Ala · Nasenrücken · Kolumella','Nariz distal · punta · ala · dorso · columela','Nez distal · pointe · aile · dorsum · columelle'),
 image:'/assets/flaps/local-wave2/paramedian-forehead-design-approved.webp',
 designImage:'/assets/flaps/local-wave2/paramedian-forehead-design-approved.webp',
 closureImage:'/assets/flaps/local-wave2/paramedian-forehead-closure-approved.webp',
 visible:false,
 anatomyPins:[
  {x:56.5,y:41,label:c('Supratrochlear artery emergence / pivot P (452,246)','Supratroklear arter çıkışı / pivot P (452,246)','Austritt der A. supratrochlearis / Drehpunkt P (452,246)','Emergencia de la arteria supratroclear / pivote P (452,246)','Émergence de l’artère supratrochléaire / pivot P (452,246)')},
  {x:54.5,y:18.3,label:c('Axial supratrochlear artery axis (436,110)','Supratroklear aksiyel arter ekseni (436,110)','Axiale Achse der A. supratrochlearis (436,110)','Eje arterial supratroclear axial (436,110)','Axe artériel axial supratrochléaire (436,110)')},
  {x:54.5,y:18.3,label:c('Rounded forehead paddle, approximately 46 px wide','Yaklaşık 46 px genişliğinde yuvarlak alın paddle ucu','Abgerundete Stirn-Paddle, etwa 46 px breit','Pala frontal redondeada, de unos 46 px de ancho','Palette frontale arrondie, d’environ 46 px de largeur')},
  {x:64,y:62,label:c('Distal nasal recipient defect D (512,372; radius 24 px)','Distal nazal alıcı defekt D (512,372; yarıçap 24 px)','Distaler nasaler Empfängerdefekt D (512,372; Radius 24 px)','Defecto nasal distal receptor D (512,372; radio 24 px)','Défect nasal distal receveur D (512,372 ; rayon 24 px)')}
 ],
 designPins:[
  {x:55,y:25.8,label:c('Primary linear forehead donor closure','Alın donör alanı primer doğrusal kapanması','Primärer linearer Verschluss der Stirnspenderstelle','Cierre lineal primario del área donante frontal','Fermeture linéaire primaire du site donneur frontal')},
  {x:60.8,y:53.5,label:c('Interpolated pedicle bridge over nasal dorsum','Nazal dorsum üzerinden interpole pedikül köprüsü','Interpolierte Stielbrücke über dem Nasenrücken','Puente pedicular interpolado sobre el dorso nasal','Pont pédiculaire interpolé sur le dorsum nasal')},
  {x:64,y:62,label:c('Distal nasal inset / recipient defect','Distal nazal inset / alıcı defekt','Distaler nasaler Inset / Empfängerdefekt','Inset nasal distal / defecto receptor','Inset nasal distal / défect receveur')},
  {x:66,y:39,label:c('Separate 180-degree rotation arc','Ayrı 180 derece rotasyon arkı','Separater Rotationsbogen von 180 Grad','Arco de rotación independiente de 180 grados','Arc de rotation distinct de 180 degrés')}
 ],
 clinical:{
 en:[
  'The supratrochlear artery is the axial pedicle. It emerges near the medial brow approximately 1.7–2.2 cm lateral to the midline. Proximally it runs deep to orbicularis oculi / frontalis; about 1.5–2 cm above the brow it pierces frontalis and enters the superficial or subdermal plane.',
  'Keep the pedicle base approximately 1.2–1.5 cm wide. This preserves axial inflow while allowing a tension-free 180° interpolation arc. Apply the Burget–Menick aesthetic subunit principle: when more than 50% of a nasal subunit is involved, replace the whole subunit. With a low hairline, the flap may be extended slightly obliquely.',
  'Standard reconstruction is two-stage. In smokers or patients with thick sebaceous skin, consider a three-stage Menick protocol with an intermediate thinning procedure. Divide the pedicle at approximately 3 weeks. The forehead donor site can be closed primarily up to about 3–3.5 cm; the superior residual area may heal by secondary intention.',
  'Indications include distal nasal defects larger than about 1.5–2 cm involving the tip, ala, dorsum or columella, multiple subunits, and full-thickness reconstruction requiring lining, cartilage support and skin cover.'
 ],
 tr:[
  'Aksiyel pedikül supratroklear arterdir. Medial kaş hizasında orta hattan yaklaşık 1,7–2,2 cm lateralde çıkar. Proksimalde orbikülaris okuli / frontalis kaslarının derininde seyreder; kaşın yaklaşık 1,5–2 cm üzerinde frontalis kasını delerek yüzeyel veya subdermal plana geçer.',
  'Pedikül tabanı yaklaşık 1,2–1,5 cm genişliğinde korunur. Bu genişlik aksiyel kan akımını korurken gerilimsiz 180° interpolasyon arkına izin verir. Burget–Menick estetik alt birim prensibi uygulanır: nazal alt birimin %50’den fazlası etkilenmişse alt birimin tamamı yeniden oluşturulur. Saç çizgisi düşükse flep hafif oblik uzatılabilir.',
  'Standart rekonstrüksiyon iki aşamalıdır. Sigara içenlerde veya kalın sebase deride ara inceltme seansını içeren üç aşamalı Menick protokolü düşünülebilir. Pedikül yaklaşık 3. haftada ayrılır. Alın donör alanı yaklaşık 3–3,5 cm’ye kadar primer kapatılabilir; üstte kalan kısım sekonder iyileşmeye bırakılabilir.',
  'Endikasyonlar; tip, ala, dorsum veya kolumellayı içeren yaklaşık 1,5–2 cm’den büyük distal burun defektleri, çoklu alt birim kayıpları ve mukoza/astar, kıkırdak desteği ve cilt örtüsü gerektiren tam kat rekonstrüksiyonlardır.'
 ],
 de:[
  'Die A. supratrochlearis bildet den axialen Gefäßstiel. Sie tritt nahe der medialen Augenbraue etwa 1,7–2,2 cm lateral der Mittellinie aus. Proximal verläuft sie tief zum M. orbicularis oculi / M. frontalis; etwa 1,5–2 cm oberhalb der Augenbraue durchtritt sie den M. frontalis und gelangt in die oberflächliche bzw. subdermale Schicht.',
  'Die Stielbasis sollte etwa 1,2–1,5 cm breit sein. So bleibt der axiale Blutfluss erhalten und ein spannungsfreier Interpolationsbogen von 180° ist möglich. Nach dem ästhetischen Untereinheitenprinzip von Burget und Menick wird bei Beteiligung von mehr als 50 % einer nasalen Untereinheit die gesamte Untereinheit ersetzt. Bei tiefer Haargrenze kann der Lappen leicht schräg verlängert werden.',
  'Die Standardrekonstruktion erfolgt zweizeitig. Bei Rauchern oder dicker talgdrüsenreicher Haut kann ein dreizeitiges Menick-Protokoll mit intermediärer Ausdünnung erwogen werden. Die Stielteilung erfolgt nach etwa drei Wochen. Die Stirnspenderstelle kann bis etwa 3–3,5 cm primär verschlossen werden; der obere Rest kann sekundär heilen.',
  'Indikationen sind distale Nasendefekte über etwa 1,5–2 cm an Spitze, Ala, Nasenrücken oder Kolumella, Defekte mehrerer Untereinheiten sowie Vollschichtrekonstruktionen mit Auskleidung, Knorpelstütze und Hautdeckung.'
 ],
 es:[
  'La arteria supratroclear es el pedículo axial. Emerge cerca de la ceja medial, aproximadamente a 1,7–2,2 cm lateral de la línea media. Proximalmente discurre profunda al orbicular de los ojos / frontal; unos 1,5–2 cm por encima de la ceja perfora el frontal y entra en el plano superficial o subdérmico.',
  'Mantener una base pedicular de aproximadamente 1,2–1,5 cm. Esto conserva el flujo axial y permite un arco de interpolación de 180° sin tensión. Aplicar el principio de subunidades estéticas de Burget–Menick: si está afectado más del 50 % de una subunidad nasal, se reconstruye toda la subunidad. Con una línea capilar baja, el colgajo puede prolongarse ligeramente en oblicuo.',
  'La reconstrucción estándar se realiza en dos etapas. En fumadores o pacientes con piel sebácea gruesa, considerar el protocolo de Menick de tres etapas con adelgazamiento intermedio. La sección del pedículo se realiza aproximadamente a las 3 semanas. El área donante frontal puede cerrarse primariamente hasta unos 3–3,5 cm; la zona superior residual puede cicatrizar por segunda intención.',
  'Indicaciones: defectos nasales distales mayores de aproximadamente 1,5–2 cm que afectan punta, ala, dorso o columela; defectos de múltiples subunidades; y reconstrucción de espesor completo que requiere revestimiento, soporte cartilaginoso y cobertura cutánea.'
 ],
 fr:[
  'L’artère supratrochléaire constitue le pédicule axial. Elle émerge près du sourcil médial, à environ 1,7–2,2 cm latéralement à la ligne médiane. En proximal, elle chemine en profondeur de l’orbiculaire de l’œil / frontal ; à environ 1,5–2 cm au-dessus du sourcil, elle traverse le frontal et rejoint le plan superficiel ou sous-dermique.',
  'Conserver une base pédiculaire d’environ 1,2–1,5 cm. Cela préserve le flux axial tout en permettant un arc d’interpolation de 180° sans tension. Appliquer le principe des sous-unités esthétiques de Burget–Menick : si plus de 50 % d’une sous-unité nasale est atteint, reconstruire toute la sous-unité. En cas de ligne d’implantation basse, le lambeau peut être prolongé légèrement en oblique.',
  'La reconstruction standard comporte deux temps. Chez les fumeurs ou en présence d’une peau épaisse et sébacée, envisager le protocole de Menick en trois temps avec amincissement intermédiaire. La section du pédicule est réalisée vers la troisième semaine. Le site donneur frontal peut être fermé directement jusqu’à environ 3–3,5 cm ; la partie supérieure résiduelle peut cicatriser en seconde intention.',
  'Indications : défauts du nez distal de plus d’environ 1,5–2 cm touchant la pointe, l’aile, le dorsum ou la columelle ; pertes de plusieurs sous-unités ; et reconstruction transfixiante nécessitant revêtement, soutien cartilagineux et couverture cutanée.'
 ]}
};
const rieger:Entry={
 id:'dorsal-nasal-flap-rieger-marchac',
 name:c('Dorsal nasal flap — Rieger / Marchac modification','Dorsal nazal flep — Rieger / Marchac modifikasyonu','Dorsaler Nasenlappen — Rieger- / Marchac-Modifikation','Colgajo nasal dorsal — modificación de Rieger / Marchac','Lambeau nasal dorsal — modification de Rieger / Marchac'),
 type:c('Rotation-advancement flap','Rotasyon-ilerletme flebi','Rotations-Verschiebelappen','Colgajo de rotación-avance','Lambeau de rotation-avancement'),
 region:c('Distal dorsum · supratip · upper tip','Distal dorsum · supratip · üst tip','Distaler Nasenrücken · Supratip · obere Spitze','Dorso distal · supratip · punta superior','Dorsum distal · supratip · pointe supérieure'),
 image:'/assets/flaps/local-wave2/rieger-design-approved.webp',designImage:'/assets/flaps/local-wave2/rieger-design-approved.webp',closureImage:'/assets/flaps/local-wave2/rieger-closure-approved.webp',
 visible:false,
 anatomyPins:[
  {x:61,y:34.3,label:c('Glabellar inverted-V apex (488,206)','Glabellar ters-V tepesi (488,206)','Spitze des glabellären invertierten V (488,206)','Vértice de la V invertida glabelar (488,206)','Sommet du V inversé glabellaire (488,206)')},
  {x:58,y:47,label:c('Nasofacial groove incision corridor (464,282)','Nazofasiyal oluk insizyon koridoru (464,282)','Inzisionskorridor der nasofazialen Furche (464,282)','Corredor de incisión del surco nasofacial (464,282)','Couloir d’incision du sillon nasofacial (464,282)')},
  {x:64.25,y:41.3,label:c('Open medial pedicle endpoint (514,248)','Açık medial pedikül sonlanma noktası (514,248)','Offenes mediales Stielende (514,248)','Extremo medial abierto del pedículo (514,248)','Extrémité médiale ouverte du pédicule (514,248)')},
  {x:63.75,y:61,label:c('Distal dorsum / supratip defect D (510,366; radius 19 px)','Distal dorsum / supratip defekti D (510,366; yarıçap 19 px)','Defekt D am distalen Nasenrücken / Supratip (510,366; Radius 19 px)','Defecto D del dorso distal / supratip (510,366; radio 19 px)','Défect D du dorsum distal / supratip (510,366 ; rayon 19 px)')}
 ],
 designPins:[
  {x:61,y:40.3,label:c('Glabellar Y-body scar (488,206 to 488,242)','Glabellar Y gövdesi skarı (488,206–488,242)','Y-Narbe in der Glabella (488,206 bis 488,242)','Cicatriz del cuerpo de la Y glabelar (488,206 a 488,242)','Cicatrice du corps du Y glabellaire (488,206 à 488,242)')},
  {x:58,y:47,label:c('Nasofacial scar line','Nazofasiyal skar hattı','Narbenlinie der nasofazialen Furche','Línea de cicatriz nasofacial','Ligne cicatricielle nasofaciale')},
  {x:64,y:63.5,label:c('Inset lower edge around supratip','Supratip çevresindeki inset alt kenarı','Unterer Inset-Rand am Supratip','Borde inferior del inset alrededor del supratip','Bord inférieur de l’inset autour du supratip')},
  {x:62,y:53,label:c('Inferomedial rotation-advancement vector','İnferomedial rotasyon-ilerletme vektörü','Inferomedialer Rotations-Verschiebevektor','Vector inferomedial de rotación-avance','Vecteur inféro-médial de rotation-avancement')}
 ],
 clinical:{
 en:[
  'Vascular supply is from the angular artery and lateral nasal branches. The Marchac axial modification narrows the pedicle near the medial canthus while preserving an angular-artery branch, allowing a wider arc of rotation and reducing the standing cone / dog-ear.',
  'Design a broad rotation-advancement flap beginning at the superior or lateral defect margin, extending upward along the nasofacial groove and ending with an inverted-V (V-Y) extension in the glabella. Perform wide undermining in a submuscular / supraperichondrial–supraperiosteal plane.',
  'Indications are single-stage defects of the distal nasal dorsum, supratip or upper tip, approximately 1.5–2.5 cm, with the defect at least 5 mm above the free alar rim.',
  'Avoid excessive distal advancement: this can cause cephalic rotation / elevation of the nasal tip and alar retraction. Glabellar closure may draw the eyebrows medially toward each other.'
 ],
 tr:[
  'Vasküler beslenme angular arter ve lateral nazal dallardan sağlanır. Marchac aksiyel modifikasyonu medial kantus yakınında pedikülü daraltırken angular arter dalını korur; böylece daha geniş rotasyon arkı elde edilir ve standing cone / dog-ear azalır.',
  'Defektin üst veya lateral sınırından başlayan, nazofasiyal oluk boyunca yukarı uzanan ve glabellada ters-V (V-Y) uzantısıyla sonlanan geniş rotasyon-ilerletme flebi tasarlanır. Submusküler / supraperikondriyal–supraperiosteal planda geniş undermining yapılır.',
  'Endikasyonlar distal nazal dorsum, supratip veya üst tipte yaklaşık 1,5–2,5 cm boyutlu, tek aşamalı defektlerdir. Defekt serbest alar kenardan en az 5 mm yukarıda olmalıdır.',
  'Aşırı distal ilerletmeden kaçınılır; aksi halde nazal tipte sefalik rotasyon / kalkma ve alar retraksiyon gelişebilir. Glabellar kapanma kaşları mediale, birbirine doğru çekebilir.'
 ],
 de:[
  'Die Gefäßversorgung erfolgt über die A. angularis und laterale Nasenäste. Bei der axialen Marchac-Modifikation wird der Stiel nahe dem medialen Augenwinkel verschmälert, während ein Ast der A. angularis erhalten bleibt. Dies ermöglicht einen größeren Rotationsbogen und reduziert den Standing Cone / Dog-ear.',
  'Ein breiter Rotations-Verschiebelappen beginnt am oberen oder lateralen Defektrand, verläuft entlang der nasofazialen Furche nach kranial und endet mit einer invertierten V- (V-Y-) Verlängerung in der Glabella. Weite Unterminierung in submuskulärer / supraperichondrial-supraperiostaler Schicht durchführen.',
  'Indikationen sind einzeitige Defekte des distalen Nasenrückens, Supratips oder der oberen Nasenspitze von etwa 1,5–2,5 cm. Der Defekt muss mindestens 5 mm oberhalb des freien Alarrandes liegen.',
  'Eine übermäßige distale Verschiebung ist zu vermeiden, da sie eine kraniale Rotation / Anhebung der Nasenspitze und einen Alarretraktion verursachen kann. Der Glabellaverschluss kann die Augenbrauen medial zusammenziehen.'
 ],
 es:[
  'La irrigación procede de la arteria angular y de las ramas nasales laterales. La modificación axial de Marchac estrecha el pedículo cerca del canto medial preservando una rama de la arteria angular, lo que permite un arco de rotación mayor y reduce el cono de redundancia / dog-ear.',
  'Diseñar un colgajo amplio de rotación-avance desde el borde superior o lateral del defecto, prolongándolo hacia arriba por el surco nasofacial y terminando con una extensión en V invertida (V-Y) en la glabela. Realizar una amplia disección en plano submuscular / suprapericóndrico–supraperióstico.',
  'Indicaciones: defectos de una sola etapa del dorso nasal distal, supratip o punta superior, de aproximadamente 1,5–2,5 cm; el defecto debe estar al menos 5 mm por encima del borde alar libre.',
  'Evitar un avance distal excesivo, que puede provocar rotación cefálica / elevación de la punta nasal y retracción alar. El cierre glabelar puede aproximar medialmente las cejas.'
 ],
 fr:[
  'La vascularisation provient de l’artère angulaire et des branches nasales latérales. La modification axiale de Marchac rétrécit le pédicule près du canthus médial tout en préservant une branche de l’artère angulaire, permettant un arc de rotation plus large et réduisant le cône de redondance / dog-ear.',
  'Dessiner un large lambeau de rotation-avancement débutant au bord supérieur ou latéral du défect, remontant le long du sillon nasofacial et se terminant par une extension en V inversé (V-Y) dans la glabelle. Réaliser un décollement large dans le plan sous-musculaire / suprapérichondrial–suprapériosté.',
  'Indications : défects en un temps du dorsum nasal distal, du supratip ou de la pointe supérieure, d’environ 1,5–2,5 cm ; le défect doit se situer à au moins 5 mm du bord libre alaire.',
  'Éviter un avancement distal excessif, susceptible d’entraîner une rotation céphalique / élévation de la pointe nasale et une rétraction alaire. La fermeture glabellaire peut rapprocher les sourcils vers la ligne médiane.'
 ]}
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
 const entries=[limberg,bilobed,pmff,rieger];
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
