import { useMemo, useState } from 'react';
import { Search, BookOpen, Layers3, GraduationCap, Stethoscope, ArrowUpRight, Sparkles } from 'lucide-react';

type Topic = {world:string;title:string;description:string};
const topics:Topic[]=[
  {world:"Foundations",title:"Wound healing",description:"Foundational biology and clinical phases of wound repair."},
  {world:"Foundations",title:"Basics of flaps",description:"Core flap concepts and reconstructive planning."},
  {world:"Foundations",title:"Perforator flaps",description:"Perforator-based tissue transfer concepts."},
  {world:"Foundations",title:"Microsurgery",description:"Microsurgical principles and technical foundations."},
  {world:"Skin & Soft Tissue",title:"Skin anatomy",description:"Skin structure and relevant surgical anatomy."},
  {world:"Skin & Soft Tissue",title:"Scar management",description:"Scar assessment and management concepts."},
  {world:"Skin & Soft Tissue",title:"Skin grafting",description:"Graft types, indications and principles."},
  {world:"Skin & Soft Tissue",title:"Skin cancer and melanoma",description:"Skin malignancy topics."},
  {world:"Skin & Soft Tissue",title:"Burns",description:"Burn assessment and treatment topics."},
  {world:"Head & Neck",title:"Craniosynostosis",description:"Craniofacial growth and craniosynostosis."},
  {world:"Head & Neck",title:"Cleft lip",description:"Cleft lip evaluation and reconstruction."},
  {world:"Head & Neck",title:"Cleft palate",description:"Cleft palate assessment and treatment."},
  {world:"Head & Neck",title:"Facial trauma",description:"Facial soft-tissue and skeletal trauma."},
  {world:"Head & Neck",title:"Nasal reconstruction",description:"Reconstruction of nasal defects."},
  {world:"Head & Neck",title:"Eyelid reconstruction",description:"Reconstruction of eyelid defects."},
  {world:"Head & Neck",title:"Lip reconstruction",description:"Reconstruction of lip defects."},
  {world:"Breast",title:"Breast anatomy and embryology",description:"Breast anatomy, development and clinical relevance."},
  {world:"Breast",title:"Breast reduction",description:"Reduction mammoplasty planning and techniques."},
  {world:"Breast",title:"Gynecomastia",description:"Evaluation and treatment of gynecomastia."},
  {world:"Breast",title:"Autologous reconstruction",description:"Autologous breast reconstruction options."},
  {world:"Breast",title:"Implant reconstruction",description:"Implant-based breast reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Pressure sores",description:"Pressure injury assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Lower extremity reconstruction",description:"Defect assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Abdominal wall reconstruction",description:"Abdominal wall defects and reconstruction."},
  {world:"Hand & Upper Extremity",title:"Basic hand examination",description:"Structured hand assessment."},
  {world:"Hand & Upper Extremity",title:"Tendon injuries",description:"Flexor and extensor tendon injury topics."},
  {world:"Hand & Upper Extremity",title:"Nerve injuries",description:"Peripheral nerve injury assessment and reconstruction."},
  {world:"Hand & Upper Extremity",title:"Hand fractures",description:"Hand fracture topics."},
  {world:"Hand & Upper Extremity",title:"Replantation",description:"Replantation assessment and principles."},
  {world:"Hand & Upper Extremity",title:"Compression neuropathies",description:"Nerve compression syndromes."},
  {world:"Hand & Upper Extremity",title:"Tendon transfers",description:"Tendon transfer principles and planning."},
  {world:"Aesthetic Surgery",title:"Rhinoplasty",description:"Aesthetic and functional nasal surgery."},
  {world:"Aesthetic Surgery",title:"Blepharoplasty",description:"Periorbital aesthetic surgery."},
  {world:"Aesthetic Surgery",title:"Facelift and neck lift",description:"Facial rejuvenation procedures."},
  {world:"Aesthetic Surgery",title:"Soft-tissue fillers",description:"Injectable filler concepts."},
  {world:"Aesthetic Surgery",title:"Neurotoxins",description:"Botulinum toxin treatment concepts."},
  {world:"Trauma & Emergency",title:"Initial assessment and resuscitation",description:"Initial trauma assessment and safety."},
  {world:"Trauma & Emergency",title:"Open fractures and orthoplastic care",description:"Open fracture and soft-tissue reconstruction."},
  {world:"Trauma & Emergency",title:"Mangled extremity and salvage decisions",description:"Limb assessment and salvage decision-making."},
  {world:"Trauma & Emergency",title:"Vascular injury",description:"Traumatic vascular injury."},
  {world:"Trauma & Emergency",title:"Compartment syndrome",description:"Recognition and urgent management concepts."},
  {world:"Trauma & Emergency",title:"Crush and degloving",description:"Crush and degloving injury topics."},
];
const sourceCards=[{name:'Essentials of Plastic Surgery (2022)',role:'Core topic learning'},{name:'PRS Board Review — Pearls of Wisdom',role:'Exam-oriented review'},{name:'UEMS European Training Requirements (2024)',role:'Curriculum mapping'},{name:'Plastic Surgery Case Review — Oral Board Study Guide',role:'Clinical case practice'},{name:'Essentials Q&A Companion (2023)',role:'Active recall and questions'}];
export default function KnowledgeSearch({onOpenTopic}:{onOpenTopic:(world:string,topic:string)=>void}){
 const [query,setQuery]=useState('');const [world,setWorld]=useState('All');
 const results=useMemo(()=>topics.filter(t=>(world==='All'||t.world===world)&&(!query.trim()||[t.title,t.world,t.description].join(' ').toLowerCase().includes(query.trim().toLowerCase()))),[query,world]);
 return <div className="page knowledge-page"><section className="knowledge-hero"><div className="eyebrow"><Sparkles size={14}/> MEDICAL KNOWLEDGE ENGINE</div><h1>Search <span>Plastic Surgery</span></h1><p>Find a topic, jump into a learning pathway, and connect knowledge with cases and exam practice.</p><div className="knowledge-searchbox"><Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search: DIEP flap, nerve injury, burns, rhinoplasty…" autoFocus/><kbd>SEARCH</kbd></div></section>
 <div className="knowledge-filters">{['All',...new Set(topics.map(t=>t.world))].map(w=><button key={w} className={world===w?'selected':''} onClick={()=>setWorld(w)}>{w}</button>)}</div>
 <section className="knowledge-results-head"><div><div className="eyebrow">TOPIC INDEX</div><h2>{results.length} searchable topics</h2></div><span className="knowledge-status">Index MVP · source ingestion underway</span></section>
 {results.length===0?<div className="knowledge-empty">No matching topic yet. Try a broader term or another spelling.</div>:<div className="knowledge-grid">{results.map(t=><article className="knowledge-card" key={t.world+'::'+t.title}><div className="knowledge-card-top"><span>{t.world}</span><BookOpen size={17}/></div><h3>{t.title}</h3><p>{t.description}</p><button onClick={()=>onOpenTopic(t.world,t.title)}>Open topic <ArrowUpRight size={16}/></button></article>)}</div>}
 <section className="knowledge-sources"><div className="eyebrow"><Layers3 size={14}/> SOURCE LIBRARY</div><h2>Five source pillars</h2><p className="source-note">The source files are being indexed. Topic content will be marked with its source and chapter; this search currently indexes topic names and curriculum pathways, not full-text book content.</p><div className="source-list">{sourceCards.map((s,i)=><div className="source-card" key={s.name}><div className="source-number">0{i+1}</div><div><b>{s.name}</b><small>{s.role}</small></div><span className="source-pending">INDEX QUEUED</span></div>)}</div></section>
 </div>;
}
