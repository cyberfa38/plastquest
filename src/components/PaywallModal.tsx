import { useEffect, useRef, useState } from 'react';
import { Check, Lock, RotateCcw, Sparkles, X, ShieldCheck, FileText, Stethoscope } from 'lucide-react';
import { useI18n } from '../i18n';
import LegalDocuments, { type LegalDocument } from './LegalDocuments';
import { hasActiveProEntitlement, loadPurchaseOptions, purchasePlan, restorePurchases, type PurchasesAvailability, type PurchaseOption, type PurchasePlan } from '../services/purchases';

type Props = { open: boolean; onClose: () => void };
type Entitlements = { plan: 'free' | 'pro'; features?: Record<string, { limit: number; used: number; reserved: number; remaining: number }>; featurePeriods?: Record<string, 'weekly' | 'daily'> };
const benefitKeys = ['paywall.benefit.oral','paywall.benefit.voice','paywall.benefit.tts','paywall.benefit.evaluator','paywall.benefit.tutor','paywall.benefit.scorecard','paywall.benefit.review'];

async function readSessionUserId(): Promise<string | null> {
  const response = await fetch('/api/auth/get-session', { credentials: 'include', cache: 'no-store' });
  if (!response.ok) return null;
  const data = await response.json();
  return data?.user?.id || data?.data?.user?.id || null;
}

