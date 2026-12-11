import { useMemo } from 'react';
import { Activity, ArrowRight, BookOpen, Brain, Flame, Hand, HeartPulse, Microscope, Scissors, Shield, Target } from 'lucide-react';
import './styles.board-readiness.css';
import { calculateBoardReadiness, type ReadinessState, type MetricResult } from './data/boardReadiness';

const icons: Record<string, typeof Brain> = {
  congenital: Brain, trauma: Shield, burns: Flame, hand: Hand,
  tumours: Microscope, reconstruction: Scissors, aesthetic: Activity, breast: HeartPulse,
};
const metricLabels: Record<string, string> = {
  coverage: 'boardReadiness.metric.coverage',
  retention: 'boardReadiness.metric.retention',
  cases: 'boardReadiness.metric.cases',
  boss: 'boardReadiness.metric.boss',
  oral: 'boardReadiness.metric.oral',
};
const confidenceKey: Record<string, string> = {
  'Insufficient data': 'boardReadiness.insufficient',
  'Low confidence': 'boardReadiness.lowConfidence',
  'Moderate confidence': 'boardReadiness.moderate',
  'High confidence': 'boardReadiness.high',
};
function formatDate(value: string | null) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString() : '—';
}
function MetricRow({ item, t }: { item: MetricResult; t: (key: string) => string }) {
  return <div className="readiness-metric">
    <div className="readiness-metric-head">
      <span>{t(metricLabels[item.id])}</span>
      <strong>{item.score === null ? '—' : item.score + '%'}</strong>
    </div>
    <div className="readiness-meter" role="img" aria-label={t(metricLabels[item.id]) + ': ' + (item.score === null ? t('boardReadiness.insufficient') : item.score + '%')}>
      <span style={{ width: (item.score ?? 0) + '%' }} />
    </div>
    <div className="readiness-metric-meta">
      <span>{item.samples} {t('boardReadiness.samples')}</span>
      <span>{t(confidenceKey[item.confidence])}</span>
      <span>{t('boardReadiness.lastStudied')}: {formatDate(item.lastStudied)}</span>
    </div>
  </div>;
}
export default function BoardReadinessMap({ state, onNavigate, t }: { state: ReadinessState; onNavigate: (action: string, target: string) => void; t: (key: string) => string }) {
  const results = useMemo(() => calculateBoardReadiness(state), [state]);
  const sufficient = results.reduce((sum, result) => sum + result.sufficientMetrics, 0);
  return <div className="page board-readiness-page">
    <header className="readiness-hero">
      <div className="readiness-eyebrow"><Target size={15} /> BOARD PREPARATION · PERFORMANCE MAP</div>
      <h1>{t('boardReadiness.title')}</h1>
      <p>{t('boardReadiness.subtitle')}</p>
      <div className="readiness-summary"><strong>{sufficient}<small>/40</small></strong><span>{t('boardReadiness.summary')}</span></div>
    </header>
    <section className="readiness-grid">
      {results.map(result => {
        const Icon = icons[result.id] || BookOpen;
        return <article className="readiness-card" key={result.id}>
          <div className="readiness-card-top">
            <span className="readiness-icon"><Icon size={19} /></span>
            <span className="readiness-domain-evidence">{result.sufficientMetrics}/5 {t('boardReadiness.indicators')}</span>
          </div>
          <h2>{t('boardReadiness.category.' + result.id)}</h2>
          <div className="readiness-metrics">{result.metrics.map(item => <MetricRow key={item.id} item={item} t={t} />)}</div>
          <div className="readiness-weak">
            <small>{t('boardReadiness.priority')}</small>
            <b>{result.weakest}</b>
          </div>
          <button type="button" onClick={() => onNavigate(result.action, result.target)}>
            <span>{t('boardReadiness.action.' + (result.action === 'AI Oral Exam' ? 'oral' : result.action === 'Case Arena' ? 'case' : result.action === 'Examiner Mode' ? 'boss' : result.action === 'Flashcards' ? 'flashcards' : 'study'))}</span>
            <ArrowRight size={16} />
          </button>
        </article>;
      })}
    </section>
    <p className="readiness-footnote">{t('boardReadiness.disclaimer')}</p>
  </div>;
}
