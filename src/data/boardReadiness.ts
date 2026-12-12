import { caseRegistry } from './caseRegistry';
import { flashcardMetadata } from './flashcardMetadata.generated';

export type ReadinessAction = 'Study Room' | 'Flashcards' | 'Case Arena' | 'Examiner Mode' | 'AI Oral Exam';
export type Confidence = 'Insufficient data' | 'Low confidence' | 'Moderate confidence' | 'High confidence';
export type MetricId = 'coverage' | 'retention' | 'cases' | 'boss' | 'oral';
export type MetricResult = {
  id: MetricId;
  score: number | null;
  confidence: Confidence;
  samples: number;
  lastStudied: string | null;
  evidence: string;
  priority: string;
  action: ReadinessAction;
  target: string;
  priorityScore: number | null;
};
export type ReadinessResult = {
  id: string;
  metrics: MetricResult[];
  weakest: string;
  action: ReadinessAction;
  target: string;
  sufficientMetrics: number;
};
export type ReadinessState = {
  completedTopics?: string[];
  studyProgress?: Record<string, { topic: string; completedStages: number[]; mastery: number; attempts: number; lastStudied: string }>;
  flashcardProgress?: Record<string, { lastRating: 'again' | 'hard' | 'good' | 'easy'; lastReviewedAt: string; repetitions: number; lapses?: number }>;
  exams?: Record<string, { attempts: number; bestScore: number; maxScore: number; lastScore: number; history?: { date: string; score: number; maxScore: number }[]; weakPoints: { title: string; misses: number; mastered: boolean; lastMissed?: string }[] }>;
  aiOralHistory?: { date: string; topic: string; score: number; maxScore: number; weakPoints: string[] }[];
  oralWeakPointMastery?: Record<string, { tag: string; attempts: number; mastered: boolean; lastScore: number; lastReviewed: string }>;
  done?: string[];
};

type Domain = { id: string; terms: string[] };
const domains: Domain[] = [
  { id: 'congenital', terms: ['cleft', 'craniosynostosis', 'congenital', 'microtia', 'hypospadias', 'pierre robin', 'craniofacial', 'tuberous breast', 'poland syndrome', 'syndactyly', 'polydactyly'] },
  { id: 'trauma', terms: ['trauma', 'fracture', 'injury', 'degloving', 'mangled', 'open fracture', 'resuscitation', 'vascular injury', 'amputation', 'laceration', 'crush'] },
  { id: 'burns', terms: ['burn', 'thermal injury', 'inhalation injury', 'burn scar', 'burn contracture'] },
  { id: 'hand', terms: ['hand', 'finger', 'tendon', 'carpal tunnel', 'brachial plexus', 'metacarp', 'phalan', 'dupuytren', 'nerve transfer', 'replantation', 'wrist'] },
  { id: 'tumours', terms: ['tumour', 'tumor', 'cancer', 'melanoma', 'sarcoma', 'oncology', 'neoplasm', 'basal cell', 'squamous cell', 'mass', 'dermatofibrosarcoma'] },
  { id: 'reconstruction', terms: ['reconstruction', 'flap', 'graft', 'microsurgery', 'wound', 'pressure sore', 'pressure injury', 'perineal', 'abdominal wall', 'chest wall', 'lower extremity', 'free tissue', 'coverage'] },
  { id: 'aesthetic', terms: ['aesthetic', 'rhinoplasty', 'blepharoplasty', 'facelift', 'face lift', 'neck lift', 'liposuction', 'abdominoplasty', 'augmentation', 'mastopexy', 'neurotoxin', 'filler', 'body contouring'] },
  { id: 'breast', terms: ['breast', 'gynecomastia', 'mammary', 'nipple', 'oncoplastic'] },
];

const normalize = (value: string) => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9]+/g, ' ').trim();
export function domainFor(value: string): string | null {
  const text = normalize(value);
  if (!text) return null;
  // Explicit clinical signals win over broad curriculum labels and prevent cross-domain inflation.
  const has = (id: string) => domains.find(domain => domain.id === id)!.terms.some(term => text.includes(normalize(term)));
  if (has('burns')) return 'burns';
  if (has('trauma')) return 'trauma';
  if (has('congenital')) return 'congenital';
  if (has('hand') || text.includes('hand upper extremity') || text.includes('hand surgery')) return 'hand';
  if (has('tumours')) return 'tumours';
  if (has('aesthetic') || text.includes('aesthetic surgery')) return 'aesthetic';
  if (has('breast') || text === 'breast') return 'breast';
  if (has('reconstruction')) return 'reconstruction';
  return null;
}
const isDate = (value?: string) => !!value && Number.isFinite(Date.parse(value));
const latestDate = (values: (string | undefined)[]) => values.filter(isDate).sort((a, b) => Date.parse(b!) - Date.parse(a!))[0] || null;
const confidenceFor = (samples: number): Confidence => samples < 3 ? 'Insufficient data' : samples < 6 ? 'Low confidence' : samples < 12 ? 'Moderate confidence' : 'High confidence';
const clampScore = (score: number) => Math.round(Math.max(0, Math.min(100, score)));

