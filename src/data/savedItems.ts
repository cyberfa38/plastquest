export type SavedContentType = 'study-room' | 'flashcard' | 'mcq';

export type SavedQuestionData = {
  prompt: string;
  options: string[];
  correctIndex: number;
  answer?: string;
  explanation?: string;
};

export type SavedItem = {
  id: string;
  type: SavedContentType;
  contentId: string;
  sourceId: string;
  title: string;
  subtitle?: string;
  excerpt?: string;
  topic?: string;
  sectionId?: string;
  savedAt: string;
  question?: SavedQuestionData;
};

export function savedItemKey(item: Pick<SavedItem, 'type' | 'contentId' | 'sourceId'>): string {
  return [item.type, item.sourceId, item.contentId].join(':');
}

export function normalizeSavedItems(value: unknown): SavedItem[] {
  if (!Array.isArray(value)) return [];
  const unique = new Map<string, SavedItem>();
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Partial<SavedItem>;
    if (!['study-room', 'flashcard', 'mcq'].includes(String(item.type))) continue;
    if (typeof item.contentId !== 'string' || !item.contentId || typeof item.sourceId !== 'string' || !item.sourceId) continue;
    const question = item.question && typeof item.question === 'object' && typeof item.question.prompt === 'string' && Array.isArray(item.question.options)
      ? {
          prompt: item.question.prompt,
          options: item.question.options.filter((option): option is string => typeof option === 'string'),
          correctIndex: Number.isInteger(item.question.correctIndex) ? item.question.correctIndex : 0,
          answer: typeof item.question.answer === 'string' ? item.question.answer : undefined,
          explanation: typeof item.question.explanation === 'string' ? item.question.explanation : undefined,
        }
      : undefined;
    const normalized: SavedItem = {
      id: savedItemKey(item as SavedItem),
      type: item.type as SavedContentType,
      contentId: item.contentId,
      sourceId: item.sourceId,
      title: typeof item.title === 'string' && item.title ? item.title : 'Saved learning item',
      subtitle: typeof item.subtitle === 'string' ? item.subtitle : undefined,
      excerpt: typeof item.excerpt === 'string' ? item.excerpt : undefined,
      topic: typeof item.topic === 'string' ? item.topic : undefined,
      sectionId: typeof item.sectionId === 'string' ? item.sectionId : undefined,
      savedAt: typeof item.savedAt === 'string' ? item.savedAt : new Date(0).toISOString(),
      question,
    };
    const key = savedItemKey(normalized);
    const previous = unique.get(key);
    if (!previous || Date.parse(normalized.savedAt) > Date.parse(previous.savedAt)) unique.set(key, normalized);
  }
  return [...unique.values()].sort((a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt));
}

export function toggleSavedItem(items: unknown, item: Omit<SavedItem, 'id' | 'savedAt'> & { savedAt?: string }): SavedItem[] {
  const current = normalizeSavedItems(items);
  const key = savedItemKey(item);
  if (current.some(existing => savedItemKey(existing) === key)) {
    return current.filter(existing => savedItemKey(existing) !== key);
  }
  return normalizeSavedItems([...current, { ...item, id: key, savedAt: item.savedAt || new Date().toISOString() }]);
}

export function isSavedItem(items: unknown, item: Pick<SavedItem, 'type' | 'contentId' | 'sourceId'>): boolean {
  const key = savedItemKey(item);
  return normalizeSavedItems(items).some(existing => savedItemKey(existing) === key);
}
