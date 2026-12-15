import { useEffect, useMemo, useState } from 'react';
import TranslateButton from './TranslateButton';
import { useI18n } from '../i18n';
import { lightImpactHaptic } from '../utils/haptics';
import { ArrowLeft, Bookmark, BookmarkCheck, BookOpen, CheckCircle2, Layers, MousePointerClick, RotateCcw, Search, Sparkles } from 'lucide-react';
import { isSavedItem } from '../data/savedItems';
import {
  flashcards, getFlashcardDecks, getFlashcardStats, selectFlashcardSession,
  type Flashcard, type FlashcardProgress, type FlashcardRating,
} from '../data/flashcards';

type Props = {
  progress: Record<string, FlashcardProgress>;
  onReview: (card: Flashcard, rating: FlashcardRating) => void;
  initialCardId?: string;
};

const sessionSizes = [{ value: 'all', label: 'All' }, { value: 5, label: '5' }, { value: 10, label: '10' }, { value: 20, label: '20' }] as const;
const ratingLabels: { value: FlashcardRating; label: string; hint: string }[] = [
  { value: 'again', label: 'Again', hint: 'I forgot' },
  { value: 'hard', label: 'Hard', hint: 'Difficult' },
  { value: 'good', label: 'Good', hint: 'I remembered' },
  { value: 'easy', label: 'Easy', hint: 'Very easy' },
];