function metric(id: MetricId, values: number[], dates: (string | undefined)[], evidence: string, priority: string, action: ReadinessAction, target: string, scoreOverride?: number): MetricResult {
  const samples = values.length;
  const observedScore = samples ? clampScore(scoreOverride ?? (values.reduce((sum, value) => sum + value, 0) / samples)) : null;
  return { id, score: samples < 3 ? null : observedScore, priorityScore: observedScore, confidence: confidenceFor(samples), samples, lastStudied: latestDate(dates), evidence, priority, action, target };
}

export function topicMatches(id: string, ...parts: string[]) {
  const topic = parts[0] || '';
  const world = normalize(parts[1] || '');
  const topicDomain = domainFor(topic);
  if (topicDomain === 'burns') return id === 'burns';
  if (world.includes('trauma')) return id === 'trauma';
  if (world.includes('hand')) return id === 'hand';
  if (world === 'breast') return id === (topicDomain === 'congenital' || topicDomain === 'aesthetic' ? topicDomain : 'breast');
  if (world.includes('aesthetic')) return id === 'aesthetic';
  return domainFor(parts.join(' ')) === id;
}

function domainForBoss(id: string): string | null {
  const key = normalize(id);
  if (key.includes('congenital')) return 'congenital';
  if (key.includes('trauma') || key.includes('facial trauma') || key.includes('panfacial')) return 'trauma';
  if (key.includes('burn')) return 'burns';
  if (key.includes('hand')) return 'hand';
  if (key.includes('tumour') || key.includes('tumor')) return 'tumours';
  if (key.includes('reconstruction')) return 'reconstruction';
  if (key.includes('aesthetic')) return 'aesthetic';
  if (key.includes('breast')) return 'breast';
  return null;
}

