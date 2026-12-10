import { useEffect, useMemo, useState } from 'react';
import { Activity, Clock3, Gauge, RefreshCw, Zap } from 'lucide-react';

type ClientDay = {
  day: string; requests: number; first_visible_ms_sum: number; first_visible_samples: number;
  max_first_visible_ms: number; total_ms_sum: number; total_ms_samples: number; max_total_ms: number;
};
type ServerDay = {
  day: string; requests: number; first_chunk_ms_sum: number; first_chunk_samples: number;
  max_first_chunk_ms: number; provider_ms_sum: number; chunks_sum: number;
  failed_chunks_sum: number; cache_hit_requests: number;
};
type ProviderFailureSummary = { category: string; count: number };
type ProviderFailure = {
  created_at: string; model: string; category: string; status_code: number | null;
  content_type: string; target_lang: string; chunk_index: number; chunk_count: number;
  source_chars: number; provider_ms: number;
};
type TranslationBreakdown = {
  content_type: string; target_lang: string; model: string; result_status: string;
  requests: number; avg_provider_ms: number; avg_total_ms: number; chunks: number; failed_chunks: number;
};
type Metrics = {
  days: number; since: string; client: ClientDay[]; server: ServerDay[];
  providerFailureSummary: ProviderFailureSummary[]; providerFailures: ProviderFailure[];
  translationBreakdown: TranslationBreakdown[];
};

type AiMetricRow = {
  feature: string; model: string; outcome: string; category: string; fallback_reason: string | null; fallback_from_model: string | null;
  requests: number; avg_provider_ms: number; max_provider_ms: number; attempts: number;
  fallback_requests: number; last_seen: string;
  primary_status_code: number | null; primary_provider_status: string | null; primary_provider_reason: string | null;
  primary_quota_metric: string | null; primary_quota_limit: string | null; primary_retry_after_seconds: number | null;
};
type AiMetricFailure = {
  created_at: string; feature: string; model: string; outcome: string; category: string; fallback_reason: string | null; fallback_from_model: string | null;
  status_code: number | null; provider_ms: number; attempt_count: number; fallback_used: number;
  primary_status_code: number | null; primary_provider_status: string | null; primary_provider_reason: string | null;
  primary_quota_metric: string | null; primary_quota_limit: string | null; primary_retry_after_seconds: number | null;
};
type AudioMetricRow = {
  model: string; outcome: string; category: string; requests: number; avg_provider_ms: number;
  max_provider_ms: number; avg_upload_bytes: number; fallback_requests: number;
};
type AudioMetricIncident = {
  created_at: string; model: string; outcome: string; category: string; provider_ms: number;
  upload_bytes: number; fallback_used: number;
};
type AiReliabilityMetric = {
  feature: string; event: string; model: string; count: number;
};
type AiMetrics = {
  days: number; since: string; summary: AiMetricRow[]; daily: Array<Record<string, unknown>>;
  recentFailures: AiMetricFailure[]; audioSummary: AudioMetricRow[]; audioRecent: AudioMetricIncident[];
  reliability: AiReliabilityMetric[];
};

const avg = (sum: number, count: number) => count ? Math.round(sum / count) : null;
const ms = (value: number | null) => value == null ? '—' : value < 1000 ? `${value} ms` : `${(value / 1000).toFixed(1)} s`;
const localTimestamp = (value: string) => new Date(value.endsWith('Z') ? value : value + 'Z').toLocaleString();
const localDay = (value: string) => new Date(value + 'T00:00:00Z').toLocaleDateString();
const bytesLabel = (value: number | null) => value == null ? '—' : value < 1024 * 1024 ? `${Math.round(value / 1024)} KB` : `${(value / (1024 * 1024)).toFixed(1)} MB`;

