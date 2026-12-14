import { useCallback, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Check, Crown, RefreshCw, ShieldCheck, Sparkles, ExternalLink, LockKeyhole, Cloud, UserRound } from 'lucide-react';
import { hasActiveProEntitlement, loadPurchaseOptions, purchasePlan, restorePurchases, type PurchaseOption, type PurchasePlan } from '../services/purchases';
import LegalDocuments, { type LegalDocument } from './LegalDocuments';
import { useI18n } from '../i18n';

type Entitlements = {
  plan: 'free' | 'pro'; status: string; source?: string; provider?: string | null;
  productId?: string | null; currentPeriodStart?: string | null; currentPeriodEnd?: string | null;
  billing?: { provider?: string; purchasesEnabled?: boolean };
};

async function readEntitlements(): Promise<Entitlements | null> {
  const response = await fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error('Membership status could not be loaded.');
  return response.json();
}

export default function MembershipStore() {
  const { t } = useI18n();
  const benefits = [1,2,3,4,5,6,7,8].map(index => t('membershipStore.benefit' + index));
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
        <h2>{active ? t('membershipStore.activeTitle') : t('membershipStore.freeTitle')}</h2>
        <p>{active ? t('membershipStore.activeSubtitle') : t('membershipStore.freeSubtitle')}</p>
      </div>
      <div className={'membership-status-pill ' + (active ? 'is-pro' : '')}><span/>{loading ? t('membershipStore.checking') : active ? t('membershipStore.proActive') : t('membershipStore.freeMember')}</div>
    </section>

    <section className="membership-store-value">
      <div className="membership-store-section-head"><div><span className="eyebrow">MEMBERSHIP BENEFITS</span><h3>Built for clinical mastery</h3></div><Sparkles size={19}/></div>
      <div className="membership-benefit-grid">{benefits.map((item,i)=><div key={item}><span><Check size={14}/></span><b>{item}</b></div>)}</div>
    </section>

    {active ? <section className="membership-active-card">
      <div><span className="eyebrow">CURRENT PLAN</span><h3><Crown size={18}/> PLASTQUEST PRO</h3><p>{entitlement?.status === 'cancelled' ? t('membershipStore.cancelled') : t('membershipStore.activeAccess')}{date ? ' Access through ' + date + '.' : ''}</p><small>Verified account entitlement · {entitlement?.provider || 'Membership'}</small></div>
      <button type="button" onClick={manage}><ExternalLink size={15}/> Manage subscription</button>
    </section> : <section className="membership-plans-section">
      <div className="membership-store-section-head"><div><span className="eyebrow">CHOOSE YOUR PLAN</span><h3>Unlock PLASTQUEST PRO</h3><p>Secure billing and localized prices are provided by the App Store.</p></div></div>
      <div className="membership-store-plans">
        {(['yearly','monthly'] as PurchasePlan[]).map(plan => {
          const option = optionFor(plan);
          return <article className={'membership-store-plan ' + (plan === 'yearly' ? 'featured' : '')} key={plan}>
            {plan === 'yearly' && <span className="membership-plan-ribbon">BEST VALUE</span>}
            <span className="membership-plan-period">{plan === 'yearly' ? t('membershipStore.annual') : t('membershipStore.monthly')}</span>
            <h4>{option?.title || (plan === 'yearly' ? t('membershipStore.annualPlan') : t('membershipStore.monthlyPlan'))}</h4>
            <strong>{option?.price || (loading ? t('membershipStore.loadingPrice') : t('membershipStore.priceUnavailable'))}</strong>
            <small>{option ? (plan === 'yearly' ? t('membershipStore.annualBilling') : t('membershipStore.monthlyBilling')) : t('membershipStore.productMissing')}</small>
            <button type="button" disabled={!nativeIOS || !available || !option || !!busy || loading} onClick={() => void buy(plan)}>{busy === plan ? t('membershipStore.connecting') : t('membershipStore.continueStore')}</button>
          </article>;
        })}
      </div>
      {!nativeIOS && <p className="membership-store-notice"><LockKeyhole size={15}/> In-app purchases will be available in the native iOS app. Your web account will share the same verified membership.</p>}
      {nativeIOS && reason === 'products_not_configured' && <p className="membership-store-notice">RevenueCat is reachable, but one or more subscription products are not present in the current offering.</p>}
      {nativeIOS && reason === 'missing_api_key' && <p className="membership-store-notice">The public iOS RevenueCat SDK key has not been configured in this app build.</p>}
    </section>}

    <section className="membership-store-actions">
      <button type="button" onClick={() => void restore()} disabled={!nativeIOS || !!busy}><RefreshCw size={15}/> {busy === 'restore' ? t('membershipStore.restoring') : t('membershipStore.restore')}</button>
      {active && <button type="button" onClick={manage}><ExternalLink size={15}/> Manage subscription</button>}
      <button type="button" onClick={() => void refresh()} disabled={loading}><RefreshCw size={15}/> Refresh membership</button>
    </section>
    {message && <p className={'membership-store-message ' + (error ? 'error' : 'success')} role="status">{message}</p>}

    <section className="membership-store-trust"><ShieldCheck size={17}/><span>Secure App Store billing · Account-linked access · Restore across devices</span></section>
    <section className="account-card account-roadmap"><div className="eyebrow">MEMBER EXPERIENCE</div><h2>Cloud progress v1</h2><div className="account-roadmap-item"><ShieldCheck size={18}/><div><b>Authentication & session protection</b><small>Better Auth session required for cloud endpoints</small></div></div><div className="account-roadmap-item"><Cloud size={18}/><div><b>Versioned snapshots</b><small>Snapshot idempotency · account-scoped D1 storage · merge-on-sync</small></div></div><div className="account-roadmap-item"><UserRound size={18}/><div><b>Membership tiers</b><small>Entitlements and payment integration remain future work</small></div></div><p className="account-message">Cloud snapshots are backups of the current client progression model. Server-authoritative XP event validation will be a later hardening step.</p></section>
    <section className="membership-store-legal account-card"><div className="eyebrow">LEGAL &amp; SAFETY</div><h3>Policies and notices</h3><div className="membership-store-legal-links"><button type="button" onClick={() => setLegal('privacy')}><ShieldCheck size={15}/> Privacy Policy</button><button type="button" onClick={() => setLegal('terms')}><LockKeyhole size={15}/> Terms of Use</button><button type="button" onClick={() => setLegal('medical')}><ShieldCheck size={15}/> Medical Disclaimer</button></div></section>
    <LegalDocuments open={legal} onClose={() => setLegal(null)}/>
  </div>;
}
