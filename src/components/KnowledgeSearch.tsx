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
import { Search, BookOpen, ArrowUpRight, Sparkles, FileText } from 'lucide-react';

type Topic = {world:string;title:string;description:string};
type LessonSearchEntry = typeof lessonSearchIndex[number];
const topics:Topic[]=[
  {world:"Foundations",title:"Wound healing",description:"Foundational biology and clinical phases of wound repair."},
  {world:"Foundations",title:"Complex wound management",description:"Perform a structured patient and wound assessment"},
  {world:"Foundations",title:"Sutures and needles",description:"Compare suture materials and mechanical properties"},
  {world:"Foundations",title:"Basics of flaps",description:"Core flap concepts and reconstructive planning."},
  {world:"Foundations",title:"Perforator flaps",description:"Perforator-based tissue transfer concepts."},
  {world:"Foundations",title:"Tissue expansion",description:"Explain the biological basis and tissue changes associated with expansion"},
  {world:"Foundations",title:"Vascularized composite allografts and transplant immunology",description:"Define transplant tissue types and vascularized composite allografts"},
  {world:"Foundations",title:"Microsurgery",description:"Microsurgical principles and technical foundations."},
  {world:"Foundations",title:"Biomaterials",description:"Classify autografts, allografts, xenografts and alloplasts"},
  {world:"Foundations",title:"Negative Pressure Wound Therapy",description:"Define NPWT and explain fluid-based and mechanical mechanisms"},
  {world:"Foundations",title:"Lasers",description:"Explain laser physics, selective photothermolysis and the parameters governing tissue interaction"},
  {world:"Foundations",title:"Anesthesia",description:"Assess perioperative risk and interpret ASA physical status"},
  {world:"Foundations",title:"Pain management in plastic surgery",description:"Differentiate acute pain from chronic persistent postsurgical pain"},
  {world:"Foundations",title:"Photography",description:"Explain the clinical, educational, communication and medicolegal roles of clinical photography"},
  {world:"Foundations",title:"Complication prevention",description:"Identify patient, procedure and system factors that increase perioperative risk"},
  {world:"Foundations",title:"Reconstructive ladder",description:"Analyse the defect after debridement and define the required tissue components"},
  {world:"Skin & Soft Tissue",title:"Skin anatomy",description:"Skin structure and relevant surgical anatomy."},
  {world:"Skin & Soft Tissue",title:"Wound closure",description:"Assess wound contamination, foreign material, tissue viability and patient-specific factors"},
  {world:"Skin & Soft Tissue",title:"Scar management",description:"Scar assessment and management concepts."},
  {world:"Skin & Soft Tissue",title:"Skin grafting",description:"Graft types, indications and principles."},
  {world:"Skin & Soft Tissue",title:"Benign and Premalignant Skin Lesions",description:"Clinical assessment of benign pigmented and non-pigmented lesions, premalignant lesions and diagnostic safety."},
  {world:"Skin & Soft Tissue",title:"Melanoma",description:"Recognise melanoma subtypes and clinical warning signs"},
  {world:"Skin & Soft Tissue",title:"Non-melanoma skin cancer",description:"Differentiate BCC and cSCC biology and clinical behaviour"},
  {world:"Skin & Soft Tissue",title:"Soft-tissue sarcoma",description:"Recognise suspicious soft-tissue masses and plan imaging, biopsy, oncological treatment and reconstruction."},
  {world:"Skin & Soft Tissue",title:"Burns",description:"Burn assessment and treatment topics."},
  {world:"Skin & Soft Tissue",title:"Vascular anomalies",description:"Apply current ISSVA terminology to vascular tumours and malformations"},
  {world:"Skin & Soft Tissue",title:"Congenital melanocytic nevi",description:"Classify CMN by projected adult size, distribution and clinical phenotype"},
  {world:"Head & Neck",title:"Head and neck embryology",description:"Relate germ layers and neural crest to craniofacial development"},
  {world:"Head & Neck",title:"Craniosynostosis",description:"Craniofacial growth and craniosynostosis."},
  {world:"Head & Neck",title:"Craniofacial clefts",description:"Describe facial embryology and the main theories of cleft pathogenesis"},
  {world:"Head & Neck",title:"Distraction osteogenesis",description:"Explain the biology and histological zones of the distraction regenerate"},
  {world:"Head & Neck",title:"Cleft lip",description:"Cleft lip evaluation and reconstruction."},
  {world:"Head & Neck",title:"Cleft palate",description:"Cleft palate assessment and treatment."},
  {world:"Head & Neck",title:"Pierre Robin sequence",description:"Explain the sequence linking mandibular hypoplasia, glossoptosis and upper-airway obstruction"},
  {world:"Head & Neck",title:"Facial trauma",description:"Structured initial assessment and prioritisation of facial injury."},
  {world:"Head & Neck",title:"Facial fractures",description:"Assessment and management of frontal sinus, NOE, nasal, orbital, zygomatic, maxillary, Le Fort and panfacial fractures."},
  {world:"Head & Neck",title:"Mandibular fractures",description:"Mandibular anatomy, fracture patterns, occlusion, fixation biomechanics and condylar management."},
  {world:"Head & Neck",title:"Nasal reconstruction",description:"Reconstruction of nasal defects."},
  {world:"Head & Neck",title:"Eyelid reconstruction",description:"Reconstruction of eyelid defects."},
  {world:"Head & Neck",title:"Ear reconstruction",description:"Describe auricular anatomy, embryology, vascularity and aesthetic landmarks"},
  {world:"Head & Neck",title:"Lip reconstruction",description:"Reconstruction of lip defects."},
  {world:"Head & Neck",title:"Mandibular reconstruction",description:"Assess mandibular defects by location, length, continuity, soft-tissue loss and expected adjuvant treatment"},
  {world:"Head & Neck",title:"Pharyngeal and oesophageal reconstruction",description:"Assess pharyngeal, hypopharyngeal and cervical oesophageal defects by level, length, circumference and tissue quality"},
  {world:"Head & Neck",title:"Facial reanimation",description:"Localise facial nerve lesions using anatomy, history and focused examination"},
  {world:"Head & Neck",title:"Nasal trauma",description:"Prioritise life-threatening injuries and apply ATLS principles in significant facial trauma"},
  {world:"Head & Neck",title:"Surgical treatment of migraine headaches",description:"Describe migraine trigger-site anatomy involving trigeminal and upper cervical sensory nerves"},
  {world:"Head & Neck",title:"Velopharyngeal dysfunction",description:"Explain normal velopharyngeal function, closure patterns and terminology"},
  {world:"Head & Neck",title:"Microtia",description:"Describe external ear embryology, microtia pathoanatomy and classification"},
  {world:"Head & Neck",title:"Prominent ear",description:"Describe external ear anatomy, growth, vascularity and sensory innervation relevant to otoplasty"},
  {world:"Head & Neck",title:"Basic oral surgery",description:"Describe skull base foramina, oral cavity anatomy, cranial nerves and masticatory muscles"},
  {world:"Head & Neck",title:"Principles of head and neck cancer: staging and management",description:"Recognise epidemiology, risk factors and common histological types of head and neck malignancy"},
  {world:"Head & Neck",title:"Scalp and calvarial reconstruction",description:"Describe scalp layers, named vascular territories and sensory/motor innervation"},
  {world:"Head & Neck",title:"Cheek reconstruction",description:"Describe cheek aesthetic units, SMAS, fat compartments, vascularity and innervation"},
  {world:"Head & Neck",title:"Face transplantation",description:"Define VCA and identify source-defined indications and contraindications for face transplantation"},
  {world:"Breast",title:"Breast anatomy and embryology",description:"Breast anatomy, development and clinical relevance."},
  {world:"Breast",title:"Congenital breast deformities",description:"Assessment and reconstruction of congenital breast, nipple and chest-wall abnormalities."},
  {world:"Breast",title:"Breast assessment",description:"Focused history, breast and axillary examination, measurements, aesthetic analysis, asymmetry, investigations, red flags and clinical documentation."},
  {world:"Breast",title:"Breast augmentation",description:"Patient selection, implant choice, incision and pocket planning, complications and revision."},
  {world:"Breast",title:"Mastopexy",description:"Breast ptosis classification, patient assessment, lift patterns, parenchymal support and complications."},
  {world:"Breast",title:"Augmentation-mastopexy",description:"Combined breast volume augmentation and ptosis correction, tissue-based selection, single-stage versus staged surgery and complications."},
  {world:"Breast",title:"Breast reduction",description:"Symptomatic macromastia, functional assessment, resection planning, pedicle selection, NAC safety and complications."},
  {world:"Breast",title:"Gynecomastia",description:"Male chest anatomy, true versus pseudogynecomastia, endocrine and malignancy assessment, classification, liposuction, gland excision, skin excess and complications."},
  {world:"Breast",title:"Breast cancer",description:"Triple assessment, pathology and biomarkers, staging, breast conservation, mastectomy, axillary management, systemic therapy, radiotherapy and oncoplastic planning."},
  {world:"Breast",title:"Oncoplastic techniques",description:"Select patients for oncoplastic breast-conserving surgery using tumour-to-breast ratio, tumour location and breast morphology"},
  {world:"Breast",title:"Autologous reconstruction",description:"Select immediate, delayed-immediate or delayed reconstruction according to radiotherapy, patient factors and oncologic priorities"},
  {world:"Breast",title:"Implant reconstruction",description:"Select suitable patients and optimise smoking, systemic disease and other modifiable risks"},
  {world:"Breast",title:"Secondary reconstruction",description:"Assess revision needs using breast footprint, soft-tissue conus and skin envelope"},
  {world:"Breast",title:"Nipple-areola reconstruction",description:"Select appropriate timing after stable breast mound reconstruction and completion of adjuvant treatment"},
  {world:"Trunk & Lower Extremity",title:"Chest wall reconstruction",description:"Respiratory mechanics, skeletal stability, sternotomy wound classifications, debridement, prosthetic materials, regional flaps, dead space and bronchopleural fistula."},
  {world:"Trunk & Lower Extremity",title:"Abdominal wall reconstruction",description:"Ventral hernia assessment, mesh selection and plane, anterior and posterior component separation, TAR, loss of domain, fistula and donor-site reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Posterior trunk reconstruction",description:"Spinal wound assessment, hardware preservation, debridement, paraspinous and regional flaps, sacral reconstruction, CSF leak and free-flap planning."},
  {world:"Trunk & Lower Extremity",title:"Perineal reconstruction",description:"Perineal defects after tumour resection, APR, Fournier’s gangrene and trauma; pelvic dead space, VRAM, gracilis, ALT, Singapore and posterior thigh flaps."},
  {world:"Trunk & Lower Extremity",title:"Genitourinary reconstruction",description:"Explain GU embryology, sexual differentiation and external genital anatomy"},
  {world:"Trunk & Lower Extremity",title:"Pressure sores",description:"Pressure injury assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Lower extremity reconstruction",description:"Defect assessment and reconstruction."},
  {world:"Trunk & Lower Extremity",title:"Foot ulcers",description:"Differentiate diabetic, neuropathic, arterial, venous, malignant and infective foot ulcers"},
  {world:"Trunk & Lower Extremity",title:"Lymphedema",description:"Explain lymphatic anatomy, physiology and the role of lymphatic transport in tissue-fluid homeostasis"},
  {world:"Hand & Upper Extremity",title:"Hand anatomy and biomechanics",description:"Use precise hand terminology and describe the anatomy of the digits, joints and movements"},
  {world:"Hand & Upper Extremity",title:"Basic hand examination",description:"Structured hand assessment."},
  {world:"Hand & Upper Extremity",title:"Congenital hand anomalies",description:"Explain upper-limb embryology and developmental mechanisms of congenital differences"},
  {world:"Hand & Upper Extremity",title:"Carpal fractures",description:"Describe scaphoid anatomy, vascularity and the mechanism of common fracture patterns"},
  {world:"Hand & Upper Extremity",title:"Carpal instability and dislocations",description:"Classify CID, CIND and combined instability and distinguish predynamic, dynamic and static patterns"},
  {world:"Hand & Upper Extremity",title:"Distal radius fractures",description:"Assess mechanism, patient factors, skin and neurovascular status including median nerve"},
  {world:"Hand & Upper Extremity",title:"Metacarpal and phalangeal fractures",description:"Assess open injury, rotation, shortening, tendon function and neurovascular status in metacarpal and phalangeal fractures"},
  {world:"Hand & Upper Extremity",title:"Fingertip and nail-bed injuries",description:"Assess fingertip injury level, orientation, defect size, exposed structures and neurovascular status"},
  {world:"Hand & Upper Extremity",title:"Flexor tendon injuries",description:"Describe flexor tendon anatomy, pulley system and Verdan zones"},
  {world:"Hand & Upper Extremity",title:"Extensor tendon injuries",description:"Describe extensor compartments, extensor mechanism and tendon zones"},
  {world:"Hand & Upper Extremity",title:"Peripheral nerve reconstruction",description:"Select direct repair or grafting according to tension, nerve function, defect and recipient bed"},
  {world:"Hand & Upper Extremity",title:"Nerve transfers",description:"Explain the biological rationale and indications for motor and sensory nerve transfers"},
  {world:"Hand & Upper Extremity",title:"Brachial plexus",description:"Map roots, trunks, divisions, cords and terminal branches and identify clinically important proximal branches"},
  {world:"Hand & Upper Extremity",title:"Hand and finger amputations",description:"Choose between salvage, replantation and amputation using injury-specific, patient-specific and functional factors"},
  {world:"Hand & Upper Extremity",title:"Replantation",description:"Replantation assessment and principles."},
  {world:"Hand & Upper Extremity",title:"Hand transplantation",description:"Explain the role of hand transplantation and compare it with prosthetic rehabilitation and reconstructive alternatives"},
  {world:"Hand & Upper Extremity",title:"Targeted muscle reinnervation",description:"Explain the rationale of targeted muscle reinnervation and its role in myoelectric prosthetic control and neuroma-related pain"},
  {world:"Hand & Upper Extremity",title:"Hand rehabilitation",description:"Explain the goals and principles of hand rehabilitation and individualised protocols"},
  {world:"Hand & Upper Extremity",title:"Thumb reconstruction",description:"Classify thumb loss by distal, middle and proximal thirds and select a reconstructive pathway"},
  {world:"Hand & Upper Extremity",title:"Soft-tissue coverage of the hand and upper extremity",description:"Describe the functional requirements of dorsal and volar upper-extremity skin"},
  {world:"Hand & Upper Extremity",title:"Dupuytren disease",description:"Explain the natural history, pathological phases and recognised associations of Dupuytren disease"},
  {world:"Hand & Upper Extremity",title:"Compression neuropathies",description:"Nerve compression syndromes."},
  {world:"Hand & Upper Extremity",title:"Tendon transfers",description:"Tendon transfer principles and planning."},
  {world:"Hand & Upper Extremity",title:"Hand infections",description:"Identify patient and injury factors that increase the risk and severity of hand infection"},
  {world:"Hand & Upper Extremity",title:"Benign and malignant masses of the hand",description:"Classify hand masses by tissue of origin, anatomical location and clinical behaviour"},
  {world:"Hand & Upper Extremity",title:"Rheumatoid arthritis of the hand",description:"Explain synovial and tenosynovial inflammation, pannus formation and progressive tissue destruction"},
  {world:"Hand & Upper Extremity",title:"Osteoarthritis of the hand",description:"Explain primary and secondary osteoarthritis and the effects of cartilage loss, abnormal loading and joint instability"},
  {world:"Hand & Upper Extremity",title:"Upper-extremity vascular disorders",description:"Perform a structured vascular history and examination and interpret Allen testing, pulses, capillary refill and Doppler findings"},
  {world:"Aesthetic Surgery",title:"Aesthetic facial anatomy",description:"Describe the layered anatomy of the face and identify the principal neurovascular plane"},
  {world:"Aesthetic Surgery",title:"Facial analysis",description:"Obtain a focused history and clarify patient concerns, expectations and treatment priorities"},
  {world:"Aesthetic Surgery",title:"Skin care",description:"Distinguish intrinsic ageing from extrinsic and ultraviolet-related skin damage"},
  {world:"Aesthetic Surgery",title:"Neurotoxins",description:"Botulinum toxin treatment concepts."},
  {world:"Aesthetic Surgery",title:"Soft-tissue fillers",description:"Injectable filler concepts."},
  {world:"Aesthetic Surgery",title:"Chemical peels",description:"Identify common indications and absolute and relative contraindications for chemical resurfacing"},
  {world:"Aesthetic Surgery",title:"Rhinoplasty",description:"Aesthetic and functional nasal surgery."},
  {world:"Aesthetic Surgery",title:"Secondary rhinoplasty",description:"Study Room pathway covering secondary rhinoplasty assessment and management."},
  {world:"Aesthetic Surgery",title:"Brow Lift",description:"Describe brow elevator and depressor anatomy and their innervation"},
  {world:"Aesthetic Surgery",title:"Blepharoplasty",description:"Periorbital aesthetic surgery."},
  {world:"Aesthetic Surgery",title:"Blepharoptosis",description:"Distinguish true blepharoptosis from pseudoptosis and dermatochalasis"},
  {world:"Aesthetic Surgery",title:"Face Lift",description:"Analyse facial ageing and facial proportions"},
  {world:"Aesthetic Surgery",title:"Neck Lift",description:"Describe layered cervical anatomy, platysma and nerves at risk"},
  {world:"Aesthetic Surgery",title:"Perioral rejuvenation",description:"Describe perioral anatomy, lip landmarks and muscles of expression"},
  {world:"Aesthetic Surgery",title:"Genioplasty",description:"Assess chin projection, vertical height, symmetry, soft-tissue pad and occlusion"},
  {world:"Aesthetic Surgery",title:"Fat grafting",description:"Assess indications and donor/recipient sites"},
  {world:"Aesthetic Surgery",title:"Hair transplantation",description:"Assess hair loss pattern, donor density, scalp characteristics and patient expectations"},
  {world:"Aesthetic Surgery",title:"Otoplasty",description:"Assess prominent ear deformity and identify antihelical, conchal and lobular components"},
  {world:"Aesthetic Surgery",title:"Liposuction",description:"Assess localised fat excess, skin laxity, body contour and patient suitability"},
  {world:"Aesthetic Surgery",title:"Brachioplasty",description:"Describe the superficial, longitudinal and deep fascial systems of the upper arm"},
  {world:"Aesthetic Surgery",title:"Abdominoplasty",description:"Describe abdominal wall fat layers, superficial fascia, rectus sheath, vascular zones, sensory nerves and umbilical blood supply"},
  {world:"Aesthetic Surgery",title:"Medial thigh lift",description:"Describe the superficial fascial system, Colles’ fascia and medial thigh support anatomy"},
  {world:"Aesthetic Surgery",title:"Body contouring after massive weight loss",description:"Assess weight stability, bariatric history, comorbidities, nutritional status and psychological suitability"},
  {world:"Aesthetic Surgery",title:"Buttock augmentation",description:"Describe layered gluteal anatomy, gluteal vessels, nerves and the relationship of piriformis to the greater sciatic foramen"},
  {world:"Aesthetic Surgery",title:"Male aesthetic plastic surgery",description:"Assess male aesthetic goals, medical fitness, blood pressure and sleep apnoea risk"},
  {world:"Aesthetic Surgery",title:"Female aesthetic genital surgery",description:"Describe vulvar anatomy, labial arterial supply and pudendal sensory innervation"},
  {world:"Aesthetic Surgery",title:"Gender affirmation surgery",description:"Perform patient-centred multidisciplinary assessment"},
  {world:"Aesthetic Surgery",title:"Noninvasive body contouring",description:"Distinguish localised subcutaneous adiposity from obesity, visceral fat and skin laxity"},
  {world:"Trauma & Emergency",title:"Initial assessment and resuscitation",description:"Initial trauma assessment and safety."},
  {world:"Trauma & Emergency",title:"Soft-tissue trauma",description:"Classify acute extremity soft-tissue wounds by mechanism, depth, contamination and tissue loss"},
  {world:"Trauma & Emergency",title:"Open fractures and orthoplastic care",description:"Open fracture and soft-tissue reconstruction."},
  {world:"Trauma & Emergency",title:"Mangled extremity and salvage decisions",description:"Limb assessment and salvage decision-making."},
  {world:"Trauma & Emergency",title:"Vascular injury",description:"Traumatic vascular injury."},
  {world:"Trauma & Emergency",title:"Facial soft-tissue trauma",description:"Prioritise airway, haemorrhage control and associated injuries using ATLS principles"},
  {world:"Trauma & Emergency",title:"Nasal and ear trauma",description:"Perform a focused external and internal nasal examination after trauma"},
  {world:"Trauma & Emergency",title:"Eyelid and ocular emergencies",description:"Perform and document a structured visual and ocular examination after trauma"},
  {world:"Trauma & Emergency",title:"Hand trauma",description:"Identify immediate threats to hand viability and function"},
  {world:"Trauma & Emergency",title:"Compartment syndrome",description:"Recognition and urgent management concepts."},
  {world:"Trauma & Emergency",title:"Crush and degloving",description:"Crush and degloving injury topics."},
  {world:"Trauma & Emergency",title:"Tetanus and rabies considerations",description:"Classify wounds by tetanus risk and obtain a reliable immunisation history"}
];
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

