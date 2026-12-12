import { useEffect, useState } from 'react';
import { Crown, ShieldCheck } from 'lucide-react';

type Payload = { plan?: string; status?: string; currentPeriodEnd?: string | null };

export default function MembershipStatusBadge() {
  const [status, setStatus] = useState<Payload | null>(null);
  useEffect(() => {
    let active = true;
    fetch('/api/entitlements', { credentials: 'include', cache: 'no-store' })
      .then(async response => response.ok ? await response.json() as Payload : null)
      .then(payload => { if (active) setStatus(payload); })
      .catch(() => { if (active) setStatus(null); });
    return () => { active = false; };
  }, []);
  const isPro = status?.plan === 'pro';
  const until = status?.currentPeriodEnd ? new Date(status.currentPeriodEnd).toLocaleDateString() : null;
  return <span className={'profile-membership-status ' + (isPro ? 'pro' : 'free')} aria-label={isPro ? 'PLASTQUEST Pro membership active' : 'PLASTQUEST Free membership'}>
    {isPro ? <Crown size={12}/> : <ShieldCheck size={12}/>}
    <b>{isPro ? 'PRO ACTIVE' : status ? 'FREE PLAN' : 'MEMBERSHIP'}</b>
    {isPro && until && <small>· until {until}</small>}
  </span>;
}
