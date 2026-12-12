import { useCallback, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Check, Crown, RefreshCw, ShieldCheck, Sparkles, ExternalLink, LockKeyhole } from 'lucide-react';
import { useI18n } from '../i18n';
import { hasActiveProEntitlement, loadPurchaseOptions, purchasePlan, restorePurchases, type PurchaseOption, type PurchasePlan } from '../services/purchases';
import LegalDocuments, { type LegalDocument } from './LegalDocuments';

type Entitlements = {
  plan: 'free' | 'pro'; status: string; source?: string; provider?: string | null;
  productId?: string | null; currentPeriodStart?: string | null; currentPeriodEnd?: string | null;
  billing?: { provider?: string; purchasesEnabled?: boolean };
};
type Props = { onOpenPaywall: () => void };

const benefits = [
  'Full AI Oral Exam practice allowance',
  'Expanded AI Clinical Tutor access',
  'Advanced clinical evaluation and feedback',
  'Performance insights and targeted revision',
  'Priority access to new learning experiences',
];

async function readEntitlements(): Promise<Entitlements | null> {
  const response = await fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error('Membership status could not be loaded.');
  return response.json();
}

export default function MembershipStore({ onOpenPaywall }: Props) {
  const { t } = useI18n();
  const [entitlement, setEntitlement] = useState<Entitlements | null>(null);
  const [options, setOptions] = useState<PurchaseOption[]>([]);
  const [available, setAvailable] = useState(false);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<PurchasePlan | 'restore' | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [legal, setLegal] = useState<LegalDocument | null>(null);
  const nativeIOS = Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios';

  const refresh = useCallback(async () => {
    const result = await readEntitlements();
    setEntitlement(result);
    return result;
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      readEntitlements().catch(() => null),
      fetch('/api/auth/get-session', { credentials: 'include', cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null),
    ]).then(async ([current, session]) => {
      if (!active) return;
      setEntitlement(current);
      const userId = session?.user?.id || session?.data?.user?.id;
      if (!userId) { setReason('authentication_required'); return; }
      const result = await loadPurchaseOptions(userId);
      if (!active) return;
      setAvailable(result.available);
      setReason(result.reason || '');
      setOptions(result.options || []);
    }).catch(e => { if (active) setReason(e instanceof Error ? e.message : 'purchases_unavailable'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const waitForVerifiedEntitlement = async () => {
    for (let attempt = 0; attempt < 6; attempt++) {
      const current = await refresh().catch(() => null);
      if (current?.plan === 'pro') return true;
      if (attempt < 5) await new Promise(resolve => window.setTimeout(resolve, 2000));
    }
    return false;
  };

  const buy = async (plan: PurchasePlan) => {
    setBusy(plan); setMessage(''); setError(false);
    try {
      const sessionResponse = await fetch('/api/auth/get-session', { credentials: 'include', cache: 'no-store' });
      const session = sessionResponse.ok ? await sessionResponse.json() : null;
      const userId = session?.user?.id || session?.data?.user?.id;
      if (!userId) throw new Error('Sign in to your PLASTQUEST account before purchasing.');
      const result = await purchasePlan(userId, plan);
      if (!hasActiveProEntitlement(result.customerInfo)) throw new Error('The App Store transaction completed, but the PRO entitlement was not returned by RevenueCat. Please contact support before trying again.');
      const verified = await waitForVerifiedEntitlement();
      setMessage(verified ? 'Your PRO membership is active and verified.' : 'Purchase received. Secure account verification is still processing; your access will update automatically. You can refresh this page shortly.');
    } catch (e) {
      setError(true); setMessage(e instanceof Error ? e.message : 'Purchase could not be completed.');
    } finally { setBusy(null); }
  };

  const restore = async () => {
    setBusy('restore'); setMessage(''); setError(false);
    try {
      const sessionResponse = await fetch('/api/auth/get-session', { credentials: 'include', cache: 'no-store' });
      const session = sessionResponse.ok ? await sessionResponse.json() : null;
      const userId = session?.user?.id || session?.data?.user?.id;
      if (!userId) throw new Error('Sign in before restoring purchases.');
      const result = await restorePurchases(userId);
      const restored = hasActiveProEntitlement(result.customerInfo);
      const verified = restored && await waitForVerifiedEntitlement();
      setMessage(verified ? 'Your existing PRO purchase has been restored.' : 'Restore completed. No active PRO entitlement was verified for this account.');
    } catch (e) { setError(true); setMessage(e instanceof Error ? e.message : 'Purchases could not be restored.'); }
    finally { setBusy(null); }
  };

  const manage = () => {
    window.open('https://apps.apple.com/account/subscriptions', '_blank', 'noopener,noreferrer');
  };

  const optionFor = (plan: PurchasePlan) => options.find(option => option.plan === plan);
  const active = entitlement?.plan === 'pro';
  const date = entitlement?.currentPeriodEnd ? new Date(entitlement.currentPeriodEnd).toLocaleDateString() : null;

  return <div className="membership-store">
    <section className="membership-store-hero">
      <div className="membership-store-orb"><Crown size={27}/></div>
      <div className="membership-store-copy">
        <span className="membership-store-kicker">PLASTQUEST MEMBERSHIP</span>
        <h2>{active ? 'Your Pro journey is unlocked.' : 'Train beyond the textbook.'}</h2>
        <p>{active ? 'Your membership and learning access are linked to this account.' : 'A complete visual learning and board-preparation environment for plastic surgeons.'}</p>
      </div>
      <div className={'membership-status-pill ' + (active ? 'is-pro' : '')}><span/>{loading ? 'Checking status' : active ? 'PRO ACTIVE' : 'FREE MEMBERSHIP'}</div>
    </section>

    <section className="membership-store-value">
      <div className="membership-store-section-head"><div><span className="eyebrow">MEMBERSHIP BENEFITS</span><h3>Built for clinical mastery</h3></div><Sparkles size={19}/></div>
      <div className="membership-benefit-grid">{benefits.map((item,i)=><div key={item}><span><Check size={14}/></span><b>{item}</b></div>)}</div>
    </section>

    {active ? <section className="membership-active-card">
      <div><span className="eyebrow">CURRENT PLAN</span><h3><Crown size={18}/> PLASTQUEST PRO</h3><p>{entitlement?.status === 'cancelled' ? 'Your subscription is set not to renew.' : 'All Pro features are available on this account.'}{date ? ' Access through ' + date + '.' : ''}</p><small>Verified account entitlement · {entitlement?.provider || 'Membership'}</small></div>
      <button type="button" onClick={manage}><ExternalLink size={15}/> Manage subscription</button>
    </section> : <section className="membership-plans-section">
      <div className="membership-store-section-head"><div><span className="eyebrow">CHOOSE YOUR PLAN</span><h3>Unlock PLASTQUEST PRO</h3><p>Secure billing and localized prices are provided by the App Store.</p></div></div>
      <div className="membership-store-plans">
        {(['yearly','monthly'] as PurchasePlan[]).map(plan => {
          const option = optionFor(plan);
          return <article className={'membership-store-plan ' + (plan === 'yearly' ? 'featured' : '')} key={plan}>
            {plan === 'yearly' && <span className="membership-plan-ribbon">BEST VALUE</span>}
            <span className="membership-plan-period">{plan === 'yearly' ? 'ANNUAL' : 'MONTHLY'}</span>
            <h4>{option?.title || (plan === 'yearly' ? 'Annual Pro' : 'Monthly Pro')}</h4>
            <strong>{option?.price || (loading ? 'Loading price…' : 'Price unavailable')}</strong>
            <small>{option ? (plan === 'yearly' ? 'Billed once per year. The full renewal price is shown above.' : 'Billed monthly. Renews automatically until cancelled.') : 'This plan becomes available when its App Store product is configured.'}</small>
            <button type="button" disabled={!nativeIOS || !available || !option || !!busy || loading} onClick={() => void buy(plan)}>{busy === plan ? 'Connecting to App Store…' : 'Continue with App Store'}</button>
          </article>;
        })}
      </div>
      {!nativeIOS && <p className="membership-store-notice"><LockKeyhole size={15}/> In-app purchases will be available in the native iOS app. Your web account will share the same verified membership.</p>}
      {nativeIOS && reason === 'products_not_configured' && <p className="membership-store-notice">RevenueCat is reachable, but one or more subscription products are not present in the current offering.</p>}
      {nativeIOS && reason === 'missing_api_key' && <p className="membership-store-notice">The public iOS RevenueCat SDK key has not been configured in this app build.</p>}
    </section>}

    <section className="membership-store-actions">
      <button type="button" onClick={() => void restore()} disabled={!nativeIOS || !!busy}><RefreshCw size={15}/> {busy === 'restore' ? 'Restoring…' : 'Restore Purchases'}</button>
      {active && <button type="button" onClick={manage}><ExternalLink size={15}/> Manage subscription</button>}
      <button type="button" onClick={() => void refresh()} disabled={loading}><RefreshCw size={15}/> Refresh membership</button>
    </section>
    {message && <p className={'membership-store-message ' + (error ? 'error' : 'success')} role="status">{message}</p>}

    <section className="membership-store-trust"><ShieldCheck size={17}/><span>Secure App Store billing · Account-linked access · Restore across devices</span></section>
    <div className="membership-store-legal"><button type="button" onClick={() => setLegal('terms')}>Terms of Use</button><button type="button" onClick={() => setLegal('privacy')}>Privacy Policy</button><button type="button" onClick={() => setLegal('medical')}>Medical Disclaimer</button></div>
    <LegalDocuments open={legal} onClose={() => setLegal(null)}/>
  </div>;
}