export default function PaywallModal({ open, onClose }: Props) {
  const [entitlements, setEntitlements] = useState<Entitlements | null>(null);
  const [loading, setLoading] = useState(false);
  const [availability, setAvailability] = useState<PurchasesAvailability | null>(null);
  const [options, setOptions] = useState<PurchaseOption[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [purchaseBusy, setPurchaseBusy] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState('');
  const [purchaseError, setPurchaseError] = useState(false);
  const [voiceUsage, setVoiceUsage] = useState<{remaining:number;limit:number}|null>(null);
  const [legalDocument, setLegalDocument] = useState<LegalDocument | null>(null);
  const modalRef = useRef<HTMLElement>(null);
  const legalDialogOpenRef = useRef(false);
  legalDialogOpenRef.current = legalDocument !== null;
  const { t } = useI18n();

  const refreshEntitlements = async () => {
    const response = await fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' });
    if (response.ok) setEntitlements(await response.json());
  };

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    setPurchaseMessage('');
    fetch('/api/audio/transcription-usage', {credentials:'include',cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{if(data&&typeof data.remaining==='number')setVoiceUsage(data)}).catch(()=>{});
    (async () => {
      try {
        const [sessionId] = await Promise.all([readSessionUserId(), refreshEntitlements().catch(() => undefined)]);
        if (!active) return;
        setUserId(sessionId);
        if (sessionId) {
          const result = await loadPurchaseOptions(sessionId);
          if (!active) return;
          setAvailability(result);
          setOptions(result.options || []);
        } else {
          setAvailability({ available: false, platform: 'web', reason: 'authentication_required' });
          setOptions([]);
        }
      } catch (error) {
        if (active) {
          setAvailability({ available: false, platform: 'web', reason: error instanceof Error ? error.message : 'purchases_unavailable' });
          setOptions([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = modalRef.current;
    const focusable = () => dialog?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])') ?? [];
    const initial = focusable()[0];
    initial?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (legalDialogOpenRef.current) return;
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const nodes = Array.from(focusable()).filter(node => node.getAttribute('aria-hidden') !== 'true');
      if (!nodes.length) { event.preventDefault(); return; }
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const optionFor = (plan: PurchasePlan) => options.find(option => option.plan === plan);
  const runPurchase = async (plan: PurchasePlan) => {
    if (!userId) { setPurchaseError(true); setPurchaseMessage('Sign in before purchasing PLASTQUEST Pro.'); return; }
    setPurchaseBusy(true); setPurchaseError(false); setPurchaseMessage('');
    try {
      const result = await purchasePlan(userId, plan);
      if (!hasActiveProEntitlement(result.customerInfo)) throw new Error('The App Store transaction completed, but RevenueCat did not return an active Pro entitlement. Please contact support before trying again.');
      setPurchaseMessage('Purchase received. Verifying your account entitlement…');
      let verified = false;
      for (let attempt = 0; attempt < 6; attempt++) {
        await refreshEntitlements().catch(() => undefined);
        const response = await fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' }).catch(() => null);
        if (response?.ok) {
          const current = await response.json().catch(() => null);
          if (current?.plan === 'pro') { verified = true; break; }
        }
        if (attempt < 5) await new Promise(resolve => window.setTimeout(resolve, 2000));
      }
      setPurchaseMessage(verified ? 'Your Pro membership is active and verified.' : 'Purchase received. Secure account verification is still processing. Refresh your membership status shortly.');
    } catch (error) {
      setPurchaseError(true);
      setPurchaseMessage(error instanceof Error ? error.message : 'Purchase could not be completed.');
    } finally { setPurchaseBusy(false); }
  };
  const runRestore = async () => {
    if (!userId) { setPurchaseError(true); setPurchaseMessage('Sign in before restoring purchases.'); return; }
    setPurchaseBusy(true); setPurchaseError(false); setPurchaseMessage('');
    try {
      const result = await restorePurchases(userId);
      const restored = hasActiveProEntitlement(result.customerInfo);
      let verified = false;
      if (restored) {
        for (let attempt = 0; attempt < 6; attempt++) {
          await refreshEntitlements().catch(() => undefined);
          const response = await fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' }).catch(() => null);
          if (response?.ok && (await response.json().catch(() => null))?.plan === 'pro') { verified = true; break; }
          if (attempt < 5) await new Promise(resolve => window.setTimeout(resolve, 2000));
        }
      }
      setPurchaseMessage(verified ? 'Your existing Pro purchase has been restored.' : 'Restore completed. No active Pro entitlement was verified for this account.');
    } catch (error) {
      setPurchaseError(true);
      setPurchaseMessage(error instanceof Error ? error.message : 'Purchases could not be restored.');
    } finally { setPurchaseBusy(false); }
  };

  const planCard = (plan: PurchasePlan, label: string, title: string) => {
    const option = optionFor(plan);
    return <article className={'paywall-plan' + (plan === 'yearly' ? ' paywall-plan-featured' : '')} key={plan}>
      <span className="paywall-plan-period">{label}</span>
      <strong>{option?.title || title}</strong>
      <b>{option?.price || t('paywall.comingSoon')}</b>
      <small>{option ? 'Store-provided price. Subscription terms are shown by Apple before confirmation.' : 'Configure the RevenueCat product ID and current offering to enable this plan.'}</small>
      <button type="button" className="paywall-plan-action lesson-primary-action" disabled={!option || !availability?.available || purchaseBusy} onClick={() => runPurchase(plan)}>
        {purchaseBusy ? 'Please wait…' : option ? 'Continue to App Store' : 'Not configured'}
      </button>
    </article>;
  };

  return <>
    <div className="paywall-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={modalRef} tabIndex={-1} className="paywall-modal" role="dialog" aria-modal="true" aria-labelledby="paywall-title">
        <header className="paywall-header"><div><span className="paywall-kicker"><Sparkles size={14}/> PLASTQUEST PRO</span><h2 id="paywall-title">{t('paywall.title')}</h2><p>{t('paywall.subtitle')}</p></div><button className="paywall-close" onClick={onClose} aria-label="Close"><X size={18}/></button></header>
        <div className="paywall-current-plan">{loading ? 'Loading current plan…' : entitlements ? <>Current plan: <b>{entitlements.plan.toUpperCase()}</b></> : 'Sign in to view your current plan and quota usage'}</div>
        {entitlements?.features && <section className="paywall-quota-grid" aria-label="AI quotas">{[{key:'ai_oral_exam',label:'AI Oral Exam'},{key:'ai_evaluator',label:'AI Evaluator'},{key:'ai_tutor',label:'AI Tutor'}].map(item => { const q = entitlements.features?.[item.key]; return q ? <div key={item.key}><b>{item.label}</b>{entitlements.plan==='pro'?<><strong>Unlimited</strong><small>Included with Pro</small></>:<><strong>{q.remaining} / {q.limit}</strong><small>remaining {entitlements.featurePeriods?.[item.key]==='weekly'?'this week':'today'}</small></>}</div> : null; })}<div key="ai_voice_dictation"><b>AI Voice Dictation</b>{entitlements.plan==='pro'?<><strong>Unlimited</strong><small>Included with Pro</small></>:<><strong>{voiceUsage?.remaining ?? '—'} / {voiceUsage?.limit ?? 5}</strong><small>remaining this week</small></>}</div><div key="cloud_tts"><b>Cloud Text-to-Speech</b>{entitlements.plan==='pro'?<><strong>Unlimited</strong><small>Included with Pro</small></>:<><strong>Limited</strong><small>Included with Free</small></>}</div></section>}
        <div className="paywall-plans">{planCard('monthly', t('paywall.monthly'), 'Monthly plan')}{planCard('yearly', t('paywall.yearly') + ' · BEST VALUE', 'Annual plan')}</div>
        {!userId && <p className="paywall-billing-note">Sign in to your PLASTQUEST account to link purchases to your entitlement.</p>}
        {availability?.platform === 'ios' && availability.reason === 'products_not_configured' && <p className="paywall-billing-note">RevenueCat is connected, but the current offering or product IDs are not configured yet.</p>}
        {availability?.platform === 'web' && <p className="paywall-billing-note">Purchases are available in the native iOS app. Browser mode is a safe, non-purchasing fallback.</p>}
        {purchaseMessage && <p className={'paywall-purchase-message ' + (purchaseError ? 'error' : 'success')} role="status">{purchaseMessage}</p>}
        <section className="paywall-benefits"><h3>{t('paywall.benefits')}</h3><ul>{benefitKeys.map(key => <li key={key}><Check size={15}/><span>{t(key)}</span></li>)}</ul></section>
        <div className="paywall-disclaimer"><b>{t('paywall.medicalDisclaimer')}</b><p>PLASTQUEST is an educational and exam-preparation tool. Its content is not medical advice and must not replace clinical judgement, local protocols, specialist supervision, or decisions made for individual patients.</p></div>
        <button type="button" className="paywall-restore" disabled={!availability?.available || !userId || purchaseBusy} onClick={runRestore}><RotateCcw size={15}/> {t('paywall.restore')} {!availability?.available && <Lock size={13}/>}</button>
        <p className="paywall-billing-note">{availability?.available ? 'Restores eligible App Store transactions for this signed-in account.' : t('paywall.restorePending')}</p>
        <div className="paywall-legal-links"><button type="button" onClick={() => setLegalDocument('privacy')}><ShieldCheck size={14}/> Privacy Policy</button><button type="button" onClick={() => setLegalDocument('terms')}><FileText size={14}/> Terms of Use</button><button type="button" onClick={() => setLegalDocument('medical')}><Stethoscope size={14}/> Medical Disclaimer</button></div>
        <button className="ai-oral-start lesson-primary-action paywall-dismiss" onClick={onClose}>{t('paywall.continueFree')}</button>
      </section>
    </div>
    <LegalDocuments open={legalDocument} onClose={() => setLegalDocument(null)}/>
  </>;
}
