import { useMemo, useState } from 'react';
import { Bookmark, BookOpen, Layers, Search, Trash2, ArrowUpRight, Clock3 } from 'lucide-react';
import { useI18n } from '../i18n';
import type { SavedItem, SavedContentType } from '../data/savedItems';
import './saved-library.css';

type Props = { items: SavedItem[]; onOpen: (item: SavedItem) => void; onRemove: (item: SavedItem) => void };
type Filter = 'all' | SavedContentType;

const typeLabel: Record<SavedContentType, string> = { 'study-room': 'Study Room', flashcard: 'Flashcards', mcq: 'MCQ' };
const typeIcon = (type: SavedContentType) => type === 'study-room' ? BookOpen : type === 'flashcard' ? Layers : Bookmark;

export default function SavedLibrary({ items, onOpen, onRemove }: Props) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const visible = useMemo(() => items.filter(item => (filter === 'all' || item.type === filter) && [item.title, item.subtitle, item.topic, item.excerpt].some(value => value?.toLowerCase().includes(search.toLowerCase()))), [items, filter, search]);
  const counts = useMemo(() => ({ all: items.length, 'study-room': items.filter(item => item.type === 'study-room').length, flashcard: items.filter(item => item.type === 'flashcard').length, mcq: items.filter(item => item.type === 'mcq').length }), [items]);
  return <div className="page saved-library-page">
    <header className="saved-library-header"><div><div className="eyebrow"><Bookmark size={14}/> {t('library.eyebrow')}</div><h1>{t('library.title')}</h1><p>{t('library.description')}</p></div><div className="saved-library-total"><strong>{items.length}</strong><span>{t('library.savedItems')}</span></div></header>
    <div className="saved-library-toolbar"><label className="saved-library-search"><Search size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder={t('library.search')} aria-label={t('library.search')}/></label><div className="saved-library-filters" role="group" aria-label={t('library.filter')}>
      {(['all','study-room','flashcard','mcq'] as Filter[]).map(key => <button key={key} type="button" className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{key === 'all' ? t('library.all') : t('library.' + key.replace('-', ''))}<span>{counts[key]}</span></button>)}
    </div></div>
    {visible.length ? <div className="saved-library-list">{visible.map(item => { const Icon = typeIcon(item.type); return <article className="saved-library-card" key={item.id}>
      <div className="saved-library-card-icon"><Icon size={18}/></div><div className="saved-library-card-content"><div className="saved-library-meta"><span>{typeLabel[item.type]}</span>{item.topic && <><i>·</i><span>{item.topic}</span></>}</div><h2>{item.title}</h2>{item.subtitle && <p className="saved-library-subtitle">{item.subtitle}</p>}{item.excerpt && <p className="saved-library-excerpt">{item.excerpt}</p>}<small><Clock3 size={12}/> {new Date(item.savedAt).toLocaleDateString()}</small></div>
      <div className="saved-library-card-actions"><button type="button" className="saved-library-open" onClick={() => onOpen(item)}>{t('library.open')} <ArrowUpRight size={15}/></button><button type="button" className="saved-library-remove" onClick={() => onRemove(item)} aria-label={t('library.remove')} title={t('library.remove')}><Trash2 size={16}/></button></div>
    </article>; })}</div> : <section className="saved-library-empty"><div className="saved-library-empty-icon"><Bookmark size={25}/></div><h2>{search ? t('library.noResults') : filter === 'all' ? t('library.emptyTitle') : t('library.emptyFiltered')}</h2><p>{search ? t('library.noResultsDescription') : t('library.emptyDescription')}</p></section>}
  </div>;
}