export default function TranslationMetrics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [aiMetrics, setAiMetrics] = useState<AiMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [days, setDays] = useState(14);
  const [granularity, setGranularity] = useState<'day' | 'week'>('day');

  const load = async (range = days) => {
    setLoading(true);
    setError('');
    try {
      const [response, aiResponse] = await Promise.all([
        fetch(`/api/admin/translation-metrics?days=${range}&tzOffsetMinutes=${new Date().getTimezoneOffset()}`, { credentials: 'include', cache: 'no-store' }),
        fetch(`/api/admin/ai-metrics?days=${range}&tzOffsetMinutes=${new Date().getTimezoneOffset()}`, { credentials: 'include', cache: 'no-store' })
      ]);
      const [payload, aiPayload] = await Promise.all([response.json(), aiResponse.json()]);
      if (!response.ok) throw new Error(response.status === 403 ? 'This account is not authorised to view operations metrics.' : payload.error || 'Metrics could not be loaded.');
      if (!aiResponse.ok) throw new Error(aiResponse.status === 403 ? 'This account is not authorised to view AI metrics.' : aiPayload.error || 'AI metrics could not be loaded.');
      setMetrics(payload as Metrics);
      setAiMetrics(aiPayload as AiMetrics);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Metrics could not be loaded.');
      setMetrics(null);
      setAiMetrics(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(days); }, [days]);

  const summary = useMemo(() => {
    const client = metrics?.client || [];
    const server = metrics?.server || [];
    const firstSum = client.reduce((sum, row) => sum + row.first_visible_ms_sum, 0);
    const firstCount = client.reduce((sum, row) => sum + row.first_visible_samples, 0);
    const totalSum = client.reduce((sum, row) => sum + row.total_ms_sum, 0);
    const totalCount = client.reduce((sum, row) => sum + row.total_ms_samples, 0);
    const serverFirstSum = server.reduce((sum, row) => sum + row.first_chunk_ms_sum, 0);
    const serverFirstCount = server.reduce((sum, row) => sum + row.first_chunk_samples, 0);
    const requests = server.reduce((sum, row) => sum + row.requests, 0);
    const cacheHits = server.reduce((sum, row) => sum + row.cache_hit_requests, 0);
    return {
      firstVisible: avg(firstSum, firstCount),
      clientTotal: avg(totalSum, totalCount),
      serverFirst: avg(serverFirstSum, serverFirstCount),
      cacheRate: requests ? Math.round(cacheHits / requests * 100) : null,
      requests
    };
  }, [metrics]);

  const aiSummary = useMemo(() => {
    const rows = aiMetrics?.summary || [];
    const requests = rows.reduce((sum, row) => sum + row.requests, 0);
    const successful = rows.filter(row => row.outcome === 'success').reduce((sum, row) => sum + row.requests, 0);
    const fallbacks = rows.reduce((sum, row) => sum + row.fallback_requests, 0);
    const latencySum = rows.reduce((sum, row) => sum + row.avg_provider_ms * row.requests, 0);
    return {
      requests,
      successRate: requests ? Math.round(successful / requests * 100) : null,
      fallbackRate: requests ? Math.round(fallbacks / requests * 100) : null,
      avgLatency: requests ? Math.round(latencySum / requests) : null
    };
  }, [aiMetrics]);

  const audioSummary = useMemo(() => {
    const rows = aiMetrics?.audioSummary || [];
    const requests = rows.reduce((sum, row) => sum + row.requests, 0);
    const successful = rows.filter(row => row.outcome === 'success').reduce((sum, row) => sum + row.requests, 0);
    const fallbackRequests = rows.reduce((sum, row) => sum + row.fallback_requests, 0);
    const latencySum = rows.reduce((sum, row) => sum + row.avg_provider_ms * row.requests, 0);
    return {
      requests,
      successRate: requests ? Math.round(successful / requests * 100) : null,
      fallbackRate: requests ? Math.round(fallbackRequests / requests * 100) : null,
      avgLatency: requests ? Math.round(latencySum / requests) : null
    };
  }, [aiMetrics]);

  const reliabilityRows = aiMetrics?.reliability || [];
  const reliabilityEventCount = (event: string) => reliabilityRows
    .filter(item => item.event === event)
    .reduce((sum, item) => sum + item.count, 0);
  const reliabilityHasData = reliabilityRows.length > 0;
  const reliabilityTotal = reliabilityRows.reduce((sum, item) => sum + item.count, 0);
  const idempotencyEvents = reliabilityEventCount('idempotency_replay')
    + reliabilityEventCount('idempotency_busy')
    + reliabilityEventCount('idempotency_hash_mismatch');

  const rows = useMemo(() => {
    const map = new Map<string, { client?: ClientDay; server?: ServerDay }>();
    metrics?.client.forEach(row => map.set(row.day, { ...map.get(row.day), client: row }));
    metrics?.server.forEach(row => map.set(row.day, { ...map.get(row.day), server: row }));
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [metrics]);

  const displayRows = useMemo(() => {
    if (granularity === 'day') return rows;
    const weeks = new Map<string, { client?: ClientDay; server?: ServerDay }>();
    rows.forEach(([day, row]) => {
      const date = new Date(day + 'T00:00:00Z');
      date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
      const weekStart = date.toISOString().slice(0, 10);
      const current = weeks.get(weekStart) || {};
      const client = row.client;
      const server = row.server;
      weeks.set(weekStart, {
        client: client ? current.client ? {
          ...current.client,
          requests: current.client.requests + client.requests,
          first_visible_ms_sum: current.client.first_visible_ms_sum + client.first_visible_ms_sum,
          first_visible_samples: current.client.first_visible_samples + client.first_visible_samples,
          max_first_visible_ms: Math.max(current.client.max_first_visible_ms, client.max_first_visible_ms),
          total_ms_sum: current.client.total_ms_sum + client.total_ms_sum,
          total_ms_samples: current.client.total_ms_samples + client.total_ms_samples,
          max_total_ms: Math.max(current.client.max_total_ms, client.max_total_ms)
        } : { ...client, day: weekStart } : current.client,
        server: server ? current.server ? {
          ...current.server,
          requests: current.server.requests + server.requests,
          first_chunk_ms_sum: current.server.first_chunk_ms_sum + server.first_chunk_ms_sum,
          first_chunk_samples: current.server.first_chunk_samples + server.first_chunk_samples,
          max_first_chunk_ms: Math.max(current.server.max_first_chunk_ms, server.max_first_chunk_ms),
          provider_ms_sum: current.server.provider_ms_sum + server.provider_ms_sum,
          chunks_sum: current.server.chunks_sum + server.chunks_sum,
          failed_chunks_sum: current.server.failed_chunks_sum + server.failed_chunks_sum,
          cache_hit_requests: current.server.cache_hit_requests + server.cache_hit_requests
        } : { ...server, day: weekStart } : current.server
      });
    });
    return [...weeks.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [rows, granularity]);

  return <div className="page translation-metrics-page">
    <section className="curriculum-intro">
      <div className="eyebrow"><Activity size={14} /> OPERATIONS · TRANSLATION</div>
      <h1>Translation Performance</h1>
      <p>Aggregate server and client timings. No source text, translated text, user IDs or content IDs are stored.</p>
    </section>
    <div className="translation-metrics-toolbar">
      <label>Period <select value={days} onChange={event => setDays(Number(event.target.value))}><option value={7}>Last 7 days</option><option value={14}>Last 14 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></select></label>
      <label>Breakdown <select value={granularity} onChange={event => setGranularity(event.target.value as 'day' | 'week')}><option value="day">Daily</option><option value="week">Weekly</option></select></label>
      <button type="button" onClick={() => void load()} disabled={loading}><RefreshCw size={15} /> Refresh</button>
    </div>
    {loading ? <div className="exam-empty">Loading translation metrics…</div> : error ? <div className="exam-empty" role="alert">{error}</div> : <>
      <section className="stats-grid translation-metrics-stats">
        <div className="stat-card"><div className="stat-label"><Clock3 size={13} /> CLIENT FIRST RENDER</div><div className="stat-value">{ms(summary.firstVisible)}</div><small>Measured from request start to first rendered frame</small></div>
        <div className="stat-card"><div className="stat-label"><Zap size={13} /> SERVER FIRST CHUNK</div><div className="stat-value">{ms(summary.serverFirst)}</div><small>First source-ordered chunk ready on server</small></div>
        <div className="stat-card"><div className="stat-label"><Gauge size={13} /> CLIENT TOTAL</div><div className="stat-value">{ms(summary.clientTotal)}</div><small>Request start to translation completion</small></div>
        <div className="stat-card"><div className="stat-label">FULL REQUEST CACHE HIT RATE</div><div className="stat-value">{summary.cacheRate == null ? '—' : `${summary.cacheRate}%`}</div><small>{summary.requests.toLocaleString()} server requests</small></div>
      </section>
      <section className="section-heading"><div><div className="eyebrow">PRIVATE ADMIN · AI OPERATIONS</div><h2>AI Mentor, Oral Exam & Translation Performance</h2></div></section>
      <section className="stats-grid translation-metrics-stats">
        <div className="stat-card"><div className="stat-label">AI REQUESTS</div><div className="stat-value">{aiSummary.requests.toLocaleString()}</div><small>Tutor, Evaluator and Oral Exam provider calls</small></div>
        <div className="stat-card"><div className="stat-label">SUCCESS RATE</div><div className="stat-value">{aiSummary.successRate == null ? '—' : `${aiSummary.successRate}%`}</div><small>Includes successful fallback responses</small></div>
        <div className="stat-card"><div className="stat-label">FALLBACK RATE</div><div className="stat-value">{aiSummary.fallbackRate == null ? '—' : `${aiSummary.fallbackRate}%`}</div><small>Requests answered by the backup model</small></div>
        <div className="stat-card"><div className="stat-label">AVG PROVIDER TIME</div><div className="stat-value">{ms(aiSummary.avgLatency)}</div><small>End-to-end model generation time</small></div>
      </section>
      {(aiMetrics?.summary || []).length === 0 ? <div className="exam-empty">No AI provider telemetry has been recorded for this period yet.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>Feature</th><th>Gemini model</th><th>Outcome</th><th>Category</th><th>Requests</th><th>Avg provider time</th><th>Fallback from</th><th>Fallback reason</th><th>Fallback</th><th>Primary HTTP</th><th>Provider status</th><th>Provider reason</th><th>Quota metric</th><th>Quota limit</th><th>Retry after</th></tr></thead>
        <tbody>{(aiMetrics?.summary || []).map((item, index) => <tr key={`${item.feature}-${item.model}-${item.outcome}-${item.category}-${index}`}>
          <td>{item.feature.replace('ai_', '').replace(/_/g, ' ')}</td><td>{item.model}</td><td>{item.outcome}</td>
          <td>{item.category.replace(/_/g, ' ')}</td><td>{item.requests.toLocaleString()}</td>
          <td>{ms(item.avg_provider_ms)}</td><td>{item.fallback_from_model || '—'}</td><td>{item.fallback_reason?.replace(/_/g, ' ') || '—'}</td><td>{item.fallback_requests.toLocaleString()}</td>
          <td>{item.primary_status_code ?? '—'}</td><td>{item.primary_provider_status || '—'}</td><td>{item.primary_provider_reason || '—'}</td>
          <td>{item.primary_quota_metric || '—'}</td><td>{item.primary_quota_limit || '—'}</td><td>{item.primary_retry_after_seconds == null ? '—' : `${item.primary_retry_after_seconds}s`}</td>
        </tr>)}</tbody>
      </table></div>}
      <section className="section-heading"><div><div className="eyebrow">AI RELIABILITY · AGGREGATE EVENTS</div><h2>Request protection & cache behaviour</h2></div></section>
      <section className="stats-grid translation-metrics-stats">
        <div className="stat-card"><div className="stat-label">TOTAL EVENTS</div><div className="stat-value">{reliabilityHasData ? reliabilityTotal.toLocaleString() : '—'}</div><small>Aggregate protection and cache events</small></div>
        <div className="stat-card"><div className="stat-label">CACHE HITS</div><div className="stat-value">{reliabilityHasData ? reliabilityEventCount('cache_hit').toLocaleString() : '—'}</div><small>Responses served from shared caches</small></div>
        <div className="stat-card"><div className="stat-label">CACHE MISSES</div><div className="stat-value">{reliabilityHasData ? reliabilityEventCount('cache_miss').toLocaleString() : '—'}</div><small>Requests continuing to the provider</small></div>
        <div className="stat-card"><div className="stat-label">COOLDOWN SKIPS</div><div className="stat-value">{reliabilityHasData ? reliabilityEventCount('model_cooldown_skip').toLocaleString() : '—'}</div><small>Provider models skipped while cooling down</small></div>
        <div className="stat-card"><div className="stat-label">IDEMPOTENCY PROTECTIONS</div><div className="stat-value">{reliabilityHasData ? idempotencyEvents.toLocaleString() : '—'}</div><small>Replays, in-progress requests and hash mismatches</small></div>
      </section>
      {(aiMetrics?.reliability || []).length === 0 ? <div className="exam-empty">No AI reliability events recorded for this period yet.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>Feature</th><th>Event</th><th>Model</th><th>Count</th></tr></thead>
        <tbody>{(aiMetrics?.reliability || []).map((item, index) => <tr key={`${item.feature}-${item.event}-${item.model}-${index}`}>
          <td>{item.feature.replace(/^ai_/, '').replace(/_/g, ' ')}</td>
          <td>{item.event.replace(/_/g, ' ')}</td>
          <td>{item.model || 'Not model-specific'}</td>
          <td>{item.count.toLocaleString()}</td>
        </tr>)}</tbody>
      </table></div>}
      <p className="translation-metrics-note">Reliability telemetry is stored as daily aggregate counters only. It contains no user identifiers, prompts, answers, audio, transcripts or clinical content.</p>
      <section className="section-heading"><div><div className="eyebrow">WHISPER · VOICE DICTATION</div><h2>Audio transcription reliability</h2></div></section>
      <section className="stats-grid translation-metrics-stats">
        <div className="stat-card"><div className="stat-label">TRANSCRIPTION REQUESTS</div><div className="stat-value">{audioSummary.requests.toLocaleString()}</div><small>Voice dictation requests in this period</small></div>
        <div className="stat-card"><div className="stat-label">SUCCESS RATE</div><div className="stat-value">{audioSummary.successRate == null ? '—' : `${audioSummary.successRate}%`}</div><small>Successful transcripts, including fallback</small></div>
        <div className="stat-card"><div className="stat-label">FALLBACK RATE</div><div className="stat-value">{audioSummary.fallbackRate == null ? '—' : `${audioSummary.fallbackRate}%`}</div><small>Requests completed by standard Whisper</small></div>
        <div className="stat-card"><div className="stat-label">AVG TRANSCRIPTION TIME</div><div className="stat-value">{ms(audioSummary.avgLatency)}</div><small>Primary and fallback attempts combined</small></div>
      </section>
      {(aiMetrics?.audioSummary || []).length === 0 ? <div className="exam-empty">No Whisper telemetry has been recorded for this period yet.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>Whisper model</th><th>Outcome</th><th>Category</th><th>Requests</th><th>Avg provider time</th><th>Avg upload size</th><th>Fallback requests</th></tr></thead>
        <tbody>{(aiMetrics?.audioSummary || []).map((item, index) => <tr key={`${item.model}-${item.outcome}-${item.category}-${index}`}>
          <td>{item.model}</td><td>{item.outcome}</td><td>{item.category.replace(/_/g, ' ')}</td><td>{item.requests.toLocaleString()}</td>
          <td>{ms(item.avg_provider_ms)}</td><td>{bytesLabel(item.avg_upload_bytes)}</td><td>{item.fallback_requests.toLocaleString()}</td>
        </tr>)}</tbody>
      </table></div>}
      {(aiMetrics?.audioRecent || []).length > 0 && <>
        <div className="section-heading"><div><div className="eyebrow">RECENT WHISPER INCIDENTS</div><h2>Fallbacks & failures · local time</h2></div></div>
        <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
          <thead><tr><th>Time (local)</th><th>Model</th><th>Outcome</th><th>Category</th><th>Provider time</th><th>Upload size</th></tr></thead>
          <tbody>{(aiMetrics?.audioRecent || []).map((item, index) => <tr key={`${item.created_at}-${index}`}>
            <td>{localTimestamp(item.created_at)}</td><td>{item.model}</td><td>{item.outcome === 'success' ? 'Recovered' : 'Failed'}</td>
            <td>{item.category.replace(/_/g, ' ')}</td><td>{ms(item.provider_ms)}</td><td>{bytesLabel(item.upload_bytes)}</td>
          </tr>)}</tbody>
        </table></div>
      </>}
      <p className="translation-metrics-note">Whisper telemetry stores only model, outcome, latency, upload size and fallback category. Audio, transcripts, user IDs and clinical content are never stored.</p>
      <section className="section-heading"><div><div className="eyebrow">TRANSLATION ACTIVITY</div><h2>Flashcards & Study Room translations</h2></div></section>
      {(metrics?.translationBreakdown || []).length === 0 ? <div className="exam-empty">No translation requests recorded for this period.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>Content</th><th>Language</th><th>Model</th><th>Result</th><th>Requests</th><th>Avg provider time</th><th>Avg total time</th><th>Failed chunks</th></tr></thead>
        <tbody>{(metrics?.translationBreakdown || []).map((item,index)=><tr key={item.content_type+'-'+item.target_lang+'-'+item.model+'-'+item.result_status+'-'+index}>
          <td>{item.content_type.replace(/_/g,' ')}</td><td>{item.target_lang.toUpperCase()}</td><td>{item.model}</td><td>{item.result_status}</td><td>{item.requests.toLocaleString()}</td><td>{ms(item.avg_provider_ms)}</td><td>{ms(item.avg_total_ms)}</td><td>{item.failed_chunks}</td>
        </tr>)}</tbody>
      </table></div>}
      <section className="section-heading"><div><div className="eyebrow">RECENT AI INCIDENTS</div><h2>Provider failures & successful fallbacks · local time</h2></div></section>
      {(aiMetrics?.recentFailures || []).length === 0 ? <div className="exam-empty">No AI provider failures or fallback incidents recorded in this period.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>Time (local)</th><th>Feature</th><th>Outcome</th><th>Final model</th><th>Category</th><th>Primary HTTP</th><th>Primary status</th><th>Fallback from</th><th>Fallback reason</th><th>Retry after</th><th>Provider time</th></tr></thead>
        <tbody>{(aiMetrics?.recentFailures || []).map((failure, index) => <tr key={`${failure.created_at}-${index}`}>
          <td>{localTimestamp(failure.created_at)}</td><td>{failure.feature.replace('ai_', '').replace(/_/g, ' ')}</td>
          <td>{failure.outcome === 'success' ? 'Recovered' : 'Failed'}</td><td>{failure.model}</td>
          <td>{failure.category.replace(/_/g, ' ')}</td><td>{failure.primary_status_code ?? failure.status_code ?? '—'}</td>
          <td>{failure.primary_provider_status || '—'}</td><td>{failure.fallback_from_model || '—'}</td>
          <td>{failure.fallback_reason?.replace(/_/g, ' ') || '—'}</td><td>{failure.primary_retry_after_seconds == null ? '—' : `${failure.primary_retry_after_seconds}s`}</td>
          <td>{ms(failure.provider_ms)}</td>
        </tr>)}</tbody>
      </table></div>}
      <p className="translation-metrics-note">This incident feed includes both failed generations and requests recovered by the backup model, so primary-provider 429/503 events are visible even when the learner received a successful answer. Only technical metadata is stored; user IDs, prompts, answers, source excerpts and personal content are excluded.</p>
      <section className="section-heading"><div><div className="eyebrow">{granularity === 'day' ? 'DAILY BREAKDOWN' : 'WEEKLY BREAKDOWN'}</div><h2>Translation latency and reliability</h2></div></section>
      {displayRows.length === 0 ? <div className="exam-empty">No translation telemetry has been recorded for this period yet.</div> : <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
        <thead><tr><th>{granularity === 'day' ? 'Date' : 'Week starting (Mon)'}</th><th>Client first render</th><th>Server first chunk</th><th>Client total</th><th>Requests</th><th>Cache hit</th><th>Failed chunks</th></tr></thead>
        <tbody>{displayRows.map(([day, row]) => {
          const c = row.client, s = row.server;
          return <tr key={day}>
            <td>{granularity === 'day' ? localDay(day) : `Week of ${localDay(day)}`}</td>
            <td>{ms(c ? avg(c.first_visible_ms_sum, c.first_visible_samples) : null)}</td>
            <td>{ms(s ? avg(s.first_chunk_ms_sum, s.first_chunk_samples) : null)}</td>
            <td>{ms(c ? avg(c.total_ms_sum, c.total_ms_samples) : null)}</td>
            <td>{(c?.requests || s?.requests || 0).toLocaleString()}</td>
            <td>{s?.requests ? `${Math.round(s.cache_hit_requests / s.requests * 100)}%` : '—'}</td>
            <td>{s?.failed_chunks_sum ?? '—'}</td>
          </tr>;
        })}</tbody>
      </table></div>}
      <section className="section-heading"><div><div className="eyebrow">GEMINI PROVIDER DIAGNOSTICS</div><h2>Provider failures · local time</h2></div></section>
      {(metrics?.providerFailureSummary || []).length === 0 ? <div className="exam-empty">No provider failures have been recorded for this period.</div> : <>
        <div className="translation-metrics-toolbar">
          {(metrics?.providerFailureSummary || []).map(item => <span key={item.category} className="translation-metrics-note">{item.category.replace(/_/g, ' ')}: <strong>{item.count}</strong></span>)}
        </div>
        <div className="translation-metrics-table-wrap"><table className="translation-metrics-table">
          <thead><tr><th>Time (local)</th><th>Category</th><th>HTTP</th><th>Model</th><th>Type / language</th><th>Chunk</th><th>Provider time</th></tr></thead>
          <tbody>{(metrics?.providerFailures || []).map((failure, index) => <tr key={`${failure.created_at}-${index}`}>
            <td>{localTimestamp(failure.created_at)}</td>
            <td>{failure.category.replace(/_/g, ' ')}</td>
            <td>{failure.status_code ?? '—'}</td>
            <td>{failure.model}</td>
            <td>{failure.content_type} / {failure.target_lang.toUpperCase()}</td>
            <td>{failure.chunk_index + 1} / {failure.chunk_count}</td>
            <td>{ms(failure.provider_ms)}</td>
          </tr>)}</tbody>
        </table></div>
      </>}
      <p className="translation-metrics-note">Provider diagnostics contain technical metadata only. No user IDs, content IDs, source text, prompts, API keys or translated text are stored. Client first-render timing is an approximation based on the first rendered frame after the first ordered translation chunk. Local IndexedDB cache hits are intentionally excluded because they do not contact the server.</p>
    </>}
  </div>;
}
