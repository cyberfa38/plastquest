import { useState } from 'react';
import GustiloCase from './GustiloCase';
import RadialHumerusCase from './RadialHumerusCase';
import { ChevronRight, Image, Stethoscope } from 'lucide-react';
import UniversalCase from './UniversalCase';

import { cases, type CaseItem } from './data/caseCatalog';
const stages = [
{title:'1. Describe the image',label:'IMAGE',prompt:'Do not jump to a diagnosis. Describe the visible findings systematically.',items:['Patient / age if provided','Anatomical region and side','Tissue or structure involved','Defect, deformity, wound or lesion','Severity and visible complications']},
{title:'2. Immediate priorities',label:'SAFETY',prompt:'What must not be missed or treated late?',items:['ABCDE / patient stability when relevant','Threatened limb, vision, airway or life','Bleeding and infection risk','Urgent specialist involvement']},
{title:'3. History',label:'HISTORY',prompt:'Ask focused questions that change your management.',items:['Mechanism and timing','Symptoms and functional loss','Previous treatment or surgery','Comorbidities, smoking, medication and allergies','Patient goals and expectations']},
{title:'4. Examination',label:'EXAM',prompt:'Perform and present a structured examination.',items:['Inspection and measurements','Vascular status','Sensory and motor function','Adjacent structures and donor sites','Photographs / documentation']},
{title:'5. Investigations',label:'TESTS',prompt:'Choose investigations and state why each one is needed.',items:['Imaging relevant to the injury or lesion','Laboratory tests when indicated','Biopsy / histology for suspicious lesions','Vascular or nerve assessment when indicated','Preoperative and anaesthetic assessment']},
{title:'6. Diagnosis and classification',label:'DIAGNOSIS',prompt:'Give the exact diagnosis. Use a classification when it changes treatment.',items:['Diagnosis','Severity / stage / classification','Key associated injuries','Prognostic factors']},
{title:'7. Treatment options',label:'OPTIONS',prompt:'Show that you know the alternatives before choosing one.',items:['Non-operative options','Operative options','Reconstruction ladder / elevator','Advantages and disadvantages','Timing and multidisciplinary input']},
{title:'8. My definitive plan',label:'PLAN',prompt:'Now commit: what would you do for this patient and why?',items:['Prioritise the patient-specific problem','Step-by-step plan','Operative details and anatomy','Draw when requested','Explain your rationale and alternatives']},
{title:'9. Complications and follow-up',label:'AFTERCARE',prompt:'Finish with prevention, early recognition and long-term care.',items:['Early and late complications','How to prevent them','How you would manage a complication','Rehabilitation / scar / surveillance','Outcome measures and follow-up']}
];
export default function CaseArena(){
 const [selected,setSelected]=useState<CaseItem|null>(null);const [stage,setStage]=useState(0);const [revealed,setRevealed]=useState(false);const [filter,setFilter]=useState('All');
 const worlds=['All',...Array.from(new Set(cases.map(c=>c.world)))];
 const visible=cases.filter(c=>filter==='All'||c.world===filter);
 if(selected?.id==='trauma-ankle-3c')return <GustiloCase onBack={()=>setSelected(null)}/>;
 if(selected?.id==='trauma-humerus')return <RadialHumerusCase onBack={()=>setSelected(null)}/>;
 if(!selected)return <div className="page case-arena"><section className="curriculum-intro"><div className="eyebrow"><Stethoscope size={14}/> IMAGE-FIRST CLINICAL REASONING</div><h1>Case Arena</h1><p>Train your mind to build a complete clinical answer from the first image.</p></section><div className="case-filter">{worlds.map(w=><button className={filter===w?'active':''} key={w} onClick={()=>setFilter(w)}>{w}</button>)}</div><div className="case-grid">{visible.map(c=><button className="case-card" key={c.id} onClick={()=>{setSelected(c);setStage(0);setRevealed(false)}}><div className="case-card-top"><span>{c.world}</span><span className="case-image-icon"><Image size={16}/></span></div><h3>{c.title}</h3><p>{c.prompt}</p><div className="case-tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div><div className="case-card-bottom">Start case <ChevronRight size={15}/></div></button>)}</div></div>;
 return <UniversalCase selected={selected} onBack={()=>{setSelected(null);setStage(0);setRevealed(false)}}/>;
}