import {useEffect,useState} from 'react';
import {Check,Lock,RotateCcw,Sparkles,X} from 'lucide-react';
import { useI18n } from '../i18n';
type Props={open:boolean;onClose:()=>void};
type Entitlements={plan:'free'|'pro';features?:Record<string,{limit:number;used:number;reserved:number;remaining:number}>};
const benefits=['Higher daily AI Oral Exam allowance (80 responses)','Higher daily AI Evaluator allowance (30 evaluations)','Higher daily AI Tutor allowance (100 requests)','Detailed five-domain examiner scorecard','Critical omissions and question-by-question review'];
export default function PaywallModal({open,onClose}:Props){
 const [entitlements,setEntitlements]=useState<Entitlements|null>(null);const [loading,setLoading]=useState(false);const {t}=useI18n();
 useEffect(()=>{if(!open)return;let active=true;setLoading(true);fetch('/api/entitlements',{credentials:'include'}).then(async r=>r.ok?await r.json():null).then(d=>{if(active)setEntitlements(d)}).catch(()=>{if(active)setEntitlements(null)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[open]);
 if(!open)return null;
 return <div className="paywall-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
  <section className="paywall-modal" role="dialog" aria-modal="true" aria-labelledby="paywall-title">
   <header className="paywall-header"><div><span className="paywall-kicker"><Sparkles size={14}/> PLASTQUEST PRO</span><h2 id="paywall-title">{t('paywall.title')}</h2><p>{t('paywall.subtitle')}</p></div><button className="paywall-close" onClick={onClose} aria-label="Close"><X size={18}/></button></header>
   <div className="paywall-current-plan">{loading?'Loading current plan…':entitlements?<>Current plan: <b>{entitlements.plan.toUpperCase()}</b></>:'Sign in to view your current plan and quota usage'}</div>
   {entitlements?.features&&<section className="paywall-quota-grid" aria-label="Daily AI quotas">{[{key:'ai_oral_exam',label:'AI Oral Exam'},{key:'ai_evaluator',label:'AI Evaluator'},{key:'ai_tutor',label:'AI Tutor'}].map(item=>{const q=entitlements.features?.[item.key];return q?<div key={item.key}><b>{item.label}</b><strong>{q.remaining} / {q.limit}</strong><small>remaining today</small></div>:null})}</section>}
   <div className="paywall-plans">
    <article className="paywall-plan"><span className="paywall-plan-period">{t('paywall.monthly')}</span><strong>Monthly plan</strong><b>{t('paywall.comingSoon')}</b><small>Purchase will be enabled after App Store billing integration.</small></article>
    <article className="paywall-plan paywall-plan-featured"><span className="paywall-plan-period">{t('paywall.yearly')} · BEST VALUE</span><strong>Annual plan</strong><b>{t('paywall.comingSoon')}</b><small>Pricing and purchase availability will appear after StoreKit configuration.</small></article>
   </div>
   <section className="paywall-benefits"><h3>{t('paywall.benefits')}</h3><ul>{benefits.map(item=><li key={item}><Check size={15}/><span>{item}</span></li>)}</ul></section>
   <div className="paywall-disclaimer"><b>{t('paywall.medicalDisclaimer')}</b><p>PLASTQUEST is an educational and exam-preparation tool. Its content is not medical advice and must not replace clinical judgement, local protocols, specialist supervision, or decisions made for individual patients.</p></div>
   <button className="paywall-restore" disabled title="Restore Purchases will be enabled with App Store receipt verification in Phase 5"><RotateCcw size={15}/> {t('paywall.restore')} <Lock size={13}/></button>
   <p className="paywall-billing-note">{t('paywall.restorePending')} Subscriptions are not active yet; App Store purchase verification is planned for Phase 5.</p>
   <button className="ai-oral-start lesson-primary-action paywall-dismiss" onClick={onClose}>{t('paywall.continueFree')}</button>
  </section>
 </div>;
}
