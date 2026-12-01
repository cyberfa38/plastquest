import { useEffect, useMemo, useState } from 'react';
import { Search, BookOpen, Layers3, ArrowUpRight, Sparkles, FileText, Loader2 } from 'lucide-react';

type Topic = {world:string;title:string;description:string};
type IndexEntry = [title:string, sourceId:string, section:string];
type Source = {id:string;name:string};
type IndexData = {v:number;coverage:string;sources:Source[];entries:IndexEntry[]};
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
export default function KnowledgeSearch({onOpenTopic}:{onOpenTopic:(world:string,topic:string,action?:'study'|'exam')=>void}){
 const [query,setQuery]=useState('');const [world,setWorld]=useState('All');const [source,setSource]=useState('All Sources');
 const [index,setIndex]=useState<IndexData|null>(null);const [indexError,setIndexError]=useState(false);
 useEffect(()=>{let active=true;fetch('/knowledge-index.json').then(r=>{if(!r.ok)throw new Error('index unavailable');return r.json() as Promise<IndexData>}).then(data=>{if(active)setIndex(data)}).catch(()=>{if(active)setIndexError(true)});return()=>{active=false}},[]);
 const topicResults=useMemo(()=>topics.filter(t=>(world==='All'||t.world===world)&&(!query.trim()||[t.title,t.world,t.description].join(' ').toLowerCase().includes(query.trim().toLowerCase()))),[query,world]);
 const sourceName=useMemo(()=>Object.fromEntries((index?.sources||[]).map(s=>[s.id,s.name])) as Record<string,string>,[index]);
 const indexedResults=useMemo(()=>{if(!query.trim()||!index)return[];const q=query.toLowerCase().trim();return index.entries.filter(e=>(source==='All Sources'||e[1]===source)&&[e[0],e[2],sourceName[e[1]]||''].join(' ').toLowerCase().includes(q)).slice(0,50)},[query,index,source,sourceName]);
 const worldList=['All',...new Set(topics.map(t=>t.world))];
 return <div className="page knowledge-page"><section className="knowledge-hero"><div className="eyebrow"><Sparkles size={14}/> MEDICAL KNOWLEDGE ENGINE</div><h1>Search <span>Plastic Surgery</span></h1><p>Search the topic pathways and curated source headings. Results show source attribution—not full book text.</p><div className="knowledge-searchbox"><Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search: DIEP flap, nerve injury, burns, rhinoplasty…" autoFocus/><kbd>SEARCH</kbd></div></section>
 <div className="knowledge-filters">{worldList.map(w=><button key={w} className={world===w?'selected':''} onClick={()=>setWorld(w)}>{w}</button>)}</div>
 <section className="knowledge-results-head"><div><div className="eyebrow">TOPIC PATHWAYS</div><h2>{topicResults.length} topics</h2></div><span className="knowledge-status">Curriculum topic index</span></section>
 {topicResults.length===0?<div className="knowledge-empty">No pathway match. Check the source heading results below.</div>:(<div className="knowledge-grid">{topicResults.map((t)=>(<article className="knowledge-card" key={t.world+'::'+t.title}><div className="knowledge-card-top"><span>{t.world}</span><BookOpen size={17}/></div><h3>{t.title}</h3><p>{t.description}</p><div className="knowledge-card-actions"><button onClick={()=>onOpenTopic(t.world,t.title,'study')}>Study topic <ArrowUpRight size={16}/></button><button className="knowledge-ai-action" onClick={()=>onOpenTopic(t.world,t.title,'exam')}><Sparkles size={15}/> AI exam</button></div></article>))}</div>)}
 {query.trim()&&<section className="knowledge-source-results"><div className="knowledge-results-head"><div><div className="eyebrow"><FileText size={13}/> SOURCE HEADING SEARCH</div><h2>{index?indexedResults.length:'Loading index…'} results</h2></div><select value={source} onChange={e=>setSource(e.target.value)}><option>All Sources</option>{(index?.sources||[]).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
 {!index&&!indexError&&<div className="knowledge-empty"><Loader2 size={16}/> Loading source index…</div>}
 {indexError&&<div className="knowledge-empty">Source heading index could not be loaded. Topic pathways remain available.</div>}
 {index&&indexedResults.length===0&&<div className="knowledge-empty">No source heading matched this query.</div>}
 {indexedResults.map((e,i)=><article className="knowledge-hit" key={e.join('|')+i}><div className="hit-icon"><FileText size={17}/></div><div className="hit-content"><h3>{e[0]}</h3><p>{sourceName[e[1]]||e[1]} · {e[2]}</p><span>HEADING / METADATA ONLY</span></div><div className="knowledge-hit-actions"><button onClick={()=>onOpenTopic('Knowledge Search',e[0],'study')}>Study <ArrowUpRight size={15}/></button><button className="knowledge-ai-action" onClick={()=>onOpenTopic('Knowledge Search',e[0],'exam')}><Sparkles size={15}/> AI exam</button></div></article>)}
 </section>}
 <section className="knowledge-sources"><div className="eyebrow"><Layers3 size={14}/> SOURCE LIBRARY</div><h2>Five source pillars</h2><p className="source-note">This index contains curated headings and chapter metadata only. It does not search the full text of the uploaded books. Medical explanations will be source-verified separately before being marked learning-ready.</p><div className="source-list">{sourceCards.map((s,i)=><div className="source-card" key={s.name}><div className="source-number">0{i+1}</div><div><b>{s.name}</b><small>{s.role}</small></div><span className="source-pending">HEADING INDEX</span></div>)}</div></section>
 </div>;
}