export function calculateBoardReadiness(state: ReadinessState): ReadinessResult[] {
  const completed = new Set(state.completedTopics || []);
  const study = Object.entries(state.studyProgress || {});
  const flash = Object.entries(state.flashcardProgress || {});
  const exams = Object.entries(state.exams || {});
  const oral = state.aiOralHistory || [];
  const weakMastery = Object.values(state.oralWeakPointMastery || {});

  return domains.map(domain => {
    const domainCards = flashcardMetadata.filter(card => topicMatches(domain.id, card.topic, card.world, ...card.tags));
    const curriculumTopics = [...new Map(domainCards.map(card => [card.world + '::' + card.topic, { key: card.world + '::' + card.topic, world: card.world, topic: card.topic }])).values()];
    const observedTopics = curriculumTopics.map(item => {
      const progress = study.find(([key, value]) => key === item.key || key.endsWith('::' + item.topic) || value.topic === item.key || value.topic === item.topic)?.[1];
      const isComplete = completed.has(item.key) || completed.has(item.topic) || completed.has(item.world + '::' + item.topic);
      const observed = !!progress || isComplete;
      const score = progress ? Math.max(0, Math.min(100, progress.mastery)) : isComplete ? 100 : 0;
      return { ...item, observed, score, date: progress?.lastStudied };
    });
    const coverageEvidence = observedTopics.filter(item => item.observed);
    const coverageScore = curriculumTopics.length ? (observedTopics.reduce((sum, item) => sum + item.score, 0) / curriculumTopics.length) * 100 / 100 : 0;
    const coverage = metric('coverage', coverageEvidence.map(item => item.score), coverageEvidence.map(item => item.date), coverageEvidence.length + ' / ' + curriculumTopics.length + ' curriculum topics evidenced', coverageEvidence.length ? coverageEvidence.sort((a, b) => a.score - b.score)[0].topic : 'Start a curriculum topic', 'Study Room', coverageEvidence.length ? coverageEvidence.sort((a, b) => a.score - b.score)[0].key : (curriculumTopics[0]?.key || ''), coverageScore);

    const cardIds = new Set(domainCards.map(card => card.id));
    const flashEntries = flash.filter(([id]) => cardIds.has(id));
    const ratingScore = (rating: string) => rating === 'easy' ? 100 : rating === 'good' ? 80 : rating === 'hard' ? 50 : 0;
    const retentionValues = flashEntries.map(([, value]) => ratingScore(value.lastRating));
    const retentionTarget = flashEntries.sort((a, b) => ratingScore(a[1].lastRating) - ratingScore(b[1].lastRating))[0]?.[0] || '';
    const retention = metric('retention', retentionValues, flashEntries.map(([, value]) => value.lastReviewedAt), flashEntries.length + ' cards reviewed', flashEntries.length ? 'Review cards rated Again or Hard' : 'Start active recall', 'Flashcards', retentionTarget);

    const matchingCases = caseRegistry.filter(item => topicMatches(domain.id, item.title, item.world, ...item.tags));
    const matchingCaseIds = new Set(matchingCases.map(item => item.id));
    const caseRecords = exams.filter(([id]) => matchingCaseIds.has(id));
    const caseScores = caseRecords.flatMap(([id, record]) => {
      const history = (record.history || []).filter(item => item.maxScore > 0).map(item => ({ score: item.score / item.maxScore * 100, date: item.date }));
      const attempts: { score: number; date?: string }[] = history.length ? history : record.attempts > 0 && record.maxScore > 0 ? [{ score: record.lastScore / record.maxScore * 100, date: undefined }] : [];
      return attempts.length ? [{ id, score: attempts.reduce((sum, item) => sum + item.score, 0) / attempts.length, date: latestDate(attempts.map(item => item.date)) || undefined, attempts: attempts.length }] : [];
    });
    const caseTargetRecord = caseRecords.flatMap(([id, record]) => (record.weakPoints || []).filter(point => !point.mastered).map(point => ({ id, title: point.title, misses: point.misses }))).sort((a, b) => b.misses - a.misses)[0];
    const caseTarget = caseTargetRecord?.id || matchingCases[0]?.id || '';
    const casesMetric = metric('cases', caseScores.map(item => item.score), caseScores.map(item => item.date), caseScores.reduce((sum, item) => sum + item.attempts, 0) + ' scored attempts across ' + caseScores.length + ' unique cases', caseTargetRecord?.title || 'Complete a scored clinical case', 'Case Arena', caseTarget);

    const bossRecords = exams.filter(([id]) => !caseRegistry.some(item => item.id === id) && domainForBoss(id) === domain.id);
    const bossAttempts: { score: number; date?: string; id: string }[] = bossRecords.flatMap(([id, record]) => {
      const history: { score: number; date?: string; id: string }[] = (record.history || []).filter(item => item.maxScore > 0).map(item => ({ score: item.score / item.maxScore * 100, date: item.date, id }));
      if (history.length) return history;
      return record.attempts > 0 && record.maxScore > 0 ? [{ score: record.lastScore / record.maxScore * 100, date: undefined, id }] : [];
    });
    const bossWeak = bossRecords.flatMap(([id, record]) => (record.weakPoints || []).filter(point => !point.mastered).map(point => ({ id, title: point.title, misses: point.misses }))).sort((a, b) => b.misses - a.misses)[0];
    const bossId = domain.id === 'hand' ? 'boss-hand-surgery' : 'boss-' + domain.id;
    const boss = metric('boss', bossAttempts.map(item => item.score), bossAttempts.map(item => item.date), bossAttempts.length + ' scored Boss Exam attempts', bossWeak?.title || 'Complete a domain Boss Exam', 'Examiner Mode', bossWeak?.id || bossId);

    const oralEntries = oral.filter(record => record.maxScore > 0 && topicMatches(domain.id, record.topic));
    const oralTarget = weakMastery.filter(point => !point.mastered && topicMatches(domain.id, point.tag)).sort((a, b) => a.lastScore - b.lastScore)[0];
    const masteredOralTags = new Set(weakMastery.filter(point => point.mastered).map(point => normalize(point.tag)));
    const historicalOralGap = oralEntries.flatMap(record => record.weakPoints || []).find(tag => !masteredOralTags.has(normalize(tag)));
    const oralValues = oralEntries.map(record => record.score / record.maxScore * 100);
    const oralMetric = metric('oral', oralValues, oralEntries.map(record => record.date), oralEntries.length + ' scored oral sessions', oralTarget?.tag || historicalOralGap || 'Practise a structured oral case', 'AI Oral Exam', oralTarget?.tag || historicalOralGap || oralEntries[0]?.topic || '');

    const metrics = [coverage, retention, casesMetric, boss, oralMetric];
    // A strong sample count in one modality must not imply broad domain readiness.
    // Keep the metric score visible, but cap confidence when it is the only evidence type.
    const evidencedMetrics = metrics.filter(item => item.samples > 0);
    if (evidencedMetrics.length === 1 && evidencedMetrics[0].confidence !== 'Insufficient data') {
      evidencedMetrics[0].confidence = 'Low confidence';
    }
    const priorityMetric = evidencedMetrics.sort((a, b) => (a.priorityScore ?? 101) - (b.priorityScore ?? 101))[0] || coverage;
    const weakest = priorityMetric.priority || 'Build evidence in this domain';
    return { id: domain.id, metrics, weakest, action: priorityMetric.action, target: priorityMetric.target, sufficientMetrics: metrics.filter(item => item.score !== null).length };
  });
}
