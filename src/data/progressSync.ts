import { mergeXPLedgers } from './xpLedger';
import { normalizeSavedItems, savedItemKey } from './savedItems';

type AnyRecord = Record<string, any>;

const isRecord = (value: unknown): value is AnyRecord =>
  !!value && typeof value === 'object' && !Array.isArray(value);

function uniqueStrings(...values: unknown[]): string[] {
  const result = new Set<string>();
  for (const value of values) if (Array.isArray(value)) {
    for (const item of value) if (typeof item === 'string' && item) result.add(item);
  }
  return [...result];
}

function timestamp(value: AnyRecord): number {
  for (const key of ['updatedAt', 'lastStudied', 'lastReviewedAt', 'lastReviewed', 'lastAttempt', 'lastAnswered', 'lastMissed', 'lastActivity', 'date']) {
    const parsed = Date.parse(String(value[key] || ''));
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

function mergeRecordMaps(local: unknown, remote: unknown): AnyRecord {
  const a = isRecord(local) ? local : {};
  const b = isRecord(remote) ? remote : {};
  const result: AnyRecord = { ...b, ...a };
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const left = a[key];
    const right = b[key];
    if (!isRecord(left)) { if (right !== undefined && left === undefined) result[key] = right; continue; }
    if (!isRecord(right)) continue;
    const newer = timestamp(left) >= timestamp(right) ? left : right;
    result[key] = { ...right, ...left, ...newer };
    for (const count of ['attempts', 'misses', 'rematchAttempts', 'mastery', 'score', 'bestScore', 'recallRating', 'applyRating']) {
      if (typeof left[count] === 'number' || typeof right[count] === 'number') {
        result[key][count] = Math.max(Number(left[count]) || 0, Number(right[count]) || 0);
      }
    }
    if (typeof left.mastered === 'boolean' || typeof right.mastered === 'boolean') result[key].mastered = timestamp(left) === timestamp(right) ? left.mastered === true || right.mastered === true : newer.mastered === true;
    if (isRecord(left.activityScores) || isRecord(right.activityScores)) {
      const leftScores = isRecord(left.activityScores) ? left.activityScores : {};
      const rightScores = isRecord(right.activityScores) ? right.activityScores : {};
      const activityScores: AnyRecord = { ...rightScores, ...leftScores };
      for (const activity of new Set([...Object.keys(leftScores), ...Object.keys(rightScores)])) {
        if (typeof leftScores[activity] === 'number' || typeof rightScores[activity] === 'number') activityScores[activity] = Math.max(Number(leftScores[activity]) || 0, Number(rightScores[activity]) || 0);
      }
      result[key].activityScores = activityScores;
    }
    if (Array.isArray(left.completedStages) || Array.isArray(right.completedStages)) {
      result[key].completedStages = [...new Set([...(right.completedStages || []), ...(left.completedStages || [])])].sort((x, y) => x - y);
    }
  }
  return result;
}

function mergeExamProgress(local: unknown, remote: unknown): AnyRecord {
  const merged = mergeRecordMaps(local, remote);
  const a = isRecord(local) ? local : {};
  const b = isRecord(remote) ? remote : {};
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const left = isRecord(a[id]) ? a[id] : {};
    const right = isRecord(b[id]) ? b[id] : {};
    const historyMap = new Map<string, AnyRecord>();
    for (const item of [...(Array.isArray(right.history) ? right.history : []), ...(Array.isArray(left.history) ? left.history : [])]) {
      if (!isRecord(item)) continue;
      const key = [item.date, item.score, item.maxScore].join('|');
      historyMap.set(key, item);
    }
    const history = [...historyMap.values()].sort((x, y) => Date.parse(String(y.date)) - Date.parse(String(x.date))).slice(0, 10);
    const weakMap = new Map<string, AnyRecord>();
    for (const item of [...(Array.isArray(right.weakPoints) ? right.weakPoints : []), ...(Array.isArray(left.weakPoints) ? left.weakPoints : [])]) {
      if (!isRecord(item)) continue;
      const key = String(item.key || item.title || '');
      const prior = weakMap.get(key);
      weakMap.set(key, prior ? {
        ...prior, ...item,
        misses: Math.max(Number(prior.misses) || 0, Number(item.misses) || 0),
        rematchAttempts: Math.max(Number(prior.rematchAttempts) || 0, Number(item.rematchAttempts) || 0),
        correctStreak: timestamp(item) >= timestamp(prior) ? Number(item.correctStreak) || 0 : Number(prior.correctStreak) || 0,
        mastered: timestamp(item) === timestamp(prior) ? item.mastered === true || prior.mastered === true : (timestamp(item) > timestamp(prior) ? item.mastered : prior.mastered) === true,
      } : item);
    }
    merged[id] = {
      ...right, ...left,
      attempts: Math.max(Number(left.attempts) || 0, Number(right.attempts) || 0, history.length),
      bestScore: Math.max(Number(left.bestScore) || 0, Number(right.bestScore) || 0),
      maxScore: Math.max(Number(left.maxScore) || 0, Number(right.maxScore) || 0),
      xpEarned: Math.max(Number(left.xpEarned) || 0, Number(right.xpEarned) || 0),
      history,
      lastScore: history[0] && typeof history[0].score === 'number' ? history[0].score : (timestamp(left) >= timestamp(right) ? left.lastScore : right.lastScore),
      weakPoints: [...weakMap.values()].sort((x, y) => (Number(y.misses) || 0) - (Number(x.misses) || 0)),
    };
  }
  return merged;
}

