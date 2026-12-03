// CI refresh: validate Perineal Reconstruction discovery.
// CI refresh: validate Posterior Trunk Reconstruction discovery.
// CI refresh: validate Chest Wall Reconstruction discovery.
// CI refresh: validate Breast Assessment Medical Search discovery.
// CI refresh: validate Nipple-Areolar Reconstruction discovery.
// CI refresh: validate current Secondary Breast Reconstruction discovery.
// CI refresh: validate current Gynecomastia Medical Search discovery.
// CI refresh: validate the current Medical Search integration.
import { useMemo, useState } from 'react';
import { lessonSearchIndex } from '../data/lessonSearchIndex';
import { Search, BookOpen, Layers3, ArrowUpRight, Sparkles, FileText } from 'lucide-react';

type Topic = {world:string;title:string;description:string};
type LessonSearchEntry = typeof lessonSearchIndex[number];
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
  {world:"Head & Neck",title:"Facial trauma",description:"Structured initial assessment and prioritisation of facial injury."},
  {world:"Head & Neck",title:"Nasal reconstruction",description:"Reconstruction of nasal defects."},
  {world:"Head & Neck",title:"Eyelid reconstruction",description:"Reconstruction of eyelid defects."},
  {world:"Head & Neck",title:"Lip reconstruction",description:"Reconstruction of lip defects."},
  {world:"Breast",title:"Breast anatomy and embryology",description:"Breast anatomy, development and clinical relevance."},
  {world:"Breast",title:"Congenital breast deformities",description:"Assessment and reconstruction of congenital breast, nipple and chest-wall abnormalities."},
  {world:"Breast",title:"Breast augmentation",description:"Patient selection, implant choice, incision and pocket planning, complications and revision."},
  {world:"Breast",title:"Mastopexy",description:"Breast ptosis classification, patient assessment, lift patterns, parenchymal support and complications."},
  {world:"Breast",title:"Augmentation-mastopexy",description:"Combined breast volume augmentation and ptosis correction, tissue-based selection, single-stage versus staged surgery and complications."},
  {world:"Breast",title:"Breast reduction",description:"Symptomatic macromastia, functional assessment, resection planning, pedicle selection, NAC safety and complications."},
  {world:"Breast",title:"Gynecomastia",description:"Male chest anatomy, true versus pseudogynecomastia, endocrine and malignancy assessment, classification, liposuction, gland excision, skin excess and complications."},
  {world:"Breast",title:"Breast cancer",description:"Triple assessment, pathology and biomarkers, staging, breast conservation, mastectomy, axillary management, systemic therapy, radiotherapy and oncoplastic planning."},
  {world:"Breast",title:"Autologous breast reconstruction",description:"Immediate and delayed reconstruction, latissimus dorsi, TRAM, MS-TRAM, DIEP, SIEA, TUG, PAP, SGAP and IGAP flaps, recipient vessels, flap monitoring and salvage."},
  {world:"Breast",title:"Implant-based breast reconstruction",description:"Patient selection, mastectomy flap perfusion, direct-to-implant and two-stage expansion, pocket planes, ADM, infection, capsular contracture and BIA-ALCL."},
  {world:"Breast",title:"Secondary breast reconstruction",description:"Revision assessment, footprint/conus/skin-envelope analysis, contour and volume correction, fat grafting, inframammary fold reconstruction and contralateral symmetry."},
  {world:"Breast",title:"Nipple-areolar reconstruction",description:"Timing, patient-led positioning, local flap design, nipple sharing, areolar tattooing, projection loss, complications and inverted nipple correction."},
  {world:"Breast",title:"Breast assessment",description:"Focused history, breast and axillary examination, measurements, aesthetic analysis, asymmetry, investigations, red flags and clinical documentation."},
  {world:"Breast",title:"Oncoplastic breast surgery",description:"Therapeutic mammoplasty, volume displacement and replacement, defect-specific planning, perforator flaps, specimen orientation, tumour-bed clips and contralateral symmetry."},
  {world:"Trunk & Lower Extremity",title:"Pressure sores",description:"Pressure injury assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Lower extremity reconstruction",description:"Defect assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Abdominal wall reconstruction",description:"Abdominal wall defects and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Chest wall reconstruction",description:"Respiratory mechanics, skeletal stability, sternotomy wound classifications, debridement, prosthetic materials, regional flaps, dead space and bronchopleural fistula."},
  {world:"Trunk & Lower Extremity",title:"Abdominal wall reconstruction",description:"Ventral hernia assessment, mesh selection and plane, anterior and posterior component separation, TAR, loss of domain, fistula and donor-site reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Posterior trunk reconstruction",description:"Spinal wound assessment, hardware preservation, debridement, paraspinous and regional flaps, sacral reconstruction, CSF leak and free-flap planning."},
  {world:"Trunk & Lower Extremity",title:"Perineal reconstruction",description:"Perineal defects after tumour resection, APR, Fournier’s gangrene and trauma; pelvic dead space, VRAM, gracilis, ALT, Singapore and posterior thigh flaps."},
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
// Clinical synonyms and common abbreviations improve recall without changing indexed lesson text.
const clinicalSynonyms: Record<string, string[]> = {
  nose: ['nasal'], nasal: ['nose'], stsg: ['split thickness skin graft'], ftsg: ['full thickness skin graft'],
  diep: ['deep inferior epigastric perforator'], tram: ['transverse rectus abdominis'], alt: ['anterolateral thigh'],
  siea: ['superficial inferior epigastric artery'], bcc: ['basal cell carcinoma'], scc: ['squamous cell carcinoma'],
  nmsc: ['non melanoma skin cancer'], npwt: ['negative pressure wound therapy', 'vacuum assisted closure'],
  'negative pressure': ['npwt', 'vacuum assisted closure'], vca: ['vascularized composite allograft'],
  keloid: ['keloidal scar'], nerve: ['neuropathy'], flap: ['flaps'], burn: ['burns'],
};
const normalizeSearchText = (value: string) => value.toLocaleLowerCase().replace(/[^\w]+/g, ' ').replace(/\s+/g, ' ').trim();
const searchGroups = (query: string) => normalizeSearchText(query).split(' ').filter(Boolean).map(term =>
  [term, ...(clinicalSynonyms[term] || []).map(alias => normalizeSearchText(alias))]
);

