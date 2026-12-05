# PLASTQUEST Flashcards — Product and Technical Specification

## Product goal

Turn the Study Room's source-grounded knowledge into a daily, low-friction active-recall habit. A learner should be able to make useful progress in approximately 3–10 minutes without reopening a long lesson.

Flashcards complement Study Room; they do not replace lessons, section Reveal Answer checkpoints, final Knowledge Checks, Case Arena or AI Oral Exam.

## V1 content source and quality gate

- Generate cards only from structured Study Room lessons with `sourceReviewStatus: reviewed` or `approved`.
- One section-level checkpoint creates one Q/A card.
- Front: the checkpoint question.
- Back: expected answer, followed by the checkpoint explanation when present.
- Preserve lesson, world, section and tags as metadata for filtering and review analytics.
- Do not turn every final MCQ into a second flashcard in V1. The existing MCQ bank remains a separate assessment format; duplicating it would inflate the queue and blur the distinction between recognition and free recall.
- Never generate cards from free-text search snippets, unreviewed pilot text or AI guesses.
- Card IDs are stable: `lessonId::sectionId`. Editing the source checkpoint updates the card content without losing its review history.

## Learner experience

### Entry points
- Dedicated Flashcards navigation item.
- Dashboard Daily Review panel showing due cards and available new cards.
- Topic decks grouped by the Study Room's existing worlds and lesson topics.

### Session sizes
- 5 cards: approximately 2–3 minutes.
- 10 cards: approximately 4–6 minutes.
- 20 cards: approximately 8–10 minutes.

### Session flow
1. Show one question without its answer.
2. Learner thinks or speaks the answer.
3. Reveal answer and explanation on demand.
4. Learner rates recall: Again, Hard, Good or Easy.
5. Move to the next card and show a concise completion summary.

### Session selection
- Daily Review prioritises due cards, oldest due first.
- Topic decks prioritise due cards, then new cards, then future cards if the selected topic has no due/new cards.
- New Cards starts with unseen cards only.
- No forced daily target or streak-loss penalty; short, repeatable sessions should feel achievable.

## Scheduling model (initial SM-2-inspired scheduler)

- Again: reset repetitions, add one lapse, reduce ease factor (minimum 1.3), schedule a retry in 10 minutes.
- Hard: schedule 1 day on first recall; otherwise grow the previous interval by about 1.2; reduce ease factor modestly.
- Good: 1 day initially, 3 days on the second successful recall, then multiply by ease factor.
- Easy: 4 days initially, then grow more quickly and increase ease factor modestly.
- Ease factor is bounded between 1.3 and 3.0.
- Mastered is a display state (at least 5 successful repetitions and a 21-day interval), not permanent retirement; mastered cards can still become due.

This is an intentionally transparent first scheduler, not a claim to implement the full FSRS algorithm. Scheduling can be upgraded after real learner data and usability feedback.

## Progress, identity and sync

- Review state is stored under the account-scoped PLASTQUEST AppState as `flashcardProgress[cardId]`.
- It is included in the existing progress snapshot and merged by latest `lastReviewedAt` during local/cloud reconciliation.
- Do not use the legacy global `plastquest-spaced-review-v1` key as the canonical flashcard store: it is not account-scoped.
- Existing cloud progress sync is used when the learner is signed in and the configured Worker/D1 sync is available. Local progress remains usable when offline or signed out.
- A database migration is not required for the first version because the progress snapshot is schema-versioned JSON.

## Engagement and anti-farming

- Flashcard recall contributes to the existing review count and daily review activity.
- Award at most 1 local XP per card per UTC day for a non-Again rating; use the same stable idempotency key for server ranking events.
- Again is valuable learning feedback but does not award XP.
- Do not reward repeated flips, reveal clicks or restarting a session.
- Keep XP/engagement separate from mastery. A rating is learner-reported recall, not proof of clinical competence.

## V1 scope implemented

- Structured, source-reviewed Q/A card catalogue.
- Account-state spaced-repetition records and four recall ratings.
- 5/10/20-card sessions.
- Daily due review, new-card sessions and topic decks.
- Dashboard entry point and cloud snapshot merge support.
- Responsive desktop/mobile UI.

## Later product phases

1. Add cloze cards for lists, classifications and anatomy relationships, only when the content can be generated and checked reliably.
2. Add image-based anatomy/flap/vascular recognition cards with licensed or original visuals and appropriate labels.
3. Add short-answer and clinical-decision cards for board-level reasoning.
4. Add adaptive sessions that mix overdue, weak, new and recently learned cards.
5. Add weekly retention analytics: due completion, recall quality, lapse rate, retention by topic and confidence calibration.
6. Consider optional reminders only after user-controlled preferences and notification infrastructure exist.

## Acceptance checks

- Answers remain hidden until the learner taps Reveal Answer.
- The explanation is displayed only after reveal.
- All four ratings update the card's due date correctly.
- A new card enters the learning schedule only after its first rating.
- Card history survives refresh and account progress restore/merge.
- Different accounts do not share flashcard progress.
- No unreviewed lesson is included in the V1 catalogue.
- Daily Review, New Cards and topic-deck sessions all work when their eligible queues are empty or non-empty.
- Repeated reveal/flip actions do not award XP.
