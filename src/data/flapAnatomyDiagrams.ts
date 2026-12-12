export type AnatomyLayer = 'landmarks' | 'planes' | 'vascular' | 'nerves';
export type AnatomyMark = { x:number; y:number; label:string };
export type AnatomyPath = { d:string; label:string };
export type AnatomyShape = { d:string; kind:'outline'|'muscle'|'bone'|'plane' };
export type AnatomyHotspot = { id:string; label:string; x:number; y:number; description:string; layers:AnatomyLayer[]; dangerZone?:boolean };
export type FlapAnatomyDiagramData = {
  flapId:'alt'|'diep'|'fibula'; figureKey:'alt-anatomy'|'diep-anatomy'|'fibula-anatomy';
  visualReviewStatus:'pending_surgeon_review'; orientation:string;
  baseShapes:AnatomyShape[]; landmarks:AnatomyMark[]; planes:AnatomyPath[];
  vascular:AnatomyPath[]; nerves:AnatomyPath[]; hotspots:AnatomyHotspot[];
};
export const flapAnatomyDiagrams:Record<FlapAnatomyDiagramData['flapId'],FlapAnatomyDiagramData>={
alt:{flapId:'alt',figureKey:'alt-anatomy',visualReviewStatus:'pending_surgeon_review',orientation:'Lateral thigh schematic',
baseShapes:[
{kind:'outline',d:'M170 55 C135 105 135 175 160 235 C178 285 195 335 210 390 L420 390 C435 330 450 270 465 210 C480 145 460 90 420 55 Z'},
{kind:'muscle',d:'M205 95 C175 145 185 220 230 300 L290 345 C305 275 310 205 295 125 Z'},
{kind:'muscle',d:'M305 115 C295 190 315 260 345 345 L405 360 C430 275 438 190 410 115 Z'},
{kind:'muscle',d:'M165 145 C150 205 178 270 205 325 L230 300 C195 220 185 145 205 95 Z'}],
landmarks:[{x:175,y:83,label:'Anterior superior iliac spine'},{x:185,y:133,label:'Greater trochanter'},{x:435,y:365,label:'Patella / knee reference'},{x:300,y:220,label:'Vastus lateralis'}],
planes:[{d:'M170 55 C135 105 135 175 160 235 C178 285 195 335 210 390',label:'Lateral thigh skin and fascia'},{d:'M295 125 C310 205 305 275 290 345',label:'Intermuscular plane (schematic)'}],
vascular:[{d:'M210 170 C255 190 290 220 330 250 C360 270 385 290 400 320',label:'Descending branch of lateral circumflex femoral artery'},{d:'M300 225 C300 205 290 185 280 165',label:'Perforator course'},{d:'M330 250 C350 235 360 220 365 205',label:'Perforator course'}],
nerves:[{d:'M155 65 C165 95 175 120 185 150 C195 180 200 205 205 230',label:'Lateral femoral cutaneous nerve territory'},{d:'M245 175 C255 205 260 230 270 255',label:'Motor nerve branches to vastus lateralis (schematic)'}],
hotspots:[
{id:'alt-1',label:'Descending branch of lateral circumflex femoral artery',x:330,y:215,description:'The descending branch is the principal vascular axis for the conventional ALT flap.',layers:['vascular']},
{id:'alt-2',label:'Musculocutaneous perforator',x:305,y:250,description:'A perforator may traverse vastus lateralis; its intramuscular course requires careful dissection.',layers:['vascular','planes'],dangerZone:true},
{id:'alt-3',label:'Septocutaneous perforator',x:385,y:282,description:'A septocutaneous course may pass between rectus femoris and vastus lateralis.',layers:['vascular','planes']},
{id:'alt-4',label:'Vastus lateralis',x:340,y:190,description:'The muscle is a key deep landmark during perforator dissection.',layers:['landmarks','planes']},
{id:'alt-5',label:'Rectus femoris',x:225,y:190,description:'The rectus femoris forms a medial reference for the intermuscular septum.',layers:['landmarks','planes']},
{id:'alt-6',label:'Lateral femoral cutaneous nerve',x:175,y:115,description:'Sensory branches may be encountered proximally and should be considered during flap design.',layers:['nerves','landmarks'],dangerZone:true},
{id:'alt-7',label:'Fascia lata',x:405,y:315,description:'The relationship of the flap to fascia is selected according to the required tissue plane and perforator anatomy.',layers:['planes']},
{id:'alt-8',label:'Greater trochanter reference',x:185,y:133,description:'A surface landmark used with the anterior superior iliac spine to orient the lateral thigh.',layers:['landmarks']}
]},
diep:{flapId:'diep',figureKey:'diep-anatomy',visualReviewStatus:'pending_surgeon_review',orientation:'Anterior abdominal wall schematic',
baseShapes:[
{kind:'outline',d:'M155 55 C125 100 130 175 150 245 C165 305 170 350 190 390 L450 390 C470 350 475 305 490 245 C510 175 515 100 485 55 Z'},
{kind:'muscle',d:'M220 105 C195 170 205 275 220 350 L300 350 C310 260 310 165 295 105 Z'},
{kind:'muscle',d:'M345 105 C330 165 330 260 340 350 L420 350 C435 275 445 170 420 105 Z'},
{kind:'plane',d:'M320 78 L320 370'}],
landmarks:[{x:320,y:90,label:'Umbilicus'},{x:320,y:360,label:'Suprapubic region'},{x:215,y:235,label:'Rectus abdominis'},{x:425,y:235,label:'Rectus abdominis'}],
planes:[{d:'M190 120 C235 95 275 95 320 110 C365 95 405 95 450 120',label:'Anterior rectus sheath'},{d:'M205 330 C250 345 285 350 320 350 C355 350 390 345 435 330',label:'Lower abdominal donor-site plane'}],
vascular:[{d:'M270 365 C270 315 275 265 285 220 C295 175 305 145 320 125',label:'Deep inferior epigastric artery (schematic)'},{d:'M370 365 C370 315 365 265 355 220 C345 175 335 145 320 125',label:'Deep inferior epigastric artery (schematic)'},{d:'M285 220 C260 205 245 190 235 170',label:'Perforator branch'},{d:'M355 220 C380 205 395 190 405 170',label:'Perforator branch'}],
nerves:[{d:'M185 165 C220 175 245 195 270 220',label:'Segmental intercostal motor nerve branches (schematic)'},{d:'M455 165 C420 175 395 195 370 220',label:'Segmental intercostal motor nerve branches (schematic)'}],
hotspots:[
{id:'diep-1',label:'Deep inferior epigastric artery',x:285,y:315,description:'The deep inferior epigastric system supplies the rectus muscle and perforators used for the DIEP flap.',layers:['vascular']},
{id:'diep-2',label:'Deep inferior epigastric venae comitantes',x:370,y:320,description:'Venous outflow accompanies the arterial pedicle; assess the available venous channels during dissection.',layers:['vascular']},
{id:'diep-3',label:'Perforator vessels',x:285,y:220,description:'Perforator selection balances calibre, location, perfusion territory and the intramuscular course.',layers:['vascular','planes'],dangerZone:true},
{id:'diep-4',label:'Rectus abdominis muscle',x:245,y:240,description:'Intramuscular perforator dissection proceeds through rectus while limiting muscle trauma.',layers:['landmarks','planes']},
{id:'diep-5',label:'Anterior rectus sheath',x:430,y:145,description:'The anterior sheath is relevant to fascial preservation and donor-site closure.',layers:['planes','landmarks']},
{id:'diep-6',label:'Segmental motor nerve branches',x:185,y:165,description:'Motor branches enter the rectus muscle and should be preserved where feasible.',layers:['nerves'],dangerZone:true},
{id:'diep-7',label:'Umbilicus',x:320,y:90,description:'A central surface landmark for abdominal flap design and perforator orientation.',layers:['landmarks']},
{id:'diep-8',label:'Medial and lateral perforator rows',x:355,y:220,description:'Perforators are commonly described in medial and lateral rows; individual anatomy varies.',layers:['vascular','landmarks']}
]},
fibula:{flapId:'fibula',figureKey:'fibula-anatomy',visualReviewStatus:'pending_surgeon_review',orientation:'Lateral lower-leg schematic',
baseShapes:[
{kind:'outline',d:'M215 45 C185 100 190 170 205 235 C215 290 220 340 225 390 L420 390 C425 340 430 290 440 235 C455 170 460 100 430 45 Z'},
{kind:'bone',d:'M265 90 C255 155 260 225 270 300 C275 335 280 360 285 380 L310 380 C305 340 300 300 300 260 C300 190 295 135 290 90 Z'},
{kind:'muscle',d:'M320 95 C300 155 305 225 330 290 L380 350 C405 285 410 190 385 110 Z'},
{kind:'muscle',d:'M220 150 C210 215 225 285 250 345 L275 325 C250 250 245 190 260 130 Z'}],
landmarks:[{x:270,y:78,label:'Fibular head'},{x:295,y:370,label:'Lateral malleolus'},{x:380,y:225,label:'Lateral compartment'},{x:235,y:225,label:'Posterior compartment'}],
planes:[{d:'M265 90 C255 155 260 225 270 300 C275 335 280 360 285 380',label:'Fibular periosteal plane'},{d:'M215 45 C185 100 190 170 205 235',label:'Lateral leg skin and fascial plane'}],
vascular:[{d:'M340 350 C325 300 320 250 325 205 C330 155 335 120 350 85',label:'Peroneal artery (schematic)'},{d:'M325 205 C300 190 290 175 285 155',label:'Septocutaneous perforator branch'},{d:'M325 245 C355 230 370 215 380 195',label:'Musculocutaneous perforator branch'}],
nerves:[{d:'M265 70 C250 95 245 120 245 150 C245 180 235 205 225 230',label:'Common peroneal nerve and superficial peroneal nerve territory'},{d:'M380 120 C390 155 395 185 395 220',label:'Superficial peroneal nerve (schematic)'}],
hotspots:[
{id:'fibula-1',label:'Peroneal artery',x:325,y:245,description:'The peroneal artery is the principal vascular pedicle for the fibula flap.',layers:['vascular']},
{id:'fibula-2',label:'Peroneal venae comitantes',x:340,y:265,description:'Paired venae comitantes provide the principal venous drainage accompanying the pedicle.',layers:['vascular']},
{id:'fibula-3',label:'Septocutaneous perforators',x:285,y:155,description:'Perforators reach the skin paddle through the intermuscular septum or adjacent tissues; confirm the individual pattern.',layers:['vascular','planes'],dangerZone:true},
{id:'fibula-4',label:'Fibular head / common peroneal nerve',x:265,y:70,description:'The common peroneal nerve is vulnerable around the fibular neck and must be protected.',layers:['nerves','landmarks'],dangerZone:true},
{id:'fibula-5',label:'Lateral malleolus',x:295,y:370,description:'Preserve adequate distal fibular length to maintain ankle stability.',layers:['landmarks','planes'],dangerZone:true},
{id:'fibula-6',label:'Soleus and flexor hallucis longus attachments',x:380,y:250,description:'Muscle attachments contribute to the soft-tissue envelope and should be considered during bone harvest.',layers:['landmarks','planes']},
{id:'fibula-7',label:'Superficial peroneal nerve',x:395,y:190,description:'The nerve and its cutaneous branches are relevant during lateral compartment dissection.',layers:['nerves'],dangerZone:true},
{id:'fibula-8',label:'Anterior and posterior tibial arterial systems',x:225,y:260,description:'Assess the lower-limb arterial circulation before harvest and confirm that remaining foot perfusion is adequate.',layers:['vascular','landmarks'],dangerZone:true}
]}
};
export function getFlapAnatomyDiagram(flapId:string):FlapAnatomyDiagramData|undefined {
 return Object.prototype.hasOwnProperty.call(flapAnatomyDiagrams,flapId)?flapAnatomyDiagrams[flapId as keyof typeof flapAnatomyDiagrams]:undefined;
}
export function hasFlapAnatomyDiagram(flapId:string):boolean{return Boolean(getFlapAnatomyDiagram(flapId));}