export default function KnowledgeSearch({onOpenTopic}:{onOpenTopic:(world:string,topic:string,action?:'study'|'exam',sectionId?:string)=>void}){
 const [query,setQuery]=useState('');const [world,setWorld]=useState('All');
 const topicResults=useMemo(()=>{if(!query.trim())return topics.filter(t=>world==='All'||t.world===world);const groups=searchGroups(query);return topics.filter(t=>{if(world!=='All'&&t.world!==world)return false;const haystack=normalizeSearchText([t.title,t.world,t.description].join(' '));return groups.every(group=>group.some(term=>haystack.includes(term)))})},[query,world]);
 const indexedResults=useMemo(()=>{if(!query.trim())return[];const groups=searchGroups(query);return lessonSearchIndex.map(entry=>{const searchable=normalizeSearchText([entry.topic,entry.sectionTitle,entry.text,...entry.tags].join(' '));const score=groups.reduce((total,group)=>total+(group.some(term=>searchable.includes(term))?1:0),0);const phraseBonus=normalizeSearchText(searchable).includes(normalizeSearchText(query))?groups.length:0;return{entry,score,rank:score+phraseBonus}}).filter(hit=>hit.score===groups.length&&(world==='All'||hit.entry.world===world)).sort((a,b)=>b.rank-a.rank||a.entry.sectionTitle.localeCompare(b.entry.sectionTitle)).slice(0,60).map(hit=>hit.entry)},[query,world]);
 const makeSnippet=(entry:LessonSearchEntry)=>{const text=entry.text;const normalized=normalizeSearchText(text);const matches=searchGroups(query).flatMap(group=>group).map(term=>normalized.indexOf(term)).filter(index=>index>=0);const at=matches.length?Math.min(...matches):0;const start=Math.max(0,at-95);const end=Math.min(text.length,start+260);return (start?'…':'')+text.slice(start,end)+(end<text.length?'…':'')};
 const worldList=['All',...new Set(topics.map(t=>t.world))];
 return <div className="page knowledge-page"><section className="knowledge-hero"><div className="eyebrow"><Sparkles size={14}/> MEDICAL KNOWLEDGE ENGINE</div><h1>Search <span>Plastic Surgery</span></h1><p>Search across indexed Study Room lesson sections, including explanations, key points, tables and recall checkpoints. Original lesson text only; full copyrighted source books are not indexed.</p><div className="knowledge-searchbox"><Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search: DIEP flap, nerve injury, burns, rhinoplasty…" autoFocus/><kbd>SEARCH</kbd></div></section>
 <div className="knowledge-filters">{worldList.map(w=><button key={w} className={world===w?'selected':''} onClick={()=>setWorld(w)}>{w}</button>)}</div>
 <section className="knowledge-results-head"><div><div className="eyebrow">TOPIC PATHWAYS</div><h2>{topicResults.length} topics</h2></div><span className="knowledge-status">Curriculum topic index</span></section>
 {topicResults.length===0?<div className="knowledge-empty">No pathway match. Check the source heading results below.</div>:(<div className="knowledge-grid">{topicResults.map((t)=>(<article className="knowledge-card" key={t.world+'::'+t.title}><div className="knowledge-card-top"><span>{t.world}</span><BookOpen size={17}/></div><h3>{t.title}</h3><p>{t.description}</p><div className="knowledge-card-actions"><button onClick={()=>onOpenTopic(t.world,t.title,'study')}>Study topic <ArrowUpRight size={16}/></button><button className="knowledge-ai-action" onClick={()=>onOpenTopic(t.world,t.title,'exam')}><Sparkles size={15}/> AI exam</button></div></article>))}</div>)}
 {query.trim()&&<section className="knowledge-source-results"><div className="knowledge-results-head"><div><div className="eyebrow"><FileText size={13}/> STUDY ROOM FULL-TEXT SEARCH</div><h2>{indexedResults.length} section matches</h2></div><span className="knowledge-status">{lessonSearchIndex.length} indexed sections</span></div>
 {indexedResults.length===0&&<div className="knowledge-empty">No lesson section matched all search terms. Try a shorter phrase or a clinical synonym.</div>}
 {indexedResults.map((entry,i)=><article className="knowledge-hit" key={entry.id+'|'+i}><div className="hit-icon"><FileText size={17}/></div><div className="hit-content"><h3>{entry.sectionTitle}</h3><p>{entry.world} · {entry.topic} · {entry.kind.replace(/-/g,' ')}</p><small>{makeSnippet(entry)}</small><span>{entry.reviewStatus.toUpperCase()} · {entry.sources[0]||'Lesson source mapping pending'}</span></div><div className="knowledge-hit-actions"><button onClick={()=>onOpenTopic(entry.world,entry.topic,'study',entry.kind==='interactive-pilot'?undefined:entry.id.split(':').slice(1).join(':'))}>{entry.kind==='interactive-pilot'?'Open lesson':'Open section'} <ArrowUpRight size={15}/></button></div></article>)}
 </section>}
 <section className="knowledge-sources"><div className="eyebrow"><Layers3 size={14}/> SOURCE LIBRARY</div><h2>Five source pillars</h2><p className="source-note">Search indexes PLASTQUEST-authored Study Room lesson content. The five source pillars guide teaching, assessment and curriculum mapping; copyrighted book text is not copied into the search index. Case Arena material remains separate.</p><div className="source-list">{sourceCards.map((s,i)=><div className="source-card" key={s.name}><div className="source-number">0{i+1}</div><div><b>{s.name}</b><small>{s.role}</small></div><span className="source-pending">SOURCE PILLAR</span></div>)}</div></section>
 </div>;
}