export default function Flashcards({ progress, onReview, initialCardId }: Props) {
  const { t } = useI18n();
  const localizedRatings = ratingLabels.map((item, i) => ({ ...item, label: t(['flashcards.again','flashcards.hard','flashcards.good','flashcards.easy'][i]), hint: t(['flashcards.forgot','flashcards.difficult','flashcards.remembered','flashcards.veryEasy'][i]) }));
  const [session, setSession] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [ratedCards, setRatedCards] = useState<Set<string>>(new Set());
  const [completed, setCompleted] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionSize, setSessionSize] = useState<number | 'all'>('all');
  const sessionLimit = sessionSize === 'all' ? flashcards.length : sessionSize;
  const [sessionTitle, setSessionTitle] = useState('Daily Review');
  const [search, setSearch] = useState('');
  const [activeWorld, setActiveWorld] = useState<string | null>(null);
  const [savedItems, setSavedItems] = useState<unknown[]>([]);
  useEffect(() => { const update=(event:Event)=>setSavedItems((event as CustomEvent<unknown[]>).detail||[]); window.addEventListener('plastquest:saved-items-changed',update); window.dispatchEvent(new Event('plastquest:saved-items-request')); return ()=>window.removeEventListener('plastquest:saved-items-changed',update); }, []);

  const stats = useMemo(() => getFlashcardStats(flashcards, progress), [progress]);
  const decks = useMemo(() => getFlashcardDecks(flashcards), []);
  const visibleDecks = decks
    .filter(deck => !activeWorld || deck.world === activeWorld)
    .map(deck => {
      const matchingTopics = deck.topics.filter(topic =>
        topic.topic.toLowerCase().includes(search.toLowerCase())
      );
      const highYieldTopics = matchingTopics
        .filter(topic => topic.cards.some(card => card.isHighYield))
        .sort((a, b) => a.topic.replace(/\s+High Yield$/i, '').localeCompare(b.topic.replace(/\s+High Yield$/i, '')));
      const regularTopics = matchingTopics
        .filter(topic => !topic.cards.some(card => card.isHighYield))
        .sort((a, b) => a.topic.localeCompare(b.topic));
      return { ...deck, highYieldTopics, topics: regularTopics };
    })
    .filter(deck => deck.highYieldTopics.length > 0 || deck.topics.length > 0);

  const start = (cards: Flashcard[], title: string) => {
    setSession(cards);
    setIndex(0);
    setRevealedCards({});
    setRatedCards(new Set());
    setCompleted(cards.length === 0);
    setSessionReviewed(0);
    setSessionTitle(title);
  };

  useEffect(() => {
    if (!initialCardId) return;
    const selected = flashcards.find(card => card.id === initialCardId);
    if (selected) start([selected], `Medical Search · ${selected.topic}`);
  }, [initialCardId]);

  const startDaily = () => {
    const cards = selectFlashcardSession(flashcards, progress, sessionLimit, undefined, true);
    start(cards, 'Daily Review');
  };

  const startNew = () => {
    const cards = flashcards.filter(card => !progress[card.id]).slice(0, sessionLimit);
    start(cards, 'New Cards');
  };

  const startTopic = (world: string, topic: string) => {
    const topicCards = flashcards.filter(card => card.world === world && card.topic === topic);
    const cards = selectFlashcardSession(topicCards, progress, sessionLimit, topic, false)
      .sort((a, b) => a.question.localeCompare(b.question) || a.sectionTitle.localeCompare(b.sectionTitle));
    start(cards, `${world} · ${topic}`);
  };

  const rate = (rating: FlashcardRating) => {
    const card = session[index];
    if (!card || ratedCards.has(card.id)) return;
    onReview(card, rating);
    setRatedCards(previous => new Set(previous).add(card.id));
    setSessionReviewed(value => value + 1);
    if (index + 1 >= session.length) setCompleted(true);
    else setIndex(value => value + 1);
  };

  const leaveSession = () => {
    setSession([]);
    setCompleted(false);
    setRevealedCards({});
    setRatedCards(new Set());
    setIndex(0);
  };

  if (session.length > 0 && !completed) {
    const card = session[index];
    const revealed = !!revealedCards[card.id];
    const alreadyRated = ratedCards.has(card.id);
    const goNext = () => {
      if (index + 1 >= session.length) setCompleted(true);
      else setIndex(value => value + 1);
    };
    const goPrevious = () => setIndex(value => Math.max(0, value - 1));
    const toggleReveal = () => { void lightImpactHaptic(); setRevealedCards(previous => ({ ...previous, [card.id]: !previous[card.id] })); };
    return <div className="page flashcards-page">
      <button className="back-link" onClick={leaveSession}><ArrowLeft size={15}/> {t('flashcards.exitSession')}</button>
      <section className="flash-session-head">
        <div><div className="eyebrow"><Layers size={13}/> {sessionTitle.toUpperCase()}</div><h1>{t('flashcards.quickRecall')}</h1><p>{card.topic} · {card.sectionTitle}</p></div>
        <div className="flash-session-count">{index + 1}<small> / {session.length}</small></div>
      </section>
      <div className="flash-progress"><span style={{ width: ((index + 1) / session.length * 100) + '%' }}/></div>
      <section
        className={'flashcard' + (revealed ? ' flashcard-clickable' : '')}
        onClick={() => { if (revealed) toggleReveal(); }}
        onKeyDown={event => {
          if (revealed && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            toggleReveal();
          }
        }}
        role={revealed ? 'button' : undefined}
        tabIndex={revealed ? 0 : undefined}
        aria-label={revealed ? 'Return to question' : undefined}
        style={revealed ? { cursor: 'pointer' } : undefined}
      >
        <button type="button" className={'saved-bookmark-button flashcard-bookmark'+(isSavedItem(savedItems,{type:'flashcard',sourceId:card.lessonId,contentId:card.id})?' is-saved':'')} aria-label={isSavedItem(savedItems,{type:'flashcard',sourceId:card.lessonId,contentId:card.id})?'Remove saved flashcard':'Save flashcard to My Library'} title={isSavedItem(savedItems,{type:'flashcard',sourceId:card.lessonId,contentId:card.id})?'Saved to My Library':'Save to My Library'} onClick={event=>{event.stopPropagation();window.dispatchEvent(new CustomEvent('plastquest:saved-toggle',{detail:{type:'flashcard',sourceId:card.lessonId,contentId:card.id,title:card.question,subtitle:card.sectionTitle,topic:card.topic,excerpt:card.answer.slice(0,180)}}))}}>{isSavedItem(savedItems,{type:'flashcard',sourceId:card.lessonId,contentId:card.id})?<BookmarkCheck size={17}/>:<Bookmark size={17}/>}</button><div className="flashcard-kicker">{revealed ? t('flashcards.answer') : t('flashcards.question')} · CARD {index + 1}</div>
        <h2>{revealed ? card.answer : card.question}</h2>
        {revealed && card.explanation && <div className="flashcard-explanation"><b>{t('flashcards.whyItMatters')}</b><p>{card.explanation}</p></div>}
        {!revealed
          ? <button className="flash-reveal" onClick={toggleReveal}>{t('flashcards.revealAnswer')}</button>
           : <><div className="flash-rating-label">{alreadyRated ? t('flashcards.alreadyReviewed') : t('flashcards.howWell')}</div><span className="flashcard-flip-icon" aria-hidden="true"><MousePointerClick size={17}/></span></>}
      </section>
      <TranslateButton contentType="flashcard" contentId={card.id} sourceText={revealed ? [card.answer, card.explanation || ''].filter(Boolean).join('\n\n') : card.question} />
      {revealed && !alreadyRated && <div className="flash-ratings">{localizedRatings.map(item =>
        <button key={item.value} className={'flash-rating flash-rating-' + item.value} onClick={() => rate(item.value)}>
          <b>{item.label}</b><small>{item.hint}</small>
        </button>
      )}</div>}
      <div className="flash-session-navigation">
        <button className="secondary-action" onClick={goPrevious} disabled={index === 0} ><ArrowLeft size={15}/> {t('flashcards.previous')}</button>
        <button className="complete-topic" onClick={goNext}>{index + 1 === session.length ? t('flashcards.finish') : t('flashcards.next')} <span aria-hidden="true">→</span></button>
      </div>
      <div className="flash-session-foot"><span>{session.length - index - 1} {t('flashcards.cardsAfter')}</span><span>{t('flashcards.reviewed')} {sessionReviewed} · {t('flashcards.notReviewed')} {session.length - ratedCards.size}</span></div>
    </div>;
  }

  if (completed && session.length > 0) {
    return <div className="page flashcards-page">
      <section className="flash-complete">
        <div className="flash-complete-icon"><CheckCircle2 size={30}/></div>
        <div className="eyebrow">SESSION COMPLETE</div>
        <h1>Nice work.</h1>
        <p>You reviewed {sessionReviewed} {sessionReviewed === 1 ? 'card' : 'cards'} and skipped {session.length - ratedCards.size} in {sessionTitle}.</p>
        <div className="flash-complete-stats"><div><b>{sessionReviewed}</b><small>Reviewed</small></div><div><b>{stats.due}</b><small>Due now</small></div><div><b>{stats.mastered}</b><small>Mastered</small></div></div>
        <button className="complete-topic" onClick={leaveSession}>Back to Flashcards</button>
      </section>
    </div>;
  }

  return <div className="page flashcards-page">
    <section className="curriculum-intro">
      <div className="eyebrow"><Layers size={14}/> ACTIVE RECALL ENGINE</div>
      <h1>Flashcards</h1>
      <p>Short, high-yield recall sessions built around focused, clinically relevant facts.</p>
    </section>
    <section className="flash-stats">
      <div><b>{stats.due}</b><small>Due today</small></div>
      <div><b>{stats.fresh}</b><small>New cards</small></div>
      <div><b>{stats.learning}</b><small>Learning</small></div>
      <div><b>{stats.mastered}</b><small>Mastered</small></div>
    </section>
    <section className="flash-start-panel">
      <div className="flash-start-copy"><div className="eyebrow"><Sparkles size={13}/> YOUR DAILY MOMENTUM</div><h2>Make a little progress every day.</h2><p>Choose a short session. Your next review is scheduled from your recall rating.</p></div>
      <div className="flash-session-size"><span>Session size</span>{sessionSizes.map(option => <button key={option.value} className={sessionSize === option.value ? 'active' : ''} onClick={() => setSessionSize(option.value)}>{option.label}{option.value !== 'all' && <small>cards</small>}</button>)}</div>
      <div className="flash-start-actions">
        <button className="complete-topic" disabled={stats.due === 0} onClick={startDaily}><RotateCcw size={15}/> Review due cards ({stats.due})</button>
        <button className="secondary-action" disabled={stats.fresh === 0} onClick={startNew}><BookOpen size={15}/> Learn new cards</button>
      </div>
      {stats.due === 0 && <small className="flash-no-due">You are up to date. Start a new deck or come back when your next cards are due.</small>}
    </section>
    <section className="flash-deck-section">
      <div className="section-heading"><div><div className="eyebrow">STUDY BY CURRICULUM</div><h2>Topic decks</h2></div><span className="quest-count">{stats.total.toLocaleString()} cards</span></div>
      <div className="flash-deck-tools">
        <div className="flash-search"><Search size={15}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a topic…"/></div>
        <select value={activeWorld || 'All'} onChange={event => setActiveWorld(event.target.value === 'All' ? null : event.target.value)}><option value="All">All worlds</option>{decks.map(deck => <option key={deck.world} value={deck.world}>{deck.world}</option>)}</select>
      </div>
      {visibleDecks.length === 0 ? <div className="exam-empty">No flashcards match this search yet.</div> : visibleDecks.map(deck => {
        const deckCardCount = [...deck.highYieldTopics, ...deck.topics].reduce((sum, topic) => sum + topic.cards.length, 0);
        const renderTopic = (topic: typeof deck.topics[number]) => {
          const due = topic.cards.filter(card => progress[card.id] && Date.parse(progress[card.id].dueAt) <= Date.now()).length;
          const childLabel = topic.topic.replace(/\s+High Yield$/i, '');
          return <button key={topic.topic} onClick={() => startTopic(deck.world, topic.topic)}><span><b>{childLabel}</b><small>{topic.cards.length} cards · {due} due</small></span><span className="flash-topic-arrow">Start →</span></button>;
        };
        return <section className="flash-world" key={deck.world}>
          <header><b>{deck.world}</b><small>{deckCardCount} cards</small></header>
          {deck.highYieldTopics.length > 0 && <section className="flash-high-yield">
            <div className="flash-high-yield-heading"><b>High Yield</b><small>{deck.highYieldTopics.reduce((sum, topic) => sum + topic.cards.length, 0)} cards</small></div>
            <div className="flash-topic-list">{deck.highYieldTopics.map(renderTopic)}</div>
          </section>}
          {deck.topics.length > 0 && <div className="flash-topic-list">{deck.topics.map(renderTopic)}</div>}
        </section>;
      })}
    </section>
  </div>;
}
