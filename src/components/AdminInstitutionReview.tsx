import {useCallback,useEffect,useState} from "react";
import {Building2,Check,Clock,RefreshCw,ShieldCheck,X} from "lucide-react";

type Suggestion={id:string;suggestedBy:string;suggestedByName:string|null;type:string;countryName:string|null;name:string;status:string;createdAt:string};
export default function AdminInstitutionReview(){
 const [suggestions,setSuggestions]=useState<Suggestion[]>([]);
 const [filter,setFilter]=useState<"pending"|"all">("pending");
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState("");
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try{const response=await fetch("/api/admin/institutions/suggestions?status="+filter,{credentials:"include",cache:"no-store"});const payload=await response.json();if(!response.ok)throw new Error(payload.error||"Institution suggestions could not be loaded");setSuggestions(payload.suggestions||[]);}
  catch(e){setError(e instanceof Error?e.message:"Could not load institution suggestions");}
  finally{setLoading(false);}
 },[filter]);
 useEffect(()=>{void load()},[load]);
 const review=async(item:Suggestion,action:"approve"|"reject")=>{
  setBusy(item.id);setError("");setNotice("");
  try{const response=await fetch("/api/admin/institutions/suggestions",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({id:item.id,action})});const payload=await response.json();if(!response.ok)throw new Error(payload.error||"Review action failed");setNotice(action==="approve"?"Institution approved and added to the verified directory.":"Suggestion rejected.");await load();}
  catch(e){setError(e instanceof Error?e.message:"Review action failed");}
  finally{setBusy("");}
 };
 return <section className="admin-institution-review">
  <div className="section-heading"><div><div className="eyebrow"><Building2 size={14}/> DIRECTORY QUALITY CONTROL</div><h2>Institution suggestions</h2><p>Review member-submitted hospitals, universities and clinics before they appear in search.</p></div><button type="button" className="secondary-action" onClick={()=>void load()} disabled={loading}><RefreshCw size={14}/> Refresh</button></div>
  <div className="profile-subtabs" role="tablist" aria-label="Institution suggestion filter"><button type="button" role="tab" aria-selected={filter==="pending"} className={filter==="pending"?"active":""} onClick={()=>setFilter("pending")}>Pending review</button><button type="button" role="tab" aria-selected={filter==="all"} className={filter==="all"?"active":""} onClick={()=>setFilter("all")}>All suggestions</button></div>
  {error&&<div className="exam-empty" role="alert">{error}</div>}{notice&&<div className="decision-note" role="status">{notice}</div>}
  {loading?<div className="exam-empty">Loading institution suggestions…</div>:suggestions.length===0?<div className="exam-empty"><ShieldCheck size={22}/><b>No suggestions awaiting review.</b><p>New member suggestions will appear here.</p></div>:<div className="admin-institution-list">{suggestions.map(item=><article className="admin-institution-card" key={item.id}><div className="admin-institution-icon"><Building2 size={19}/></div><div className="admin-institution-copy"><b>{item.name}</b><span>{item.type} {item.countryName?"· "+item.countryName:""}</span><small>Suggested by {item.suggestedByName||"PLASTQUEST member"} · {new Date(item.createdAt).toLocaleDateString()}</small><small className={"admin-institution-status "+item.status}>{item.status==="pending"?"Awaiting review":item.status}</small></div>{item.status==="pending"&&<div className="admin-institution-actions"><button type="button" className="admin-institution-approve" disabled={!!busy} onClick={()=>void review(item,"approve")}><Check size={14}/> Approve</button><button type="button" className="admin-institution-reject" disabled={!!busy} onClick={()=>void review(item,"reject")}><X size={14}/> Reject</button></div>}</article>)}</div>}
 </section>;
}