/** Merge lesson review records by lesson/question identity, retaining the newest schedule and cumulative misses. */
export function mergeLessonReviewLists(local: unknown, remote: unknown): AnyRecord[] {
  const records = new Map<string, AnyRecord>();
  for (const item of [...(Array.isArray(remote) ? remote : []), ...(Array.isArray(local) ? local : [])]) {
    if (!isRecord(item)) continue;
    const key = [item.lessonId, item.questionId].map(value => String(value || '')).join('|');
    if (key === '|') continue;
    const prior = records.get(key);
    if (!prior) { records.set(key, item); continue; }
    const newer = Date.parse(String(item.lastAttemptAt || '')) >= Date.parse(String(prior.lastAttemptAt || '')) ? item : prior;
    records.set(key, {
      ...prior, ...item, ...newer,
      misses: Math.max(Number(prior.misses) || 0, Number(item.misses) || 0),
      tags: uniqueStrings(prior.tags, item.tags),
    });
  }
  return [...records.values()];
}

/** Merge lesson snapshots without losing completed items, checked answers, or the latest answer per question. */
export function mergeLessonProgressMaps(local: unknown, remote: unknown): AnyRecord {
  const a = isRecord(local) ? local : {};
  const b = isRecord(remote) ? remote : {};
  const result: AnyRecord = {};
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const left = isRecord(a[id]) ? a[id] : {};
    const right = isRecord(b[id]) ? b[id] : {};
    const leftTime = Date.parse(String(left.updatedAt || '')) || 0;
    const rightTime = Date.parse(String(right.updatedAt || '')) || 0;
    const newer = leftTime >= rightTime ? left : right;
    const answers: AnyRecord = {};
    const checked: AnyRecord = {};
    for (const questionId of new Set([...Object.keys(isRecord(left.answers) ? left.answers : {}), ...Object.keys(isRecord(right.answers) ? right.answers : {})])) {
      const leftChecked = isRecord(left.checked) && left.checked[questionId] === true;
      const rightChecked = isRecord(right.checked) && right.checked[questionId] === true;
      const source = leftChecked && !rightChecked ? left : rightChecked && !leftChecked ? right : newer;
      const sourceAnswers = isRecord(source.answers) ? source.answers : {};
      if (sourceAnswers[questionId] !== undefined) answers[questionId] = sourceAnswers[questionId];
      if (leftChecked || rightChecked) checked[questionId] = true;
    }
    result[id] = {
      ...right, ...left, ...newer,
      completed: uniqueStrings(right.completed, left.completed),
      answers, checked,
      finished: left.finished === true || right.finished === true,
    };
  }
  return result;
}

