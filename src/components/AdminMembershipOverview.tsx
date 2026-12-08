import { useCallback, useEffect, useState } from 'react';
import { CreditCard, Crown, RefreshCw, Users, Zap, AlertTriangle } from 'lucide-react';

type MembershipOverviewPayload = {
  generatedAt: string;
  today: string;
  members: { total: number; free: number; pro: number };
  entitlements: Array<{ status: string; count: number }>;
  sources: Array<{ source: string; count: number }>;
  aiUsage: Array<{ feature: string; users: number; used: number; reserved: number }>;
  subscriptionEvents: { last7Days: number; unprocessed: number; latestReceivedAt: string | null; byType: Array<{ event_type: string; count: number }> };
  issues: { proNotEntitled: number; expiredProPeriods: number };
  billing: { providerConfigured: boolean };
};

const numberFormat = new Intl.NumberFormat();
const featureNames: Record<string, string> = {
  ai_oral_exam: 'AI Oral Exam',
  ai_evaluator: 'AI Evaluator',
  ai_tutor: 'AI Mentor'
};
const dateFormat = (value: string | null) => value ? new Date(value.endsWith('Z') ? value : value + 'Z').toLocaleString() : '—';

export default function AdminMembershipOverview() {
  const [data, setData] = useState<MembershipOverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/membership-overview', { credentials: 'include', cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Membership overview could not be loaded.');
      setData(payload as MembershipOverviewPayload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Membership overview could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  if (loading && !data) return <div className="exam-empty">Loading membership overview…</div>;
  if (error && !data) return <div className="exam-empty" role="alert">{error}<button type="button" onClick={() => void load()}>Retry</button></div>;
  if (!data) return null;

  return <div className="page translation-metrics-page">
    <section className="curriculum-intro">
      <div className="eyebrow"><Users size={14}/> ADMIN CENTER · MEMBERSHIP</div>
      <h1>User & Membership Overview</h1>
      <p>Aggregate account, entitlement, subscription and daily AI quota statistics. No learner names, email addresses, account IDs or personal activity records are displayed.</p>
    </section>
    {error && <div className="exam-empty" role="alert">{error}</div>}
    <div className="section-heading">
      <div><div className="eyebrow">ACCOUNT DISTRIBUTION</div><h2>Membership snapshot</h2></div>
      <button type="button" onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> {loading ? 'Refreshing…' : 'Refresh'}</button>
    </div>
    <section className="stats-grid translation-metrics-stats">
      <div className="stat-card"><div className="stat-label"><Users size={13}/> TOTAL MEMBERS</div><div className="stat-value">{numberFormat.format(data.members.total)}</div><small>Registered accounts</small></div>
      <div className="stat-card"><div className="stat-label"><Users size={13}/> FREE</div><div className="stat-value">{numberFormat.format(data.members.free)}</div><small>{data.members.total ? Math.round(data.members.free / data.members.total * 100) : 0}% of members</small></div>
      <div className="stat-card"><div className="stat-label"><Crown size={13}/> EFFECTIVE PRO</div><div className="stat-value">{numberFormat.format(data.members.pro)}</div><small>Active paid or entitled access</small></div>
      <div className="stat-card"><div className="stat-label"><CreditCard size={13}/> BILLING PROVIDER</div><div className="stat-value">{data.billing.providerConfigured ? 'Ready' : 'Not configured'}</div><small>RevenueCat webhook and entitlement configuration</small></div>
    </section>

    <section className="section-heading"><div><div className="eyebrow">ENTITLEMENT HEALTH</div><h2>Membership status</h2></div></section>
    <div className="translation-metrics-table-wrap">
      <table className="translation-metrics-table"><thead><tr><th>Status</th><th>Accounts</th></tr></thead><tbody>
        {data.entitlements.map(item => <tr key={item.status}><td>{item.status.replace(/_/g, ' ')}</td><td>{numberFormat.format(item.count)}</td></tr>)}
        {data.entitlements.length === 0 && <tr><td colSpan={2}>No entitlement records yet.</td></tr>}
      </tbody></table>
    </div>
    <section className="section-heading"><div><div className="eyebrow">AI QUOTA CONSUMPTION · {data.today} UTC</div><h2>Daily AI usage</h2></div></section>
    <div className="translation-metrics-table-wrap">
      <table className="translation-metrics-table"><thead><tr><th>Feature</th><th>Active users</th><th>Credits used</th><th>Reserved</th></tr></thead><tbody>
        {data.aiUsage.map(item => <tr key={item.feature}><td><Zap size={14}/> {featureNames[item.feature] || item.feature}</td><td>{numberFormat.format(item.users)}</td><td>{numberFormat.format(item.used)}</td><td>{numberFormat.format(item.reserved)}</td></tr>)}
      </tbody></table>
    </div>
    <section className="section-heading"><div><div className="eyebrow">SUBSCRIPTION EVENT PIPELINE</div><h2>RevenueCat events</h2></div></section>
    <section className="stats-grid translation-metrics-stats">
      <div className="stat-card"><div className="stat-label"><CreditCard size={13}/> EVENTS · 7 DAYS</div><div className="stat-value">{numberFormat.format(data.subscriptionEvents.last7Days)}</div><small>Webhook events received</small></div>
      <div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> UNPROCESSED</div><div className="stat-value">{numberFormat.format(data.subscriptionEvents.unprocessed)}</div><small>Events awaiting processing</small></div>
    </section>
    <div className="translation-metrics-table-wrap">
      <table className="translation-metrics-table"><thead><tr><th>Event type</th><th>Last 7 days</th></tr></thead><tbody>
        {data.subscriptionEvents.byType.map(item => <tr key={item.event_type}><td>{item.event_type}</td><td>{numberFormat.format(item.count)}</td></tr>)}
        {data.subscriptionEvents.byType.length === 0 && <tr><td colSpan={2}>No recent subscription events.</td></tr>}
      </tbody></table>
    </div>
    <p className="translation-metrics-note">Latest webhook received: {dateFormat(data.subscriptionEvents.latestReceivedAt)}. Event payloads and app-user identifiers are intentionally excluded.</p>
    <section className="section-heading"><div><div className="eyebrow">DATA QUALITY</div><h2>Potential entitlement issues</h2></div></section>
    <section className="stats-grid translation-metrics-stats">
      <div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> PRO WITHOUT EFFECTIVE ACCESS</div><div className="stat-value">{numberFormat.format(data.issues.proNotEntitled)}</div><small>Pro records with inactive or invalid status</small></div>
      <div className="stat-card"><div className="stat-label"><AlertTriangle size={13}/> EXPIRED PRO PERIODS</div><div className="stat-value">{numberFormat.format(data.issues.expiredProPeriods)}</div><small>Pro records past their period end</small></div>
    </section>
    <p className="translation-metrics-note">This is a read-only overview. It does not change plans, cancel subscriptions or modify user accounts.</p>
  </div>;
}