export default function KnowledgeSearch({onOpenTopic,onOpenFlashcard}:{onOpenTopic:(world:string,topic:string,action?:'study'|'exam',sectionId?:string)=>void;onOpenFlashcard:(cardId:string)=>void}){
 const [query,setQuery]=useState('');const [world,setWorld]=useState('All');
 const topicResults=useMemo(()=>{if(!query.trim())return topics.filter(t=>world==='All'||t.world===world);const groups=searchGroups(query);return topics.filter(t=>{if(world!=='All'&&t.world!==world)return false;const haystack=normalizeSearchText([t.title,t.world,t.description].join(' '));return groups.every(group=>group.some(term=>haystack.includes(term)))})},[query,world]);
 const indexedResults=useMemo(()=>{if(!query.trim())return[];const groups=searchGroups(query);return lessonSearchIndex.map(entry=>{const searchable=normalizeSearchText([entry.topic,entry.sectionTitle,entry.text,...entry.tags,...entry.sources].join(' '));const score=groups.reduce((total,group)=>total+(group.some(term=>searchable.includes(term))?1:0),0);const phraseBonus=normalizeSearchText(searchable).includes(normalizeSearchText(query))?groups.length:0;return{entry,score,rank:score+phraseBonus}}).filter(hit=>hit.score===groups.length&&(world==='All'||hit.entry.world===world)).sort((a,b)=>b.rank-a.rank||a.entry.sectionTitle.localeCompare(b.entry.sectionTitle)).slice(0,60).map(hit=>hit.entry)},[query,world]);
 const makeSnippet=(entry:LessonSearchEntry)=>{const text=entry.text;const normalized=normalizeSearchText(text);const matches=searchGroups(query).flatMap(group=>group).map(term=>normalized.indexOf(term)).filter(index=>index>=0);const at=matches.length?Math.min(...matches):0;const start=Math.max(0,at-95);const end=Math.min(text.length,start+260);return (start?'…':'')+text.slice(start,end)+(end<text.length?'…':'')};
 const worldList=['All',...new Set(topics.map(t=>t.world))];
 return <div className="page knowledge-page"><section className="knowledge-hero"><div className="eyebrow"><Sparkles size={14}/> MEDICAL KNOWLEDGE ENGINE</div><h1>Search <span>Plastic Surgery</span></h1><p>Search across Study Room lessons, interactive teaching content and the Pearls of Wisdom flashcard library.</p><div className="knowledge-searchbox"><Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search: DIEP flap, nerve injury, burns, rhinoplasty…" autoFocus/><kbd>SEARCH</kbd></div></section>
 <div className="knowledge-filters">{worldList.map(w=><button key={w} className={world===w?'selected':''} onClick={()=>setWorld(w)}>{w}</button>)}</div>
 <section className="knowledge-results-head"><div><div className="eyebrow">TOPIC PATHWAYS</div><h2>{topicResults.length} topics</h2></div><span className="knowledge-status">Curriculum topic index</span></section>
 {topicResults.length===0?<div className="knowledge-empty">No pathway match. Check the topic results below.</div>:(<div className="knowledge-grid">{topicResults.map((t)=>(<article className="knowledge-card" key={t.world+'::'+t.title}><div className="knowledge-card-top"><span>{t.world}</span><BookOpen size={17}/></div><h3>{t.title}</h3><p>{t.description}</p><div className="knowledge-card-actions"><button onClick={()=>onOpenTopic(t.world,t.title,'study')}>Study topic <ArrowUpRight size={16}/></button><button className="knowledge-ai-action" onClick={()=>onOpenTopic(t.world,t.title,'exam')}><Sparkles size={15}/> AI exam</button></div></article>))}</div>)}
 {query.trim()&&<section className="knowledge-source-results"><div className="knowledge-results-head"><div><div className="eyebrow"><FileText size={13}/> FULL-TEXT KNOWLEDGE SEARCH</div><h2>{indexedResults.length} content matches</h2></div><span className="knowledge-status">{lessonSearchIndex.length} indexed records</span></div>
 {indexedResults.length===0&&<div className="knowledge-empty">No lesson section matched all search terms. Try a shorter phrase or a clinical synonym.</div>}
 {indexedResults.map((entry,i)=><article className="knowledge-hit" key={entry.id+'|'+i}><div className="hit-icon"><FileText size={17}/></div><div className="hit-content"><h3>{entry.flashcardQuestion || entry.sectionTitle}</h3><p>{entry.world} · {entry.topic} · {entry.kind === 'flashcard' ? 'Flashcard' : entry.kind.replace(/-/g,' ')}</p><small>{entry.flashcardAnswer ? 'Answer: ' + entry.flashcardAnswer : makeSnippet(entry)}</small>{entry.kind === 'flashcard' && <small className="knowledge-source-meta">{entry.sources.join(' · ')}</small>}</div><div className="knowledge-hit-actions">{entry.kind === 'flashcard' ? <button onClick={()=>onOpenFlashcard(entry.flashcardId!)}>Review card <ArrowUpRight size={15}/></button> : <button onClick={()=>onOpenTopic(entry.world,entry.topic,'study',entry.kind==='interactive-pilot'?undefined:entry.id.split(':').slice(1).join(':'))}>{entry.kind==='interactive-pilot'?'Open lesson':'Open section'} <ArrowUpRight size={15}/></button>}</div></article>)}
 </section>}
 </div>;
}