/** Merge two account snapshots without replacing progress made on either device. */
export function mergeProgressStates(localValue: unknown, remoteValue: unknown): AnyRecord {
  const local = isRecord(localValue) ? localValue : {};
  const remote = isRecord(remoteValue) ? remoteValue : {};
  const merged: AnyRecord = { ...remote, ...local };

  for (const key of ['done', 'completedTopics', 'rewardLedger', 'earnedAchievementIds', 'completedQuestIds']) {
    merged[key] = uniqueStrings(remote[key], local[key]);
  }

  for (const key of ['streak', 'reviewCount']) {
    if (typeof local[key] === 'number' || typeof remote[key] === 'number') {
      merged[key] = Math.max(Number(local[key]) || 0, Number(remote[key]) || 0);
    }
  }

  Object.assign(merged, mergeXPLedgers(local, remote));

  for (const key of ['masteryRecords', 'oralWeakPointMastery', 'studyProgress', 'flashcardProgress', 'adaptiveMissions']) {
    merged[key] = mergeRecordMaps(local[key], remote[key]);
  }

  merged.exams = mergeExamProgress(local.exams, remote.exams);
  merged.lessonReviewQueue = mergeLessonReviewLists(local.lessonReviewQueue, remote.lessonReviewQueue);
  merged.lessonProgress = mergeLessonProgressMaps(local.lessonProgress, remote.lessonProgress);

  const savedTombstones: Record<string, string> = {};
  for (const source of [remote.savedItemTombstones, local.savedItemTombstones]) {
    if (!isRecord(source)) continue;
    for (const [key, value] of Object.entries(source)) {
      if (typeof value !== 'string') continue;
      if (!savedTombstones[key] || Date.parse(value) > Date.parse(savedTombstones[key])) savedTombstones[key] = value;
    }
  }
  const savedByKey = new Map<string, ReturnType<typeof normalizeSavedItems>[number]>();
  for (const item of normalizeSavedItems([...(Array.isArray(remote.savedItems) ? remote.savedItems : []), ...(Array.isArray(local.savedItems) ? local.savedItems : [])])) {
    const key = savedItemKey(item);
    const removedAt = savedTombstones[key];
    if (removedAt && Date.parse(removedAt) >= Date.parse(item.savedAt)) continue;
    const previous = savedByKey.get(key);
    if (!previous || Date.parse(item.savedAt) > Date.parse(previous.savedAt)) savedByKey.set(key, item);
    if (removedAt && Date.parse(item.savedAt) > Date.parse(removedAt)) delete savedTombstones[key];
  }
  merged.savedItems = [...savedByKey.values()].sort((a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt));
  merged.savedItemTombstones = savedTombstones;

  const oralHistory = new Map<string, AnyRecord>();
  for (const item of [...(Array.isArray(remote.aiOralHistory) ? remote.aiOralHistory : []), ...(Array.isArray(local.aiOralHistory) ? local.aiOralHistory : [])]) {
    if (!isRecord(item)) continue;
    oralHistory.set([item.date, item.topic, item.score, item.maxScore].join('|'), item);
  }
  merged.aiOralHistory = [...oralHistory.values()]
    .sort((a, b) => Date.parse(String(b.date || '')) - Date.parse(String(a.date || '')))
    .slice(0, 50);

  const localDaily = isRecord(local.dailyQuest) ? local.dailyQuest : {};
  const remoteDaily = isRecord(remote.dailyQuest) ? remote.dailyQuest : {};
  if (String(localDaily.date || '') === String(remoteDaily.date || '')) {
    const lc = isRecord(localDaily.counts) ? localDaily.counts : {};
    const rc = isRecord(remoteDaily.counts) ? remoteDaily.counts : {};
    merged.dailyQuest = {
      ...remoteDaily, ...localDaily,
      counts: {
        learn: Math.max(Number(lc.learn) || 0, Number(rc.learn) || 0),
        case: Math.max(Number(lc.case) || 0, Number(rc.case) || 0),
        review: Math.max(Number(lc.review) || 0, Number(rc.review) || 0),
      },
      claimed: localDaily.claimed === true || remoteDaily.claimed === true,
      reviewTags: uniqueStrings(remoteDaily.reviewTags, localDaily.reviewTags),
    };
  } else {
    const localDate = Date.parse(String(localDaily.date || ''));
    const remoteDate = Date.parse(String(remoteDaily.date || ''));
    const localValid = Number.isFinite(localDate);
    const remoteValid = Number.isFinite(remoteDate);
    merged.dailyQuest = localValid && !remoteValid ? localDaily : remoteValid && !localValid ? remoteDaily : localValid && remoteValid ? (localDate >= remoteDate ? localDaily : remoteDaily) : (Object.keys(localDaily).length ? localDaily : remoteDaily);
  }

  return merged;
}
