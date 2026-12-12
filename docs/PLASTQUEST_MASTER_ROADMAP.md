# PLASTQUEST Master Product Roadmap
**Status:** Living roadmap — authoritative continuation point  
**Last updated:** 2026-12-06 — Breast flashcard distribution audit  
**North star:** Become the most useful plastic surgery learning platform across the learner journey—from first exposure to plastic surgery through residency, fellowship, specialist practice, and board preparation.

> PLASTQUEST is a knowledge and clinical-reasoning platform first, an exam simulator second, and a game that makes consistent learning rewarding throughout.

## 0. Product principles (non-negotiable)
- **Breadth before exam-only optimisation:** Oral Exam remains important, but cannot dominate the product.
- **Teach, then test:** curriculum lessons must exist before expecting users to perform in AI mock exams.
- **Source-grounded:** use the five-source library and source hierarchy below. Distinguish direct source content, synthesis, and AI-generated practice. Never fabricate chapter/page references.
- **One standard learner path:** do not expose Beginner/Core/Advanced/Board content-level selectors. Keep lessons coherent and complete for all learners; difficulty tags are descriptive only.
- **No learner-level UI or filtering:** all questions remain accessible to every learner. Difficulty is a descriptive tag, not a filter. Learners should be allowed to attempt harder questions and learn from mistakes.
- **Progress means learning evidence:** reading, recall, application, explanation, clinical decisions, oral performance, and spaced retention are separate signals.
- **XP rewards meaningful actions:** prevent XP farming; reward completion, accuracy, improvement, streak consistency, and mastery.
- **Build incrementally:** small commits, build checks, and verification. Never claim a feature is live without checking.
- **Subscription must feel earned:** users should see value in a free tier and clear, compelling advanced features—not paywalls around an empty curriculum.

## 0.1. Separation of Study Room and Case Arena (mandatory product boundary)
This separation is authoritative and must be checked before every content task.

### Study Room — textbook curriculum
- Study Room is for systematic topic learning and topic-linked Knowledge Check questions.
- The canonical sequence is the chapter order of Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition, organised by its seven parts.
- The canonical five-source library supports and enriches the relevant textbook topic; it does not reorder the Study Room curriculum.
- Each Study Room topic has its own lesson and original Knowledge Check bank. Q&A/Pearls questions are reinforcement mapped to the same textbook topic, not a separate sequence.
- Do not use Case Review case numbers, case order, or oral-exam scenarios to decide the next Study Room topic.
- Before adding a new Study Room topic, verify the next chapter in Essentials and check whether a topic already exists under a different label. Do not create a duplicate standalone topic for a case vignette already covered by a textbook chapter.
- Study Room currently has priority in the active development workflow.

### Case Arena — case-book and clinical case practice
- The *Plastic Surgery Case Review: Oral Board Study Guide* and the user's EBOPRAS case book belong in Case Arena.
- Case Arena is a separate case-based learning space for progressive disclosure, structured case presentation, history, examination, investigations, diagnosis, decision-making, treatment, operative strategy, complications and follow-up.
- Preserve the source case numbers and case-book sequence in Case Arena where applicable.
- Case Arena cases must not be inserted into the Study Room chapter sequence or used to determine the next Study Room lesson.
- A case may be linked to one or more Study Room topics for reinforcement, but the case itself remains in Case Arena.
- AI-generated cases must be labelled as generated and distinguished from source-book cases.

### Continuation checklist
1. Identify which product area is being worked on: Study Room or Case Arena.
2. If Study Room: inspect Essentials chapter sequence and continue with the next uncompleted chapter/topic.
3. If Case Arena: use the case-book sequence and case-specific source material.
4. Update only the relevant product-area status and cross-links; never merge the two sequences.
5. If a source case also represents a textbook topic, teach the topic in Study Room according to Essentials and place the case scenario in Case Arena.

## 0.2. Continuation, working method & chat handoff protocol (authoritative)

This section is mandatory at the beginning and end of every PLASTQUEST work session. The roadmap is the durable source of truth; a new ChatGPT conversation must resume from this file and the GitHub repository, not from conversational guesswork.

### How to resume after a chat limit or in a new conversation
1. Fetch and read this roadmap, especially the latest dated work-log entry and the next-topic instruction.
2. Confirm the current repository state from GitHub. Never assume the previous conversation's last edit was saved or that a CI run passed.
3. Identify the product area. The active workstream is **post-curriculum Study Room content review**. Trauma & Emergency's 12-topic pathway is complete; do not reopen it as the active sequence. The Essentials textbook ends at Chapter 127, so there is no next textbook chapter.
4. Since Essentials is complete through Chapter 127, do not invent a next chapter. Select the next existing lesson from the documented review queue, inspect its approved source material and current implementation, and audit/revise it in place; create no duplicate topic.
5. Reopen the exact relevant user-library sources before writing: Janis Essentials (primary), Q&A Companion and Pearls (reinforcement), UEMS 2024 (competency mapping). Do not use web research for ordinary lesson writing. If external verification is specifically requested or a source gap is identified, label it separately and do not silently blend it into source-derived content.
6. Review the relevant source chapter and Q&A explanations, then map UEMS coverage. Never invent page ranges, competencies or source facts. If a point is absent, state that internally rather than filling the gap.
7. Create original learner-facing teaching and original MCQs. Keep the source's scope, terminology and framing. Do not copy source questions or long passages.
8. Audit every section and every question: unique stable IDs, supported section kinds, no duplicate content, five options, valid answer index, meaningful explanation, and a valid section checkpoint with its answer hidden until the learner requests reveal; related concepts may appear in the teaching text and are not a reason to remove or suppress the checkpoint.
9. Remove learner-facing source attribution ("according to Janis", "the chapter says", "which item is in UEMS", page/chapter references). Source mapping and provenance belong in `docs/content-reviews/*.md` and internal lesson metadata only.
10. Check `src/App.tsx`: import, Study Room renderer route and direct availability entry. Avoid duplicate imports, routes or curriculum topics.
11. Update the lesson, internal content-review document and this roadmap in GitHub. Fetch the latest SHA before every file update.
12. Run and verify all three CI gates: `npm install`, `npm run build`, `npm run worker:check`. Inspect job steps/logs if anything fails; fix and rerun. Do not mark Interactive/released until all three pass.
13. Defer per-lesson visual QA. Mobile/desktop visual acceptance and shared-renderer regression review are project-wide final-stage tasks, unless a specific functional bug is reported.
14. End the session by recording: files changed, source mapping, section/question counts, App integration status, CI run ID and exact result, current release status, and the next chapter/topic.

### Content and product rules that must survive conversation changes
- Study Room order follows Janis Essentials, not the order of oral-board cases or Q&A questions.
- The canonical five-source Markdown library is the agreed content basis: Janis is primary, Q&A/Pearls reinforce, Case Review supports Case Arena, and UEMS ETR 2024 maps competencies.
- Learner-facing content is English. User-facing project discussion and implementation updates are Turkish.
- One standard learner path; no Beginner/Core/Advanced content-level selector.
- No duplicate topic names or repeated lesson content; inspect existing topic tree first.
- No source-attribution phrasing in learner-visible prose, prompts or questions.
- Knowledge Check explanations must teach clinical reasoning, not merely restate the answer.
- Never leave a topic as "In development" when it is meant to be a released Study Room lesson; don't hide unresolved content gaps.
- Keep LessonRenderer regression requirements: no stray numeric zero at section end, no repeated Reveal Answer, and valid section checkpoints remain visible even when related concepts appear in the teaching text, with answers hidden until reveal.
- Visual review remains deferred to the project-wide end-stage gate.

### Session handoff block — update this at every session end
- **Active product area:** Study Room.
- **Active workstream:** Resume the textbook-ordered Study Room curriculum after closing the Global Study Room Coverage Audit. The audit is complete: 145 visible topics, Knowledge Search and routes reconcile; DFSP is intentionally deferred as internal/unmapped due to the approved-source gap. Trauma & Emergency's 12-topic pathway is complete and is not the active sequence.
- **Last completed Essentials chapter:** Noninvasive Body Contouring, Chapter 127. The active Global Audit is a cross-cutting remediation pass after the final Essentials chapter; it does not reorder the textbook sequence.
- **Current topic in progress:** No uncompleted chapter remains in *Essentials of Plastic Surgery*, 3rd edition: Chapter 127, Noninvasive Body Contouring, is the final chapter. Do not invent a Chapter 128. The active phase is the independent clinical/editorial review queue for existing Study Room lessons. Basics of Flaps and Perforator Flaps have completed implementation QA; both remain `inspected`, not clinically approved. Perforator Flaps is version 0.1.1 with 8 sections and 14 five-option Knowledge Checks, and is mapped to Janis Chapter 5 (pp. 57–68), Q&A Companion Chapter 5 (pp. 46–53) and UEMS 2024 (pp. 134–135). Microsurgery implementation QA is complete (13 five-option questions; seven section checkpoints; UEMS mapping; Study Room route). The next existing review-queue item is Biomaterials (Foundations; preserve the established sequence). Benign and Premalignant Skin Lesions, Soft-tissue Sarcoma, Melanoma and Non-melanoma Skin Cancer remain separate as documented. DFSP is intentionally deferred.
- **Current implementation:** Benign and Premalignant Skin Lesions has 10 sections and 12 Knowledge Checks. Soft-tissue Sarcoma has 10 sections, 12 Knowledge Checks and an oral challenge. Basics of Flaps has 8 sections and 14 five-option Knowledge Checks (version 0.1.1). Its direct Study Room route, Knowledge Search topic and Foundations source-crosswalk node are registered. Janis Chapter 4 (pp. 33–55), Q&A Companion Chapter 4 (pp. 29–45) and UEMS 2024 pages 104–105 and 134–135 are mapped. Perforator Flaps has 8 sections and 14 five-option Knowledge Checks (version 0.1.1), including freestyle, propeller and keystone flaps. Its Study Room route and Medical Search topic are registered. Janis Chapter 5 (pp. 57–68), Q&A Companion Chapter 5 (pp. 46–53) and UEMS 2024 pages 134–135 are mapped. Both lessons remain `inspected`, not clinically approved; both crosswalk nodes are `source-mapped`. Independent clinical approval and learning-ready status remain pending.
- **Current files:** `src/LearningEngine/lessonSchema.ts`; `src/LearningEngine/softTissueSarcomaLesson.ts`; `src/App.tsx`; `src/components/KnowledgeSearch.tsx`; `src/data/lessonSearchIndex.ts`; `src/data/sourceCrosswalk.ts`; `docs/content-reviews/BENIGN_PREMALIGNANT_SKIN_LESIONS_REVIEW.md`; `docs/content-reviews/SOFT_TISSUE_SARCOMA_REVIEW.md`; `docs/content-reviews/BASICS_OF_FLAPS_REVIEW.md`; `docs/content-reviews/PERFORATOR_FLAPS_REVIEW.md`; this roadmap.
- **Next action:** continue the independent clinical/editorial review queue for existing lessons. Wound Healing's implementation QA is complete and recorded in `docs/content-reviews/WOUND_HEALING_MCQ_REVIEW.md`; its source status remains inspected, not clinically approved. The Complex Wound Management review is complete at implementation-QA level and recorded in `docs/content-reviews/COMPLEX_WOUND_MANAGEMENT_REVIEW.md`; its source status remains inspected, not clinically approved. The Sutures and Needles implementation QA pass is complete and recorded in `docs/content-reviews/SUTURES_AND_NEEDLES_REVIEW.md`; CI run `47421216424` passed all three gates. The Basics of Flaps implementation QA pass is complete and recorded in `docs/content-reviews/BASICS_OF_FLAPS_REVIEW.md`; version 0.1.1 has 8 sections and 14 five-option Knowledge Checks, its App route/search registration and UEMS source mapping are verified, and CI run `47423554681` passed `npm install`, `npm run build` and `npm run worker:check`. Its lesson source status remains `inspected` and its crosswalk status is `source-mapped`; it is not clinically approved or learning-ready. The Perforator Flaps implementation QA pass is complete and recorded in `docs/content-reviews/PERFORATOR_FLAPS_REVIEW.md`; version 0.1.1 has 8 sections and 14 five-option Knowledge Checks. Seven answer-revealing inline checkpoints were removed, the freestyle/propeller/keystone section was added, and UEMS 2024 pp. 134–135 was mapped. The existing App Study Room import/route and Medical Search topic were verified. The lesson remains `inspected` and its crosswalk is `source-mapped`, not clinically approved or learning-ready. CI run `47425526590` passed `npm install`, `npm run build` and `npm run worker:check`. Tissue Expansion (Essentials Chapter 6) implementation QA is complete and recorded in `docs/content-reviews/TISSUE_EXPANSION_REVIEW.md`; the existing seven section-level checkpoints are preserved with learner-controlled answer reveal, the end-of-lesson bank has 13 five-option questions, and Janis Chapter 6, Q&A Companion Chapter 6 and UEMS 2024 pp. 67 and 76 are mapped. The lesson remains `inspected`, not clinically approved, and its crosswalk is `source-mapped`. The next existing review-queue item is Microsurgery. Do not create a duplicate lesson or change the Study Room sequence. Continue with remaining lessons still marked `inspected`/`source-mapped`, verify claims and Knowledge Checks against approved book files and UEMS 2024, and do not upgrade anything to `approved` without independent clinical review. The textbook itself is complete through Chapter 127. Do not reopen the Global Coverage Audit unless new route/search/source evidence appears. Keep DFSP internal/unmapped until an approved Study Room source is directly inspected. Preserve all existing lesson rules: approved source files only, no web-derived teaching content, no learner-facing source references, and the established lesson/question standards. The 160-question Aesthetic Surgery explanation audit is technically validated by CI run `47417673086`; desktop/mobile visual acceptance remains part of the final project-wide gate.
- **Last completed Essentials chapter:** Noninvasive Body Contouring (Chapter 127, Janis pp. 1797–1803; Q&A pp. 1138–1143; UEMS Energy-Based Devices p. 147).


### Pearls of Wisdom flashcard provenance — internal only
- Pearls of Wisdom is an internal source used to curate and verify original flashcard prompts, answers and explanations. Do not display source attribution to learners anywhere in the Flashcards experience: no book title, chapter, page, edition, citation string, or wording such as “Source: Pearls of Wisdom”.
- Keep provenance fields (source title, chapter, pages, edition and source-review status) in internal card metadata and documentation for editorial traceability; they are not learner-facing content.
- Clinical review/validation status is a separate editorial state from source provenance. If shown to learners, it must be displayed independently and must never reveal the underlying source citation. Never label a card clinically validated without the required review evidence.
- This rule applies to the question side, answer/reveal side, explanations, deck descriptions, tooltips and all responsive layouts. Add a regression check so source metadata cannot accidentally leak into the learner UI.

## 1. Canonical five-source library & hierarchy

1. **Primary teaching source:** Jeffrey E. Janis — *Essentials of Plastic Surgery*, 3rd ed. (2022) Markdown.
2. **Assessment companion:** Alex P. Jones and Jeffrey E. Janis — *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023) Markdown.
3. **Board-review supplement:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* Markdown.
4. **Case-practice source:** *Plastic Surgery Case Review: Oral Board Study Guide* (2014) Markdown — Case Arena and case-based oral practice.
5. **Competency audit:** UEMS European Training Requirements for Plastic, Reconstructive and Aesthetic Surgery (ETR 2024) Markdown.

### Source rules
- Janis Essentials is the primary teaching backbone.
- The Q&A Companion supports assessment design and examinable angles; Pearls of Wisdom reinforces board-level knowledge; neither silently overrides the primary text.
- Case Review is for case-based clinical application and exam practice; preserve its case sequence where applicable and flag dated recommendations.
- UEMS ETR 2024 maps competencies and coverage; it is not a substitute for textbook teaching or a detailed operative algorithm.
- External research is explicitly labelled as supplementary and used only for updates, verification or identified gaps.
- Topic metadata tracks source location, direct content inspection, chapter/page mapping, UEMS mapping, review status, reviewer, version and last-reviewed date.
- Copyright-aware implementation: create original summaries, explanations, teaching structures, quizzes and feedback; do not expose large verbatim copyrighted passages or reproduce source question banks wholesale.

## 2.0. Lesson rendering and active-recall quality gate (mandatory)
Before publishing or modifying any Study Room lesson, verify the shared renderer and representative lessons on desktop and mobile. This is a platform-wide rule, not a lesson-specific styling preference.
- Never allow conditional JSX expressions based on array lengths (for example, `items.length && ...`) to render a bare numeric `0` when the collection is empty. Use an explicit boolean condition.
- A Knowledge checkpoint must test recall, not repeat the teaching text. Its prompt must be a genuine question or cue, and its expected answer must add information rather than duplicate the prompt or content already visible in that section.
- Do not render a checkpoint when its answer is identical to, or already disclosed in, the section content or bullets. Keep a single clear answer reveal; do not display the same answer both before and after reveal.
- Audit every existing lesson that uses the shared renderer, not only the lesson currently being authored. Check empty bullets, optional arrays, checkpoint prompt/answer duplication, section transitions and mobile layout.
- Add or maintain automated regression checks for empty-list rendering and duplicate/disclosed checkpoint answers. A lesson change is not complete until `npm install`, `npm run build` and `npm run worker:check` pass.

## 2. Learning architecture
Every curriculum topic should eventually provide:
1. **Orientation:** why it matters, prerequisite knowledge, learning objectives, difficulty/level.
2. **Core lesson:** definitions, mechanisms, classification, indications, principles.
3. **Anatomy:** layers, blood supply, innervation, landmarks, danger zones, functional anatomy.
4. **Assessment:** history, physical examination, investigations, interpretation, classifications.
5. **Decision framework:** timing, priorities, indications/contraindications, options, decision branches.
6. **Technique/operative principles:** planning, steps at educational level, technical pearls, pitfalls.
7. **Complications:** prevention, recognition, immediate response, definitive management.
8. **Outcome/follow-up:** rehabilitation, patient counselling, function, aesthetic outcome, recurrence.
9. **Visual learning:** diagrams, anatomy illustrations, algorithms, comparison tables, surgical planning visuals.
10. **Active recall:** flashcards, cloze, short-answer, MCQ, image-based recognition.
11. **Clinical application:** cases with progressive disclosure and decision checkpoints.
12. **Teach-back/oral:** explain to a colleague, structured presentation, examiner challenge.
13. **Spaced review:** schedule based on performance, confidence, and forgetting.
14. **Source and provenance:** source links/metadata, review state, uncertainty flags.

## 3. Learner journeys & content depth
### Beginner / medical student
- Plain-language orientation, vocabulary, anatomy foundations, why/how explanations.
- Guided pathways and prerequisite recommendations.
- Low-pressure quizzes and basic cases.

### Junior resident
- Practical consult framework, assessment, investigations, priorities, common operations/reconstruction principles.
- “What should I do next?” decision checkpoints.
- Common complications and on-call scenarios.

### Senior resident / fellow
- Complex decision-making, alternative options, trade-offs, evidence, operative planning, salvage strategies.
- Difficult cases, complications, advanced anatomy and flap selection.

### Specialist / board candidate
- Rapid revision, advanced case debates, nuanced indications, evidence updates, oral/board simulation.
- UEMS/EBOPRAS coverage map and timed exam tracks.

## 4. Product pillars
### A. Curriculum / Knowledge Hub (highest priority)
- Comprehensive, searchable master curriculum.
- Curriculum organised by Essentials' seven parts plus cross-cutting Trauma & Emergency.
- Filters: anatomy, procedure, condition, exam relevance, duration, source status. Do not add a learner content-level filter.
- Topic pages with consistent lesson template and learning objectives.
- Topic coverage and source-mapping dashboard.
- Bookmark, notes, highlights, personal learning path.
- Content status: Unmapped → Source-mapped → Draft → Reviewed → Learning-ready → Updated/Needs review.

### B. Study Room / Lesson Engine (highest priority)
Study Room becomes the active learning workspace—not an empty page.
- Read/learn mode with progressive sections and beautiful visual hierarchy.
- One standard lesson path for every learner; use clear explanations, clinical examples and feedback rather than learner-level toggles.
- “Explain simply”, “Deep dive”, “Compare options”, “Clinical pearl”, “Pitfalls”, “Exam focus” tools.
- AI tutor chat grounded in the selected topic and source excerpts; show when the answer is synthesis or external.
- Ask a question at any point; tutor should preserve the current topic context.
- Generate a session plan: 10-, 25-, or 60-minute learning session.
- End-of-lesson knowledge check and summary.
- Track section completion, time, recall performance, and confidence separately.

### C. Recall / Question Engine
- MCQ, single-best-answer, multi-select, short answer, cloze, image recognition, oral recall.
- Q&A Companion and Pearls topics mapped to curriculum.
- Adaptive difficulty and explanations for all options.
- Question provenance and quality review.
- Mistake notebook and “why I got this wrong” tags.
- Generate new practice only from grounded topic material; label AI-generated items.

### D. Clinical Case Arena
- Progressive case presentation: initial complaint → history → examination → investigations → diagnosis → plan → operative strategy → complications/follow-up.
- Reveal information in stages; score prioritisation and reasoning, not just final answer.
- Branching decisions with rationale.
- Case levels: beginner guided, resident, advanced, board.
- Source-based cases and AI-generated cases clearly distinguished.
- Existing case bank and facial trauma/boss cases retained and expanded.

### E. AI Oral Exam / Boss Exams (keep strong; rebalance)
- Continue examiner simulation, one question at a time, timed stations, rubric feedback.
- Topic-specific and integrated cases.
- Targeted weak-point missions use rubric-specific scoring when possible.
- Examiner style settings: supportive, standard, strict.
- Answer structure coach and feedback examples.
- Oral exam becomes one activity within a topic learning loop, not the only learning content.

### F. Personal mastery / adaptive learning
- Topic mastery evidence: lesson completion, recall, MCQ, case, oral, spaced retention.
- Confidence calibration: confident-but-wrong is a priority.
- Review queue (due today, overdue, weak, recently learned).
- Forgetting curve/spaced repetition with transparent scheduling.
- Weak points are temporary, contextual signals.
- Adaptive curriculum: recommend next topic, prerequisites, review, and challenge.
- Learning analytics: accuracy, retention, improvement, time-to-mastery; avoid vanity metrics.

### G. Gamification / XP / competitive layer
- XP is unified across learning activities with an anti-farming policy.
- Reward first meaningful completion, correct recall, case reasoning, oral performance, improvement, streaks, review, and mastery.
- Separate **XP/Level** (engagement/progression) from **Mastery** (evidence).
- Skill tree reflects activity evidence; no skill unlock based solely on clicks.
- Quests: daily, weekly, curriculum, adaptive weak-point, team, seasonal.
- Mission chains: Learn → Recall → Apply → Explain → Challenge → Review/Mastery.
- Boss exams: integrated high-stakes checkpoints with rewards and unlocks.
- Achievements, badges, cosmetic profile items, titles, streak protection/forgiveness.
- Leaderboards: friends, cohort, specialty track, weekly season; opt-in and fair, no pay-to-win.
- Team competitions, study groups, challenges, and collaborative case discussions.
- XP anti-abuse: daily caps for repeated activity, diminishing returns, duplicate question detection, quality thresholds, server-side validation after accounts.

### H. Community / social
- Study cohorts and residency groups.
- Peer oral practice, case discussion, challenge rooms.
- Share study plans and achievements.
- Moderation, reporting, privacy controls, verified professional profile options.
- No patient-identifying data; strict case anonymisation reminders.

### I. Accounts, cloud, mobile & subscription
- Authentication, onboarding, learner level/goals, profile.
- User-scoped cloud progress and sync, conflict handling, backup.
- Privacy, export/delete, consent, terms, disclaimers, support.
- Subscription entitlements validated server-side.
- Free tier that demonstrates value; paid tier unlocks deeper content, AI tutor limits/advanced modes, adaptive plans, advanced cases, analytics, and exam tracks.
- Avoid promising production billing/account infrastructure before end-to-end verification.
- App Store/PWA readiness, accessibility, offline learning, notifications, localisation.

### J. Content operations / quality control
- Admin CMS for topics, source mappings, versions, review state, correction reports.
- Editorial workflow: draft → source-check → clinical review → publish → review date.
- AI content pipeline with grounded source excerpts and provenance.
- Reviewer checklist, clinical safety flags, version history.
- Usage analytics to find confusing lessons and missing content.
- Content freshness review for rapidly changing topics.

## 5. XP & mastery framework (design target)
XP rewards (tune after analytics):
- Read/complete a lesson section: small XP, once per section/version.
- Lesson knowledge check: accuracy-scaled XP.
- Recall session: accuracy + streak + difficulty.
- Case Arena: reasoning rubric, completeness, decision quality.
- Oral Exam: rubric-based score, improvement bonus.
- Spaced review: due-item completion and retention bonus.
- Topic mastery: substantial one-time reward after multi-modal evidence.
- Boss exam: large reward, first clear and improvement bonus.
- Weekly quest chain: bonus for diverse activity, not repetition.

Mastery should require evidence from at least multiple modalities; suggested initial rule for a topic:
- Lesson exposure/completion,
- Recall threshold,
- Case/application threshold,
- and a later spaced review.
Oral evidence is optional unless topic/track specifically requires it.
Do not let users farm XP by repeatedly clicking “complete” or replaying easy questions.

## 6. Roadmap phases and gates
### Phase 0 — Product continuity & technical foundation
**Status:** In progress / prototype.
- [x] Product vision and source policy documentation.
- [x] Master curriculum audit and seven-part navigation scaffold.
- [x] Core gamification, XP, progression, achievements, skill tree.
- [x] AI Oral Exam and structured rubric history.
- [x] Weak-point signals and adaptive mission engine.
- [x] Build/CI checks established.
- [ ] Confirm full repo architecture and persistence limitations.
- [ ] Establish content-data schema and stable IDs.
- [ ] Add a single authoritative roadmap/status file and use it at every continuation.
**Gate:** app build stable, roadmap/status updated, progress persistence understood.

### Phase 1 — Curriculum & Knowledge Hub (NEXT; highest priority)
1. Audit current curriculum UI and data against the master audit.
2. Build complete searchable curriculum tree and filters.
3. Connect topics to stable IDs, levels, prerequisites, source mappings.
4. Create topic overview pages and content status.
5. Add coverage dashboard (Essentials chapters + UEMS competency audit).
6. Ensure “Curriculum” navigation actually opens and teaches, not just lists.
**Gate:** every curriculum domain navigable; clear topic-level learning entry point; content status honest.

### Phase 2 — Study Room / Content Engine (NEXT AFTER CURRICULUM SCAFFOLD)
1. Implement reusable lesson schema and rendering.
2. Pilot 3 high-quality source-grounded modules:
   - Wound healing
   - Reconstructive principles / complex wounds
   - Flaps and flap selection
3. Each pilot includes core lesson, anatomy/principles, algorithms, pitfalls, recap, active recall, case, source metadata.
4. Keep one standard content presentation; difficulty labels remain descriptive and never filter or hide knowledge-check questions.
5. AI tutor contextual Q&A with source-grounding/provenance.
6. Add lesson notes, bookmarks, progress and review scheduling.
**Gate:** a learner can study a topic end-to-end without leaving the app; content quality validated before scaling.

### Phase 3 — Recall & adaptive learning
1. Build flashcard/recall engine and question types.
2. Map Q&A Companion and Pearls coverage.
3. Error notebook and confidence scoring.
4. Spaced repetition/review queue.
5. Adaptive recommendation system.
**Gate:** recall data feeds mastery, weak points, missions, and review schedule.

### Phase 4 — Clinical Case Arena 2.0
1. Guided case workflow with checkpoints.
2. Investigation selection and interpretation.
3. Differential diagnosis and classification.
4. Treatment and reconstructive planning.
5. Complications/follow-up branches.
6. Rubric and source traceability.
**Gate:** cases test application and reasoning with transparent feedback.

### Phase 5 — AI Tutor & clinical reasoning
1. Grounded topic tutor.
2. “Teach me”, “explain simply”, “compare”, “quiz me”, “challenge me”, “make a study plan”.
3. Source citations/quotes only within copyright-safe limits.
4. Explicit confidence and uncertainty.
5. Guardrails for patient-specific requests and emergencies.
**Gate:** reliable, useful, grounded tutor; evaluate quality against expert-reviewed test prompts.

### Phase 6 — Gamification 2.0
1. Unified activity-to-XP ledger and anti-farming.
2. Multi-modal mastery rules.
3. Mission chains with persistent stages.
4. Topic completion rewards.
5. Daily/weekly/curriculum quests.
6. Boss progression and unlocks.
7. Leaderboards/seasons/team challenges.
**Gate:** engagement supports learning and does not distort clinical quality.

### Phase 7 — Community & competition
1. Cohorts and study groups.
2. Peer challenge rooms.
3. Team quests.
4. Leaderboards with opt-in/privacy controls.
5. Moderation, reporting, and safety.
**Gate:** safe social features and fair scoring.

### Phase 8 — Accounts, cloud sync & monetization
1. Authentication and onboarding.
2. Cloud persistence and sync.
3. User profile and goals.
4. Subscription model and server-side entitlements.
5. Free/paid value design.
6. Privacy/legal/support.
7. Analytics and retention experiments.
**Gate:** subscription and sync verified end-to-end; no UI-only security.

### Phase 9 — Launch readiness
- UX polish and accessibility.
- Performance, mobile, offline behaviour.
- Content review and coverage audit.
- Security and privacy review.
- App Store/PWA packaging and submission assets.
- Beta testing with residents, fellows, and specialists.
- Feedback, crash reporting, analytics, support process.
- Release checklist and rollback plan.

## 7. First execution backlog (ordered)
### Sprint 1: Curriculum scaffold audit & UI
- Inspect current Curriculum, Study Room, topic data, routing, and progress state.
- Compare against roadmap and existing curriculum audit.
- Build missing navigation/search/filters and stable topic records.
- Keep the learning interface simple; do not add learner-level selectors unless adaptive content delivers a proven user benefit.
- Create a topic detail shell with objectives, source status, and learning activities.
- Add dashboard entry points: Continue learning, recommended next, review due.

### Sprint 2: Lesson schema & rendering
- Define typed lesson schema.
- Build attractive, readable lesson renderer with sections, callouts, comparison tables, algorithms, images/diagram slots, and key takeaways.
- Add progress per lesson.
- Build source/provenance panel.
- Create the first source-reviewed lessons.

### Sprint 3: Three flagship modules
- Wound healing.
- Complex wounds / reconstructive planning.
- Basics of flaps / flap selection.
- For each: one clear source-grounded lesson; recall; clinical case; oral challenge; review. Add optional deeper content inline only when it improves the learning experience, not as a level-toggle system.

### Sprint 4: Recall and XP integration
- Add question/flashcard activity.
- Tie XP to quality and first completion.
- Feed wrong answers to weak-point tracking.
- Add due review to dashboard.

### Sprint 5: Case Arena integration
- Make topic lessons launch cases and cases return mastery evidence.
- Case scoring with reasoning rubrics.

## 8. Definition of done for a learning module
- Stable topic ID and prerequisites.
- Objectives and audience level.
- Source metadata and exact mapping status.
- Content reviewed against primary source.
- Clear distinction between source content and supplementary synthesis.
- Lesson UI works on mobile and desktop.
- Recall questions with explanations.
- At least one case/application activity.
- Optional oral challenge.
- Completion and mastery tracking.
- XP reward is non-farmable.
- Weak-point/review integration.
- Accessibility and loading/error states.
- CI build passes.

## 9. Current implementation snapshot (2026-12-01)
**Built/implemented (verify on branch before relying on this list):**
- XP/levels, daily quests/streak, achievements, skill tree.
- Dashboard progression and specialty mastery.
- AI Oral Exam with structured rubric/history.
- Adaptive missions from weak points/rubric evidence.
- Mission attempts, streak, best score, mastery tracking.
- Case Arena and facial trauma boss content (quality audit exists).
- Curriculum navigation scaffold based on Essentials Parts I–VII plus cross-cutting Trauma.
- Membership architecture documentation exists; production auth/sync/billing must not be assumed.

**Known product gap:**
- Curriculum is primarily a structure/navigation scaffold; rich, source-reviewed lesson content is not yet broadly populated.
- Study Room does not yet function as a comprehensive source-grounded learning engine.
- The app overweights oral simulation relative to teaching, recall, and clinical application.

**Immediate next task:** finish Sprint 1 Curriculum/Knowledge Hub (global search currently implemented; next add curriculum taxonomy metadata, topic-level prerequisites and navigation directly into lessons). Then build Sprint 2 reusable lesson renderer and source-grounded flagship modules. Keep AI Oral Exam intact and integrate it into the broader topic learning loop.

### Sprint 1 progress (2026-12-01)
- [x] Curriculum global search across worlds and topics.
- [x] Topic search within selected world.
- [x] Topic overview panel with objectives, source mapping status, and verified source details where available.
- [x] Direct entry into Study Room and topic-specific oral challenge.
- [x] Distinguish source-reviewed pilot topics from content-in-development topics.
- [ ] Add topic metadata (learner levels, prerequisites, duration, anatomy/procedure tags) and usable filters.
- [ ] Improve search result navigation so selecting a result opens its topic detail directly.
- [ ] Replace generic topic brief with structured lesson content renderer.
- [ ] Audit the full topic registry for duplicate/inconsistent topic names and world mismatches.

## 10. Continuity protocol for new conversations
At the start of any new PLASTQUEST session:
1. Read this file first.
2. Read `docs/product-vision-roadmap.md`, `docs/plastic-surgery-master-curriculum-audit.md`, and `docs/learning-source-policy.md`.
3. Check the latest GitHub commit and Actions build.
4. Check the five source files in Library when content work depends on them.
5. Confirm the current sprint/task and last verified build.
6. Continue from the **Immediate next task**; do not restart planning, drift into unrelated features, or prioritise Oral Exam over the curriculum/content engine without a roadmap reason.
7. After each meaningful implementation, update this roadmap's current snapshot/next task and verify build.


## Continuation update — 2026-12-01
### Curriculum Hub / Lesson Engine progress
- [x] Latest build check for commit `e6a0b982` passed (GitHub Actions run #554).
- [x] Global search results now open the exact selected topic overview, not only its parent world (commit `750e93e6`).
- [x] Added reusable typed lesson data model at `src/LearningEngine/lessonSchema.ts`: learner levels, section types, source provenance/review status, objectives, prerequisites, tags, UEMS mapping, tables, checkpoints, knowledge checks, cases, oral challenge, versioning.
- [x] Added Wound Healing lesson scaffold with content intentionally marked **unmapped** and placeholder sections. It is not yet eligible for completion rewards/mastery.
- [ ] Build verification for latest commits.
- [ ] Add curriculum topic metadata and exact-topic filters.
- [ ] Build UI renderer consuming the lesson schema; connect section completion, review and knowledge checks.
- [ ] Inspect source excerpts and complete Wound Healing content; then mark reviewed only after review.

### Lesson Engine UI progress — 2026-12-01
- [x] Added `LessonRenderer.tsx`: section navigation, section completion progress, learner-level selector, knowledge checkpoint answer reveal, responsive outline, source-status panel.
- [x] Connected Wound Healing scaffold to Study Room.
- [x] Added responsive Lesson Engine styling.
- [ ] Content-level rendering for actual level-specific variants (current level switch is UI scaffolding until variant data is authored).
- [ ] Build verification for integration commits.
- [ ] Next: replace placeholder Wound Healing sections with source-inspected original teaching content; add validated checkpoint and review flow; then reusable lesson records for Complex Wounds and Basics of Flaps.


## 11. Lesson Engine — current implementation notes (2026-12-01)
- Reusable lesson schema and section renderer are implemented and build-verified.
- Wound Healing is connected as a scaffold, not reviewed educational content; it must not award XP/mastery.
- Section navigation, local session completion, checkpoints, outline, and source-status display are implemented.
- Learner-level selector is currently a preview only; content variants are not yet implemented.
- Next engineering tasks: persist section progress safely, add real reviewed content, knowledge-check engine, diagram/visual slots, AI tutor grounding, and connect multi-modal mastery evidence.


## 12. Lesson Engine Sprint — persistent progress & Knowledge Check (2026-12-01)
- Previous sprint build runs #562–#564 all passed.
- Section completion, selected answers, checked feedback, and finished state persist in browser local storage, scoped by lesson ID and version.
- Added reusable knowledge-check schema for single-best-answer and short-answer items, feedback/explanations, and preview-only flags.
- Renderer includes dedicated knowledge-check stage, choices, checking, self-assessed short answers, and score summary.
- Wound Healing scaffold has no reviewed question bank yet; mechanics are implemented, content intentionally empty pending source review.
- Device-local persistence only; cloud sync remains future work. Scaffold does not award XP/mastery.


## Lesson Engine Sprint — build correction & source-grounded content (2026-12-01)
- Knowledge Check Engine and device-local progress persistence were implemented, but CI runs #566 and #567 failed on a JSX syntax error in the lesson table renderer.
- The syntax error was corrected in commit `e42701a4`; run #568 is pending verification. Do not mark this sprint build-verified until it passes.
- Library search confirmed the user-provided Essentials of Plastic Surgery (2022) and Essentials Q&A Companion (2023) source files are available for inspection. Wound Healing content work can proceed against these exact sources; source status must stay conservative until relevant chapter excerpts are inspected.
- Next: verify #568; inspect exact Wound Healing chapter excerpts from the Library; replace scaffold with original source-grounded lesson and reviewed MCQs; then connect learning evidence to mastery/weak-point/review only for reviewed content.


## Mobile Knowledge Check UI Sprint (2026-12-01)
- Commit `76243f27`: mobile-first contrast, full-width answer rows, readable answer text, distinct check-answer CTA, responsive layout and feedback states.
- Commit `28d28d85`: quiz completion progress tracker and numbered jump navigation; states show unanswered, correct, incorrect, or self-assessed answer.
- Commit `3a15efd7`: responsive styling for progress tracker.
- Build #572 (CSS contrast/layout pass) pending at time of roadmap update; subsequent renderer and style commits require their own CI confirmation.


## User-reported mobile finish & reward issues (2026-12-01)
- Fixed the finish-session `Return to Study Room` button's low contrast (white text on pale background) with explicit dark-mode button styling and responsive full-width layout.
- Fixed dashboard reward toast being triggered during account/state hydration: reward notifications now only compare state changes within the same account key; loading saved XP on refresh is not treated as newly earned XP.
- Wound Healing scaffold progress (section completion, checked answers, finished flag) persists locally in device localStorage by lesson ID/version. Scaffold is not XP/mastery eligible, and its finish callback does not award XP.
- Existing dashboard XP reflects other awarded activities; the +40 popup shown after refresh was a hydration false-positive, not a new reward.


## Q&A Companion MCQ learning model (2026-12-01)
- Product decision: standard end-of-topic Knowledge Check uses MCQs only; no open-ended fill-in/self-assessment items.
- Q&A Companion chapter alignment is the default assessment blueprint for each topic. Since reproducing a copyrighted question bank verbatim is not permitted, create a complete topic-aligned set of original PLASTQUEST MCQs that test the same learning objectives/concepts, with new stems/options and original explanations. Map every question to a source chapter/topic; do not claim copied/official questions.
- Wound Healing bank: 12 original MCQs, mapped to Q&A Companion Chapter 1 topics (phases, dominant inflammatory cells, collagen types, remodeling, tensile strength, growth factors, myofibroblast contraction, epithelialization, primary vs secondary healing, connective tissue disorders, smoking/vitamins). Source file inspected; bank content remains awaiting clinical review.
- Lesson schema now uses single-best-answer only. Renderer removes text-entry UI and presents an MCQ score based on checked answers.
- Next: expand every topic with source-mapped original MCQ coverage, build chapter/topic indexing, answer explanations, and robust review of incorrect items. Add provenance fields and content-review status per question; XP/mastery only after review/approval.


## Q&A Companion Source Mapping & MCQ Bank Architecture (2026-12-01)
- Four earlier CI runs (#579–#582) failed at TypeScript: each wound-healing question lacked required `type: 'single-best-answer'`. Fixed in the latest schema commit; revalidate CI.
- Added `src/LearningEngine/questionBankArchitecture.ts`: provisional source/topic mapping catalog for all 9 current curriculum blueprint topics, mapping status, coverage targets, original-question authoring blueprint, coverage calculations, review-eligibility helper and draft builder.
- Mapping statuses deliberately remain provisional; exact Q&A Companion chapter numbers/titles are not claimed until the actual TOC/chapter source is inspected. Next source QA step is to inspect the Q&A Companion TOC and verify every mapping.
- MCQs now support source provenance, source concept, weak-point tags, difficulty and review status. Wound Healing's 12 questions carry chapter provenance and concept tags and remain draft (no XP/mastery eligibility).
- Architecture supports per-topic coverage targets and reports total, reviewed, approved, coverage %, and missing concepts. UI integration and full MCQ banks remain next phases.
- Copyright policy: create original stems/options/explanations; do not transcribe or closely paraphrase source questions. Use chapter objectives and coverage targets as an assessment blueprint.

- Library source located and TOC inspected: *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023). Confirmed relevant TOC entries: Wound Healing Ch. 1 p.3; General Management of Complex Wounds Ch.2 p.13; Basics of Flaps Ch.4 p.29; Burns Ch.21 p.199; Craniosynostosis Ch.26 p.241; Cleft Lip Ch.29 p.262; Cleft Palate Ch.30 p.271; Facial Soft Tissue Trauma Ch.34 p.305; Facial Skeletal Trauma Ch.35 p.312; Melanoma included in Ch.20 p.182; Breast chapters 49–60 pp.447–541; Hand Anatomy Ch.70 p.619; Basic Hand Examination Ch.71 p.631; Aesthetic Facial Anatomy Ch.101 p.889.
- Catalog mappings are now TOC-verified. The question-level concepts and exact coverage still require chapter text review; TOC verification is not equivalent to reviewing all chapter questions.


## App Store release & compliance workstream (2026-12-01)
- Added dedicated `docs/APP_STORE_READINESS.md` with release blockers and submission gates covering IP/copyright/trademarks, medical education safety and regulatory boundaries, privacy/data protection/account deletion, security, subscriptions/IAP, app completeness and meaningful functionality, demo access for App Review, accessibility, UGC moderation, localization, CI/QA, TestFlight, and release operations.
- App Store submission is a roadmap milestone—not an assumption. Do not submit until checklist blockers have evidence and owner sign-off. No checklist can guarantee Apple approval.
- Product content policy: no unlicensed textbook questions, answer choices, explanations, paragraphs, diagrams, scans or PDFs in shipped app. Q&A Companion is used as a learning-objective/source reference; question banks are original, chapter-aligned, provenance-tagged and clinically reviewed. Permission/license records are required for any third-party assets.
- Medical product positioning: educational use for learners/professionals; not patient-specific diagnosis/treatment or emergency guidance. Review future features for potential regulated medical-device status before implementing clinical decision support.
- Privacy-by-design: minimize collection, prohibit patient-identifiable case material, disclose AI/data processors, secure accounts, offer account deletion, document retention/transfers, and accurately complete App Store privacy disclosures.
- If paid digital content/subscriptions are enabled, design for applicable Apple In-App Purchase rules, transparent pricing/renewal/cancellation and restore flow; region-specific exceptions must be verified rather than assumed.
- Official Apple guidelines were checked on 2026-12-01; re-check immediately before submission because policies may change.


## Wound Healing Q&A MCQ coverage sprint (2026-12-01)
- Verified earlier App Store readiness commits #589 and #590 both passed CI.
- Inspected the Q&A Companion Chapter 1 retrieved text for concepts (not copying source questions). Expanded the original PLASTQUEST Wound Healing MCQ bank from 12 to 20 questions, covering: healing phases, inflammatory cells, collagen, remodeling, tensile strength, growth factors, myofibroblast contraction, epithelialization, healing types, connective-tissue disorders, steroid/vitamin context, smoking cessation/cotinine, nicotine perfusion effects, chemotherapy timing, biofilm, abnormal scar distinction, multimodal keloid management, tissue hypoxia, and smoking effects.
- Every question remains tagged with source chapter ID, source concept, weak-point tags, difficulty, and reviewStatus='draft'. No XP/mastery eligibility.
- Added Wound Healing mapping entry (Chapter 1 p.3; TOC verified) with 19 coverage targets aligned to MCQ sourceTopic tags.
- Knowledge Check UI now includes a chapter coverage panel showing concepts covered/missing and a compact responsive concept-tag display. This is intended to avoid the previous unreadable low-contrast mobile answer controls; maintain mobile readability in further UI QA.
- Chapter source concept excerpts inspected; this is not yet equivalent to complete editorial review of every source question or clinical approval of all generated MCQs. Next: perform question-level accuracy review and integrate incorrect answers with weak-point/revision tracking after approval.


## Wound Healing MCQ QA & weak-point review sprint (2026-12-01)
- Retrieved and inspected Q&A Companion Chapter 1 question text and answer explanations from the Library. Item-by-item QA recorded in `docs/content-reviews/WOUND_HEALING_MCQ_REVIEW.md`.
- All 20 original bank items received an AI-assisted content-inspection review for source consistency, answer key, distractors, ambiguity, clinical nuance, and EBOPRAS difficulty. Status set to `content-inspected` only. No item is labeled `clinically-reviewed` or `approved`; human clinical reviewer is still required.
- Revisions: Q1 phase sequence distractors clarified; Q9 narrowed to split-thickness donor-site epithelialization; Q13 cotinine wording/explanation now cautions nicotine replacement can affect results; Q15 chapter's 14-day exam framing qualified for individual oncology decisions; Q16 stem focuses on biofilm immune evasion; Q18 treatment strategy avoids implying universal modality; Q20 smoking-effects wording simplified.
- Added local-only weak-point and spaced review queue module `lessonReviewQueue.ts`. Wrong answers create immediate due items tagged by topic; successful recall schedules 1, 3, 7, 14, then 30-day intervals, and four consecutive correct reviews mark mastery. Queue is device-local; not synced to account.
- Renderer records answers into queue, displays due counts/tag summaries, and offers “Review again” controls that reopen due MCQs. No XP/mastery rewards are added.
- Remaining: human clinician sign-off; make reviews a dedicated dashboard/queue; sync to user account; add review-attempt analytics; validate local persistence, navigation and mobile contrast manually; only then consider XP/mastery integration.


## 2026-12-01 — Dashboard reward hydration and lesson level preview UX
- Fixed reward notification logic to suppress the initial state hydration and account-switch load; refreshes should not replay XP/achievement notifications.
- Added account-switch suppression and clearing of any stale reward toast.
- Level Preview buttons now show a selected-level explanation panel (focus and expected learning depth) instead of appearing inert.
- Explicitly labels the panel as preview-only: actual lesson content is not yet adapted by level. This avoids implying a feature that does not exist.
- Fixed TypeScript review-progress answer typing discovered in CI.
- Build verification pending for these commits.


## 2026-12-01 — Level-adaptive lesson engine pilot
- Added optional per-level section content overrides to the lesson schema.
- LessonRenderer now renders level-specific text/bullets when available, with fallback to shared content.
- Wound Healing orientation pilot now contains four original, level-targeted versions (Beginner, Core Resident, Advanced/Fellow, Specialist/Board).
- Level Preview communicates whether selected-level content is active in any section; avoids misleading users when a lesson has no adaptation.
- Still a pilot: remaining sections and knowledge checks are not yet adapted; content is scaffold/source-inspected and not clinically approved.
- Build verification pending.


## 2026-12-01 — Level-aware Knowledge Check
- LessonRenderer now filters questions by difficulty when question items have difficulty metadata: Beginner=foundational; Core Resident=foundational/core; Advanced=foundational/core/advanced; Specialist/Board=all tiers including board.
- Switching level from the lesson controls moves the learner to the Knowledge Check so the change in question set is immediately visible.
- Questions without difficulty metadata remain available across levels; this is a deliberate fallback for incomplete tagging.
- Current Wound Healing bank needs a complete difficulty-tagging audit before the filter can provide meaningful level separation. No clinical approval implied.
- Build verification pending.

- Wound Healing bank tagging pilot: q10 (primary vs secondary healing) and q19 (tissue hypoxia) reclassified as foundational alongside q17 (keloid definition); q14–16, q18, q20 remain advanced. This creates a more useful beginner subset, but the full 20-question difficulty map still requires educational and clinical review.


## 2026-12-02 — Global learner level profile
- Dashboard now includes a persistent learner-level selector: Beginner, Core Resident, Advanced/Fellow, Specialist/Board.
- Selected learner level is stored in the account's existing local state and defaults to Core Resident.
- Wound Healing LessonRenderer consumes the global profile; lesson-level controls update the global preference instead of a local-only state.
- Selection is a shared profile foundation; only content with explicit level-specific overrides/difficulty tags currently adapts. Other curriculum content remains unchanged until tagged/adapted.
- Build verification pending.


## 2026-12-02 implementation decision — learner level preview
- All knowledge-check questions are visible and attemptable at every learner level.
- Question difficulty (`foundational`, `core`, `advanced`, `board`) is descriptive metadata only; it does not restrict the bank.
- Level Preview must stay on the learner's current lesson section and show the selected depth. It must not unexpectedly jump to Knowledge Check.
- When a learner answers incorrectly, show the correct answer, explanation, and a clear learning prompt to revisit the relevant concept. Mistakes are part of the learning loop.
- SUPERSEDED by the 2026-12-02 decision below: no Dashboard learner-level setting and no lesson Level Preview UI.


## 2026-12-02 — Remove learner Level Preview UI
- Product decision: the lesson-level Level Preview controls and explanation card were removed as unnecessary visual clutter.
- Lessons now show one standard content path; all MCQs remain accessible, difficulty labels are informational, and incorrect answers still teach through feedback.
- The underlying level-specific schema/data is not deleted in this cleanup; it is simply not exposed by the lesson UI.
- Build verification pending.


## 2026-12-02 — Remove global learner-level selector
- Removed the Dashboard Beginner/Core Resident/Advanced/Specialist profile selector; it added clutter without a currently useful adaptive content experience.
- Lesson rendering no longer receives a learner-level preference. Lessons present the standard content path.
- XP progression level remains separate and unchanged; it is the actual game progression system.
- Legacy learner-level state may remain in previously saved local data but is no longer read or written by the UI.
- Build verification pending.



## 2026-12-02 — Reaffirm removal of all learner Level Preview UI
- This is the latest authoritative decision and overrides earlier roadmap sections describing level toggles or a global learner-level selector.
- Do not add a LEARNING LEVEL selector, level preview card, per-section level task, learner-level profile setting, or question filtering by learner level anywhere in the learner UI.
- Present one standard lesson content path. All questions remain available; difficulty labels are informational only.
- Keep the game's XP/rank progression (e.g. Level 1, Level 2) separate; this is not a learner content-level selector.
- Existing level-specific schema fields may remain for backward compatibility, but must not be exposed or used to change lesson display.
- The previous accidental reintroduction in LessonRenderer has been reverted. Future UI changes must follow this rule.


## 2026-12-02 — NPWT Study Room routing correction
- The visible Foundations topic label must exactly match the registered lesson key: `Negative Pressure Wound Therapy`.
- The previous label `Negative-pressure wound therapy` did not match the pilot catalog key, so Study Room fell through to the generic framework page and appeared empty.
- Keep the curriculum topic label, pilot catalog key, and source-crosswalk topic aligned whenever a lesson is registered.


## 2026-12-02 — Anesthesia lesson content expansion
- Expanded the existing Anesthesia lesson while preserving its 12-section structure and single standard learner path.
- Added source-grounded teaching on amide and ester local anesthetics, bupivacaine and ropivacaine differences, prilocaine-associated methemoglobinaemia, liposome-encapsulated bupivacaine interactions, epinephrine absolute/relative contraindications and phentolamine reversal.
- Added Bier block technique and the 40-minute minimum tourniquet interval, topical EMLA composition/use, neuraxial complications, and moderate sedation airway-rescue principles.
- Expanded the knowledge check from 12 to 18 original MCQs; all 18 have unique IDs, five options and valid answer indexes.
- Oral challenge retained. Source status remains **inspected**, not clinically reviewed or approved. UEMS competency codes remain unassigned rather than guessed.
- GitHub Actions build and worker checks: successful (run 46893364489).


## 2026-12-02 — Photography lesson pilot added
- Added a source-inspected Chapter 14 Photography lesson with 10 teaching sections covering clinical purpose, standardised setup, camera terminology, resolution and formats, patient positioning, procedure-specific views, operating-room photography, consent, data security, metadata and 3D imaging.
- Added 16 original MCQs and an EBOPRAS oral challenge. All question IDs are unique; each question has five options and a valid answer index.
- Registered the lesson in the Study Room pilot catalog using the exact visible topic label Photography and added its source-crosswalk mapping.
- Consent teaching distinguishes treatment documentation from non-treatment use. HIPAA is explicitly identified as a US framework; learners are directed to follow applicable local law and institutional policy.
- Facial fracture content was not introduced. Source status remains inspected, not clinically reviewed or approved. UEMS competency codes remain unassigned rather than guessed.
- Build verification pending.


## 2026-12-02 — Complication Prevention lesson pilot added
- Added a Chapter 15 Foundations lesson with 10 sections: risk framework, comorbidities and medications, communication and consent, smoking and nutrition, infection prevention, antibiotic timing, VTE risk, WHO checklist, procedure-specific prevention and postoperative surveillance.
- Added 16 original single-best-answer MCQs and one integrated EBOPRAS oral challenge. Question IDs are unique; each question has five options and a valid answer index.
- Registered the exact visible topic label `Complication prevention` in the Study Room pilot catalog and added Chapter 15 source mapping.
- Key thresholds and protocols are taught as chapter-described guidance with explicit reminders to follow current local policy; no universal prescription is implied.
- Source status remains inspected, not clinically reviewed or approved. UEMS competency codes remain unassigned rather than guessed. No facial fracture content or learner-level selector was added.
- Build verification pending.


## 2026-12-02 — Do not add a separate EBOPRAS Oral Challenge block to lessons
- Correction: the separate `EBOPRAS ORAL CHALLENGE` block was added to the Photography and Complication Prevention lessons without being part of the agreed lesson structure.
- Removed the `oralChallenge` field from both newly added lessons.
- Future lessons must follow the established structure: teaching content and Knowledge Check. Do not add a standalone oral challenge, oral exam, viva prompt, or extra section unless the user explicitly requests it.
- Do not infer new lesson components from the EBOPRAS preparation goal. Keep the agreed Knowledge Check structure unchanged.


## 2026-12-02 — Skin Anatomy lesson pilot
- Added the first Skin & Soft Tissue lesson using the exact Study Room topic label `Skin anatomy`; the curriculum label, pilot catalog key and source-crosswalk topic are aligned.
- Teaching content covers skin organisation and embryology, epidermal strata and cells, papillary/reticular dermis, collagen/elastin/ground substance, appendages and hypodermis, sensory receptors, cutaneous vascular plexuses, ageing and selected inherited connective-tissue disorders.
- Added 18 original single-best-answer Knowledge Check MCQs with five options each, unique IDs, source-topic tags and explanations. Questions are original and concept-aligned; no Q&A Companion stems/options are copied.
- Sources inspected: Essentials of Plastic Surgery, 3rd ed., Chapter 16, pp. 215–222; Q&A Companion, 2nd ed., Chapter 16, pp. 151–157; UEMS 2024 Skin and Soft Tissue Surgery — Basic Sciences and Skin Assessment, p. 127.
- UEMS regional vascular, neuronal and lymphatic anatomy requirements are acknowledged, but detailed regional maps remain for the relevant head/neck, trunk, limb and flap anatomy topics; no unsupported regional detail or competency code has been invented.
- Lesson status remains `inspected`, not clinically reviewed or approved. XP/mastery eligibility remains locked until the established review gate is met.
- Lesson structure remains teaching content + Knowledge Check only. No separate oral challenge, viva or extra lesson block.
- Build verification pending.


## 2026-12-02 — Skin Anatomy Knowledge Check quality review
- Reviewed all 18 Skin Anatomy MCQs against the uploaded Essentials Chapter 16 and Q&A Companion Chapter 16 material.
- Retained original question wording and options; no question stem or answer set was copied verbatim from the Q&A Companion.
- Strengthened clinical application in the Ehlers–Danlos question (preoperative tissue fragility and abnormal scarring) and the cutis laxa question (skin recoil, wound-healing history and surgical planning).
- Replaced the normal-skin collagen ratio recall item with an advanced keloid matrix question. The explanation distinguishes adult skin (4:1), immature/hypertrophic scars (2:1), keloids (3:1) and fetal wounds (1:3), and warns that these ratios are teaching values rather than diagnostic tests.
- Clarified inherited-disorder teaching so poor wound healing is attributed to progeria and microangiopathy to Werner syndrome, rather than grouping both findings ambiguously.
- Source review confirms: Ehlers–Danlos syndrome is associated with fragile/hyperextensible skin, joint hypermobility and poor wound healing; cutis laxa and pseudoxanthoma elasticum are described with generally normal wound healing; Werner syndrome is associated with microangiopathy.
- MCQ status remains `content-inspected`; this review does not constitute independent specialist clinical approval. Lesson source status remains `inspected`.
- Build verification for this quality-review commit pending.


## 2026-12-02 — Wound Closure Study Room pilot activated
- Activated the existing seven-section Wound Closure lesson scaffold in Study Room using the exact visible curriculum key `Wound closure`; aligned the lesson topic label, pilot catalog key and Skin & Soft Tissue curriculum topic.
- Registered the lesson renderer and retained the agreed lesson structure: teaching content plus Knowledge Check only. No separate oral challenge or extra block.
- Standardised all 20 Knowledge Check items to five options each, retained unique question IDs and valid correct-answer indexes, and added a fifth distractor to each item.
- Removed awkward learner-facing source narration from the wound-debridement, irrigation, skin-eversion, suture-pattern and tissue-adhesive explanations. Explanations now teach the clinical principle directly.
- Preserved key wound-closure teaching: wound assessment, debridement endpoints, irrigation, primary/delayed-primary/secondary closure, tension and perfusion, suture materials and patterns, eversion, staples, adhesives, removal timing and complications.
- Source mapping is present for Essentials Chapter 17, pp. 225–237 and Q&A Companion Chapter 17, pp. 158–167. Source status remains `inspected`, not clinically reviewed or approved; no unverified UEMS code has been assigned.
- Facial soft-tissue debridement is included as a wound-care principle; no facial fracture content has been added.
- Build verification pending.


## 2026-12-02 — Scar Management Study Room pilot activated
- Activated the existing Scar Management lesson scaffold in Study Room using the exact visible topic key `Scar management`.
- Added the dedicated `ScarManagementPilot` renderer and registered it in the pilot lesson catalog.
- Standardised all 15 Knowledge Check questions to five options each; retained original correct-answer indices and added a fifth distractor to each item.
- Removed the separate learner-facing oral challenge. The lesson remains teaching content plus Knowledge Check only.
- Cleaned learner-facing source narration and improved incomplete question/explanation wording.
- Source mapping: Essentials of Plastic Surgery, 3rd ed., Chapter 18, pp. 238–245; Q&A Companion, 2nd ed., Chapter 18, pp. 168–174. The Q&A page range was corrected after direct inspection.
- Content includes scar biology, hypertrophic scar versus keloid, VSS/POSAS, prevention, silicone and pressure, intralesional options, lasers, fat grafting, scar massage, photoprotection and multimodal keloid treatment.
- Source status remains `inspected`; this is not clinical approval. UEMS competency codes remain unassigned pending verification.
- No learner-level selector or facial fracture content was added. Build verification pending.


## 2026-12-02 — Skin Grafting Study Room pilot activated
- Added a dedicated Skin Grafting lesson scaffold and Study Room renderer, registered under the exact visible topic key `Skin grafting`.
- Eight teaching sections cover graft classification, indications and recipient-bed requirements, STSG versus FTSG, contraction and donor-site selection, graft take, harvest/meshing/fixation, FTSG application and donor-site care, and graft failure.
- Added 18 original Knowledge Check questions with five options each; correct-answer indices retained and validated.
- Lesson structure remains teaching content plus Knowledge Check only; no separate oral challenge or learner-level filtering.
- Source mapping: Essentials of Plastic Surgery, 3rd ed., Chapter 19, pp. 246–253; Q&A Companion, 2nd ed., Chapter 19, pp. 175–179.
- Source status remains `inspected`, not clinically reviewed or approved. UEMS competency codes remain unassigned pending verification.
- No facial fracture content added. Build verification pending.


## 2026-12-02 — Skin Grafting clinical content and Knowledge Check QA
- Inspected the uploaded Essentials of Plastic Surgery, 3rd ed., Chapter 19 (pp. 246–253) and Q&A Companion, 2nd ed., Chapter 19 (pp. 175–179) directly through the Library.
- Reviewed all 18 original Skin Grafting Knowledge Check items for source consistency, answer key, distractor quality, clinical accuracy, ambiguity and EBOPRAS relevance; recorded item-by-item findings in `docs/content-reviews/SKIN_GRAFTING_MCQ_REVIEW.md`.
- Replaced the duplicate postoperative fluid-collection question with an original question on the expected fate of a cadaveric allograft used for temporary burn coverage.
- Expanded teaching on temporary allograft/xenograft coverage and rejection, biofilm awareness and culture consideration when infection is suspected, STSG thickness ranges, and STSG versus FTSG reinnervation.
- Preserved the source-supported 1–2 week immobilisation point specifically for radial forearm flap donor-site grafts; do not generalise it to all grafts.
- All 18 questions retain five options and valid answer keys. Source status remains `inspected`; question status remains `content-inspected`. This is AI-assisted review, not independent specialist clinical approval. No XP/mastery unlock or UEMS competency code assignment.
- No separate oral challenge, learner-level UI/filter, or facial fracture content added. Build verification pending.


## 2026-12-02 — Skin Cancer and Melanoma Study Room pilot
- Added the next Part II — Skin & Soft Tissue topic, `Skin cancer and melanoma`, after Skin grafting in the Essentials-first navigation sequence.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 20 (pp. 255–275), Q&A Companion, 2nd ed., Chapter 20 (pp. 181–197), and UEMS 2024 Skin and Soft Tissue / Skin-related Neoplasia requirements (pp. 127, 130–131).
- Added nine teaching sections covering risk assessment, clinical examination/ABCDE and dermoscopy, BCC, cSCC, premalignant lesions and biopsy, melanoma pathology/staging, excision and SLNB, advanced disease, reconstruction and follow-up.
- Added 20 original single-best-answer Knowledge Check items with five options, unique IDs, source/topic tags and explanations.
- Registered the exact visible curriculum topic label `Skin cancer and melanoma` in Study Room and added the Chapter 20/UEMS source crosswalk.
- Added question-by-question QA in `docs/content-reviews/SKIN_CANCER_MELANOMA_MCQ_REVIEW.md`.
- Contemporary-practice caveat: current AJCC staging, SLNB thresholds, systemic therapy and follow-up are not to be frozen to older textbook-era pathways; use current national/local guidelines and MDT decisions.
- Source status remains `inspected`, not clinically reviewed or approved. No XP/mastery unlock or unsupported UEMS competency claim. No separate oral challenge, learner-level selector/filter, or facial fracture content added. Build verification pending.


## 2026-12-02 — Burns Study Room pilot
- Added Burns as the next Part II — Skin & Soft Tissue topic after Skin cancer and melanoma.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 21 (pp. 276–289), Essentials Q&A Companion, 2nd ed., Chapter 21 (pp. 201–207 and answer explanations), and UEMS 2024 Burns syllabus (pp. 41–44).
- Added 13 teaching sections covering the five Rs, mechanism/pathophysiology, burn depth, TBSA, primary survey, inhalation injury, fluid resuscitation, specialist transfer, electrical/chemical/circumferential burns, escharotomy versus fasciotomy, early excision/coverage, critical care/nutrition, reconstruction and rehabilitation.
- Added 20 original Knowledge Check questions, each with five options, a valid answer index, explanation, source tags and weak-point tags.
- Registered the exact visible topic label Burns in the Study Room pilot catalog and mapped the curriculum node to the inspected Essentials and UEMS sources.
- Added question-by-question review at docs/content-reviews/BURNS_MCQ_REVIEW.md.
- Formula-based fluid estimates are explicitly framed as starting estimates requiring goal-directed titration; current local burn-centre protocols govern thresholds, paediatric/electrical/chemical injury and transfer decisions.
- Source status remains inspected, question status content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock or unsupported UEMS codes.
- Lesson contains teaching and Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content added. Build verification pending.


## 2026-12-02 — Vascular Anomalies Study Room pilot
- Added Vascular anomalies as the next Part II — Skin & Soft Tissue topic after Burns.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 22 (pp. 291–300), Essentials Q&A Companion, 2nd ed., Chapter 22 (pp. 209–219), and UEMS 2024 Vascular Anomalies syllabus (pp. 145–146).
- Added 12 teaching sections and 20 original Knowledge Check questions with five options, explanations and weak-point tags.
- Registered the exact visible topic label in the pilot catalog and added source/UEMS crosswalk mapping.
- Added item-by-item QA at docs/content-reviews/VASCULAR_ANOMALIES_MCQ_REVIEW.md.
- Current ISSVA terminology and local specialist pathways take precedence; medication safety, PHACE assessment, imaging, coagulopathy and interventions require current protocols and MDT decisions.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.


## 2026-12-02 — Congenital Melanocytic Nevi Study Room pilot
- Added Congenital melanocytic nevi as the next Skin & Soft Tissue topic after Vascular anomalies.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 23 (pp. 301–306), Essentials Q&A Companion, 2nd ed., Chapter 23 (pp. 217–220), and UEMS 2024 Skin and Soft Tissue Surgery requirements (pp. 127, 130–131).
- Added 12 teaching sections covering classification, histology and natural history, clinical assessment, melanoma risk, neurocutaneous melanosis, red flags and biopsy, surveillance, treatment indications, surgical reconstruction, superficial treatment limitations, differential diagnosis and long-term multidisciplinary care.
- Added 20 original Knowledge Check questions with five options, valid answer indexes, unique IDs and explanations; answer positions are distributed.
- Registered the exact visible topic label `Congenital melanocytic nevi` in the Study Room pilot catalog and added the Essentials/Q&A/UEMS source crosswalk.
- Added item-by-item QA at `docs/content-reviews/CONGENITAL_MELANOCYTIC_NEVI_MCQ_REVIEW.md`.
- Risk estimates, MRI timing, surveillance and prophylactic excision are framed as individualised decisions; no single lifetime-risk figure or universal excision rule is taught.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock or unsupported UEMS competency code.
- Lesson contains teaching and Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions build verification pending.


## 2026-12-02 — Focused Melanoma Study Room pilot
- Added a dedicated Melanoma learning path alongside the existing combined Skin cancer and melanoma overview; this focused module deepens melanoma-specific assessment, staging, nodal management and reconstruction rather than replacing the overview.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 20 (pp. 255–275), Essentials Q&A Companion, 2nd ed., Chapter 20 (pp. 181–197), and UEMS 2024 skin-related neoplasia requirements (pp. 127, 130–131).
- Added 11 teaching sections covering biology, subtypes, assessment, biopsy, Breslow thickness, staging, wide excision, SLNB, regional nodes, advanced systemic therapy and reconstruction/follow-up.
- Added 20 original Knowledge Check questions with five options, valid and distributed answer indexes, and explanations.
- Registered exact visible topic label `Melanoma` in the pilot catalog and added source/UEMS crosswalk mapping.
- Added question-by-question review at `docs/content-reviews/MELANOMA_MCQ_REVIEW.md`.
- Current AJCC and national/local melanoma guidelines take precedence; excision margins, SLNB thresholds, imaging and nodal management are individualised. Contemporary immunotherapy/targeted therapy is taught without treating older systemic regimens as current standards.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation passed for implementation commit `f116f715cf7ece57dc47283bc44a287c643b6567`: `npm install`, `npm run build`, and `npm run worker:check` all successful (workflow run #857).


## 2026-12-02 — Non-melanoma Skin Cancer Study Room pilot
- Added a focused standalone Non-melanoma skin cancer lesson while preserving the existing combined Skin cancer and melanoma overview.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 20 (pp. 255–275), Essentials Q&A Companion, 2nd ed., Chapter 20 (pp. 181–197), and UEMS 2024 skin-related neoplasia requirements (pp. 127, 129–131).
- Added 12 teaching sections covering BCC and cSCC biology, clinical assessment, BCC histological subtypes and risk, Mohs and nonsurgical options, cSCC high-risk features, staging and nodal assessment, margin control, reconstruction and follow-up.
- Added 20 original Knowledge Check questions with five options, balanced correct-answer positions, explanations and weak-point tags.
- Registered the exact visible curriculum label `Non-melanoma skin cancer` and mapped the topic to inspected Essentials, Q&A and UEMS sources.
- Added item-by-item QA at `docs/content-reviews/NON_MELANOMA_SKIN_CANCER_MCQ_REVIEW.md`.
- Historical margin and size thresholds are teaching frameworks only; current local guidelines and individual risk factors govern clinical decisions.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.


## 2026-12-03 — Head and Neck Embryology Study Room pilot
- Added the next Essentials-first Part III — Head & Neck topic, `Head and neck embryology` (Chapter 24).
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 24 (pp. 309–314), Q&A Companion, 2nd ed., Chapter 24 (pp. 229–232), and UEMS ETR Version 2/2024 Head and Neck Surgery / Craniofacial Surgery requirements (pp. 60, 96).
- Added 10 teaching sections covering germ layers/neural crest, pharyngeal arches, grooves and pouches, branchial anomalies, facial prominences, cleft embryology, palate, tongue, thyroid, external ear and clinical integration.
- Added 15 original Knowledge Check questions with five options, valid answer indexes, explanations, source/topic tags and weak-point tags.
- Registered the exact visible curriculum topic label `Head and neck embryology` in the Study Room pilot catalog and added Essentials/Q&A/UEMS source crosswalk mapping.
- Added question-by-question QA at `docs/content-reviews/HEAD_AND_NECK_EMBRYOLOGY_MCQ_REVIEW.md`.
- The first pouch is described as contributing to the middle-ear cavity and auditory tube; no ambiguous “internal auditory canal” wording is repeated from extracted source text.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Surgical Treatment of Migraine Headaches Study Room pilot
- Added the next Part III — Head & Neck topic, following the verified Essentials Chapter 25 sequence.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 25 (pp. 315–328), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 25 (pp. 233–239), UEMS ETR Version 2/2024 peripheral nerve knowledge (p. 92), and *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, Chapter 53 (pp. 518–519) as a supporting cross-check.
- Added 11 teaching sections on migraine diagnosis, medical treatment, peripheral trigger hypothesis, frontal/temporal/occipital/intranasal anatomy, selection, work-up, operative principles, outcomes and evidence limitations.
- Added 15 original Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact topic label `Surgical treatment of migraine headaches` in the Head & Neck curriculum seed and Study Room pilot catalog; added the source/UEMS crosswalk.
- Added question-by-question QA at `docs/content-reviews/MIGRAINE_SURGERY_MCQ_REVIEW.md`.
- Safety framing: migraine surgery is a selected adjunct, not routine first-line care. Neurologist-led diagnosis, multidisciplinary assessment, variable outcomes, evidence limitations and sensory nerve complications are explicit. No guaranteed success rate is taught.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Craniosynostosis Study Room pilot
- Added the next Part III — Head & Neck topic, Essentials Chapter 26.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 26 (pp. 329–345), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 26 (pp. 241–253), and UEMS ETR Version 2/2024 Craniosynostosis requirements (pp. 63–64).
- Added 10 teaching sections covering suture growth, single-suture morphology, positional differential, syndromic patterns, raised ICP, assessment and imaging, MDT goals, timing and techniques, perioperative risks and integrated planning.
- Added 15 original Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact visible curriculum topic label `Craniosynostosis` in the Study Room pilot catalog and added the Essentials/Q&A/UEMS source crosswalk.
- Added item-by-item QA at `docs/content-reviews/CRANIOSYNOSTOSIS_MCQ_REVIEW.md`.
- Timing and operative selection are individualised; raised ICP is taught as multifactorial. Airway, vision and neurological threats take priority. Radiation exposure, blood loss and staged procedures are explicit safety considerations.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Craniofacial Clefts Study Room pilot
- Added Essentials Chapter 27 as the next Head & Neck topic.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 27 (pp. 346–356), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 27 (pp. 252–255), and UEMS ETR Version 2/2024, Craniofacial Syndromes of Tissue Deficiency (pp. 66–67).
- Added 12 teaching sections covering facial embryology, pathogenesis, Tessier classification, clefts 0–3, 4–6, 7–9, 10–14 and 30, associated syndromes, assessment, reconstructive goals, staged timing, growth and follow-up.
- Added 15 original Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact visible curriculum topic label `Craniofacial clefts` and added the Essentials/Q&A/UEMS source crosswalk.
- Added item-by-item QA at `docs/content-reviews/CRANIOFACIAL_CLEFTS_MCQ_REVIEW.md`.
- Airway, nutrition, ocular protection and other vital structures are prioritised. Reconstruction is staged and growth-aware; no fixed schedule is presented as universal.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Distraction Osteogenesis Study Room pilot
- Added Essentials Chapter 28 as the next Part III — Head & Neck topic, following Craniofacial Clefts.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 28 (pp. 357–362), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 28 (pp. 258–261), and UEMS ETR Version 2/2024 Craniofacial Surgery / Craniosynostosis competencies (pp. 63–64).
- Added 10 teaching sections covering the biological principle, regenerate histology, soft-tissue histogenesis, distraction phases, latency/rate/rhythm, indications, external/internal devices, mandibular planning, midface/maxillary distraction and complications.
- Added 15 original Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact visible curriculum topic label `Distraction osteogenesis` in the Study Room pilot catalog and added the Essentials/Q&A/UEMS source crosswalk.
- Added item-by-item QA at `docs/content-reviews/DISTRACTION_OSTEOGENESIS_MCQ_REVIEW.md`.
- Age- and site-specific distraction protocols are identified as reference values, not universal prescriptions. Rate and rhythm are distinguished; airway, vision, tooth buds, inferior alveolar nerve, vector accuracy and consolidation stability are explicit safety points.
- Historical complication frequencies are attributed to the cited 3,278-case review and are not presented as universal contemporary rates.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP or mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Cleft Lip Study Room pilot
- Added Essentials Chapter 29 as the next Head & Neck topic after Distraction Osteogenesis.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 29 (pp. 363–375), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 29 (pp. 262–267), and UEMS ETR Version 2/2024, Cleft Lip / Palate — Primary and Secondary Management of Cleft Lip and Nose (pp. 52–54).
- Added 12 teaching sections covering classification, normal and pathological lip/nasal anatomy, embryology and associated anomalies, feeding, assessment, presurgical orthopedics, timing, unilateral and bilateral repair, primary nasal correction, postoperative complications and secondary cleft management.
- Added 15 original single-best-answer Knowledge Check questions with five options, valid answer indexes, explanations, source/topic provenance and weak-point tags.
- Registered the exact curriculum label `Cleft lip` in the Study Room pilot catalog and mapped Essentials, Q&A Companion and UEMS competencies in the source crosswalk.
- Added item-by-item QA at `docs/content-reviews/CLEFT_LIP_MCQ_REVIEW.md`.
- Timing and presurgical orthopedics are presented as individualised options; NAM, Latham and lip adhesion are not described as mandatory. Primary nasal correction is protocol-dependent and does not guarantee a definitive adult nasal result.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Cleft Palate Study Room pilot
- Added Essentials Chapter 30 after Cleft Lip, following the verified Part III — Head & Neck chapter sequence.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 30 (pp. 376–388), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 30 (pp. 271–274), and UEMS ETR Version 2/2024, Primary Repair of Cleft Palate and Secondary Speech Surgery (pp. 55–57).
- Added 14 teaching sections covering embryology, anatomy, pathoanatomy/classification, syndromic associations, airway, feeding/hearing, MDT and timing, soft-palate and hard-palate techniques, wide-cleft adjuncts, postoperative care, speech/VPI assessment and secondary speech surgery.
- Added 15 original single-best-answer Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact curriculum label `Cleft palate` in the Study Room pilot catalog and mapped Essentials, Q&A Companion and UEMS competencies in the source crosswalk.
- Added item-by-item QA at `docs/content-reviews/CLEFT_PALATE_MCQ_REVIEW.md`.
- Primary repair timing is presented as debated and individualised; 9–12 months is a commonly favoured reference range in the Essentials chapter, not a universal rule. Secondary VPI procedures require speech and dynamic anatomical assessment with airway risk considered.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate oral challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Velopharyngeal Dysfunction Study Room pilot
- Added Essentials Chapter 31 after Cleft Palate, following the verified Part III — Head & Neck congenital chapter sequence.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 31 (pp. 389–399), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 31 (questions beginning p. 281), and UEMS ETR Version 2/2024, Secondary Speech Surgery (pp. 56–57).
- Added 13 teaching sections covering definition, terminology, dynamic anatomy and closure patterns, causes, speech characteristics, perceptual assessment, investigations, prosthetic care, surgical decision-making, pharyngeal flap, sphincter pharyngoplasty, palatal re-repair and complications.
- Added 15 original single-best-answer Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered the exact curriculum label `Velopharyngeal dysfunction` in the Study Room pilot catalog and mapped Essentials, Q&A Companion and UEMS competencies in the source crosswalk.
- Added item-by-item QA at `docs/content-reviews/VELOPHARYNGEAL_DYSFUNCTION_MCQ_REVIEW.md`.
- Treatment selection is based on mechanism, closure pattern, gap, palate mobility, hearing and airway risk. Speech therapy is not represented as a correction for a structural gap; pharyngeal procedures are not selected from hypernasality alone.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate Oral Challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Microtia Study Room pilot
- Added Essentials Chapter 32 following the verified sequence after Velopharyngeal Dysfunction.
- Source mapping inspected: *Essentials of Plastic Surgery*, 3rd ed., Chapter 32, pp. 400–414; *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 32, approximately pp. 289–292; UEMS ETR Version 2/2024, Ear Anomalies and Ear Reconstruction, pp. 75–77.
- Added 13 teaching sections covering embryology, definition and spectrum, classification, syndromic associations, clinical assessment, hearing, timing, autologous costal cartilage, porous polyethylene, osseointegrated prosthesis, soft-tissue cover, complications and integrated clinical planning.
- Added 15 original SBA Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered exact Study Room label `Microtia`, mapped UEMS competencies and source crosswalk, and added item-by-item QA at `docs/content-reviews/MICROTIA_MCQ_REVIEW.md`.
- Hearing is assessed independently of external ear appearance; timing is individualised; autologous, porous polyethylene and prosthetic options are compared without declaring a universal best option.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate Oral Challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Prominent Ear Study Room pilot
- Added Essentials Chapter 33 as the next verified Head & Neck congenital ear topic after Microtia.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 33 (pp. 415–429), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 33 (pp. 296–303), and UEMS ETR Version 2/2024 Otoplasty / Ear Anomalies and Ear Reconstruction competencies (pp. 22–23, 75–76).
- Added 13 teaching sections covering external ear anatomy and growth, deformity mechanisms, structured assessment, measurements and aesthetic goals, psychosocial assessment and consent, neonatal moulding, timing, operative principles, Mustarde, Furnas, cartilage scoring, associated deformities, postoperative care and complications.
- Added 15 original single-best-answer Knowledge Check questions with five options, explanations, source/topic provenance and weak-point tags.
- Registered exact Study Room label `Prominent ear`; added source crosswalk and item-by-item QA at `docs/content-reviews/PROMINENT_EAR_MCQ_REVIEW.md`.
- Corrected the curriculum seed so both Microtia and Prominent ear exist as Head & Neck nodes; this also activates the previously appended Microtia source-crosswalk mapping.
- Age and measurements are presented as reference ranges, not universal rules. Technique selection follows the actual anatomical deficiency; canal narrowing, skin injury, haematoma, chondritis, recurrence and overcorrection are explicit safety points.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate Oral Challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Facial Soft-Tissue Trauma Study Room pilot
- Added Essentials Chapter 34 as the next verified Head & Neck topic after Prominent Ear.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 34 (pp. 430–443), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 34 (pp. 305–311), and UEMS ETR Version 2/2024 relevant trauma assessment and technical competencies (pp. 72–73).
- Added 12 teaching sections covering ATLS priorities, wound classification, examination before local anaesthesia, haemostasis, irrigation/debridement, layered repair, bite wounds, facial nerve/parotid duct/lacrimal injuries, lip/perioral wounds, eyelid/nasal wounds, ear/scalp wounds, tissue loss, aftercare and complications.
- Added 15 original single-best-answer Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered exact Study Room label `Facial soft-tissue trauma`; added Essentials/Q&A/UEMS source crosswalk and curriculum topic seed.
- Added item-by-item QA at `docs/content-reviews/FACIAL_SOFT_TISSUE_TRAUMA_MCQ_REVIEW.md`.
- Lesson boundary only: this specific Facial Soft-tissue Trauma lesson teaches soft-tissue injuries. Facial skeletal trauma (Facial fractures) and Mandibular fractures remain separate required curriculum lessons; they are not excluded from PLASTQUEST. UEMS mapping here is limited to soft-tissue assessment/repair, nerve repair under magnification and duct stenting/repair.
- Safety points include ATLS first, baseline nerve examination before local anaesthetic, avoidance of blind clamping, conservative debridement, specialised structure assessment and multidisciplinary referral.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate Oral Challenge, learner-level selector/filter, or facial fracture content.
- GitHub Actions validation pending.


## 2026-12-03 — Basic Oral Surgery Study Room pilot
- Added Essentials Chapter 37 in the verified Part III — Head & Neck sequence.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 37 (pp. 486–504), and *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 37 (pp. 332–343).
- Added 14 teaching sections: skull base/oral cavity anatomy, cranial nerve foramina, vascular and muscle anatomy, dentition and eruption, dental terminology and occlusion, cephalometry, orthognathic principles, sensory nerve blocks, odontogenic infection assessment and treatment, odontogenic cysts/tumours, TMJ disorders, jaw osteonecrosis, and maxillomandibular fixation.
- Added 15 original SBA Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered exact Study Room label `Basic oral surgery`; added topic seed and Essentials/Q&A/UEMS source crosswalk.
- Added item-by-item quality review at `docs/content-reviews/BASIC_ORAL_SURGERY_MCQ_REVIEW.md`.
- Key safety emphasis: threatened airway in deep odontogenic infection, surgical drainage and dental source control, histopathology of jaw lesions, and exclusion of recurrent malignancy when assessing exposed irradiated jaw bone.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only.
- GitHub Actions validation pending.


## 2026-12-03 — Pierre Robin Sequence Study Room pilot
- Continued the user's congenital Head & Neck study sequence immediately after Cleft Palate.
- Inspected the *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 30 (Pierre Robin sequence question and explanation, p. 278), *Plastic Surgery Case Review: Oral Board Study Guide*, Case 18 (pp. 72–74), and mapped the relevant UEMS ETR Version 2/2024 Cleft Lip / Palate and Craniofacial Surgery competencies (pp. 52–67).
- Added 13 teaching sections covering sequence pathogenesis, airway anatomy, clinical severity, syndromic associations, airway-first stabilisation, investigations/localisation, feeding and growth, stepwise treatment, tongue–lip adhesion, mandibular distraction, tracheostomy, complications and integrated planning.
- Added 15 original SBA Knowledge Check questions with five options, explanations, provenance and weak-point tags.
- Registered exact Study Room label `Pierre Robin sequence` and added the source crosswalk to the existing curriculum topic seed.
- Added item-by-item clinical quality review at `docs/content-reviews/PIERRE_ROBIN_SEQUENCE_MCQ_REVIEW.md`.
- Airway stability is prioritised; cleft palate is not treated as mandatory for diagnosis. Treatment is matched to obstruction level and severity; fixed distraction protocols are not presented as universal.
- Source status remains inspected and questions content-inspected; AI-assisted QA is not independent specialist approval. No XP/mastery unlock.
- Teaching plus Knowledge Check only. No separate Oral Challenge or learner-level selector/filter.
- GitHub Actions validation pending.


## 2026-12-03 — Giant Hairy Nevus (Case 21) — reclassified to Case Arena backlog
- This source-book scenario belongs in Case Arena, not in the Study Room chapter sequence. Case 21 is retained as a future Case Arena item; it does not determine the next Study Room topic.
- Inspected *Essentials of Plastic Surgery*, 3rd ed., Chapter 23 (pp. 301–306), *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 23 (pp. 218–221), UEMS ETR Version 2/2024 Skin and Soft Tissue Surgery (pp. 127–128), and the user's Case 21 rapid-recall source.
- Added 12 teaching sections and 15 original five-option SBA Knowledge Check questions.
- Covered projected adult size classification, phenotype, melanoma risk and uncertainty, warning signs, examination, neurocutaneous melanosis, MRI, targeted biopsy, treatment indications, excision planning, reconstruction and long-term surveillance.
- The initial implementation as a standalone Study Room pilot was a categorisation error. The lesson and review files are retained as draft source material for later Case Arena adaptation; the Study Room catalog registration and standalone curriculum mapping are removed.
- Tissue expansion is presented as one option rather than a universal requirement. Excision is not described as eliminating all melanoma risk. Timing is individualised; suspicious nodules require prompt biopsy.
- Do not publish this as a Study Room topic. Reassess and adapt it as Case Arena Case 21 when Case Arena work begins; independent specialist approval remains pending. No XP/mastery unlock.
- The Pierre Robin Sequence CI failure was traced to a missing required lesson version and two unsupported source identifiers in the crosswalk; both have been corrected. Final validation pending.


## 2026-12-03 — Study Room Chapter 21 Burns UEMS coverage completion
- Reconfirmed the Study Room sequence: Chapter 20 (BCC, cSCC and melanoma) is one Essentials chapter with related teaching subtopics; the latest in-progress subtopic was Non-melanoma Skin Cancer. Case-book order is not used.
- Chapter 21 Burns already existed as a 13-section lesson with 20 original five-option Knowledge Check questions and an item-by-item review. No duplicate lesson was created.
- Expanded the lesson to 14 sections by adding explicit paediatric burns, age-specific resuscitation, safeguarding / non-accidental injury, and psychosocial recovery content.
- Populated lesson-level UEMS competencies aligned to UEMS ETR Version 2/2024, Burns pages 41–45, including primary assessment/transfer, resuscitation/critical care, early surgery, technical skills, paediatric care, safeguarding, rehabilitation and recovery.
- Updated `docs/content-reviews/BURNS_MCQ_REVIEW.md` with a separate UEMS coverage audit. Existing 20 MCQs retained; no oral challenge added.
- Source status remains inspected and questions content-inspected; independent specialist approval remains pending. No XP/mastery unlock.
- Next Essentials chapter after Burns is Chapter 22 — Vascular Anomalies; its existing Study Room lesson is to be audited before deciding whether to deepen it or proceed to Chapter 23.


## 2026-12-03 — Study Room Chapter 22 Vascular Anomalies UEMS alignment
- Followed the Essentials chapter sequence after Chapter 21 Burns. Chapter 22 Vascular Anomalies already existed as a 15-section lesson with 20 original five-option Knowledge Check questions and item-by-item review; no duplicate module was created.
- Added explicit lesson-level UEMS competencies for classification, flow assessment, syndromic associations, imaging, medical/laser/interventional/surgical treatment, handheld Doppler and MDT care.
- Updated `docs/content-reviews/VASCULAR_ANOMALIES_MCQ_REVIEW.md` with a UEMS coverage audit mapped to ETR Version 2/2024, pp. 145–146.
- Lesson source status remains inspected; question status remains content-inspected. Independent specialist clinical approval remains pending. No XP/mastery unlock. Teaching plus Knowledge Check only.
- Chapter 23 — Congenital Melanocytic Nevi is the next Essentials chapter. Its existing Study Room lesson must be audited for completeness before moving to Chapter 24.


## 2026-12-03 — Study Room Chapter 23 Congenital Melanocytic Nevi UEMS alignment
- Continued the Essentials sequence after Chapter 22 Vascular Anomalies. Chapter 23 Congenital Melanocytic Nevi already existed as a 20-question Study Room lesson with item-by-item QA; no duplicate lesson was created.
- Added explicit lesson-level UEMS competencies for projected adult size classification, melanoma risk and biopsy, neurocutaneous melanosis and MRI, surveillance, treatment decisions, reconstruction and counselling.
- Updated `docs/content-reviews/CONGENITAL_MELANOCYTIC_NEVI_MCQ_REVIEW.md` with a UEMS coverage audit mapped to ETR Version 2/2024, pp. 127 and 130–131.
- The separately drafted Giant Hairy Nevus Case 21 remains Case Arena material and does not replace or reorder this Essentials Chapter 23 Study Room topic.
- Lesson source status remains inspected; questions remain content-inspected. Independent specialist clinical approval remains pending. No XP/mastery unlock.
- Chapter 24 — Head and Neck Embryology is next in the Essentials sequence; an existing lesson and 15-question review are present and should be audited, not duplicated.


## 2026-12-03 — Study Room sequence integrity: Essentials Chapters 16–24
- Corrected the Skin & Soft Tissue curriculum topic ordering so Chapter 20's two focused reinforcement lessons (Melanoma and Non-melanoma Skin Cancer) are grouped directly under/after the combined Chapter 20 topic and BEFORE Chapter 21 Burns. They are not independent Essentials chapters.
- Canonical sequence is now: Ch16 Skin Anatomy → Ch17 Wound Closure → Ch18 Scar Management → Ch19 Skin Grafting → Ch20 Skin Cancer and Melanoma (with Melanoma and Non-melanoma Skin Cancer deep dives) → Ch21 Burns → Ch22 Vascular Anomalies → Ch23 Congenital Melanocytic Nevi → Part III Ch24 Head and Neck Embryology.
- Case-book cases remain in Case Arena only. The Case 21 Giant Hairy Nevus draft is not a Study Room topic and does not alter the chapter sequence.
- The Pierre Robin Sequence syntax error was fixed. GitHub Actions run #935 completed successfully: `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Next Study Room continuation point: Chapter 24 — Head and Neck Embryology. Its existing lesson and 15-question QA review are present; audit/deepen this existing module before moving to Chapter 25. Do not create a duplicate.


## 2026-12-03 — Study Room visible-order source of truth and availability correction
- The actual navigation order in `src/App.tsx` is the authoritative Study Room sequence. Do not reorder the user's Study Room based on Essentials chapter numbers, Case Arena case order, or the source crosswalk.
- Restored the exact Foundations order confirmed by the user: Wound healing → Complex wound management → Sutures and needles → Basics of flaps → Perforator flaps → Tissue expansion → Microsurgery → Biomaterials → Negative Pressure Wound Therapy → Lasers → Anesthesia → Pain management in plastic surgery → Photography → Complication prevention → Reconstructive ladder.
- Fixed `lessonAvailability()`: topics rendered directly through existing lesson scaffolds (Complex wound management, Sutures and needles, Basics of flaps, Perforator flaps, Reconstructive ladder, Wound closure and Scar management, as well as Wound healing) must display **Interactive lesson**, not **In development**. Existing pilot-catalog lessons continue to display Interactive lesson.
- Do not recreate or re-review already implemented lessons merely because the status label was wrong. Check both direct `LessonRenderer` branches and `pilotLessonCatalog` before classifying a topic.
- The next unfinished visible Head & Neck item in the user's current sequence is **Facial trauma**. It is not the same curriculum label as the existing **Facial soft-tissue trauma** pilot; do not treat that existing pilot as completion of Facial trauma.
- No new Study Room lesson was created in this correction. Next task when the user resumes: start the exact visible **Facial trauma** topic, after inspecting its intended scope and confirming existing content; do not repeat completed Foundations, Skin & Soft Tissue, or preceding Head & Neck lessons.
- Product boundary remains unchanged: Case Arena cases stay in Case Arena; Study Room follows the user's visible topic order.


## Essentials 3rd-edition Study Room coverage audit — 2026-12-03

The uploaded Janis *Essentials of Plastic Surgery*, 3rd edition (2022) Markdown table of contents was inspected directly (127 chapters, Parts I–VII). The visible Study Room navigation remains the learner-facing sequence; additions below fill chapter-level coverage gaps without moving Case Arena content into Study Room.

### Added to Study Room navigation (framework topics; lessons not yet authored)

- **Foundations:** Vascularized composite allografts and transplant immunology (Chapter 7).
- **Head & Neck:** Surgical treatment of migraine headaches (25); velopharyngeal dysfunction (31); microtia (32); prominent ear (33); mandibular fractures (36); basic oral surgery (37); principles of head and neck cancer staging and management (38); scalp and calvarial reconstruction (39); cheek reconstruction (42); face transplantation (48).
- **Trunk & Lower Extremity:** Foot ulcers (68).
- **Hand & Upper Extremity:** Distal radius fractures (75); fingertip and nail-bed injuries (78–79); nerve transfers (83); hand and finger amputations (84); hand transplantation (86); targeted muscle reinnervation (87); hand rehabilitation (88); thumb reconstruction (89); soft-tissue coverage of the hand and upper extremity (90); brachial plexus (93); benign and malignant masses of the hand (96); rheumatoid arthritis (98); osteoarthritis (99).
- **Aesthetic Surgery:** Chemical peels (106); hair transplantation (108); blepharoptosis (111); perioral rejuvenation (114); genioplasty (117); liposuction (118); brachioplasty (119); abdominoplasty (120); medial thigh lift (121); body contouring after massive weight loss (122); buttock augmentation (123); male aesthetic plastic surgery (124); female aesthetic genital plastic surgery (125); gender affirmation surgery (126); noninvasive body contouring (127).

### Coverage notes

- Existing broader topics continue to cover their related chapter groups (e.g. breast topics 49–60, core skin topics 16–23, and several hand injury/reconstruction topics). The audit does not create duplicate entries where an existing topic is an appropriate chapter-level umbrella.
- Facial skeletal trauma and mandibular fracture content are separated in the navigation so the latter is not lost inside a generic facial-fracture label.
- Existing pilot implementations for migraine surgery, velopharyngeal dysfunction, microtia, prominent ear and basic oral surgery were not recreated; they are now surfaced in the visible Study Room navigation.
- Existing **Facial soft-tissue trauma** remains in the Trauma & Emergency pathway. It is not treated as completion of the separate visible **Facial trauma** topic.
- Added entries are navigation/framework entries only. Do not label them interactive or lesson-complete until the lesson content, MCQ review and independent clinical review are complete.
- Chapter coverage is a mapping aid, not a claim that every chapter has a complete lesson. Face transplantation, hand transplantation, gender affirmation and other specialist chapters should be taught at appropriate depth with explicit scope and multidisciplinary context.
- Next unfinished topic remains **Head & Neck → Facial trauma**, after the user’s previously established visible sequence. The added entries do not authorize skipping the agreed next lesson.


## 2026-12-03 — Study Room Facial trauma and Curriculum-to-Study Room routing

- Implemented the exact visible topic **Head & Neck → Facial trauma**. Scope is the structured initial assessment and prioritisation of facial trauma: ATLS, airway, haemorrhage, neurological protection, focused history, external/intraoral/ocular/cranial nerve examination, imaging, time-critical ocular/skull-base signs and multidisciplinary sequencing.
- Deliberately separated the scope from the next **Facial fractures** topic (fracture-pattern-specific assessment and management) and the existing **Facial soft-tissue trauma** topic (wound classification and repair). Do not mark either neighbouring topic complete because this lesson exists.
- Primary source directly inspected: Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 35, pp. 444–449. Q&A Companion Chapter 35, pp. 315–324 inspected for examinable angles. Source crosswalk records verified chapter mapping; UEMS mapping is still pending direct verification.
- Added `src/LearningEngine/facialTraumaLesson.ts`: 13 substantive teaching sections and 15 original five-option SBA Knowledge Check questions. Lesson source status is **inspected**, not clinically approved. Questions are content-inspected only.
- Added item-by-item QA at `docs/content-reviews/FACIAL_TRAUMA_MCQ_REVIEW.md`. All 15 items passed internal source-consistency, answer-key, distractor, accuracy and ambiguity review. Independent specialist approval remains pending.
- Routed the lesson directly in Study Room and corrected Curriculum's **Start learning** action to use a single navigation helper that sets the topic, resets the stage and exits the Curriculum detail state before opening Study Room.
- No Oral Challenge section was added. XP/mastery eligibility remains locked until independent clinical approval. The broader XP system audit/rebalancing is intentionally deferred until the Study Room content sequence is complete, as requested.
- Next visible Head & Neck topic after Facial trauma remains **Facial fractures**. Do not skip or duplicate the existing facial soft-tissue trauma lesson.

## 2026-12-03 — Curriculum learner-facing clarity
- Removed internal source-mapping labels (Mapped, Not mapped, Source-reviewed) and source-coverage counts from the learner-facing Curriculum UI. Source mapping/review metadata remains internal content-governance data.
- Curriculum topic rows now show only learner-relevant availability/completion wording: interactive lesson available, learning guide in development, or completed.
- Moved Topic Overview directly above the topic list so selecting a topic reveals its summary and learning objectives immediately, rather than below the full list.
- Removed the redundant Oral Challenge action from the Curriculum topic panel; Study Room remains the learning destination.
- Build verification for the UI commits is running in GitHub Actions; do not mark verified until the latest run passes.

## 2026-12-03 — Direct AI challenge from Curriculum
- Added a secondary “Challenge with AI” action beside “Start lesson” in the selected Curriculum topic overview.
- The action opens AI Oral Exam directly with the selected topic preloaded; it does not alter Study Room completion or XP by itself.
- The existing Start lesson route remains unchanged.
- Verify the app build and worker check in GitHub Actions before marking this UI change validated.


## Continuation update — 2026-12-03: Global knowledge search entry point
- [x] Replaced the unexplained top-bar flame/day-streak counter with a persistent search icon that opens Medical Search; the streak remains tracked in progression/dashboard rather than occupying the global header.
- [x] Added a section-level index for structured Study Room lesson records. It indexes original lesson explanations, bullets, comparison-table cells, recall questions/answers/explanations, tags and source metadata; copyrighted source-book passages are not copied into the index.
- [x] Search tokenises multi-word queries, requires every query term to match, ranks exact-phrase matches higher, applies the selected world filter to lesson results, shows a contextual snippet and opens the matching lesson section.
- [x] Case Arena source cases remain outside the Study Room index. Search results display the lesson's actual review status and source provenance.
- [ ] Extend indexing to interactive Pilot-only lesson components whose teaching prose currently lives directly in React component markup and is not represented in the structured lesson schema. Do not imply those component-only passages are searchable until indexed.
- [ ] Add automated index validation: every indexed lesson must map to an existing topic/section; placeholder or unreviewed material must retain its true review status and must never appear as approved teaching content.
- [ ] Verify npm run build and npm run worker:check after implementation.
- [ ] Do not index the full five copyrighted source Markdown files. Use them to author original lesson explanations; search PLASTQUEST-authored content and display source/page provenance only.

## 2026-12-03 — Full-text Study Room search implementation
- Added `src/data/lessonSearchIndex.ts`, which builds section-level search records from 42 structured Study Room lesson models already used by Study Room. Indexed fields include original section prose, bullets, table headers/cells, checkpoints, level-specific content, tags, topic/world and source provenance.
- Replaced the static `public/knowledge-index.json` heading-only fetch in Medical Search with the lesson-content index. Search uses all query terms, respects the selected world, shows a short matching excerpt and review/source metadata, and is capped to the best 60 section matches.
- Added direct section navigation: a result opens the owning Study Room topic at the matched section. Case Arena case-book material and full copyrighted source-book text are not indexed; the five source pillars remain source/provenance references.
- Added **Head & Neck → Facial fractures** to the search topic pathways. This is the next lesson after Facial trauma; it is not marked as an existing completed lesson.
- Build verification must be based on the latest GitHub Actions run, not earlier intermediate commits.


## 2026-12-03 — Medical Search tokenizer correction and coverage boundary
- Corrected the multi-term tokenizer to split on actual whitespace and punctuation; previously escaped whitespace syntax could treat the letter “s” as a delimiter rather than whitespace.
- Added the next visible Head & Neck pathway, **Facial fractures**, without marking it complete or conflating it with Facial trauma.
- The search index covers 42 structured Study Room lesson models plus six standalone interactive pilot lessons. Standalone interactive pilot lessons are now included as searchable text via a controlled extraction of their learner-facing string and JSX text content. Structured lessons retain exact section-level navigation; pilot matches open the owning interactive lesson because their internal stages are component-driven.
- The full five copyrighted source Markdown files remain excluded from search. Search is for PLASTQUEST-authored teaching text, with source provenance only.
- [x] Validation: the tokenizer correction, world filtering, structured section navigation and Study Room lesson routing are included in the passing GitHub Actions build. Pilot content coverage is validated by the build-time search-index check; pilot results open their lesson rather than an internal stage.


## 2026-12-03 — Head & Neck → Facial fractures
- Added the next visible Study Room topic **Facial fractures**, immediately after **Facial trauma**. Previous lessons were not recreated.
- Source inspection completed for the lesson scope: Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 35 (Facial Skeletal Trauma), pp. 444–471; Q&A Companion 2nd ed., Chapter 35, pp. 315–324; UEMS PRAS ETR v2/2024, Craniomaxillofacial Trauma, pp. 70–72.
- Implemented `src/LearningEngine/facialFracturesLesson.ts` with 14 substantive teaching sections and 15 original five-option SBA Knowledge Check questions.
- Scope covers frontal sinus, NOE, nasal/septal, orbital, ZMC, zygomatic arch, maxillary/Le Fort and panfacial fractures, including imaging, occlusion, operative planning, paediatric considerations, complications and follow-up.
- **Mandibular fractures remain a separate Study Room topic** (Janis Chapter 36). Mandibular fracture-specific teaching, fixation biomechanics, condylar management and questions were removed from this lesson to preserve the visible curriculum sequence.
- The lesson does not repeat the previous Facial trauma primary-survey lesson and does not absorb the separate Facial soft-tissue trauma topic.
- Added the lesson to Study Room routing and the full-text search index. Search can navigate directly to its matched section.
- Added item-level internal QA at `docs/content-reviews/FACIAL_FRACTURES_MCQ_REVIEW.md`. Internal review complete; independent clinical approval remains pending. Lesson source status remains **inspected**, and XP/mastery eligibility remains locked.
- [x] GitHub Actions Build check #47064486423 passed on commit `3c081fda392fb5246d6b74632e55c3c96e9f731b`: `npm install`, `npm run build` and `npm run worker:check` all succeeded.
- The next visible Head & Neck topic after this lesson is **Nasal reconstruction**.


## 2026-12-03 — Standalone pilot search coverage
- Extended Medical Search to include learner-facing prose, recall prompts/answers, clinical cases and defence prompts from the six substantive standalone React pilots: Reconstructive Principles, Basic Hand Examination, Flexor Tendon Injuries, Extensor Tendon Injuries, Peripheral Nerve Injuries and Hand Fractures.
- Pilot content is extracted from source strings and JSX text at build time in the search-index module; copyrighted source Markdown is still excluded. Structured lessons continue to navigate to the exact matching section; pilot matches open the owning interactive lesson.
- Extended `scripts/check-lesson-search-index.mjs` so the six pilot files and extraction path are checked during `npm run build`.
- [x] Verified on GitHub Actions run #47065437422 (commit `20257149ba820e3e94a1d07813aa0079fa54c012`): search-index validation passed for 42 structured lesson records and the six pilot source imports; `npm run build` and `npm run worker:check` both passed.


## Continuation update — 2026-12-03: Medical Search audit
- [x] Confirmed the Medical Search page already searches indexed Study Room lesson-section content, not only topic metadata.
- [x] Structured lesson indexing includes section body text, bullets, table headers/rows, Knowledge Check prompts/answers/explanations, level content, tags and source provenance.
- [x] Search results show a contextual snippet and open the matching Study Room section where a stable section ID exists.
- [x] Facial fractures are a required learner-facing curriculum topic; any prior removal from Medical Search was erroneous and has been reversed.
- [x] CI validation must confirm Facial fractures remains present in the learner-facing search index; it must not be blocked from re-entry.
- [ ] Expand raw-text indexing and validation to every interactive pilot lesson not already represented by a structured lesson record.
- [ ] Improve matching for clinical synonyms and multi-term queries; verify ranking and result navigation on mobile.
- [ ] Audit index coverage against the visible Study Room curriculum and report indexed versus unindexed topics honestly.
- [ ] Re-run the full build and worker dry-run after these changes.


## 2026-12-03 — Medical Search continuation and next Study Room topic
- [x] Verified commit `d28c44a` Build check completed successfully (GitHub Actions run #1007).
- [x] Facial fractures are part of the required curriculum and Medical Search; any prior removal/CI exclusion was erroneous and must not recur.
- [x] Audited structured full-text indexing: prose, bullets, tables, checkpoints, level variants, tags and source metadata are indexed with direct section IDs.
- [x] Confirmed pilot coverage is incomplete: six interactive pilots are currently indexed as raw searchable text; other pilot components remain to be audited and added where appropriate.
- [x] Added initial clinical synonym/abbreviation expansion in commit `8890a5e` (nasal/nose, STSG, FTSG, DIEP, TRAM, ALT, SIEA, BCC/SCC, NPWT and VCA). CI verification is pending.
- [x] Facial fractures is indexed as a structured lesson record; continue adding raw-text indexing only for interactive pilot lessons that do not already have structured lesson records.
- [ ] Extend synonym coverage and validate relevance, mobile behaviour, snippets, world filters and direct navigation.
- [ ] Verify npm run build and npm run worker:check.
- **Next Study Room content topic after Medical Search is verified: Nasal Reconstruction.** Verify existing topic/lesson status and source mapping before editing; follow the Essentials chapter sequence and do not use Case Arena case order.


## 2026-12-03 — Medical Search coverage expansion and Nasal Reconstruction lesson
- [x] Expanded raw-text indexing from the initial six standalone pilots to every component registered in pilotLessonCatalog.tsx (39 interactive pilots total). The build-time index extracts learner-facing strings and JSX text; structured lessons retain exact section navigation and pilot matches open the owning lesson.
- [x] Strengthened scripts/check-lesson-search-index.mjs to compare the full pilot catalog against raw imports and searchable topic entries, validate required structured lesson fields, and protect the search normalization/synonym layer.
- [x] Corrected search normalization to handle real whitespace and punctuation consistently; multi-word clinical aliases are matched as phrases rather than split into unrelated single-word alternatives.
- [x] Added clinical synonym expansion for common abbreviations and equivalent terms, including STSG, FTSG, DIEP, TRAM, ALT, SIEA, BCC, SCC, NPWT and VCA, plus nasal/nose.
- [x] Verified the all-pilot search-index coverage gate and full build on GitHub Actions run #47067472938 (commit fdd7861). The later search UI and lesson integration commits have their own CI checks in progress; verify the latest default-branch run before declaring the combined change complete.
- [x] Added src/LearningEngine/nasalReconstructionLesson.ts: 15 substantive teaching sections and 20 original five-option SBA Knowledge Check questions. No separate Oral Challenge section was added.
- [x] Routed Nasal Reconstruction to LessonRenderer, added it to the structured Medical Search index and connected its source crosswalk node.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 41, pp. 549–565; Q&A Companion, Chapter 41, pp. 375–381 and related case questions; UEMS PRAS ETR Version 2/2024, Head and Neck Surgery — Reconstruction of specific sites, pp. 106–107.
- [x] Verified the combined Medical Search and Nasal Reconstruction implementation on GitHub Actions run #47067976256 (commit 82d7174): npm install, npm run build and npm run worker:check all succeeded. Lesson status remains inspected; independent specialist approval is still required before it can award XP/mastery.


## 2026-12-03 — Eyelid Reconstruction Study Room lesson
- [x] Inspected Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 40, pp. 529–547, including eyelid anatomy, defect assessment, lamellar reconstruction, grafts, primary closure, Tenzel, Cutler-Beard, Hughes, Tripier, Mustardé and canthal anchoring.
- [x] Inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed., Chapter 40, pp. 364–371 and clinical case explanations.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–21.
- [x] Added `src/LearningEngine/eyelidReconstructionLesson.ts` with 15 structured teaching sections and 15 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Integrated the lesson into Study Room routing, structured Medical Search indexing and the Head & Neck curriculum source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding and XP/mastery eligibility must not be implied.
- [ ] Verify npm install, npm run build, npm run worker:check and the lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Ear Reconstruction.


## 2026-12-03 — Ear Reconstruction Study Room lesson
- [x] Inspected Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 43: Ear Reconstruction, pp. 577–589.
- [x] Inspected Janis, Chapter 32: Microtia, pp. 400–414, and Chapter 33: Prominent Ear, pp. 415–429.
- [x] Inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed., Chapter 43: Ear Reconstruction, pp. 397–405.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Ear Anomalies and Ear Reconstruction, pp. 76–77.
- [x] Added `src/LearningEngine/earReconstructionLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Integrated the lesson into Study Room routing, structured Medical Search indexing and the Head & Neck curriculum source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Lip Reconstruction.


## 2026-12-03 — Lip Reconstruction Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 44: Lip Reconstruction, pp. 590–604.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 44: Lip Reconstruction, pp. 400–407.
- [x] Mapped relevant UEMS PRAS ETR v2/2024 facial/lip and Head & Neck reconstruction competencies (pp. 19–21 and 96–109); specific flap algorithms remain grounded in Janis Chapter 44.
- [x] Added `src/LearningEngine/lipReconstructionLesson.ts` with 13 structured teaching sections and 15 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Integrated Lip Reconstruction into Study Room routing, direct lesson availability, structured Medical Search indexing and the Head & Neck source crosswalk.
- [x] Kept lesson source status at **inspected**; independent specialist approval remains outstanding. XP/mastery eligibility must not be implied.
- [x] Corrected three unsupported section-kind labels in Ear Reconstruction and corrected the same schema mismatch before integrating Lip Reconstruction.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** follow the existing Head & Neck sequence after Lip Reconstruction; inspect Mandibular Reconstruction source mapping before implementation.


## 2026-12-03 — Mandibular Reconstruction Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 45: Mandibular Reconstruction, pp. 605–614.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed., Chapter 45: Mandibular Reconstruction, pp. 408–415.
- [x] Mapped UEMS PRAS ETR v2/2024 competencies in Craniomaxillofacial and Orthognathic Surgery, Head and Neck Surgery, and Microsurgery (pp. 68–74, 96–109, 121–124). Specific mandibular reconstruction algorithms remain grounded in Janis Chapter 45.
- [x] Added `src/LearningEngine/mandibularReconstructionLesson.ts` with 14 structured teaching sections and 15 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Integrated Mandibular Reconstruction into Study Room routing, direct lesson availability, structured Medical Search indexing and the Head & Neck source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Pharyngeal and Oesophageal Reconstruction.


## 2026-12-03 — Pharyngeal and Oesophageal Reconstruction Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 46: Pharyngeal and Esophageal Reconstruction, pp. 615–630.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 46: Pharyngeal and Esophageal Reconstruction, pp. 416–426.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Head and Neck Surgery — techniques and reconstruction of specific head and neck sites (pp. 96–109; specific-site competencies pp. 103–107) and Microsurgery (pp. 121–124).
- [x] Added `src/LearningEngine/pharyngealOesophagealReconstructionLesson.ts` with 15 structured teaching sections and 15 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Covered anatomy and vascular supply, clinical assessment, investigations and MDT planning, Disa classification, primary closure and patch repair, partial and circumferential defects, tubed radial forearm and ALT flaps, free jejunum, gastric pull-up, colon transposition, recipient vessels, complications, rehabilitation and a defect-based algorithm.
- [x] Integrated the lesson into Study Room routing, structured Medical Search indexing and the Head & Neck source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding. XP/mastery eligibility must not be implied.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Facial Reanimation.


## 2026-12-03 — Facial Reanimation Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 47: Facial Reanimation, pp. 633–654.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 47: Facial Reanimation, pp. 428–438.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Facial Reanimation, pp. 108–109.
- [x] Added `src/LearningEngine/facialReanimationLesson.ts` with 15 structured teaching sections and 20 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Covered facial nerve anatomy/localisation, aetiology, grading, investigations and prognosis, timing, primary repair and cable grafts, cross-face nerve grafting, hypoglossal and masseteric transfers, temporalis/masseter/digastric transfers, gracilis free functional muscle transfer, static slings, ocular protection, synkinesis, complications and an integrated algorithm.
- [x] Integrated Facial Reanimation into Study Room routing, direct lesson availability, Medical Search indexing and the Head & Neck source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding. XP/mastery eligibility must not be implied.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Nasal Trauma.


## 2026-12-03 — Nasal Trauma Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 35: Facial Skeletal Trauma — Nasal Fractures, pp. 455–456.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 35: Management of Nasal Fractures, pp. 317–318.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Craniomaxillofacial and Orthognathic Surgery facial trauma competencies and technical skills, pp. 71–73.
- [x] Added `src/LearningEngine/nasalTraumaLesson.ts` with 14 structured teaching sections and 18 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Covered ATLS priorities, nasal anatomy, history, external and internal examination, septal haematoma, Rohrich–Adams classification, imaging, timing, closed and open reduction, open wounds, paediatric trauma, complications and follow-up.
- [x] Integrated Nasal Trauma into Study Room routing, direct lesson availability, Medical Search indexing and the Head & Neck source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding. XP/mastery eligibility must not be implied.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Breast Anatomy and Embryology.


## 2026-12-03 — Breast Anatomy and Embryology Study Room lesson
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 49: Breast Anatomy and Embryology, pp. 667–677.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 49: Breast Anatomy and Embryology, pp. 447–455.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, p. 30.
- [x] Added `src/LearningEngine/breastAnatomyEmbryologyLesson.ts` with 14 structured teaching sections and 20 original five-option SBA Knowledge Check questions. No separate Oral Challenge section.
- [x] Covered embryology and milk line, Tanner stages, surface anatomy, parenchyma and ducts, Cooper ligaments and IMF, arterial and venous supply, sensory innervation, lymphatic drainage, axillary levels, endocrine physiology, pregnancy and lactation, involution, chest-wall anatomy and surgical applications.
- [x] Integrated the lesson into Study Room routing, structured Medical Search indexing and the Breast curriculum source crosswalk.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding. XP/mastery eligibility must not be implied.
- [ ] Verify npm install, npm run build, npm run worker:check and lesson-search index validation in GitHub Actions.
- **Next Study Room topic:** Continue in the existing curriculum order after the Head & Neck sequence; do not jump ahead to later domains.


## 2026-12-03 — Curriculum availability and sequence correction
- [x] Diagnosed why completed Head & Neck lessons still displayed "In development": the latest Breast Anatomy source-crosswalk entry used an invalid source ID (`uems` instead of the required `uems-2024`), so the latest build failed and the deployment did not advance.
- [x] Corrected the UEMS source ID.
- [x] Added Breast Anatomy and Embryology to the direct-lesson availability registry so its Curriculum and Study Room labels agree with its actual route.
- [x] Restored Facial fractures and Mandibular fractures to the displayed curriculum topic list after confirming that source-book topics must remain represented; availability labels reflect whether a lesson is implemented.
- [ ] Re-run build and worker dry-run; confirm the latest deployment includes the status corrections.
- [ ] Resume lesson creation in the existing curriculum order, completing the current domain before moving to the next domain.


## 2026-12-03 — Restore source-book fracture topics
- [x] Restored **Facial fractures** and **Mandibular fractures** in the Head & Neck curriculum list.
- [x] Restored the existing direct-lesson availability mapping for Facial fractures; Mandibular fractures remains visible and is labelled according to its actual implementation status.
- [x] Confirmed that curriculum coverage follows Essentials and UEMS source scope; user study preferences must not remove source-book topics.


## 2026-12-03 — Mandibular Fractures Study Room lesson and sequence audit
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 36: Mandibular Fractures, pp. 472–485.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 36, pp. 325–331.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Craniomaxillofacial Trauma, pp. 70–71.
- [x] Added `src/LearningEngine/mandibularFracturesLesson.ts` with 14 structured teaching sections and 15 original five-option SBA Knowledge Check questions.
- [x] Integrated Mandibular Fractures into Study Room routing, the Head & Neck topic list, Medical Search and the UEMS/source crosswalk.
- [x] Added Nasal Trauma to the visible Head & Neck topic list; its existing Study Room route and searchable lesson are retained.
- [x] Kept source review status at `inspected`; independent specialist approval remains outstanding.
- [ ] Verify npm install, npm run build, npm run worker:check and deployment.
- **Current progression point:** Breast Anatomy and Embryology. Resume after the sequence/status audit confirms the completed lessons display correctly.


## 2026-12-03 — Principles of Head and Neck Cancer: Staging and Management
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 38, pp. 505–516.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 38, pp. 344–353.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Head and Neck Surgery — Non-skin-related Neoplasia, pp. 102–103.
- [x] Added 14 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the lesson into Study Room routing, direct lesson availability, Medical Search and source crosswalk.
- [x] Preserved source distinctions: AJCC 8th edition content is identified as the chapter's framework; staging is site-specific. Current local cancer network/MDT guidance remains necessary.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [ ] Verify npm run build, npm run worker:check and deployment.
- **Next topic in Head & Neck sequence:** Scalp and Calvarial Reconstruction.


## 2026-12-03 — Scalp and Calvarial Reconstruction
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 39, pp. 517–529.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 39, pp. 354–363.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–20. The UEMS module includes scalp; it does not provide a separate calvarial reconstruction competency list.
- [x] Added 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated into Study Room routing, direct lesson availability, Medical Search and source crosswalk.
- [x] Preserved Essentials chapter algorithms and distinctions for anterior, parietal, occipital, vertex and near-total defects.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [ ] Verify npm run build, npm run worker:check and deployment.
- **Next topic in Head & Neck sequence:** Cheek Reconstruction.


## 2026-12-03 — Cheek Reconstruction
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 42, pp. 568–576.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 42, pp. 383–391.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Head and Neck Surgery, pp. 96–99. Mapped broad head/neck soft-tissue reconstruction competencies without inventing a cheek-specific UEMS algorithm.
- [x] Added 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated into Study Room routing, direct lesson availability, Medical Search and source crosswalk.
- [x] Covered partial- and full-thickness defects, local/cervicofacial/cervicopectoral flaps, tissue expansion, lining, salvage/free flaps and secondary revision.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [ ] Verify npm run build, npm run worker:check and deployment.
- **Next topic in Head & Neck sequence:** Face Transplantation.


## 2026-12-03 — Face Transplantation
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 48, pp. 656–663.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 48, pp. 439–444.
- [x] Inspected UEMS PRAS ETR Version 2/2024. Mapped only broad microsurgery, reconstructive planning and MDT competencies; no face-transplant-specific UEMS competency was identified.
- [x] Added 15 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated into Study Room routing, direct lesson availability, Medical Search and source crosswalk.
- [x] Covered indications, FACES, contraindications, candidate workup, surgical planning, donor/recipient teams, operative sequence, immunosuppression, rejection/Banff, outcomes and ethical controversies.
- [x] Historical outcomes and mortality data are explicitly identified as source-era data, not current global statistics.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [ ] Verify npm run build, npm run worker:check and deployment.
- **Next topic in Head & Neck sequence:** continue with the next topic in the Master Roadmap after Face Transplantation.


## 2026-12-03 — Breast Anatomy and Embryology sequence audit after Face Transplantation
- [x] Confirmed the authoritative Study Room sequence: Face Transplantation (Chapter 48) is followed by Breast Anatomy and Embryology (Chapter 49), then Congenital Breast Deformities (Chapter 50).
- [x] Reused the existing `src/LearningEngine/breastAnatomyEmbryologyLesson.ts`; no duplicate lesson was created.
- [x] Reconfirmed the mapped source records: Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 49, pp. 667–677; Q&A Companion, 2nd ed., Chapter 49, pp. 447–455; UEMS PRAS ETR Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, p. 30.
- [x] Audited the existing lesson structure: 15 teaching sections and 20 original five-option SBA questions.
- [x] Confirmed Study Room routing, curriculum crosswalk entry and Medical Search topic entry.
- [x] Removed learner-facing source narration and changed the UEMS-recall question into a clinically framed anatomy/application question.
- [x] Removed an unsupported frequency ranking for polythelia because the Q&A text is internally inconsistent on that ranking; retained the clinically useful developmental point without asserting a prevalence order.
- [x] Preserved source status as `inspected`; independent specialist approval remains outstanding.
- [ ] Verify GitHub Actions for the editorial correction and confirm build/worker checks.
- **Next new Study Room topic:** Congenital Breast Deformities — Chapter 50.


## 2026-12-03 — Congenital Breast Deformities (Chapter 50)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 50, pp. 678–685.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 50, pp. 456–462.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, p. 30. Mapped developmental abnormalities, accessory tissue, Poland syndrome, chest-wall/limb abnormalities and general assessment competencies without inventing a UEMS-specific operative algorithm.
- [x] Added `src/LearningEngine/congenitalBreastDeformitiesLesson.ts` with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered counselling, assessment, Poland syndrome, Kajava classification, polythelia, polymastia, athelia/amastia/amazia, Trier classification, hypomastia, tuberous breast/Meara grading, nipple inversion and synmastia.
- [x] Integrated the lesson into Study Room routing, Medical Search topic discovery and searchable lesson indexing.
- [x] Added source mapping, objectives, prerequisites and UEMS competency boundaries to the curriculum crosswalk.
- [x] Preserved source provenance in metadata; learner-facing content contains no source-narration lead-ins.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [ ] Verify GitHub Actions build, `npm run build` and `npm run worker:check` for all integration commits.
- **Next Study Room topic:** Breast Augmentation — Chapter 51.


## 2026-12-03 — Breast Augmentation (Chapter 51)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 51, pp. 686–709.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 51, pp. 462–465.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Breast Surgery, pp. 30–31. Mapped breast aesthetic analysis, measurements, focused history, examination, psychological/psychosexual considerations and surgical planning; did not invent a UEMS-prescribed implant or pocket algorithm.
- [x] Added `src/LearningEngine/breastAugmentationLesson.ts` with 19 structured teaching sections and 20 original five-option SBA questions.
- [x] Covered indications/contraindications, patient selection, examination and measurements, implant filler/surface/shape/profile, incision choices, pocket planes, dual plane I–III, IMF planning, operative principles, postoperative care, Baker grading, rupture imaging, malposition/double bubble, BIA-ALCL and revision.
- [x] Integrated the lesson into Study Room routing, Medical Search topic discovery and searchable lesson indexing.
- [x] Added source mapping, objectives, prerequisites and UEMS competency boundaries to the curriculum crosswalk.
- [x] Historical regulatory statements and numerical complication/risk rates from the 2022 textbook are not presented as current universal recommendations.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [x] Verified all six GitHub Actions workflows for the lesson and integrations; each passed `npm install`, `npm run build` and `npm run worker:check` (runs 47088965637, 47089042803, 47089048283, 47089054813, 47089061528, 47089069280).
- [x] Build/worker checks passed for every Breast Augmentation integration commit.
- **Next Study Room topic:** Mastopexy — Chapter 52; inspect existing topic/lesson status before creating anything.


## 2026-12-03 — Mastopexy (Chapter 52)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 52, pp. 710–727.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 52, pp. 476–480.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery, pp. 30–31. Mapped breast assessment, aesthetic analysis, psychological suitability, consent, surgical planning and knowledge of mastopexy patterns; did not invent a UEMS-specific operative algorithm.
- [x] Added `src/LearningEngine/mastopexyLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered ptosis aetiology, Regnault classification, assessment and measurements, periareolar/vertical/Wise patterns, parenchymal support, pseudoptosis, massive-weight-loss breast, augmentation/explantation considerations, complications and follow-up.
- [x] Integrated into Study Room routing, Medical Search topic discovery, searchable lesson indexing and source crosswalk.
- [x] Preserved source boundaries: no single UEMS-prescribed mastopexy technique/pedicle is claimed; historical source-era figures are not used as current practice recommendations.
- [x] Source review status: inspected; independent specialist approval remains outstanding.
- [x] Verified all six GitHub Actions workflows: lesson plus five integration commits; each passed `npm install`, `npm run build` and `npm run worker:check` (runs 47090408795, 47090489781, 47090495704, 47090502195, 47090511035, 47090514879).
- [x] Build and worker checks passed for every Mastopexy integration commit.
- **Next Study Room topic:** Inspect the existing curriculum sequence after Mastopexy; do not infer the next topic from textbook chapter numbering alone.


## 2026-12-03 — Augmentation-Mastopexy (Chapter 53)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 53, pp. 728–734.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 53, pp. 487–492.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery, pp. 30–31. Mapped aesthetic assessment, measurements, diagnostic synthesis and surgical planning; no UEMS-specific staging algorithm is claimed.
- [x] Added `src/LearningEngine/augmentationMastopexyLesson.ts` with 15 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered indications and alternatives, Regnault/pseudoptosis, tissue-based triad, one-stage versus staged surgery, skin pattern selection, implant and pocket planning, implant-first tailoring, complications, explantation and tuberous breast considerations.
- [x] Integrated into Study Room routing, Medical Search topic discovery, searchable lesson indexing and source crosswalk.
- [x] Historical revision-rate figures are contextual source data, not presented as a guaranteed current individual risk.
- [x] Verified all six Augmentation-Mastopexy workflows (lesson plus five integrations); each passed `npm install`, `npm run build` and `npm run worker:check` (runs 47091329133, 47091409309, 47091413089, 47091420872, 47091425700, 47091432996).
- [x] Corrected the Study Room catalogue: `Augmentation` is now labelled `Breast augmentation` to match Essentials Chapter 51 and its existing complete lesson; Breast Augmentation, Mastopexy and Augmentation-Mastopexy are all recognised as interactive lessons instead of being incorrectly labelled `In development` (App fix commit `f670bc4a52b2a737474a1f0f7fc434905fcba113`; workflow 47092718178 passed all three checks).
- [x] Clarified non-duplicate chapter scope: Chapter 51 = implant-based volume augmentation; Chapter 52 = ptosis correction and breast reshaping without an implant as the defining objective; Chapter 53 = combined volume augmentation and ptosis correction; Chapter 54 = reduction for symptomatic/macromastic breast volume, with resection, pedicle/NAC preservation and functional outcomes as the central focus.
- **Next Study Room topic:** Breast Reduction — Chapter 54. Keep its teaching and question bank distinct from the augmentation and mastopexy chapters.


## 2026-12-03 — Breast Reduction (Chapter 54)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 54, pp. 735–752.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 54, pp. 493–500.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery, pp. 30–37. Mapped knowledge of reduction patterns and complications, focused breast history and examination, investigations, clinical judgement, Wise-pattern and vertical-pattern reduction, and asymmetric reduction competencies. UEMS does not mandate one universal pedicle.
- [x] Added `src/LearningEngine/breastReductionLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept the chapter distinct from adjacent topics: symptomatic macromastia, functional assessment, resection planning, pedicle selection, NAC perfusion/sensation/lactation, free nipple graft decisions, reduction-specific complications and secondary reduction. Implant choice and isolated ptosis correction remain in their own chapters.
- [x] Integrated the lesson into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all five current-HEAD integrations. All five runs passed `npm install`, `npm run build` and `npm run worker:check` (runs 47094039724, 47094049359, 47094057352, 47094066293, 47094076653).
- **Next Study Room topic:** Gynecomastia — inspect the Chapter 55 source mapping and existing lesson status before creating or changing anything.


- [x] Breast Reduction current-HEAD validation completed successfully after correcting the lesson schema; the earlier failed runs were pre-fix commits.


## 2026-12-03 — Gynecomastia (Chapter 55)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 55, pp. 753–762.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 55, pp. 499–507.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery, pp. 34–37. Mapped presentation, aetiology, management and complications; focused breast history and examination; investigations and diagnostic synthesis; and excision incorporating appropriate liposuction.
- [x] Added `src/LearningEngine/gynecomastiaLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept the topic distinct from female breast reduction and mastopexy: male chest anatomy, pseudogynecomastia, endocrine/drug causes, testicular assessment, malignancy red flags, male-specific classification, inframammary fold contouring and subareolar saucer prevention.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all five current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47094669814, 47094688669, 47094699938, 47094708612, 47094718181).
- **Next Study Room topic:** Breast Cancer — inspect existing source mapping and lesson status before creating or changing anything.


- [x] Gynecomastia lesson and all five integrations passed current-HEAD validation after the lesson schema correction; the earlier failed runs were pre-fix commits.


## 2026-12-03 — Breast Cancer (Chapter 56)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 56, pp. 763–776.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 56, pp. 508–516.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery — Breast Cancer, pp. 31–34. Mapped histology/DCIS, TNM and prognostic factors, genetics, screening, systemic and surgical pathways, triple assessment, imaging, biopsy, axillary surgery, mastectomy and oncoplastic competencies.
- [x] Added `src/LearningEngine/breastCancerLesson.ts` with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this chapter distinct from benign breast surgery and reconstruction: cancer diagnosis, biomarkers, staging, MDT, oncologic resection, axillary management, systemic/radiation therapy and oncoplastic decision-making.
- [x] Explicitly flagged historical source staging tables and drug regimens: use current UICC/AJCC staging and current specialist MDT guidance; do not treat older textbook regimens as current prescriptions.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47095248097, 47095330309, 47095338691, 47095349017, 47095358775).
- **Next Study Room topic:** Autologous Breast Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.


## 2026-12-03 — Autologous Breast Reconstruction (Chapter 57)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 57, pp. 777–793.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 57, pp. 517–526.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Reconstruction — Autologous Tissue Based Techniques, pp. 39–40. Mapped flap classification, microsurgical principles, LD/abdominal/GAP/TUG/TDAP anatomy, IBR/DBR, radiotherapy effects, donor-site assessment, complications, PROMs, flap monitoring, salvage and lipomodelling.
- [x] Added `src/LearningEngine/autologousBreastReconstructionLesson.ts` with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson focused on autologous reconstruction and donor-site/microsurgical decisions; oncologic diagnosis and implant-based reconstruction remain in separate chapters.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47095847330, 47095892688, 47095900060, 47095909258, 47095919036).
- **Next Study Room topic:** Implant-Based Breast Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.

## FUTURE PLATFORM EXPANSION — BILINGUAL WEB & iOS

**Product direction:** Complete the English web product first. After the web experience, educational content, progression systems, account features and monetization foundations are complete and verified, deliver full English/Turkish localization, then package and release the product as a native iOS app. This workstream must not interrupt, reorder, or reduce the quality requirements of the active Study Room curriculum.

### Phase 1 — Complete and stabilize the English web product
- [ ] Complete the planned English curriculum, Study Lessons, Knowledge Checks, MCQ banks, Case Arena and all other approved learning features.
- [ ] Complete and verify XP, levels, quests, achievements, streaks, weak-point tracking, mastery and user progress persistence.
- [ ] Complete account, authentication, authorization and cross-device progress behavior; verify all user-owned data is scoped securely.
- [ ] Complete AI learning, search, assessment and feedback workflows, including error handling and usage controls.
- [ ] Complete Free/Premium product definitions and server-side entitlement foundations before commercial launch.
- [ ] Run end-to-end regression, accessibility, security, performance and deployment checks. Do not mark a feature complete without passing its required checks.

### Phase 2 — English/Turkish localization (after English content freeze)
- [ ] Add a centralized localization architecture; UI components must not accumulate hard-coded user-facing strings.
- [ ] Store interface translations in maintained locale resources (initial locales: English and Turkish).
- [ ] Add a persistent, clearly visible language selector in the top navigation: 🇬🇧 EN | 🇹🇷 TR.
- [ ] Translate every user-visible surface: navigation, dashboard, buttons, labels, forms, lessons, questions, answer explanations, cases, AI feedback, search results, quests, achievements, notifications, validation messages, errors, emails and subscription/paywall text.
- [ ] Localize AI system instructions, prompts, responses, evaluation rubrics and feedback according to the selected user language.
- [ ] Preserve standardized medical terminology and clinical meaning; retain English terms in parentheses where this improves precision. Require human clinical and linguistic review.
- [ ] Use stable, language-independent IDs for lessons, sections, questions, cases, achievements and learning activities. Translations must be alternate localized representations of the same content, not duplicate learning objects.
- [ ] Keep XP, scores, completion, mastery, streaks, entitlements and history attached to stable user/content IDs so switching languages never resets or duplicates progress.
- [ ] Persist language preference per account, synchronize it across devices, and use device-language detection only as an initial suggestion.
- [ ] Add localization completeness checks to CI to detect missing keys, fallback leaks and untranslated user-facing strings.
- [ ] Complete bilingual regression and medical-content QA before enabling Turkish for all users.

### Phase 3 — Mobile and PWA readiness
- [ ] Maintain responsive layouts across phone, tablet and desktop; use touch-friendly controls and mobile-safe navigation.
- [ ] Keep core business logic, authentication, AI calls, progress, XP and entitlement checks in reusable services/API layers rather than coupling them to web-only UI components.
- [ ] Keep secrets and privileged operations server-side; never rely on client-side feature locks or XP calculations as the source of truth.
- [ ] Audit microphone, audio recording, transcription, camera/file upload and browser permission flows on iOS Safari.
- [ ] Define loading, offline/poor-network, retry, session-expiry and interrupted-task behavior.
- [ ] Evaluate PWA installation and caching where appropriate; do not cache sensitive account or medical learning data insecurely.
- [ ] Prepare push-notification and deep-link requirements without introducing native-only dependencies into the web product prematurely.

### Phase 4 — iOS application packaging and native integration
- [ ] Evaluate and adopt Capacitor as the preferred first implementation path, subject to a technical proof of concept; avoid an unnecessary full rewrite if the web architecture remains suitable.
- [ ] Create and maintain the native iOS project, bundle identifiers, signing configuration, app icons, launch assets and environment separation.
- [ ] Implement and test native permission handling, microphone/audio workflows, push notifications, deep links and file handling where required.
- [ ] Verify authentication/session continuity and secure account behavior between web and iOS.
- [ ] Test on physical iPhone and iPad devices and supported iOS versions; use TestFlight for internal and external beta testing.
- [ ] Confirm the app provides a robust app experience and is not merely a thin, non-functional website wrapper.

### Phase 5 — Paid subscriptions and commercial release
- [ ] Finalize Free and Premium entitlements, feature boundaries, pricing, billing periods, trials (if any), renewal and cancellation disclosures.
- [ ] Implement web billing and iOS digital-purchase flows according to the rules applicable to each storefront and territory.
- [ ] Use Apple In-App Purchase for iOS digital content/features when required; assess applicable regional programs and exceptions at implementation time.
- [ ] Validate purchases, receipts and subscription status on the backend; never grant premium access based only on client-side state.
- [ ] Support restore purchases, renewal, expiration, cancellation, refund/revocation handling and cross-device entitlement synchronization.
- [ ] Provide transparent paywalls, terms, privacy links, support and App Review access/demo credentials.
- [ ] Complete the existing `docs/APP_STORE_READINESS.md` release gates, including intellectual-property/source permissions, medical safety, privacy, security, accessibility, age rating, metadata and review evidence.
- [ ] Complete legal, tax, consumer-protection and payment-provider checks for target launch territories before accepting payments.
- [ ] Launch only after TestFlight feedback, purchase testing, release QA and operational support readiness are signed off.

### Non-negotiable sequencing and data rules
- The active English Study Room curriculum remains the immediate development priority; this future workstream does not change its topic order.
- Do not begin bulk Turkish translation while English source content is still changing materially. Freeze and quality-review the English release scope first.
- Do not create separate XP/progress records for English and Turkish versions of the same learning object.
- Do not claim iOS, bilingual, subscription or App Store readiness until implementation and end-to-end tests have verified it.
- Keep the detailed legal and submission checklist in `docs/APP_STORE_READINESS.md`; this section defines product sequencing and architecture requirements.


## 2026-12-03 — Implant-Based Breast Reconstruction (Chapter 58)
## 2026-12-03 — Nipple-Areolar Reconstruction (Chapter 60)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 60, pp. 812–826.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 60, pp. 541–547.
- [x] Mapped UEMS PRAS ETR Version 2/2024 advanced breast reconstruction competencies, including nipple reconstruction techniques and long-term outcomes/PROMs (pp. 38–40).
- [x] Added `src/LearningEngine/nippleAreolarReconstructionLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson focused on NAC completion and inverted nipple correction; breast mound reconstruction and secondary mound revisions remain in separate chapters.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47097617959, 47097634336, 47097643903, 47097652755, 47097663255).
- **Next Study Room topic:** Breast Assessment — inspect the UEMS clinical assessment competencies and existing breast lessons first; keep it focused on general clinical assessment and avoid repeating breast cancer treatment algorithms.

- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 58, pp. 794–804.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 58, pp. 527–533.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Reconstruction — Implant Based Techniques, pp. 37–38. Mapped indications/contraindications, device anatomy, alloplastic and dermal support materials, infection, extrusion, capsular contracture, radiotherapy effects, BIA-ALCL/BIA-SCC, consent, subpectoral pocket and staged/prepectoral techniques.
- [x] Added `src/LearningEngine/implantBasedBreastReconstructionLesson.ts` with 17 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson distinct from autologous reconstruction: device choice, mastectomy-flap viability, pocket planes, expanders, ADM, device complications and implant-associated malignancy awareness.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47096277765, 47096322832, 47096332449, 47096339031, 47096349784).
- **Next Study Room topic:** Secondary Breast Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.


## 2026-12-03 — Nipple-Areolar Reconstruction (Chapter 60)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 60, pp. 812–826.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 60, pp. 541–547.
- [x] Mapped UEMS PRAS ETR Version 2/2024 advanced breast reconstruction competencies, including nipple reconstruction techniques and long-term outcomes/PROMs (pp. 38–40).
- [x] Added `src/LearningEngine/nippleAreolarReconstructionLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson focused on NAC completion and inverted nipple correction; breast mound reconstruction and secondary mound revisions remain in separate chapters.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all five integrations; each final validation passed `npm install`, `npm run build` and `npm run worker:check` (lesson run 47099797605; Study Room 47099666173; search index 47099673902; Medical Search 47099682422; Source Crosswalk 47099693253; roadmap integration 47099703088; roadmap record 47099786008).
- **Next Study Room topic:** Breast Reconstruction — comprehensive assessment and decision-making. Inspect existing lesson status and source mapping before creating or changing anything.

- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 58, pp. 794–804.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 58, pp. 527–533.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Reconstruction — Implant Based Techniques, pp. 37–38. Mapped indications/contraindications, device anatomy, alloplastic and dermal support materials, infection, extrusion, capsular contracture, radiotherapy effects, BIA-ALCL/BIA-SCC, consent, subpectoral pocket and staged/prepectoral techniques.
- [x] Added `src/LearningEngine/implantBasedBreastReconstructionLesson.ts` with 17 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson distinct from autologous reconstruction: device choice, mastectomy-flap viability, pocket planes, expanders, ADM, device complications and implant-associated malignancy awareness.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47096277765, 47096322832, 47096332449, 47096339031, 47096349784).
- **Next Study Room topic:** Secondary Breast Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.


## 2026-12-03 — Secondary Breast Reconstruction (Chapter 59)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 59, pp. 805–811.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 59, pp. 534–540.
- [x] Mapped relevant UEMS PRAS ETR Version 2/2024 advanced reconstruction competencies, including correction of aesthetic deficiencies, secondary procedures, fat grafting and outcome assessment (pp. 38–40).
- [x] Added `src/LearningEngine/secondaryBreastReconstructionLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this topic distinct from primary autologous and implant reconstruction: revision assessment, footprint/conus/skin envelope analysis, contour and volume correction, IMF reconstruction, contralateral symmetry and staged refinements.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [ ] Verify GitHub Actions build, `npm run build` and `npm run worker:check` for the lesson and each integration commit.
- **Next Study Room topic:** Nipple-Areolar Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.

## Learner-facing source-label policy
- [ ] Remove source bibliography/status panels from all learner-facing lessons, question banks, cases and study-framework screens, including book titles, editions, chapter/page mapping, UEMS mapping, “mapping verified/pending”, “source-verified”, “source readiness” and internal review-state labels.
- [ ] Keep detailed source provenance, mapping evidence, reviewer status, version history and licensing records in internal metadata/editorial documentation for QA and audit.
- [ ] Ensure all learner-facing lesson prose, MCQs, answer options and explanations are original PLASTQUEST content; do not reproduce copyrighted textbook or Q&A wording, figures, tables or question-bank items without explicit rights.
- [ ] Treat hiding source labels as a presentation decision only; it does not reduce copyright, licensing, attribution or App Store review obligations.
- [ ] Internal quality gates may continue to control publication, XP and mastery, but do not expose internal editorial status labels to learners.
- [ ] Audit previously created lessons and pilot modules for visible source labels and remove them without deleting internal provenance metadata.

- [ ] Re-run current-HEAD Secondary Breast Reconstruction checks after aligning section kinds with the shared lesson schema.



## 2026-12-03 — Breast curriculum availability audit
- [x] Confirmed Breast Anatomy and Embryology already has a complete lesson, 20 SBA questions, Study Room route, search index and Source Crosswalk mapping.
- [x] Confirmed Congenital Breast Deformities already has a complete lesson, 20 SBA questions, Study Room route, search index and Source Crosswalk mapping.
- [x] Found that both existing lessons were omitted from the `directLessonTopics` availability set, causing a misleading `In development` label despite the content being present.
- [x] Added `breast anatomy and embryology` and `congenital breast deformities` to the direct lesson availability set. No duplicate lessons were created.
- [ ] Verify the availability-list correction with GitHub Actions.
- **Next topic:** Breast Assessment — distinct focus on general clinical history, examination, measurement, investigation, interpretation, documentation and diagnostic synthesis; breast cancer treatment and oncologic algorithms remain in the Breast Cancer lesson.


## 2026-12-03 — Breast Assessment (UEMS 2024 Basic Sciences and Breast Assessment)
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 49, pp. 667–677.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 49, pp. 447–455.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, pp. 30–31.
- [x] Added `src/LearningEngine/breastAssessmentLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept the scope distinct from Breast Cancer: general breast history, examination, measurements, aesthetic analysis, asymmetry, red flags, investigation selection, documentation and diagnostic synthesis; detailed oncologic treatment remains in the Breast Cancer lesson.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47098538979, 47098558951, 47098569526, 47098577758, 47098588442).
- **Next Study Room topic:** Oncoplastic Breast Surgery — inspect existing lesson status and source mapping; build a focused advanced technique lesson without repeating the Breast Cancer overview.



## 2026-12-03 — Oncoplastic Breast Surgery (Chapter 56 focused expansion)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 56, pp. 768–770.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 56, pp. 513–516.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Breast Surgery — Breast Cancer, Technical Skills and Procedures, pp. 31–33.
- [x] Added `src/LearningEngine/oncoplasticBreastSurgeryLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson focused on advanced operative reconstruction after tumour excision: volume displacement/replacement, therapeutic mammoplasty, perforator flaps, margins, clips and symmetry. Cancer diagnosis and systemic treatment remain in Breast Cancer.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47098888904, 47098936109, 47098944930, 47098953436, 47098966173).
- [x] Removed the redundant “Breast cancer and MDT” topic from the Breast curriculum registry because its diagnostic and MDT content is already covered by the Breast Cancer lesson.
- **Next Study Room topic:** Chest Wall Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.

- [ ] Re-run current-HEAD Chest Wall Reconstruction checks after aligning section kinds with the shared lesson schema.


## 2026-12-03 — Chest Wall Reconstruction (Janis Chapter 61 / UEMS Chest Wall)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 61, pp. 833–844.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 61, pp. 551–555.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Chest Wall Reconstruction, pp. 50–51.
- [x] Added `src/LearningEngine/chestWallReconstructionLesson.ts` with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered respiratory mechanics, skeletal support, sternotomy classifications, staged debridement/NPWT, prosthetic materials, regional flaps, dead space/BPF, radiation injury, congenital deformities and salvage.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson, four integrations and roadmap workflow; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47099645123, 47099666173, 47099673902, 47099682422, 47099693253, 47099703088).
- **Next Study Room topic:** Abdominal Wall Reconstruction — source review and lesson integration are complete; verify current-head CI.


## 2026-12-03 — Abdominal Wall Reconstruction (Janis Chapter 62 / UEMS trunk competencies)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 62, pp. 845–862.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 62, pp. 557–565.
- [x] Inspected UEMS PRAS ETR Version 2/2024, soft-tissue reconstruction and abdominal wall defect competencies, pp. 134 and 143.
- [x] Added `src/LearningEngine/abdominalWallReconstructionLesson.ts` with 22 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson distinct from Chest Wall Reconstruction: abdominal myofascial anatomy, ventral hernia risk, mesh and plane, component separation/TAR, loss of domain, fistula, donor-site failure and abdominal soft-tissue coverage.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47100170500, 47100217336, 47100227660, 47100237435, 47100250195).
- **Next Study Room topic:** Posterior Trunk Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.


## 2026-12-03 — Posterior Trunk Reconstruction (Janis Chapter 63)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 63, pp. 863–871.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 63, pp. 566–571.
- [x] Mapped UEMS PRAS ETR Version 2/2024 general reconstructive technique competencies for perforator/angiosome anatomy, defect assessment, donor-site evaluation, local/regional/free flap planning and multidisciplinary care (pp. 134–135, 143). UEMS does not define a separate posterior trunk module.
- [x] Added `src/LearningEngine/posteriorTrunkReconstructionLesson.ts` with 16 structured teaching sections and 20 original five-option SBA Knowledge Check questions; verified the actual section count against the lesson file.
- [x] Kept this lesson distinct from Chest Wall Reconstruction: posterior spinal wounds, hardware preservation, paraspinous/trapezius/latissimus flaps, sacral defects, CSF leak and spinal complications.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified the corrected lesson and all four current-HEAD integrations; every run passed `npm install`, `npm run build` and `npm run worker:check` (runs 47100738940, 47100758661, 47100768382, 47100778742, 47100789308).
- [x] Corrected visible Breast curriculum aliases so Autologous reconstruction, Implant reconstruction and Secondary reconstruction open their matching full lessons rather than falling through to the generic study framework.
- **Next Study Room topic:** Perineal Reconstruction — inspect existing lesson status and source mapping before creating or changing anything.


- [ ] Re-run current-HEAD Perineal Reconstruction checks after aligning section kinds with the shared lesson schema.


## 2026-12-03 — Perineal Reconstruction (Janis Chapter 64 / UEMS Perineal Defects)
- [x] Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 64, pp. 872–879.
- [x] Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 64, pp. 572–577.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Perineal Defects and Genital Reconstruction, pp. 81–82.
- [x] Added `src/LearningEngine/perinealReconstructionLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept this lesson focused on perineal defects, pelvic dead space, APR, Fournier’s gangrene, VRAM/gracilis/ALT/Singapore/posterior thigh flaps, vaginal defect classification and functional reconstruction. Detailed phalloplasty remains a separate advanced subject.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [ ] Verify GitHub Actions build, `npm run build` and `npm run worker:check` for the lesson and each integration commit.


## 2026-12-03 — Genitourinary Reconstruction (Janis Chapter 65 / UEMS genital reconstruction)
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 65, pp. 880–889.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 65, pp. 578–584.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Epispadias, Anomalies of Female Genitalia, Ambiguous Genitalia and Acquired Perineal Defects, p. 80.
- [x] Added src/LearningEngine/genitourinaryReconstructionLesson.ts with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered embryology, genital anatomy, vascular/nerve supply, vaginal agenesis and reconstruction, acquired vaginal/vulvar defects, hypospadias, epispadias, Peyronie disease, penile reconstruction/replantation, scrotal reconstruction and Fournier gangrene.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] GitHub Actions verified: npm install, npm run build and npm run worker:check all passed (current lesson verification: run 47108762551; Carpal Fractures: run 47107947743).


## 2026-12-03 — Pressure Sores (Janis Chapter 66 / UEMS general skin and soft-tissue competencies)
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 66, pp. 890–901.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 66, pp. 585–587.
- [x] Inspected UEMS PRAS ETR Version 2/2024 general Skin and Soft Tissue Surgery competencies, pp. 127–136; UEMS does not define a separate pressure sore module.
- [x] Added src/LearningEngine/pressureSoresLesson.ts with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered mechanisms, Braden scale, staging, prevention, patient assessment, osteomyelitis, wound care, NPWT, operative principles, site-specific flaps and recurrence prevention.
- [x] Integrated into Study Room routing, Medical Search discovery, searchable lesson indexing and Source Crosswalk.
- [x] Verified current-HEAD GitHub Actions: five consecutive runs completed successfully; npm install, npm run build and npm run worker:check passed.
- **Next Study Room topic:** Lower extremity reconstruction — a new lesson was created after confirming no existing lesson file; source mapping and integrations are being completed.


## 2026-12-03 — Lower Extremity Reconstruction (Janis Chapter 67 / UEMS Lower Limb)
- [x] Confirmed no existing dedicated lower-extremity reconstruction lesson file; no duplicate lesson was overwritten.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 67, pp. 902–921.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 67, pp. 593–600.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Lower Limb module, pp. 110–117.
- [x] Added src/LearningEngine/lowerExtremityReconstructionLesson.ts with 21 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered ATLS assessment, Gustilo-Anderson and Byrd classifications, orthoplastic debridement/stabilisation, early coverage, tibial blood supply, compartment syndrome, regional/free flaps, chronic ulcers, osteomyelitis, vascular injury, amputation and rehabilitation.
- [x] Integrated into Study Room routing, Medical Search indexing and Source Crosswalk.
- [x] Verified current-HEAD GitHub Actions: npm install, npm run build and npm run worker:check all passed (run 47103220668).
- **Next Study Room topic:** Foot ulcers — existing lesson and source mapping checked; new lesson is being built.

## 2026-12-03 — Foot Ulcers (Janis Chapter 68 / relevant UEMS Lower Limb competencies)
- [x] Confirmed no existing dedicated Foot Ulcers lesson file; no duplicate lesson was overwritten.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 68, pp. 922–941.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 68, pp. 601–608; all learner-facing questions are newly written.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Lower Limb module, pp. 110–117. UEMS has no dedicated foot-ulcer syllabus; only relevant transferable competencies are mapped, without claiming a direct foot-ulcer competency.
- [x] Added src/LearningEngine/footUlcersLesson.ts with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered ulcer patterns and locations, diabetic neuropathy, Charcot neuroarthropathy, perfusion assessment, Meggitt-Wagner and University of Texas classifications, multidisciplinary care, off-loading/TCC, infection, osteomyelitis, debridement, revascularisation, venous and malignant ulcers, soft-tissue coverage, amputation decisions and recurrence prevention.
- [x] Integrated into Study Room routing, Medical Search indexing and Source Crosswalk; added Foot ulcers to the curriculum topic seed.
- [x] Verified current-HEAD GitHub Actions: npm install, npm run build and npm run worker:check all passed (five runs: 47103787848, 47103853095, 47103862985, 47103872918, 47103899100).
- **Next Study Room topic:** Lymphedema — source inspection and new lesson implementation completed; final verification in progress.


## 2026-12-03 — Lymphedema (Janis Chapter 69 / UEMS 2024 Lymphatics and Lymphedema)
- [x] Confirmed no existing dedicated Lymphedema lesson file; no duplicate lesson was overwritten.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 69, pp. 942–956.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 69, pp. 609–616; reviewed the 13-question chapter and answer explanations. All PLASTQUEST questions are newly written.
- [x] Directly inspected UEMS PRAS ETR Version 2/2024, Lymphatics and Lymphedema, pp. 119–120, including BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and technical procedures.
- [x] Added src/LearningEngine/lymphedemaLesson.ts with 29 structured teaching sections and 20 original five-option SBA Knowledge Check questions (count confirmed in the 2026-12-05 audit).
- [x] Covered lymphatic anatomy and physiology, ISL staging, primary and secondary disease, genetic associations, complications, clinical assessment, differential diagnosis including lipedema, lymphoscintigraphy, MR lymphangiography, ICG, CDT, Barcelona surgical decision framework, LVA, VLNT, donor-site selection and reverse mapping, interposition lymph vessel transplantation, liposuction, Charles/modified Charles/Miller procedures, prophylactic LVA and surgical complications.
- [x] Recorded the limits of available material: detailed operative indications and steps for Homans, Thompson and Sistrunk procedures are not included in the inspected pages and are not invented.
- [x] Integrated into Study Room routing, Medical Search indexing and Source Crosswalk; existing curriculum topic retained without duplication.
- [x] Verified current-HEAD GitHub Actions: npm install, npm run build and npm run worker:check all passed (run 47105457696).
- **Next Study Room topic:** Hand anatomy and biomechanics (Janis Chapter 70) — inspect existing lesson status and source mapping before creating or changing anything.


## 2026-12-03 — Hand Anatomy and Biomechanics (Janis Chapter 70 / UEMS Hand Surgery)
- [x] Confirmed no dedicated Hand Anatomy and Biomechanics lesson file or direct Medical Search lesson existed; no duplicate lesson was overwritten.
- [x] Confirmed Basic Hand Examination is a separate existing interactive pilot and kept its scope separate from this anatomy/biomechanics lesson.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 70, pp. 959–974.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 70, pp. 619–630, including all 16 questions and answer explanations. PLASTQUEST questions are newly written.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Hand Surgery module, pp. 84–87. This is mapped to relevant hand anatomy, examination, joint/ligament anatomy, osseoligamentous biomechanics and wrist anatomy competencies; no separate UEMS hand-anatomy module is claimed.
- [x] Added src/LearningEngine/handAnatomyBiomechanicsLesson.ts with 25 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered terminology, skin and palmar fascia, retinacular ligaments, deep spaces, extensor compartments and mechanism, flexor anatomy and zones, pulley system, intrinsic muscles, arterial supply, median/ulnar/radial nerves, anomalous communications, bones and joints, carpal rows, wrist ligaments, DRUJ and TFCC.
- [x] Integrated into Study Room routing, Medical Search indexing and Source Crosswalk.
- [x] Removed the stale `Hand anatomy and examination` curriculum alias and aligned tendon/nerve pilot prerequisites with the two distinct existing topics: Hand anatomy and biomechanics and Basic hand examination.
- [x] Added Lymphedema and Hand anatomy and biomechanics to the direct-lesson availability registry so their curriculum rows display as available rather than `In development`.
- [x] GitHub Actions verified: npm install, npm run build and npm run worker:check all passed (current lesson verification: run 47108762551; Carpal Fractures: run 47107947743).
- **Next Study Room topic:** Carpal Bone Fractures (Janis Chapter 73) — inspect existing interactive pilot, source coverage and duplication risk before editing or creating anything.


## 2026-12-03 — Congenital Hand Anomalies (Janis Chapter 72 / UEMS Hand Surgery)
- [x] Confirmed the existing curriculum topic is present and no dedicated Chapter 72 lesson existed; no duplicate lesson file was created.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 72, pp. 988–1013.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 72, pp. 639–650, including question stems and answer explanations. PLASTQUEST questions are newly written and not copied.
- [x] Inspected UEMS European Training Requirements for PRAS, Version 2/2024, Hand Surgery — Congenital Hand, Vascular Disorders and Tumours, pp. 93–94.
- [x] Mapped UEMS levels accurately: BASIC principles, classification, timing, embryology and growth; INTERMEDIATE trigger digits, polydactyly/thumb duplication and simple syndactyly; ADVANCED complex syndactyly, radial/ulnar dysplasia, thumb hypoplasia, arthrogryposis and constriction band syndrome.
- [x] Added src/LearningEngine/congenitalHandAnomaliesLesson.ts with 27 teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered embryology, IFSSH classification, child-centred assessment, systemic screening, timing, syndactyly, polydactyly, thumb duplication, modified Blauth classification, pollicization, radial/ulnar longitudinal deficiency, cleft hand, constriction bands, camptodactyly, clinodactyly and macrodactyly.
- [x] Integrated the lesson into Study Room routing, direct-lesson availability, Medical Search indexing and Source Crosswalk.
- [x] Checked section/question ID uniqueness, five-option structure, correct-answer index bounds and removed source-narration wording from end-user teaching content.
- [x] GitHub Actions verified: npm install, npm run build and npm run worker:check all passed (current lesson verification: run 47108762551; Carpal Fractures: run 47107947743).
- **Next Study Room topic:** Carpal instability and dislocations (Janis Chapter 74) — inspect existing lesson/source coverage and avoid repeating Chapter 73 fracture content.


## 2026-12-03 — Carpal Fractures (Janis Chapter 73 / UEMS Hand Surgery)
- [x] Audited the existing `HandFracturesPilot.tsx`: it teaches metacarpal and phalangeal fractures and is mapped to Janis Chapter 76 (pp. 1068–1087); it does not teach carpal fractures. It was retained unchanged to avoid overwriting or conflating distinct chapters.
- [x] Confirmed the separate `Carpal fractures` curriculum topic already exists; no duplicate curriculum row was added.
- [x] Directly inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 73, pp. 1014–1024.
- [x] Directly inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 73, pp. 651–655, including all ten question stems and answer explanations. PLASTQUEST SBA questions are newly written.
- [x] Inspected UEMS European Training Requirements for PRAS, Version 2/2024, Hand Surgery syllabus, pp. 86–87. Mapped BASIC assessment and common fracture management, INTERMEDIATE carpal and standard scaphoid fracture management, and ADVANCED complex scaphoid fracture, carpal nonunion, fixation and vascularised bone graft competencies.
- [x] Created `src/LearningEngine/carpalBoneFracturesLesson.ts` as a separate source-grounded lesson with 22 teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Covered scaphoid anatomy and retrograde vascularity, mechanisms, clinical assessment, five-view imaging, CT/MRI/bone scan roles, acute treatment, proximal pole/displaced fractures, nonunion, humpback deformity, DISI/SNAC, bone grafting, triquetrum, hamate, pisiform, trapezium, capitate, lunate and trapezoid.
- [x] Integrated the lesson into Study Room routing, direct-lesson availability, Medical Search and Source Crosswalk.
- [x] Kept the existing metacarpal/phalangeal fracture pilot unchanged and separate.
- [x] GitHub Actions verified: npm install, npm run build and npm run worker:check all passed (current lesson verification: run 47108762551; Carpal Fractures: run 47107947743).
- **Next Study Room topic:** Carpal instability and dislocations (Janis Chapter 74) — inspect existing lesson/source coverage and avoid repeating Chapter 73 fracture content.


## 2026-12-03 — Basic Hand Examination format standardisation (Janis Chapter 71)
- [x] Audited the existing `HandExaminationPilot.tsx` and identified why the topic looked different: it was routed through the bespoke six-stage pilot host (LEARN / RECALL / APPLY / PRESENT / DEFEND / REVISIT), rather than the shared `LessonRenderer` used by the newer Study Room lessons.
- [x] Inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 71, pp. 975–987, including the full examination sequence, motor tests, sensory tests, vascular assessment, skeletal examination, radiographs and special tests.
- [x] Inspected Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 71, pp. 633–638, including question stems and answer explanations for range of motion, tendon tests, APB positioning and nerve variations.
- [x] Mapped the relevant UEMS European Training Requirements for PRAS, Version 2/2024, Hand Surgery, pp. 84–87.
- [x] Created `src/LearningEngine/basicHandExaminationLesson.ts` in the same `PlasticSurgeryLesson` schema and shared LessonRenderer format as the other Study Room lessons, preserving the clinically useful content from the prior pilot.
- [x] Standardised the content as 13 teaching sections and 15 original five-option SBA Knowledge Check questions.
- [x] Included history, initial safety priorities, inspection, general ROM, isolated flexor/extensor/intrinsic motor testing, sensory mapping and 2PD, vascular examination, skeletal examination, radiographs, special tests, integrated oral presentation, clinical case and spaced revision.
- [x] Routed Basic Hand Examination through the shared Study Room LessonRenderer and added it to direct lesson availability.
- [x] Removed the legacy bespoke pilot from the active pilot catalog and removed its raw-source-only search entry; the retired pilot source file is retained but no longer used as the active lesson.
- [x] Added the standard lesson to the structured Medical Search index and mapped Chapter 71 / Q&A Chapter 71 / UEMS 2024 in Source Crosswalk.
- [x] GitHub Actions verified: npm install, npm run build and npm run worker:check all passed (current lesson verification: run 47108762551; Carpal Fractures: run 47107947743).
- **Next topic remains:** Carpal instability and dislocations (Janis Chapter 74), after this standardisation and the preceding Carpal Fractures verification are clean.


## 2026-12-03 — Carpal Instability and Dislocations (Janis Chapter 74) — source audit started
- [x] Confirmed no dedicated Chapter 74 lesson file exists in the current repository tree; no duplicate lesson has been created.
- [x] Inspected Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 74, pp. 1025–1051, including carpal kinematics, CID/CIND patterns, static/dynamic/predynamic instability, DISI/VISI, scapholunate and lunotriquetral injuries, perilunate injuries, TFCC/DRUJ assessment, imaging and treatment principles.
- [x] Inspected Q&A Companion, 2nd ed. (2023), Chapter 74, including questions on wrist anatomy, instability classification, Watson testing, management of chronic scapholunate injury and Geissler arthroscopic grading.
- [x] Inspected UEMS 2024, Hand Surgery — Fractures and Joint Injuries including Wrist Instability, pp. 86–87. BASIC: assess unstable wrist and hand/wrist ligament injuries; INTERMEDIATE: detailed carpal and DRUJ fracture/dislocation management and wrist biomechanics; ADVANCED: recognise instability patterns, select investigations and interventions, manage carpal/DRUJ ligament injuries and understand diagnostic/therapeutic arthroscopy.
- [ ] Build a separate standard Study Room lesson after completing the source-to-objective map; do not repeat Chapter 70 anatomy, Chapter 71 examination or Chapter 73 fracture management.


## 2026-12-03 — Carpal Instability and Dislocations (Janis Chapter 74 / UEMS Hand Surgery)
- [x] Confirmed no existing dedicated Chapter 74 lesson file; retained the existing Chapter 73 Carpal Fractures lesson unchanged.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 74, pp. 1025–1051, and mapped its instability classifications, SL/LT injuries, DISI/VISI, perilunate injuries, TFCC/DRUJ, imaging, arthroscopy and treatment principles.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 74, including Watson testing, chronic scapholunate management and Geissler arthroscopic grading. All learner-facing SBA questions are original.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Fractures and Joint Injuries including Wrist Instability, pp. 86–87, across BASIC, INTERMEDIATE and ADVANCED competencies.
- [x] Added `src/LearningEngine/carpalInstabilityLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Kept the lesson distinct from Chapter 70 Hand Anatomy and Biomechanics, Chapter 71 Basic Hand Examination and Chapter 73 Carpal Fractures; detailed fracture algorithms are not duplicated.
- [x] Integrated the lesson into Study Room routing, direct-lesson availability, Medical Search indexing and Source Crosswalk.
- [ ] Verify the current-HEAD GitHub Actions checks: `npm install`, `npm run build` and `npm run worker:check`.
- **Next Study Room topic:** Distal Radius Fractures — audit existing lessons and curriculum aliases before creating or modifying content.


## 2026-12-03 — Distal Radius Fractures (Janis Chapter 75 / UEMS Hand Surgery)
- [x] Audited the repository: no dedicated distal radius lesson existed; Study Room navigation already contained the topic, but the source-crosswalk curriculum registry did not.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 75, pp. 1052–1067, including three-column anatomy, fracture patterns/classifications, clinical assessment, associated injuries, radiographic measurements, nonoperative/operative treatment, DRUJ/TFCC, rehabilitation and complications.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 75, pp. 669–671. All PLASTQUEST SBA questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 86–87, across BASIC, INTERMEDIATE and ADVANCED competencies.
- [x] Added `src/LearningEngine/distalRadiusFracturesLesson.ts` with 22 teaching sections and 20 original five-option SBA questions.
- [x] Added the missing curriculum registry node without duplicating the existing Study Room navigation entry.
- [x] Integrated Study Room routing, direct-lesson availability, Medical Search and Source Crosswalk.
- [x] Verified lesson and integration commit in GitHub Actions #1474: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Fractures and dislocations — inspect existing pilot and topic aliases before changing or creating content.


## 2026-12-03 — Metacarpal and Phalangeal Fractures (Janis Chapter 76 / UEMS Hand Surgery)
- [x] Audited the existing `HandFracturesPilot.tsx`: retained its clinically useful assessment, rotation, imaging, safe-position, fixation, rehabilitation and examiner-defence content in the standard lesson architecture.
- [x] Replaced the generic curriculum label **Fractures and dislocations** with the specific canonical topic **Metacarpal and phalangeal fractures**; kept a legacy route alias only for previously saved study sessions.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 76, pp. 1068–1087, including fracture terminology, assessment, imaging, metacarpal head/neck/shaft/base patterns, Bennett and Rolando fractures, phalangeal deforming forces, proximal/middle/distal phalanx patterns, fixation, rehabilitation and complications.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 76, pp. 671–681. Learner-facing PLASTQUEST SBA questions are original.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Fractures and Joint Injuries including Wrist Instability, pp. 86–87, across BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and technical procedures.
- [x] Added `src/LearningEngine/metacarpalPhalangealFracturesLesson.ts` with 22 structured teaching sections and 20 original five-option SBA questions.
- [x] Integrated the standard LessonRenderer route, direct lesson availability, Medical Search and Source Crosswalk.
- [x] Retired the old hand-fractures pilot from the active pilot catalogue and Medical Search; removed the obsolete pilot file after migrating its distinct learning content.
- [x] Final cleanup verification passed in [GitHub Actions #1671](https://github.com/cyberfa38/plastquest/actions/runs/47169689297): `npm install`, `npm run build` and `npm run worker:check` all succeeded.
- **Next Study Room topic:** Fingertip and nail-bed injuries — inspect existing lesson files and aliases before modifying or creating content.


## 2026-12-03 — Fingertip and Nail-bed Injuries (Janis Chapters 78–79 / UEMS Hand Surgery)
- [x] Audited Study Room, Medical Search, pilot catalogue and Source Crosswalk before implementation; no existing active fingertip/nail-bed lesson or pilot was found.
- [x] Confirmed this curriculum topic intentionally combines two distinct Janis chapters: **Chapter 78 Fingertip Injuries** (pp. 1097–1113) and **Chapter 79 Nail Bed Injuries** (pp. 1114–1123). The Q&A Companion likewise separates them into Chapters 78–79 (pp. 689–704).
- [x] Inspected fingertip injury anatomy, assessment, classification by level/orientation, reconstruction goals, secondary healing, dermal templates, grafting, Atasoy, Kutler, Moberg, cross-finger, thenar, Foucher and sensate flap options.
- [x] Inspected nail-unit anatomy, germinal/sterile matrix, Van Beek classification, nail-bed repair, Seymour fractures and late nail deformities.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery pp. 84–85: BASIC nail-bed repair/grafts/local flaps; INTERMEDIATE fingertip reconstruction including cross-finger, thenar, Foucher and homodigital neurovascular island flaps; ADVANCED flap planning and execution.
- [x] Added `src/LearningEngine/fingertipNailBedLesson.ts` with 18 structured teaching sections and 20 original five-option SBA questions.
- [x] Integrated standard LessonRenderer route, Medical Search and Source Crosswalk. Kept one canonical Study Room topic; did not create separate duplicate Fingertip and Nail-bed topic entries.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Flexor tendon injuries — inspect existing pilot and source mapping before converting or creating anything.


## 2026-12-03 — Flexor Tendon Injuries (Janis Chapter 80 / UEMS Hand Surgery)
- [x] Audited the existing Flexor Tendon pilot and confirmed no separate standard Chapter 80 lesson existed; retained its useful clinical teaching points while replacing the bespoke six-stage UI with the shared Study Room LessonRenderer.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 80, pp. 1124–1141: flexor anatomy/innervation/nutrition, pulley system, Verdan zones, examination, imaging, timing, repair mechanics, partial injuries, Zone I–V management, rehabilitation, complications, tenolysis and reconstruction.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 80, pp. 705–715. All PLASTQUEST Knowledge Check questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Tendon and Tendon-related Disorders, pp. 90–91, across BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and procedures.
- [x] Added `src/LearningEngine/flexorTendonInjuriesLesson.ts` with 19 structured teaching sections and 20 original five-option SBA questions.
- [x] Replaced the generic Study Room topic label **Tendon injuries** with separate chapter-aligned **Flexor tendon injuries** and **Extensor tendon injuries** entries; retained Extensor Tendon pilot unchanged for its own Chapter 81 conversion.
- [x] Integrated standard LessonRenderer routing, structured Medical Search indexing and Chapter 80 source mapping; removed the Flexor Tendon pilot from active catalogue and pilot-only search indexing to prevent duplicate content.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Extensor tendon injuries — Janis Chapter 81; audit its existing pilot and source mapping before conversion.


## 2026-12-03 — Extensor Tendon Injuries (Janis Chapter 81 / UEMS Hand Surgery)
- [x] Audited the existing six-stage Extensor Tendon pilot and migrated its useful zone-based clinical content into the shared Study Room LessonRenderer architecture.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 81, pp. 1142–1152: extensor compartments, intrinsic/extrinsic anatomy, extensor mechanism, juncturae, sagittal bands, finger/thumb zones, mallet injuries, central slip, fight bite, Zone I–IX management, rehabilitation and secondary reconstruction.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 81, pp. 716–727. All PLASTQUEST Knowledge Check questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Tendon and Tendon-related Disorders, pp. 90–91, across BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and procedures.
- [x] Added `src/LearningEngine/extensorTendonInjuriesLesson.ts` with 19 structured teaching sections and 20 original five-option SBA questions.
- [x] Integrated standard LessonRenderer routing, direct-lesson availability, Medical Search and Chapter 81 Source Crosswalk mapping.
- [x] Retired the Extensor Tendon pilot from active pilot catalogue and pilot-only search indexing to prevent duplicate learner experiences.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Nerve injuries — audit the existing peripheral nerve pilot and the separate nerve reconstruction topics before implementation.


## 2026-12-03 — Peripheral Nerve Injuries (Janis Chapter 94 / UEMS Hand Surgery)
- [x] Audited the existing `PeripheralNervePilot.tsx`, Study Room curriculum aliases, Case Arena nerve-repair case and separate nerve reconstruction topics before implementation.
- [x] Confirmed that **Peripheral nerve injuries**, **Peripheral nerve reconstruction**, **Nerve transfers**, **Brachial plexus** and **Tendon transfers** remain distinct curriculum topics; this lesson does not replace or duplicate their dedicated teaching.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 94, pp. 1303–1315, including nerve microanatomy, anomalous communications, Wallerian degeneration, Seddon/Sunderland classification, denervation, motor and sensory examination, electrodiagnostic timing, exploration, repair, nerve-gap options, rehabilitation and secondary procedures.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 94, pp. 823–830. All PLASTQUEST Knowledge Check questions are newly written with complete clinical explanations.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery syllabus, pp. 84–87. The UEMS pages are used as the competency framework; detailed operative techniques are mapped to Janis Chapter 94.
- [x] Added `src/LearningEngine/peripheralNerveInjuriesLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct lesson availability, Medical Search and Source Crosswalk.
- [x] Retired the legacy Peripheral Nerve pilot from the active pilot catalogue and pilot-only search index; the standard lesson retains its distinct clinical teaching content.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** audit the next Hand & Upper Extremity curriculum entry after Peripheral Nerve Injuries, preserving the separate Peripheral Nerve Reconstruction and Nerve Transfers topics.


## 2026-12-03 — Peripheral Nerve Reconstruction
- [x] Confirmed this is the next Study Room topic after Peripheral Nerve Injuries in the Hand & Upper Extremity learning path.
- [x] Kept the scope distinct from Peripheral Nerve Injuries (diagnosis, classification and initial repair decisions) and from the separate Nerve Transfers and Brachial Plexus lessons.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 94, pp. 1311–1312: autograft donor selection, sural/lateral and medial antebrachial cutaneous/PIN donors, vascularised nerve grafts, vein grafts, processed nerve allografts and synthetic conduits.
- [x] Inspected Q&A Companion, 2nd ed. (2023), Chapter 94, pp. 823–830, for nerve-gap and graft-selection clinical scenarios. PLASTQUEST questions are original.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Microsurgical Repair of the Nerves, pp. 122–123: BASIC nerve graft harvest, INTERMEDIATE segmental nerve grafting and ADVANCED graft/conduit selection and nerve reconstruction.
- [x] Added `src/LearningEngine/peripheralNerveReconstructionLesson.ts` with 15 focused teaching sections and 15 original five-option SBA questions.
- [x] Integrated standard LessonRenderer routing, direct lesson availability, Medical Search and Source Crosswalk.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Nerve Transfers — audit the current curriculum and source mapping before implementation.


## 2026-12-03 — Nerve Transfers
- [x] Confirmed the Hand & Upper Extremity curriculum order: Peripheral Nerve Injuries → Peripheral Nerve Reconstruction → Nerve Transfers → Brachial Plexus.
- [x] Kept the lesson focused on nerve-transfer principles and upper-limb donor/recipient choices; the separate Brachial Plexus lesson remains responsible for comprehensive plexus assessment and reconstruction planning.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 83, pp. 1163–1174: indications, donor selection, motor and sensory transfers, coaptation configurations, shoulder, elbow, wrist/digit and intrinsic hand targets, rehabilitation and outcomes.
- [x] Inspected Q&A Companion, 2nd ed. (2023), Chapter 83, pp. 737–744, including clinical scenarios on timing, donor selection, coaptation, shoulder, elbow and distal upper-limb transfers. PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Microsurgical Repair of the Nerves, pp. 122–123, including advanced knowledge of neurotisation and muscle transfers for upper-limb reanimation.
- [x] Added `src/LearningEngine/nerveTransfersLesson.ts` with 15 teaching sections and 15 original five-option SBA Knowledge Check questions.
- [x] Integrated standard LessonRenderer routing, direct lesson availability, Medical Search and Source Crosswalk.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Brachial Plexus — audit existing curriculum routes and case assets before implementation; do not duplicate the nerve-transfer lesson.


## 2026-12-03 — Curriculum label cleanup and Brachial Plexus
- [x] Removed the duplicate learner-facing **Nerve injuries** curriculum entry entirely. The existing Peripheral Nerve Injuries lesson remains available through Medical Search and its internal lesson registration; no curriculum alias or redirect is retained.
- [x] Audited the existing adult traumatic and obstetric brachial plexus Case Arena assets before lesson authoring. Their case prompts remain distinct practice resources and are linked from the new lesson.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 93, pp. 1287–1302: plexus anatomy, root/trunk patterns, preganglionic versus postganglionic lesions, clinical examination, MRC grading, EMG/NCS, imaging, obstetric palsy, Narakas classification, timing, reconstruction, functional priorities, secondary shoulder deformity and outcomes.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 93, pp. 812–822. PLASTQUEST Knowledge Check questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Nerve and Nerve-related Disorders / Microsurgical Repair of the Nerves, pp. 91–92 and 122–123: BASIC plexus anatomy and assessment, INTERMEDIATE mechanisms and patterns, ADVANCED adult and obstetric assessment, acute/interval treatment, plexus exploration, grafting and neurotisation.
- [x] Added `src/LearningEngine/brachialPlexusLesson.ts` with 18 structured teaching sections and 20 original five-option SBA questions.
- [x] Integrated standard LessonRenderer routing, direct lesson availability, Medical Search and Source Crosswalk.
- [x] Kept detailed donor-recipient nerve transfer technique in the separate Nerve Transfers lesson; this module focuses on plexus-specific localisation, timing, graft-versus-neurotisation decisions, obstetric assessment and secondary shoulder deformity.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Targeted muscle reinnervation — audit existing lesson routes, pilots and case assets before implementation.


## 2026-12-03 — Targeted Muscle Reinnervation (Janis Chapter 87 / UEMS-aligned)
- [x] Audited Study Room routes, direct-lesson availability, Medical Search, Source Crosswalk, curriculum order and Case Arena assets. No existing TMR lesson or dedicated TMR Case Arena asset was found; no unrelated case was linked.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 87, pp. 1209–1215: rationale and organised nerve regeneration, amputation levels, primary and secondary indications, contraindications, preoperative examination, Tinel sign, ultrasound, diagnostic local anaesthetic block, primary/secondary technique, donor-to-target combinations for below-knee, above-knee, forequarter, transhumeral and transradial amputation, postoperative care and outcomes.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 87, pp. 766–770. PLASTQUEST Knowledge Check questions are original and clinically rewritten.
- [x] Mapped relevant UEMS PRAS ETR Version 2/2024 competencies in Nerve and Nerve-related Disorders, Lower Limb Assessment and Primary Management, specialist imaging, nerve reconstruction/neurotisation and rehabilitation. TMR is not presented as a separately named UEMS procedure.
- [x] Added `src/LearningEngine/targetedMuscleReinnervationLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated standard LessonRenderer routing, direct lesson availability, Medical Search and Source Crosswalk.
- [x] Kept TMR distinct from Nerve Transfers and Brachial Plexus. Added a concise TMR–RPNI comparison without expanding RPNI beyond the TMR chapter.
- [x] No TMR-specific Case Arena case was present; no unrelated case was attached.
- [x] Verified current-HEAD GitHub Actions #1435: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Replantation — audit the existing lesson, pilot and case assets before implementation.


## 2026-12-03 — Replantation (Janis Chapter 85 / UEMS-aligned)
- [x] Audited the Study Room curriculum, direct lesson routes, existing lesson files, Medical Search, Source Crosswalk and Case Arena assets before implementation. No active Replantation lesson or pilot was found.
- [x] Reviewed existing hand cases. The Hand Arterial Injury case is relevant background but is not a dedicated replantation case; no unrelated case was attached.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 85, pp. 1183–1198: indications and contraindications, flexor-zone context, Tamai and Chung fingertip classifications, Urbaniak ring-avulsion classification, paediatric replantation, transfer and preservation, ischemia, preoperative workup, operative sequence, vessel injury signs, microsurgical repair, postoperative monitoring, pharmacological adjuncts, vascular compromise, outcomes and secondary procedures.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 85, pp. 751–758. PLASTQUEST Knowledge Check questions are newly written and clinically reframed.
- [x] Mapped UEMS PRAS ETR Version 2/2024: Hand Surgery, pp. 84–85, and Microsurgery — Microsurgical Repair of the Vessels, pp. 121–122. The mapping distinguishes intermediate knowledge of clean-cut single-digit replantation from advanced management and technical replantation of digits or upper-limb segments.
- [x] Added `src/LearningEngine/replantationLesson.ts` with 23 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct lesson availability, Medical Search and Source Crosswalk.
- [x] Removed duplicate Replantation/Replantation and revascularisation and repeated Metacarpal and phalangeal fractures entries from the Source Crosswalk seed; the visible Study Room topic remains the single canonical **Replantation** entry.
- [x] Kept the Case Arena unmodified because no dedicated replantation case exists.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- [x] Verified current-HEAD GitHub Actions #1440: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Hand and finger amputations (Janis Chapter 84) — audit existing lesson, case and crosswalk assets before implementation.


## 2026-12-03 — Hand and Finger Amputations (Janis Chapter 84 / UEMS-aligned)
- [x] Audited the visible Hand & Upper Extremity curriculum, direct Study Room routes, Medical Search, Source Crosswalk, existing hand lessons and Case Arena files. No dedicated Hand and Finger Amputations lesson or matching Case Arena case existed.
- [x] Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 84, pp. 1175–1182: goals and decision factors, acute assessment, indications, general technique, fish-mouth flap design, nail matrix ablation, digital amputation levels, tendon balance, quadriga, lumbrical-plus deformity, thumb and multiple-digit loss, spare-parts surgery, ray amputation, central-ray gap closure, outcomes, wrist disarticulation, forearm amputation and future TMR planning.
- [x] Reviewed *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 84, pp. 745–749: digital revision, neuroma, ray resection, metacarpal level and transposition, wrist/forearm levels, lumbrical-plus deformity and quadriga. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85: upper-limb amputation levels, acute patient assessment, targeted hand history and examination, management algorithms, judgement and surgical planning. Also mapped Microsurgery — Microsurgical Repair of the Vessels, pp. 121–122, for amputated-part transfer, amputation types and management of minor amputations.
- [x] Added `src/LearningEngine/handFingerAmputationsLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk.
- [x] Kept this lesson distinct from Fingertip and Nail-bed Injuries, Replantation and Targeted Muscle Reinnervation; those modules are prerequisites/cross-references, not duplicated content.
- [x] No dedicated matching Case Arena case was found; no unrelated case was attached.
- [x] Verified current-HEAD GitHub Actions #1446: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Hand transplantation (Janis Chapter 86) — audit existing lesson, pilot and case assets before implementation.


## 2026-12-03 — Hand Transplantation (Janis Chapter 86 / UEMS-aligned)
- [x] Audited the Hand & Upper Extremity curriculum, Study Room direct availability and routes, Medical Search, Source Crosswalk, Case Arena and existing transplant-related assets before authoring.
- [x] Confirmed that no dedicated Hand Transplantation lesson, Study Room route or Medical Search entry existed. The existing Vascularized Composite Allografts and Transplant Immunology pilot is a separate Foundations resource; this lesson focuses on hand-transplant-specific candidate selection, donor matching, operative planning, immunosuppression in clinical context, graft monitoring, rehabilitation and outcomes rather than duplicating core HLA/MHC and rejection immunology teaching.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 86, pp. 1199–1208: disability by amputation level, indications and contraindications, medical and psychosocial clearance, immunologic compatibility, imaging, donor procurement, recipient preparation, level-specific operative sequence, tendon balance, vascular and nerve repair, immunosuppression, graft monitoring, rehabilitation, outcomes and complications.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 86, pp. 759–764: prosthetic levels, candidate selection, contraindications, donor matching, operative sequence, immunosuppression, tissue antigenicity, functional outcomes, Banff biopsy and acute rejection. All PLASTQUEST questions are original.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85, and Microsurgery, pp. 121–122. UEMS provides general competencies in assessment of traumatic loss, psychosocial suitability, microsurgery, hand therapy, complications and surgical planning; it does not list hand transplantation as a separate procedure.
- [x] Added `src/LearningEngine/handTransplantationLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk.
- [x] No dedicated Hand Transplantation Case Arena case was found; no unrelated case was attached.
- [x] Verified current-HEAD GitHub Actions #1454: `npm install`, `npm run build` and `npm run worker:check` all passed.
- [x] Normalized the Hand & Upper Extremity Study Room and Source Crosswalk sequence to follow Janis Chapters 84–90: Hand and Finger Amputations → Replantation → Hand Transplantation → Targeted Muscle Reinnervation → Hand Rehabilitation → Thumb Reconstruction → Soft-tissue Coverage.
- **Next Study Room topic:** Hand Rehabilitation (Janis Chapter 88) — audited existing routes, pilot/scaffold, Medical Search, Source Crosswalk and Case Arena before implementation.


## 2026-12-03 — Hand Rehabilitation (Janis Chapter 88 / UEMS-aligned)
- [x] Audited the Hand & Upper Extremity curriculum, existing Study Room lesson files and scaffolds, direct routes, Medical Search, Source Crosswalk and Case Arena assets. No dedicated Hand Rehabilitation lesson or matching Case Arena case existed.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 88, pp. 1216–1229: general rehabilitation principles, intrinsic-plus safe position, static/dynamic and injury-specific orthoses, functional assessment, goniometry, sensory testing, grip/pinch strength, return-to-work planning, wrist/carpal and fracture protocols, flexor/extensor tendon rehabilitation, nerve transfers, amputation, replantation, transplantation, arthritis and soft-tissue rehabilitation.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 88, pp. 773–779: safe splinting, orthosis selection, tendon protocols, scaphoid and distal-radius rehabilitation, functional assessment, dynamometry, pinch strength and return-to-work questions. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85: intermediate knowledge of hand-therapy interventions for wound and scar management, swelling reduction and stiffness management, alongside postoperative complications and management algorithms.
- [x] Added `src/LearningEngine/handRehabilitationLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk.
- [x] Kept injury-specific operative and rehabilitation details linked to the dedicated fracture, tendon, nerve, amputation, replantation and transplant lessons rather than duplicating their full content.
- [x] Verified current-HEAD GitHub Actions #1460: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Thumb Reconstruction (Janis Chapter 89) — source and asset audit completed; dedicated lesson added below.


## 2026-12-03 — Thumb Reconstruction (Janis Chapter 89 / UEMS-aligned)
- [x] Audited the Hand & Upper Extremity curriculum, existing lesson files, Study Room routes, Medical Search, Source Crosswalk and Case Arena. No dedicated Thumb Reconstruction lesson or matching Case Arena case existed.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 89, pp. 1230–1245: thumb function and goals, classification by thirds, replantation, distal pulp reconstruction, secondary healing and grafting, Moberg flap, homodigital and heterodigital flaps, Littler flap, dorsal metacarpal artery flap, first-web-space deepening, skeletal lengthening, on-top plasty, osteoplastic reconstruction, toe transfers and pollicization.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 89, pp. 781–787: thumb amputation decision-making, local flaps, Moberg advancement, web-space release, heterotopic digit transfer, metacarpal lengthening, pollicization and free toe transfer. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85: assessment and surgical planning for traumatic thumb loss, microsurgical free tissue transfer and advanced technical skills including second-toe transfer. UEMS does not prescribe a single thumb reconstruction algorithm.
- [x] Added `src/LearningEngine/thumbReconstructionLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk.
- [x] Kept this topic distinct from Fingertip and Nail-bed Injuries, Replantation, Hand and Finger Amputations and Hand Rehabilitation; these are prerequisites or cross-references, not duplicate lessons.
- [x] No dedicated matching Case Arena case was found; no unrelated case was attached.
- [x] Verified current-HEAD GitHub Actions #1467: `npm install`, `npm run build` and `npm run worker:check` all passed.
- **Next Study Room topic:** Soft-tissue Coverage of the Hand and Upper Extremity (Janis Chapter 90) — source and asset audit completed; dedicated lesson not yet implemented.


## 2026-12-03 — Soft-tissue Coverage of the Hand and Upper Extremity (Janis Chapter 90 / UEMS-aligned)
- [x] Audited the Hand & Upper Extremity curriculum, existing Study Room lessons and scaffolds, direct routes, Medical Search, Source Crosswalk and Case Arena. No dedicated lesson existed. The existing `hand-degloving` Case Arena case is directly relevant and is linked to this lesson.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 90, pp. 1246–1259: functional dorsal and volar skin, prerequisites for coverage, secondary healing, NPWT, skin grafts, dermal matrices, tissue expansion, local digital flaps, Quaba and Kite flaps, radial forearm and reverse radial forearm flaps, reverse posterior interosseous flap, elbow flaps, lateral arm, groin and free tissue transfer options.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 90, pp. 788–795: skin grafting, local finger and thumb flaps, dorsal hand coverage, radial forearm flap, reverse posterior interosseous flap, elbow coverage and free-flap vascular anatomy. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85: wound and soft-tissue assessment, VAC, local and distant flaps, complex wound management, flap planning and execution. Mapped Microsurgery, pp. 121–122: free tissue transfer, microsurgical vessel repair and composite tissue transfer.
- [x] Added `src/LearningEngine/handSoftTissueCoverageLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk.
- [x] Linked the directly relevant `hand-degloving` Case Arena case; did not attach unrelated hand cases.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Compartment Syndrome (Janis Chapter 91) — check whether it belongs in the existing trauma/hand curriculum before creating a new lesson, and audit existing routes and Case Arena cases first.


## 2026-12-03 — Compartment Syndrome (Janis Chapter 91 / UEMS-aligned)
- [x] Audited the Trauma & Emergency curriculum, Study Room routes, Medical Search, Source Crosswalk and Case Arena. The curriculum topic already existed in Trauma & Emergency, but no dedicated lesson, route or searchable lesson was present.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 91, pp. 1260–1271: definition and pathophysiology, causes, upper- and lower-extremity compartment anatomy, serial examination, pressure measurement, investigations, ATLS priorities, fasciotomy principles and approaches, rhabdomyolysis, wound closure, delayed presentation, outcomes and Volkmann contracture.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 91, pp. 796–802: pressure thresholds, leg and forearm compartments, clinical assessment, fasciotomy indications, delayed presentation and operative approaches. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85, indirectly to acute surgical assessment, targeted hand examination, ancillary investigations, diagnostic synthesis and surgical planning. UEMS does not list compartment syndrome as a separate competency.
- [x] Added `src/LearningEngine/compartmentSyndromeLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the standard LessonRenderer route, direct Study Room availability, Medical Search and Source Crosswalk under the existing Trauma & Emergency curriculum topic.
- [x] Kept the lesson distinct from crush/degloving, open fractures, vascular injury and hand coverage; no unrelated Case Arena case was attached.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Upper Extremity Compression Syndromes (Janis Chapter 92) — audit the existing Compression neuropathies topic, lessons, routes, Medical Search, Source Crosswalk and Case Arena before deciding whether this is a distinct lesson or a consolidation.

## 2026-12-03 — Upper Extremity Compression Syndromes (Janis Chapter 92)
- [x] Audited the existing Hand & Upper Extremity curriculum topic, Study Room renderer, Medical Search registry, Source Crosswalk and Case Arena. Kept the existing learner-facing topic label "Compression neuropathies"; no duplicate curriculum row was created.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 92, pp. 1272–1286: median nerve anatomy and carpal tunnel syndrome; pronator and anterior interosseous syndromes; radial tunnel, posterior interosseous and superficial radial nerve compression; cubital tunnel syndrome; Guyon canal zones; diagnostic testing, imaging, nonoperative care, decompression options and complications.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 92, pp. 810–811, including nerve localisation, compression physiology, Wartenberg syndrome versus sign, cubital tunnel decompression and Guyon canal zones. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Nerve and Nerve-related Disorders, pp. 91–93, and Microsurgical Repair of the Nerves, pp. 122–123. The ETR explicitly includes nerve compression in the diagnostic and management competency, electrophysiological investigation and ultrasound, carpal tunnel release and simple cubital tunnel decompression.
- [x] Added `src/LearningEngine/compressionNeuropathiesLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Added the standard Study Room LessonRenderer route without changing the existing curriculum label or sequence.
- [x] Registered all lesson sections in Medical Search and populated the existing Compression neuropathies Source Crosswalk node with verified source and UEMS mapping.
- [x] Audited Case Arena: existing combined median-ulnar palsy and ulnar claw cases are traumatic palsy/reconstruction cases, not focal entrapment cases. No unrelated case was attached.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- [x] Corrected next-topic selection: Brachial Plexus (Janis Chapter 93) already has a dedicated lesson and is positioned earlier in the Hand & Upper Extremity sequence; do not recreate it.

## 2026-12-03 — Dupuytren Disease (Janis Chapter 97)
- [x] Audited the existing Hand & Upper Extremity curriculum sequence and confirmed Dupuytren disease follows soft-tissue coverage; no duplicate curriculum topic was created.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 97, pp. 1353–1362: definition and natural history, epidemiology and diathesis, pathological phases, fascial anatomy and cord patterns, spiral cord neurovascular displacement, examination and tabletop test, indications, percutaneous and enzymatic release, fasciectomy, dermofasciectomy, PIP correction limits, complications, recurrence and outcomes.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 97, pp. 853–856: PIP joint contracture and neurovascular tolerance, treatment selection, recurrence trade-offs, safe fasciectomy, wound planning and postoperative flare. PLASTQUEST questions are newly written.
- [x] Inspected UEMS PRAS ETR Version 2/2024, Hand Surgery, pp. 84–85. The syllabus explicitly requires competence in all aspects of Dupuytren disease care; BASIC includes surgical/pathological anatomy and assessment of surgical eligibility; INTERMEDIATE includes pathogenesis, indications and principles of operations, and postoperative complications.
- [x] Added `src/LearningEngine/dupuytrenDiseaseLesson.ts` with 20 teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Added the Study Room LessonRenderer route and registered the lesson in Medical Search.
- [x] Populated the existing Dupuytren disease Source Crosswalk node with inspected Janis, Q&A Companion and explicit UEMS mapping.
- [x] Updated curriculum lesson availability so both Dupuytren disease and the already-created Compression neuropathies lesson display as interactive lessons rather than "In development".
- [x] Audited Case Arena data: no Dupuytren-specific case was found; no unrelated case was attached.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.

## 2026-12-03 — Tendon Transfers (Janis Chapter 82)
- [x] Audited Hand & Upper Extremity sequence and confirmed Tendon transfers is the next topic after Compression neuropathies; no duplicate curriculum row was created.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 82, pp. 1153–1162: definition and functional goal, prerequisites, donor selection, excursion/power/vector/synergy, alternatives, indications/contraindications, preoperative evaluation, timing, median/ulnar/radial nerve distribution transfers, Brand/Boyes/Merle d’Aubigné combinations, postoperative care, complications and outcomes.
- [x] Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 82, pp. 728–734: SPEEPS, donor power and expendability, indication selection, immediate versus delayed transfer, opponensplasty, claw correction and Bouvier test, radial nerve recovery, donor morbidity, combined palsy and EIP-to-EPL. All PLASTQUEST questions are newly written.
- [x] Mapped UEMS PRAS ETR Version 2/2024, Hand Surgery — Tendon and Tendon-related Disorders, pp. 90–91. INTERMEDIATE includes tendon-transfer principles and EIP–EPL procedure; ADVANCED includes individualised tendon transfers for tendon loss/nerve palsy, radial nerve set, opponensplasty, intrinsic replacement and adductorplasty.
- [x] Added `src/LearningEngine/tendonTransfersLesson.ts` with 25 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Added the standard Study Room LessonRenderer route and registered the lesson in Medical Search.
- [x] Populated the existing Tendon transfers Source Crosswalk node with inspected Janis, Q&A Companion and explicit UEMS mapping.
- [x] Audited Case Arena: the existing `hand-tendon-transfer` radial nerve palsy case is already listed and routed to DetailedTraumaCase; the existing median opponensplasty and ulnar claw cases also cover the relevant functional reconstructions. No duplicate case was created.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- [x] Added `src/LearningEngine/handInfectionsLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the lesson into the standard Study Room route and interactive-lesson availability; registered all lesson sections in Medical Search.
- [x] Updated the existing Hand infections Source Crosswalk node. UEMS mapping is explicitly indirect: the curriculum includes soft-tissue infection microbiology/pathology/spread, acute hand assessment, management algorithms and limb-/life-threatening infection investigations, but does not name a separate hand-infection module.
- [x] Audited Case Arena hand-case data. No dedicated hand-infection case was found; no unrelated trauma or tendon case was attached.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- [x] Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 96, pp. 1337–1353; Q&A Companion, 2nd ed., Chapter 96, pp. 841–849; and UEMS 2024 Hand Surgery tumour competencies, pp. 93–95.
- [x] Added `src/LearningEngine/handMassesLesson.ts` with 29 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- [x] Integrated the lesson into the standard Study Room route and direct lesson availability; registered all lesson sections in Medical Search.
- [x] Added the missing Hand Surgery curriculum registry node and populated its Source Crosswalk with directly inspected Janis/Q&A sources and explicit UEMS BASIC, INTERMEDIATE and ADVANCED competencies.
- [x] Audited `src/data/tumourCases.ts`: it contains cutaneous melanoma, DFSP of the back and oral cavity SCC, but no hand-mass case. No unrelated tumour case was linked; the Case Arena checklist remains incomplete until a dedicated hand-mass case is authored.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next Study Room topic:** Rheumatoid arthritis of the hand. Audit existing lesson files, hand-case data, Study Room route, Medical Search and Source Crosswalk before implementation.

 
## Permanent learner-facing editorial rule — no source narration (2026-12-03)
- This is a hard rule for every Study Room lesson, Knowledge Check, checkpoint, answer explanation, case prompt and oral-challenge prompt, including all existing content.
- Learners must never be asked what a named author, textbook, chapter, Q&A companion, source or syllabus says, recommends, describes, identifies or lists.
- Learners must never be asked what a named author, textbook, chapter, Q&A companion, source, curriculum, syllabus, module or competency framework says, recommends, describes, identifies, includes, expects or lists. This includes indirect wording such as “Which knowledge is explicitly included in the UEMS Hand Surgery soft-tissue module?” and “Which competencies are required by the curriculum?” Such questions test document recall, not plastic-surgery knowledge.
- UEMS and other curriculum documents are internal coverage-audit tools only. Translate every relevant competency into ordinary clinical learning objectives, teaching content and clinically meaningful questions. Do not expose module names, competency labels, curriculum language or the fact that a topic appears in a syllabus.
- Acceptable transformation: “Which hand-infection-related knowledge is explicitly included in the UEMS Hand Surgery soft-tissue module?” becomes a clinical question such as “Which organisms are commonly responsible for hand soft-tissue infections, and how can the mechanism of injury guide empirical antimicrobial coverage?” The final question must test the underlying clinical knowledge, not the mapping exercise.
- This rule applies to lesson text, objectives, checkpoints, Knowledge Checks, explanations, AI tutor prompts, Medical Search summaries, Case Arena content and every other learner-visible surface.
- Forbidden learner-facing phrasing includes (but is not limited to): "According to Janis", "in the Janis chapter", "the chapter recommends", "the source states", "as described in the Q&A Companion", "the textbook says", "in the chapter data", "source-based question", and equivalent wording.
- Rewrite the underlying clinical fact as a direct clinical teaching statement or clinical question. Example: "What is the minimum imaging investigation recommended in the Janis chapter for a suspected hand infection?" becomes "What is the minimum imaging investigation for a suspected hand infection?"
- Never make a Knowledge Check test source recognition, book/chapter memory, author attribution or research process. It must assess clinical knowledge, interpretation, decision-making or operative principles.
- Source titles, authors, chapter numbers, page ranges, provenance IDs and evidence notes belong only in non-learner-facing source metadata, Source Crosswalk and internal editorial records.
- This prohibition does not remove clinically meaningful uses of words such as "source control", "source of infection" or "source of contamination"; it targets attribution to books, authors and research material.
- Before every commit, inspect all learner-visible fields: lesson title, summary, objectives, section titles/content, tables, bullets, checkpoints, prompts, expected answers, explanations, Knowledge Check stems/options/answers/explanations, case links and oral challenges.
- Run a case-insensitive scan for author/book/chapter/Q&A/source-attribution phrases, then manually review every match. Do not apply blind global replacement where it could alter medical meaning or grammar.
- This rule is retrospective. Existing lessons must be corrected when encountered and may not be treated as learner-ready while source narration remains.
- **Retrospective audit (2026-12-03, expanded pass):** scanned all 78 standard Study Room lesson files, 36 legacy/pilot components and all 36 `src/data` case/search records for learner-facing author, book, chapter, Q&A and syllabus narration. Corrected visible attribution in Basic Hand Examination, Hand Infections, Hand Masses, Carpal Bone Fractures, Cleft Lip, Cleft Palate, Breast Assessment, Breast Augmentation, Augmentation-Mastopexy, Lymphedema, Nasal Reconstruction, Hand Examination pilot, Hand Soft-Tissue Coverage, Head and Neck Cancer, Face Transplantation, Tendon Transfers, Pharyngeal/Oesophageal Reconstruction, Lip Cancer case, cleft-lip deep case, detailed trauma cases, extensor/flexor tendon cases, Gustilo IIIC, panfacial trauma, peripheral nerve repair, radial nerve palsy, tendon transfer, ulnar claw, brachial plexus, hand arterial injury, facial trauma and opponensplasty. Internal-only source metadata was retained. `LessonRenderer` does not render lesson provenance fields.
- [x] Extended the permanent rule to legacy/pilot modules, examiner-defence prompts, Case Arena case sections/model answers, and separately maintained learner-facing content outside the standard lesson schema.
- [x] Removed Case Arena source/provenance displays: Universal Case no longer prints `sourceNote`; Detailed Trauma Case no longer exposes a Sources tab; Gustilo Case no longer renders the source sidebar.
- [x] Removed Medical Search source cards, source names, provenance labels and `reviewStatus` strings from learner-facing search results. Internal search metadata remains available to the application.
- [x] Re-scanned all learner-facing fields and source-attribution phrases after the edits; remaining matches are clinical terms (e.g. source control) or internal-only provenance metadata not rendered to learners.
- [ ] Verify current-HEAD GitHub Actions: `npm install`, `npm run build`, `npm run worker:check`.
- **Next step:** run the full CI workflow against the final cleanup commit and inspect the resulting learner-facing wording before resuming the next Study Room topic.


## 2026-12-03 — Rheumatoid Arthritis of the Hand Study Room lesson
- Continued the existing Hand & Upper Extremity sequence at **Rheumatoid arthritis of the hand**. The curriculum topic already existed; it was converted into a structured interactive lesson rather than duplicated.
- Directly inspected the primary teaching material for the rheumatoid hand and wrist, the corresponding original-question/explanation themes, and UEMS ETR Version 2/2024 Hand Surgery — Osteoarthritis and Inflammatory Arthritis competencies (pp. 88–89).
- Added `src/LearningEngine/rheumatoidArthritisHandLesson.ts` with 16 substantive teaching sections and 20 original five-option single-best-answer Knowledge Check questions.
- Covered synovial pathophysiology and pannus, clinical assessment and investigations, wrist/DRUJ disease, MCP ulnar drift and volar subluxation, boutonnière and swan-neck deformities, rheumatoid thumb, tendon attrition (Mannerfelt and Vaughn-Jackson), trigger digit, carpal tunnel syndrome, systemic/preoperative risks, medical optimisation, surgical indications, tendon/nerve procedures, digital balancing, arthrodesis/arthroplasty and wrist salvage.
- Added verified UEMS BASIC, INTERMEDIATE and ADVANCED knowledge/clinical competency mapping. Medication interruption is presented as an individualised multidisciplinary decision rather than a universal biologic-DMARD withholding interval.
- Integrated the lesson into Study Room routing, interactive-lesson availability, the Hand Surgery curriculum crosswalk and structured Medical Search indexing. Existing Hand Infections and Hand Masses lessons were not duplicated or altered.
- Learner-facing content contains no book, author, chapter, page, syllabus or source-attribution narration. Source provenance remains in internal lesson metadata and the Source Crosswalk only; Medical Search must not display source names, source IDs, provenance labels or review-status strings.
- Lesson source status remains **inspected**; all 20 questions remain **content-inspected**. Independent specialist clinical approval is outstanding. No XP/mastery eligibility is implied.
- Lesson structure remains teaching content plus Knowledge Check only. No separate Oral Challenge, learner-level selector/filter, or new Case Arena content was added.
- GitHub Actions validation is pending for the lesson and integration commits. Do not mark the lesson build-verified until the latest current-HEAD run passes `npm install`, `npm run build` and `npm run worker:check`.
- **Next Hand & Upper Extremity topic:** Osteoarthritis of the hand. Inspect its existing topic, source mapping and lesson status before creating or changing anything.


## 2026-12-03 — Osteoarthritis of the Hand Study Room lesson
- Audited the existing Hand & Upper Extremity curriculum row. **Osteoarthritis of the hand** already existed in the learner-facing curriculum; no duplicate topic was created.
- Confirmed there was no existing dedicated OA Study Room lesson file under the checked lesson-file naming variants, no direct Study Room renderer route, no direct interactive-lesson availability registration, and no structured Medical Search registration. The Source Crosswalk topic seed was also missing this existing curriculum topic.
- Directly inspected the primary teaching material for hand/wrist OA (Chapter 99, pp. 1377–1388), the corresponding Q&A Companion material (Chapter 99, pp. 865–873), and UEMS ETR Version 2/2024 Hand Surgery — Osteoarthritis and Inflammatory Arthritis (pp. 88–89).
- Added `src/LearningEngine/osteoarthritisHandLesson.ts` with 15 structured teaching sections and 20 original five-option single-best-answer Knowledge Check questions.
- Covered primary/secondary OA, joint distribution, mechanical pain pattern, structured examination, standard and specialised radiographs (Robert’s, Eaton stress and Bett’s/Gedda’s views), Eaton CMC staging, conservative care, surgical indications, thumb CMC instability versus established arthritis, trapeziectomy and adjuncts, MCP/PIP/DIP procedures, mucous cysts, SLAC/SNAC, wrist salvage, complications and rehabilitation.
- Kept the content distinct from the preceding Rheumatoid Arthritis lesson: no repeated teaching block on pannus, inflammatory synovitis, rheumatoid deformity mechanisms, attritional tendon rupture, systemic RA manifestations or DMARD perioperative management. RA is referenced only where a clinical differential is necessary.
- Added the existing OA topic to the Hand Surgery Source Crosswalk seed and mapped inspected Janis/Q&A sources plus UEMS BASIC, INTERMEDIATE and ADVANCED coverage. UEMS mapping is expressed as internal competency coverage, not learner-facing curriculum/document recall.
- Integrated the lesson into Study Room routing, interactive-lesson availability and structured Medical Search indexing. Existing curriculum order and label remain unchanged.
- Learner-facing content contains no book, author, chapter, page, syllabus, source-attribution or competency-framework narration. Source provenance remains in internal lesson metadata and Source Crosswalk only.
- Lesson source status is **inspected**; all 20 questions are **content-inspected**. Independent specialist clinical approval is outstanding. No XP/mastery eligibility is implied.
- No new Case Arena case was created or linked. Dedicated OA Case Arena coverage remains a separate future audit item.
- GitHub Actions validation is pending for the final current HEAD. Do not mark this lesson build-verified until `npm install`, `npm run build` and `npm run worker:check` pass on the latest commit.
- **Next Hand & Upper Extremity topic:** Upper-extremity vascular disorders. Inspect the existing topic, source mapping, lesson status and case coverage before implementation; do not create a duplicate curriculum row.


## 2026-12-03 — Upper-extremity Vascular Disorders Study Room lesson
- Audited the existing Hand & Upper Extremity curriculum sequence. **Upper-extremity vascular disorders** was already present in the curriculum seed; no duplicate curriculum row was created.
- Confirmed there was no dedicated Study Room lesson file, direct LessonRenderer route, direct interactive-lesson availability registration or structured Medical Search lesson entry.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 100, pp. 1389–1414, including vascular history/examination, noninvasive testing, imaging, traumatic and iatrogenic arterial injury, paediatric supracondylar fractures, acute embolism, atherosclerotic disease, aneurysm, Raynaud phenomenon, Buerger disease, thoracic outlet syndrome, vascular anomalies and glomus tumour.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 100, pp. 874–883, for clinical assessment and question/explanation themes. All PLASTQUEST Knowledge Check questions are newly written.
- Mapped UEMS ETR Version 2/2024 to the Hand Surgery curriculum grouping that explicitly includes congenital hand, vascular disorders and tumours, and the Microsurgery vessel-repair competencies. The UEMS mapping is intentionally bounded: no separate vascular-disorders module or unsupported condition-specific competency is claimed.
- Added `src/LearningEngine/upperExtremityVascularLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Covered vascular anatomy and perfusion, history/examination, Allen testing and Doppler limitations, digital pressure assessment, duplex/CTA/MRA/catheter angiography, hard signs of arterial injury, primary repair and vein grafting, soft-tissue coverage, paediatric pulseless hand, iatrogenic injury and dialysis access steal, acute embolic ischaemia, atherosclerosis, aneurysm/pseudoaneurysm, hypothenar hammer syndrome, Raynaud disease/phenomenon, Buerger disease, neurogenic/venous/arterial TOS, vascular anomalies and glomus tumour.
- Integrated the lesson into Study Room routing, interactive-lesson availability and Medical Search indexing. The existing curriculum topic and sequence remain unchanged.
- Added the existing Upper-extremity vascular disorders curriculum node to Source Crosswalk with inspected clinical-source mapping and bounded UEMS coverage.
- Case Arena audit identified an existing standalone `hand-arterial-injury` case file. No duplicate case was created. The broader vascular lesson does not currently add a Case Arena route or link because the existing file is not registered in the active Case Arena catalogue.
- Learner-facing lesson text and Knowledge Check content use direct clinical language; source provenance remains in internal lesson metadata and Source Crosswalk only.
- Lesson source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding. No XP/mastery eligibility is implied.
- GitHub Actions validation is pending for the latest integration commit. Do not mark this lesson build-verified until `npm install`, `npm run build` and `npm run worker:check` pass on current HEAD.
- **Next Hand & Upper Extremity topic:** audit the next curriculum item in sequence before implementation; do not assume a chapter or create a duplicate lesson.


## 2026-12-03 — Aesthetic Facial Anatomy Study Room lesson
- Confirmed the next active Aesthetic Surgery curriculum item is **Aesthetic facial anatomy**. The existing learner-facing curriculum already uses this exact title; no duplicate lesson or curriculum entry was created.
- Audited the repository for existing facial-anatomy lesson files, Study Room routes and Medical Search entries. No dedicated Aesthetic Facial Anatomy lesson or active route/index entry existed.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 101, pp. 1417–1434, including facial soft-tissue layers, SMAS and temporal fascia, superficial/deep fat compartments, retaining ligaments, mimetic muscles, facial arterial supply, sensory nerves, facial nerve branches and surgical danger zones.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 101, pp. 888–897, including explanations on facial layers, SMAS, retaining ligaments, fat compartments, facial nerve anatomy, sensory nerve injury and postoperative motor deficits. All PLASTQUEST questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–21. Coverage includes normal facial anatomy and variants, blood supply, sensory/motor innervation, facial musculature, facial nerve, fascial planes and facial fat compartments, with intermediate/advanced clinical application.
- Added `src/LearningEngine/aestheticFacialAnatomyLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, interactive lesson availability and Medical Search.
- Added the existing Aesthetic facial anatomy curriculum node to Source Crosswalk. Removed the redundant generic **Facial anatomy** seed row so the learner-facing curriculum does not show two overlapping facial-anatomy entries; the active topic label remains **Aesthetic facial anatomy**.
- Learner-facing teaching and Knowledge Check content use direct clinical language. Book names, author names, chapter/page details and curriculum-source narration remain internal only.
- Lesson source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding. Do not imply clinical approval or XP/mastery eligibility.
- GitHub Actions validation is pending for the latest integration commit. Do not mark the lesson build-verified until `npm install`, `npm run build` and `npm run worker:check` pass on current HEAD.
- **Next Aesthetic Surgery topic:** Facial analysis. Audit existing lesson, route, search and source coverage before implementation.


## 2026-12-03 — Facial Analysis Study Room lesson
- Confirmed **Facial analysis** was already present as the next Aesthetic Surgery curriculum topic after Aesthetic facial anatomy. No duplicate curriculum row was created.
- Audited the repository for an existing dedicated lesson, Study Room route, direct lesson availability and Medical Search registration. No active Facial Analysis lesson or route/index registration existed.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 102, pp. 1435–1446, including facial canons, frontal and lateral proportions, regional assessment of the forehead/brow, eyelids, globe, nose, cheeks, ears, lips, chin and neck, skin quality and ageing.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 102, pp. 898–903, including assessment themes on skin quality, facial proportions, frontal and lateral views, eyelid measurements, nasal analysis and external ear assessment. All PLASTQUEST Knowledge Check questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery — Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–21. The mapping is bounded to aesthetic assessment, normal anatomy and variants, cosmetic units, skin characteristics and accurate analysis of facial ageing; no unsupported separate competency is claimed.
- Added `src/LearningEngine/facialAnalysisLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Covered patient goals and suitability, standardised photography, examination sequence, facial thirds and fifths, classical canons and their limitations, profile and skeletal relationships, static/dynamic symmetry, forehead/brow, eyelids and orbital vector, nose, cheek/midface, ears, lips/chin/occlusion, neck, skin quality/ageing, individual variation and treatment planning.
- Integrated the lesson into Study Room routing, direct interactive-lesson availability and Medical Search indexing. The existing curriculum topic and sequence remain unchanged.
- Added the existing Facial analysis curriculum node to Source Crosswalk with inspected clinical-source mapping and bounded UEMS coverage.
- No Facial Analysis-specific Case Arena case was created; the lesson’s case-link list remains empty pending a clear non-duplicative case need.
- Learner-facing content and Knowledge Check questions use direct clinical language. Book names, author names, chapter/page details and source narration remain internal only.
- Lesson source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; the lesson is not marked as clinically approved or XP/mastery eligible.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic:** Skin care. Audit existing lesson, route, search and source coverage before implementation; do not create duplicate curriculum entries.


## 2026-12-03 — Skin Care Study Room lesson
- Followed the user's Aesthetic Surgery curriculum order exactly: Aesthetic facial anatomy → Facial analysis → **Skin care** → Neurotoxins → Soft-tissue fillers → Chemical peels → Rhinoplasty and subsequent displayed topics. No topic was inserted or reordered.
- Audited the repository: no dedicated Skin Care Study Room lesson file, Study Room renderer route or Medical Search lesson registration existed before this addition. The existing Aesthetic curriculum row was retained; no duplicate row was created.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 103, pp. 1447–1455, including intrinsic/extrinsic ageing, healthy skin, KMC, medical skin care, sunscreen, tretinoin, hydroquinone, hydroxy acids, antioxidants, patient assessment and therapeutic versus maintenance regimens.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 103, pp. 906–912, including the clinical assessment questions and explanations for KMC, pretreatment duration, moisturiser overuse, sunscreen/SPF, tretinoin, hydroquinone, hydroxy acids, Fitzpatrick limitations and therapeutic/maintenance care. All PLASTQUEST questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery, pp. 19–21 only to the stated outcomes on sun exposure and skin texture/elasticity/ageing, laser/light effects on dermis, partial-thickness facial skin healing and chemical peeling agents. Detailed topical regimens are not represented as separately named UEMS competencies.
- Added `src/LearningEngine/skinCareLesson.ts` with 17 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct interactive lesson availability and Medical Search. Existing topic order is preserved.
- Added internal Source Crosswalk mapping for the existing Skin care curriculum node. No new curriculum row or duplicate Case Arena case was created.
- Learner-facing content and questions use direct clinical language without book, chapter, author or curriculum-source narration.
- Lesson source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply approval or XP/mastery eligibility.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic, following the user's displayed order:** Neurotoxins.


## 2026-12-04 — Neurotoxins Study Room lesson
- Continued in the exact Aesthetic Surgery order shown by the user: Aesthetic facial anatomy → Facial analysis → Skin care → **Neurotoxins** → Soft-tissue fillers. No topic was inserted or reordered.
- Audited the repository before authoring: no dedicated Neurotoxins lesson file, Study Room renderer route or Medical Search lesson registration existed. The existing Aesthetic curriculum node was retained; no duplicate curriculum row or Case Arena case was added.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 104, pp. 1456–1467, including mechanism and serotypes, product preparations, regulatory indications, reconstitution, precautions, immunogenicity, efficacy, upper-face, lower-face and neck treatment, complications and follow-up.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 104, pp. 913–915, including questions and explanations on serotypes, indications, combination treatment, product-unit differences, reconstitution, forehead ptosis, target muscles, microbotox and consent. All PLASTQUEST Knowledge Check questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery syllabus p. 29, to the INTERMEDIATE competency for botulinum toxin injections to glabella, forehead, periorbital, perioral and cervical areas for targeted muscle paralysis.
- Added `src/LearningEngine/neurotoxinsLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct interactive lesson availability and Medical Search. The user's curriculum order is unchanged.
- Added internal Source Crosswalk mapping for the existing Neurotoxins curriculum node. No duplicate row or Case Arena case was created.
- Learner-facing lesson content and questions contain no book, chapter, author or curriculum-source narration.
- Source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply approval or XP/mastery eligibility.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic, following the user's displayed order:** Soft-tissue fillers.


## 2026-12-04 — Soft-tissue fillers Study Room lesson
- Continued in the exact Aesthetic Surgery order shown by the user: Aesthetic facial anatomy → Facial analysis → Skin care → Neurotoxins → **Soft-tissue fillers** → Chemical peels. No topic was inserted or reordered.
- Audited the repository before authoring: no dedicated Soft-tissue fillers lesson file or Study Room renderer route existed. The existing Aesthetic curriculum node was retained; no duplicate curriculum row or Case Arena case was added.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 105, pp. 1468–1475, including indications, restoration versus augmentation, contraindications, ideal filler properties, HA rheology, calcium hydroxylapatite, PLLA, PMMA, autologous fat, product indications, injection depth and patterns, facial targets, post-injection care and complications.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 105, pp. 922–930, including patient selection, HIV lipoatrophy, HA and PLLA properties, PMMA, Tyndall effect, injection plane and technique, visual-loss risk, aftercare, vascular complication management and lip filler selection. All PLASTQUEST questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery syllabus p. 19, to INTERMEDIATE knowledge of injectable fillers, their uses, contraindications and interactions, and their role with paralytic agents in the overall patient management plan.
- Added `src/LearningEngine/softTissueFillersLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct interactive lesson availability and Medical Search. The user's curriculum order is unchanged.
- Added internal Source Crosswalk mapping for the existing Soft-tissue fillers curriculum node. No duplicate row or Case Arena case was created.
- Learner-facing lesson content and questions contain no book, chapter, author or curriculum-source narration. Internal provenance remains in Source Crosswalk only.
- Source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply approval or XP/mastery eligibility.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic, following the user's displayed order:** Chemical peels.


## 2026-12-04 — Chemical peels Study Room lesson
- Continued in the exact Aesthetic Surgery order shown by the user: Aesthetic facial anatomy → Facial analysis → Skin care → Neurotoxins → Soft-tissue fillers → **Chemical peels**. No topic was inserted or reordered.
- Audited the repository before authoring: no dedicated Chemical peels lesson file or Study Room renderer route existed. The existing Aesthetic curriculum node was retained; no duplicate curriculum row or Case Arena case was added.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 106, pp. 1476–1485, including indications, contraindications, skin type assessment, preconditioning, analgesia, safety, depth of injury, frosting, AHA, Jessner solution, TCA, phenol/croton oil, regional planning, postprocedure care and late sequelae.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 106, pp. 931–938, including Baker peel, phenol systemic risks, contraindications, Fitzpatrick classification, preconditioning, analgesia, depth factors, TCA endpoints and limitations, Jessner solution, AHA and croton oil. All PLASTQUEST questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery syllabus p. 19, to BASIC knowledge of the formulation and application of chemical peeling agents.
- Added `src/LearningEngine/chemicalPeelsLesson.ts` with 21 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct interactive lesson availability and Medical Search. The user's curriculum order is unchanged.
- Added internal Source Crosswalk mapping for the existing Chemical peels curriculum node. No duplicate row or Case Arena case was created.
- Learner-facing lesson content and questions contain no book, chapter, author or curriculum-source narration. Internal provenance remains in Source Crosswalk only.
- Source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply approval or XP/mastery eligibility.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic, following the user's displayed order:** Rhinoplasty.


## 2026-12-04 — Rhinoplasty Study Room lesson
- Continued in the exact Aesthetic Surgery order shown by the user: Aesthetic facial anatomy → Facial analysis → Skin care → Neurotoxins → Soft-tissue fillers → Chemical peels → **Rhinoplasty**. No topic was inserted or reordered.
- Audited the repository before authoring: no dedicated Rhinoplasty lesson file or Study Room renderer route existed. The existing Aesthetic curriculum node was retained; no duplicate curriculum row or Case Arena case was added.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 115, pp. 1612–1641, including nasal framework, blood and nerve supply, valves, physiology, nasal analysis, open and closed approaches, incisions, dorsal and septal procedures, osteotomies, tip refinement, grafts, alar base work and complications.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 115, pp. 1020–1035, including applied questions on anatomy, airway, vascularity, innervation, grafts, approaches, septal incisions, dorsal deformities, tip refinement and surgical sequelae. All PLASTQUEST questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery — Rhinoplasty and Otoplasty, pp. 21–23, to BASIC knowledge and clinical assessment, INTERMEDIATE surgical techniques, and ADVANCED management of functional complications and secondary rhinoplasty.
- Added `src/LearningEngine/rhinoplastyLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct interactive lesson availability and Medical Search. The user's curriculum order is unchanged.
- Added internal Source Crosswalk mapping for the existing Rhinoplasty curriculum node. No duplicate row or Case Arena case was created.
- Learner-facing lesson content and questions contain no book, chapter, author or curriculum-source narration. Internal provenance remains in Source Crosswalk only.
- Source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply approval or XP/mastery eligibility.
- GitHub Actions validation is required on the latest integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Aesthetic Surgery topic, following the user's displayed order:** Secondary rhinoplasty.

## 2026-12-04 — Secondary Rhinoplasty Study Room lesson
- Continued in the exact Aesthetic Surgery order already displayed in the app: Rhinoplasty → **Secondary Rhinoplasty** → Blepharoplasty. No curriculum item was inserted, removed or reordered.
- Audited the existing Rhinoplasty lesson, Study Room route, direct lesson availability, Medical Search index and Source Crosswalk. Kept the primary Rhinoplasty lesson unchanged and created a separate Secondary Rhinoplasty lesson.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 116, pp. 1642–1649, including causes of primary rhinoplasty failure, patient selection, realistic expectations, psychological suitability, nasal airway assessment, external/internal examination, common deformities, donor-site assessment, graft materials, open/closed approaches, soft-tissue fillers and vascular risks.
- Directly inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 116, pp. 1036–1044, including revision rates, patient selection, airway causes, counselling, deformity recognition, donor-site examination, digital simulation, approach selection and scar management. All PLASTQUEST Knowledge Check questions are newly written.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery — Rhinoplasty and Otoplasty, pp. 22–23, strictly to ADVANCED outcomes: assessment of appearance and function, postoperative dissatisfaction, secondary rhinoplasty planning, counselling and consent, recognition of unrealistic patients, and explaining when surgery is not in the patient’s best interests.
- Added `src/LearningEngine/secondaryRhinoplastyLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct lesson availability and Medical Search indexing. Added the existing Secondary Rhinoplasty curriculum node to Source Crosswalk; the Aesthetic Surgery sequence remains unchanged.
- Kept the lesson separate from primary Rhinoplasty and did not create a duplicate Case Arena case.
- Learner-facing lesson and Knowledge Check content use direct clinical language. Book names, authors, chapter/page details and source narration remain internal only.
- Lesson source status is **inspected** and all 20 questions are **content-inspected**. Independent specialist clinical approval remains outstanding; do not imply clinical approval or XP/mastery eligibility.
- GitHub Actions validation is required on the new integration commit. Do not mark build-verified until `npm install`, `npm run build` and `npm run worker:check` pass on current HEAD.
- **Next Aesthetic Surgery topic:** Blepharoplasty. Audit the existing lesson, route, search and source mapping before creating or changing anything.

## 2026-12-04 — Blepharoplasty Study Room lesson
- Continued in the existing Aesthetic Surgery order: Rhinoplasty → Secondary Rhinoplasty → **Blepharoplasty**. No topic was inserted, removed or reordered.
- Audited the app first. No dedicated Blepharoplasty lesson, Study Room route or Medical Search entry existed. The existing curriculum row was retained; no duplicate topic or Case Arena case was created.
- Inspected the uploaded Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 110, pp. 1525–1545, including eyelid anatomy, ageing, patient selection, ocular history and examination, upper/lower eyelid assessment, surgical approaches, fat management, canthal support and complications.
- Inspected *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 110, pp. 966–979, including applied anatomy, examination, techniques and complications. All PLASTQUEST questions are newly written.
- Inspected *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, Chapter 3, pp. 17–26, for periorbital assessment and complications including chemosis, retrobulbar haematoma, diplopia, lower lid malposition and ectropion.
- Mapped UEMS ETR Version 2/2024, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–20: BASIC eyelid anatomy; INTERMEDIATE upper/lower blepharoplasty designs and complication management; ADVANCED applications, indications, limitations and complications alone or combined.
- Added `src/LearningEngine/blepharoplastyLesson.ts` with 19 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing, direct lesson availability and Medical Search. Existing curriculum order remains unchanged.
- Learner-facing content contains no textbook, chapter, author, curriculum or source-recall prompts. Provenance remains internal in Source Crosswalk.
- Source-inspected status is internal only. Independent specialist clinical approval remains outstanding; do not imply clinical approval or XP/mastery eligibility.
- Validate the new commit with `npm install`, `npm run build` and `npm run worker:check` before marking it build-verified.
- **Next Aesthetic Surgery topic:** Blepharoptosis. Audit the existing lesson, route, search and source mapping before creating or changing anything.


## 2026-12-04 — Blepharoptosis Study Room lesson
- Confirmed the Blepharoplasty correction commit passed all three GitHub Actions stages: `npm install`, `npm run build` and `npm run worker:check` (workflow run 47272310922).
- Continued after Blepharoplasty with a distinct Blepharoptosis lesson. Added Blepharoptosis as one curriculum topic immediately after Blepharoplasty; no duplicate topic was created and no existing topic was removed or reordered.
- Directly inspected Janis, `Essentials of Plastic Surgery`, 3rd ed. (2022), Chapter 111, pp. 1546–1559, including classification, MRD1 and levator excursion, ocular examination, Bell phenomenon, Hering law/test, operative selection, levator advancement, MMCR, Fasanella–Servat, frontalis suspension and complications.
- Directly inspected `Essentials of Plastic Surgery: Q&A Companion`, 2nd ed. (2023), Chapter 111, pp. 980–987, including ptosis repair, Hering law, frontalis suspension, Fasanella–Servat and postoperative problems. All PLASTQUEST Knowledge Check questions are newly written.
- Mapped UEMS ETR Version 2/2024 only to the broader eyelid/periorbital aesthetic surgery scope. No separate named blepharoptosis competency is claimed.
- Added `src/LearningEngine/blepharoptosisLesson.ts` with 17 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the lesson into Study Room routing and Medical Search. Added the curriculum row and internal Source Crosswalk mapping. No Case Arena case was created.
- Learner-facing content contains no textbook, author, chapter, page, curriculum or source-recall prompts. Provenance remains internal.
- Source-inspected status is internal only. Independent specialist clinical approval remains outstanding; do not imply clinical approval or XP/mastery eligibility.
- Validate the latest integration commit with `npm install`, `npm run build` and `npm run worker:check` before marking it build-verified.
- **Sequence correction:** The canonical next chapter was Brow Lift; see the 2026-12-04 correction and implementation entry below. Do not create a separate 'Brow and forehead' topic.


## 2026-12-04 — Brow Lift Study Room lesson
- Audited the canonical Aesthetic Surgery chapter sequence and corrected a previous roadmap ordering error: Brow Lift (Chapter 109) precedes Blepharoplasty (Chapter 110) and Blepharoptosis (Chapter 111). The generic curriculum label "Brow and forehead" was replaced rather than retained as a duplicate.
- Added `src/LearningEngine/browLiftLesson.ts` with 18 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Covered forehead and brow muscle anatomy, motor and sensory nerve anatomy, lateral brow ageing, aesthetic analysis, differential diagnosis, patient selection, nonsurgical management, surgical approach selection, coronal/pretrichial/endoscopic/temporal/transblepharoplasty/direct techniques, dissection planes, muscle treatment, fixation mechanics, complications and postoperative assessment.
- Directly inspected the fixed primary source chapter and its aligned Q&A Companion chapter. Mapped UEMS only to the broader forehead and facial aesthetic surgery scope; no separate named brow-lift competency is claimed.
- Integrated the lesson into Study Room routing and Medical Search. Reordered the visible Aesthetic Surgery curriculum and internal source crosswalk to Brow Lift → Blepharoplasty → Blepharoptosis. No duplicate curriculum row or Case Arena case was created.
- Learner-facing content contains no source names, author names, chapter/page references, curriculum labels or source-recall prompts. Provenance remains internal in Source Crosswalk.
- Lesson status is source-inspected; independent specialist clinical approval remains outstanding. Do not imply clinical approval or XP/mastery eligibility.
- Validate current HEAD with `npm install`, `npm run build` and `npm run worker:check` before marking this integration build-verified.
- **Next Aesthetic Surgery topic:** Face Lift (the next chapter in the primary source sequence). Audit for an existing lesson, route, search entry and source mapping before creating or modifying anything.


## 2026-12-04 — Face Lift Study Room lesson
- Audited the repository before authoring: no dedicated Face Lift lesson, Study Room route or Medical Search entry existed. Reused the existing combined "Facelift and neck lift" curriculum slot by splitting it into the distinct textbook topics Face Lift, Neck Lift and Perioral rejuvenation; no duplicate topic or Case Arena case was created.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 112, pp. 1561–1576, including facial ageing, zonal analysis, incision design, vectors, skin-only and SMAS techniques, MACS, deep-plane/high-SMAS/composite/subperiosteal approaches, ancillary procedures, perioperative care and complications.
- Inspected the aligned Q&A Companion Chapter 112, pp. 989–999. PLASTQUEST Knowledge Check questions are newly written and are not copied from the source.
- Mapped UEMS only to the broader aesthetic face/forehead/scalp/lips/neck scope; no separately named facelift competency is claimed.
- Added `src/LearningEngine/faceLiftLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated Face Lift into Study Room routing and Medical Search. Updated the existing curriculum slot and internal Source Crosswalk to separate Face Lift, Neck Lift and Perioral rejuvenation.
- Learner-facing content and questions contain no book, author, chapter/page, curriculum or source-recall narration. Provenance remains internal.
- Lesson status is source-inspected; independent specialist clinical approval remains outstanding. Do not imply clinical approval or XP/mastery eligibility.
- Validate current HEAD with `npm install`, `npm run build` and `npm run worker:check` before marking build-verified.
- **Next Aesthetic Surgery topic:** Neck Lift. Audit its existing lesson, route, search and source mapping before implementation.


## 2026-12-04 — Neck Lift Study Room lesson
- Audited the next primary-source chapter after Face Lift: Chapter 113, Neck Lift. Confirmed the dedicated topic and existing curriculum slot; no duplicate topic was created.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 113, pp. 1580–1601, including cervical layers, platysma, nerve anatomy, fat compartments, assessment, procedure selection, platysmaplasty, skin redraping and complications.
- Inspected the aligned Q&A Companion Chapter 113 and its applied questions and answer explanations. All PLASTQUEST Knowledge Check questions are newly written.
- Added `src/LearningEngine/neckLiftLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated separate Face Lift and Neck Lift Study Room routes, added Neck Lift to Medical Search and recorded internal source mapping. No Case Arena content was created.
- Learner-facing content and questions contain no book, author, chapter/page, curriculum or source-recall narration. Provenance remains internal.
- Lesson status is source-inspected; independent specialist clinical approval remains outstanding. Do not imply clinical approval or XP/mastery eligibility.
- Validate current HEAD with `npm install`, `npm run build` and `npm run worker:check` before marking build-verified.
- **Next Aesthetic Surgery topic:** Perioral Rejuvenation (Chapter 114). Audit existing lesson, route, search entry and source mapping before implementation.


## 2026-12-04 — Perioral Rejuvenation Study Room lesson
- Audited the repository before implementation: no dedicated Perioral Rejuvenation lesson file, Study Room route or Medical Search entry existed. Reused the existing curriculum topic without creating a duplicate.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 114, pp. 1602–1612, including perioral anatomy, examination, lip ageing, nasolabial and marionette folds, resurfacing, neuromodulators, fillers, grafting, commissure lift and subnasal lip lift.
- Inspected the aligned Q&A Companion Chapter 114, including applied assessment, treatment and complication explanations. PLASTQUEST Knowledge Check questions are newly written.
- Added `src/LearningEngine/perioralRejuvenationLesson.ts` with 20 structured teaching sections and 20 original five-option SBA Knowledge Check questions.
- Integrated the Study Room route, Medical Search entry and internal Source Crosswalk. No Case Arena content was created.
- Learner-facing content and questions contain no book, author, chapter/page, curriculum or source-recall narration. Provenance remains internal.
- Lesson status is source-inspected; independent specialist clinical approval remains outstanding. Do not imply clinical approval or XP/mastery eligibility.
- Validate current HEAD with `npm install`, `npm run build` and `npm run worker:check` before marking build-verified.
- **Next Aesthetic Surgery topic:** Genioplasty. Audit existing lesson, route, search entry and source mapping before implementation.


## 2026-12-04 — Genioplasty Study Room lesson

- Audited the existing Aesthetic Surgery curriculum entry and repository: the curriculum topic already existed, but no dedicated lesson, Study Room route or Medical Search entry was present. Reused the existing topic; no duplicate curriculum row or Case Arena case was created.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 117, pp. 1650–1662, and the aligned Q&A Companion, Chapter 117, pp. 1045–1051. UEMS ETR v2/2024 was mapped only to the broader aesthetic facial surgery scope; no separately named genioplasty competency is claimed.
- Added `src/LearningEngine/genioplastyLesson.ts` with 20 structured teaching sections and 20 original five-option single-best-answer Knowledge Check questions.
- Covered chin and lower-lip anatomy, mental foramen, skeletal and soft-tissue analysis, labiomental fold, occlusion, imaging, implant indications and approaches, implant position/fixation, osseous techniques, mental nerve protection, mentalis repair, complications and revision.
- Integrated the lesson into Study Room routing and Medical Search; added internal-only Source Crosswalk mapping. Source details remain hidden from learners.
- Applied the mandatory lesson-rendering and active-recall quality gate: no unsupported section kinds, no answer duplication in checkpoints, and explicit empty-list rendering checks.
- **Next Aesthetic Surgery topic:** Liposuction (Chapter 118). Audit the existing lesson, route, search entry and source mapping before implementation.


## 2026-12-04 — Liposuction Study Room lesson

- Audited the existing Aesthetic Surgery curriculum entry and repository. The curriculum topic existed, but no dedicated Liposuction lesson file, Study Room route or Medical Search registration was present. Reused the existing topic; no duplicate curriculum row or Case Arena case was created.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 118, pp. 1663–1676, and Jones & Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 118, pp. 1052–1061.
- Inspected UEMS PRAS ETR Version 2/2024, **Body Contouring, Liposuction and Fat Grafting**, pp. 25–26. Mapped the BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skills and technical scope without claiming a separately named standalone liposuction competency.
- Added `src/LearningEngine/liposuctionLesson.ts` with 20 structured teaching sections and 20 original five-option single-best-answer Knowledge Check questions.
- Covered fat layers and zones of adherence, cellulite and skin laxity, patient selection, examination, cannula physics, SAL, UAL, PAL, SAFE, laser-assisted techniques, wetting solutions, infiltration ratios, lidocaine/epinephrine safety, fluid management, operative sequence, regional contouring, compression, large-volume monitoring and LAST.
- Integrated the lesson into Study Room routing and Medical Search; added internal-only Source Crosswalk mapping. Source details remain hidden from learners.
- Applied the mandatory active-recall and empty-value rendering quality gate; checkpoint answers are not copied verbatim from the teaching text.
- **Next Aesthetic Surgery topic:** Brachioplasty (Chapter 119). Audit the existing lesson, route, search entry and source mapping before implementation.


## 2026-12-04 — Brachioplasty Study Room lesson and lesson-rendering quality gate

- Audited the existing Aesthetic Surgery curriculum and repository. Reused the existing Brachioplasty topic; no duplicate curriculum row, lesson or Case Arena case was present.
- Directly inspected Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 119, pp. 1677–1690; Jones & Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 119, pp. 1062–1070; and UEMS PRAS ETR Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.
- Added `src/LearningEngine/brachioplastyLesson.ts` with 20 structured teaching sections and 20 original five-option single-best-answer Knowledge Check questions.
- Covered upper-arm fascial anatomy, MABC nerve risk, deformity classification, contraindications, consent, liposuction, mini/standard/extended brachioplasty, skin-excision vectors, posterior/avulsion approaches, operative plane, postoperative care and complications.
- Integrated Study Room routing, Medical Search and internal-only Source Crosswalk. UEMS brachioplasty is mapped to its explicit ADVANCED technical skill listing.
- **Next Aesthetic Surgery topic:** Thigh Lift. Audit existing lesson, route, search entry and source mapping before implementation.

### Mandatory Study Room rendering and active-recall quality gate (applies to every existing and future lesson)

- Never render raw numeric placeholders such as `0`, `null`, `undefined`, empty array counts or empty metadata labels as visible section content. A missing optional value must be omitted or replaced with meaningful UI copy; do not print a zero merely because an optional field or list is empty.
- A section's Knowledge Checkpoint prompt, answer and explanation must serve distinct purposes. The revealed answer must not simply repeat the same sentence already shown in the section body or repeat the prompt verbatim. It should add a concise, clinically useful response or reasoning step.
- Reveal/Hide Answer must toggle visibility only; it must not create duplicate copies of the same answer in the checkpoint card.
- Before marking any lesson complete, inspect the rendered lesson from first section through Knowledge Check. Check every section boundary, optional field, list count, checkpoint reveal state, mobile layout and empty-state rendering.
- Audit existing lessons for the same defects and fix them; this is a repository-wide quality requirement, not a rule limited to the lesson currently being authored.
- Do not add source-recall phrasing or source names to learner-facing lesson text or questions. Keep source mapping internal.


## 2026-12-04 — Medial Thigh Lift source audit and implementation

- The authoritative Aesthetic Surgery sequence remains **Liposuction → Brachioplasty → Abdominoplasty → Medial thigh lift → Body contouring after massive weight loss**. The learner-facing topic remains exactly **Medial thigh lift**; do not create a duplicate “Thigh Lift” row.
- Directly inspected the uploaded Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 121, pp. 1711–1716; Q&A Companion, 2nd ed. (2023), Chapter 121, pp. 1082–1088; and UEMS European Training Requirements for PRAS, Version 2/2024, Body Contouring module, pp. 25–27.
- Added `src/LearningEngine/medialThighLiftLesson.ts`: 22 teaching sections, 20 original single-best-answer Knowledge Check questions and an oral challenge. The questions are newly written and do not reproduce the companion question wording.
- Registered the lesson exactly once in Study Room routing and Medical Search. Added the internal Source Crosswalk node and UEMS mapping; no Case Arena case or extra learner-facing topic was created.
- Corrected the existing Aesthetic lesson availability registry so Liposuction and Brachioplasty, as well as Medial thigh lift, are reported as interactive lessons rather than development placeholders.
- Restored the Aesthetic topic seed entries for Liposuction and Brachioplasty. Their pre-existing mapping blocks had not been attaching to curriculum nodes because these topics were absent from the seed list.
- UEMS explicitly lists **thigh lift** in the ADVANCED technical skills and procedures for body contouring. The same module also informs patient assessment, psychological suitability, risk-benefit analysis, consent, VTE prevention and management of secondary effects.
- Lesson status remains source-inspected, not clinically approved. Do not mark the lesson clinically reviewed or approved without the required human review.
- Mandatory quality gate remains binding: learner-facing prose and questions must not mention authors, books, chapters, sources or research process; checkpoint answers must add useful clinical reasoning rather than repeat the section text; answer reveal must not duplicate the answer; empty/null/zero placeholders must not appear; inspect the full lesson and mobile layout before marking complete.


## 2026-12-04 — Body contouring after massive weight loss source audit and implementation

- Continued the authoritative Aesthetic Surgery sequence after Medial thigh lift. The learner-facing title remains exactly **Body contouring after massive weight loss**; do not create a duplicate generic “Body contouring” or “Lower body lift” topic.
- Directly inspected the uploaded Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 122, pp. 1717–1733; Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 122, pp. 1090–1100; and UEMS European Training Requirements for PRAS, Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.
- Added `src/LearningEngine/massiveWeightLossBodyContouringLesson.ts`: 27 teaching sections, 20 original single-best-answer Knowledge Check questions and one integrated oral challenge. Questions are newly authored and do not reproduce companion question wording.
- Lesson coverage includes timing and weight stability, nutritional and psychological assessment, regional deformity mapping, staging, panniculectomy, fleur-de-lis abdominoplasty, belt lipectomy/lower body lift, back, lateral and medial thighs, breast, arms, face/neck, perioperative temperature/fluid management, VTE prevention, seroma, lymphocele and wound complications.
- Registered the lesson once in Study Room routing and once in Medical Search. Added the topic to the internal Source Crosswalk seed and mapped source pages and UEMS competencies. No Case Arena case or duplicate learner-facing topic was created.
- UEMS mapping distinguishes BASIC/INTERMEDIATE/ADVANCED knowledge and clinical skills from technical procedures: belt/body lift, buttock lift and thigh lift are listed as ADVANCED technical procedures; various abdominoplasty patterns and regional liposuction are INTERMEDIATE.
- Do not expose source names, chapter numbers, page numbers or source-recall wording in learner-facing lesson text/questions. Keep bibliographic metadata in the internal Source Crosswalk and lesson metadata only.
- Lesson status is source-inspected, not clinically approved. Do not mark it clinically reviewed or approved without human review.
- Mandatory quality gate remains binding: no empty/null/zero placeholders; five options and one valid answer index for each single-best-answer item; checkpoint prompts, expected answers and explanations must add distinct value; no duplicated reveal answer; inspect the entire lesson and mobile layout before marking complete.


## 2026-12-04 — Abdominoplasty (Chapter 120) added; Aesthetic sequence audit

- Restored the intended curriculum order: **Liposuction (118) → Brachioplasty (119) → Abdominoplasty (120) → Medial thigh lift (121) → Body contouring after massive weight loss (122) → Buttock augmentation (123)**. Do not reorder the visible Curriculum topics or create duplicate labels.
- Directly inspected Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 120, pp. 1691–1710; Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 120, pp. 1069–1073; and UEMS European Training Requirements for PRAS, Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.
- Added `src/LearningEngine/abdominoplastyLesson.ts` with 21 teaching sections, 20 original five-option single-best-answer Knowledge Check questions and one oral challenge. Learner-facing questions are newly authored and do not reproduce the Companion wording.
- Registered Abdominoplasty once in Study Room routing, once in Medical Search and as an interactive curriculum topic. Added the internal Source Crosswalk mapping and UEMS competency levels.
- Chapter 120 source-derived clinical coverage includes abdominal fat layers and perfusion, Huger zones, arcuate line, sensory nerves and umbilical supply, diver’s test, hernia/scar assessment, procedure selection, markings, flap elevation, rectus plication, progressive tension sutures, lipoabdominoplasty, variants, postoperative care and complications.
- Rechecked Chapter 122: its lesson file, Study Room route and Medical Search registration already exist. Its Curriculum interactive status is already in `directLessonTopics`; if the deployed UI still says “In development”, verify that the Worker is deploying the latest commit rather than adding a duplicate lesson.
- UEMS mapping: various abdominoplasty patterns and correction of lax abdominal musculature are INTERMEDIATE technical skills; modified abdominoplasty with unfavourable abdominal scarring is ADVANCED. Keep this distinction in the internal crosswalk and lesson competency metadata.
- Keep source names, chapter numbers, page numbers and source-recall wording out of learner-facing text. Bibliographic details remain internal.
- Status is source-inspected, not clinically approved. Mandatory quality gate: no empty/null/zero placeholders; exactly five options and one valid correct index per Knowledge Check; checkpoint answers and explanations add distinct value; no duplicated reveal answer; verify route, search index, crosswalk, mobile layout and CI before marking complete.


## 2026-12-04 — Buttock Augmentation (Chapter 123) added; Aesthetic curriculum order corrected

- Verified the Aesthetic sequence against the Essentials Part VII table of contents: Chapter 118 Liposuction → 119 Brachioplasty → 120 Abdominoplasty → 121 Medial Thigh Lift → 122 Body Contouring in the Massive-Weight-Loss Patient → 123 Buttock Augmentation → 124 Male Aesthetic Plastic Surgery → 125 Female Aesthetic Genital Plastic Surgery → 126 Gender Affirmation Surgery → 127 Noninvasive Body Contouring.
- Removed the ambiguous duplicate generic **Body contouring** curriculum label. The distinct source-backed topic is **Body contouring after massive weight loss** (Chapter 122); the separate later topic is **Noninvasive body contouring** (Chapter 127). Do not create a second generic Body Contouring lesson.
- Added `src/LearningEngine/buttockAugmentationLesson.ts` with 21 teaching sections, 20 original five-option single-best-answer Knowledge Check questions and one oral challenge.
- Directly inspected Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 123, pp. 1735–1745, and Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 123, pp. 1101–1108. UEMS 2024 Body Contouring, Liposuction and Fat Grafting, pp. 25–27, was checked for competency mapping.
- Integrated the lesson into Curriculum status, Study Room routing, Medical Search and the internal Source Crosswalk.
- Safety-critical coverage: pulmonary fat embolism, subcutaneous-only injection, continuous cannula-tip depth awareness, proposed deep intramuscular migration mechanism, patient selection, implant plane trade-offs, ptosis and post-weight-loss correction.
- UEMS distinction: buttock lift is listed as an ADVANCED technical procedure. Buttock augmentation is not separately assigned a technical skill level in the cited list; do not conflate the two.
- Keep source names, chapter/page references and source-recall wording out of learner-facing content. All Knowledge Check questions are newly authored.
- Status: source-inspected, not clinically approved. Mandatory quality gate: exactly five options and one valid correct index per question; no empty/null/zero placeholders; checkpoint and reveal explanations add distinct value; mobile review and CI required before completion.

## 2026-12-04 — Male Aesthetic Plastic Surgery (Chapter 124) added

- Directly inspected the complete Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 124, pp. 1747–1761.
- Inspected relevant Q&A Companion material covering male lower-lid blepharoplasty, hairline planning and expected postoperative shedding, male chest aesthetics and male rhinoplasty anatomy. The dedicated Gynecomastia chapter remains the deeper source for full gynecomastia assessment and grading; this lesson covers its male-aesthetic context without duplicating that full lesson.
- Checked UEMS European Training Requirements for PRAS, Version 2/2024, Aesthetic Surgery syllabus and competency tables, pp. 19–29. UEMS does not define a separate male-aesthetic procedural competency tier; map skills to the general facial rejuvenation, rhinoplasty, body-contouring and non-surgical rejuvenation domains.
- Added `src/LearningEngine/maleAestheticPlasticSurgeryLesson.ts` with 24 teaching sections, 20 original five-option single-best-answer Knowledge Check questions and one oral challenge.
- Integrated the lesson into Study Room routing, Curriculum availability, Medical Search and the internal Source Crosswalk.
- Source topics include male facelift and haematoma prevention, upper/lower blepharoplasty, male rhinoplasty anatomy and goals, hair transplantation, gynecomastia overview and male chest contour, abdominoplasty, liposuction and abdominal etching, male buttock augmentation, injectables, botulinum toxin, fillers, nonsurgical fat reduction and hair removal.
- Learner-facing content must not expose source titles, chapter/page references, source recall language or bibliographic metadata. Questions are newly authored and explanations must add clinical reasoning rather than repeat the answer.
- Status: source-inspected, not clinically approved. Mandatory quality gate: exactly five options and one valid correct index per Knowledge Check; no empty/null/zero placeholders; distinct checkpoint and reveal explanations; mobile review and all CI checks required before completion.

## 2026-12-04 — Study Room route regression fixed; source-continuity gate reaffirmed

- Fixed a malformed duplicate ternary that had been appended after the main page fallback in `src/App.tsx`. The Buttock Augmentation and Male Aesthetic Plastic Surgery route conditions now live only in the Study Room topic renderer, immediately before the pilot/framework fallback.
- Do not append lesson routes to the outer page-level conditional. Add them to the Study Room topic dispatch chain and verify each route exactly once.
- Add a route-integrity check to the release gate: every interactive lesson must have one import, one Study Room dispatch entry, one curriculum availability entry, one Medical Search entry, and one internal Source Crosswalk mapping; no duplicate or dangling ternary fragments.
- Reaffirm the source hierarchy before every new lesson: Essentials of Plastic Surgery, 3rd ed. is the primary teaching backbone and defines Study Room chapter order. Q&A Companion and Pearls of Wisdom are supporting recall/application sources, not replacements for the primary text. Plastic Surgery Case Review is for Case Arena, not Study Room ordering. UEMS 2024 is for competency and coverage mapping, not a substitute for chapter content.
- Before authoring the next lesson, inspect the exact next Essentials chapter in full, then inspect its corresponding Q&A Companion material and relevant Pearls/UEMS mapping. Use Case Review only if building a linked Case Arena case. Never infer chapter contents or page ranges from titles, memory, or prior lesson summaries.
- If a supporting source does not cover a topic, record that transparently; do not claim it was inspected. Keep source metadata internal and learner-facing explanations free of source-recall language.
- The next Study Room chapter after Chapter 124 is Chapter 125, Female Aesthetic Genital Plastic Surgery. The Essentials source is pp. 1762–1774; the Companion table of contents maps Chapter 125 to pp. 1118 onward. Inspect the actual text before writing the lesson.
- Status of this fix: code committed; CI verification pending at time of roadmap update.

## 2026-12-04 — Female Aesthetic Genital Plastic Surgery (Chapter 125) added

- Directly inspected the complete Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 125, pp. 1762–1773.
- Inspected the corresponding Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 125, pp. 1118–1125. Questions in PLASTQUEST are newly authored and are not copied.
- Inspected UEMS European Training Requirements for PRAS, Version 2/2024, Genitourinary Surgery module, pp. 81–82. UEMS addresses normal genital anatomy and variation, psychological and MDT principles, congenital/acquired genital defects and reconstruction. It does not define a separate elective female genital aesthetic surgery competency tier.
- Searched the Plastic Surgery Board Review: Pearls of Wisdom source for labiaplasty, female genital aesthetic surgery and monsplasty; no directly relevant chapter or question set was identified. A separate vaginoplasty search result concerned gender affirmation surgery and was not used for this lesson.
- Added `src/LearningEngine/femaleAestheticGenitalPlasticSurgeryLesson.ts` with 24 teaching sections, 20 original five-option single-best-answer Knowledge Check questions and one oral challenge.
- Integrated the lesson into Study Room routing, Curriculum availability, Medical Search and the internal Source Crosswalk.
- Core safety themes include respectful language and voluntary decision-making, chaperone use, labial arterial preservation, conservative clitoral hood reduction and dorsal clitoral nerve protection, avoidance of labia majora over-resection, bladder/rectal risk awareness, preservation of the pubic symphysis boundary during monsplasty, and counselling about hymenoplasty limitations.
- Learner-facing content must not expose source titles, chapter/page references, source-recall language or bibliographic metadata.
- Status: source-inspected, not clinically approved. Mandatory quality gate: exactly five options and one valid correct index per Knowledge Check; no empty/null/zero placeholders; checkpoint and reveal explanations add distinct value; mobile review and all CI checks required before completion.


## 2026-12-04 — Blepharoptosis (Chapter 111) source audit and lesson expansion

- Preserved the authoritative visible Aesthetic Surgery order: **Blepharoplasty → Blepharoptosis → Face Lift → Neck Lift**. Do not skip Blepharoptosis or jump to a later lesson while this topic remains in development.
- Confirmed that `blepharoptosisLesson.ts` already existed and was already imported and routed in Study Room. The learner-facing curriculum availability registry did not include `blepharoptosis`, which is why the topic displayed **In development** despite an existing lesson file and route. Do not confuse an existing route/file with a quality-complete interactive lesson.
- Directly inspected Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 111, pp. 1546–1559; Essentials Q&A Companion, 2nd ed. (2023), Chapter 111, pp. 980–987; and UEMS 2024 Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–20.
- Expanded `src/LearningEngine/blepharoptosisLesson.ts` from 18 to 24 teaching sections and from 20 to 26 original five-option Knowledge Check questions.
- Expanded coverage of congenital and acquired ptosis, levator dysgenesis and downgaze lagophthalmos, Marcus Gunn jaw-winking, pseudoptosis, lid-crease signs, ptosis grading, MRD1, palpebral fissure, levator excursion, Hering law, ocular-surface safety, anaesthesia, levator advancement, external levator resection, MMCR/Putterman, Fasanella–Servat, frontalis suspension, dynamic frontalis flaps and complications.
- Updated operative teaching to distinguish advancement from resection, preserve the tarsus in MMCR, and accurately describe the tissues involved in Fasanella–Servat. The commonly described levator-advancement planning estimate is presented as a guide, not a universal fixed rule.
- Added one integrated clinical-application case for involutional aponeurotic ptosis, without linking an unrelated Case Arena case.
- Added internal review record at `docs/content-reviews/BLEPHAROPTOSIS_REVIEW.md`. Source and review metadata remain internal; learner-facing questions and prose contain no textbook, chapter, author or curriculum recall.
- Automated inspection: 24 unique section IDs, 26 unique question IDs, five options and valid answer index for every MCQ. Latest corrected commit `fd102763ff68d827797ccb24b367cc6f8b1f9549` passed `npm install`, `npm run build`, and `npm run worker:check`. The missing separator that caused the intervening failures is fixed.
- Lesson status remains `inspected`, not clinically approved. **Keep Blepharoptosis In development until the latest CI run and rendered mobile/desktop lesson review pass.** Only then add it to the interactive availability registry. Do not award XP/mastery or claim independent clinical approval based solely on compilation or AI-assisted inspection.
- Next task remains Blepharoptosis quality completion. After it passes the publication gate, continue to Face Lift; do not jump over it.


### Blepharoptosis checkpoint visibility correction (2026-12-04)

- Inspected the actual `LessonRenderer` visibility predicate rather than assuming all authored checkpoints would render.
- Five checkpoints were hidden because their expected answers already appeared in the corresponding section text. Rewrote those answers so the reveal adds distinct clinical reasoning and passes the renderer's duplicate-content guard.
- Rechecked all 24 section checkpoints against the exact renderer rule: **0 hidden checkpoints**.
- Keep this as a required lesson QA step: calculate checkpoint visibility using the renderer's actual predicate before publishing any lesson; do not assume a checkpoint exists simply because it is present in the lesson data.

### Final manual UI acceptance still pending
- CI and automated lesson checks are now green. Do not mark Blepharoptosis Interactive until the deployed mobile and desktop Study Room views are checked for navigation, checkpoint reveal, Knowledge Check feedback, and completion/XP behaviour.


## 2026-12-04 — Knowledge Check explanation quality correction

- User QA identified a learner-facing defect in Blepharoplasty Knowledge Check: explanations repeated the correct answer and appended a generic sentence ("The choice must be justified...") without explaining the clinical reasoning.
- Audited all 20 questions in `src/LearningEngine/blepharoplastyLesson.ts`. All 20 explanations used this inadequate pattern, not only the pretarsal orbicularis question.
- Rewrote all 20 explanations to explain the relevant eyelid anatomy, examination finding, operative implication or functional risk. In particular, the pretarsal orbicularis explanation now explains its position over the tarsal plate, role in blink/closure, distinction from eyelid elevators, and the risk of excessive resection.
- Rechecked the 20 Knowledge Check items: 20 explanations present; 0 generic template explanations; 0 explanations that simply repeat the answer as the whole rationale.
- New global editorial gate for every PLASTQUEST Knowledge Check: an explanation must add the clinical "why" beyond the answer label. It should explain the decisive anatomy, mechanism, finding, investigation, treatment rationale or complication as relevant to that question. Never use generic filler such as "The choice must be justified..." and never repeat the answer as the explanation. If source material does not support a rationale, flag the gap for source review instead of inventing one.
- Before marking any lesson Interactive, audit every MCQ explanation against this rule, not just a sample. Keep answer text concise but clinically educational; do not use identical boilerplate explanations across unrelated questions.
- Blepharoplasty now requires a fresh CI run and a rendered Knowledge Check check after this content correction before release.


## 2026-12-04 — Aesthetic Knowledge Check explanation quality audit

- Extended the user-reported Blepharoplasty explanation defect into a quality screen of the current Aesthetic Surgery interactive lesson set: 160 questions across Blepharoplasty, Liposuction, Brachioplasty, Abdominoplasty, Medial Thigh Lift, Body Contouring after Massive Weight Loss, Buttock Augmentation and Male Aesthetic Plastic Surgery.
- Rewrote all 20 Blepharoplasty explanations and targeted weak/answer-echo explanations in the other lessons. Across the additional seven lessons, 24 explanations were expanded or corrected. The revised explanations add the clinical rationale rather than merely restating the correct option.
- Source passages were checked against Janis 3rd edition Chapters 118–121 and 123–124; Q&A Companion support was inspected for medial thigh lift and male lower-lid blepharoplasty. Janis remains the primary teaching source.
- Added the audit record at `docs/content-reviews/KNOWLEDGE_CHECK_EXPLANATION_AUDIT_2026-12-04.md`.
- The automated screen checks for missing explanations, very short explanations, answer-identical text and generic boilerplate. It is a screening heuristic, not proof of clinical correctness; final clinical review and learner-rendered inspection remain required.
- **Global publication gate:** audit every Knowledge Check explanation before a lesson becomes Interactive. It must explain why the answer is correct in clinical terms (anatomy, mechanism, assessment, treatment rationale, complication or safety consequence). Never repeat only the answer or use generic filler. If the approved sources do not support an explanation, flag the gap rather than inventing one.
- No availability status was changed. The seven edited lesson files plus the Blepharoplasty lesson need fresh CI and rendered app QA before release. Keep the established curriculum order and do not jump ahead.


## 2026-12-04 — Blepharoptosis Knowledge Check explanation re-audit

- Resumed at the correct curriculum position: Blepharoptosis, after Blepharoplasty and before Face Lift. No lesson was skipped and no availability status was changed.
- Re-audited the current Blepharoptosis lesson: 24 unique teaching sections, 26 unique Knowledge Check questions, all with five options and valid answer indices; all 24 active-recall checkpoints pass the current LessonRenderer duplicate-content visibility predicate.
- The explanation-quality screen identified two explanations that were too brief to teach the clinical rationale: deprivation amblyopia in a child with visual-axis obstruction, and the balance between eyelid elevation and corneal protection. Both explanations were expanded with the underlying mechanism and clinical consequence.
- Commit: `14b3a753e7535739032a6686f7fe5b6e88f4d98d`. CI run `47301256797` was queued at the time of this note.
- Blepharoptosis remains In development. It is not eligible for Interactive until the latest CI passes and deployed mobile/desktop visual QA confirms section navigation, all checkpoint reveals, MCQ feedback, progress completion and XP behaviour. The lesson's `sourceReviewStatus` remains `inspected`, so completion XP/mastery must remain gated.
- After all release gates pass, update its status to Interactive and proceed to Face Lift. Do not skip or reorder topics.


## 2026-12-04 — Blepharoptosis released; Face Lift next

- User clarified that deployed mobile/desktop visual acceptance will be performed by the user after all curriculum topics are complete. Do not block individual lesson publication on that later batch UI review.
- Blepharoptosis content audit: 24 unique sections, 26 unique five-option Knowledge Check questions, valid answer indices, and all 24 checkpoints pass the shared renderer's duplicate/disclosure visibility predicate. The two short explanations identified in the final re-audit were expanded with clinical rationale.
- Latest GitHub Actions Build check for commit `14b3a753e7535739032a6686f7fe5b6e88f4d98d`, run `47301256797`, completed successfully: `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Added `blepharoptosis` to the direct interactive lesson availability list in `src/App.tsx`; the existing Study Room import and route are retained. This makes the lesson available as Interactive rather than leaving it in development solely because of the missing availability entry.
- Batch mobile/desktop UI acceptance remains a final project-wide task, not a per-lesson blocker. Preserve the existing LessonRenderer regression fix for duplicate checkpoint reveals and empty-list zero rendering.
- **Next Study Room topic: Face Lift (Essentials Chapter 112).** Its lesson file and Study Room route already exist. Audit and complete that lesson next; do not skip ahead to Neck Lift.


## 2026-12-04 — Face Lift content review and release

- User confirmed that mobile/desktop UI acceptance will be performed once all topics are complete; it is no longer a per-lesson blocker.
- Face Lift (Essentials Chapter 112) source review completed against Janis 3rd ed. pp. 1561–1576 and Q&A Companion 2nd ed. pp. 989–999; UEMS 2024 pp. 19–20 retained as broad curriculum alignment only.
- Existing lesson contains 22 teaching sections and 20 unique Knowledge Check questions. All 20 explanations were expanded to provide clinical rationale rather than repeating the answer.
- Added Face Lift to direct interactive lesson availability and set source review status to reviewed.
- Technical release remains subject to build and worker CI. Next curriculum topic remains Neck Lift; do not skip it.


## 2026-12-04 — Neck Lift (Chapter 113) source review and content revision

- Continued in the established sequence after Face Lift; no curriculum topic was skipped. Neck Lift remains the next Aesthetic Surgery lesson.
- Reviewed Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 113 (pp. 1580–1601), and the corresponding Q&A Companion Chapter 113 (including answer material around pp. 1003–1007). UEMS 2024 is retained as broad curriculum alignment only; no unsupported named competency was added.
- Revised the lesson to 22 unique teaching sections and 22 unique five-option Knowledge Check questions. All question IDs and section IDs are unique; answer indices are within range.
- Added source-supported teaching on supraplatysmal fat as the principal target for routine neck liposuction, preservation of a 3–5 mm subcutaneous flap cushion, and anterior platysmal myotomy at the cricoid cartilage when persistent banding is being addressed. Clarified the distinction between platysma/cervical branch function and lower-lip depressor/marginal mandibular function.
- Expanded the Knowledge Check explanations to include anatomical and clinical rationale. Corrected the nerve-localisation question so its clinical finding matches the cervical branch of the facial nerve.
- sourceReviewStatus is now reviewed. The existing Study Room import and direct route for Neck Lift were confirmed; no duplicate topic entry was added.
- Technical release is pending the latest GitHub Actions build and worker checks. Do not mark Interactive until CI passes. The user's mobile/desktop visual acceptance remains a final project-wide task after all curriculum topics are complete.
- Preserve the LessonRenderer regression fixes: no section-end zero and no repeated Reveal Answer content.


## 2026-12-04 — Face Lift CI confirmation

- The latest Face Lift verification run `47302370962` completed successfully. `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Face Lift has completed its source/content review, is present in the direct Study Room availability list, and is eligible to remain Interactive. The next curriculum topic is Neck Lift (Chapter 113), currently under source/content review and awaiting its own latest CI result.


## 2026-12-04 — Neck Lift CI passed and lesson released

- Corrected the unsupported lesson section kind (`safety` → `text`) after inspecting the failed CI log.
- GitHub Actions run `47303840342` passed all required checks: `npm install`, `npm run build`, and `npm run worker:check`.
- Added `neck lift` to the direct Study Room availability list in `src/App.tsx`. Neck Lift is now eligible for the Interactive status; source review is marked reviewed.
- The next curriculum topic in the existing sequence is **Perioral Rejuvenation**. Do not skip it or move directly to Genioplasty.
- Final mobile/desktop visual acceptance remains a batch task after completion of the curriculum.


## 2026-12-04 — Perioral Rejuvenation (Chapter 114) source/content review

- Continued in sequence after Neck Lift. Reviewed Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 114, pp. 1602–1611, the Q&A Companion Chapter 114 (pp. 1012–1020), and UEMS 2024 pp. 19–20 for broad aesthetic facial rejuvenation curriculum alignment only. No unsupported UEMS perioral-specific competency was claimed.
- Audited and revised the existing lesson: 23 unique teaching sections and 22 unique five-option Knowledge Check questions, with valid answer indices and no duplicate question or section IDs.
- Added focused teaching on depressor septi nasi anatomy and dynamic action, and the distinction between subnasal and vermilion-border lip-lift selection and trade-offs.
- Rebuilt the Knowledge Check explanations to include anatomical, selection, or clinical rationale. Included source-supported detail on age-related lip changes, proportion and incisal display, resurfacing preparation/antiviral prophylaxis, conservative perioral toxin dosing and oral competence, inverted-cone nasolabial fold injection, commissure lift trade-offs, and lip-lift planning.
- Corrected/clarified the examination focus: assessment at rest and during speech/animation; upper/lower lip surface area ratio 2:3; incisal display 3–4 mm in women and 2–3 mm in men.
- sourceReviewStatus is reviewed. The Study Room component is already imported and routed; direct Interactive availability is pending CI success.
- Do not expose book names, chapter numbers, page references or source-attribution wording in learner-facing lesson text or question stems. Source mapping stays internal.
- Technical release is pending current GitHub Actions build and worker checks. Final mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Perioral Rejuvenation CI passed and lesson released

- Latest lesson code verification run `47304438217` passed: `npm install`, `npm run build`, and `npm run worker:check`.
- Added `perioral rejuvenation` to direct Study Room availability in `src/App.tsx`. Source review is marked reviewed and the lesson is eligible for Interactive status.
- The next curriculum topic remains **Genioplasty** in the established sequence. Do not skip or add duplicate topic entries.
- Final mobile/desktop visual acceptance remains a batch task after the curriculum is complete.


## 2026-12-04 — Perioral Rejuvenation direct availability CI confirmation

- The follow-up CI run `47304593617`, covering the `src/App.tsx` direct availability change, completed successfully. `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Perioral Rejuvenation is confirmed in the direct Study Room availability list and is eligible for Interactive status.
- Work now proceeds to the next existing roadmap topic, **Genioplasty (Chapter 117)**.


## 2026-12-04 — Genioplasty (Chapter 117) source/content review

- Began the next roadmap topic after Perioral Rejuvenation: Genioplasty. Reviewed Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 117, pp. 1650–1662; Q&A Companion Chapter 117, pp. 1045–1051; and UEMS 2024 Craniomaxillofacial and Orthognathic Surgery syllabus, pp. 68–75.
- Existing lesson has 23 unique teaching sections. Revised all 20 existing Knowledge Check explanations and added a 21st question on the minimum safe osteotomy distance below the mental foramen.
- Confirmed source-supported technical points: osteotomy 5–6 mm below mental foramen; mental nerve risk; 3D CT as gold standard for surgical planning; implant indication limited to mild isolated horizontal deficiency with a shallow labiomental fold; sliding genioplasty as standard horizontal-deficiency osteotomy; jumping genioplasty for horizontal deficiency with minor vertical excess; centralising osteotomy for horizontal asymmetry; 0.8–0.9:1 soft-tissue/bone movement ratio for osteotomy and alloplastic augmentation; and mentalis resuspension to prevent witch’s chin.
- Clarified that isolated genioplasty does not correct dental-arch malocclusion and that Angle class II/III cases require orthognathic assessment. UEMS specifically lists chin augmentation with alloplastic material at intermediate level and sliding genioplasty with fixation at advanced level.
- sourceReviewStatus is reviewed. Direct Study Room availability and release are pending CI; do not mark Interactive until all technical checks pass.
- Preserve final project-wide mobile/desktop visual acceptance for the end of curriculum completion.


## 2026-12-04 — Genioplasty CI passed and lesson released

- GitHub Actions run `47305011428` completed successfully: `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Added `genioplasty` to direct Study Room availability immediately after Perioral Rejuvenation in `src/App.tsx`. Genioplasty has completed source/content review and is now eligible for Interactive status.
- Preserve the established curriculum order. The next topic is the next unreleased item in the existing roadmap; do not infer a new chapter or add a duplicate entry. Final mobile/desktop visual acceptance remains reserved for project-wide end-stage QA.


## 2026-12-04 — Liposuction (Chapter 118) source and explanation audit

- Continued to the next existing Aesthetic Surgery topic, Liposuction. Inspected Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 118, pp. 1663–1676, and the aligned Q&A Companion Chapter 118, pp. 1051–1055. The available UEMS 2024 excerpts did not identify a separate liposuction-specific competency; no standalone UEMS tier is claimed in this mapping.
- Existing lesson and Study Room route/availability were already present. No duplicate topic or route was created.
- Audited 22 unique teaching sections and 20 unique five-option Knowledge Check questions; all answer indices are valid. Expanded 15 short explanations with clinical rationale covering fat-layer selection, buttock deep-fat caution, male iliac-crest adherence, skin laxity, UAL mechanisms and risks, wetting-solution ratios, infiltration endpoint, continuous UAL probe movement, large-volume monitoring and LAST treatment.
- `sourceReviewStatus` is now reviewed. Current lesson-code CI is pending; do not mark release verified until the latest workflow passes all checks.
- Preserve the existing learner-facing topic order and the global requirement that explanations teach the clinical rationale, not merely repeat the answer. Final mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Brachioplasty (Chapter 119) source/content review

- Began the next established topic after Liposuction: Brachioplasty. Reviewed Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 119, pp. 1677–1689; Q&A Companion Chapter 119, pp. 1062–1069; and UEMS 2024 Body Contouring, Liposuction and Fat Grafting module, pp. 25–27.
- Existing lesson contains 20 unique teaching sections. Added one distinct Knowledge Check question (21 total) on management of a transected MABC nerve and expanded 13 existing explanations with anatomical or clinical rationale.
- Reinforced MABC course with basilic vein and its fascial piercing point (~14 cm proximal to medial epicondyle), deep investing fascia as protective boundary, 0.5 cm residual subcutaneous fat, type-based deformity selection, opposite-vector excision, scar counselling, mini-brachioplasty selection, staged closure to limit oedema, seroma versus lymphocele management, and nerve-end handling to reduce neuroma.
- UEMS explicitly lists brachioplasty as an ADVANCED technical procedure; it does not assign a brachioplasty-specific knowledge tier. The lesson's wording should preserve this distinction and avoid attributing the entire module's knowledge objectives specifically to brachioplasty.
- sourceReviewStatus set to reviewed. Lesson-code CI is pending; do not mark release verified until the latest workflow passes.
- Final mobile/desktop visual acceptance remains a project-wide end-stage task.

- Editorial compliance pass: removed learner-facing UEMS/source-attribution wording from the professional-judgement section and question stem. Replaced it with a clinically useful psychological-suitability and realistic-expectations question; source-level mapping remains internal only.


## 2026-12-04 — Abdominoplasty (Chapter 120) source/content review

- Continued the established sequence after Brachioplasty. Reviewed Janis, Essentials of Plastic Surgery, 3rd ed., Chapter 120, pp. 1693–1709; Q&A Companion, 2nd ed., Chapter 120, pp. 1069–1081; UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting module, pp. 25–27.
- Existing lesson contains 21 unique teaching sections. Audited all 20 existing Knowledge Check items; expanded 18 explanations and added one distinct scenario question (21 total) on modified abdominoplasty in the presence of unfavourable abdominal scarring.
- Key source-grounded content reinforced: superficial versus deep fat vascularity; Huger zones and residual zone III perfusion; T7–T12 sensory anatomy; umbilical blood supply; procedure selection; subcostal scar risk; hernia examination and CT when uncertain; diver’s and pinch tests; striae counselling; umbilical stalk preservation; rectus plication material and xiphoid start; progressive tension sutures; selective undermining and lymphatic/perforator preservation; fleur-de-lis scar trade-off; postoperative flexion/early ambulation; seroma and VTE/PE response.
- UEMS 2024 lists various abdominoplasty patterns, correction of lax abdominal musculature, regional liposuction and dog-ear scar revision as INTERMEDIATE technical procedures; modified abdominoplasty with unfavourable abdominal scarring is ADVANCED. The general body-contouring module separately requires psychological suitability assessment, risk-benefit analysis, counselling/consent and explanation of secondary effects. No source attribution should appear in learner-facing content.
- `sourceReviewStatus` set to reviewed. Lesson CI is pending; do not mark final release verified until all technical checks pass.
- Final mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Medial Thigh Lift (Chapter 121) source/content review

- Continued from Abdominoplasty to the next existing Aesthetic Surgery topic, Medial Thigh Lift. Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 121, pp. 1711–1716; Q&A Companion, 2nd ed., Chapter 121, pp. 1082–1088; and UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting module, pp. 25–27.
- Existing lesson contains 22 unique teaching sections and 20 unique Knowledge Check questions. Audited the source mapping and learner-facing content; corrected source-attribution language and replaced the UEMS-level recall item with a clinically useful patient-selection and informed-consent scenario.
- Reinforced the key anatomy and operative principles: Colles’ fascia as the deep suspension shelf; femoral triangle boundaries and contents; preservation of proximal lymphatic-bearing soft tissue; deformity-vector-based selection; standing marking and pinch test; transverse versus vertical/combined patterns; limited undermining; SFS-to-Colles’ fixation; massive-weight-loss modification; skin avulsion; fascio-fascial suspension; great saphenous vein preservation; and VTE/lymphatic complication prevention.
- Learner-facing lesson and question stems must not name Janis, Q&A Companion, chapter/page numbers or UEMS. Source mapping remains in lesson metadata and `docs/content-reviews/MEDIAL_THIGH_LIFT_REVIEW.md`.
- `sourceReviewStatus` is now reviewed. Existing Study Room import, route and direct availability entry were confirmed in `src/App.tsx`; no duplicate topic or route was added.
- Latest lesson edits require fresh GitHub Actions verification. Do not treat the lesson as released until `npm install`, `npm run build` and `npm run worker:check` pass.
- Preserve the established LessonRenderer regression fixes: no section-end zero and no repeated Reveal Answer content. Mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Medial Thigh Lift CI passed and lesson released

- GitHub Actions run `47334798657` completed successfully. `npm install`, `npm run build` and `npm run worker:check` all passed.
- The lesson has 22 unique teaching sections and 20 unique five-option Knowledge Check questions. The source review is complete, question IDs and section IDs are unique, and the source-attribution question was replaced with a patient-selection and consent scenario.
- Existing Study Room route and direct Interactive availability were confirmed; no App.tsx routing change or duplicate topic was needed.
- Medial Thigh Lift is eligible for Interactive status. Final mobile/desktop visual acceptance remains a project-wide end-stage task.
- **Next Aesthetic Surgery topic: Body Contouring After Massive Weight Loss.** Inspect the existing lesson and its source mapping before editing; do not create a duplicate lesson.


## 2026-12-04 — Body Contouring After Massive Weight Loss (Chapter 122) source/content review

- Continued after Medial Thigh Lift to the next existing Aesthetic Surgery topic: Body Contouring After Massive Weight Loss. Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 122, pp. 1717–1733; Q&A Companion, 2nd ed., Chapter 122, pp. 1090–1100; and UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.
- Existing lesson contains 27 unique teaching sections and 20 existing unique Knowledge Check questions. Expanded the nutritional, lymphocele and VTE explanations and added a distinct preoperative nutritional-laboratory scenario (21 questions total).
- Reviewed and retained source-supported teaching on six-month weight stability, post-bariatric nutritional and metabolic optimisation, patient selection, psychological suitability, staging, trunk-first functional priorities, panniculectomy versus broader abdominal contouring, fleur-de-lis selection, belt lipectomy/lower body lift, lateral thigh adherence release, posterior tissue-plane preservation, regional back/breast/arm/thigh/face changes, perioperative warming/fluid monitoring, and VTE/seroma/lymphocele/wound complication management.
- UEMS mapping remains internal: general knowledge and clinical-skill tiers are not presented as chapter-specific claims; the technical procedure levels distinguish intermediate abdominoplasty patterns from advanced modified abdominoplasty in unfavourable scarring and advanced belt/body lift, buttock lift and thigh lift.
- No source names, chapter/page references or curriculum-attribution question stems are to appear in learner-facing content. Source mapping is recorded in `docs/content-reviews/BODY_CONTOURING_MASSIVE_WEIGHT_LOSS_REVIEW.md`.
- `sourceReviewStatus` is set to reviewed. Existing Study Room import, route and direct availability were confirmed in `src/App.tsx`; no duplicate topic was created.
- Latest lesson edits require fresh GitHub Actions verification. Do not mark the lesson released until `npm install`, `npm run build` and `npm run worker:check` all pass.
- Preserve the established LessonRenderer regression fixes and defer mobile/desktop visual acceptance to the final project-wide review.


## 2026-12-04 — Body Contouring After Massive Weight Loss CI passed and lesson released

- Latest GitHub Actions run `47335433606` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Final audit: 27 unique teaching sections and 21 unique five-option Knowledge Check questions, with valid answer indices and no duplicate IDs. Expanded short explanations so they provide clinical reasoning rather than repeating the answer.
- Added a source-grounded nutritional laboratory assessment question and strengthened explanations for post-bariatric deficiencies, lymphocele management, VTE prevention, lower-body-lift mechanics and perioperative safety.
- The lesson's source review is marked reviewed; Study Room route and direct Interactive availability were already present and were confirmed. No duplicate topic or route was created.
- Body Contouring After Massive Weight Loss is eligible for Interactive status.
- **Next Aesthetic Surgery topic: Buttock Augmentation.** Inspect its existing lesson and the exact source mapping before changing it. Preserve the established curriculum order and do not create a duplicate.
- Mobile/desktop visual acceptance remains reserved for the final project-wide review.


## 2026-12-04 — Buttock Augmentation (Chapter 123) source/content review

- Continued after Body Contouring After Massive Weight Loss to the next existing Aesthetic Surgery topic, Buttock Augmentation. Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 123, pp. 1735–1745; Q&A Companion, 2nd ed., Chapter 123, pp. 1101–1108; and UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.
- Existing lesson contains 21 unique teaching sections and 20 unique Knowledge Check questions. Expanded seven short explanations with anatomy, implant selection, postoperative pressure, excisional lifting, autoaugmentation and filler-related clinical rationale.
- Corrected the cannula specification to a single-hole cannula of at least 4.1 mm and removed learner-facing wording that referred to what “the source” advises.
- Reinforced the central safety rules: fat grafting must remain subcutaneous only; no subfascial or intramuscular injection; maintain continuous three-dimensional cannula-tip awareness; avoid downward angulation; inject only while moving; and explain pulmonary fat macroembolism and death during consent. No injected volume is presented as universally safe.
- Internal source review recorded in `docs/content-reviews/BUTTOCK_AUGMENTATION_REVIEW.md`. UEMS mapping distinguishes advanced buttock lift from buttock augmentation, which is not separately assigned a technical level in the cited list.
- `sourceReviewStatus` is set to reviewed. Verify existing Study Room route and direct availability before release; do not create duplicate entries.
- Latest lesson edits require fresh GitHub Actions verification. Do not mark the lesson released until `npm install`, `npm run build` and `npm run worker:check` pass.
- Preserve the project-wide final mobile/desktop visual acceptance gate.


## 2026-12-04 — Buttock Augmentation CI passed and lesson released

- GitHub Actions run `47335908335` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Final content audit: 21 unique teaching sections and 20 unique five-option Knowledge Check questions; all answer indices are valid and every explanation provides clinical rationale.
- Confirmed the corrected cannula specification (single-hole cannula at least 4.1 mm), subcutaneous-only fat placement, moving injection, avoidance of downward angulation and continuous cannula-tip awareness. No universal fat volume is presented as safe.
- Source review is complete and `sourceReviewStatus` is reviewed. Existing Study Room import, route and direct Interactive availability were confirmed; no duplicate route or topic was created.
- Buttock Augmentation is eligible for Interactive status.
- **Next Aesthetic Surgery topic: Male Aesthetic Plastic Surgery.** Inspect the existing lesson and source mapping before editing; preserve the established order and do not duplicate.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Male Aesthetic Plastic Surgery (Chapter 124) source/content review

- Continued after Buttock Augmentation to the next existing Aesthetic Surgery topic, Male Aesthetic Plastic Surgery. Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 124, pp. 1747–1761; Q&A Companion, 2nd ed., Chapter 124, pp. 1110–1117 and Chapter 55 (Gynecomastia), pp. 500–505; and UEMS ETR PRAS Version 2/2024 modules covering Aesthetic Surgery, Rhinoplasty/Otoplasty, Body Contouring/Liposuction/Fat Grafting and Non-Surgical Rejuvenation, pp. 19–29.
- Existing lesson contains 24 unique teaching sections and 20 unique Knowledge Check questions. Audited all questions for five options, valid answer indices, unique IDs and explanation quality; expanded the short clinical explanations.
- Removed learner-facing source references such as “the chapter says” and “according to the chapter.” Source titles, page mappings and UEMS crosswalk remain internal only.
- Corrected the Q&A source mapping to distinguish Chapter 124 (pp. 1110–1117) from the dedicated Gynecomastia Chapter 55 cross-reference (pp. 500–505).
- Reinforced male facelift haematoma prevention, male eyelid goals and lower-lid support sequence, male nasal proportions and psychological assessment, hairline planning and expected shedding/new-growth timing, gynecomastia assessment and tissue selection, male abdominal procedure selection, abdominal etching, male buttock contour and fat-graft distribution, injectables and the limits of nonsurgical visceral-fat treatment.
- UEMS does not define a separate male-aesthetic procedural competency tier. The lesson maps only to the relevant general aesthetic, rhinoplasty/otoplasty, body-contouring and non-surgical modules; it does not claim a male-specific UEMS competency.
- `sourceReviewStatus` is set to reviewed. Existing Study Room import, route and direct availability were confirmed in `src/App.tsx`; no duplicate topic or route was created.
- Latest lesson edits require fresh GitHub Actions verification. Do not mark the lesson released until `npm install`, `npm run build` and `npm run worker:check` all pass.
- Preserve the final project-wide mobile/desktop visual acceptance gate.


## 2026-12-04 — Male Aesthetic Plastic Surgery CI passed and lesson released

- GitHub Actions run `47336744326` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Final audit: 24 unique teaching sections and 20 unique five-option Knowledge Check questions, with valid answer indices and no duplicate IDs. All explanations provide clinical rationale.
- Learner-facing source-attribution wording was removed. Internal source mapping distinguishes Janis Chapter 124, Q&A Companion Chapter 124 and the dedicated Gynecomastia Q&A Chapter 55 cross-reference.
- Existing Study Room import, route and direct Interactive availability were confirmed; no duplicate route or topic was added. Source review is marked reviewed.
- Male Aesthetic Plastic Surgery is eligible for Interactive status.
- **Next Aesthetic Surgery topic: Female Aesthetic Genital Plastic Surgery.** Inspect the existing lesson and source mapping before editing; preserve the established order.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Female Aesthetic Genital Plastic Surgery (Chapter 125) source/content review

- Continued after Male Aesthetic Plastic Surgery to the next existing Aesthetic Surgery topic, Female Aesthetic Genital Plastic Surgery. Reviewed Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 125, pp. 1762–1774; Q&A Companion, 2nd ed., Chapter 125, pp. 1118–1125; and UEMS ETR PRAS Version 2/2024, Genitourinary Surgery module, pp. 80–82.
- Existing lesson contains 27 unique teaching sections and 20 unique five-option Knowledge Check questions. All answer indices are valid, IDs are unique and explanations have been expanded to provide clinical rationale.
- Removed learner-facing references to “the chapter” and “the source.” Source mapping remains internal.
- Reinforced external genital anatomy and vascular/sensory safety; sensitive consultation and motivation domains; labiaplasty technique trade-offs and preservation of tissue/vascularity; clitoral hood superficial dissection and dorsal nerve protection; labia majora over-resection risks; distinction between vaginoplasty and perineoplasty; rectal/bladder risks; limited evidence for nonsurgical vaginal tightening; hymenoplasty counselling; mons pubis suspension and clitoral-complex protection; and conservative multidisciplinary management of vaginismus.
- Corrected UEMS page mapping to pp. 80–82. UEMS provides general reconstructive genitourinary competencies, not a dedicated elective female genital aesthetic surgery tier.
- `sourceReviewStatus` is set to reviewed. Existing Study Room import, route and direct availability were confirmed in `src/App.tsx`; no duplicate topic or route was added.
- Latest lesson edits require fresh GitHub Actions verification. Do not mark the lesson released until `npm install`, `npm run build` and `npm run worker:check` all pass.
- Preserve the project-wide final mobile/desktop visual acceptance gate.


## 2026-12-04 — Female Aesthetic Genital Plastic Surgery CI passed and lesson released

- GitHub Actions run `47337262036` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Final audit: 27 unique teaching sections and 20 unique five-option Knowledge Check questions, with valid answer indices, unique IDs and explanations providing clinical rationale.
- Existing Study Room import, route and direct Interactive availability were confirmed. No duplicate topic or route was created.
- Source review is marked reviewed. UEMS mapping is corrected to pp. 80–82 and clearly distinguishes general reconstructive genitourinary competencies from elective female genital aesthetic surgery.
- Female Aesthetic Genital Plastic Surgery is eligible for Interactive status.
- **Next Aesthetic Surgery topic: Gender Affirmation Surgery.** Inspect the existing lesson and source mapping before editing; preserve the established order.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.


## 2026-12-04 — Gender Affirmation Surgery (Chapter 126) implementation and session handoff

- Resumed from the roadmap's explicit next-topic instruction after Female Aesthetic Genital Plastic Surgery (Chapter 125). Confirmed the Study Room topic already existed in the curriculum tree but had no lesson file/renderer integration; did not create a duplicate topic.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 126, pp. 1775–1796; Q&A Companion, 2nd ed., Chapter 126, pp. 1126–1137; and UEMS ETR PRAS Version 2/2024, Genitourinary Surgery — Gender Reassignment Surgery, pp. 82–83.
- Created `src/LearningEngine/genderAffirmationSurgeryLesson.ts` with 23 unique teaching sections and 20 original five-option Knowledge Check questions. All question IDs are unique, all five options parse, all answer indices are valid and all explanations pass the minimum-length check.
- Coverage includes multidisciplinary assessment, informed consent, hormone therapy, facial gender analysis and imaging, forehead/facial feminisation, hairline, facial masculinisation, thyroid cartilage reduction, transfeminine breast augmentation, transmasculine chest surgery, metoidioplasty, phalloplasty, flap choices, urethral reconstruction, complications, transfeminine genital reconstruction and dilation.
- UEMS competency mapping is internal only. BASIC, INTERMEDIATE and ADVANCED knowledge, clinical skill and technical procedure domains are mapped to pp. 82–83.
- Editorial safeguard: Janis/Q&A contain older WPATH SOC 7-era descriptions. The learner-facing lesson does not reproduce historic letter-count or fixed waiting-period requirements as universal current rules; it directs clinicians to current local/national guidance and multidisciplinary pathways.
- Removed learner-facing source/curriculum attribution and replaced the UEMS recall question with a clinically relevant operative-readiness question.
- Integrated the new lesson into `src/App.tsx`: import, direct availability and Study Room renderer route. Confirmed the existing curriculum topic is reused.
- Internal review: `docs/content-reviews/GENDER_AFFIRMATION_SURGERY_REVIEW.md`.
- **Current release state:** released after all three CI gates passed.
- **Next action:** verify the latest GitHub Actions run; if green, update the internal review and roadmap to released. If red, inspect logs, fix and rerun.
- **Next topic:** confirm Chapter 127 and existing topic mapping from Janis before proceeding.
- The permanent continuation and chat handoff protocol in Section 0.2 must be followed at every new chat and session end. Visual QA remains a project-wide final-stage task.


## 2026-12-04 — Gender Affirmation Surgery CI passed and lesson released

- First CI attempt `47338637405` correctly caught unsupported section kinds (`technique`, `decision-framework`, `follow-up`). Replaced them with supported `clinical-application` kinds; no workaround or schema change was made.
- Latest GitHub Actions run `47338972866` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Final content audit: 23 unique teaching sections and 20 unique five-option Knowledge Check questions; all answer indices valid, no duplicate IDs, all explanations pass the quality-length check.
- Existing curriculum topic was reused. Study Room import, direct availability and renderer route are integrated in `src/App.tsx`.
- Internal review `docs/content-reviews/GENDER_AFFIRMATION_SURGERY_REVIEW.md` updated to CI-passed status.
- Gender Affirmation Surgery is eligible for Interactive release.
- **Next topic confirmed from Janis:** Chapter 127, **Noninvasive Body Contouring**, pp. 1797–1804. Confirm the Q&A Companion mapping and existing topic/route before starting.
- The permanent continuation protocol in Section 0.2 is active. The roadmap now records the last released topic, current/next work, source workflow, CI gates, file paths and chat-resume instructions.


## 2026-12-04 — Noninvasive Body Contouring (Chapter 127) source review and implementation

- Confirmed Chapter 127 is the next Aesthetic Surgery topic after Gender Affirmation Surgery (Chapter 126). The existing Aesthetic curriculum registry already contains the topic; no duplicate node was created. The repository had no separate lesson file for it.
- Inspected Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 127, pp. 1797–1803; Q&A Companion, 2nd ed., Chapter 127, pp. 1138–1143; and UEMS ETR PRAS Version 2/2024, Technology — Energy-Based Devices, p. 147.
- Searched *Pearls of Wisdom* for direct cryolipolysis/HIFU/LLLT/noninvasive body-contouring coverage; no directly matching chapter content was identified. *Plastic Surgery Case Review: Oral Board Study Guide* remains a Case Arena source and was not used to reorder or expand the Study Room chapter.
- Created `src/LearningEngine/noninvasiveBodyContouringLesson.ts` with 20 teaching sections and 20 original five-option Knowledge Check questions. Coverage includes patient selection, assessment, consent, cryolipolysis, HIFU, LLLT, modality comparison, contraindications, common effects, PAH diagnosis and delayed surgical management, and follow-up.
- Added the lesson import, direct availability and Study Room renderer route in `src/App.tsx`; reused the existing curriculum topic. Added Janis/Q&A/UEMS mapping and competency notes to `src/data/sourceCrosswalk.ts`.
- Added internal review at `docs/content-reviews/NONINVASIVE_BODY_CONTOURING_REVIEW.md`. Learner-facing lesson/questions do not name sources, chapters, pages or curriculum labels.
- Initial CI attempts caught TypeScript issues in Knowledge Check argument types and a duplicate `version` property. Corrected the data structure and separated every answer from its clinical rationale; the final MCQ bank has 20 valid five-option questions. Section-level answer reveals were omitted where they would duplicate the visible teaching; the end-of-lesson Knowledge Check remains the active recall assessment.
- **CI passed:** GitHub Actions run `47340763200` on commit `cafba1655a981aaf2ab54f0bc098751b16b950b6` completed successfully. `npm install`, `npm run build` and `npm run worker:check` all passed.
- Preserve the project-wide final mobile/desktop visual acceptance gate and LessonRenderer regression requirements (no stray section-end zero, no repeated Reveal Answer, and no duplicated checkpoint answer).
- **Next action:** verify run `47340340594`; if successful, update the internal review and roadmap to released. If not, inspect logs and repair before release.
- **Study Room sequence after Chapter 127:** Chapter 127 is the final chapter in Janis, 3rd edition; there is no Chapter 128. Before further Aesthetic content work, audit the remaining 'Aesthetic complications' curriculum node as a cross-cutting topic, not a textbook chapter, and only proceed if the five-source mapping supports it.


## 2026-12-04 — Aesthetic Complications curriculum audit

- Audited the remaining Aesthetic complications topic against Janis Essentials, Q&A Companion, Pearls of Wisdom, UEMS 2024 and the Case Review source boundary.
- Janis Chapter 15 (pp. 194–211) is a general plastic-surgery complication-prevention chapter and is already represented under Foundations → Complication prevention. Procedure-specific complications are distributed through the relevant Aesthetic chapters (including brow lift, blepharoptosis, abdominoplasty, massive-weight-loss body contouring, buttock augmentation, gender affirmation and noninvasive body contouring).
- Q&A Companion Chapter 15 (pp. 135–150) reinforces general prevention and perioperative safety; aesthetic complication decision-making is also embedded in procedure-specific Q&A chapters.
- UEMS 2024 p. 28 explicitly includes complications of non-surgical aesthetic techniques (including botulinum toxin overuse, chemical-peel scarring and laser-related complications) within the relevant aesthetic/non-surgical syllabus, not as a separate global Aesthetic Complications module.
- Pearls of Wisdom reinforces postoperative complications within its procedure-based Aesthetic chapters. Plastic Surgery Case Review: Oral Board Study Guide remains Case Arena-only.
- **Decision:** no standalone Aesthetic Complications Study Room lesson. Removed the unused Aesthetic complications topic from src/data/sourceCrosswalk.ts topicSeed. Existing procedure-specific lessons retain their complications; general prevention remains in Foundations. No App route/import or duplicate lesson was created.
- Internal audit: docs/content-reviews/AESTHETIC_COMPLICATIONS_CURRICULUM_AUDIT.md.
- **Part VII — Aesthetic Surgery:** complete through Chapter 127, the final chapter in Janis, 3rd edition. There is no Chapter 128.
- **Next action:** global Study Room coverage audit against all seven Janis parts and the existing lesson registry. Identify actual missing textbook chapters/topics before selecting the next work item. Do not create a new chapter or promote a cross-cutting label into the chapter sequence.


## 2026-12-04 — Trauma & Emergency pathway audit (pre-global coverage audit)

- Per user instruction, paused the global Study Room coverage audit and audited the 12 visible Trauma & Emergency topics first.
- Confirmed the App world contains 12 topics, while `src/data/sourceCrosswalk.ts` currently seeds 18 Trauma topics. The extra entries are `ABCDE primary survey`, `Soft-tissue injuries`, `Tendon and nerve injuries`, and four burn-specific entries. These should not be separate top-level items in the 12-topic pathway; burn topics remain in the dedicated Burns pathway.
- UEMS 2024 Lower Limb syllabus pp. 110–112 directly supports ATLS resuscitation, open-fracture assessment/classification, antibiotics/debridement, orthoplastic MDT care, crush/degloving, vascular and compartment assessment, fracture stabilisation, reconstruction, and salvage/amputation decisions.
- Existing coverage: Compartment Syndrome has a dedicated reviewed lesson and direct Study Room integration. Facial Soft-Tissue Trauma has a pilot and lesson scaffold but remains only source-inspected and pending independent specialist approval. Nasal Trauma has a lesson file, direct availability and a matching renderer branch as a separate Head & Neck topic; the combined Trauma-world label 'Nasal and ear trauma' remains in development until ear-trauma coverage is added. Upper-extremity vascular disorders is a separate Hand & Upper Extremity lesson and is not equivalent to an acute vascular-trauma lesson.
- No dedicated lesson was found for Initial assessment and resuscitation, general extremity soft-tissue trauma, Open fractures/orthoplastic care, Mangled extremity/salvage, acute vascular injury, combined Nasal and ear trauma, Eyelid and ocular emergencies, integrated Hand trauma, Crush and degloving, or Tetanus/rabies considerations.
- Janis Chapter 34 (pp. 430–443) supports facial soft-tissue wounds, ATLS prioritisation, tetanus status and bite wounds; Chapter 91 (pp. 1260–1271) supports compartment syndrome; Chapter 100 (pp. 1389–1414) supports upper-limb vascular assessment and trauma. Q&A Companion mappings inspected for Chapters 34, 91 and 100. Rabies is directly mentioned in Janis Chapters 34 and 95; Pearls contains older detailed schedules that must not be copied as current protocols. Teach exposure triage and refer dosing/schedule decisions to current local public-health guidance.
- Internal audit: `docs/content-reviews/TRAUMA_EMERGENCY_CURRICULUM_AUDIT.md`.
- **No lesson files, App routes, topic records or release states were changed in this audit commit.** This preserves the current implementation while the scope and aliases are resolved.
- **Next action:** normalize Trauma registry to the 12 visible topics with cross-domain aliases (without duplicate lessons), fix Nasal Trauma's false-positive availability/renderer route, then audit/review Facial Soft-Tissue Trauma and build the missing lessons in the documented order. Keep Compartment Syndrome and quality-audit it rather than recreating it.
- **Global Study Room coverage audit remains paused** until Trauma & Emergency is complete.

- **Rabies source update:** targeted Janis search confirmed rabies assessment in Chapters 34 and 95. The initial audit wording that rabies support was unverified has been corrected. Pearls' detailed regimen is historical and will not be reproduced as current dosing advice.

- **Nasal route verification correction:** inspected the complete Study Room conditional renderer and confirmed `nasal trauma` already has a dedicated `LessonRenderer` branch. The issue is scope mismatch only: the Trauma-world label is the combined `Nasal and ear trauma`, which is not the standalone nasal lesson and has no combined ear coverage. The internal audit and status wording have been corrected; no renderer fix is needed for standalone Nasal Trauma.

- **Registry normalization completed:** `src/data/sourceCrosswalk.ts` now lists exactly the 12 visible Trauma & Emergency topics, removing duplicate ABCDE/soft-tissue/tendon-nerve subtopic entries and burn subtopics already represented in the Burns pathway. Facial Soft-Tissue Trauma mapping is mirrored to the Trauma cross-link and existing Head & Neck node without duplicating lesson content. Commit `0fa7bddfc3ee1561128702c90a03143d09b5a09b`; CI pending.


## 2026-12-04 — Trauma & Emergency implementation progress

- Trauma & Emergency registry normalized to exactly the 12 visible topics; all prior CI checks for the registry and documentation changes passed.
- **Initial assessment and resuscitation** lesson created and connected to Study Room. It contains 10 teaching sections and 10 original clinical Knowledge Check questions. Content covers team preparation, ABCDE, haemorrhage control, primary-survey adjuncts, reassessment, secondary survey, plastic-surgery assessment and handover.
- Source mapping added: Janis Essentials Chapter 34 and Q&A Companion Chapter 34 for ATLS-first facial trauma assessment; UEMS 2024 Craniomaxillofacial trauma pp. 72–73 and Lower Limb initial assessment pp. 110–111.
- Lesson state: `inspected` (not yet clinically reviewed/approved). Do not treat as fully released until independent clinical review and subsequent CI confirmation.
- CI run `47344741065` passed `npm install`, `npm run build` and `npm run worker:check` for the lesson file commit.
- Files changed: `src/LearningEngine/initialAssessmentResuscitationLesson.ts`, `src/App.tsx`, `src/data/sourceCrosswalk.ts`, `docs/content-reviews/TRAUMA_EMERGENCY_CURRICULUM_AUDIT.md`.
- **Next exact step:** author **Soft-tissue trauma** as a general extremity/soft-tissue injury lesson. Keep facial wound repair in Facial Soft-Tissue Trauma and open-fracture debridement/orthoplastic protocols in Open Fractures and Orthoplastic Care. Then add its import, Study Room route, source mapping, internal review and CI verification.
- Global Study Room Coverage Audit remains paused until the 12-topic Trauma & Emergency pathway has been completed and verified.


## 2026-12-04 — Soft-tissue trauma lesson implementation

- Created `src/LearningEngine/softTissueTraumaLesson.ts` (9 teaching sections; 10 original Knowledge Check questions).
- Connected the lesson in `src/App.tsx` with a direct availability entry and dedicated `LessonRenderer` route.
- Added verified mapping in `src/data/sourceCrosswalk.ts`.
- Sources: Janis Essentials Chapter 2 (pp. 12–19) and Chapter 17 (pp. 225–228); Q&A Companion Chapter 2 (pp. 17–19) and Chapter 17 (pp. 158–165); UEMS 2024 Lower Limb (pp. 110–112).
- Scope: acute extremity soft-tissue wounds, focused examination, tissue viability, irrigation, foreign-body removal, debridement, closure choice, temporary dressing and follow-up. Facial wounds, open-fracture orthoplastic care and detailed crush/degloving patterns remain in their dedicated topics.
- Source status: `inspected`, not yet independently clinically approved.
- CI runs for the lesson, App route, metadata and crosswalk commits are pending at handoff; verify all three gates before marking any lesson interactive/released.
- **Next exact step:** Open fractures and orthoplastic care. Inspect the relevant source sections first, define boundaries against this general soft-tissue lesson, then create and integrate the next lesson.
- Global Study Room Coverage Audit remains paused until the Trauma & Emergency pathway is completed.


## 2026-12-04 — Open fractures and orthoplastic care lesson implemented

- Created `src/LearningEngine/openFracturesOrthoplasticCareLesson.ts` with 10 teaching sections and 12 original single-best-answer Knowledge Check questions.
- Added Study Room import, availability and dedicated `LessonRenderer` route in `src/App.tsx`.
- Added source mapping and UEMS competency metadata to the Trauma `Open fractures and orthoplastic care` node in `src/data/sourceCrosswalk.ts`.
- Verified sources: Janis Essentials Chapter 67 (pp. 902–916); Q&A Companion Chapter 67 (pp. 592–597); UEMS 2024 Lower Limb (pp. 110–114).
- Scope includes open-fracture priorities, Gustilo-Anderson classification, antibiotics, operative debridement, fixation, flap/graft coverage, orthoplastic planning, fix-and-flap timing, complications and rehabilitation.
- Clinical safeguards: classification is provisional until operative assessment; antibiotic regimens follow local protocols; the operative sequence is individualised for vascular compromise and physiology; early coverage is targeted within the first week when safe; NPWT is temporary only.
- Boundaries: whole-patient ABCDE remains in Initial Assessment; general wound assessment remains in Soft-Tissue Trauma; crush/degloving and compartment syndrome retain their own topics; detailed amputation/salvage decisions remain in Mangled Extremity.
- Internal review: `docs/content-reviews/OPEN_FRACTURES_ORTHOPLASTIC_CARE_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `717f7f3365cda1cced75e1c4355d827266b65b90`; App integration `0050e7b187c5b4056c7a3c300ecb97b6019c46cc`; crosswalk `2ddbb5a46c9b3d89016a1c8e44357e0d9a79e488`.
- CI for all code changes is pending verification; do not claim release until `npm install`, `npm run build` and `npm run worker:check` all pass.
- **Next exact step:** verify CI for the open-fracture lesson, App integration and crosswalk. Then continue to Trauma topic 4, **Mangled extremity and salvage decisions**, after inspecting its source mapping and defining a decision-making scope distinct from open-fracture operative management.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


### CI correction — Open fractures lesson

- Initial build runs for the Open Fractures lesson and App route failed at TypeScript parsing because apostrophes in two learner-facing strings were not escaped.
- Corrected the lesson source in commit `17249048e0bcea193efec5a61c5d03dbd8f6c060`.
- Verification run `47347116269` is in progress. The previous failed runs `47346890172` and `47346914438` are superseded; do not count them as successful release checks.
- Recheck `npm install`, `npm run build`, and `npm run worker:check` before marking this lesson verified. The lesson remains source-inspected and not clinically approved.


## 2026-12-04 — Open fractures CI verified; Mangled extremity lesson implemented

### Open fractures and orthoplastic care — CI correction completed

- The TypeScript section-kind mismatch was fixed by changing the oral framework section to the supported `clinical-application` kind.
- Final verification run `47347440807` passed all three required gates: `npm install`, `npm run build`, and `npm run worker:check`.
- The earlier failed runs are superseded by this passing run. The lesson remains source-inspected and awaits independent clinical/editorial approval.

### Mangled extremity and salvage decisions — lesson added

- Created `src/LearningEngine/mangledExtremitySalvageLesson.ts` with 10 teaching sections and 10 original single-best-answer Knowledge Check questions.
- Added direct Study Room availability and dedicated renderer route in `src/App.tsx`.
- Added source mapping and UEMS competencies to the Trauma registry node in `src/data/sourceCrosswalk.ts`.
- Sources inspected: Janis Essentials Chapter 67 (pp. 915–916); Q&A Companion Chapter 67 (pp. 592–597); UEMS 2024 Lower Limb (pp. 110–118).
- Scope: structured assessment, MESS domains and limitations, salvage/amputation factors, neurological injury, functional comparison, shared MDT decisions, amputation level, spare-parts reconstruction and secondary amputation.
- Clinical safeguards: MESS is not an automatic amputation rule; an initially insensate foot alone is not an absolute indication; salvage and amputation are compared without claiming either is universally superior; factors are interpreted in context rather than as a rigid checklist.
- Boundaries: open-fracture operative management remains in the prior lesson; acute vascular repair, compartment syndrome and crush/degloving retain their dedicated topics.
- Internal review: `docs/content-reviews/MANGLED_EXTREMITY_SALVAGE_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `652e56a22d3b0eb097e57c961ec5a8b9a55ec05e`; App integration `6d4d5c8daa2255bf6e27a2582316ed5383e7844d`; crosswalk `549a0e094f5a2b9a17d652a73b8fd4edca9b4d36`.
- **Next exact step:** verify CI for the Mangled Extremity lesson, App integration and crosswalk. Then proceed to Trauma topic 5, **Vascular injury**, after source inspection and scope definition.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Vascular injury lesson implemented

- Verified the prior Mangled Extremity lesson, App integration and crosswalk CI runs: `47347761706`, `47347783920`, `47347820830`, `47347882965` and `47347892952` completed successfully; each required code run passed `npm install`, `npm run build` and `npm run worker:check`.
- Created `src/LearningEngine/vascularInjuryLesson.ts` with 10 teaching sections, 10 original single-best-answer Knowledge Check questions and an oral challenge.
- Added direct Study Room availability and a dedicated renderer branch in `src/App.tsx`.
- Added source mapping and UEMS competencies for Trauma topic 5 in `src/data/sourceCrosswalk.ts`.
- Sources inspected: Janis Essentials Chapter 100 (pp. 1390–1393); Q&A Companion Chapter 100 (pp. 874–879); UEMS 2024 Lower Limb (pp. 110–114), Hand Surgery and Microsurgery (pp. 84–95, 121–123), and critical conditions (pp. 151–152).
- Scope: acute traumatic arterial injury, hard/soft signs, vascular examination, haemorrhage control, imaging, primary repair/grafting, orthoplastic sequencing, reperfusion injury, compartment syndrome and surveillance.
- Duplication correction: removed traumatic injury/repair/paediatric pulseless-hand sections and matching questions from the broader `upperExtremityVascularLesson.ts`. That lesson remains focused on non-traumatic upper-extremity vascular disorders. Replantation remains a separate pathway.
- Internal review: `docs/content-reviews/VASCULAR_INJURY_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `35d3f72cdc4967c2e38e42aaea3dff4fd5df8568`; App `86ba2a6068331810fa78549acb1ce7a36106f416`; upper-extremity vascular scope separation `7367a4fe1e815a31fbac7f223fb8643dc6ac12bb`; crosswalk `991247276f8d8daeb207d1fea644491265a5f4b9`; review `ac60bef29a7a36f3fed2198f675aaad726b025d3`.
- **Next exact step:** verify CI for the vascular lesson, App integration, upper-extremity vascular separation and crosswalk. Then proceed to Trauma topic 6, **Facial soft-tissue trauma**, beginning with an audit of the existing lesson and pilot approval state; do not duplicate its content.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Facial soft-tissue audit complete; Nasal and ear trauma integrated

- Vascular Injury final code verification run `47348846420` passed all three gates: `npm install`, `npm run build`, and `npm run worker:check`.
- Facial soft-tissue source-attribution correction run `47349068763` passed all three gates. The lesson remains source-inspected and awaiting independent specialist approval.
- Audited the existing `facialSoftTissueTraumaLesson.ts`: 12 teaching sections, 15 original Knowledge Check questions, and a registered interactive pilot component. No duplicate lesson was created. Removed its one learner-facing source attribution and clarified that detailed septal/auricular haematoma management belongs in the dedicated Nasal and ear trauma module.
- Extended the existing `nasalTraumaLesson.ts` rather than creating a second lesson. It now covers the combined visible Trauma topic **Nasal and ear trauma**, with two new auricular trauma sections and five original Knowledge Check questions. Existing nasal fracture pathway and questions are retained.
- Sources inspected: Janis Essentials Chapter 35 (pp. 455–456) and Chapter 34 (pp. 438–440); Q&A Companion Chapter 35 (pp. 317–318) and Chapter 43 (pp. 395–396); UEMS 2024 Craniomaxillofacial trauma (pp. 71–73).
- Added the `Nasal and ear trauma` Study Room alias/renderer route in `src/App.tsx` and source mapping in `src/data/sourceCrosswalk.ts`.
- Internal review: `docs/content-reviews/NASAL_AND_EAR_TRAUMA_REVIEW.md`; Trauma audit updated in `docs/content-reviews/TRAUMA_EMERGENCY_CURRICULUM_AUDIT.md`.
- Duplication boundaries: Facial soft-tissue trauma keeps general facial wound care and recognition; Nasal and ear trauma owns nasal fracture/septal haematoma and specific auricular haematoma, canal injury, cartilage viability and traumatic ear amputation. Later Eyelid and ocular emergencies should go deeper into globe-threatening injury and complex eyelid structures.
- Source status remains `inspected`, not independently clinically approved.
- Commits: nasal/ear lesson `9dfbabbff3a16b1a1df88cce878b73fd26fb6d2f`; App `4192e63a71d7079b8015fec89d13e0ec9634e80f`; crosswalk `d8d79b0bd071edc3db337f6ea31d56e30cf59f18`; FST boundary `70647fd2f26f263969fffb456414e3a581ba0876`; internal review `61c408349776e0ee7faa2bf4ead07ed7dc5f5146`.
- **Next exact step:** verify CI for the Nasal and ear lesson, App route, crosswalk and Facial Soft-Tissue overlap clarification. Then proceed to Trauma topic 8, **Eyelid and ocular emergencies**, by auditing existing eyelid/ocular content before authoring. Do not duplicate routine eyelid reconstruction or the basic recognition already present in Facial Soft-Tissue Trauma.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Eyelid and ocular emergencies lesson implemented

- Verified Nasal and ear trauma code runs `47349411033`, `47349453724`, `47349498478`, `47349546454`, and `47349729769`; each completed successfully with `npm install`, `npm run build`, and `npm run worker:check`.
- Audited existing facial trauma, facial soft-tissue trauma, eyelid reconstruction, blepharoplasty and blepharoptosis lessons. Existing lessons cover initial ocular screening, general facial wound care, reconstructive eyelid surgery and postoperative retrobulbar haematoma, but no dedicated acute ocular emergency pathway existed.
- Created `src/LearningEngine/eyelidOcularEmergenciesLesson.ts` with 10 teaching sections, 11 original Knowledge Check questions and an oral challenge.
- Integrated the lesson into Trauma & Emergency availability and Study Room routing in `src/App.tsx`; added UEMS/source mapping in `src/data/sourceCrosswalk.ts`.
- Scope: safe ocular examination, suspected open globe, orbital compartment syndrome/retrobulbar haematoma, chemical injury, anterior and posterior segment trauma, hyphema, traumatic optic neuropathy, retinal arterial occlusion and complex eyelid injury recognition/referral.
- Duplication boundaries: Facial trauma remains initial screening/escalation; Facial soft-tissue trauma remains general laceration care; Eyelid reconstruction remains defect-based reconstruction; Blepharoplasty retains postoperative retrobulbar haematoma. Clarifying cross-links were added to facial trauma and facial soft-tissue lessons.
- Sources inspected: Janis Essentials Chapter 35 (pp. 467–469) and Chapter 34 (pp. 438–439); Q&A Companion Chapter 35 (pp. 321–322) and Chapter 34 (p. 309); UEMS 2024 Craniomaxillofacial trauma (pp. 70–73).
- Internal review: `docs/content-reviews/EYELID_OCULAR_EMERGENCIES_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `5bbcea1ee66c85149cd27d26637b6b2666adf007`; App `a986645a463ea63cc43837cbd2b54c13abd8d5e8`; crosswalk `87e8f8d9cf244ce9aed203ebff6383138f5d4a63`; facial trauma boundary `1a30c3002fd17e9158eda4ab6a6af1aaad63a8ab`; facial soft-tissue boundary `b7b0e398433c3ae7b592c319fafbf1726f16168e`; retinal arterial occlusion addition `4505d67f6b548e4d093de8abbf33d50621ec64e6`; review `e1c891b3dee041e301c2dbe31f0873613d3d62d9`.
- CI for the latest ocular lesson and all related code changes is pending verification. Do not mark it release-ready until all three required checks pass.
- **Next exact step after CI:** Trauma topic 9, **Hand trauma**. Audit existing fracture, tendon, nerve, fingertip, amputation and replantation lessons first; create only an integrated acute triage/assessment lesson with links to those specialist modules, avoiding duplicate content.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Ocular emergency CI verified; Hand trauma lesson implemented

- Verified ocular emergency and overlap code runs `47350127979`, `47350154560`, `47350199754`, `47350236030`, `47350247403`, `47350295068` and `47350348929`; all completed successfully with `npm install`, `npm run build` and `npm run worker:check`.
- Audited all existing hand injury lessons before authoring. The existing Basic Hand Examination lesson is a detailed examination reference; fracture, tendon, nerve, vascular, compartment syndrome, fingertip, infection, amputation and replantation modules already cover their specialist content.
- Created `src/LearningEngine/handTraumaLesson.ts` with 9 teaching sections, 10 original Knowledge Check questions and an oral challenge. It focuses on first-contact triage, safe initial care, pre-anaesthetic examination, imaging, high-risk injury recognition, referral and routing to existing specialist lessons.
- Added direct Study Room availability and renderer route in `src/App.tsx`; added Trauma source mapping and UEMS competencies in `src/data/sourceCrosswalk.ts`.
- Sources mapped: Janis Essentials Chapter 71 (pp. 975–987), Q&A Companion Chapter 71 (pp. 633–638), Janis Chapters 85 (pp. 1183–1198), 91 (pp. 1260–1271), 95 (pp. 1316–1336), and UEMS 2024 Hand Surgery (pp. 84–95) plus critical conditions/index procedures (pp. 151–152).
- Internal review: `docs/content-reviews/HAND_TRAUMA_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `808f2aff6059153c14b07e44e57b4cd0a065ecf0`; source metadata `dec273d6d6adfd0f2c015323251971a879565b40`; App `5179fa281904c66996f50cdd98933dab5def835d`; crosswalk `6dc87d58b99962b10ec60158d17004f308d1e001`; review `c01f2963364906e77680b29b77d515bb174770f8`.
- CI for the Hand Trauma lesson, App route and crosswalk is pending verification. Do not mark it release-ready until all three required checks pass.
- **Next exact step after CI:** Trauma topic 10, **Compartment syndrome**. Audit the existing `compartmentSyndromeLesson.ts` for clinical completeness, question quality, checkpoint duplication and UEMS mapping; do not create a second lesson.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Hand trauma CI verified; Compartment syndrome audit complete

- Verified Hand Trauma lesson, App route, source metadata and crosswalk CI runs `47350730109`, `47350793449`, `47350819893` and `47350863107`; all completed successfully with `npm install`, `npm run build` and `npm run worker:check`.
- Audited the existing `compartmentSyndromeLesson.ts`: 20 teaching sections, 20 Knowledge Check questions and no section-level checkpoints. Retained the existing lesson; no duplicate created.
- Corrected a learner-facing source-awareness question that asked about a UEMS competency. Replaced it with a clinical question testing that palpable pulses do not exclude acute compartment syndrome. Replaced the chronic exertional question with a hand compartment syndrome clinical scenario.
- Corrected UEMS mapping: UEMS 2024 Lower Limb, pp. 110–112, directly specifies compartment syndrome, pressure monitoring/measurement and four-compartment leg release. Hand Surgery pp. 84–85 and Microsurgery pp. 121–122 remain supporting context.
- Internal review: `docs/content-reviews/COMPARTMENT_SYNDROME_REVIEW.md`.
- Lesson source status remains `reviewed`; independent clinical/editorial approval remains a separate release gate.
- Commits: lesson `2be1f6b4cc097ea760abfad81e9cf3c22b0edaba`; crosswalk `9df79a82d86334cf73f5622772e7f6f1abf8e342`; review `4e3dbe77a890a126e40101792aa70762890e72d7`.
- CI for the two compartment-syndrome corrections is pending verification.
- **Next exact step after CI:** Trauma topic 11, **Crush and degloving**. Audit existing soft-tissue trauma, open-fracture, compartment syndrome and reconstruction lessons first; create only the distinct crush/degloving injury-pattern pathway without duplicating debridement or coverage techniques.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Compartment syndrome CI verified; Crush and degloving implemented

- Verified compartment syndrome lesson and crosswalk correction runs `47351262395` and `47351296819`; both passed `npm install`, `npm run build` and `npm run worker:check`.
- Created `src/LearningEngine/crushDeglovingLesson.ts` with 9 teaching sections, 10 original Knowledge Check questions and an oral challenge.
- Integrated the Trauma topic into Study Room availability and direct rendering in `src/App.tsx`; added UEMS and source mapping in `src/data/sourceCrosswalk.ts`.
- Scope: crush injury patterns and systemic crush syndrome, open/closed/circumferential/multiplanar degloving, tissue viability, closed internal degloving/Morel-Lavallée lesions, investigations, staged tissue preservation, temporary management, reconstruction principles and complications.
- Duplication boundaries: general wound care remains in Soft-tissue trauma; open fracture sequencing in Open fractures; pressure measurement/fasciotomy in Compartment syndrome; salvage/amputation decisions in Mangled extremity. This lesson links to those pathways without repeating their operative teaching.
- Sources inspected: Janis Essentials Chapter 67 (pp. 902–905, 915–916), Chapter 17 (pp. 236–237), Chapter 91 (pp. 1260–1271); Q&A Companion Chapter 67 (pp. 595–596); UEMS 2024 Lower Limb (pp. 110–112).
- Internal review: `docs/content-reviews/CRUSH_AND_DEGLOVING_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `50f550b5b74c55d59d460eee7f0db0bf449e87b3`; App `6506a6a92bd91726483b2fe0efe16ea80d499179`; crosswalk `0c3ea798e38a63005ba8d834734769788b3e1c08`; review `8e95c1056753c3aa61eae2e1c3d212033239fe22`.
- CI for the crush/degloving lesson, App integration and crosswalk is pending verification.
- **Next exact step after CI:** Trauma topic 12, **Tetanus and rabies considerations**. Audit existing bite/wound and infection lessons first; build only a concise prophylaxis/exposure decision lesson and do not reproduce dated vaccine or immunoglobulin schedules. Use current local public-health guidance for schedules and dosing.
- Global Study Room Coverage Audit remains paused until Trauma & Emergency is complete.


## 2026-12-04 — Crush/degloving CI verified; Tetanus and rabies lesson implemented

- Verified Crush and Degloving code and documentation runs `47351883289`, `47351910888`, `47351957990`, `47352016717`, `47352060754` and `47352093748`; all completed successfully with `npm install`, `npm run build` and `npm run worker:check`.
- Created `src/LearningEngine/tetanusRabiesLesson.ts` with 7 concise teaching sections, 8 original Knowledge Check questions and an oral challenge.
- Integrated the final Trauma topic into direct Study Room availability and rendering in `src/App.tsx`; added source mapping in `src/data/sourceCrosswalk.ts`.
- Audited and cross-linked `handInfectionsLesson.ts`, `facialSoftTissueTraumaLesson.ts` and `softTissueTraumaLesson.ts` so they retain bite/wound treatment while the new module owns tetanus and rabies exposure/prophylaxis decisions.
- Sources inspected: Janis Essentials Chapter 34 (pp. 431–434), Chapter 95 (pp. 1326–1327), Q&A Companion Chapter 34 (pp. 306–307). No standalone tetanus/rabies competency is specified in the cited UEMS PRAS curriculum; this is documented rather than inventing a competency mapping.
- Clinical safeguard: no old fixed vaccine schedule, dose or immunoglobulin regimen is reproduced. Exact timing and dosing are referred to current national/local public-health guidance; healthy animal observation is not treated as a universal rule.
- Internal review: `docs/content-reviews/TETANUS_RABIES_REVIEW.md`.
- Source status: `inspected`, not independently clinically approved.
- Commits: lesson `922fe9f0f6f1857f2f1e2543a0b82e2f0e593855`; App `86bc99bc1dde23e4174c971c4bc170364555cafb`; crosswalk `8ed86ef3efe0220b1f53f97eec79dc996183ea5b`; Hand Infection link `5585c69e5748dee6b5b80379affaef507d0a905b`; Facial Soft-Tissue link `ba35d0c271d23fd99993f14a8f4f1694021eb4f4`; Soft-Tissue link `64db0ea901dbdf81f42c386a40ac036646b51505`; review `4824fa097cc57383f36b5c0f91fe88760948b3de`.
- CI for the Tetanus/Rabies lesson, App, crosswalk and three related lesson links is pending verification.
- **Next exact step after CI:** Trauma & Emergency has reached its final topic. Resume the previously paused **Global Study Room Coverage Audit**, checking all domains for missing lessons, duplicates, source mapping, question quality, learner-facing source references and route/availability mismatches. Do not start a new curriculum domain before this audit is complete.


## 2026-12-04 — Global Study Room Coverage Audit: first pass

- Verified final Trauma & Emergency CI run `47355889837`: `npm install`, `npm run build` and `npm run worker:check` all passed.
- Began the paused Global Study Room Coverage Audit across all eight visible worlds.
- Counted 144 visible topic entries and 149 curriculum registry rows. Four registry-only Skin & Soft Tissue entries (Soft-tissue sarcoma, DFSP, Benign lesions, Margins and reconstruction) are not visible as standalone topics and need an editorial decision. Facial Soft-Tissue Trauma is intentionally cross-listed in Head & Neck and Trauma, sharing one lesson.
- Route audit: 142/144 visible topics resolve to direct lesson or pilot routes. **Fat grafting** and **Hair transplantation** are the two confirmed missing learner-facing lessons despite existing source mappings.
- Knowledge Search currently has 55 topic cards and 35 full-text indexed sections. It has duplicate Abdominal Wall Reconstruction cards, stale/ambiguous labels (Tendon injuries, Nerve injuries, Hand fractures, Facelift and neck lift), and does not cover the complete 144-topic curriculum. Full-text search is pilot-only, not yet comprehensive.
- Flagged overlap between Skin Cancer and Melanoma umbrella lesson and the focused Melanoma / Non-melanoma Skin Cancer lessons for content review before removing or retaining any navigation item.
- Internal audit: `docs/content-reviews/GLOBAL_STUDY_ROOM_COVERAGE_AUDIT.md`.
- **Next exact step:** inspect the actual Janis Essentials Chapters 107 and 108 and corresponding Q&A Companion source files, then create and integrate Fat Grafting and Hair Transplantation lessons. Do not invent details or rely on chapter/page metadata alone.
- Global audit remains open until tumour overlap, Knowledge Search coverage, route alignment, and final CI are resolved.


## 2026-12-04 — Fat Grafting and Hair Transplantation lessons integrated

- Inspected Janis Essentials Chapter 107 (Fat Grafting, pp. 1486–1499) and Chapter 108 (Hair Transplantation, pp. 1500–1512), plus Q&A Companion Chapters 107 (pp. 939–946) and 108 (pp. 947–954). UEMS 2024 aesthetic surgery mapping was retained for Fat Grafting; no standalone hair-transplantation competency was invented.
- Created `src/LearningEngine/fatGraftingLesson.ts`: 10 teaching sections, 12 original Knowledge Check questions and an oral challenge. Includes graft biology, indications, patient selection, harvest, processing, injection, facial/breast/gluteal safety, aftercare and complications.
- Created `src/LearningEngine/hairTransplantationLesson.ts`: 10 teaching sections, 12 original Knowledge Check questions and an oral challenge. Includes follicular anatomy, growth cycle, candidate selection, Norwood/Ludwig classification, donor planning, FUT/FUE, graft handling, hairline design, aftercare and complications.
- Both lessons are marked `inspected`, not independently clinically approved. No repeated section-level checkpoint reveal has been added; clinical reasoning is tested in the final Knowledge Checks.
- Added both lessons to Study Room imports, direct rendering and availability in `src/App.tsx`.
- Added both lessons to the generated full-text search lesson registry in `src/data/lessonSearchIndex.ts`.
- Rebuilt Knowledge Search topic cards to include all **144 canonical visible Study Room topics**, removing the duplicate Abdominal Wall Reconstruction card and stale aliases.
- Internal reviews: `docs/content-reviews/FAT_GRAFTING_REVIEW.md` and `docs/content-reviews/HAIR_TRANSPLANTATION_REVIEW.md`.
- Commits: Fat lesson `849f3a1f3af127ac7042d3e56371be53217ee046`; Hair lesson `020af106ad36f93d29526de44a07ea12c134ee0b`; App routes `394616554659645fd0eee8ee188576a58e28c589`; search registry `edaaceaee14c873d345d45eb9d80a8eb494a54cf`; Knowledge Search catalogue `843be2ce40225b015a9a7a91b21b4eef9a918b18`.
- CI for lesson files, routes and search changes is pending verification.
- **Next exact step:** verify CI, then audit the Skin & Soft Tissue tumour umbrella against the focused Melanoma and Non-melanoma Skin Cancer lessons. Decide whether to retain a distinct introductory lesson or merge/remove duplicate content; then resolve the four registry-only tumour rows.
- Global Study Room Coverage Audit remains open.


## 2026-12-04 — Global Study Room coverage remediation verified

- Fat Grafting and Hair Transplantation CI runs `47367323343` and `47367307070` both passed all three required checks: `npm install`, `npm run build`, and `npm run worker:check`.
- Confirmed the Knowledge Search catalogue now contains 144 canonical topic cards with no duplicate world/topic keys. The duplicate Abdominal Wall Reconstruction card and stale noncanonical labels were removed.
- Confirmed both new lessons are present in the Study Room route chain and the full-text lesson registry (132 lesson/scaffold objects plus the interactive pilot entries).
- Audited the skin tumour lesson scaffolds: the broad Skin Cancer and Melanoma lesson has 9 teaching sections and repeats BCC/cSCC and melanoma material that is also covered in the focused Melanoma (11 teaching sections) and Non-melanoma Skin Cancer (12 teaching sections) lessons. The broad lesson must be re-scoped or removed after migrating unique content; do not leave three overlapping pathways.
- The four registry-only Skin & Soft Tissue rows (Soft-tissue sarcoma, DFSP, Benign lesions, Margins and reconstruction) need an explicit disposition. UEMS 2024 has a separate Sarcoma syllabus (pp. 142–143), so sarcoma knowledge must not be silently discarded.
- **Next exact step:** inspect the Janis Essentials and Q&A Companion sections for benign skin lesions, BCC/cSCC, melanoma, DFSP and soft-tissue sarcoma, then design one non-overlapping general skin-tumour/sarcoma pathway alongside the focused melanoma and NMSC lessons. Confirm which of the four registry-only rows should be merged, renamed, or exposed as distinct learner topics.
- Global Study Room Coverage Audit remains open until the skin tumour pathway, remaining crosswalk gaps and full-text search completeness are resolved.


## 2026-12-04 — Benign and Premalignant Skin Lesions refactor
- Replaced the overlapping combined Skin Cancer and Melanoma parent scaffold with a focused **Benign and Premalignant Skin Lesions** lesson; dedicated Melanoma and Non-melanoma Skin Cancer lessons remain separate.
- Added 10 teaching sections: structured lesion assessment; melanocytic naevi; benign pigmented mimics; epidermal inclusion cysts; lipoma and soft-tissue mass red flags; dermatofibroma and pilomatrixoma; pyogenic granuloma; actinic keratosis and Bowen disease; diagnostic biopsy; treatment and follow-up.
- Added 12 original clinical single-best-answer Knowledge Checks with explanations and weak-point tags, plus an oral challenge.
- Reused the existing learner-facing pilot route and updated Study Room navigation, pilot registry, Medical Search text registry and source crosswalk to the new title. No duplicate topic route was created.
- Sources inspected: Essentials of Plastic Surgery, 3rd ed., Chapter 20 (benign pigmented mimics and premalignant lesions); UEMS 2024 Skin and Soft Tissue Surgery, pp. 127–128. The UEMS scope includes epidermal cysts, lipomas, benign pigmented/non-pigmented lesions, dermatofibroma, keratoacanthoma, pilomatrixoma, actinic keratosis, Bowen disease and pyogenic granuloma.
- Internal review: `docs/content-reviews/BENIGN_PREMALIGNANT_SKIN_LESIONS_REVIEW.md`.
- Source status remains `inspected`; Knowledge Checks remain `content-inspected`. This is not independent specialist approval. Build and Worker validation pending.

**Next:** implement the separate Soft-tissue Sarcoma lesson, with DFSP covered as a distinct subtype/clinical pathway within it. Keep margins and reconstruction integrated into the relevant tumour lessons unless a source-backed gap justifies a separate module.


## 2026-12-04 — Soft-tissue Sarcoma lesson integrated; Skin & Soft Tissue audit updated
- Added `src/LearningEngine/softTissueSarcomaLesson.ts` with 10 teaching sections, 12 original single-best-answer Knowledge Checks and an oral challenge.
- Coverage: suspicious mass red flags, focused history/examination, imaging, biopsy and tract planning, classification/grading/staging, selected hand/extremity sarcoma patterns, resection, MDT/adjuvant treatment, reconstruction and follow-up.
- Inspected Essentials of Plastic Surgery, 3rd ed., Chapter 96 (pp. 1337–1353); Q&A Companion, 2nd ed., Chapter 96 (pp. 846–848); and UEMS 2024 Sarcoma syllabus (pp. 142–144).
- DFSP remains an internal crosswalk-only node. The directly inspected Essentials/Q&A and UEMS excerpts do not support a sufficiently detailed DFSP-specific pathway. Do not import Case Arena material into Study Room or invent subtype-specific margins, molecular details or systemic treatment.
- Integrated Soft-tissue Sarcoma into `src/App.tsx`, the Study Room topic list, direct LessonRenderer route, `src/data/lessonSearchIndex.ts`, `src/components/KnowledgeSearch.tsx` and `src/data/sourceCrosswalk.ts`.
- Added internal QA: `docs/content-reviews/SOFT_TISSUE_SARCOMA_REVIEW.md`. Benign and Premalignant Skin Lesions QA remains at `docs/content-reviews/BENIGN_PREMALIGNANT_SKIN_LESIONS_REVIEW.md`.
- Global audit counts updated: 145 visible topics, 148 curriculum registry entries, three internal crosswalk-only entries; 145/145 visible topics now resolve to direct/pilot routes. Fat Grafting and Hair Transplantation gaps are closed.
- CI run `47415775089` passed `npm install`, `npm run build` and `npm run worker:check`; the full-text lesson index validated 133 imported lesson records. This run includes the lesson, route, source crosswalk and Knowledge Search changes. Documentation handoff updates follow.
- Source status remains `inspected`, not independent clinical approval. The Global Study Room Coverage Audit remains open for final Knowledge Search reconciliation and DFSP source-gap disposition.


## 2026-12-04 — Global topic, Knowledge Search and route reconciliation
- Recounted the current Study Room navigation directly from `src/App.tsx`: 8 worlds and 145 visible topics. Corrected the Skin & Soft Tissue world count from 10 to 11; domain counts now sum to 145 (Foundations 16, Skin & Soft Tissue 11, Head & Neck 27, Breast 14, Trunk & Lower Extremity 9, Hand & Upper Extremity 28, Aesthetic Surgery 28, Trauma & Emergency 12).
- Compared the 145 visible topics against the Knowledge Search topic cards: exact 1:1 coverage, no missing cards, stale extra cards or duplicate cards.
- Reconciled route registration: 0 uncovered visible topics. All 145 topics resolve through a direct route or registered pilot lesson; shared routes and aliases are intentional.
- Full-text lesson search has 133 imported lesson records according to the CI validation output. This is distinct from the 145 curriculum topic cards; not every pilot topic is a multi-section lesson record.
- Confirmed 148 curriculum registry entries: 145 visible topics plus three internal crosswalk-only entries (Facial soft-tissue trauma, DFSP, Margins and reconstruction). Current status counts remain 119 source-mapped, 26 reviewed and three unmapped/internal; no topic is learning-ready pending independent approval.
- DFSP source review: library search surfaced DFSP-specific content in Case Arena only. This material is not approved for Study Room teaching and must not be copied into Study Room. Keep DFSP internal and unmapped pending direct inspection of an approved source-book section.
- Updated `docs/GLOBAL_STUDY_ROOM_COVERAGE_AUDIT.md` with corrected inventory, verified route/search coverage, current CI and the remaining DFSP-only content gap.
- Latest code+audit CI before this roadmap-only update: run `47416082673`, success; `npm install`, `npm run build`, `npm run worker:check` passed. Roadmap documentation update triggers a fresh CI check.


## 2026-12-04 — Global Study Room Coverage Audit formally closed
- Closed the audit with a documented disposition: DFSP is intentionally deferred as an internal, unmapped node, not an untracked implementation gap. The approved Study Room sources inspected to date do not support a dedicated DFSP teaching pathway; Case Arena material remains excluded from Study Room.
- Margins and reconstruction remain integrated into the relevant tumour lessons; no duplicate learner-facing module is created.
- The global audit is complete for visible navigation, registry, route coverage and Knowledge Search: 145 visible topics, 145 matching Knowledge Search cards, 0 duplicate/stale/missing cards and 0 uncovered routes. Full-text lesson index count remains 133 and is tracked separately.
- Independent clinical/editorial approval remains a separate release gate; no AI-assisted lesson is marked learning-ready solely by this audit.
- Essentials of Plastic Surgery, 3rd edition ends at Chapter 127; no Chapter 128 exists. The next phase is independent clinical/editorial review of existing lessons against the approved source library and UEMS 2024, not creation of a fictitious next chapter.
- Audit disposition committed in `docs/GLOBAL_STUDY_ROOM_COVERAGE_AUDIT.md`. CI for this documentation update is pending.


## 2026-12-04 — Wound Healing implementation quality pass
- Revisited the existing Wound Healing Study Room scaffold against the approved Janis Chapter 1 and Q&A Companion Chapter 1 material retrieved from the Library.
- Expanded the clinical-factors section with source-supported systemic and local modifiers, including perfusion/oxygen delivery, infection/biofilm, smoking constituents and cessation, cotinine interpretation, corticosteroids, selected vitamin deficiencies, antineoplastic timing caveats and lathyrogens.
- Removed the 10 inline checkpoints because their answers were already visible in the same teaching sections; retained the 20-question end-of-lesson bank.
- Removed learner-facing source attribution and added a fifth answer option to each of the 20 Knowledge Checks.
- Verified in the updated file: 10 teaching sections; 20 Knowledge Checks; five options per question; no inline checkpoint duplication. Source status remains inspected, not independently clinically approved. UEMS competency codes remain unassigned rather than guessed.
- CI run `47418900453` exposed a stale quality-gate assertion (four options expected); the lesson was updated to five options and `scripts/check-wound-healing-quality.mjs` was aligned. Follow-up run `47419082256` was superseded by run `47419119737` on the latest lesson commit; all three gates passed (`npm install`, `npm run build`, `npm run worker:check`). Next textbook-ordered review item: Complex Wound Management (Essentials Chapter 2).
- Next: review the existing Complex Wound Management lesson against Essentials Chapter 2 and the aligned Q&A Companion material. Do not create a duplicate topic or promote Wound Healing to clinical approval.


## 2026-12-04 — Complex Wound Management implementation quality pass
- Reviewed the existing Chapter 2 lesson scaffold against the approved Essentials Chapter 2 and Q&A Companion Chapter 2 material retrieved from the Library.
- Retained the existing 11 teaching sections and 12 original Knowledge Checks.
- Removed 11 answer-revealing inline checkpoints; retained the end-of-lesson Knowledge Check.
- Expanded each of the 12 questions to five options without changing the correct-answer index.
- Corrected the vascular assessment terminology: the <30 mmHg threshold is toe pressure, not toe-brachial index (a ratio).
- Checked the relevant UEMS 2024 lower-limb trauma/debridement/temporary dressing material. No standalone competency code for this general complex-wound lesson was verified, so none was added.
- CI run `47420099462` passed all three checks: `npm install`, `npm run build`, and `npm run worker:check`.
- Lesson source status remains `inspected`, not clinically approved or learning-ready. No XP/mastery eligibility changes.
- Next textbook-ordered review item: existing Sutures and Needles lesson (Essentials Chapter 3).


## 2026-12-04 — Sutures and Needles implementation quality pass
- Reviewed the existing Chapter 3 lesson against the approved Essentials Chapter 3 (pp. 21–31) and Q&A Companion Chapter 3 (pp. 20–28) material retrieved from the Library.
- Retained 11 teaching sections and 16 original Knowledge Checks.
- Removed 11 inline checkpoints because the answers were already disclosed in the teaching content.
- Expanded all 16 Knowledge Checks from four to five options while preserving correct-answer indices.
- Corrected malformed skin-strength recovery wording, restored the Embrace weekly-change/approximately 60-day detail, and clarified that the suture-bridge device is experimental.
- Added the source-supported fast-absorbing plain gut/Vicryl Rapide point for reducing punctate railroad-track marks and clarified the tension-free final skin-layer principle.
- Clarified the PDS question to distinguish its deep-closure use from Maxon’s similar approximate strength-retention time.
- No directly applicable UEMS competency code was verified for this lesson; none was invented. Existing App integration and Foundations topic registration were retained.
- CI run `47421216424` passed all three gates: `npm install`, `npm run build`, and `npm run worker:check`.
- Source status remains `inspected`, not independent clinical approval or `learning-ready`.
- Next textbook-ordered review item: existing Basics of Flaps lesson (Essentials Chapter 4).


## 2026-12-04 — Basics of Flaps implementation quality pass
- Reviewed the existing Foundations → Basics of Flaps lesson in place against Janis Essentials Chapter 4 (pp. 33–55), Q&A Companion Chapter 4 (pp. 29–45), and UEMS 2024.31 ETR (pp. 104–105 and 134–135).
- Retained eight teaching sections; expanded Knowledge Checks from 10 to 14 and standardised all 14 to five answer options. Corrected incomplete Mathes–Nahai wording and a malformed perforator distractor.
- Added venous-flap types, Z-plasty lengthening relationships, Limberg/Dufourmentel design distinction, and physical flap-survival measures. Removed learner-facing source-attribution language and strengthened clinical explanations.
- Updated lesson metadata to version 0.1.1 and last-reviewed 2026-12-04. The lesson remains `inspected`; this is implementation QA, not independent clinical approval.
- Verified the existing Study Room route in `src/App.tsx`, Medical Search topic registration in `src/components/KnowledgeSearch.tsx`, and automatic full-text registration through `src/data/lessonSearchIndex.ts`.
- Added the Basics of Flaps node to `src/data/sourceCrosswalk.ts` with verified Janis, Q&A Companion and UEMS source mappings. No numeric UEMS competency code was invented; the node remains `source-mapped`, not `reviewed` or `learning-ready`.
- Added `docs/content-reviews/BASICS_OF_FLAPS_REVIEW.md`.
- CI run `47423554681` passed all three gates: `npm install`, `npm run build`, and `npm run worker:check`.
- **Next review item:** existing Perforator Flaps lesson (Essentials Chapter 5). Do not create a duplicate lesson or change the Study Room sequence.


## 2026-12-05 — Perforator Flaps implementation quality pass
- Reviewed the existing Foundations → Perforator Flaps lesson in place against Janis Essentials Chapter 5 (pp. 57–68), Q&A Companion Chapter 5 (pp. 46–53), and UEMS 2024.31 ETR, Reconstructive Techniques for Skin and Soft Tissue Surgery (pp. 134–135).
- Retained the existing seven teaching sections and added an eighth section for freestyle, propeller and keystone perforator-based flaps.
- The seven section-level Knowledge Check checkpoints are retained/restored; each answer remains hidden until the learner selects Reveal Answer. The end-of-lesson Knowledge Check contains 14 five-option questions. Corrected incomplete learner-facing wording and aligned the nomenclature answer with its correct option.
- Added the UEMS syllabus mapping for perforator/angiosome anatomy, flap classification, advantages/disadvantages, donor-site considerations, microsurgery, preoperative investigations, angiographic interpretation, postoperative monitoring and complications. Replaced generic unverified competency labels with directly traceable statements.
- Updated lesson metadata to version 0.1.1 and last-reviewed 2026-12-05. The lesson remains `inspected`; the crosswalk remains `source-mapped`. This is implementation QA, not independent clinical approval.
- Verified the existing Study Room import/route in `src/App.tsx` and the Medical Search topic in `src/components/KnowledgeSearch.tsx`. No duplicate lesson or route was created.
- Added `docs/content-reviews/PERFORATOR_FLAPS_REVIEW.md`.
- CI run `47425526590` passed all three gates: `npm install`, `npm run build`, and `npm run worker:check`.
- **Next review item:** existing Tissue Expansion lesson (Essentials Chapter 6). Do not create a duplicate lesson or change the Study Room sequence.


## 2026-12-05 — Checkpoint behaviour correction and Tissue Expansion implementation QA

- Clarified the product requirement: section-level Knowledge Check checkpoints are a valued part of the Study Room. The learner should attempt the prompt first and reveal the expected answer/explanation only when choosing **Reveal Answer**. Do not remove these checkpoints merely because the section teaching covers related concepts.
- Restored the seven section-level checkpoints in the existing Perforator Flaps lesson. The checkpoint cards use the existing learner-controlled reveal interaction; the final 14-question Knowledge Check remains intact.
- Corrected `docs/content-reviews/PERFORATOR_FLAPS_REVIEW.md` so it no longer states that the checkpoints were removed.
- Reviewed the existing Tissue Expansion scaffold in place. Preserved all seven section-level checkpoints and their reveal-answer behaviour. Connected the scaffold to the Study Room import, direct-topic registry and renderer branch in `src/App.tsx`; verified the existing Foundations topic order and Knowledge Search registration.
- Expanded the tissue-response teaching to cover creep, stress relaxation, mechanical and biological creep, angiogenesis and the different responses of epidermis, dermis, subcutaneous fat and muscle.
- Clarified capsule handling: preserve the vascular capsule where possible; selective capsulotomy may be considered when needed, while routine complete capsulectomy is avoided.
- Expanded the end-of-lesson Knowledge Check to 13 questions, each with five options and a clinically useful explanation. Added the lower-limb complication-risk question.
- Mapped the UEMS 2024 basic knowledge objective (principles of tissue expansion) and intermediate technical skill (tissue expansion in the head and neck), pp. 67 and 76. Updated the crosswalk to `source-mapped`; the lesson source status remains `inspected`.
- Created `docs/content-reviews/TISSUE_EXPANSION_REVIEW.md`. Implementation QA is complete; independent clinical approval, learning-ready status, XP/mastery eligibility and final mobile/desktop visual acceptance remain pending.
- **Next existing review item:** Microsurgery. Do not create a duplicate lesson or change the Foundations Study Room sequence.


## 2026-12-05 — Foundations checkpoint audit/restoration and Microsurgery implementation

- Re-audited all 30 exported Foundations lesson scaffolds for section-level checkpoint records and confirmed the previously documented removals in Wound Healing, Complex Wound Management and Sutures and Needles.
- Restored 31 section-level Knowledge Check checkpoints: 9 in Wound Healing, 11 in Complex Wound Management and 11 in Sutures and Needles. Their final scored Knowledge Check banks remain intact.
- Preserved existing section checkpoints in Basics of Flaps, Perforator Flaps, Reconstructive Ladder, Tissue Expansion, Negative Pressure Wound Therapy, Biomaterials and Microsurgery.
- Fixed the shared LessonRenderer condition that could hide a valid checkpoint when its expected answer wording also appeared in the section teaching text. Checkpoint cards now remain visible; answers stay hidden until the learner chooses Reveal answer. Reveal state resets when changing sections.
- Reviewed the existing Microsurgery scaffold against Janis Essentials Chapter 8 (pp. 88–104), Q&A Companion Chapter 8 (pp. 69–78), and UEMS 2024 Microsurgery pp. 121–122.
- Retained seven teaching sections and seven section checkpoints; expanded the final Knowledge Check to 13 questions, each with five options, and added UEMS basic/intermediate/advanced knowledge and clinical-skill mapping.
- Connected the existing Microsurgery scaffold to App.tsx import, direct lesson topic registration and Study Room renderer. No duplicate topic or route was created; Foundations navigation order remains unchanged.
- Corrected the Microsurgery crosswalk status to source-mapped rather than reviewed. Lesson source status remains inspected; independent clinical approval and learning-ready status are not granted.
- Added docs/content-reviews/FOUNDATIONS_CHECKPOINT_AUDIT.md and docs/content-reviews/MICROSURGERY_REVIEW.md.
- Latest code CI run `47429111964` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed. Documentation-only follow-up commits record this result.
- **Next:** continue the existing Foundations sequence with Biomaterials after Microsurgery implementation QA. Do not create a duplicate lesson or change the topic order.


## 2026-12-05 — Biomaterials implementation quality pass

- Reviewed the existing Foundations → Biomaterials lesson in place against Janis Essentials Chapter 9 (pp. 104–117), Q&A Companion Chapter 9 (pp. 79–87), and the UEMS 2024 theoretical-knowledge statement (p. 12).
- Preserved the seven teaching sections and seven section-level Knowledge Check checkpoints. The learner-controlled Reveal Answer interaction remains separate from the final scored Knowledge Check.
- Expanded the final Knowledge Check from 12 to 18 original MCQs; all 18 now have five options and valid answer indices. Added coverage for ADM cross-linking, ADM and capsular contracture, human ADM decellularisation, staged flexor tendon pseudosheath formation, composite mesh use and silicone fibrous encapsulation.
- Added the staged flexor tendon reconstruction application of the foreign body response to the teaching content, including Hunter rod-induced pseudosheath formation and the usual interval of around three months before the second stage.
- Expanded ADM cross-linking trade-offs: increased strength/stiffness, longer lifespan and reduced antigenicity versus delayed incorporation, prolonged inflammation, infection risk and bowel adhesions.
- Refined mesh discussion to avoid implying biologic matrices eliminate infection risk or are universally preferred in contaminated fields.
- Removed dated, learner-facing source narration from silicone implant imaging guidance; learners are directed to current local regulatory/manufacturer surveillance guidance.
- UEMS 2024 p. 12 includes prosthetics and biomaterials in general theoretical knowledge. No dedicated Biomaterials syllabus competency/code was identified; no code was invented and the specific competency array remains empty.
- Existing Study Room route, pilot registration, Foundations order and Knowledge Search topic were preserved; no duplicate topic or route was created.
- Updated lesson version to `0.1.1`, added `docs/content-reviews/BIOMATERIALS_REVIEW.md`, and kept lesson status `inspected` / crosswalk status `source-mapped`. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing review item:** Negative Pressure Wound Therapy. Continue the current Foundations order; do not create a duplicate lesson or change the Study Room sequence.
- CI verification for the implementation commits is pending.


## 2026-12-05 — Negative Pressure Wound Therapy implementation quality pass

- Reviewed the existing Foundations → Negative Pressure Wound Therapy lesson in place against Janis Essentials Chapter 10 (pp. 121–130) and Q&A Companion Chapter 10 (pp. 88–94).
- Preserved all eight teaching sections and eight section-level Knowledge Check checkpoints. The learner-controlled Reveal Answer behaviour remains separate from the final scored Knowledge Check.
- Expanded the final Knowledge Check from 12 to 18 original MCQs; all 18 now have five options and valid answer indices. Preserved the original 12 question IDs and correct-answer indices.
- Added six questions covering theoretical foam pore-size benefit, dressing-change frequency, intermittent pressure, fluid removal, foam/gauze selection, and wound preparation/haemostasis.
- Retained key evidence distinctions: larger foam pores have a theoretical tissue-production benefit without clear proven clinical outcome differences; NPWT removes excess interstitial fluid but does not stop fluid production; intermittent pressure may accelerate granulation in experimental models but pain and seal issues limit routine use; NPWT does not replace debridement, haemostasis, infection treatment or definitive reconstruction.
- Existing Study Room topic, pilot registration, renderer integration and Foundations sequence were preserved; no duplicate route or topic was created.
- Updated lesson version to `0.1.1`, added `docs/content-reviews/NPWT_REVIEW.md`, and kept lesson status `inspected` / crosswalk status `source-mapped`. No NPWT-specific UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Lasers. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Latest code CI run `47433101980` completed successfully: `npm install`, `npm run build` and `npm run worker:check` all passed. Review-record and roadmap commits also passed CI (`47433050099`, `47433057057`).


## 2026-12-05 — Lasers implementation quality pass

- Reviewed the existing Foundations → Lasers lesson in place against Janis Essentials Chapter 11 (pp. 131–142), Q&A Companion Chapter 11, and the UEMS 2024 Technology domain (pp. 14–15).
- Preserved all eight teaching sections and eight section-level Knowledge Check checkpoints. Learner-controlled Reveal Answer remains separate from the final scored Knowledge Check.
- Corrected the vascular-lesion checkpoint to distinguish pulsed dye laser for superficial capillary vascular malformations / port-wine stains from KTP use for selected facial telangiectasias.
- Expanded the final Knowledge Check from 16 to 18 original five-option MCQs; all correct-answer indices were validated. Preserved all existing question IDs and correct-answer indices.
- Added assessment of herpes simplex reactivation after facial resurfacing and the evidence limitations of laser-assisted liposuction; expanded complication teaching to include periocular eyelid malposition and paradoxical tattoo darkening.
- Rechecked laser physics, selective photothermolysis, device settings, eye/fire/plume safety, cooling, vascular and pigmented lesions, hair and tattoo removal, scar treatment, resurfacing and laser-assisted liposuction.
- Existing Study Room topic, pilot registration, renderer integration and Foundations order were preserved; no duplicate topic or route was created.
- Updated lesson version to `0.1.1`, added `docs/content-reviews/LASERS_REVIEW.md`, and retained lesson status `inspected` / crosswalk status `source-mapped`. No laser-specific UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Anesthesia. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Latest Lasers code CI run 47433101980 and documentation CI runs 47433312226 / 47433318579 completed successfully.


## 2026-12-05 — Anesthesia implementation quality pass

- Reviewed the existing Foundations → Anesthesia lesson in place against Janis Essentials Chapter 12 (pp. 143–158) and Q&A Companion Chapter 12 (pp. 105–117).
- Preserved all 12 teaching sections and 12 section-level Knowledge Check checkpoints. Learner-controlled Reveal Answer remains separate from the final scored Knowledge Check.
- Audited the existing 18-question final Knowledge Check. Replaced items that repeated section checkpoints with distinct clinical concepts while preserving all question IDs, five-option format and valid answer indices.
- Added assessment of the ASA emergency suffix, airway device selection, rocuronium in malignant-hyperthermia susceptibility, ester metabolism, bupivacaine dose calculation, benzodiazepines for LAST-related seizures, sodium bicarbonate, spinal block spread and ultrasound-guided block limitations.
- Clarified moderate-sedation airway safety, added capnography as a highly recommended monitoring adjunct, and specified co-oximetry for suspected methemoglobinaemia.
- Rechecked preoperative assessment, general anesthesia, aspiration/fasting, malignant hyperthermia, local anesthetic pharmacology and dose selection, epinephrine, LAST, local/regional and neuraxial techniques, Bier block, sedation and postoperative complications.
- Existing Study Room topic, pilot registration, renderer integration and Foundations order were preserved; no duplicate topic or route was created.
- Updated lesson version to 0.1.1, expanded the Q&A source-coverage note, and added docs/content-reviews/ANESTHESIA_REVIEW.md. Lesson status remains inspected / crosswalk status source-mapped. No Anesthesia-specific UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Pain management in plastic surgery. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Latest Anesthesia code CI run 47433712070, source-crosswalk run 47433770256, review-record run 47433836919 and roadmap run 47433861891 completed successfully; npm install, npm run build and npm run worker:check passed.


## 2026-12-05 — Pain Management in Plastic Surgery implementation quality pass

- Reviewed the existing Foundations → Pain management in plastic surgery lesson against Janis Essentials Chapter 13 (pp. 159–167) and Q&A Companion Chapter 13 (pp. 118–125), using the existing five Markdown source library.
- Preserved all 11 teaching sections and 11 section-level Knowledge Check checkpoints. Learner-controlled Reveal Answer remains separate from the final scored Knowledge Check.
- Expanded the final Knowledge Check from 12 to 18 original five-option MCQs. Preserved the existing 12 question IDs, replaced checkpoint-duplicate items with distinct clinical concepts, and added six clinically relevant questions. All answer indices validated; gabapentinoid mechanism and adverse-effect questions were separated to avoid internal repetition.
- Rechecked pain physiology, inadequate analgesia, opioid pharmacology/adverse effects, persistent opioid use, risk factors, safe prescribing, storage/disposal/diversion, multimodal analgesia, paracetamol, NSAIDs/COX-2 inhibitors, ketamine, gabapentinoids, local/regional techniques, TAP block, liposomal bupivacaine and ERAS.
- Corrected gabapentinoid pharmacology to alpha-2-delta calcium-channel subunit binding and reduced excitatory neurotransmitter release; retained safety cautions for somnolence, dizziness, OSA and concomitant opioids.
- Preserved existing Study Room topic, pilot registration, renderer integration and Foundations order; no duplicate topic or route was created.
- Updated lesson version to 0.1.1, expanded the source crosswalk and added docs/content-reviews/PAIN_MANAGEMENT_REVIEW.md. Lesson status remains inspected / crosswalk status source-mapped. No dedicated Pain Management UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Photography. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Latest Pain Management lesson code runs 47436293133 / 47436334327, source-crosswalk run 47436363511, review-record run 47436447906 and roadmap run 47436472667 completed successfully; npm install, npm run build and npm run worker:check passed.


## 2026-12-05 — Photography implementation quality pass

- Reviewed the existing Foundations → Photography lesson against Janis Essentials Chapter 14 (pp. 170–193) and Q&A Companion Chapter 14 (pp. 125–135), using the existing five Markdown source library.
- Preserved all 10 teaching sections and 10 section-level Knowledge Check checkpoints. Learner-controlled Reveal Answer remains separate from the final scored Knowledge Check.
- Expanded the final Knowledge Check from 16 to 18 original five-option MCQs. Preserved existing question IDs, replaced checkpoint-duplicate questions and validated all correct-answer indices.
- Rechecked clinical photography purposes, standardisation, focal length/lens selection, aperture, shutter speed, depth of field, resolution, image formats, lighting and colour; face/neck, rhinoplasty, lip, body and breast series; operating-room photography; consent, privacy, secure storage, metadata and 3D imaging.
- Added the supplemental diver’s view, breast augmentation framing, intraoperative infection-control and generic-image practices, and questions on optical zoom, lens choice, shutter speed, colour calibration, dynamic rhinoplasty views, memory-card handling and 3D applications.
- Clarified that HIPAA is a US privacy framework and does not replace local law or institutional policy.
- Existing Study Room topic, pilot registration, renderer integration and Foundations order were preserved; no duplicate topic or route was created.
- Updated lesson version to 0.1.1, expanded the source crosswalk and added docs/content-reviews/PHOTOGRAPHY_REVIEW.md. Lesson status remains inspected / crosswalk status source-mapped. No dedicated Photography UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Complication prevention. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Latest Photography lesson code runs 47436980117 / 47437028732 / 47437112565, source-crosswalk run 47437168341, review-record run 47437225928 and roadmap run 47437235914 completed successfully; npm install, npm run build and npm run worker:check passed.


## 2026-12-05 — Complication Prevention implementation quality pass

- Reviewed the existing Foundations → Complication prevention lesson against Janis Essentials Chapter 15 (pp. 194–211) and Q&A Companion Chapter 15 (pp. 136–150), using the existing five Markdown source library.
- Preserved all 10 teaching sections and 10 section-level Knowledge Check checkpoints. Learner-controlled Reveal Answer remains separate from the final scored Knowledge Check.
- Expanded the final Knowledge Check from 16 to 18 original five-option MCQs. Preserved existing question IDs, replaced checkpoint-duplicate items and validated all correct-answer indices.
- Rechecked comorbidities, communication, smoking cessation and cotinine, nutrition, decolonisation, skin antisepsis, antibiotic timing and stewardship, VTE risk and Caprini assessment, WHO checklist, procedure-specific risk reduction and postoperative surveillance.
- Added details on alcohol-based skin-prep fire precautions, septorhinoplasty antibiotic stewardship, prone positioning and ocular/nerve risks, normothermia, silicone scar sheeting and the role/limitations of perioperative steroids after rhinoplasty.
- Existing Study Room topic, pilot registration, renderer integration and Foundations order were preserved; no duplicate topic or route was created.
- Updated lesson version to 0.1.1, expanded the source crosswalk and added docs/content-reviews/COMPLICATION_PREVENTION_REVIEW.md. Lesson status remains inspected / crosswalk status source-mapped. No dedicated Complication Prevention UEMS competency code was verified; none was invented. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Foundations topic:** Skin anatomy. Continue the current order; do not create a duplicate lesson or change Study Room navigation.
- Final code/structure CI runs 47438917984 and 47438974756 and source-crosswalk run 47439190797 completed successfully; npm install, npm run build and npm run worker:check passed.

## 2026-12-05 — Skin Anatomy implementation quality pass

- Reviewed the existing Skin & Soft Tissue → Skin anatomy lesson against Janis Essentials Chapter 16 (pp. 215–222), Q&A Companion Chapter 16 (pp. 151–157), and the UEMS 2024 Skin and Soft Tissue Surgery — Basic Sciences and Skin Assessment competency (p. 127), using the existing five Markdown source library.
- Found that all 10 existing teaching sections lacked section-level Knowledge Check records. Restored learner-controlled checkpoints and added a clinical-application section, bringing the lesson to 11 teaching sections and 11 section-level checkpoints.
- Confirmed that the shared LessonRenderer displays checkpoint questions while keeping expected answers and explanations hidden until Reveal answer is selected. Section checkpoints remain separate from the scored final Knowledge Check.
- Preserved all 18 final MCQ IDs and the five-option format; validated every answer index. Reviewed checkpoint overlap and revised the vascular checkpoint so it tests cutaneous plexus organisation rather than repeating the final question about epidermal nutrient diffusion.
- Added an oral challenge and clinical application of skin thickness, dermal quality, elasticity, actinic damage, tissue fragility, wound-healing history and the cutaneous vascular plexuses to reconstructive planning.
- Removed learner-facing source narration from lesson prose, tables and question explanations. Kept chapter provenance and UEMS mapping in internal metadata only.
- Reframed classical sensory-receptor associations with appropriate qualification and clarified that the hypodermis is not part of the skin proper.
- Updated the lesson version to 0.1.1 and the curriculum checklist to reflect core knowledge, anatomy, clinical application, recall and oral presentation. Added docs/content-reviews/SKIN_ANATOMY_REVIEW.md.
- Lesson status remains inspected / crosswalk status source-mapped. Regional vascular, neuronal and lymphatic maps remain assigned to relevant regional anatomy topics. Independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Skin & Soft Tissue topic:** Wound closure. Continue the visible Study Room order; do not create a duplicate lesson or change navigation.
- Automated CI verification for the lesson, crosswalk, review record and roadmap commits is pending.

## 2026-12-05 — Wound Closure section Knowledge Check restoration

- Audited the existing Wound Closure Study Room scaffold and preserved its current route, topic key and seven-section structure.
- Found that all seven teaching sections lacked independent section-level Knowledge Check checkpoints, although the lesson already contained 20 final MCQs.
- Added one checkpoint to each of the seven sections. The shared LessonRenderer keeps each answer and explanation hidden until the learner selects Reveal answer.
- Kept all seven section checkpoints independent from the scored final Knowledge Check.
- Preserved all 20 final MCQ IDs; validated five options and a valid correct-answer index for every question.
- Reviewed checkpoint coverage against the final MCQ bank to avoid exact stem repetition. Removed the separate oralChallenge prompt so the lesson follows the agreed teaching sections + section checkpoints + final Knowledge Check structure.
- Audited wound assessment, debridement endpoints, irrigation, primary/delayed-primary/secondary closure, layered closure, suture selection and patterns, eversion, staples, adhesives, strips, suture removal and complications.
- Checked learner-facing wording for source narration; no book, author, chapter, source-file or curriculum-reference wording remains in teaching content or question text.
- Retained the existing Essentials Chapter 17 and Q&A Companion Chapter 17 source mappings. Updated the Wound Closure curriculum content checklist and added docs/content-reviews/WOUND_CLOSURE_REVIEW.md.
- Lesson version updated to 0.1.1. Source status remains inspected; independent clinical approval and learning-ready/XP/mastery eligibility are not granted.
- **Next existing Skin & Soft Tissue topic:** Scar management. Continue the actual Study Room order in src/App.tsx; do not duplicate Wound Closure.
- Automated CI verification for the lesson, crosswalk, review record and roadmap commits pending.

## 2026-12-05 — Scar Management editorial and checkpoint-independence pass

- Continued the actual Study Room order after Wound Closure: Scar management. Preserved the existing lesson, route, topic key and seven-section structure.
- Confirmed that the existing Scar Management lesson already had seven section checkpoints and 15 final MCQs; did not add duplicate sections or questions.
- Found and corrected an awkward/incorrectly constructed opening paragraph on fetal versus adult wound healing, an incomplete keloid-treatment explanation and a malformed PDL evidence question stem.
- Rewrote the seven section checkpoints to avoid direct repetition of final MCQ stems. New checkpoint emphasis: fetal/adult wound-healing biology, typical scar distribution, VSS/POSAS components, tension reduction and edge eversion, intralesional-agent adverse effects, IPL/fat-grafting applications, and counselling before multimodal keloid treatment.
- Preserved all 15 final MCQ IDs and five-option format; validated every answer index.
- Confirmed learner-facing lesson and question wording contains no book, author, chapter, source-file or curriculum-reference narration.
- Retained Essentials Chapter 18 and Q&A Companion Chapter 18 source mapping. Updated the Scar Management curriculum content checklist and added docs/content-reviews/SCAR_MANAGEMENT_REVIEW.md.
- Lesson version updated to 0.1.1. Source status remains inspected; independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Skin & Soft Tissue topic:** Skin grafting. Continue the visible Study Room order; audit the existing lesson before making changes.
- Automated CI verification for the Wound Closure and Scar Management commits is pending.

## 2026-12-05 — Skin Grafting section Knowledge Check restoration

- Continued the actual Study Room order after Scar management: Skin grafting. Preserved the existing lesson, route, topic key and eight-section structure.
- Found that all eight teaching sections lacked independent section-level Knowledge Check checkpoints, while the final Knowledge Check already contained 18 questions.
- Added one checkpoint to each of the eight sections. The shared LessonRenderer keeps answers and explanations hidden until the learner selects Reveal answer.
- Kept all eight section checkpoints independent from the scored final Knowledge Check.
- Preserved all 18 final MCQ IDs; validated five options and a valid correct-answer index for every question.
- Removed learner-facing source narration from the meshing question stem.
- Reviewed graft classification, indications and recipient-bed requirements, STSG/FTSG selection, contraction, donor-site selection, graft-take sequence, meshing, fixation, FTSG preparation, donor-site care and graft failure.
- Retained Essentials Chapter 19 and Q&A Companion Chapter 19 source mappings. Updated the Skin Grafting curriculum content checklist and added docs/content-reviews/SKIN_GRAFTING_REVIEW.md.
- Lesson version updated to 0.1.1. Source status remains inspected; independent clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Skin & Soft Tissue topic:** Benign and Premalignant Skin Lesions. Audit the existing lesson before making changes; preserve the visible Study Room order.
- Automated CI verification for the Scar Management and Skin Grafting commits is pending.


## 2026-12-05 — Benign and Premalignant Skin Lesions checkpoint restoration

- Continued the existing Skin & Soft Tissue Study Room order after Skin grafting: Benign and Premalignant Skin Lesions. Preserved the existing lesson, route, topic key and ten-section structure.
- Restored one independent section-level Knowledge Check to each of the ten existing teaching sections. Answers and explanations remain hidden until the learner selects Reveal answer; the checkpoints remain separate from the scored final Knowledge Check.
- Preserved all 12 final MCQ IDs and verified that every question has exactly five options and a valid correct-answer index.
- Reviewed structured lesion assessment, melanocytic naevi, benign pigmented mimics, epidermal inclusion cysts, soft-tissue mass red flags, dermatofibroma, pilomatrixoma, pyogenic granuloma, actinic keratosis, Bowen disease, diagnostic biopsy and follow-up.
- Removed the separate oralChallenge block to retain the agreed lesson format: teaching sections + independent section checkpoints + final Knowledge Check.
- Confirmed learner-facing wording does not mention books, authors, chapter numbers, source files or curriculum documents. Source provenance remains in internal metadata only.
- Updated the Chapter 20 / UEMS source crosswalk and the internal review record at docs/content-reviews/BENIGN_PREMALIGNANT_SKIN_LESIONS_REVIEW.md.
- Lesson version updated to 2.0.1. Source status remains inspected / source-mapped; independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending.
- **Next existing Skin & Soft Tissue topic:** Melanoma. Continue the visible Study Room order; audit the existing lesson before making changes.
- Automated CI verification for the lesson, crosswalk, review record and roadmap commits is pending.


## 2026-12-05 — Melanoma clinical and implementation quality pass

- Continued the actual Skin & Soft Tissue Study Room order after Benign and Premalignant Skin Lesions: **Melanoma**. Preserved the existing topic, route, lesson key and all 11 teaching sections.
- Found that the 11 teaching sections had no independent section-level Knowledge Checks. Added one learner-controlled Reveal Answer checkpoint to each section; answers and explanations remain hidden until revealed and are separate from the scored final Knowledge Check.
- Preserved all 20 final MCQ IDs and the five-option format. Validated every correct-answer index and rewrote all 20 explanations so they explain the clinical reasoning rather than repeating the answer.
- Reviewed melanoma biology and subtypes, full-skin and nodal examination, diagnostic biopsy, Breslow thickness and pathology reporting, AJCC staging, stage-dependent imaging, wide excision margins, SLNB, clinically involved nodes, advanced systemic therapy, reconstruction and follow-up.
- Reconciled older textbook/Q&A recommendations with the current ESMO cutaneous melanoma guideline (2024 update, published 2025): AJCC 8 staging; stage-dependent imaging; WLE margins of 0.5 cm in situ, 1 cm for invasive tumours up to 2 mm and 2 cm for tumours >2 mm; SLNB thresholds; and no routine completion lymph-node dissection after positive SLNB.
- Kept the Q&A Companion's older completion lymphadenectomy statement out of learner-facing teaching because it is superseded by current European guidance. Added the ESMO guideline to internal lesson source metadata and the melanoma curriculum crosswalk; expanded the UEMS mapping to pp. 127–132.
- Updated the melanoma lesson to version 0.1.1. No separate Oral Challenge block was added. Learner-facing lesson and questions contain no book, author, chapter, source-file or curriculum-reference narration.
- Added `docs/content-reviews/MELANOMA_REVIEW.md`.
- Lesson status remains `inspected`; crosswalk status remains `source-mapped`. Independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending. Global Study Room UI audit remains deferred until the topic sequence is complete.
- **Next existing Skin & Soft Tissue topic:** Non-melanoma skin cancer. Audit its existing lesson before changing content; keep it separate from Melanoma and preserve the visible Study Room order.
- Automated CI verification for the lesson, crosswalk, review record and roadmap commits is pending.


## 2026-12-05 — Non-melanoma Skin Cancer implementation quality pass

- Continued the actual Skin & Soft Tissue Study Room order after Melanoma: **Non-melanoma skin cancer**. Preserved the existing topic, route, lesson key and all 12 teaching sections.
- Found that none of the 12 teaching sections had an independent section-level Knowledge Check. Added one learner-controlled Reveal Answer checkpoint to each section; answers and explanations remain hidden until revealed and separate from the scored final Knowledge Check.
- Preserved all 20 final MCQ IDs and the five-option format. During answer-key verification, found and corrected three incorrect `correctIndex` values: `bcc-q6`, `scc-q13` and `nmsc-q16`. Verified every final answer key matches its selected option.
- Removed learner-facing source narration from the BCC margin section and final risk-table question. The 4-mm margin is presented as a selected low-risk option, not a universal rule.
- Reviewed BCC and cSCC biology, focused history/examination, BCC subtypes and risk, Mohs and margin control, chronic-wound-associated cSCC, tumour/host risk factors, nodal and perineural imaging, advanced treatment, reconstruction and surveillance.
- Updated the curriculum content checklist and expanded the UEMS source mapping to pp. 127–132.
- Updated the lesson version to 0.1.1. No separate Oral Challenge block was added. Source status remains inspected / crosswalk status source-mapped; independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending.
- Added `docs/content-reviews/NON_MELANOMA_SKIN_CANCER_REVIEW.md`.
- Global Study Room UI audit remains deferred until the topic sequence is complete.
- **Next existing Skin & Soft Tissue topic:** Soft-tissue sarcoma. Audit its existing lesson before changing content; preserve its current route and keep it separate from DFSP.
- Automated CI verification for the lesson, crosswalk, review record and roadmap commits is pending.


## 2026-12-05 — Soft-tissue Sarcoma checkpoint restoration

- Continued the existing Skin & Soft Tissue Study Room order after Non-melanoma skin cancer: **Soft-tissue sarcoma**. Preserved the existing topic, route, lesson key and ten teaching sections.
- Added one independent learner-controlled Reveal Answer checkpoint to each of the ten sections. Answers and explanations remain hidden until revealed and separate from the scored final Knowledge Check.
- Preserved all 12 final MCQ IDs and the five-option structure.
- Removed the separate Oral Challenge block to follow the agreed Study Room lesson format.
- Reviewed clinical red flags, focused history and neurovascular examination, imaging, biopsy sequencing and tract planning, histology/grade/stage, hand and extremity subtypes, limb-sparing resection, radiotherapy/chemotherapy, MDT planning, reconstruction and follow-up.
- Retained the existing Essentials Chapter 96, Q&A Companion Chapter 96 and UEMS 2024 Sarcoma pages 142–144 source mapping. DFSP remains internal/crosswalk-only and no new topic or route was created.
- Updated lesson version to 1.0.1, `lastReviewed` to 2026-12-05 and added the checkpoint review to `docs/content-reviews/SOFT_TISSUE_SARCOMA_REVIEW.md`.
- Lesson remains inspected / source-mapped. Independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending. Global Study Room UI audit remains deferred until the topic sequence is complete.
- **Next existing Skin & Soft Tissue topic:** Burns. Audit the existing lesson before changing content; preserve its visible Study Room order.
- Automated CI verification for the lesson, review record and roadmap commits is pending.


## 2026-12-05 — Burns section checkpoint restoration
- Continued the existing Skin & Soft Tissue sequence at the next existing topic, **Burns**, after the Soft-tissue Sarcoma checkpoint.
- Audited the existing Burns Study Room lesson and preserved its topic, route, lesson key and 14 teaching sections.
- Added one independent learner-controlled Reveal Answer checkpoint to each of the 14 sections. Answers and explanations remain hidden until revealed and separate from the scored final Knowledge Check.
- Preserved all 20 final MCQ IDs and their five-option structure.
- Removed learner-facing wording that referred explicitly to a source; source attribution remains internal to source mapping and QA records.
- Updated `docs/content-reviews/BURNS_MCQ_REVIEW.md` with the checkpoint and wording audit.
- Burns remains inspected / source-mapped. Independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending. Global Study Room UI audit remains deferred until the topic sequence is complete.
- **Next existing Skin & Soft Tissue topic:** Vascular anomalies. Audit its existing lesson before changing content; preserve its visible Study Room order.
- Automated CI verification for the lesson, review record and roadmap commits is pending.


## 2026-12-05 — Vascular Anomalies section checkpoint restoration
- Continued the existing Skin & Soft Tissue sequence at **Vascular anomalies**, after Burns; preserved the existing topic key, route and 12-section lesson structure.
- Added one independent learner-controlled Reveal Answer checkpoint to each of the 12 teaching sections. Answers and explanations are separate from the scored final Knowledge Check.
- Preserved all 20 final Knowledge Check question IDs and five-option structures.
- Reframed the final handheld Doppler question to remove learner-facing UEMS/source references; internal source mapping remains.
- Structural verification: 12 sections, 12 checkpoints, 20 unique final question IDs; no source-attribution phrases in final question prompts.
- Added `docs/content-reviews/VASCULAR_ANOMALIES_REVIEW.md` with QA notes and outstanding specialist clinical checks.
- The lesson remains inspected / source-mapped; independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending. Global Study Room UI audit remains deferred until the topic sequence is complete.
- **Next existing Skin & Soft Tissue topic:** Congenital melanocytic nevi. Audit its existing lesson before changing content; preserve the visible Study Room order.
- Burns Build Check #2271 completed successfully (`npm install`, `npm run build`, and `npm run worker:check` all passed). Vascular Anomalies commit CI is pending verification.


## Standing product and audit rules — 2026-12-05

- **Audit-only default:** The Study Room lesson sequence has already been built. Subsequent roadmap passes are source-based quality audits, not rebuilds. Compare existing learner-facing content against the five project Markdown books and UEMS 2024 curriculum; report evidence, gaps, contradictions and uncertain points.
- **No silent content edits:** Do not rewrite, replace, add or remove clinical teaching information, MCQs, answer keys, checkpoints, sections, routes, topic keys or interactions during an audit. Preserve the completed Study Room. If a concrete correction appears necessary, document it and request explicit user approval before changing learner-facing content.
- **Keep internal source mapping internal:** Source IDs, chapter/page references and crosswalk metadata may be used for verification but must not appear as source-narrating learner-facing questions or explanations.
- **Future localization:** After the agreed content/audit work, translate the entire website and all learner-facing UI into Turkish as a separate planned phase; do not begin translation during the current audit.
- **Future iOS compatibility:** Include a dedicated iOS/mobile compatibility pass as a separate roadmap phase, covering responsive layouts, touch interactions, navigation, typography, safe areas and functional lesson/checkpoint flows. Do not treat the current audit as that pass.
- Keep the Global Study Room UI audit deferred until the topic sequence is complete, unless the user explicitly changes the order.


## 2026-12-05 — Congenital Melanocytic Nevi read-only audit started

- Began a source-based, read-only audit of the existing Congenital Melanocytic Nevi Study Room lesson.
- Preserved all learner-facing content and structure: no lesson text, question, answer, route, topic key, section or interaction was changed.
- Structural inventory: 12 teaching sections; 20 unique final Knowledge Check IDs; five options per final MCQ. No independent section-level Knowledge Check data is currently present in the inspected section objects; recorded as a finding only, not changed.
- Identified classification, melanoma-risk and neurocutaneous melanosis pathways for direct source verification. The underlying five Markdown books have not yet been independently cross-checked in this pass; source verification remains open.
- Added `docs/content-reviews/CONGENITAL_MELANOCYTIC_NEVI_REVIEW.md` as an audit record.
- **Audit mode reaffirmed:** no learner-facing content changes without explicit user approval. The Study Room is not to be rebuilt.
- Future separate phases: full-site Turkish localization and iOS compatibility audit. Neither is part of this current content audit.
- Global Study Room UI audit remains deferred until the topic sequence is complete.


## 2026-12-05 — Congenital Melanocytic Nevi source cross-check completed (read-only)

- Completed the direct cross-check against the five-source library: Essentials Ch.23, Q&A Companion Ch.23, Pearls of Wisdom Ch.67, UEMS 2024 Skin and Soft Tissue Surgery, and the 2014 Oral Board Study Guide (no CMN-specific case/content found in the latter).
- Confirmed UEMS pp.127–129 directly include giant melanocytic naevi, malignant-transformation risk, imaging, focused history, dermoscopy and biopsy competencies; pp.130–131 are broader primary skin-neoplasia content.
- Logged three source-comparison points without changing the lesson: (1) classification labels/cut-offs are overlapping and system-dependent; (2) source-specific risk estimates and early-childhood risk timing are omitted in favour of cautious non-numeric wording; (3) Essentials/Q&A provide more explicit CNS imaging recommendations and Q&A gives an early MRI timing window than the current lesson states. These require clinical/editorial reconciliation, not silent correction.
- The 20 final MCQs remain clinically framed; no learner-facing source/curriculum recall wording was identified. No content, answers, routes, section structure or interactions were modified.
- The lesson remains **audit-complete / specialist validation pending**, not clinically approved or learning-ready. No rebuild was performed.


## 2026-12-05 — CMN audit closure and sequence handoff

- Supersedes the earlier “source verification remains open” note: the five-source cross-check is now complete for the relevant available material. The 2014 Oral Board Study Guide contains no CMN-specific case/content.
- The actual visible Study Room order in `src/App.tsx` places **Congenital melanocytic nevi** last in Skin & Soft Tissue. The next existing topic is **Head and neck embryology** in Head & Neck.
- Continue with a read-only source audit of that existing lesson. Do not rebuild it or change learner-facing information without explicit approval.
- Documentation-only CI status: checked commit workflow associations; see handoff report for whether a workflow was triggered. The prior Vascular Anomalies code build remains successful.


## Section Knowledge Check standard — 2026-12-05

- Every existing Study Room teaching section should have its own independent section-level `checkpoint` with `question`, `expectedAnswer`, and `explanation`.
- The checkpoint answer and explanation must remain hidden until the learner activates **Reveal Answer**. The section checkpoint is separate from the final scored Knowledge Check.
- Checkpoint questions must test the section just taught, be source-supported, use natural learner-facing clinical language, and must not quote or reveal the final MCQ answer. Avoid exact or near-duplicate questions between section checkpoints and final MCQs.
- During each topic audit, inventory checkpoint coverage and add missing checkpoints when source-supported. Do not remove existing checkpoints. After the topic sequence audits, perform a retrospective coverage sweep across already-audited Study Rooms to close any missing checkpoint gaps before the Global Study Room UI audit.
- Preserve the final Knowledge Check IDs, options, answer keys, scoring and completion behaviour. Checkpoint additions must not inflate final MCQ counts or XP/completion metrics.


## 2026-12-05 — Head and Neck Embryology source audit

- Audited the existing `head-neck-embryology` Study Room against Essentials of Plastic Surgery Ch.24, Q&A Companion Ch.24 and relevant UEMS 2024 Craniofacial Surgery / Orthognathic Surgery requirements. The 2014 Oral Board Study Guide contained no directly relevant embryology chapter or passage. No separate Pearls of Wisdom chapter mapping was available in this lesson metadata.
- Preserved the existing 10-section order, section IDs, topic key, route, teaching text and final Knowledge Check (15 unique IDs, five options each).
- Added 10 independent section Knowledge Checks with Reveal Answer data, one per existing section, as explicitly requested. These are separate from the final scored Knowledge Check.
- Recorded source nuance: Q&A Companion uses potentially misleading “internal auditory canal” wording for a first-pouch derivative; the lesson's middle-ear cavity / auditory tube description is preferable. Also noted that arches IV and VI are grouped in one table row, a simplification that may need advanced-detail expansion if approved.
- No existing clinical teaching text or final MCQ was rewritten. Specialist clinical validation remains pending. See `docs/content-reviews/HEAD_AND_NECK_EMBRYOLOGY_REVIEW.md`.
- Future retrospective checkpoint-coverage sweep for previously audited topics is required after the sequential topic audits and before Global Study Room UI audit.


## 2026-12-05 — Head and Neck Embryology audit: fifth-source cross-check

- Added the directly relevant Pearls of Wisdom, 3rd ed., Chapter 49, pp.475–481, to the lesson's internal source metadata and source review record.
- Logged source-convention/depth differences without changing teaching text: five versus six conventional arches; the separate CN X branches and derivative details for arches IV and VI; the transient arch-II contribution to posterior tongue development; and variation in auricular hillock naming.
- Confirmed direct UEMS competency references on printed pages 60 and 73. Existing page 96 mapping remains unverified in this pass.
- The five-source review is now complete for the relevant available sources: Essentials, Q&A Companion, Pearls of Wisdom, UEMS 2024 and the 2014 Oral Board Study Guide (no relevant embryology passage found).


## 2026-12-05 — Head and Neck Embryology source-map correction

- Corrected the internal UEMS page references in both the lesson metadata and `sourceCrosswalk.ts` from pp.60, 96 to **pp.60, 73**, the directly verified curriculum passages. This is source metadata only; no learner-facing clinical information changed.


## 2026-12-05 — Surgical Treatment of Migraine Headaches source audit

- Audited the existing lesson against Essentials of Plastic Surgery Ch.25, Q&A Companion Ch.25, Pearls of Wisdom Ch.53 and UEMS 2024 printed p.92. The 2014 Plastic Surgery Case Review / Oral Board Study Guide was searched for “migraine”; no relevant content was found.
- Confirmed UEMS p.92 explicitly includes “principles of migraine surgery” under advanced knowledge in Nerve and Nerve-Related Disorders.
- Preserved all 11 existing sections, their IDs/order, the learner-facing teaching text, route and topic key. Added 11 independent section-level Knowledge Checks (question, expected answer, explanation) using the existing Reveal Answer data contract.
- Preserved all 15 final MCQ IDs, five-option structure, answer keys and explanations. No learner-facing source/curriculum attribution wording identified.
- Logged source comparison items without rewriting clinical content: historical relative contraindications (including pregnancy/nursing), specific complications (frontal facial nerve branch injury, nasal dryness, temporal hollowing), greater occipital multipoint release detail, and the decision not to use historical outcome percentages as guarantees.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. See `docs/content-reviews/MIGRAINE_SURGERY_REVIEW.md`.
- Next existing topic in the visible Head & Neck sequence: **Craniosynostosis**. Continue with a source audit of the existing lesson; do not rebuild it.


## 2026-12-05 — Craniosynostosis source audit

- Audited the existing lesson against Essentials of Plastic Surgery Ch.26, Q&A Companion Ch.26, Pearls of Wisdom Ch.60 and UEMS 2024 Craniosynostosis printed pp.63–64. The 2014 Plastic Surgery Case Review / Oral Board Study Guide was searched for “craniosynostosis”; no directly relevant case/text was found.
- Added the directly inspected Pearls of Wisdom chapter (pp.583–590) to the lesson's internal source metadata and the source crosswalk.
- Preserved all 10 existing sections, IDs/order, teaching text, topic key, route and final Knowledge Check (15 unique IDs, five options each). Added 10 independent section-level Knowledge Checks with question, expected answer and explanation.
- Source comparison notes logged without rewriting lesson text: additional ear/brow/cheek/chin signs for plagiocephaly differentiation; Pfeiffer genetic association; transorbital ultrasound/OCT; explicit globe subluxation management and family support; and facial bipartition as a named midface option.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. See `docs/content-reviews/CRANIOSYNOSTOSIS_REVIEW.md`.
- Next existing topic in visible Head & Neck order: **Craniofacial clefts**. Continue with read-only source audit of the existing lesson; do not rebuild it.


## 2026-12-05 — Craniofacial Clefts source audit

- Audited the existing lesson against Essentials of Plastic Surgery Ch.27, Q&A Companion Ch.27 and UEMS 2024 printed pp.66–67. Pearls of Wisdom contains only limited related mentions, not a dedicated cleft chapter. The 2014 Oral Board Study Guide contains general orofacial-cleft material but no Tessier/rare craniofacial-cleft case or chapter.
- Preserved all 12 existing sections, IDs/order, clinical teaching text, route and topic key. Added 12 independent section-level Knowledge Checks (question, expected answer and explanation).
- Preserved all 15 final MCQ IDs, five-option structure, answer keys and explanations. Corrected one learner-facing prompt in cleft-q12 from source/curriculum attribution (“UEMS expectations”) to neutral clinical wording; no clinical answer or options changed.
- Logged source comparison and local-protocol validation notes in `docs/content-reviews/CRANIOFACIAL_CLEFTS_REVIEW.md`. Specialist clinical validation remains pending.
- Next existing topic in visible Head & Neck order: **Distraction osteogenesis**. Continue with read-only source audit of the existing lesson; do not rebuild it.


## 2026-12-05 — Distraction Osteogenesis source audit

- Completed a read-only source audit of the existing Head & Neck Distraction Osteogenesis lesson against Janis Essentials Chapter 28 (pp. 357–362), Q&A Companion Chapter 28 (pp. 258–261), Pearls of Wisdom Chapter 64 (pp. 619–623), UEMS 2024 Craniofacial Surgery/Craniosynostosis requirements (printed pp. 63–64), and relevant Pierre Robin sequence material in the 2014 Oral Board Study Guide.
- Preserved all 11 teaching sections, section IDs/order, 11 existing section-level checkpoints, 15 final MCQ IDs/options/answer keys, topic key, route and interactions. No learner-facing content was changed.
- Confirmed the App topic order, pilot catalog registration, LessonRenderer wrapper, search-index entry and source-crosswalk node.
- Logged source-comparison observations: additional mandibular assessment and operative-planning detail; additional complication items in Pearls; cleft-related speech/velopharyngeal outcome nuance; UEMS outcome-study competency; device-removal imaging nuance; and older Pearls age-related cautions requiring clinical reconciliation.
- Structural inventory: 11/11 sections have checkpoints; 15 final MCQs have unique IDs and five options each. Several checkpoints substantially overlap final MCQs (definition/q1, regenerate/q2, soft-tissue histogenesis/q4, consolidation/q15, midface indication/q9, external-device advantage/q8, complications/q13; rate/rhythm also overlaps q6/q7). This is recorded for approval before any learner-facing edits.
- Review record: `docs/content-reviews/DISTRACTION_OSTEOGENESIS_REVIEW.md`.
- Status remains source-inspected/source-mapped; independent specialist clinical validation is pending. Read-only audit; CI was not run.
- **Next existing topic in visible Head & Neck order: Cleft lip.** Continue with a read-only source audit; do not change learner-facing content without explicit approval.


## 2026-12-05 — Cleft Lip source audit and checkpoint coverage

- Audited the existing Cleft Lip lesson against Janis Essentials Chapter 29 (pp. 363–375), Q&A Companion Chapter 29 (pp. 262–267), Pearls of Wisdom Chapter 61 (pp. 595–602), UEMS 2024 Cleft Lip/Palate requirements (printed pp. 52–54), and the 2014 Oral Board Study Guide Chapters 11–12.
- Preserved all 12 existing teaching sections, IDs/order, topic key, route and clinical teaching prose.
- Added 12 independent section Knowledge Checks (one per existing section), each with question, expected answer and explanation using the existing Reveal Answer interaction. These remain separate from the final scored Knowledge Check.
- Preserved all 15 final MCQ IDs, options, correct indices and clinical answers. Reworded the learner-facing prompts/explanations in cleftlip-q13 and cleftlip-q14 to remove explicit UEMS/curriculum attribution; internal source metadata remains.
- Added Pearls of Wisdom Chapter 61 and Oral Board Study Guide Chapters 11–12 to the lesson's internal source metadata. Confirmed App topic order, pilot catalog registration, LessonRenderer wrapper and search-index entry.
- Logged source gaps without rewriting teaching prose: operative markings and stepwise sequence, bilateral cleft flap detail, presurgical technique specifics, gingivoperiosteoplasty nuance, cleft-team composition/safeguarding, paediatric airway readiness, outcome measurement, and deeper secondary repair options.
- Review record: `docs/content-reviews/CLEFT_LIP_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- Build check was triggered by the lesson commit; final status to be appended after the workflow completes.
- **Next existing topic in visible Head & Neck order: Cleft palate.** Continue sequentially with the same source-first method.


## 2026-12-05 — Cleft Palate source audit and checkpoint coverage

- Audited the existing Cleft Palate lesson against Janis Essentials Chapter 30 (pp. 376–388), Q&A Companion Chapters 30–31 (pp. 271–283), Pearls of Wisdom Chapters 61–63 (pp. 595–618), UEMS 2024 Cleft Lip/Palate requirements (printed pp. 55–57), and the 2014 Oral Board Study Guide Chapter 13.
- Preserved all 14 existing teaching sections, IDs/order, topic key, route and clinical teaching prose.
- Added 14 independent section Knowledge Checks (one per existing section), each with question, expected answer and explanation using the existing Reveal Answer interaction. These remain separate from the final scored Knowledge Check.
- Preserved all 15 final MCQ IDs, options, correct indices and clinical answers. Reworded the learner-facing prompt/explanation for cleftpalate-q14 to remove explicit UEMS/curriculum attribution and replaced its learner-facing UEMS tag with a clinical tag; internal source metadata remains.
- Added the Q&A Companion VPI chapter, Pearls of Wisdom Chapters 61–63 and Oral Board Study Guide Chapter 13 to the lesson's internal source metadata.
- Confirmed App topic order, pilot catalog registration, LessonRenderer wrapper and search-index entry.
- Logged source gaps without rewriting teaching prose: principal soft-palate arterial supply; VPI terminology and closure patterns; internal carotid medialisation and preoperative vascular imaging before pharyngeal flap; pharyngeal flap haemorrhage risk; CAPS-A/speech outcome measurement; detailed operative marking and layer-specific steps; fistula definition/context; and selected PRS airway options.
- Review record: `docs/content-reviews/CLEFT_PALATE_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- Build check was triggered by the lesson update; final status to be appended after the workflow completes.
- **Next existing topic in visible Head & Neck order: Pierre Robin sequence.** Continue sequentially with the same source-first method.


## 2026-12-05 — Pierre Robin Sequence source audit and checkpoint coverage

- Audited the existing PRS lesson against Janis Essentials Chapter 30 (pp. 376–388), Q&A Companion Chapters 28 and 30 (pp. 260–261 and p. 278), Pearls of Wisdom Chapters 59 and 64 (pp. 575–582 and pp. 619–624), the 2014 Oral Board Study Guide Chapter 13 (p. 56), the supplementary EBOPRAS Cases 7–62 Case 18 deck (p. 7), and UEMS 2024 broad Cleft/Craniofacial competencies (printed pp. 52–67).
- Preserved all 13 existing teaching sections, IDs/order, topic key, route and clinical teaching prose.
- Added 13 independent section Knowledge Checks (one per existing section), each with question, expected answer and explanation using the existing Reveal Answer interaction. These remain separate from the final scored Knowledge Check.
- Preserved all 15 final MCQ IDs, options, correct indices and clinical answers. No learner-facing source attribution was found.
- Corrected source provenance: the previous metadata incorrectly identified “Case 18: Pierre Robin Sequence” as part of the 2014 Case Review. The explicit Case 18 material is from the separate EBOPRAS Cases 7–62 deck; the 2014 Case Review discusses PRS within Chapter 13: Cleft Palate. Updated internal metadata and affected MCQ source IDs.
- Added Janis Essentials Chapter 30, Q&A Companion Chapter 28, Pearls of Wisdom Chapters 59 and 64, and Case Review Chapter 13 to the internal source mapping.
- Confirmed App topic order, pilot catalog registration, LessonRenderer wrapper and search-index entry.
- Logged source gaps/nuances without rewriting teaching prose: explicit subglottic obstruction contraindication for TLA/MDO; age-related MDO caution versus neonatal airway exception; detailed MDO indications; TLA complication provenance; gastrostomy threshold/source support; selected MDO complications; and limits of fixed protocols/percentages.
- Logged two final MCQ overlap pairs (prs-q02/q04 and prs-q05/q13) for a separate approved question-quality pass; no final MCQs were changed.
- Review record: `docs/content-reviews/PIERRE_ROBIN_SEQUENCE_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2311 completed successfully.
- **Next existing topic in visible Head & Neck order: Facial trauma.** Continue sequentially with the same source-first method.


## 2026-12-05 — Facial Trauma source audit

- Audited the existing initial-assessment lesson against Janis Essentials Chapter 35 (pp. 444–449), Q&A Companion Chapter 35 (pp. 315–324), Pearls of Wisdom Chapter 46 (pp. 443–454), Case Review 2014 Section I Chapters 1–4 (general assessment only), and UEMS 2024 Craniomaxillofacial Trauma (printed pp. 70–73).
- Preserved all 13 teaching sections, 13 existing checkpoints, 15 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls and Case Review as supporting source metadata. Verified the UEMS mapping and changed its internal flags from not-inspected/not-verified to inspected/verified, with the exact Craniomaxillofacial Trauma section and printed pages.
- Confirmed direct App.tsx import/render through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry. This is a direct lesson, not a pilot catalog lesson.
- Logged UEMS/source gaps: focused nasal/septal examination, epistaxis/septal haematoma, dental avulsion/subluxation, white-eye blow-out, lacrimal apparatus, foreign bodies embedded in bone, and carotid-cavernous fistula warning signs.
- Logged 8 section-checkpoint/final-MCQ overlap pairs and broad overlap between ft-q01 and ft-q15. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/FACIAL_TRAUMA_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2321 completed successfully.
- **Scope note:** “Facial fractures” and “Mandibular fractures” are present in the visible App topic list but remain outside this audit sequence under the existing PLASTQUEST scope decision. The Head & Neck audit sequence must include the dedicated **Facial fractures** and **Mandibular fractures** lessons; do not treat them as out of scope.


## 2026-12-05 — Nasal Reconstruction source audit

- Audited the existing nasal reconstruction lesson against Janis Essentials Chapter 41 (pp. 549–565), Q&A Companion Chapter 41 (pp. 375–381), Pearls of Wisdom Chapters 55 (pp. 533–541) and 79 (pp. 761–764), Case Review 2014 Chapter 7 (pp. 45–47), and UEMS 2024 site-specific head and neck reconstruction requirements (pp. 106–107).
- Preserved all 15 teaching sections, 15 existing checkpoints, 20 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapters 55/79 and Case Review Chapter 7 to internal source metadata; existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry. This is a direct lesson, not a pilot catalog lesson.
- Logged source gaps/nuances: detailed multi-plane forehead flap elevation, three-stage timing example, composite graft size/vascularity limit, skin-graft site restriction, bilobed flap geometry, nasolabial colour/contour limitations, cartilage graft handling, conflicting forehead donor-site recommendations, and advanced lining options including FAMM/free flaps.
- Logged 11 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/NASAL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2326 completed successfully.
- **Next existing eligible Head & Neck topic in visible App order: Eyelid reconstruction.** Facial-fracture topics are required curriculum topics and must be audited in their own lesson sequence.


## 2026-12-05 — Eyelid Reconstruction source audit

- Audited the existing eyelid reconstruction lesson against Janis Essentials Chapter 40 (pp. 529–547), Q&A Companion Chapter 40 (pp. 364–371), Pearls of Wisdom Chapter 78 (pp. 751–760), and UEMS 2024 adjacent orbital/aesthetic periocular competencies (printed pp. 68–69 and 19–21).
- Preserved all 15 teaching sections, 15 existing checkpoints, 15 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapter 78 to internal source metadata.
- Corrected UEMS mapping: pp. 19–21 are adjacent aesthetic periocular competencies, not a direct eyelid-defect reconstruction module. Added the separate Orbital Surgery eyelid anatomy/malposition mapping (pp. 68–69) and clarified that UEMS 2024 has no dedicated eyelid-defect reconstruction module.
- Searched the 2014 Case Review; no directly relevant eyelid reconstruction chapter/case was identified, so no Case Review mapping was invented.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged missing Hewes flap detail, 9 checkpoint/final-MCQ overlap pairs and the Hughes flap division timing range across sources. No learner-facing teaching text, checkpoint or MCQ was changed.
- Review record: `docs/content-reviews/EYELID_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2329 completed successfully.
- **Next existing Head & Neck topic in visible App order: Ear reconstruction.**


## 2026-12-05 — Pierre Robin Sequence source audit

- Audited the existing Pierre Robin Sequence lesson against Janis Essentials Chapter 30 (pp. 376–388), Q&A Companion Chapters 30 (p. 278) and 28 (pp. 260–261), Pearls of Wisdom Chapters 59 (pp. 577–580) and 64 (pp. 619–624), EBOPRAS Cases 7–62 Case 18 (p. 7), and UEMS 2024 broad Cleft Lip/Palate and Craniofacial competencies (pp. 52–67).
- Preserved all 13 teaching sections, IDs/order, topic key, pilot wrapper, route and clinical teaching prose.
- Added 13 independent section Knowledge Checks (one per existing section), each with question, expected answer and explanation using the existing Reveal Answer interaction. These remain separate from the final scored MCQ bank.
- Preserved all 15 final MCQ IDs, options, correct indices and clinical answers. No learner-facing source/curriculum attribution was found.
- Verified pilot catalog registration, shared LessonRenderer wrapper, lessonSearchIndex entry, App topic list and sourceCrosswalk entry.
- Removed an unverified source metadata attribution to Plastic Surgery Case Review: Oral Board Study Guide (2014), Chapter 13, p. 56. Verified Case 18 mapping to EBOPRAS Cases 7–62 Last Minute Recall, p. 7.
- Logged source gaps/nuances without rewriting teaching prose: explicit subglottic obstruction contraindication for TLA/MDO; single-source 70% mild-case estimate; avoid categorical MDO superiority or guaranteed tracheostomy avoidance; do not universalise the case PDF's 1-day latency/2 mm-per-day/4–8-week protocol; historical catch-up-growth argument requires balanced contemporary evidence; TLA complication evidence needs additional source confirmation; CT radiation and modality selection; UEMS mapping is broad, not a dedicated PRS protocol.
- Review record: `docs/content-reviews/PIERRE_ROBIN_SEQUENCE_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2314 passed after checkpoint update; #2332 passed after the source-metadata cleanup; #2335 passed after the audit/roadmap documentation update.
- **Next eligible Head & Neck topic in the existing audit sequence: Lip reconstruction.** Facial trauma, Nasal reconstruction, Eyelid reconstruction and Ear reconstruction have already been audited; Facial fractures and Mandibular fractures are required curriculum topics; audit them in their own lesson sequence.


## 2026-12-05 — Ear Reconstruction source audit

- Audited the existing ear reconstruction lesson against Janis Essentials Chapters 32, 33 and 43 (pp. 400–429 and 577–589), Q&A Companion Chapter 43 (pp. 397–405), Pearls of Wisdom Chapters 66 (pp. 635–642), 77 (pp. 743–750) and 93 (pp. 881–883), Case Review 2014 Chapters 9 (pp. 37–40) and 14 (pp. 59–63), and UEMS 2024 Ear Anomalies/Ear Reconstruction (pp. 76–77).
- Preserved all 18 teaching sections, 18 existing checkpoints, 20 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapters 66/77/93 and Case Review Chapters 9/14 to the lesson's internal source metadata.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source gaps/nuances: technique-dependent microtia timing, BAHA and canal/middle-ear sequencing, Jahrsdoerfer criteria, early neonatal ear molding, named partial-defect options/thresholds and additional otoplasty techniques.
- Logged 12 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/EAR_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2336 completed successfully.
- **Next existing Head & Neck topic in visible App order: Lip reconstruction.**


## 2026-12-05 — Lip Reconstruction source audit

- Audited the existing lip reconstruction lesson against Janis Essentials Chapter 44 (pp. 590–604), Q&A Companion Chapter 44 (pp. 400–407), Pearls of Wisdom Chapters 55 (pp. 543–545) and 82 (pp. 785–792), Case Review 2014 Chapter 6 (pp. 26–28), and UEMS 2024 Reconstruction of Specific Head and Neck Sites (pp. 106–107).
- Preserved all 15 teaching sections, 15 existing checkpoints, 15 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapters 55/82 and Case Review Chapter 6 to internal source metadata. Refined UEMS mapping to include the direct site-specific head-and-neck reconstruction competency (pp. 106–107), retaining adjacent aesthetic lip coverage (pp. 19–21).
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source gaps/nuances: FAMM flap for wet vermilion, Gillies fan flap, Schuchardt flap, dry-versus-wet vermilion, upper/lower lip functional distinction, radial forearm with palmaris longus sling, variable primary-closure thresholds, bilateral Karapandzic plus Abbe for selected upper-lip defects, postoperative splinting and Abbe dimensions.
- Logged 10 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/LIP_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2344 completed successfully.
- **Next existing Head & Neck topic in visible App order: Mandibular reconstruction.**


## 2026-12-05 — Mandibular Reconstruction source audit

- Audited the existing mandibular reconstruction lesson against Janis Essentials Chapter 45 (pp. 605–614), Q&A Companion Chapter 45 (pp. 408–415), Pearls of Wisdom Chapter 80 (pp. 765–776), and UEMS 2024 Craniomaxillofacial/Head & Neck/Microsurgery competencies (printed pp. 68–74, 96–109, 121–124).
- Preserved all 14 teaching sections, 14 existing checkpoints, 15 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapter 80 to internal source metadata. Searched the 2014 Case Review; no directly relevant mandibular reconstruction case/chapter was identified, so no Case Review mapping was invented.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source gaps/nuances: variable nonvascularised graft length thresholds; condylar reconstruction options and implant risks; dental implant dimensions and primary osseointegration criteria; ORN detail; fibula harvest measurements/perforator anatomy; and advanced chimeric composite flap options.
- Logged 11 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/MANDIBULAR_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2350 completed successfully.
- **Next existing Head & Neck topic in visible App order: Pharyngeal and oesophageal reconstruction.**


## 2026-12-05 — Pharyngeal and Oesophageal Reconstruction source audit

- Audited the existing lesson against Janis Essentials Chapter 46 (pp. 615–630), Q&A Companion Chapter 46 (pp. 416–426), Pearls of Wisdom Chapter 52 (pp. 509–516), and UEMS 2024 Head & Neck reconstruction/Microsurgery competencies (printed pp. 96–109, 121–124).
- Preserved all 14 teaching sections, 14 existing checkpoints, 15 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapter 52 to internal source metadata. Searched the 2014 Case Review; no directly relevant pharyngoesophageal reconstruction case/chapter was identified, so no Case Review mapping was invented.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: free jejunum ischaemia sensitivity and anastomosis-before-insetting sequence; full frozen-neck recipient-vessel alternatives; carotid rupture risk during frozen-neck dissection; pectoralis indications; and staggered anastomosis to reduce stricture.
- Logged 9 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/PHARYNGEAL_OESOPHAGEAL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2356 completed successfully.
- **Next existing Head & Neck topic in visible App order: Facial reanimation.**


## 2026-12-05 — Lip Reconstruction source audit

- Audited the existing Lip Reconstruction lesson against Janis Essentials Chapter 44 (pp. 590–604), Q&A Companion Chapter 44 (pp. 400–407), Pearls of Wisdom Chapters 55 (pp. 543–545) and 82 (pp. 785–792), Case Review 2014 Chapter 6 (pp. 26–28), EBOPRAS Interactive Case Deck Case 8, EBOPRAS Critical Errors Case 08 (p. 2), and UEMS 2024 direct head-and-neck site reconstruction plus adjacent aesthetic-lip competencies (pp. 106–107 and 19–21).
- Preserved all 13 teaching sections, IDs/order, 13 existing section checkpoints, 15 final MCQs, IDs, options, correct indices, topic key, route and clinical teaching prose.
- Added Pearls Chapters 55/82 and EBOPRAS Case 8 / Critical Errors Case 08 to internal source metadata; retained verified Janis, Q&A Companion, Case Review and UEMS mappings.
- Confirmed direct App topic, lessonSearchIndex import/list registration and sourceCrosswalk entry. No pilot wrapper is expected for this direct lesson.
- Confirmed no identical checkpoint/final-MCQ prompt wording and no learner-facing source/curriculum attribution. Related concepts are reinforced across both assessment layers and are recorded in the review.
- Logged source gaps/nuances without rewriting teaching prose: upper/lower lip primary-closure thresholds; Gillies/McGregor/Schuchardt options; FAMM flap for wet vermilion; radial forearm with palmaris longus sling; explicit Abbe/Estlander donor-side pedicle wording; Abbe flap sensory recovery; Bernard–Burow aesthetic trade-offs; and tumour-specific rather than universal oncologic margins.
- Review record: `docs/content-reviews/LIP_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check **#2351** completed successfully after the source-metadata update.
- **Next not-yet-audited eligible Head & Neck topic in visible App order: Facial reanimation.** Facial trauma, Nasal reconstruction, Eyelid reconstruction, Ear reconstruction, Lip reconstruction, Mandibular reconstruction and Pharyngeal/Oesophageal reconstruction have already been audited; Facial fractures and Mandibular fractures are required curriculum topics; audit them in their own lesson sequence.


## 2026-12-05 — Facial Reanimation source audit

- Audited the existing lesson against Janis Essentials Chapter 47 (pp. 633–654), Q&A Companion Chapter 47 (pp. 428–438), Pearls of Wisdom Chapters 53 (pp. 517–526) and 95 (pp. 899–901), Case Review 2014 Chapter 20 (pp. 85–90), and UEMS 2024 Facial Reanimation/Microsurgery competencies (printed pp. 108–109, 121–124).
- Preserved all 16 teaching sections, 16 existing checkpoints, 20 final MCQs, IDs, answer keys, topic key, route and clinical teaching prose.
- Added Pearls Chapters 53/95, Case Review Chapter 20 and UEMS Microsurgery pp. 121–124 to internal source metadata.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: motor-endplate viability range (Case Review 12–24 months versus lesson's broad three-year guide), ENoG/EMG timing, Tinel monitoring of cross-face graft growth, sural graft reversal, synkinesis surgery and advanced gracilis inset details.
- Logged 12 section-checkpoint/final-MCQ overlap pairs. No existing checkpoint or MCQ was edited.
- Review record: `docs/content-reviews/FACIAL_REANIMATION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2364 completed successfully.
- **Next existing Head & Neck topic in visible App order: Nasal trauma.**


## 2026-12-05 — Nasal Trauma Head & Neck alias verification

- Confirmed the Head & Neck topic `Nasal trauma` and Trauma & Emergency topic `Nasal and ear trauma` both render the same `nasalTraumaLesson` in `src/App.tsx`; the search index has one shared lesson entry.
- The combined nasal/ear trauma lesson was already source-inspected and audited during Trauma & Emergency. No second lesson audit or duplicate MCQ set was created.
- Recorded the cross-world alias/category duplication in `docs/content-reviews/NASAL_AND_EAR_TRAUMA_REVIEW.md`. No route/category change was made.
- **Next unique Head & Neck topic in visible App order: Principles of head and neck cancer: staging and management.**


## 2026-12-05 — Head & Neck Cancer staging and management audit

- Audited the existing lesson against Janis Essentials Chapter 38 (pp. 505–516), Q&A Companion Chapter 38 (pp. 344–353), Pearls of Wisdom Chapters 50 (pp. 483–490) and 51 (pp. 491–508), UEMS 2024 Non-skin-related Neoplasia of the Head & Neck (pp. 102–103), and the current AJCC Version 9 staging system.
- Added 14 independent section-level Knowledge Check checkpoints (one per section). Preserved all 20 final MCQs, IDs, answer keys, topic key, route and existing teaching prose.
- Added Pearls Chapters 50/51 and the official AJCC Version 9 current-staging reference to internal source metadata. Searched the 2014 Case Review; no directly relevant general head and neck cancer staging/management case was identified.
- **Critical currentness finding:** the lesson's blanket AJCC 8th-edition statement is outdated for nasopharynx (Version 9 from 2025), HPV-associated oropharynx and major salivary glands (Version 9 from 1 January 2026). Other sites remain AJCC 8 until replaced. No staging text or answer key was changed pending approval.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Review record: `docs/content-reviews/HEAD_NECK_CANCER_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2377 completed successfully.
- **Next existing Head & Neck topic in visible App order: Scalp and calvarial reconstruction.**


## 2026-12-05 — Facial Reanimation source audit

- Audited the existing Facial Reanimation lesson against Janis Essentials Chapter 47 (pp. 633–654), Q&A Companion Chapter 47 (pp. 428–438), Pearls of Wisdom Chapters 47 (pp. 457–464) and 48 (pp. 465–474), Case Review 2014 Chapter 20 (pp. 85–90), and UEMS 2024 Facial Reanimation/Microsurgery competencies (printed pp. 108–109 and 121–124).
- Preserved all 16 teaching sections, IDs/order, topic key, route and clinical teaching prose.
- Preserved all 20 final MCQ IDs, options, correct indices and clinical answers.
- Corrected two inaccurate Pearls metadata mappings: Chapters 53 and 95 were not facial reanimation; replaced them with verified Chapters 47 and 48.
- Removed explicit UEMS/curriculum attribution from learner-facing MCQ fr-q19; its options, correct index and clinical answer remain unchanged.
- Found an exact duplicate between the ocular-protection section checkpoint and final MCQ fr-q16. Reworded that section checkpoint to test corneal sensation as a distinct risk-assessment point; final MCQ unchanged. All 16 section checkpoints remain present.
- Confirmed direct App rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances without rewriting teaching prose: Janis' approximate 3-year native-muscle viability guide versus Pearls' >18-month dynamic reconstruction framing; primary cross-face graft versus use to power free muscle; Pearls' 72-hour exploration recommendation after selected sharp lacerations; and eFACE as a possible newer regional outcome measure.
- Review record: `docs/content-reviews/FACIAL_REANIMATION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2370 passed after the source-provenance correction; Build check #2374 was triggered by the learner-facing question/checkpoint refinement and is pending final verification.
- **Next unique, not-yet-audited Head & Neck topic in visible App order: Velopharyngeal dysfunction.** Nasal trauma is an alias of the already-audited Nasal and Ear Trauma lesson; Surgical Treatment of Migraine Headaches and Principles of Head & Neck Cancer have already been audited. Facial fractures and Mandibular fractures are required curriculum topics; audit them in their own lesson sequence.


## 2026-12-05 — Scalp and Calvarial Reconstruction audit

- Audited the existing lesson against Janis Essentials Chapter 39 (pp. 517–529), Q&A Companion Chapter 39 (pp. 354–363), Pearls of Wisdom Chapters 55 (pp. 549–550) and 81 (pp. 777–784), Case Review 2014 Chapter 41 (pp. 172–173), and UEMS adjacent aesthetic scalp/microsurgery competencies (pp. 19–20, 121–124).
- Added 16 independent section-level Knowledge Check checkpoints (one per section). Preserved all 20 final MCQs, IDs, answer keys, topic key, route and existing teaching prose.
- Added Pearls Chapters 55/81 and Case Review Chapter 41 to internal source metadata.
- Corrected UEMS mapping: pp. 19–20 are adjacent aesthetic scalp competencies, not a dedicated scalp/calvarial reconstruction module. Added general UEMS microsurgery competencies (pp. 121–124).
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: one artery/one vein versus one artery/two veins for scalp replantation; replantation preparation; staged management of infected cranioplasty; pericranial flap use; additional free-flap options; free-flap positioning; split-calvarial harvest hazards; and 20% scalp-expansion overcorrection.
- Logged four incomplete-sentence/grammar issues in existing teaching prose. No existing teaching text or final MCQ was edited.
- Review record: `docs/content-reviews/SCALP_CALVARIAL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2387 completed successfully.
- **Next existing Head & Neck topic in visible App order: Cheek reconstruction.**


## 2026-12-05 — Cheek Reconstruction audit

- Audited the existing cheek reconstruction lesson against Janis Essentials Chapter 42 (pp. 568–576), Q&A Companion Chapter 42 (pp. 383–391), Pearls of Wisdom Chapter 55 (pp. 545–548), Case Review 2014 Chapter 10 (pp. 41–44) and UEMS 2024 Head & Neck site-specific reconstruction competencies (pp. 96–99).
- Added 16 independent section-level Knowledge Check checkpoints (one per section). Preserved all 20 final MCQs, IDs, answer keys, topic key, route and existing teaching prose.
- Added Pearls Chapter 55 and Case Review Chapter 10 to internal source metadata.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: parotid duct injury repair/stenting and salivary fistula management; facial nerve branch repair/grafting; cervicofacial plane trade-offs; submental pedicle contraindications; cervicopectoral reach; tissue expansion schedule; and lining selection for full-thickness defects.
- Review record: `docs/content-reviews/CHEEK_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- Initial Build check #2393 failed due unrelated syntax errors in the VPD lesson; the subsequent full current-main Build check #2401 passed, including the cheek lesson.
- **Next existing Head & Neck topic in visible App order: Face transplantation.**


## 2026-12-05 — Velopharyngeal Dysfunction source audit

- Audited the existing VPD pilot lesson against Janis Essentials Chapter 31 (pp. 389–399), Q&A Companion Chapter 31 (pp. 281–288), Pearls of Wisdom Chapters 62 (pp. 603–612) and 63 (pp. 613–618), and UEMS 2024 Secondary Speech Surgery competencies (printed pp. 56–57).
- Preserved all 13 teaching sections, IDs/order, topic key, pilot wrapper, route and clinical teaching prose.
- Added 13 independent section Knowledge Checks (one per existing section), each with question, expected answer and explanation using the shared Reveal Answer interaction. The final 15 MCQs, IDs, options, correct indices and clinical answers were preserved.
- Removed explicit UEMS/curriculum attribution from learner-facing section text and MCQs q10/q15; internal source metadata remains. No identical section-checkpoint/final-MCQ prompts were found.
- Added Pearls Chapters 62/63 to internal source metadata. Confirmed pilot catalog registration, LessonRenderer wrapper, lessonSearchIndex entry, App topic and sourceCrosswalk entry.
- Logged source gaps without rewriting clinical teaching prose: detailed closure-pattern-to-procedure algorithm; circular versus sphincteric nomenclature; full posterior pharyngeal flap layers; explicit carotid medialisation/MRA considerations in 22q11; postoperative OSA risk factors; detailed sphincter pharyngoplasty anatomy/Hynes-Orticochea distinctions; posterior wall augmentation limitations; and age/cooperation considerations for instrumental testing.
- Review record: `docs/content-reviews/VELOPHARYNGEAL_DYSFUNCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2392 initially failed due to a string-escaping error; the follow-up syntax correction passed in Build check #2396.
- **Next eligible Head & Neck topic in visible App order: Microtia.** Nasal trauma is an alias of the already-audited Nasal and Ear Trauma lesson; Surgical Treatment of Migraine Headaches, Principles of Head & Neck Cancer, and Velopharyngeal Dysfunction are audited. Facial fractures and Mandibular fractures are required curriculum topics; audit them in their own lesson sequence.


## 2026-12-05 — Face Transplantation audit

- Audited the existing face transplantation lesson against Janis Essentials Chapter 48 (pp. 656–663), Q&A Companion Chapter 48 (pp. 439–444), Pearls of Wisdom Chapter 75: Vascular Composite Allotransplantation (pp. 727–732), and UEMS 2024 general microsurgery/MDT competencies.
- Added 15 independent section-level Knowledge Check checkpoints (one per section). Preserved all 20 final MCQs, IDs, answer keys, topic key, route and existing teaching prose.
- Added Pearls Chapter 75 to internal source metadata. Searched the 2014 Case Review; no directly relevant face-transplantation case/chapter was identified.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: UEMS has no dedicated face-transplantation syllabus item; Pearls is a general VCA chapter; FACES is not a validated standalone selection tool; lifelong immunosuppression, rejection surveillance, donor procurement and graft-loss salvage require careful counselling.
- Review record: `docs/content-reviews/FACE_TRANSPLANTATION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2401 completed successfully.
- **Next existing Study Room topic after Head & Neck: Breast anatomy and embryology.**


## 2026-12-05 — Microtia audit

- Audited the existing Microtia lesson against Janis Essentials Chapter 32 (pp. 400–414), Q&A Companion Chapter 32 (approximately pp. 289–292), Pearls of Wisdom Chapters 66 (pp. 635–642), 77 (pp. 743–750) and 93 (pp. 881–883), Case Review 2014 Chapter 14 (pp. 59–63), and UEMS 2024 Ear Anomalies/Ear Reconstruction (pp. 75–77).
- Added 13 independent section-level Knowledge Check checkpoints (one per section). Preserved all 15 final MCQs and answer keys.
- Added Pearls Chapters 66/77/93 and Case Review Chapter 14 to internal source metadata.
- Reworded two MCQ prompts to remove learner-facing UEMS attribution; clinical target, options, correct index and explanation remain unchanged.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source gaps/nuances: Jahrsdoerfer score and canal-reconstruction criteria; BAHA/canal/auricular sequencing; and technique-dependent reconstruction timing.
- Recorded a cross-lesson timing discrepancy: Microtia lesson 6–10 years versus Ear Reconstruction lesson 10–12 years. Source protocols vary by technique (Brent around 6; Nagata generally ≥10; Pearls includes 6–7 and 9–10+). No teaching text changed.
- Review record: `docs/content-reviews/MICROTIA_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2410 completed successfully.
- **Next existing Head & Neck topic in visible App order: Prominent ear.**


## 2026-12-05 — Prominent Ear audit

- Audited the existing Prominent Ear lesson against Janis Essentials Chapter 33 (pp. 415–429), Q&A Companion Chapter 33 (pp. 296–303), Pearls of Wisdom Chapters 7 (pp. 51–58), 66 (pp. 635–642) and 93 (pp. 881–883), and UEMS 2024 Otoplasty/Ear Anomalies competencies (pp. 22–23, 75–76).
- Added 13 independent section-level Knowledge Check checkpoints (one per section). Preserved all 15 final MCQs, IDs, answer keys, topic key and route.
- Added Pearls Chapters 7/66/93 to internal source metadata. Searched the 2014 Case Review; no directly relevant prominent-ear/otoplasty case was identified.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: moulding window, individualised otoplasty age, headband duration, established chondritis treatment, activity restrictions and unilateral/bilateral correction decisions.
- Review record: `docs/content-reviews/PROMINENT_EAR_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2414 completed successfully.
- **Next existing Head & Neck topic in visible App order: Basic oral surgery.**


## 2026-12-05 — Basic Oral Surgery audit

- Audited the existing Basic Oral Surgery lesson against Janis Essentials Chapter 37 (pp. 486–504), Q&A Companion Chapter 37 (pp. 332–343), and adjacent UEMS dentoalveolar/oral cavity competencies (p. 58 and pp. 102–103).
- Added 14 independent section-level Knowledge Check checkpoints (one per section). Preserved all 15 final MCQs, IDs, answer keys, topic key and route.
- Refined UEMS mapping to state that its dentoalveolar and oral cavity competencies are adjacent only; no dedicated Basic Oral Surgery module was identified. Searches found no directly relevant Pearls of Wisdom or 2014 Case Review chapter/case.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged content nuances: FDI notation for European practice; ambiguous Class II Division I MCQ wording; missing SNA/SNB/ANB/Wits interpretation; explicit Ludwig's angina terminology; admission criteria for deep odontogenic infection; and MRONJ staging.
- Review record: `docs/content-reviews/BASIC_ORAL_SURGERY_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check #2420 completed successfully.
- **Next existing Head & Neck topic in visible App order: Principles of head and neck cancer: staging and management (already audited).**


## 2026-12-05 — Head & Neck coverage closure

- All eligible visible Head & Neck Study Room topics have now been source-inspected in App order and recorded. Facial fractures and mandibular fractures are required curriculum topics and must remain represented in Study Room, Knowledge Search and the source crosswalk.
- Microtia (13 checkpoints, Build #2410), Prominent Ear (13, Build #2414), and Basic Oral Surgery (14, Build #2420) are now audited and built.
- Head & Neck Cancer (14, #2377), Scalp/Calvarial (16, #2387), Cheek (16, current-main #2401) and Face Transplantation (15, #2401) are audited and built.
- Nasal trauma is a route alias to the already-audited Trauma & Emergency lesson “Nasal and ear trauma”; no duplicate lesson audit was created.
- **Critical pending approval:** update Head & Neck Cancer staging text for AJCC Version 9 on nasopharynx (2025), HPV-associated oropharynx and major salivary glands (2026). Existing text and answer keys remain unchanged until explicit approval.
- Coverage record: `docs/content-reviews/HEAD_NECK_COVERAGE_CLOSURE.md`.
- Retrospective checkpoint sweep, global Study Room UI audit, Turkish localisation, iOS/mobile compatibility and independent specialist clinical validation remain separate pending phases.
- **Next domain in App order: Breast — first topic: Breast anatomy and embryology.**


## 2026-12-05 — Breast Anatomy and Embryology audit

- Started the Breast section in visible App order.
- Audited the existing lesson against Janis Essentials Chapter 49 (pp. 667–677), Q&A Companion Chapter 49 (pp. 447–455), Pearls of Wisdom Chapter 17 (pp. 135–142) and UEMS 2024 Breast Surgery Basic Sciences/Assessment (p. 30).
- Preserved all 15 teaching sections, 15 section checkpoints and 20 final MCQs. Refined 12 checkpoint prompts to reduce overlap with final MCQs; answer keys and final MCQs remain unchanged.
- Added Pearls Chapter 17 to internal source metadata. Searched the 2014 Case Review; no directly relevant breast anatomy/embryology case/chapter was identified.
- Confirmed direct App.tsx rendering through LessonRenderer, lessonSearchIndex entry and sourceCrosswalk topic entry.
- Logged source nuances: mammary ridge timing (lesson ~4th week vs Pearls 5th–6th week), surface extent (2nd–7th vs 2nd–6th rib), lobe count (15–20 vs 15–25), acinus/lobule terminology, T4 branch variation and cross-quadrant lymphatic drainage.
- Review record: `docs/content-reviews/BREAST_ANATOMY_EMBRYOLOGY_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions Build check triggered by source metadata/checkpoint refinement; final status to be appended after completion.
- **Next Breast topic in visible App order: Congenital breast deformities.**


## 2026-12-05 — Congenital Breast Deformities audit

- Audited the existing lesson against Janis Essentials Chapter 50 (pp. 678–685), Q&A Companion Chapter 50 (pp. 456–462), Pearls of Wisdom Chapter 18 (pp. 143–148), UEMS 2024 Breast Surgery Basic Sciences/Assessment (p. 30), and 2014 Case Review Chapter 26: Tuberous Breast Deformity (pp. 113–116).
- Confirmed 18 teaching sections and 18 independent Knowledge Check checkpoints. Preserved all 20 final MCQs; each has five options and a valid correct index.
- Confirmed App import, Breast topic order, lessonSearchIndex registration and sourceCrosswalk mapping.
- Logged classification nuance: lesson teaches Meara, while Q&A Companion also describes von Heimburg/Grolleau and the 2014 Case Review uses Grolleau. Recommended explicit comparison; no teaching text or answer key changed.
- Logged targeted Poland syndrome imaging/donor-muscle assessment nuance and clarified UEMS p. 30 as broad competency mapping rather than a detailed operative algorithm.
- Review record: `docs/content-reviews/CONGENITAL_BREAST_DEFORMITIES_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions build verification pending.
- **Next Breast topic in visible App order: Breast assessment.**


## 2026-12-05 — Breast Assessment audit

- Audited the existing 16-section lesson and 16 independent checkpoints against Janis Essentials Chapter 56 (pp. 763–765), Q&A Companion Chapter 56 (pp. 508–511), and UEMS 2024 Breast Surgery Basic Sciences and Breast Assessment (pp. 30–31).
- Confirmed all 20 final MCQs are retained, each with five options and a valid answer index; no duplicate question IDs or exact duplicate checkpoint prompts.
- Confirmed direct App import, visible Breast curriculum order, lessonSearchIndex registration and sourceCrosswalk registration.
- Identified a material source-attribution error: Janis/Q&A Chapter 49 are anatomy/embryology, whereas Chapter 56 contains the directly relevant clinical assessment and triple-assessment content. Logged correction required; no lesson/source metadata changed in this audit.
- Clarified triple assessment: physical examination, imaging and pathological evaluation. History is essential but not one of the three components; MDT discussion is not itself a component.
- Logged scope issue: MCQs ba-q13–ba-q16 test anatomy/embryology and overlap with the preceding lesson. They remain unchanged pending approval.
- Logged further improvement points: explicit UEMS biopsy competency ladder, more concrete selected MRI indications and age-/context-specific imaging pathway boundary.
- Review record: `docs/content-reviews/BREAST_ASSESSMENT_REVIEW.md`. Source-inspected; source attribution correction required; independent specialist clinical validation pending.
- GitHub Actions Build check #2436 triggered by audit-record commit; status pending.
- **Next Breast topic in visible App order: Breast Augmentation.**


## 2026-12-05 — Breast Augmentation audit

- Audited 18 teaching sections and 18 independent Knowledge Check checkpoints against Janis Essentials Chapter 51 (pp. 686–709), Q&A Companion Chapter 51 (pp. 466–473), Pearls of Wisdom Chapter 18 (pp. 143–156), UEMS 2024 Aesthetic Surgery of the Breast (pp. 36–37), and 2014 Case Review Chapter 27 (pp. 115–118).
- Confirmed all 20 final MCQs are retained, each with five options and a valid answer index; no duplicate final IDs or exact duplicate checkpoint prompts.
- Confirmed source-alignment for tissue-based planning, implant selection, incision and pocket options, dual-plane I–III, implant handling, Baker grading, rupture imaging, deformities, revision and BIA-ALCL assessment.
- Identified unrecorded supporting source mappings for Pearls Chapter 18 and 2014 Case Review Chapter 27; no lesson metadata changed.
- Logged current-safety refinements: explicit FDA silicone rupture surveillance interval (5–6 years, then every 2–3 years; jurisdiction-specific), mention of SCC and other lymphomas reported in implant capsules, and jurisdiction-specific boxed warning/patient decision checklist/device card. Older 2014 MRI schedule and screening/age thresholds must not be presented as universal current rules.
- Confirmed the lesson appropriately avoids treating historical antibiotic pocket-wash recipes as universal current standards.
- Logged ba-q1 historical FDA moratorium question as lower-yield; retained pending approval.
- Review record: `docs/content-reviews/BREAST_AUGMENTATION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation pending.
- GitHub Actions Build check #2438 triggered by audit-record commit; status pending.
- **Next Breast topic in visible App order: Mastopexy.**


## 2026-12-05 — Mastopexy audit

- Audited the existing 17-section Mastopexy lesson against Janis Essentials Chapter 52 (pp. 710–727), Q&A Companion Chapter 52 (pp. 476–485), Pearls of Wisdom Chapter 28: Breast Reduction and Mastopexy (pp. 239–245), 2014 Case Review Chapter 28: Mastopexy/Augmentation (pp. 119–122), and UEMS 2024 Breast Surgery (pp. 30–31, 36–37).
- Confirmed 17 independent section-level Knowledge Check checkpoints and 20 final MCQs, each with five options and a valid answer index. No duplicate checkpoint prompts or final question IDs.
- Confirmed App rendering/import, lessonSearchIndex registration and visible Breast curriculum order.
- Completed missing source metadata for Pearls and 2014 Case Review, corrected Q&A page range, expanded UEMS mapping to include technical skills pages 36–37, and updated the Mastopexy source mapping in sourceCrosswalk.
- Preserved all teaching prose, section checkpoints, final MCQs, options, answer keys and explanations.
- Logged recommendations without changing teaching content: clarify the Regnault pseudoptosis/grade-I boundary; strengthen explicit NAC pedicle/perfusion planning and sensory/lactational counselling; avoid universalising older screening rules or any single technique/pedicle.
- Review record: `docs/content-reviews/MASTOPEXY_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions build verification pending.
- **Next Breast topic in visible App order: Augmentation-mastopexy.**


## 2026-12-05 — Augmentation-Mastopexy audit

- Audited the existing 15-section lesson against Janis Essentials Chapter 53 (pp. 728–734), Q&A Companion Chapter 53 (pp. 487–492), Pearls of Wisdom Chapter 18: Breast Augmentation (pp. 143–150), Oral Board Study Guide 2014 Chapter 28: Mastopexy/Augmentation (pp. 119–122), and UEMS 2024 Breast Surgery (pp. 30–31, 36–37).
- Confirmed 15 independent section-level Knowledge Check checkpoints and 20 final MCQs, each with five options and valid answer indices. No duplicate checkpoint prompts or final question IDs.
- Confirmed direct App import/rendering, Breast topic order and lessonSearchIndex registration.
- Added Pearls and 2014 Case Review source metadata, expanded UEMS mapping to pages 36–37 for advanced synchronous augmentation-mastopexy competency, and updated sourceCrosswalk.
- Fixed sourceCrosswalk TypeScript sourceId union to support pearls-2016 and case-review-2014 IDs used by the preceding Mastopexy mapping. Build #2444 passed after this correction.
- Preserved all teaching prose, section checkpoints, final MCQs, options, answer keys and explanations.
- Logged recommendations without changing teaching content: keep tissue-triad cut-offs as approximate planning guides; preserve goal-dependent staging sequence; make prior scars/pedicle planning explicit if a future content refinement is approved; do not universalise older Pearls/2014 numeric or regulatory statements.
- Review record: docs/content-reviews/AUGMENTATION_MASTOPEXY_REVIEW.md. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions builds #2445, #2446, #2447 and #2448 all completed successfully; each passed npm install, npm run build and npm run worker:check. #2444 also passed after the sourceId union fix. The three earlier Mastopexy failures (#2441–2443) were the same sourceId TypeScript error and are superseded by the passing fix/builds.
- **Next Breast topic in visible App order: Breast reduction.**


## 2026-12-05 — Breast Reduction audit

- Audited the existing Breast Reduction lesson against Janis Essentials Chapter 54 (pp. 735–752), Q&A Companion Chapter 54 (pp. 493–500), Pearls of Wisdom Chapter 28: Breast Reduction and Mastopexy (pp. 239–245), and UEMS 2024 Breast Surgery competencies (pp. 30–37).
- Confirmed 19 teaching sections and 19 independent section-level Knowledge Check checkpoints. Confirmed 20 final MCQs with five options and valid answer indices; no duplicate checkpoint prompts or MCQ IDs.
- Confirmed direct App rendering/import, visible Breast topic order, lessonSearchIndex registration and sourceCrosswalk mapping.
- Added Pearls Chapter 28 to the lesson source metadata and sourceCrosswalk. Searched the 2014 Case Review for reduction mammoplasty/breast reduction cases; no directly relevant case was identified.
- Preserved all teaching prose, checkpoints, final MCQs, options, answer keys and explanations.
- Logged source nuances: symptom burden over specimen weight; no universal pedicle or skin pattern; relative rather than absolute free-nipple-graft indications; technique-dependent sensory/lactational outcomes; NAC salvage sequence; historical six-month mammogram recommendation not a universal current rule; and drain evidence.
- Logged editorial overlap between several section checkpoints and final MCQs for a separate authorised refinement pass.
- Review record: `docs/content-reviews/BREAST_REDUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Breast topic in visible App order: Gynecomastia.**


## 2026-12-05 — Gynecomastia audit

- Audited the existing 16-section lesson against Janis Essentials Chapter 55 (pp. 753–762), Q&A Companion Chapter 55 (pp. 499–507), Pearls of Wisdom Chapter 27: Gynecomastia (pp. 231–238), and UEMS 2024 Breast Surgery (pp. 34–37).
- Confirmed 16 independent section-level Knowledge Checks and 20 final MCQs with five options and valid correct indices. No duplicate checkpoint prompts or MCQ IDs.
- Confirmed App rendering/import, visible Breast order, lessonSearchIndex registration and sourceCrosswalk node.
- Added missing Pearls Chapter 27 source metadata to the lesson and sourceCrosswalk; updated lastReviewed. No relevant 2014 Case Review source was established.
- Preserved all teaching prose, checkpoints, MCQs, options, answer keys and explanations.
- Source check confirmed targeted investigations (not routine imaging for all), clinical indications for testicular ultrasound, malignancy red flags, observation for typical pubertal cases, individualised classification/technique selection, and the subareolar tissue preservation principle.
- Logged nuance that older Pearls categorical timing/technique recommendations should not override current Janis individualised planning. Logged possible future deeper comparison of Simon/UTSW/McMaster classifications and checkpoint/MCQ overlap.
- Review record: `docs/content-reviews/GYNECOMASTIA_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Breast topic in visible App order: Breast cancer.**


## 2026-12-05 — Breast Cancer audit

- Audited the existing 18-section Breast Cancer lesson against Janis Essentials Chapter 56 (pp. 763–776), Q&A Companion Chapter 56 (pp. 508–516), Pearls of Wisdom Chapters 20–22 (pp. 157–180), Oral Board Study Guide 2014 Chapter 25: Breast Cancer Reconstruction (pp. 109–112), and UEMS 2024 Breast Cancer competencies (pp. 31–34).
- Confirmed 18 independent section-level Knowledge Checks and 20 final MCQs with five options and valid correct-answer indices. No duplicate section IDs, MCQ IDs or exact duplicate checkpoint prompts.
- Confirmed App import/rendering, visible Breast topic order, lessonSearchIndex registration and sourceCrosswalk entry.
- Added missing source metadata and crosswalk mappings for Pearls Chapters 20–22 and Oral Board Study Guide 2014 Chapter 25. Updated the lesson review date.
- Corrected a definite grammar defect in the staging section while preserving its clinical instruction to use the current UICC/AJCC edition and local protocol.
- Preserved the existing teaching algorithms, section checkpoints, final MCQs, options, answer keys and explanations; no definite clinical error requiring a change to those elements was established.
- Confirmed appropriate treatment of triple assessment, core biopsy, pathology/biomarkers, anatomic versus prognostic staging, breast conservation/radiotherapy, axillary de-escalation and individualized reconstruction planning.
- Logged UEMS expansion opportunities: screening programme delivery/limitations, risk models, pregnancy-associated disease, primary medical therapy, palliative options and complications. These are depth gaps for a future authorised expansion, not confirmed inaccuracies.
- Review record: `docs/content-reviews/BREAST_CANCER_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Breast topic in visible App order: Oncoplastic Techniques.**


## 2026-12-05 — Oncoplastic Techniques audit

- Audited the existing 15-section Oncoplastic Breast Surgery lesson against Janis Essentials Chapter 56 (pp. 768–770), Q&A Companion Chapter 56 (pp. 513–516), Q&A Companion Chapter 5: Perforator Flaps (pp. 46–51), Pearls of Wisdom Chapter 74: Perforator Flaps (pp. 713–726), and UEMS 2024 Breast Cancer technical competencies (pp. 31–33).
- Confirmed 15 independent section-level Knowledge Checks and 20 final MCQs with five options and valid correct-answer indices. No duplicate section IDs, MCQ IDs/prompts or exact duplicate checkpoint prompts.
- Confirmed App import/rendering, visible Breast order, lessonSearchIndex registration and sourceCrosswalk entry.
- Corrected a definite clinical sequencing error: tumour-bed clips must be placed after tumour excision and before major tissue rearrangement, not after rearrangement. Updated MCQ obs-q9 and its answer.
- Removed redundant recall: the former radiotherapy checkpoint duplicated tumour-bed clip localisation and overlapped MCQ obs-q14. Replaced the checkpoint with late radiotherapy-related breast changes and obs-q14 with a distinct late-effect MCQ.
- Added Janis/Q&A perforator flap principles and Pearls Chapter 74 source mappings to the lesson and sourceCrosswalk. Updated review date.
- Logged that the core Janis/UEMS pages do not enumerate every named intercostal perforator flap (LICAP/LTAP/AICAP/MICAP); Pearls supports TAP/TDAP and general breast perforator options. Named intercostal options remain as advanced clinical knowledge, with source-depth limitation recorded.
- Preserved the remaining lesson content and answer keys. Review record: `docs/content-reviews/ONCOPLASTIC_TECHNIQUES_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Breast topic in visible Study Room order: Implant-Based Breast Reconstruction.**


## 2026-12-05 — Autologous Breast Reconstruction audit

- Audited the existing lesson against Janis Essentials Chapter 57 (pp. 777–793), Q&A Companion Chapter 57 (pp. 517–526), Pearls of Wisdom Chapters 24 (pp. 195–210) and 74 (pp. 713–726), 2014 Oral Board Study Guide Chapter 25 (pp. 109–112), and UEMS 2024 Autologous Tissue-Based Techniques (pp. 39–40).
- Confirmed 19 structured teaching sections and 19 independent section-level Knowledge Checks; 20 final five-option MCQs with valid correct-answer indices.
- Removed duplicated checkpoint recall, balanced correct MCQ answer positions evenly across the five options, and preserved answer content and explanations.
- Added perioperative safety and recovery teaching to cover UEMS positioning, pressure-area/nerve protection, skin preparation, antibiotic prophylaxis and postoperative-care planning.
- Clarified that approximately six months after radiotherapy is a commonly described interval, not a universal rule; timing remains individualised.
- Added Pearls Chapters 24 and 74 and 2014 Case Review Chapter 25 to lesson metadata and Source Crosswalk; expanded UEMS perioperative competency mapping.
- Confirmed App import/rendering, visible Breast order, Medical Search discovery and Source Crosswalk registration.
- Review record: `docs/content-reviews/AUTOLOGOUS_BREAST_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic:** Implant-Based Breast Reconstruction — inspect current lesson and source mapping before further changes.


## 2026-12-05 — Implant-Based Breast Reconstruction audit

- Audited Janis Essentials Chapter 58 (pp. 794–804), Q&A Companion Chapter 58 (pp. 527–533), Pearls of Wisdom Chapter 23 (pp. 181–194), and UEMS 2024 Implant-Based Techniques (pp. 37–38).
- Confirmed App import/rendering, visible Breast order and Source Crosswalk registration.
- Confirmed 17 teaching sections, 17 independent section Knowledge Checks and 20 final five-option MCQs.
- Reworked duplicate checkpoint recall and preserved Reveal Answer interactions.
- Distributed correct answer positions evenly (four each across options 1–5); all 20 answer indices were checked against answer text.
- Added UEMS basic operative safety: antibiotic/drain planning, glove changes, safe operating-table use, pressure-area protection and positioning-related nerve injury prevention.
- Expanded late-seroma work-up to distinguish BIA-ALCL and BIA-SCC with ultrasound-first assessment, guided aspiration/biopsy and specialist pathology instructions, based on supplemental FDA/ASPS/ISAPS/pathology guidance.
- Added Pearls Chapter 23 to lesson metadata and Source Crosswalk; expanded UEMS competency mapping.
- Review record: `docs/content-reviews/IMPLANT_BASED_BREAST_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic:** Secondary Breast Reconstruction — inspect current lesson and source mapping before changes.


## 2026-12-05 — Secondary Breast Reconstruction audit

- Audited Janis Essentials Chapter 59 (pp. 805–811), Q&A Companion Chapter 59 (pp. 534–540), and UEMS 2024 Breast Reconstruction competencies (pp. 38–40).
- Confirmed source alignment for the footprint/conus/skin-envelope framework, soft-tissue reduction and augmentation, fat grafting, IMF reconstruction, major malposition, radiation-related deformity and contralateral symmetry.
- Confirmed UEMS advanced competencies for secondary aesthetic correction, long-term outcome assessment/PROMs, flap salvage and lipomodelling; recorded that UEMS does not prescribe one universal revision algorithm.
- Confirmed 15 teaching sections and 15 independent section-level Knowledge Checks. Rewrote all 15 checkpoint prompts to reduce overlap with final MCQs while retaining Reveal Answer interactions.
- Preserved all 20 final MCQ stems, correct-answer content and explanations; reordered options and updated correct indices to distribute answers evenly (four each across A–E). Verified five options per question and all answer keys.
- Confirmed App import, direct Study Room route, Breast curriculum order and Source Crosswalk registration.
- Review report: `docs/content-reviews/SECONDARY_BREAST_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Breast topic in visible Study Room order: Nipple-Areola Reconstruction.**


## 2026-12-05 — Nipple-Areola Reconstruction audit

- Audited Janis Essentials Chapter 60 (pp. 812–826), Q&A Companion Chapter 60 (pp. 541–547), and UEMS 2024 Breast Reconstruction advanced competencies (pp. 38–40).
- Confirmed the visible Study Room Breast order places Nipple-Areola Reconstruction after Secondary Breast Reconstruction and before the Trunk & Lower Extremity world.
- Corrected positioning emphasis: symmetry is the ultimate goal and may take priority over rigid anatomical placement; standing marking and patient participation retained.
- Refined source details for nipple sharing, local flap principles, projection loss, tattooing, radiotherapy-related wound risk, and Han–Hong inversion grading/duct release.
- Confirmed 16 teaching sections and 16 independent Reveal Answer checkpoints. Rewrote all 16 prompts to reduce overlap with the final MCQs.
- Preserved all 20 final MCQ stems, answers and explanations; reordered options and updated correct indices to distribute correct answers evenly (four each across A–E). Verified five options, answer keys and unique prompts.
- Confirmed App import, direct Study Room rendering branch and Source Crosswalk mapping. Updated lesson to version 1.0.1.
- Review report: `docs/content-reviews/NIPPLE_AREOLA_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Chest Wall Reconstruction** (first topic in Trunk & Lower Extremity).


## 2026-12-05 — Chest Wall Reconstruction audit

- Audited Janis Essentials Chapter 61 (pp. 829–844), Q&A Companion Chapter 61 (pp. 551–555), and UEMS 2024 Chest Wall Reconstruction (pp. 50–51).
- Confirmed the App curriculum sequence: Chest Wall Reconstruction is first in Trunk & Lower Extremity, followed by Abdominal Wall Reconstruction.
- Verified reconstruction goals, skeletal support thresholds as contextual guides, Pairolero/Arnold, Starzynski and Amsterdam classification distinctions, staged debridement/NPWT, regional flap choices, radiation effects, empyema/BPF management and congenital chest wall deformities.
- Corrected explicit omental pedicle description to gastroepiploic vessels and corrected Janis Chapter 61 page range to pp. 829–844 in lesson metadata and Source Crosswalk.
- Confirmed 19 teaching sections and 19 independent Reveal Answer checkpoints; rewrote all 19 prompts to reduce overlap with final MCQs.
- Preserved all 20 final MCQ stems, answer content and explanations; reordered options and updated correct indices to distribute answers evenly (four each across A–E). Verified five options, answer keys, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import, direct Study Room route and Source Crosswalk mapping. Updated lesson to version 1.0.1.
- Review report: `docs/content-reviews/CHEST_WALL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Abdominal Wall Reconstruction.**


## 2026-12-05 — Abdominal Wall Reconstruction audit

- Confirmed Study Room order from App.tsx: Chest Wall Reconstruction → Abdominal Wall Reconstruction → Posterior Trunk Reconstruction.
- Audited Janis Essentials Chapter 62 (pp. 845–862), Q&A Companion Chapter 62 (pp. 557–565), and UEMS 2024 abdominal wall defect reconstruction competencies.
- Expanded modified Kanters classification details: formally validated three-grade system using comorbidities, prior wound infection and CDC wound class; distinguished it from the original four-grade VHWG system.
- Confirmed CT assessment, risk optimisation, loss-of-domain physiology, contamination/fistula management, primary fascial closure with reinforcement, mesh planes, component separation/TAR, neurovascular safety and TRAM/DIEP donor-site morbidity.
- Added source caution that anterior and posterior component separation should not both be performed on the same side; added Janis mesh overlap guidance (3–5 cm) with contextual wording.
- Corrected UEMS competency attribution: abdominal wall defect reconstruction is advanced knowledge in the relevant reconstruction section; intermediate clinical competencies include imaging interpretation, donor-site assessment and local/free flap planning. Hernia repair is listed as an intermediate technical skill in the separate Skin and Soft Tissue Surgery section, not specifically under the abdominal-wall-defect competency. Updated the related MCQ and Source Crosswalk.
- Confirmed 17 teaching sections and 17 independent Reveal Answer checkpoints; rewrote all 17 prompts to reduce overlap with final MCQs.
- Preserved final MCQ content except the corrected UEMS competency question; balanced 20 answer positions evenly (four each across A–E). Verified five options, all answer keys, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import/direct Study Room route and Source Crosswalk mapping. Updated lesson to version 1.0.1.
- Review report: `docs/content-reviews/ABDOMINAL_WALL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Posterior Trunk Reconstruction.**


## 2026-12-05 — Posterior Trunk Reconstruction audit

- Confirmed Study Room order from App.tsx: Abdominal Wall Reconstruction → Posterior Trunk Reconstruction → Perineal Reconstruction.
- Audited Janis Essentials Chapter 63 (pp. 863–871), Q&A Companion Chapter 63 (pp. 566–571), and UEMS 2024 general reconstructive technique competencies (pp. 134–135, 143). UEMS does not define a separate posterior trunk module.
- Confirmed posterior trunk anatomy, wound assessment, hardware preservation, debridement/staging, lateral defect coverage, paraspinous/trapezius/latissimus/reverse latissimus/lumbar perforator/omental/gluteal/VRAM options, recipient vessel limitations, vascularised bone, CSF leak and epidural haematoma management.
- Corrected NPWT wording to match the Q&A Companion: avoid NPWT when a dural leak may be present; removed unsupported mechanistic wording.
- Rewrote all 16 independent Reveal Answer checkpoint prompts/answers to reduce repeated testing of the same fact. Verified 16 sections and 16 checkpoints.
- Preserved 20 final MCQs except the source-aligned NPWT answer wording; rebalanced answer positions to four each across A–E. Verified five options, all answer keys, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import/direct Study Room route and Source Crosswalk mapping. Updated lesson to version 1.0.1.
- Review report: `docs/content-reviews/POSTERIOR_TRUNK_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Perineal Reconstruction.**


## 2026-12-05 — Perineal Reconstruction audit

- Confirmed Study Room order from App.tsx: Posterior Trunk Reconstruction → Perineal Reconstruction → Genitourinary Reconstruction.
- Audited Janis Essentials Chapter 64 (pp. 872–879), Q&A Companion Chapter 64 (pp. 572–577), and UEMS 2024 Perineal Defects and Genital Reconstruction (pp. 81–82).
- Confirmed perineal anatomy, superficial/deep defect distinctions, wound challenges, radiation/MDT planning, Fournier's source control, graft limitations, VRAM, gracilis, ALT, Singapore/pudendal thigh, posterior thigh, gluteal, scrotal, vulvar, penile and free-flap principles.
- Expanded the Cordeiro vaginal reconstruction algorithm: IA → Singapore/perforator flap; IB/IIA → pedicled rectus; IIB → bilateral gracilis or rectus; free jejunum is a selected circumferential option. Clarified what the classification does not cover.
- Added scrotal graft safety qualifier: use only a healthy vascularised bed after infection control; not an avascular bare testicular surface.
- Rewrote all 19 independent Reveal Answer checkpoint prompts/answers. Verified 19 sections and 19 checkpoints.
- Preserved 20 final MCQ stems and correct answer content; rebalanced answer positions to four each across A–E. Verified five options, all answer keys, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import/direct Study Room route and Source Crosswalk mapping; expanded the Crosswalk with the Cordeiro algorithm. Updated lesson to version 1.0.1.
- Review report: `docs/content-reviews/PERINEAL_RECONSTRUCTION_REVIEW.md`. Source-inspected/source-mapped; independent specialist clinical validation remains pending.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Genitourinary Reconstruction.**


## 2026-12-05 — Genitourinary Reconstruction audit

- Confirmed App/Study Room order: Perineal Reconstruction → Genitourinary Reconstruction → Pressure Sores.
- Audited Janis Essentials Chapter 65 (pp. 880–889), Q&A Companion Chapter 65 (pp. 578–584), and UEMS 2024 GU/genital competency pages 80–82.
- Expanded MRKH/vaginal agenesis content with associated urinary anomaly frequency, maturity/timing, dilation success and first-line role; confirmed acquired vaginal defect and reconstruction options.
- Added hypospadias incidence/timing, chordee assessment and MAGPI limitation; checked Bracka, TIP and complications.
- Confirmed epispadias/bladder exstrophy, Peyronie disease, penile reconstruction/replantation, prosthesis timing and scrotal reconstruction principles.
- Corrected Fournier fascial spread and added critical post-first-debridement pathway: simple dressings, second look within 24 hours, no immediate closure or NPWT; NPWT only after infection control/reassessment when seal is feasible; definitive reconstruction after infection resolution.
- Added ambiguous genitalia/DSD assessment, including UEMS chromosome and sex-steroid profiles, associated features, family expectations and MDT approach.
- Confirmed 20 sections and 20 independent Reveal Answer checkpoints. Rewrote all 20 checkpoint prompts/answers to avoid overlap with the MCQ bank.
- Verified 20 MCQs, five options each, valid answer keys, four correct answers at each A–E position, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import/direct Study Room route; updated Source Crosswalk to UEMS pp. 80–82 and DSD competency.
- Lesson version 1.0.1. Review report: `docs/content-reviews/GENITOURINARY_RECONSTRUCTION_REVIEW.md`.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. Final visual UI inspection remains with project owner.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Pressure Sores.**


## 2026-12-05 — Pressure Sores audit

- Confirmed Study Room order: Genitourinary Reconstruction → Pressure Sores → Lower Extremity Reconstruction.
- Audited Janis Essentials Chapter 66 (pp. 890–901), Q&A Companion Chapter 66 (pp. 585–591), and UEMS 2024 general skin/soft-tissue competencies (pp. 135–137; no dedicated pressure sore module).
- Corrected site epidemiology/order and confirmed sacrum as the most common overall site; clarified positional distribution.
- Confirmed Braden domains/range, NPUAP staging, prevention, osteomyelitis work-up and bone biopsy as diagnostic benchmark.
- Clarified Dakin solution use (quarter-strength, only a few days when indicated), stable dry heel eschar management and NPWT as an adjunct with regular reassessment.
- Added the critical surgical caution not to excise healthy bony prominences; preserve healthy bone and remove only infected/non-viable bone to healthy, hard, bleeding bone.
- Confirmed pseudobursa excision, dead-space obliteration, haemostasis, tension-free closure, site-specific sacral/ischial/trochanteric flaps, Girdlestone/vastus lateralis in selected severe hip disease and future flap preservation.
- Added postoperative pressure-relief bed (approximately 3–6 weeks in Janis), graded sitting and pressure mapping.
- Confirmed 19 teaching sections and 19 independent Reveal Answer checkpoints; revised 15 checkpoint prompts/answers. Verified 20 MCQs, five options each, valid answer keys, four correct answers at each A–E position, unique prompts and no exact checkpoint/MCQ prompt overlap.
- Confirmed App import/direct Study Room route; corrected Source Crosswalk Q&A and UEMS page ranges.
- Lesson version 1.0.1. Review report: `docs/content-reviews/PRESSURE_SORES_REVIEW.md`.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. Final visual UI inspection remains with project owner.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Lower Extremity Reconstruction.**


## 2026-12-05 — Lower Extremity Reconstruction audit

- Verified App order: Pressure Sores → Lower Extremity Reconstruction → Foot Ulcers. Direct lesson import and Study Room route confirmed.
- Audited Janis Essentials Chapter 67 (pp. 902–921), Q&A Companion Chapter 67 (pp. 591–601), and UEMS 2024 Lower Limb (pp. 110–117).
- Corrected source mapping and expanded clinical detail for orthoplastic sequence, early antibiotic prophylaxis, first-week coverage target/48-hour fix-and-flap nuance, and NPWT as a temporary bridge only.
- Rechecked Gustilo-Anderson and Byrd classification, tibial blood supply, compartment syndrome (including delta pressure ≤30 mmHg and four-compartment fasciotomy), and saphenous sensory exception.
- Improved flap guidance: medial gastrocnemius/medial sural pedicle, proximally based soleus and its reach, bipedicled tibialis anterior, reverse sural flap for selected distal defects, free flap indications, recipient-vessel planning and muscle versus fasciocutaneous flap nuance.
- Added chronic ulcer evaluation, 10-g monofilament, vascular/venous distinctions, osteomyelitis microbiology/debridement/dead-space coverage, limb salvage/amputation nuance and urgent flap monitoring.
- Confirmed 20 teaching sections, 20 independent Reveal Answer checkpoints and 20 final MCQs; five options each; answer positions A–E four each; zero invalid keys, duplicate prompts or exact checkpoint/MCQ overlap.
- Lesson v1.0.1. Review report: `docs/content-reviews/LOWER_EXTREMITY_RECONSTRUCTION_REVIEW.md`.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. Final visual UI inspection remains with project owner.
- GitHub Actions verification pending.
- **Next Study Room topic in App order: Foot Ulcers.**


## 2026-12-05 — Foot Ulcers source and quality audit

- Confirmed Study Room order: Pressure Sores → Lower Extremity Reconstruction → Foot Ulcers → Lymphedema. Existing dedicated lesson and direct Study Room route were retained; no duplicate lesson was created.
- Audited Janis Essentials Chapter 68 (pp. 922–941), Q&A Companion Chapter 68 (pp. 601–608), and mapped relevant UEMS 2024 Lower Limb competencies (pp. 110–117). UEMS has no dedicated foot-ulcer module.
- Added PEDIS domains and infection-severity framework; clarified P = Perfusion, not paresthesia.
- Added NPWT safety nuance: adjunct only after adequate debridement and infection control; not a substitute for source control.
- Added end-to-side free-flap arterial anastomosis nuance to preserve antegrade distal foot flow when appropriate.
- Updated EBOPRAS presentation framework to include PEDIS.
- Lesson v1.0.1: 23 teaching sections, 23 independent Reveal Answer checkpoints, 20 final SBA questions; five options each; answer positions A–E four each; zero duplicate checkpoint prompts, zero exact checkpoint/MCQ overlap and zero invalid answer keys.
- Review report: `docs/content-reviews/FOOT_ULCERS_REVIEW.md`.
- Source-inspected/source-mapped; independent specialist clinical validation remains pending. Final visual UI inspection remains with project owner.
- GitHub Actions verification pending for the latest Foot Ulcers changes.
- **Next Study Room topic in App order: Lymphedema.**


## 2026-12-05 — Lymphedema retrospective source and quality audit

- Re-inspected Janis Chapter 69 (pp. 942–956), Q&A Companion Chapter 69 (pp. 609–616), and UEMS 2024 Lymphatics and Lymphedema (pp. 119–120).
- Confirmed the existing lesson and Study Room route; no duplicate lesson was created.
- Confirmed 29 teaching sections and 29 independent Reveal Answer checkpoints, plus 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each, preserving keyed correct answers; zero invalid keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Refined global filariasis question and explanation; added source-grounded ivermectin note with current regional regimen caveat.
- Removed duplicated teaching sentence in lipedema differential and corrected checkpoint grammar.
- Reconfirmed ISL stages versus M.D. Anderson ICG stages and imaging roles.
- Review report: `docs/content-reviews/LYMPHEDEMA_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest edits and report require fresh GitHub Actions verification.
- **Next Study Room topic in App order: Hand Anatomy and Biomechanics (Janis Chapter 70).** Inspect existing lesson/source mapping before any changes.


## 2026-12-05 — Hand Anatomy and Biomechanics retrospective audit

- Re-inspected Janis Chapter 70 (pp. 959–974), Q&A Companion Chapter 70 (pp. 619–630), and UEMS 2024 Hand Surgery competencies (pp. 84–87).
- Confirmed the existing dedicated lesson and direct Study Room route; no duplicate lesson was created.
- Confirmed 25 teaching sections, 25 independent Reveal Answer checkpoints and 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each, preserving all keyed correct answers.
- Corrected a fourth extensor compartment explanation that had incorrectly grouped the terminal posterior interosseous nerve with the compartment tendons.
- Changed a checkpoint prompt to eliminate exact checkpoint–MCQ prompt duplication.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/HAND_ANATOMY_BIOMECHANICS_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Basic Hand Examination (Janis Chapter 71). Inspect its existing pilot and route before editing or creating anything.


## 2026-12-05 — Basic Hand Examination retrospective audit

- Re-inspected Janis Chapter 71 (pp. 975–987), Q&A Companion Chapter 71 (pp. 631–639), and UEMS 2024 Hand Surgery competencies (pp. 84–87).
- Confirmed the existing lesson and direct Study Room route. The shared LessonRenderer is the active Study Room implementation; the older standalone pilot file remains legacy material and is not the direct route.
- Confirmed 14 teaching sections, 14 independent Reveal Answer checkpoints and 15 original final SBA questions.
- Balanced SBA answer positions to A–E three each, preserving all correct answers.
- Corrected exact answer text for the static 2PD item and changed a checkpoint prompt to remove exact checkpoint–SBA duplication.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/BASIC_HAND_EXAMINATION_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Congenital Hand Anomalies (Janis Chapter 72). Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Congenital Hand Anomalies retrospective audit

- Re-inspected Janis Chapter 72 (pp. 988–1013), Q&A Companion Chapter 72 (pp. 639–650), and UEMS 2024 congenital hand competencies (pp. 93–94).
- Confirmed the existing dedicated lesson and direct Study Room route; no duplicate lesson was created.
- Confirmed 24 teaching sections, 24 independent Reveal Answer checkpoints and 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each, preserving keyed correct answers; corrected the Wassel answer text.
- Reconfirmed key distinctions: IFSSH classification; complex versus complicated syndactyly terminology; incomplete ossification in infant syndactyly imaging; staged release for vascular safety; modified Blauth IIIA/IIIB CMC stability; and UEMS BASIC/INTERMEDIATE/ADVANCED scope.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/CONGENITAL_HAND_ANOMALIES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Carpal Bone Fractures (Janis Chapter 73). Inspect existing interactive pilot and source mapping before editing or creating anything.


## 2026-12-05 — Carpal Bone Fractures retrospective audit

- Re-inspected Janis Chapter 73 (pp. 1014–1024), Q&A Companion Chapter 73 (pp. 651–655), and UEMS 2024 Hand Surgery — Fractures and Joint Injuries including Wrist Instability (pp. 86–87).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created.
- Confirmed 20 teaching sections, 20 independent Reveal Answer checkpoints and 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each, preserving keyed correct answers; aligned answer wording and removed exact checkpoint–SBA overlap.
- Reconfirmed scaphoid five-view imaging distinctions, occult-fracture pathway, MRI/CT/bone-scan roles, proximal-pole vascular risk, nonunion/DISI/SNAC, triquetral fracture pattern, hook-of-hamate neurovascular/tendon risks and trapezoid rarity.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.2; report: `docs/content-reviews/CARPAL_BONE_FRACTURES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Carpal Instability and Dislocations (Janis Chapter 74). Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Carpal Instability and Dislocations retrospective audit

- Re-inspected Janis Chapter 74 (pp. 1025–1051), Q&A Companion Chapter 74, and UEMS 2024 Hand Surgery — Fractures and Joint Injuries including Wrist Instability (pp. 86–87).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created.
- Confirmed 20 teaching sections, 20 independent Reveal Answer checkpoints and 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each and aligned answer text with every keyed option.
- Added source-grounded wrist arthroscopy details: 2.7-mm/30-degree scope with traction and explicit EPL tendon risk at the 3–4 portal.
- Reconfirmed CID/CIND, predynamic/dynamic/static patterns, DISI/VISI, Watson test, Geissler grades, perilunate/lunate distinction, Mayfield stages, lesser/greater arc, TFCC/DRUJ, acute repair versus chronic reconstruction/salvage.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/CARPAL_INSTABILITY_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Distal Radius Fractures (Janis Chapter 75). Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Distal Radius Fractures retrospective audit

- Re-inspected Janis Chapter 75 (pp. 1052–1067), Q&A Companion Chapter 75 (pp. 669–671), and UEMS 2024 Hand Surgery — Fractures and Joint Injuries including Wrist Instability (pp. 86–87).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created.
- Confirmed 22 teaching sections, 22 independent Reveal Answer checkpoints and 20 original final SBA questions.
- Balanced SBA answer positions to A–E four each, preserving correct answers; normalised answer-key text and removed four exact checkpoint–SBA prompt overlaps.
- Reconfirmed three-column anatomy, Rule of 11s, common operative thresholds as non-absolute decision aids, Lafontaine risk factors, volar approach interval, DRUJ/TFCC reassessment and tendon complications.
- Structural checks: zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/DISTAL_RADIUS_FRACTURES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Metacarpal and Phalangeal Fractures. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Metacarpal and Phalangeal Fractures retrospective audit

- Re-inspected Janis Chapter 76 (pp. 1068–1087), Q&A Companion Chapter 76 (pp. 671–681), and UEMS 2024 Hand Surgery — Fractures and Joint Injuries (pp. 86–87).
- Confirmed the existing dedicated Study Room lesson and canonical route; no duplicate lesson created. Legacy `HandFracturesPilot.tsx` retained but not used as the canonical lesson route.
- Found and corrected a major interaction gap: only one Reveal Answer checkpoint existed for 22 teaching sections. Added independent Reveal Answer checkpoints to all 22 sections.
- Rebalanced 20 final SBA answer positions to A–E four each, aligned answer keys, and removed the exact checkpoint–SBA overlap.
- Added source-specific detail on boxer's knuckle in professional boxers, ray-specific metacarpal angulation guides and the >40% middle-phalanx base avulsion/PIP stability threshold.
- Structural checks: 22/22 independent checkpoints; zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.2; report: `docs/content-reviews/METACARPAL_PHALANGEAL_FRACTURES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Flexor Tendon Injuries. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Flexor Tendon Injuries retrospective audit

- Re-inspected Janis Chapter 80 (pp. 1124–1141), Q&A Companion Chapter 80 (pp. 705–715), and UEMS 2024 Hand Surgery — Tendon and Tendon-related Disorders (pp. 90–91).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created.
- Found two sections without independent Reveal Answer controls. Added checkpoints so all 22 teaching sections now have 22 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each; aligned answer text; zero duplicate checkpoint prompts, zero duplicate SBA prompts and zero exact checkpoint–SBA overlap.
- Reconfirmed UEMS competency mapping: BASIC Zones III–V flexor repair; INTERMEDIATE multistrand Zones I–II repair and tenolysis; ADVANCED reconstruction and therapy modification.
- Reconfirmed FDS/FDP/FPL anatomy, pulley priorities, Verdan zones, partial lacerations, Leddy–Packer, Zone II repair bulk, Zone IV carpal ligament, dorsal blocking splint, Duran/Kleinert/EAM, quadriga and tenolysis criteria.
- Lesson v1.0.1; report: `docs/content-reviews/FLEXOR_TENDON_INJURIES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Extensor Tendon Injuries. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Extensor Tendon Injuries retrospective audit

- Re-inspected Janis Chapter 81 (pp. 1142–1152), Q&A Companion Chapter 81 (pp. 716–728), and UEMS 2024 Hand Surgery — Tendon and Tendon-related Disorders (pp. 90–91).
- Confirmed the existing canonical Study Room lesson and route; no duplicate lesson created.
- Added independent Reveal Answer checkpoints to the two missing sections: 26/26 sections now have their own checkpoint.
- Rebalanced 20 final SBA answer positions to A–E four each, aligned answer text, corrected an inconsistent extensor-adhesion question stem and removed exact checkpoint–SBA overlaps.
- Reconfirmed extensor tendon blood supply (no flexor-type vincula), six wrist compartments, ECU sheath, juncturae tendinum, Elson test, mallet/boutonniere, sagittal band, fight bite, EPL rupture/EIP transfer and extensor adhesions.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/EXTENSOR_TENDON_INJURIES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Peripheral Nerve Reconstruction. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Peripheral Nerve Reconstruction retrospective audit

- Re-inspected Janis Chapter 94 (pp. 1311–1312), Q&A Companion Chapter 94 (pp. 823–830), and UEMS 2024 Hand Surgery — Microsurgical Repair of the Nerves (pp. 122–123).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created. Nerve Transfers and Brachial Plexus remain separate topics.
- Found only 4 independent Reveal Answer checkpoints for 16 sections. Added 12 checkpoints; all 16/16 sections now have independent Reveal Answer controls.
- Rebalanced 15 final SBA answer positions to A–E three each; aligned answer-key wording and removed any exact checkpoint–SBA overlap.
- Corrected the malformed vein-conduit sentence and revalidated donor nerve lengths, indications for autograft/processed allograft/vein/synthetic conduit/vascularised graft, cable grafting and recipient-bed principles.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/PERIPHERAL_NERVE_RECONSTRUCTION_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Nerve Transfers. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Nerve Transfers retrospective audit

- Re-inspected Janis Chapter 83 (pp. 1163–1174), Q&A Companion Chapter 83 (pp. 735–744), and UEMS 2024 Hand Surgery — Microsurgical Repair of the Nerves (pp. 122–123).
- Confirmed the existing dedicated Study Room lesson and route; no duplicate lesson created. Brachial Plexus remains a separate topic.
- Found only 2 independent Reveal Answer checkpoints for 15 sections. Added 13 checkpoints; all 15/15 sections now have independent Reveal Answer controls.
- Rebalanced 15 final SBA answer positions to A–E three each; aligned answer text; zero duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlap.
- Reconfirmed donor MRC M4 requirement, 14–18-month motor endplate window as a general guide, end-to-end/end-to-side/supercharge distinctions, shoulder/elbow/radial/intrinsic/sensory transfers and motor re-education.
- Structural checks: zero missing checkpoints and zero invalid answer keys.
- Lesson v1.0.1; report: `docs/content-reviews/NERVE_TRANSFERS_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Brachial Plexus. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Brachial Plexus retrospective source and question audit

- Re-inspected Janis Chapter 93 (pp. 1287–1302), Q&A Companion Chapter 93 (pp. 812–822), and UEMS 2024 Nerve and Nerve-related Disorders/Microsurgical Repair of the Nerves (pp. 91–92, 122–123).
- Confirmed the existing 21-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 21/21 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each, aligned answer text and removed three exact checkpoint–SBA prompt overlaps.
- Reconfirmed root anatomy/localisation, preganglionic SNAP preservation, CT myelography timing (at least one month), EMG timing (3–6 weeks), adult injury exploration windows, obstetric Narakas/Mallet/AMS assessment, 3-month biceps decision point, shoulder dysplasia imaging and UEMS advanced competencies.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/BRACHIAL_PLEXUS_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Hand and Wrist Infections. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Hand Infections retrospective source and question audit

- Re-inspected Janis Chapter 95 (pp. 1316–1336), Q&A Companion Chapter 95 (pp. 831–836), and UEMS 2024 Hand Surgery soft-tissue disorders (pp. 84–85) plus septic arthritis mapping (p. 88).
- Confirmed the existing 22-section Study Room lesson and direct route; no duplicate lesson created.
- Confirmed 22/22 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each and aligned all answer text with keyed options.
- Reconfirmed paronychia/felon/whitlow distinction, deep-space anatomy, horseshoe/collar-button abscess, Kanavel signs and selective early nonoperative management, fight/animal-bite organisms, septic joint aspiration, atypical cultures, necrotising infection and high-pressure injection injuries.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/HAND_INFECTIONS_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Hand Tumours and Masses. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Hand Tumours and Masses retrospective audit

- Re-inspected Janis Chapter 96 (pp. 1337–1353), Q&A Companion Chapter 96 (pp. 841–849), and UEMS 2024 Hand Surgery — Congenital Hand, Vascular Disorders and Tumours (pp. 93–95).
- Confirmed the existing 29-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 29/29 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each; aligned the aspiration recurrence answer text and removed four exact checkpoint–SBA prompt overlaps.
- Reconfirmed ganglion patterns, GCTTS, glomus/Hildreth, schwannoma/MPNST, SCC, sarcoma red flags and biopsy-tract planning, enchondroma/Nora lesion and chondrosarcoma.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/HAND_MASSES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic in App order:** Rheumatoid Arthritis of the Hand. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Rheumatoid Arthritis of the Hand retrospective audit

- Re-inspected Janis Chapter 98 (pp. 1363–1376), Q&A Companion Chapter 98 (pp. 857–865), and UEMS 2024 Hand Surgery — Osteoarthritis and Inflammatory Arthritis (pp. 88–89).
- Confirmed the existing 16-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 16/16 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each and aligned answer text with all keyed options.
- Reconfirmed RA deformity patterns, Mannerfelt and Vaughan-Jackson tendon attrition, MCP soft-tissue imbalance, tendon-sparing trigger-finger principles, extended carpal tunnel release/tenosynovectomy, pain as the most predictable surgical benefit, PIP replacement limitations, wrist/DRUJ salvage and perioperative airway/cervical risks.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/RHEUMATOID_ARTHRITIS_HAND_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic in App order:** Osteoarthritis of the Hand. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Osteoarthritis of the Hand retrospective audit

- Re-inspected Janis Chapter 99 (pp. 1377–1388), Q&A Companion Chapter 99 (pp. 865–873), and UEMS 2024 Hand Surgery — Osteoarthritis and Inflammatory Arthritis (pp. 88–89).
- Confirmed the existing 16-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 16/16 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each, aligned answer text and rephrased two checkpoint prompts to remove exact SBA overlap.
- Reconfirmed Heberden/Bouchard nodes, thumb imaging (Robert/Bett/Eaton stress), Eaton–Littler staging, trapeziectomy/LRTI options, MCP hyperextension, PIP/DIP procedures, SLAC/SNAC, PRC cartilage prerequisites, four-corner fusion and total wrist arthrodesis.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/OSTEOARTHRITIS_HAND_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic in App order:** Dupuytren Disease. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Dupuytren Disease retrospective source and question audit

- Re-inspected Janis Chapter 97 (pp. 1353–1362), Q&A Companion Chapter 97 (pp. 853–856), and UEMS 2024 Hand Surgery — Dupuytren's Disease (pp. 84–85).
- Confirmed the existing 22-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 22/22 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each; aligned Hueston tabletop answer text; zero duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Reconfirmed diathesis, Luck phases, fascial cord anatomy, spiral cord neurovascular displacement, Cleland sparing, Hueston test, MCP >30°/any PIP surgical threshold, needle fasciotomy recurrence, collagenase, limited fasciectomy, dermofasciectomy and PIP correction limits.
- Structural checks: zero missing checkpoints, invalid answer keys or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/DUPUYTREN_DISEASE_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Compression Neuropathies. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Compression Neuropathies retrospective audit

- Re-inspected Janis Chapter 92 (pp. 1272–1286), Q&A Companion Chapter 92 (pp. 805–811), and UEMS 2024 Nerve and Nerve-related Disorders (pp. 91–93, 122–123).
- Confirmed the existing 28-section Study Room lesson, Medical Search registration, Source Crosswalk node and direct route; no duplicate topic created.
- Confirmed 28/28 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each; zero invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA overlaps.
- Corrected the Q&A Companion page range from 810–811 to the full chapter range 805–811.
- Reconfirmed CTS sensory anatomy, Arcade of Frohse, radial tunnel versus PIN palsy, Guyon canal zones I–III, ulnar artery aneurysm, Wartenberg sign versus syndrome and UEMS BASIC/INTERMEDIATE/ADVANCED decompression competencies.
- Lesson v1.0.1; report: `docs/content-reviews/COMPRESSION_NEUROPATHIES_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic:** Tendon Transfers. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Tendon Transfers retrospective audit

- Re-inspected Janis Chapter 82 (pp. 1153–1162), Q&A Companion Chapter 82 (pp. 728–734), and UEMS 2024 Hand Surgery — Tendon and Tendon-related Disorders (pp. 90–91).
- Confirmed the existing 25-section Study Room lesson, route, Medical Search and Source Crosswalk node; no duplicate lesson created.
- Confirmed 25/25 independent Reveal Answer checkpoints.
- Rebalanced 20 final SBA answer positions to A–E four each; aligned answer text and removed two exact checkpoint–SBA prompt overlaps.
- Reconfirmed SPEEPS donor principles, prerequisites, MRC donor strength, recovery timing, radial/median/ulnar transfer patterns, Bouvier test, Brand/Boyes, adductorplasty, EIP–EPL and donor morbidity.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/TENDON_TRANSFERS_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- App.tsx sequence confirms Hand Infections, Hand Masses, Rheumatoid Arthritis and Hand Osteoarthritis follow Tendon Transfers; these have already been audited and recorded. **Next not-yet-audited Study Room topic: Upper-extremity vascular disorders.**


## 2026-12-05 — Upper Extremity Vascular Disorders retrospective audit

- Re-inspected Janis Chapter 100 (pp. 1411–1422), Q&A Companion Chapter 100 (pp. 879–883), and UEMS 2024 Hand Surgery — Congenital Hand, Vascular Disorders and Tumours (pp. 93–95).
- Confirmed the existing 19-section Study Room lesson and route; no duplicate lesson created.
- Confirmed 19/19 independent Reveal Answer checkpoints.
- Found only 17 final SBA questions; added three clinically relevant questions on upper-extremity pseudoaneurysm, persistent ischaemia after supracondylar fracture reduction, and vascular malformation versus infantile haemangioma.
- Rebalanced 20 final SBA answer positions to A–E four each and aligned the venous TOS answer text.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/UPPER_EXTREMITY_VASCULAR_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- **Next Study Room topic in App order:** Compartment Syndrome. Inspect existing lesson/source mapping before editing or creating anything.


## 2026-12-05 — Compartment Syndrome retrospective audit

- Re-inspected Janis Chapter 91 (pp. 1260–1271), Q&A Companion Chapter 91 (pp. 796–802), and UEMS 2024 Lower Limb — Compartment Syndrome (pp. 110–112), with Hand Surgery/Microsurgery supporting context.
- Confirmed the existing 20-section Trauma & Emergency lesson and route; no duplicate lesson created.
- Found 0 independent Reveal Answer checkpoints. Added 20; all 20/20 teaching sections now have their own checkpoint.
- Rebalanced 20 final SBA answer positions to A–E four each; removed the exact checkpoint–SBA overlap.
- Reconfirmed delta pressure, absolute pressure, serial examination, normal pulse limitation, upper/lower-limb compartment anatomy, complete fasciotomy, delayed presentation, rhabdomyolysis, wound closure and Volkmann contracture.
- Structural checks: zero missing checkpoints, invalid answer keys, duplicate checkpoint prompts, duplicate SBA prompts or exact checkpoint–SBA prompt overlaps.
- Lesson v1.0.1; report: `docs/content-reviews/COMPARTMENT_SYNDROME_REVIEW.md`.
- Independent specialist clinical validation and final visual UI inspection remain pending.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.
- App sequence after Compartment Syndrome returns to Initial Assessment and Resuscitation and the Trauma & Emergency topics. These have already been audited in the completed Trauma & Emergency pass. **Next step: Global Study Room Coverage Audit**, reconciling every Study Room topic, lesson route, section checkpoint, final Knowledge Check, source crosswalk, Medical Search registration and current-HEAD CI status.


## 2026-12-05 — Global Study Room Coverage Audit current-HEAD reconciliation

- Confirmed latest prior CI #2610 success on commit `7fb91fa44ae022128a48381439aa301242f22ecf` (npm install, build, worker:check).
- Current Study Room inventory: 143 visible topics across eight worlds (16, 11, 25, 14, 9, 28, 28, 12 respectively).
- Restored Facial fractures and Mandibular fractures to Knowledge Search; its catalogue must match the full 145-topic Study Room curriculum, with no missing, stale or duplicate cards.
- Restored Facial fractures and Mandibular fractures in the curriculum crosswalk seed. Facial Trauma and Facial Soft-tissue Trauma remain separate topics.
- Reconciled 146 crosswalk entries; all 143 visible topics have a matching mapping. Route coverage: 118 direct route conditions + 35 pilot registrations (including aliases/shared routes); zero visible topics without a route.
- Confirmed LessonRenderer keeps independent section Reveal answer / Hide answer controls and a separate final Knowledge Check.
- Current full-text search index: 37 indexed entries; kept distinct from the 143 topic-card count.
- Audit documents updated: `docs/GLOBAL_STUDY_ROOM_COVERAGE_AUDIT.md` and `docs/content-reviews/GLOBAL_STUDY_ROOM_COVERAGE_AUDIT.md`.
- Commits for Knowledge Search and crosswalk corrections require fresh CI verification. Independent clinical/editorial validation and final visual UI inspection remain pending.


## 2026-12-05 — Correction: facial and mandibular fractures are in scope

- The earlier global-audit decision that removed **Facial fractures** and **Mandibular fractures** from Knowledge Search and the curriculum source crosswalk was incorrect. These topics are part of the Essentials/UEMS-aligned curriculum and are not excluded.
- Restored both topics to the Knowledge Search catalogue and the source crosswalk seed. Their Study Room lessons and routes must remain available.
- Facial fractures and Mandibular fractures are distinct dedicated lessons. Keep facial skeletal trauma separate from facial soft-tissue trauma and keep mandibular fracture-specific teaching separate from the broader facial-fracture lesson where appropriate.
- Do not add CI guards, scope notes, roadmap exclusions or search filters that suppress either topic. Reconcile expected coverage counts against the full Study Room inventory after this restoration.


## 2026-12-05 — Facial and mandibular fracture search-index correction
- [x] Confirmed both fracture lessons are implemented as structured Study Room lessons and remain in the Head & Neck curriculum, Medical Search topic metadata and source crosswalk.
- [x] Registered `facialFracturesLesson` in `src/data/lessonSearchIndex.ts`; `mandibularFracturesLesson` was already registered.
- [x] Removed the contradictory CI rule that explicitly rejected Facial fractures from the learner-facing search index.
- [x] Replaced the exclusion rule with positive CI assertions requiring both fracture lessons in the structured index and both topics in Medical Search.
- [x] Added 14 independent section-level Reveal Answer checkpoints to Mandibular fractures; retained its separate 15-question final Knowledge Check. Facial fractures already has 14 section checkpoints and its own separate 15-question final Knowledge Check.
- [x] Verified by GitHub Actions #2624 (search-index rule) and #2627 (lesson checkpoint additions); the global inventory and new coverage validator subsequently passed #2633.
- Scope clarification: Facial trauma, Facial soft-tissue trauma, Facial fractures and Mandibular fractures remain separate curriculum topics. None is removed from PLASTQUEST.


## 2026-12-05 — Global Study Room coverage validator and corrected inventory
- [x] Confirmed Lymphedema was already source/content audited and recorded in `docs/content-reviews/LYMPHEDEMA_REVIEW.md`; do not repeat it. The Study Room sequence proceeds through the already-audited Hand & Upper Extremity and Trauma & Emergency lessons before the global reconciliation step.
- [x] Reconciled the canonical Study Room inventory: 145 unique topics across eight worlds (16 / 11 / 27 / 14 / 9 / 28 / 28 / 12).
- [x] Verified Medical Search contains exactly 145 unique topic cards: no missing, stale or duplicate world/topic keys.
- [x] Verified the source crosswalk topic seed has 148 entries / 147 unique names; the duplicate Facial soft-tissue trauma entry is the intentional cross-domain mapping. Every visible Study Room topic is mapped by name.
- [x] Verified all 145 visible topics have a route: 120 direct route aliases and 35 registered pilot keys; no uncovered topic.
- [x] Kept Facial fractures and Mandibular fractures in the curriculum, search catalogue, routes and source crosswalk. The old 143-topic inventory and the erroneous removal note are superseded.
- [x] Added `scripts/check-study-room-coverage.mjs` and integrated it into `npm run build`. It checks canonical world counts, exact Knowledge Search parity, crosswalk coverage, direct/pilot route coverage and explicit retention of both fracture lessons.
- [x] GitHub Actions #2627 passed the fracture checkpoint and search-index fixes on `c5d17a0a0cfe0b5d6e37200389ff09f97613d4f4`.
- [x] First CI attempt #2629 caught a regex-escaping syntax error in the new validator; corrected in commit `48abf063fc47e7defc156897f57e80612d7f3271`.
- [x] GitHub Actions #2633 passed on `48abf063fc47e7defc156897f57e80612d7f3271`: `npm install`, all build-time validators (including the new global Study Room coverage check), TypeScript checks, Vite build and `npm run worker:check` succeeded.
- [ ] Independent clinical/editorial review and final learner-facing visual inspection remain separate release gates.


## 2026-12-05 — Global lesson checkpoint audit, batch 1
- [x] Began a file-level structural audit of the standard Study Room lesson modules; did not infer completion from the topic catalogue or source crosswalk.
- [x] Checked the current lesson section and final Knowledge Check structure for Secondary Breast Reconstruction, Perineal Reconstruction, Hand Soft-tissue Coverage, Compartment Syndrome, Chest Wall Reconstruction, Abdominal Wall Reconstruction, Posterior Trunk Reconstruction and Pressure Sores.
- [x] Found a genuine gap in `handSoftTissueCoverageLesson.ts`: 20 teaching sections had no independent section-level Reveal Answer checkpoint, although the separate 20-question final Knowledge Check was present.
- [x] Added 20 clinically focused section checkpoints, one per teaching section. The final Knowledge Check was preserved unchanged.
- [ ] Verify the Hand Soft-tissue Coverage checkpoint change with GitHub Actions, `npm run build` and `npm run worker:check`.
- [ ] Continue the same structural audit across the remaining standard lesson modules; inspect checkpoint coverage, final-bank integrity and learner-facing wording, then correct real defects.
- Audit limitation: this batch was a structural/UI-content audit, not an independent specialist clinical sign-off.


## 2026-12-05 — Global lesson checkpoint audit, batch 2
- [x] Audited the facial-trauma and congenital-head/neck lesson structures: Facial trauma (13/13 section checkpoints, 15 final questions), Facial fractures (14/14, 15), Mandibular fractures (14/14, 15), Microtia (13/13, 15), Pierre Robin Sequence (13/13, 15), Cleft Lip (12/12, 15) and Cleft Palate (14/14, 15) have independent section checkpoints and separate final banks.
- [x] Found a second gap: Facial Soft-tissue Trauma had 12 teaching sections and a 15-question final bank, but no section-level checkpoints. Added 12 clinical checkpoints; preserved the final bank.
- [x] Found and corrected a syntax issue in the first Hand Soft-tissue Coverage checkpoint commit (missing commas before checkpoint properties). The correction is in `fa708c2d02a6ce1aad36c532c98d4e0ec91063dd`.
- [ ] Verify current-HEAD GitHub Actions #2644 for both the Hand Soft-tissue Coverage syntax correction and Facial Soft-tissue Trauma checkpoints.
- [ ] Continue auditing remaining structured lessons for section checkpoint coverage, final-bank integrity, answer-key distribution and learner-facing wording.


## 2026-12-05 — Global lesson checkpoint audit, batch 3
- [x] Audited Nasal Reconstruction (15/15 section checkpoints, 20 final questions), Nasal and Ear Trauma (16 sections, 16 final questions), Eyelid Reconstruction (15/15, 15), Ear Reconstruction (18/18, 20), Lip Reconstruction (13/13, 15), Head and Neck Cancer (14/14, 20) and Cheek Reconstruction (16/16, 20).
- [x] Found two missing checkpoints in Nasal and Ear Trauma: the auricular-trauma assessment and auricular haematoma/management sections. Added both; retained the existing final question bank.
- [x] Found a larger gap in Eyelid and Ocular Emergencies: 10 sections had no independent Reveal Answer checkpoints despite an 11-question final bank. Added 10 clinical checkpoints; preserved the final bank.
- [x] Breast audit batch passed structural checks: Breast Anatomy and Embryology (15/15, 20), Breast Assessment (16/16, 20), Breast Cancer (18/18, 20), Breast Reduction (19/19, 20), Breast Augmentation (18/18, 20), Mastopexy (17/17, 20), Implant-based Breast Reconstruction (17/17, 20) and Autologous Breast Reconstruction (19/19, 20).
- [x] Fixed the missing comma separators in Facial Soft-tissue Trauma checkpoint insertion; current correction is in `90ab16d8e6c3f28c6203883eaa3baa7948bf7db9`.
- [ ] Verify GitHub Actions #2648 for the current combined checkpoint corrections (Hand Soft-tissue Coverage, Facial Soft-tissue Trauma, Nasal and Ear Trauma, Eyelid and Ocular Emergencies).
- [ ] Continue the audit across the remaining standard lessons, including final Knowledge Check integrity and learner-facing source-narration wording.


## 2026-12-05 — Global lesson checkpoint audit, batch 4
- [x] Lower-limb reconstruction and foot-ulcer structure passed: Foot Ulcers (23/23 section checkpoints, 20 final questions) and Lower Extremity Reconstruction (20/20, 20).
- [x] Found six Trauma & Emergency lessons with no independent section checkpoints despite having final Knowledge Check banks: Soft-tissue Trauma (9 sections), Open Fractures and Orthoplastic Care (10), Vascular Injury (10), Mangled Extremity and Salvage Decisions (10), Initial Assessment and Resuscitation (10), and Crush/Degloving (9).
- [x] Added **58 clinically focused section checkpoints** across those six lessons; preserved all existing final Knowledge Check banks unchanged.
- [ ] Verify the latest lesson changes with GitHub Actions, `npm run build` and `npm run worker:check`.
- [ ] Continue the remaining lesson inventory; the current structural audit has identified gaps in more than one section of the Study Room, so do not mark global checkpoint coverage complete until all 115 lesson modules and relevant pilot/scaffold experiences have been reconciled.


## 2026-12-05 — Global lesson checkpoint audit, batches 5–7
- [x] Hand surgery audit batch: Hand Anatomy and Biomechanics (25/25), Basic Hand Examination (14/14), Flexor Tendon Injuries (22/22), Extensor Tendon Injuries (26/26), Nerve Transfers (15/15), Carpal Bone Fractures (20/20), Carpal Instability (20/20), Distal Radius Fractures (22/22), Metacarpal/Phalangeal Fractures (22/22), Compression Neuropathies (28/28), Dupuytren Disease (22/22), Tendon Transfers (25/25) and Hand Infections (22/22) all had section checkpoints and separate final banks.
- [x] Found and filled 42 missing checkpoints across Fingertip/Nail-bed Injuries (18), Hand/Finger Amputations (17) and Replantation (7); preserved their final banks.
- [x] Found and filled 34 missing checkpoints across Peripheral Nerve Injuries (14) and Hand Rehabilitation (20); preserved final banks.
- [x] Found and filled 77 missing checkpoints across Giant Hairy Nevus (12), Hand Transplantation (20), Hand Trauma (9), Targeted Muscle Reinnervation (9), Tetanus/Rabies (7) and Thumb Reconstruction (20); preserved final banks.
- [x] Added 13 missing explanations to the Facial Fractures section checkpoints; the first checkpoint already had an explanation.
- [x] Extended the global validator to understand helper-based lesson section factories and helper-based final question factories, so it can inspect both standard object-array lessons and the newer function-based lesson modules.
- [ ] Verify the latest GitHub Actions #2676 run, including the full 115-file checkpoint validator, TypeScript build, Vite build and Worker check.
- [ ] Continue clinical/editorial review after structural coverage is stable; checkpoint presence alone does not prove that each answer is clinically complete or optimal.


## 2026-12-05 — Global lesson checkpoint audit, batch 8
- [x] The 115-file validator found 31 section/checkpoint entries that needed reconciliation: 10 helper sections in Fat Grafting, 11 in Hair Transplantation and 10 map-backed sections in Soft-tissue Sarcoma. Soft-tissue Sarcoma already had a dedicated checkpoint map; the validator was updated to recognise that supported pattern.
- [x] Added 10 independent section checkpoints to Fat Grafting and 11 to Hair Transplantation, and connected both lesson factories to their checkpoint maps.
- [x] Improved the global validator to parse both object-based and helper-based lesson sections/questions, recognise map-backed checkpoints and accept the existing four- or five-option SBA formats while validating answer indices.
- [ ] Verify GitHub Actions #2681 against all 115 lesson modules and confirm the final totals reconcile before declaring structural checkpoint coverage complete.


## 2026-12-05 — Full 115-file checkpoint audit result
- [x] The global validator completed against all **115** `*Lesson.ts(x)` modules: **2,048 teaching sections**, **2,048 independent section checkpoints**, and **2,104 final Knowledge Check questions** were parsed. All 115 lesson files contained a structured sections array and a separate final question bank.
- [x] The audit validated both object-based and helper-based lesson structures, checked checkpoint question/expected-answer/explanation completeness where applicable, checked duplicate prompts and validated helper-question option counts and answer indices.
- [x] GitHub Actions #2681 reported: `files:115`, `lessonsWithSections:115`, `sections:2048`, `checkpoints:2048`, `finalQuestions:2104`, `helperSections:411`, `helperQuestions:390`; the structural validator passed.
- [x] #2681 then failed at TypeScript compilation because the 13 newly added Facial Fractures checkpoint explanations had a separator formatting error. Corrected in commit `f73190a673b2721c51f3a1f425ce8de54c2d4564`.
- [x] GitHub Actions #2683 passed after the Facial Fractures syntax correction: build, TypeScript, Vite and Worker checks all succeeded. The 115-file structural checkpoint audit is closed.


## 2026-12-05 — Next quality gate after structural coverage
- [ ] Review learner-facing checkpoint and final Knowledge Check wording for meta-questions that ask what a curriculum, source or module “explicitly includes” instead of testing clinical decisions.
- [ ] Review clinical correctness and answer explanations against the mapped Essentials/UEMS sources; structural completeness is not equivalent to clinical approval.
- [ ] Prioritise high-risk topics (trauma, breast, microsurgery, oncological reconstruction and congenital surgery), preserving existing lesson structure and separate Reveal Answer/final Knowledge Check interactions.


## 2026-12-05 — Learner-facing question quality, first pass
- [x] Replaced the Hand Infections final question that asked what knowledge was “explicitly included” in the UEMS module. It now tests recognition of `Eikenella corrodens` in a clinical clenched-fist human-bite scenario, with five answer options and a clinical explanation.
- [x] Added a CI wording guard against curriculum/source-meta questions (for example, asking what a source or curriculum explicitly includes) in section checkpoints and final Knowledge Checks.
- [ ] Review any further wording issues surfaced by the new CI guard; then continue the clinical quality review of question stems, answer keys and explanations.


## 2026-12-05 — Learner-facing question quality, second pass
- [x] The new CI wording guard found 10 additional curriculum-meta questions/checkpoints across abdominal wall reconstruction, brachial plexus, breast cancer, chest wall reconstruction, DSD/genitourinary reconstruction, gynecomastia, hand rehabilitation, hand soft-tissue coverage, nerve transfers and oncoplastic breast surgery.
- [x] Rewrote all 10 as clinical scenario or decision questions while preserving their mapped learning objectives, answer keys and source references.
- [x] Together with the Hand Infections correction, **11 curriculum-meta prompts** have been replaced with clinical assessment questions.
- [x] GitHub Actions #2699 passed after all 11 clinical-question rewrites and the anti-meta wording guard: build, TypeScript, Vite and Worker checks succeeded.


## 2026-12-05 — Flashcards / short-session retention system
- [x] Inspected the existing recall infrastructure: the legacy `lessonReviewQueue.ts` is not connected to the learner UI; `learningProgress.ts` tracks lesson stages rather than individual cards. The old review queue's global localStorage key must not become the canonical store because it is not account-scoped.
- [x] Added a flashcard catalogue derived only from section-level checkpoints in lessons marked `reviewed` or `approved`. Each stable card maps to `lessonId::sectionId`; front/back content is source-linked through the existing lesson checkpoint.
- [x] Added a transparent SM-2-inspired four-rating scheduler (Again/Hard/Good/Easy), due/new/mastered stats, and 5/10/20-card sessions.
- [x] Added the Flashcards navigation page, daily due review, new-card sessions, topic decks grouped by Study Room world, and a Dashboard entry point.
- [x] Added account-scoped `flashcardProgress` to AppState and latest-review reconciliation in AccountPanel so the state participates in the existing progress snapshot flow.
- [x] Added anti-farming: one local XP per card per UTC day for non-Again ratings; Again remains useful feedback without XP.
- [x] Product specification: `docs/FLASHCARDS_PRODUCT_SPEC.md`.
- [x] GitHub Actions #2709 passed on commit `5f4a5742481d93069a0c91e9d376f7db4cf1d4a2`: `npm install`, all build-time validators, TypeScript, Vite build and `npm run worker:check` succeeded.
- [ ] After CI, inspect the real learner UI on desktop and mobile; structural implementation is not visual acceptance.
- [ ] Later phases: cloze/image cards, adaptive mixed sessions and retention analytics. Do not duplicate final MCQs as flashcards in V1.


## 2026-12-05 — Flashcards source redesign: Pearls of Wisdom pilot

- [x] Located and inspected the user's Pearls of Wisdom source file: Lin & Hijjawi, Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom, 3rd edition (2016). Confirmed the book contains 93 chapters and uses rapid-fire short question/answer review.
- [x] Created docs/PEARLS_OF_WISDOM_FLASHCARD_SOURCE_MAP.md, mapping all 93 book chapters to current Study Room lessons, with direct/partial/no-dedicated-lesson status and notes on split coverage.
- [x] Retired automatic conversion of Study Room section checkpoints. The earlier implementation produced generic lesson-objective prompts (for example, "Determine whether...") that were not suitable as independent flashcards.
- [x] Added a curated source-based card file, src/data/pearlsFlashcards.ts, with 20 original, paraphrased Hand Infections cards mapped to the existing hand-infections lesson and Pearls Chapter 32, printed pp. 297–303.
- [x] Cards focus on definitions, hallmark signs, anatomical connections, clinical associations, diagnostic principles and management pitfalls. Exact antibiotic regimens/durations and other time-sensitive treatment claims are excluded from this first pilot pending current-guideline validation.
- [x] Rewired src/data/flashcards.ts to use only the curated Pearls catalogue; existing learner progress and scheduler IDs remain stable for the new curated card IDs. Old checkpoint-derived progress records may remain in account snapshots but no longer correspond to visible cards.
- [x] Added chapter/page/edition provenance to internal card metadata. A source line was initially shown in the learner card view, then removed in the later source-privacy correction; provenance remains internal only.
- [x] Updated docs/FLASHCARDS_PRODUCT_SPEC.md and added the source map.
- [x] GitHub Actions #2715 (run id 47556147374) passed on code commit 3b2606f50555ce39a86614f53500bcb8d6b69d19: npm install, npm run build (including TypeScript/Vite and all validators) and npm run worker:check succeeded.
- [ ] Audit the 20 pilot cards for clinical accuracy and wording; source extraction alone is not equivalent to current clinical validation.
- [ ] After the pilot quality gate, proceed through the source map in Study Room-aligned batches. Do not bulk-generate the whole book without per-card review.
- [ ] Visual acceptance on desktop/mobile remains pending.


## 2026-12-05 — Pearls Chapter 32 pilot: first editorial/clinical cross-check

- [x] Rechecked all 20 curated Chapter 32 cards against the source pages and reviewed their clinical framing against contemporary hand-infection literature.
- [x] Confirmed that the pilot avoids copying the book's Q&A wording and excludes its dated antibiotic regimens and treatment durations.
- [x] Refined the inflammatory-marker card to state that markers may be normal early and normal results do not exclude pyogenic flexor tenosynovitis.
- [x] Replaced the dated/ambiguous term "coliform organisms" in the deep-space microbiology card with "Gram-negative bacilli" and clarified that microbiology varies by mechanism, exposure, host factors and local epidemiology.
- [x] Preserved the 20 stable card IDs, source metadata and Again/Hard/Good/Easy scheduling behaviour.
- [ ] This is a first-pass editorial cross-check, not independent specialist sign-off. Keep cards in source-extracted status until the final clinical approval gate is completed.
- [ ] CI for the follow-up wording commit and desktop/mobile learner UI acceptance remain pending; do not reuse the earlier #2715 success as evidence for this later commit.
- [ ] Next: complete a second-pass review of the 20 answers for ambiguity/recall efficiency, then proceed to the next Study Room-aligned Pearls chapter only after the pilot release gate.

- [x] Second-pass recall-quality edit: narrowed the necrotising fasciitis card to one tested fact (classic organism); retained fascial spread and polymicrobial nuance in the explanation.


## 2026-12-05 — Pearls pilot CI and learner-facing status transparency
- [x] GitHub Actions #2722 (run id 47556689102) passed on current Chapter 32 content and editorial changes: npm install, npm run build (all validators, TypeScript and Vite) and npm run worker:check.
- [x] Inspected the Flashcards learner component. Corrected the intro copy so it no longer implies every source card has already received clinical validation.
- [x] Added a per-card clinical-review status. It was initially displayed beside the source attribution; the attribution was later removed while the independent review status was retained.
- [x] Replaced the ambiguous "No reviewed flashcards" empty-search message with wording that accurately describes the Pearls card catalogue.
- [ ] Verify the UI transparency commit with GitHub Actions; actual desktop/mobile visual acceptance remains pending and cannot be inferred from a source-code review.
- [ ] Next topic must follow the actual Study Room order in src/App.tsx: after Hand Infections comes Benign and Malignant Masses of the Hand. This maps to Pearls Chapter 31 (Hand Tumors), despite the book's numeric sequence placing Chapter 31 before the already-piloted Chapter 32. Do not jump to Chapter 33 Dupuytren Disease yet; that Study Room topic appears earlier in the Hand Surgery list.


## 2026-12-05 — Hand Tumors flashcard batch (Study Room next topic)
- [x] Verified GitHub Actions #2723 (run id 47557682291) passed for the Flashcards UI status-transparency change: npm install, npm run build, TypeScript/Vite validators and npm run worker:check.
- [x] Reviewed the actual Hand Surgery Study Room order in src/App.tsx. The next topic after Hand Infections is Benign and Malignant Masses of the Hand (lesson id: hand-masses), not Dupuytren Disease.
- [x] Inspected Pearls Chapter 31, printed pp. 283–292, and mapped its relevant facts to the existing hand-masses lesson and soft-tissue sarcoma pathway.
- [x] Added 18 original Chapter 31 recall cards with source provenance stored in internal metadata to src/data/pearlsFlashcards.ts. Topics include glomus tumour, mucous cyst, tenosynovial giant cell tumour, peripheral nerve tumours, enchondroma syndromes, bone tumours, hand SCC, DFSP, epithelioid sarcoma, imaging and safe biopsy.
- [x] Excluded dated or unsafe source recommendations, including old tumour-treatment algorithms and staging/management claims that require contemporary specialist review. Updated sarcoma work-up cards to reflect current imaging-before-biopsy and specialist-planned core biopsy principles.
- [x] Catalogue integrity check: 38 total cards (20 Chapter 32 + 18 Chapter 31), no duplicate IDs. All new Chapter 31 cards remain source-extracted; none is labelled clinically validated.
- [x] GitHub Actions #2725 (run id 47557836987) passed for the 18-card Chapter 31 addition: npm install, npm run build and npm run worker:check all succeeded.
- [ ] Perform card-by-card clinical/editorial review of the 18 Chapter 31 cards against current tumour guidelines and the existing hand-masses lesson before marking any card clinically validated.
- [ ] Desktop/mobile visual acceptance remains open. Source/CSS inspection confirmed responsive layout rules exist, but this is not a substitute for testing the running app at real viewport sizes.

- [x] Editorial micro-fix: changed the NF1 risk-factor card wording from "inherited syndrome" to "genetic syndrome" to avoid implying every NF1 case is inherited.
- [x] GitHub Actions #2728 (run id 47557919630) passed for the final NF1 wording correction: npm install, npm run build and npm run worker:check.

- **Pearls Chapter 31 source-level audit:** re-read the original Chapter 31 source pages 283–292. Added the omitted high-yield hand-mass frequency recall card (ganglion cyst first, giant cell tumour of tendon sheath second; p. 285). The 19-card Chapter 31 set remains `source-extracted`; no card is upgraded to clinically validated. The source citation is internal only and must not appear in learner-facing Flashcards UI. The learner UI now displays only the independent clinical-review status, with no book/chapter/page/edition attribution.

- **Next Flashcards batch — Chapter 38 Rheumatoid Hand:** source pages 353–364 inspected and mapped to the existing Study Room lesson `hand-rheumatoid-arthritis`. Added 17 original recall prompts on operative goals, cervical-spine safety, RA/OA joint patterns, DRUJ, tendon rupture mechanisms, Vaughn–Jackson, caput ulnae, scallop sign, Mannerfelt–Norman, PIN palsy and classic finger/thumb deformities. Deliberately excluded 2016 drug lists, prevalence figures and detailed surgical algorithms pending current clinical review. All 17 cards are `source-extracted`, not clinically validated.

- **Flashcard provenance regression guard:** added `scripts/check-flashcard-provenance.mjs` and wired it into the build pipeline. It verifies that internal source title/chapter/page/edition fields are not rendered by the learner-facing Flashcards component, while source metadata remains in the data catalogue and the independent review-status label remains visible.

- **Next Study Room-aligned Flashcards topic — Osteoarthritis of the Hand:** verified the existing lesson id `hand-osteoarthritis`. Pearls coverage is limited: Chapter 38 p. 354 provides Heberden-node location; Chapter 93 p. 946 provides thumb OA joint distribution and volar beak ligament failure. Added three original cards. Did not copy the old, context-specific steelworker arthrodesis recommendation as a universal treatment rule. All three cards remain `source-extracted` pending clinical review.


## 2026-12-05 — Flashcards display and canonical source order correction
- Removed both `Clinical validation pending` and `Clinical review complete` from learner-facing cards. Editorial validation status remains an internal workflow field only; do not display it in any learner-facing Flashcards screen.
- Updated the build regression guard to fail if source attribution or editorial validation status is exposed in `Flashcards.tsx`.
- **Canonical content sequence:** follow Pearls of Wisdom chapter order (1 → 93) for all new card curation, topic/deck ordering and new-card presentation. The Study Room is only the destination mapping for each card, not the authority for choosing the next topic. If a chapter has no suitable Study Room lesson, record the gap and proceed to the next chapter or mark the chapter as not suitable; do not skip ahead to a later chapter merely because its Study Room lesson appears next.
- Existing curation history: Chapters 31 and 32 were added out of order; Chapter 38 and selected Chapter 93 facts were added prematurely. Preserve those stable card IDs and review history, but sort the catalogue by `sourceChapter` so future new-card sessions and deck listing follow book order. Future additions must not jump ahead in the book.
- **Sequence correction:** The previous continuation incorrectly treated Chapter 33 as next after Chapters 31/32. The canonical source sequence starts at **Chapter 1 — Strategies for Studying** (printed pp. 1–8), then Chapter 2, and continues consecutively through Chapter 93. Previously created Chapters 31, 32, 33, 34, 38 and 93 cards are historical out-of-order additions: preserve IDs and review data, but do not use them to determine the next chapter.
- **Next action:** audit Chapter 1 source pages and decide which high-value study-strategy facts are suitable for original recall cards. Chapter 1 is non-clinical; do not force clinical content or map it to a nonexistent Study Room lesson. Record any chapter with no suitable cards as reviewed/no cards, then proceed to the next numbered chapter.

- **Chapter 34 — Nerve Compression Syndromes:** next sequential Pearls chapter, pages 313–326. Added 22 original recall cards and mapped them to `hand-compression-neuropathies`. Focus includes ulnar/median/radial nerve localisation and anatomy, CTS, AIN/PIN, Guyon/cubital tunnels, TOS and classic examination signs. Excluded dated thresholds, diagnostic sensitivity claims and old treatment algorithms.


## 2026-12-05 — Pearls Flashcards reset: Chapter 1 completed
- Corrected the sequence pointer to the actual first chapter in the book: **Chapter 1 — Strategies for Studying**, printed pp. 1–8. The prior Chapter 33 → 34 continuation was incorrect for a sequential Pearls project.
- Inspected the chapter and added 13 original concise recall cards covering blueprint-led inventory, importance/confidence prioritisation, national curriculum sources, experience bias, structured planning, spaced repetition, automaticity, protected study time, question review, teach-back, focused study, stem-first MCQ approach and elimination strategy.
- Excluded dated ABPS exam-format and historical pass-rate details from the 2016 edition. Cards are mapped to the internal Board Preparation deck, not to a nonexistent Study Room lesson.
- All previously created later-chapter cards and their stable IDs remain intact; they are historical additions and do not alter the sequence pointer.
- **Next chapter: Chapter 2 — History of Plastic Surgery (printed p. 9).** Inspect its scope and source pages before deciding whether it warrants concise recall cards.


## 2026-12-05 — Pearls Chapter 2 completed
- Reviewed **Chapter 2 — History of Plastic Surgery**, printed pp. 9–13.
- Added 24 original recall cards focused on discriminative historical contributions and milestone distinctions: Sushruta/Celsus/Tagliacozzi; Carpue/von Graefe/Dieffenbach; early grafting milestones; Gillies/Blair/Ivy/Kazanjian/McIndoe; Tessier/Bakamjian; Jacobson/Kleinert–Kasdan/Buncke and the 1972 free omental transfer.
- Card quality rule reinforced: one focused retrieval target per card; distinguish similar people, techniques and dates; use a brief explanatory back only when it adds a useful contrast or context. Avoid generic prompts such as “What is the contribution of X?” when a specific contribution can be tested directly.
- Historical statements are attributed to the chapter’s account and are not presented as current clinical recommendations. No facial-fracture teaching content was added.
- **Next chapter: Chapter 3 — Periorbital Region and Blepharoplasty (printed p. 17).**


## 2026-12-05 — Pearls Chapter 4: Chemodenervation

- Added 22 original Chapter 4 cards mapped to the verified Study Room lesson ID `neurotoxins`.
- Coverage: BoNT-A mechanism and expected time course; concentration/volume principles; pre-treatment facial assessment; brow depressors/elevator and orbicularis regions; toxin-related ptosis and brow imbalance; bunny lines, mentalis, perioral region and platysmal bands; local adverse effects, distant spread, neuromuscular risk, interactions and patient safety.
- Excluded outdated branded-product availability, historical FDA indication wording, unit LD50 definition, fixed injection recipes, and old post-reconstitution storage recommendations. No product-specific dose conversion was introduced.
- Refined the mechanism answer to remain aligned with the source's stated inhibition of presynaptic acetylcholine release; did not add an unsupported molecular detail.
- **Next source chapter: Chapter 5 — Brow Lift (printed p. 35).**
- CI for the latest data and documentation commits is pending; all new cards remain `source-extracted`, not clinically validated.


## 2026-12-05 — Retrospective flashcard explanation quality pass

- Rewrote 33 legacy Chapter 31–34 and Chapter 38 explanations that were too generic, repetitive or merely descriptive.
- New explanations now connect the tested fact to a specific clinical consequence, anatomical localisation, operative risk, functional deficit or management implication.
- No question, answer, card ID, source provenance or review-scheduling behaviour was changed in this explanation-only pass.
- The new Chapter 2–4 explanation standard now also applies retrospectively to the existing catalogue; remaining legacy cards continue to be reviewed in small batches rather than mass-rewritten without checking.


## 2026-12-05 — Pearls Chapter 5: Brow Lift

- Added 24 original cards mapped to the verified Study Room lesson ID `brow-lift`.
- Coverage: brow elevator/depressor balance, corrugator/procerus anatomy, brow strain, supraorbital/temporal retaining structures, temporal fascial layers, frontal-branch and sensory-nerve anatomy, sentinel-vein significance, endoscopic dissection planes, patient selection, browpexy/temporal lift options and complications.
- Repeated Chapter 4 content was not duplicated unless Chapter 5 added a distinct surgical or anatomical implication. Sex-based brow ideals and fixed forehead measurements were excluded as overgeneralised.
- **Next source chapter: Chapter 6 — Facelift (Rhytidectomy), printed p. 41.**
- Latest source/data and roadmap commits require GitHub Actions verification; all Chapter 5 cards remain `source-extracted`, not clinically validated.


## 2026-12-05 — Pearls Chapter 6: Facelift (Rhytidectomy)

- Added 26 original cards mapped to the verified Study Room lesson ID `face-lift`.
- Coverage: facial ageing factors, SMAS and deep temporal fascia continuity, retaining-ligament groups, skin/SMAS lift vectors, major facelift techniques, secondary facelift considerations, facial nerve and great auricular nerve safety, neck deformity assessment, submental access, neck liposuction selection and haematoma.
- Excluded dated complication rates, fixed blood-pressure thresholds, and perioperative drug regimens from the 2016 source.
- **Next source chapter: Chapter 7 — Otoplasty (printed p. 51).**
- All Chapter 6 cards remain `source-extracted`; latest GitHub Actions verification is pending.


## 2026-12-05 — Pearls Chapter 7: Otoplasty

- Added 22 original cards mapped to the verified related Study Room lesson ID `head-neck-ear-reconstruction`. There is no separate Otoplasty lesson; this limitation is recorded in the source map rather than inventing a lesson ID.
- Coverage: prominent-ear deformity analysis, antihelical fold correction, Mustardé and Furnas sutures, Gibson’s principle, Stenström scoring, conchal reduction/setback, lobule assessment, neonatal molding, hidden helix, telephone deformity, haematoma and chondritis.
- No microtia reconstruction content was added; the source chapter’s otoplasty scope was kept distinct from the broader congenital ear reconstruction curriculum.
- **Next source chapter: Chapter 8 — Rhinoplasty (printed p. 59).**
- Latest data commit requires GitHub Actions verification; Chapter 7 cards remain `source-extracted`, not clinically validated.


## 2026-12-05 — Pearls Chapter 8: Rhinoplasty

- Added 26 original source-grounded cards mapped to the existing Study Room lesson ID `rhinoplasty`; no new lesson ID was invented.
- Coverage: indications, nasal skin envelope, vascular and sensory anatomy, three nasal vaults, keystone and scroll areas, tip support, internal/external nasal valves, spreader and alar batten grafts, septal anatomy and complications, turbinates, surgical approaches, L-strut preservation, middle-vault collapse, tip sutures, columellar strut, graft selection and osteotomy indications.
- Excluded outdated or overgeneralised ethnic-nose comparisons, fixed aesthetic ideals/measurements, historical filler-safety instructions, fixed postoperative timelines and routine perioperative drug advice from the 2016 source.
- Explanations connect each fact to a specific operative decision, support mechanism, airway consequence or complication rather than restating the answer.
- All 26 cards are marked `source-extracted`; this is not a claim of current clinical validation. Existing card IDs and review history were not changed.
- **Next source chapter: Chapter 9 — Skin Resurfacing (printed p. 69).**
- GitHub Actions verification for the new card commit is pending.


## 2026-12-05 — Pearls Chapter 9: Skin Resurfacing

- Added 29 original flashcards, mapped to the existing `skin-care` Study Room lesson ID. No separate Skin Resurfacing lesson exists, so no new lesson ID was invented.
- Coverage: resurfacing modalities and indications, Fitzpatrick phototype and pigmentary risk, wound response, patient selection, chemical injury depth, AHA/Jessner/TCA/phenol concepts, tyrosinase and pigment management, phenol complications, laser-tissue interaction and safety, CO2 versus Er:YAG thermal effects, dermabrasion and microdermabrasion.
- Excluded fixed isotretinoin washout intervals, fixed postoperative timelines, old peel concentrations and rigid race-based contraindications from the 2016 source. Current clinical evidence and individual risk assessment take precedence over historical textbook rules.
- Explanations focus on treatment selection, depth control, wound biology, pigmentary risk, systemic toxicity and laser safety rather than restating answers.
- All 29 cards are marked `source-extracted`; this is not a claim of current clinical validation. Existing card IDs and review history were not changed.
- Total Pearls flashcard IDs: 305; uniqueness check passed.
- Chapter 9 card commit verification was completed successfully in Build check #2809.


## 2026-12-05 — Pearls Chapter 10: Chemical Peels

- Added 24 original Chapter 10 cards, mapped to the verified existing Study Room lesson ID `chemical-peels` (the dedicated lesson already exists; no new lesson ID was invented).
- Coverage: Baker and Hetter phenol–croton oil principles, croton oil as the active depth determinant, Jessner/TCA sequencing, frosting endpoints, TCA tissue buffering, phenol systemic safety and disposition, pigmentary sequelae, retinoid mechanisms and preconditioning, photoaged histology, melasma pattern and peel complications.
- Avoided duplicating Chapter 9's general peel-depth, Fitzpatrick, tyrosinase and phenol-cardiotoxicity cards. Did not encode historical Baker formula quantities, fixed peel concentrations, rigid treatment intervals or outdated race-based rules as current prescriptions.
- The source contains an internal inconsistency in its TCA-versus-phenol pigment-risk statements; no flashcard was built from that contradictory comparison.
- Explanations link each fact to penetration, endpoint recognition, wound healing, pigmentary consequences or systemic safety. All 24 cards remain `source-extracted`, not clinically validated.
- Total Pearls flashcard IDs: 329; uniqueness check passed; existing IDs and review history preserved.
- **Next source chapter: Chapter 11 — Alloplastic Augmentation of the Facial Skeleton (printed p. 85).**
- GitHub Actions verification for the Chapter 10 card commit is pending.
## Pearls of Wisdom — Board scope clarification (authoritative, 2026-12-05)

- PLASTQUEST is intended to support **both European and American plastic surgery board preparation**. Pearls flashcards and source-derived study content must not be restricted to the EBOPRAS oral-exam topic list.
- **Facial fractures and other facial skeletal trauma are IN SCOPE whenever they appear in the source material or the relevant curriculum.** Include the source's relevant fracture concepts, classifications, anatomy, assessment, investigations, treatment principles, complications and reconstruction where covered.
- The previous request to omit facial fractures applied only to the user's EBOPRAS mock-exam practice set, because those topics were not expected in that particular oral examination. It was never intended as a restriction on PLASTQUEST's educational content. This preference is now superseded.
- Do not omit, suppress or filter a source topic merely because it is not expected in EBOPRAS. Keep board-specific mock-exam selection separate from the comprehensive educational curriculum.
- Continue to apply normal source-quality safeguards: preserve source scope, identify historical material, avoid presenting outdated recommendations as current practice, and distinguish source-derived recall from current clinical guidance.
- Chapter 11 source review note: the Alloplastic Augmentation chapter discusses reconstruction of secondary facial skeletal deformity after facial trauma as an indication, but does not provide a dedicated facial-fracture assessment or treatment section. The 23 Chapter 11 cards remain within the chapter's actual scope; fracture-specific cards should be added when the relevant source chapters are reached.


## 2026-12-05 — Flashcard flip icon and Pearls Chapter 11

- Replaced the revealed-card text hint with a compact click/flip icon at the lower-right corner. The card remains clickable and keyboard-operable; rating controls remain outside the card interaction area.
- Added 23 original Chapter 11 cards for Alloplastic Augmentation of the Facial Skeleton (printed pp. 86–90), covering biomaterial biology/selection, load-bearing versus contour augmentation, adult indications/sites, smooth versus porous implant response, subperiosteal placement, infraorbital nerve protection, negative-vector midface, paranasal/malar/chin augmentation, mentalis and mental nerve risks, and implant complications/infection.
- Chapter 11 cards map to existing Study Room lesson ID `genioplasty`, an imperfect mapping because the current lesson focuses on chin surgery and does not comprehensively teach malar, infraorbital or paranasal implants. No lesson ID was invented.
- This chapter contains no dedicated facial-fracture management section; it identifies secondary facial skeletal deformity after facial trauma as an augmentation indication. Fracture-specific material remains in scope and will be included when covered by the relevant source chapters.
- Did not convert the 2016 source's fixed skeletal-growth ages, percentage thresholds, comparative infection-rate claims or fixed implant-replacement interval into current clinical rules.
- All Chapter 11 cards are marked `source-extracted`, not clinically validated. Total Pearls flashcard IDs: 352; 23 new cards; existing IDs and review history preserved.
- Chapter 10 CI #2810 was confirmed successful. Chapter 11 data CI #2814 and roadmap CI #2815 were still running at last check; verify before marking complete.
- **Next source chapter: Chapter 12 — Lasers (printed p. 91).**
## 2026-12-05 — Pearls Chapter 12: Lasers

- Added 24 original flashcards from Chapter 12 (printed pp. 92–96), mapped to the existing Study Room lesson ID `skin-care` as the nearest available cutaneous-aesthetics lesson. The Study Room topic catalogue lists Lasers under Foundations, but no dedicated laser lesson route was verified; this mapping is therefore a documented limitation, not a claim of full lesson coverage.
- Coverage: fluence and irradiance, pulse modes, chromophores, ablative versus non-ablative treatment, selective photothermolysis, cooling, pulsed-dye laser indications, Q-switched tattoo treatment and paradoxical pigment darkening, hair removal, IPL, CO₂ and Er:YAG tissue effects, fractional photothermolysis, resurfacing complications, herpes reactivation and scar morphology/laser selection.
- Avoided treating 2016 fixed outcome percentages, session counts, device-specific wavelength claims and isotretinoin washout recommendations as universal current guidance. Antiviral prophylaxis is described as risk-based rather than a fixed prescription.
- Explanations link physical parameters to tissue interaction, selectivity, complication risk and treatment choice. All cards remain `source-extracted`, not clinically validated.
- Total Pearls flashcard IDs: 376; Chapter 12 adds 24; uniqueness check passed and prior IDs/review history are preserved.
- Comprehensive European and American board scope applies: do not omit source topics merely because they are not expected in EBOPRAS mock exams. Facial fractures remain in scope when present in source chapters.
- **Next source chapter: Chapter 13 — Soft-tissue Fillers (printed p. 99).**


## 2026-12-05 — Medical Search flashcard coverage

- Medical Search now indexes the curated Pearls of Wisdom flashcard library alongside structured Study Room lesson sections and interactive pilot teaching content.
- Flashcard records include the question, answer, explanation, topic/world, tags and internal source/page provenance in the searchable text; source provenance is shown in search results for traceability.
- Search results distinguish flashcards from lesson sections and provide a direct **Review card** action that opens the exact card in a one-card recall session. Existing review scheduling and rating behaviour are reused; no duplicate card data or review state is created.
- Search matching includes flashcard question, answer, explanation, tags and source metadata, while preserving the existing world filter and multi-term matching behaviour.
- Added build-time checks to ensure the Pearls flashcard source is registered in Medical Search and the result action remains wired.
- Fixed a missing comma between the Chapter 11 and Chapter 12 flashcard records that caused the previous TypeScript build to fail.
- CI must be rechecked after these changes; do not mark the integration complete until build and Worker checks pass.


## 2026-12-05 — Pearls Chapter 13: Injectable Fillers

- Added 23 original flashcards from Chapter 13 (printed pp. 99–104), mapped to the verified existing Study Room lesson ID `soft-tissue-fillers`.
- Coverage: ideal filler properties and movement-related longevity, gentle fat harvest and processing, small-aliquot grafting, tethered-scar limitations, HA properties and cross-linking, CaHA and PLLA mechanisms, permanent-filler trade-offs, regional anaesthesia, threading/fanning/cross-hatching, bruising prevention, contour irregularities, nodules and HA-specific hyaluronidase, high-risk facial vessels, early vascular warning signs, midface-first planning and additional regional applications.
- Cross-checked the Chapter 13 vascular-occlusion passage against Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 105, pp. 1474–1475. The original 2016 Pearls recommendations (slow/low-pressure injection, sudden pain or blanching, topical nitroglycerin, HA hyaluronidase, and a cited proposal for 1 week of LMWH) are retained as source-specific historical content rather than silently discarded.
- Added Janis-source cards for its immediate high-dose pulsed hyaluronidase description (450–600 units hourly until clinical improvement), listed adjuncts (nitropaste, warm compresses, aspirin, sildenafil, possible hyperbaric therapy) and emergency ophthalmology consultation for vision loss. Janis itself calls this an evolving area and cites DeLorenzi 2017; these are identified as 2022 textbook recommendations, not declared a universal 2026 protocol.
- Corrected the prior unsupported label that called the 2016 rescue regimen simply “outdated.” A later source's omission of LMWH is not proof that the 2016 proposal is ineffective; it is now clearly attributed to its source and date.
- The explanations connect each recall fact to graft survival, tissue plane, product behaviour, anatomy, contour outcomes or complication prevention. All 23 cards remain `source-extracted`, not clinically validated.
- Total Pearls flashcard IDs: 399; existing IDs and review history are preserved.
- Medical Search now indexes all Pearls flashcards and supports direct one-card review from search results. The search integration build and Worker check passed in Build check run `47566122472`; the Chapter 13 card commit has a separate CI run queued and must be verified before final sign-off.
- **Next source chapter: Chapter 14 — Hair Removal / Hair Transplantation (printed p. 107).**


## 2026-12-05 — Pearls Chapter 14: Hair Removal / Hair Transplantation

- Added 24 original flashcards from Chapter 14 (printed pp. 107–113).
- Hair-transplantation cards map to the verified Study Room lesson ID `hair-transplantation`; laser hair-removal cards map to the verified `foundations-lasers-in-plastic-surgery` lesson and its `hair-tattoo` section.
- Coverage: androgenetic alopecia biology and DHT, finasteride mechanism, Norwood–Hamilton and Ludwig classifications, telogen versus anagen effluvium, donor dominance and occipital donor selection, FUT versus FUE, FUE donor scarring, historical punch-graft limitations, natural hairline and graft orientation, donor scar widening, recipient folliculitis, long-term progression counselling, scalp reduction and scalp expansion, laser hair-removal contrast, poor response of grey/white hair and Nd:YAG selection in darker phototypes.
- Avoided outdated fixed hair-growth timelines, obsolete graft-size prescriptions, and source-era rigid contraindication/medication lists. Medication mechanism is tested without turning the card into a prescription.
- Laser physics, anagen targeting, melanin chromophore and IPL distinctions already covered in Chapter 12 were not duplicated; this chapter adds the distinct candidate-selection and phototype points.
- All 24 cards are source-extracted and remain subject to clinical review. Medical Search automatically indexes these cards and links each result to its existing lesson/card review flow.
- Total Pearls flashcard IDs: 423; duplicate-ID check required before final CI sign-off.
- **Next source chapter: Chapter 15 — Body Contouring (printed p. 115).**


## 2026-12-05 — Chapter 13 vascular-occlusion source comparison correction

- User correctly challenged the unsupported claim that the 2016 Pearls vascular-occlusion advice was outdated merely because of its publication date. That claim was withdrawn.
- Compared Pearls Chapter 13 (2016, printed p. 104–105) with Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 105, pp. 1474–1475, and its cited DeLorenzi 2017 high-dose pulsed hyaluronidase protocol.
- Restored attribution to the 2016 text for slow/low-pressure injection, sudden pain or blanching, topical nitroglycerin, hyaluronidase for HA, and the historical one-week LMWH proposal. Added separate Janis 2022 cards for the high-dose pulsed HA protocol, adjuncts and urgent ophthalmology escalation for visual symptoms.
- The two source eras are distinguished explicitly. Janis's 2022 recommendations are not represented as a universally current 2026 protocol; clinical application requires current local guidance. No source recommendation is removed solely because it is absent from a later text.


## 2026-12-05 — Pearls flashcard quality audit restarted from Chapter 1

- Re-established the editorial rule: source metadata is internal only. Learners see the recall question, answer and clinically useful explanation, never the book title, chapter, printed page, edition or citation.
- Audit order follows Pearls chapter order. Chapter 1, *Strategies for Studying*, is intentionally excluded because it contains study-method advice rather than plastic-surgery knowledge. Chapter 2 is the first clinical-content chapter.
- Re-reviewed all 24 original Chapter 2 cards. Refined historical prompts and explanations, including the Carpue operation/publication dates and the 1817 Cooper full-thickness graft milestone.
- Added five cards for relevant source facts that were missing from the original selection: Paulus Aegineta, Vesalius/Renaissance anatomy, modern-era subdivisions, World War II's broadening of specialty scope, and the technical requirements for early microsurgery.
- The available Janis library search did not locate a directly comparable history chapter; this pass therefore does not claim cross-source validation. The 2016 facts are retained as historical recall, not current clinical recommendations.
- Chapter 2 now contains 29 cards. Total Pearls flashcard IDs: 430; duplicate IDs: none. Existing IDs and review history were preserved.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_02_REVIEW.md`.
- **Next audit target: Chapter 3 — Periorbital Region and Blepharoplasty (printed p. 17).** Continue chapter by chapter from the beginning before resuming the forward production queue at Chapter 15.
- Chapter 2 CI run is pending; verify build and Worker checks before marking this pass complete.


## 2026-12-05 — Pearls Chapter 3: Periorbital Region and Blepharoplasty (quality audit)

- Restarted the flashcard audit in chapter order after Chapter 2. Reviewed all 32 existing Chapter 3 cards against the Pearls source, Janis Essentials Chapters 40, 110 and 111, and the Janis Q&A Companion.
- Updated eyelid lamellar anatomy to a three-lamellar explanation (anterior, middle and posterior), while documenting the recognised two-lamella shorthand and explicitly identifying the middle layer.
- Reconciled the traditional three-layer tear-film description with the contemporary TFOS DEWS II two-phase model (lipid over mucoaqueous). Mucin and aqueous are not presented as wholly separate layers in the modern model.
- Refined the upper-lid crease card to avoid overgeneralising East Asian anatomy; clarified canthopexy versus canthoplasty; verified levator-function thresholds against Janis Chapter 111.
- Added cards for Horner syndrome, Hering's law, and immediate lateral canthotomy/cantholysis for suspected postoperative orbital compartment syndrome. Refined the diplopia card to identify extraocular-muscle thermal injury as a cause of persistent diplopia.
- Chapter 3 now contains 35 cards. Total Pearls flashcard IDs: 433; duplicate IDs: none. Existing IDs and review history are preserved. All cards remain `source-extracted`, not independently clinically validated.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_03_REVIEW.md`.
- **Next audit target: Chapter 4 — Chemodenervation (printed p. 29).** Continue the sequential retrospective quality audit from Chapter 4 onward before returning to the forward production queue at Chapter 15.
- Chapter 3 CI run must be verified before this pass is marked complete.


## 2026-12-06 — Pearls Chapter 4: Chemodenervation (quality audit)

- Resumed the restarted retrospective Pearls audit in source chapter order. Chapter 4 (printed pp. 29–34) was checked against the full Pearls source text, Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 104, and the Janis Q&A Companion (2023), Chapter 104.
- Reviewed all 22 existing Chapter 4 cards and corrected clinically important errors/omissions: levator palpebrae superioris innervation (somatic CN III, not parasympathetic); bunny-line targets (nasalis and procerus, avoiding unintended weakening of upper-lip elevators); ptosis management context; brow descent risk from isolated frontalis treatment; and dysphagia risk with deep or excessive platysma treatment.
- The Pearls source lists levator labii superioris alaeque nasi among bunny-line muscles, whereas Janis identifies nasalis and procerus as targets and warns against toxin spread to upper-lip elevators. The card now preserves the discrepancy internally and prioritises the safety-relevant anatomical distinction; it does not present the source conflict as agreement.
- Added four original cards for brand-specific non-interchangeable potency units, the historical mouse LD50 unit definition, manufacturer-led reconstitution/storage handling, and lower-lid snap testing before lateral canthal treatment.
- Chapter 4 now contains 26 cards. Total Pearls flashcard IDs: 437; duplicate IDs: none. Existing IDs and review history are preserved. All cards remain `source-extracted`; editorial cross-source review is not independent clinical validation.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_04_REVIEW.md`.
- Chapter 3 CI run `47568506962` passed. Chapter 4 flashcard commit CI run `47568889529` was in progress at the time of this entry; verify the latest post-documentation run before sign-off.
- **Next audit target: Chapter 5 — Brow Lift (printed p. 35).** Continue the retrospective audit sequentially through Chapter 14 before resuming the forward production queue at Chapter 15 — Body Contouring.


## 2026-12-06 — Pearls Chapter 5: Brow Lift (quality audit)

- Reviewed all 24 existing Chapter 5 cards against Pearls of Wisdom pp. 35–39, Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 109, and the Janis Q&A Companion (2023), Chapter 109.
- Corrected temporal fascial terminology: temporoparietal/superficial temporal fascia is continuous with the scalp galea and facial SMAS; it is distinct from the superficial and deep layers of deep temporal fascia.
- Refined the frontal branch course and sentinel vein relationship; the sentinel vein is an operative landmark adjacent to the TLA and related to the frontal branch, which generally courses cephalad to it.
- Refined sensory nerve exit distances as approximate means and clarified notch/foramen variation. Expanded the central depression risk after excessive corrugator/procerus resection.
- Added five cards: individualised brow-position assessment, dual corrugator motor innervation, Mephisto brow, the elastic-band fixation principle, and the safe temporal dissection plane.
- Preserved the Pearls/Janis corrugator innervation terminology discrepancy (frontal/buccal vs temporal/zygomatic branch naming) in the internal explanation rather than implying identical terminology.
- Chapter 5 now contains 29 cards. Total Pearls flashcard IDs: 442; duplicate IDs: none. Existing IDs and review history are preserved. All cards remain `source-extracted`; editorial cross-source review is not independent clinical validation.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_05_REVIEW.md`.
- Chapter 4 CI run `47568889529` passed. Chapter 5 flashcard commit `e6a79fe361346a247c19fbba0f655306e06d69fd` CI run `47569396358` was queued at the time of the review entry; verify latest build and Worker checks before sign-off.
- **Next audit target: Chapter 6.** Continue the retrospective audit sequentially through Chapter 14 before returning to Chapter 15 — Body Contouring.


## 2026-12-06 — Pearls Chapter 6: Facelift (Rhytidectomy) quality audit

- Reviewed all 26 existing Chapter 6 cards against Pearls of Wisdom, 3rd ed. (2016), Chapter 6, printed pp. 41–49, with cross-source checks against available Janis material where directly comparable.
- Added nine high-yield cards for facial flap perfusion, malar-fat vascular preservation, haematoma risk factors, symptomatic great auricular nerve injury, skin-flap slough, alopecia/hairline distortion, pixie-ear prevention, male pretragal incision planning and subperiosteal midface-lift selection.
- Existing SMAS/retaining-ligament anatomy, technique comparisons, nerve-safe planes, neck assessment and haematoma management cards were retained. Medication-related risk counselling was phrased without carrying forward fixed source-era drug-stop instructions.
- Chapter 6 now contains 35 cards (26 reviewed + 9 added). Total Pearls flashcard IDs: 451; duplicate IDs: none. Existing IDs and review history preserved.
- The three Chapter 5 CI failures were investigated. The flashcard build log identified an extra opening brace before the new Chapter 5 cards and a missing opening brace before the first Chapter 6 card. Both defects were repaired in the Chapter 6 flashcard commit; fresh CI verification is required before declaring the build healthy.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_06_REVIEW.md`.
- **Next audit target: Chapter 7 — Otoplasty (printed p. 51).** Continue sequentially through Chapter 14 before resuming the forward queue at Chapter 15 — Body Contouring.


## 2026-12-06 — Pearls Chapter 7: Otoplasty quality audit

- Reviewed all 22 existing Chapter 7 cards against Pearls of Wisdom, 3rd ed. (2016), Chapter 7, printed pp. 51–57, Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 33, pp. 415–429, and the 2023 Janis Q&A Companion, Chapter 33.
- Refined three existing cards: neonatal ear-molding timing, selective cartilage scoring, and the Furnas suture pitfall that an anterior mastoid bite can narrow the external auditory canal.
- Added nine cards for ear vascularity, great auricular and auriculotemporal sensory territories, childhood otoplasty timing, structured preoperative assessment, avoiding tight posterior skin excision, permanent suture extrusion, chondritis management and avoiding over-setback.
- Documented source distinctions: Janis recommends molding within 72 hours (possible benefit to 3 weeks), whereas Pearls gives a 6–8-week window; Pearls favours selective scoring in thick cartilage while Janis discusses the growing preference for cartilage-sparing approaches; age recommendations vary and are individualised. No fixed prophylactic antibiotic regimen was added because Pearls itself describes variable practice and no Level 1 evidence.
- Chapter 7 now contains 31 cards (22 reviewed + 9 added). Total Pearls flashcard IDs: 460; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_07_REVIEW.md`.
- **Next audit target: Chapter 8 — Rhinoplasty (printed p. 59).** Continue sequentially through Chapter 14 before resuming the forward production queue at Chapter 15 — Body Contouring.


## 2026-12-06 — Pearls Chapter 8: Rhinoplasty quality audit

- Reviewed all 26 existing Chapter 8 cards against *Pearls of Wisdom*, 3rd ed. (2016), Chapter 8, printed pp. 59–68; cross-checked relevant content against Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 115, and the 2023 Janis Q&A Companion, Chapter 115.
- Refined two cards: nasal-tip vascularity now distinguishes lateral nasal (facial artery), columellar (superior labial artery) and possible dorsal nasal (ophthalmic circulation) contributions; external nasal valve anatomy now includes medial and lateral supporting structures and is distinguished from internal-valve narrowing.
- Added ten clinical cards covering preoperative assessment, systematic nasal analysis, structural airway causes, Cottle manoeuvre interpretation, rhinomanometry, dorsal aesthetic lines, septal haematoma urgency, component dorsal reduction, osteotomy sequence and costal-cartilage warping.
- Cross-source notes: the Cottle manoeuvre is supportive but not specific; Janis emphasises component dorsal reduction and middle-vault preservation; Janis Q&A Companion recommends medial osteotomies before lateral osteotomies when both are planned. Broad ethnic generalisations and fixed aesthetic measurements were not converted into universal surgical rules.
- Chapter 8 now contains 36 cards (26 reviewed + 10 added). Total Pearls flashcard IDs: 470; duplicate IDs: none. Existing IDs and review history are preserved. All cards remain `source-extracted`; editorial cross-source review is not independent clinical validation.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_08_REVIEW.md`.
- Chapter 7 CI runs verified: flashcards `47570057677`, review document `47570081039`, and roadmap `47570090447` all completed successfully.
- **Next audit target: Chapter 9 — Skin Resurfacing (printed p. 71).** Continue sequentially through Chapter 14 before returning to the forward production queue at Chapter 15 — Body Contouring.


## 2026-12-06 — Pearls Chapter 9: Skin Resurfacing quality audit

- Reviewed all 29 existing Chapter 9 cards against *Pearls of Wisdom*, 3rd ed. (2016), Chapter 9, printed pp. 69–76; cross-checked chemical peel selection, isotretinoin timing, HSV prophylaxis, phenol safety and resurfacing principles against Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 106, and the 2023 Janis Q&A Companion, Part VII, Chemical Peels.
- Refined two existing cards: Fitzpatrick IV–VI are framed as a higher-risk group rather than an automatic exclusion or deterministic prediction; isotretinoin timing now distinguishes deep chemical peeling from selected superficial/less invasive procedures.
- Added eight cards covering peel-depth classification, Wood’s lamp assessment of pigment depth, antiviral prophylaxis before deeper peels, absolute versus relative contraindications, phenol systemic cardiac risk, safe post-resurfacing care and timing after facelift/skin undermining.
- Critical source difference: Pearls (2016) gives a blanket one-year isotretinoin delay before any resurfacing. Janis (2022) and the Q&A Companion (2023) reflect later consensus: isotretinoin within 6 months is an absolute contraindication to deep chemical peels, while selected superficial procedures may be safe. The deck explicitly reflects this distinction.
- Janis recommends antiviral prophylaxis before deeper chemical peels regardless of reported HSV history. Fitzpatrick phototype remains one risk factor among several; it is not a standalone outcome predictor. Pearls' traditional 3-month post-facelift interval is retained as a historical guide, with clinical tissue recovery taking precedence.
- Chapter 9 now contains 37 cards (29 reviewed + 8 added). Total Pearls flashcard IDs: 478; duplicate IDs: none. Existing IDs and review history preserved. All cards remain `source-extracted`; cross-source editorial review is not independent clinical validation.
- Internal review record: `docs/content-reviews/PEARLS_CHAPTER_09_REVIEW.md`.
- Chapter 8 flashcard CI `47570405967` completed successfully; Chapter 8 review and roadmap CI were still running at the time of this audit.
## 2026-12-06 — Pearls Chapter 10: Chemical Peels quality audit

- Reviewed all 24 existing Chapter 10 cards against *Pearls of Wisdom*, 3rd ed. (2016), Chapter 10, printed pp. 77–84; cross-checked peel depth, TCA frosting, Jessner solution, analgesia and phenol safety against Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 106, and the 2023 Janis Q&A Companion, Chapter 106.
- Corrected the TCA frosting card: the former question/answer incorrectly conflated a medium-depth endpoint with deep TCA injury. It now tests the dense grey-white frost associated with mid-reticular dermal injury and explains graded frosting endpoints.
- Added six clinical cards covering Jessner solution composition, procedural determinants of peel depth, high-concentration TCA penetration/scarring risk, topical anaesthetic-related vasoconstriction, phenol handling in hepatic/renal dysfunction, and the safety rationale for staging extensive phenol peeling.
- Clinical synthesis: peel depth is multifactorial and is not determined by concentration alone. TCA frosting is interpreted by density and colour; high-strength TCA may penetrate irregularly. Phenol requires attention to systemic absorption and cardiac risk. No fixed dosing or historical application schedule was converted into a universal treatment instruction.
- Chapter 10 now contains 30 cards (24 reviewed + 6 added). Total Pearls flashcard IDs: 484; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: docs/content-reviews/PEARLS_CHAPTER_10_REVIEW.md.
- Chapter 9 CI runs verified: flashcards 47570582916, review 47570611254, and roadmap 47570635407 all completed successfully.
## 2026-12-06 — Pearls Chapter 11: Alloplastic Augmentation of the Facial Skeleton quality audit

- Reviewed all 23 existing Chapter 11 cards against *Pearls of Wisdom*, 3rd ed. (2016), Chapter 11, printed pp. 85–90; cross-checked implant selection, chin implant indications/contraindications, material response, bone erosion, malposition and infection management against Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 117, and the 2023 Janis Q&A Companion.
- Refined two existing cards: adult indications were expanded to reflect the source chapter; implant infection management now outlines assessment, antibiotics, wound care, drainage when indicated and possible explantation without presenting a historical fixed reimplantation interval as universal.
- Added six clinical cards covering ideal chin implant selection, contraindications/alternative skeletal correction, silicone-related bone erosion, porous polyethylene advantages/trade-offs, indications to favour autologous tissue, and superior implant malposition with bone/tooth-root resorption risk.
- Chapter 11 now contains 29 cards (23 reviewed + 6 added). Total Pearls flashcard IDs: 490; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: docs/content-reviews/PEARLS_CHAPTER_11_REVIEW.md.
- Sequence correction: the prior Chapter 10 handoff incorrectly labelled Chapter 11 as Fat Grafting. Pearls source confirms Chapter 11 is Alloplastic Augmentation of the Facial Skeleton. The next source chapter is Chapter 12 — Lasers.
- Chapter 10 CI runs verified: flashcards 47572222036, review 47572258679, and roadmap 47572265697 all completed successfully.
## 2026-12-06 — Pearls Chapter 12: Lasers quality audit

- Reviewed all 24 existing Chapter 12 cards against *Pearls of Wisdom*, 3rd ed. (2016), Chapter 12, printed pp. 91–96; cross-checked laser parameters, spot size, target thermal relaxation, Er:YAG/CO₂ differences and HSV prophylaxis against Janis *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 11, pp. 134–142.
- Refined two existing cards: clarified that Er:YAG and CO₂ both ablate by heating water, with Er:YAG producing less residual thermal coagulation; refined the PDL scar card to distinguish erythema reduction from correction of contracture or thickness.
- Added five clinical cards: tattoo wavelength matching, hair-removal wavelengths and darker phototypes, spot-size effect on penetration, target size/thermal relaxation time, and HSV prophylaxis before ablative resurfacing.
- Chapter 12 now contains 29 cards (24 reviewed + 5 added). Total Pearls flashcard IDs: 495; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: docs/content-reviews/PEARLS_CHAPTER_12_REVIEW.md.
- Clinical safeguards: no device-specific treatment settings or universal antiviral dose added; outdated blanket isotretinoin restriction was documented as historical rather than made a new universal rule.
- Chapter 11 CI verified after completion: flashcard run 47573115955, review run 47573139527, and roadmap run 47573145849 all completed successfully.
- **Next audit target: Chapter 13 — Injectable Fillers (Pearls source, printed pp. 99–105).** Continue sequentially through Chapter 14 before returning to the forward production queue at Chapter 15 — Body Contouring.

## 2026-12-06 — Pearls Chapter 13: Injectable Fillers quality audit

- Verified the Pearls table of contents: Chapter 13 is **Injectable Fillers**, printed pp. 99–105. Pain Management is Chapter 13 in Janis *Essentials of Plastic Surgery*, not Pearls; Janis cross-reference used here is Chapter 105, pp. 1468–1475.
- Reviewed all 25 existing Chapter 13 cards; refined two vascular-compromise cards and added six clinical cards on static/dynamic rhytids, HA G′, contraindications, PMMA allergy testing, first actions in vascular occlusion and HA reversibility.
- Chapter 13 now contains 31 cards. Total Pearls flashcard IDs: 501; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: docs/content-reviews/PEARLS_CHAPTER_13_REVIEW.md. Chapter 12 review handoff corrected to the true Pearls Chapter 13 title.
- Clinical safeguards: vision symptoms are framed as an immediate ophthalmic emergency; current local vascular-occlusion protocols take precedence over historical adjunct lists; no universal rescue regimen or medication dose is prescribed.
- Chapter 12 CI runs 47573299020 (flashcards), 47573314788 (review), and 47573329791 (roadmap) all completed successfully.
- **Next audit target: Chapter 14 — Hair Removal/Hair Transplantation (printed p. 107 onward).**

## 2026-12-06 — Pearls Chapter 14: Hair Removal/Hair Transplantation quality audit

- Reviewed all 24 existing Chapter 14 cards against Pearls of Wisdom, 3rd ed. (2016), Chapter 14, printed pp. 107–113; cross-checked donor harvesting, hairline design/orientation and postoperative care against Janis Essentials, 3rd ed. (2022), Chapter 108, pp. 1508–1511, and the Janis Q&A Companion.
- Refined six existing cards: androgenetic alopecia hair-cycle changes; 5-alpha-reductase/DHT mechanism; telogen versus anagen effluvium; donor-zone selection; recipient-hair orientation; limitations of laser treatment for non-pigmented hair.
- Added five cards: post-transplant shedding, FUE transection risk, scalp laxity before FUT, early postoperative graft protection, and IPL versus laser distinction.
- **Repository count reconciliation (2026-12-06):** the committed source contains 26 Chapter 14 IDs (`pearls:ch14:`), not 29 as previously reported; the earlier 24+5 subtotal does not reconcile. Use 26 as the verified current count. Total Pearls flashcard IDs: 506; duplicate IDs: none. Existing IDs and review history preserved.
- Internal review record: docs/content-reviews/PEARLS_CHAPTER_14_REVIEW.md.
- Clinical safeguards: FUE is not described as scarless; donor dominance is not treated as an absolute safe-zone guarantee; source-era fixed repeat-procedure intervals and device-efficacy claims were not presented as universal current rules.
- Chapter 13 CI runs 47573564665 (flashcards), 47573596623 (review), 47573602069 (handoff correction), and 47573621272 (roadmap) all completed successfully.
- **Next audit target: Chapter 15 — Body Contouring (printed p. 115 onward).**


## 2026-12-06 — Pearls Chapter 15: Body Contouring
- Inspected the complete Pearls of Wisdom, 3rd ed., Chapter 15 extract, printed pp. 115–121.
- Added 27 original cards to `src/data/pearlsFlashcards.ts`, mapping the material across existing abdominoplasty, massive-weight-loss body-contouring, brachioplasty, medial-thigh-lift and male-aesthetic lessons. No duplicate Study Room lesson or route was created.
- Cross-checked abdominoplasty anatomy, procedure selection and complications against Janis Essentials Chapter 120 and Q&A Companion Chapter 120; regional content was cross-checked against existing Janis reviews for Chapters 118, 119, 121 and 122. UEMS ETR PRAS 2024 Body Contouring module pp. 25–27 was used for competency mapping.
- Omitted fixed complication/mortality statistics, old timing/protein thresholds and source-era liposuction dosing/protocols as universal recommendations.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_15_REVIEW.md`.
- **Next source chapter: Chapter 16 — Suction Lipectomy (printed p. 125 onward).**


## 2026-12-06 — Pearls Chapter 16: Suction Lipectomy
- Inspected the complete Pearls of Wisdom, 3rd ed., Chapter 16, printed pp. 125–130.
- Added 23 original recall cards with pearls:ch16: IDs to the existing liposuction lesson; no duplicate lesson, route or Study Room topic was created. No pre-existing Chapter 16 Pearls cards were present.
- Cross-checked anatomy, cannula physics, infiltration, SAL/UAL/PAL/SAFE, fluid management and complications against Janis Essentials Chapter 118 (pp. 1663–1676) and the Q&A Companion Chapter 118 (pp. 1051–1058). UEMS ETR PRAS 2024 Body Contouring, Liposuction and Fat Grafting pp. 25–26 was used for competency mapping; no separate liposuction-only competency tier is claimed.
- Important correction: the older Pearls 35 mg/kg lidocaine figure is not presented as a routine safe target. Janis lists 7 mg/kg as the recommended maximum in wetting solution while separately discussing historical high-dose tumescent practice. Cards defer to current anaesthetic/institutional limits and patient-specific total dose.
- Omitted historical complication/mortality rates, fixed fluid calculations and postoperative schedules as universal recommendations. Existing Study Room content and Knowledge Check/Reveal Answer interactions were not changed.
- Internal audit: docs/content-reviews/PEARLS_CHAPTER_16_REVIEW.md.
- **Next source chapter: Chapter 17 — Breast Anatomy/Embryology (printed p. 135 onward).**


## 2026-12-06 — Pearls Chapter 17: Breast Anatomy/Embryology
- Inspected Pearls of Wisdom, 3rd ed., Chapter 17, printed pp. 135–141.
- Added 20 original recall cards with `pearls:ch17:` IDs to the existing `breast-anatomy-embryology` lesson. No new Study Room lesson, route or topic was created; no pre-existing Chapter 17 Pearls cards were present.
- Cross-checked embryology, anatomy, vascularity, innervation, lymphatics, endocrine physiology and congenital variants against Janis Essentials Chapter 49 (pp. 667–677), Q&A Companion Chapter 49 (pp. 447–455), and UEMS ETR PRAS 2024 Breast Surgery — Basic Sciences and Breast Assessment (printed p. 30).
- Key nuances retained: week 4 primordium versus week 5–6 mammary ridge; accessory versus ectopic tissue; lobe/lobule/acinus terminology; collateral arterial supply; variable NAC innervation; non-exclusive axillary/parasternal lymphatic drainage; and individualised breast measurements.
- Existing lesson sections and 20 Knowledge Check items were preserved. No changes to Study Room content or Reveal Answer behaviour were required.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_17_REVIEW.md`.
- **Next source chapter: Chapter 18 — Breast Augmentation (printed p. 143 onward).**


## 2026-12-06 — Pearls Chapter 18: Breast Augmentation
- Inspected Pearls of Wisdom, 3rd ed., Chapter 18, printed pp. 143–147.
- Added 16 original recall cards with `pearls:ch18:` IDs to the existing `breast-augmentation` lesson. No new Study Room lesson, route or topic was created; no pre-existing Chapter 18 Pearls cards were present.
- Cross-checked implant dimensions, pocket selection, dual-plane principles, incision risks, tissue attenuation, rippling, symmastia and imaging after fat grafting against Janis Essentials Chapter 51 (pp. 686–709), Q&A Companion Chapter 51 (pp. 462–471), and UEMS ETR PRAS 2024 Aesthetic Surgery/Breast Surgery competencies (pp. 19, 30–31 and 37).
- Historical numeric complication rates, outdated pocket-irrigation recipes, old FDA imaging schedules and incision-specific contracture multipliers were not presented as current universal guidance.
- Existing Breast Augmentation lesson (19 teaching sections, 20 Knowledge Check items) and Reveal Answer interactions were preserved; no lesson edits were needed.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_18_REVIEW.md`.
- **Next source chapter: Chapter 19 — Breast Implant Efficacy and Safety (printed p. 151 onward).**


## 2026-12-06 — Pearls Chapter 19: Breast Implant Efficacy and Safety
- Inspected Pearls of Wisdom, 3rd ed., Chapter 19, printed pp. 151–156; cross-checked implant safety, rupture, surveillance and BIA-ALCL against Janis Essentials Chapter 51 and the Q&A Companion Chapter 51. UEMS ETR PRAS 2024 Implant-Based Breast Reconstruction pp. 37–38 explicitly includes BIA-ALCL and BIA-SCC.
- Added 12 original `pearls:ch19:` cards mapped to existing Breast Augmentation and Implant-Based Breast Reconstruction lesson sections. No new Study Room lesson, route or Knowledge Check was created.
- Contemporary correction: replaced the Pearls chapter's obsolete 3-year-then-biennial MRI schedule with current FDA/ACR integrity-surveillance guidance: initial ultrasound or MRI at 5–6 years after silicone implantation, then every 2–3 years. Symptomatic patients require individual diagnostic assessment.
- Added current safety distinctions for textured-device BIA-ALCL risk, delayed seroma work-up, BIA-SCC/other capsule-associated malignancies, prophylactic explantation counselling and patient-reported systemic symptoms without unsupported causal claims.
- Existing teaching content and Knowledge Check → Reveal Answer interactions were preserved. No lesson edits were needed.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_19_REVIEW.md`.
- Chapter 18 CI runs 47575130946, 47575167423, 47575173390 and 47575177830 all completed successfully.
- **Next source chapter: Chapter 20 — Breast Cancer (printed p. 157 onward).**


## 2026-12-06 — Pearls Chapter 20: Breast Cancer
- Inspected Pearls of Wisdom, 3rd ed., Chapter 20, printed pp. 157–174. Cross-checked the existing Breast Cancer lesson against Janis Essentials Chapter 56 (pp. 763–776), Q&A Companion Chapter 56 (pp. 508–516), and UEMS ETR PRAS 2024 Breast Cancer competencies (pp. 31–34). The dedicated prior lesson and oncoplastic reviews were also checked.
- Added 16 original `pearls:ch20:` cards mapped to existing Breast Cancer lesson sections. No duplicate Study Room lesson, route, section or Knowledge Check was created.
- Updated older Pearls screening/risk guidance rather than repeating 2014–2015 thresholds as current. Included risk-model selection, high-risk MRI as an adjunct, BI-RADS management, mammographic microcalcifications, phyllodes tumour, LCIS, DCIS axillary staging, DCIS radiotherapy, selective MRI, Paget disease, inflammatory breast cancer, male breast cancer, Stewart–Treves syndrome and oncofertility.
- Current safeguards: classic LCIS is not an automatic bilateral mastectomy indication; phyllodes tumour's old fixed 1-cm margin was not presented as universal; DCIS radiotherapy is framed around local recurrence reduction; inflammatory breast cancer is described with MDT-led multimodality treatment without copying an absolute older reconstruction prohibition.
- ASCO 2025 axillary guidance and ACS screening recommendations were used to avoid obsolete blanket statements and outdated screening schedules.
- Existing 18 teaching sections, their Reveal Answer checkpoints and the separate 20-item final MCQ bank were preserved. No lesson edits were required.
- Internal card audit: `docs/content-reviews/PEARLS_CHAPTER_20_REVIEW.md`.
- Chapter 19 CI runs 47576406762, 47576425072 and 47576432548 all completed successfully.
- **Next source chapter: Chapter 21 — Skin-Sparing Mastectomy (printed p. 175 onward).**


## 2026-12-06 — Pearls Chapter 21: Skin-Sparing Mastectomy
- Inspected Pearls of Wisdom, 3rd ed., Chapter 21, printed pp. 175–178. Cross-checked mastectomy flap viability and reconstruction decisions against Janis Essentials Chapter 58 (pp. 794–804), Q&A Companion Chapter 58 (pp. 527–533), and UEMS ETR PRAS 2024 Breast Surgery competencies (pp. 32–33).
- Added 12 original `pearls:ch21:` cards mapped to existing Implant-Based Breast Reconstruction sections. No new Study Room lesson, route, section or Knowledge Check was created.
- Corrected the old source's fixed 5-mm flap-thickness target: no universal thickness is appropriate; the goal is adequate glandular excision while preserving a viable subcutaneous vascular plexus.
- Emphasised SSM versus nipple-sparing mastectomy, MDT-based oncologic selection, diffuse inflammatory skin involvement, clinical perfusion assessment, ICG as an adjunct, and delaying reconstruction if viability is doubtful.
- Added risk factors and consequences of flap necrosis, local recurrence assessment, and appropriate postmastectomy imaging principles.
- Existing lesson content, ICG checkpoint, Reveal Answer interactions and final Knowledge Check were preserved. No lesson edits were needed.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_21_REVIEW.md`.
- Chapter 20 CI: flashcard and review runs 47576653751 and 47576681802 completed successfully. Roadmap and source-map runs 47576689944 and 47576694881 were still in progress at the start of this chapter audit and must be rechecked.
- **Next source chapter: Chapter 22 — Nipple-Sparing Mastectomy (printed p. 179 onward).**


## 2026-12-06 — Pearls Chapter 22: Nipple-Sparing Mastectomy
- Inspected Pearls of Wisdom, 3rd ed., Chapter 22, printed pp. 179–180. Cross-checked the SSM/NSM distinction and oncologic context against Janis Essentials Chapter 56 (p. 769), mastectomy flap viability and reconstruction decisions against the Q&A Companion Chapter 58 (pp. 527–533), and the UEMS ETR PRAS 2024 Breast Surgery curriculum (pp. 32–33).
- Added 12 original `pearls:ch22:` cards mapped to existing Implant-Based Breast Reconstruction lesson sections. No new lesson, route, section or Knowledge Check was created.
- Corrected older blanket selection rules: tumour-to-nipple distance is not treated as a universal absolute cutoff; positive nodes alone are not an automatic contraindication; ptosis, smoking, diabetes and obesity are risk modifiers rather than universal exclusions.
- Emphasised retroareolar margin assessment, oncologic excision when nipple involvement is present, nipple vascular anatomy, incision planning, threatened nipple perfusion, reconstruction options and radiotherapy planning.
- Avoided repeating fixed historical complication/recurrence percentages as universal contemporary estimates.
- Existing lesson sections, Reveal Answer interactions and final Knowledge Check were preserved. No lesson edits were required.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_22_REVIEW.md`.
- Chapter 21 CI runs 47576848046, 47576877746 and 47576886908 all completed successfully.
- **Next source chapter: Chapter 23 — Expander–Implant and Nipple–Areolar Reconstruction (printed p. 181 onward).**


## 2026-12-06 — Pearls Chapter 23: Expander–Implant and Nipple–Areolar Reconstruction
- Rechecked Chapter 22 flashcard, review and roadmap CI; all three completed successfully. The source-map CI also completed successfully.
- Inspected Pearls of Wisdom Chapter 23 (printed pp. 181–194), cross-checked expander/implant decisions against Janis Essentials Chapter 58 (pp. 794–804) and the Q&A Companion Chapter 58 (pp. 527–533), and nipple reconstruction against Q&A Companion Chapter 60 (pp. 541–547). Mapped UEMS ETR PRAS 2024 implant-based competencies (pp. 37–38).
- Added 18 original `pearls:ch23:` flashcards to existing Implant-Based Breast Reconstruction and Nipple-Areolar Reconstruction lesson sections. No new lesson, route, section or Knowledge Check was created.
- Corrected historical overgeneralisation: expansion timing and fill volumes are individualised; initial fill is limited by flap perfusion and tension; complete submuscular coverage has a lower-pole expansion trade-off; expander-port radiotherapy effects depend on planning; nipple reconstruction timing and positioning are patient- and mound-specific.
- Covered the staged reconstruction pathway, expander choice and fill safety, exchange planning, nipple flap principles, nipple sharing, projection loss and areolar tattoo/graft options. Avoided fixed historical complication rates and dated device rules.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_23_REVIEW.md`. Existing lesson interactions and MCQs were preserved.
- **Next source chapter: Chapter 24 — Breast Reconstruction: Alternative Flaps (printed p. 195 onward).**


## 2026-12-06 — Pearls Chapter 24: Breast Reconstruction — Alternative Flaps
- Completed the sequential audit of Pearls of Wisdom Chapter 24 (printed pp. 195–210), using the existing Autologous Breast Reconstruction and Basics of Flaps lessons as mapping destinations; no duplicate Study Room lesson, route, section, or Knowledge Check was created.
- Added 20 original `pearls:ch24:` flashcards to existing Autologous Breast Reconstruction sections. Coverage focuses on the pedicled latissimus dorsi, pedicled TRAM, recipient-vessel options, TUG/PAP and SGAP/IGAP donor sites, donor-site selection and flap monitoring. Detailed perforator dissection and advanced microsurgical technique remain assigned to Chapter 25 to avoid duplication.
- Cross-checked the chapter against Janis Essentials Chapter 57 (pp. 777–793), Q&A Companion Chapter 57 (pp. 517–526), the existing Basics of Flaps lesson and UEMS ETR PRAS 2024 autologous breast reconstruction competencies (pp. 39–40). Current clinical framing retained individualised flap selection, assessment of prior abdominal surgery, donor-site function, tissue quality, recipient vessel availability and urgency of free-flap compromise.
- Avoided fixed universal volume, outcome and complication rates from the 2016 source. No learner-facing source citations or editorial validation states were added.
- Existing Study Room content, Knowledge Checks, Reveal Answer interactions, routes and progress logic were preserved.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_24_REVIEW.md`.
- **Next source chapter: Chapter 25 — Breast Reconstruction: Microsurgery and Autologous Reconstruction (printed p. 211 onward).**

## 2026-12-06 — Breast flashcard distribution audit and rebalance
- Audited the learner-facing Breast flashcard topic distribution across Pearls Chapters 17–24.
- Rebalanced the existing decks to avoid fragmented one-to-three-card subdecks and to give each major clinical topic a meaningful recall set. The final distribution is: Breast anatomy and embryology (20); Breast augmentation (20); Breast implant safety (20); Breast cancer (25); Skin-sparing mastectomy (20); Nipple-sparing mastectomy (20); Implant-based and nipple–areolar reconstruction (20); Autologous Breast Reconstruction (20).
- Added 39 original cards across Chapters 18–23. Consolidated the fragmented Chapter 20 labels (risk assessment, screening, imaging, phyllodes, LCIS, DCIS, uncommon presentations, male breast cancer, late effects and survivorship) into one coherent Breast cancer deck. Consolidated implant-based and nipple–areolar reconstruction cards into one related learner deck while preserving their existing lesson and section mappings.
- Preserved the 20-card anatomy and embryology deck and the 20-card autologous reconstruction deck. Existing IDs and lesson mappings were retained; no duplicate IDs were found in the audited Breast range.
- No Study Room lesson, route, section, Knowledge Check, or Reveal Answer interaction was created or removed. This was a flashcard coverage and deck-taxonomy correction only.
- Internal audit: `docs/content-reviews/BREAST_FLASHCARD_DISTRIBUTION_AUDIT.md`.
- **Canonical Pearls sequence remains unchanged: next is Chapter 25 — Breast Reconstruction: Microsurgery and Autologous Reconstruction (printed p. 211 onward).**


- Completed a second pass over the 27 supplementary Janis/Essentials/Q&A Companion cards. Removed learner-facing source/book attribution and rewrote the HA filler vascular-occlusion card to avoid a fixed historical dose; internal Chapter 13 review records the 2025–2026 current-literature cross-check.
- All existing learner-facing source references identified in this pass were removed; provenance remains internal only.


## 2026-12-06 — Pre-Chapter 25 flashcard catalogue audit
- Audited the complete existing flashcard catalogue: 723 cards across 28 learner-facing topic decks.
- Consolidated the fragmented Periorbital/Eyelid and Hand Arthritis decks; balanced Skin Resurfacing/Chemical Peels; moved four hair-removal laser cards into the Aesthetic Surgery world; expanded Hand Masses and Dupuytren to 20 cards each with clinically distinct recall prompts.
- Final deck counts are recorded in `docs/content-reviews/FLASHCARD_CATALOGUE_AUDIT_2026-12-06.md`. All 28 decks now contain 20–36 cards; Rhinoplasty remains at 36 because splitting one card would create a misleading micro-deck.
- Structural scan found no duplicate IDs, no exact duplicate question stems, and no missing question/answer/explanation/topic/world/lesson/section/source metadata. This is a structural check, not independent specialist validation.
- Preserved stable IDs, lesson/section mappings, Study Room content, Reveal Answer and Knowledge Check interactions. No lesson or route was added or removed.
- The Breast distribution audit remains documented in `docs/content-reviews/BREAST_FLASHCARD_DISTRIBUTION_AUDIT.md`.
- Corrected 398 legacy lesson/section mappings and validated all 656 cards assigned to existing lesson modules against their live section IDs; zero invalid section references remain. The 67 History/Lasers cards retain explicit custom destinations where no dedicated interactive lesson exists.
- **Do not proceed to Chapter 25 until the remaining targeted card-level review and all CI gates are complete.** Canonical next chapter remains Chapter 25 — Breast Reconstruction: Microsurgery and Autologous Reconstruction.

## 2026-12-06 — Pearls Chapter 25: Breast Reconstruction — Microsurgery and Autologous Reconstruction
- Audited Pearls of Wisdom Chapter 25 (printed pp. 211–216) and cross-checked microsurgical competencies against Janis Essentials Chapter 57 (pp. 777–793), Q&A Companion Chapter 57 (pp. 519–525) and UEMS ETR PRAS 2024.
- Added 28 original `pearls:ch25:` flashcards to a separate 28-card **Microsurgical Breast Reconstruction** deck. The existing 20-card **Autologous Breast Reconstruction** deck remains intact.
- Mapped all new cards to existing Autologous Breast Reconstruction lesson sections. No duplicate lesson, route, section, Knowledge Check or Reveal Answer interaction was created.
- Coverage includes free TRAM versus pedicled TRAM, MS-TRAM/DIEP decisions, perforator selection and imaging, prior abdominal surgery, SIEA/SIEV, venous congestion, ICG, recipient-vessel strategy, thigh and Rubens donor-site considerations, monitoring, salvage and backup planning.
- Avoided fixed perforator counts, universal CTA/MRA rules, fixed recipient-vessel dimensions and historical outcome percentages. Recipient-vessel and imaging choices are individualised.
- Internal audit: `docs/content-reviews/PEARLS_CHAPTER_25_REVIEW.md`.
- **Next source chapter: Chapter 26 — Radiation Therapy and Reconstruction.**


## 2026-12-06 — Pearls Chapter 26: Radiation Therapy and Reconstruction
- Completed the source-first review of Pearls Chapter 26, printed pp. 217–226, with references pp. 227–230. The subdeck structure was derived from the chapter's own content. Study Room was not used as a source, taxonomy, sequence or destination.
- Added **80 original flashcards across three balanced decks**: Radiation Biology and Treatment Principles (22); Radiation Injury and Head-and-Neck Reconstruction (29); Breast Reconstruction and Radiotherapy (29).
- Cross-checked breast reconstruction/radiotherapy against Janis Essentials, Janis Q&A Companion and UEMS ETR PRAS 2024. The UEMS curriculum includes the effects of ionising radiation on breast and implants, radiotherapy effects in autologous breast reconstruction, radiation effects on the chest wall and osteoradionecrosis, plus related flap/microsurgery competencies.
- Updated time-sensitive PMRT content using the 2025 ASTRO/ASCO/SSO guideline: individualised indications and target volumes, preference for moderate hypofractionation, selective bolus use and organ-sparing planning. Removed the older fixed 50-Gy schedule, routine bolus framing and rigid nodal-field rules.
- Updated osteoradionecrosis content using the 2024 ISOO-MASCC-ASCO guideline: current clinical/radiographic characterisation without a fixed exposed-bone duration, jaw dose ≥50 Gy as a risk marker, early dental assessment, indicated extraction ideally ≥2 weeks before RT only when oncologically safe, and lifelong oral prevention.
- Excluded historical complication percentages, fixed paediatric radiation thresholds and universal reconstruction timing rules where the evidence is dated or decisions are individualised.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_26_REVIEW.md`. No Study Room lessons, routes, sections or Knowledge Checks were changed.
- Current catalogue: **831 cards across 32 topic decks**. Build and Worker checks remain to be verified before claiming release readiness.
- **Next source chapter: Chapter 27 — Gynecomastia (printed p. 231 onward).**


## 2026-12-06 — Pearls Chapter 27: Gynecomastia
- Completed source-first review of Pearls Chapter 27, printed pp. 231–238. Deck taxonomy follows the chapter's own content; Study Room was not used.
- Added **68 original flashcards across three decks**: Gynecomastia: Clinical Foundations and Aetiology (22); Gynecomastia: Diagnostic Work-up and Non-operative Management (23); Gynecomastia: Surgical Planning and Techniques (23).
- Cross-checked Janis Essentials Chapter 55, Janis Q&A Companion Chapter 55 and UEMS ETR PRAS Version 2/2024. Updated dated clinical recommendations using 2026 SIAMS, 2019 EAA and ACR male breast imaging guidance.
- Clarified that typical gynecomastia does not require routine breast imaging under ACR criteria, while SIAMS 2026 suggests ultrasound in younger men; the variation is retained explicitly. Testicular ultrasound and the updated endocrine work-up are represented as guideline-based recommendations.
- Removed outdated blanket claims about tamoxifen, aromatase inhibitors, danazol, testosterone and fixed adolescent surgery timing.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_27_REVIEW.md`. No Study Room assets changed.
- Catalogue after Chapter 27: **899 cards across 35 topic decks**. Chapter 27 build and Worker checks are pending verification.
- **Next source chapter: Chapter 28 — Breast Reduction and Mastopexy (printed p. 239 onward).**


## 2026-12-06 — Pearls Chapter 28: Breast Reduction and Mastopexy
- Completed source-first review of Pearls Chapter 28, printed pp.239–245. Deck taxonomy follows the chapter's own content; Study Room was not used.
- Added **70 original flashcards across three decks**: Reduction Mammoplasty: Patient Assessment and Operative Principles (24); NAC Perfusion, Complications and Revision (20); Mastopexy, Tuberous Breast and Augmentation-Mastopexy (26).
- Cross-checked Janis Essentials, Janis Q&A Companion, UEMS ETR PRAS 2024 and the ASPS reduction mammaplasty guideline (2022; reaffirmed 2026).
- Updated the teaching emphasis to symptom-driven indication, individualised risk counselling, inferior/superomedial pedicle options, NAC perfusion and sensation, histopathology, variable lactation outcomes, ptosis classification, tuberous breast correction and single-stage versus staged augmentation-mastopexy.
- Removed rigid historical thresholds and fixed outcome percentages that should not be taught as universal rules.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_28_REVIEW.md`. No Study Room assets changed.
- Catalogue after Chapter 28: **969 cards across 38 topic decks** (899 after Chapter 27 plus 70 new cards).
- Chapter 26 duplicate export was fixed before Chapter 28 work; each of Chapters 26, 27 and 28 is now included once in the exported array.
- **Next source chapter: Chapter 29 — Hand Anatomy / Embryology (printed p. 249 onward).**


## 2026-12-06 — Pearls Chapter 51: Salivary Gland Tumors
- Continued the separate Pearls-derived flashcard curation stream; this does not change the canonical Janis Essentials Study Room curriculum or its continuation pointer.
- Added **34 original cards** for Pearls Chapter 51 (printed pp. 491–508), integrated into the main flashcard index and mapped to the existing `head-neck-cancer-staging-management` lesson section `hnc-salivary` strictly as a destination.
- Cross-checked against Janis Essentials Chapter 38, Q&A Companion Chapter 38 and UEMS ETR PRAS 2024 general non-skin head-and-neck neoplasia competencies. No standalone salivary-specific UEMS competency was found or claimed.
- Applied ASCO and ESMO–EURACAN salivary malignancy guidance to avoid outdated source-era absolutes: individualised imaging and biopsy, Milan cytology risk categories, safe facial nerve preservation, tailored parotidectomy extent, risk-based neck management and adjuvant RT.
- Internal clinical/editorial review: `docs/content-reviews/PEARLS_CHAPTER_51_REVIEW.md`. Source map updated.
- No Study Room lesson content, route, section, checkpoint or Knowledge Check was changed.
- Technical closure remains conditional on all three CI gates: `npm install`, `npm run build`, and `npm run worker:check`.
- **Next Pearls flashcard chapter: Chapter 52 — Head and Neck Reconstruction (printed p. 509 onward).**


## 2026-12-06 — Pearls Chapter 52: Head and Neck Reconstruction
- Completed source-first review of Pearls of Wisdom Chapter 52, printed pp. 509–516.
- Added **35 original cards** and integrated them into the main Pearls flashcard index. Coverage includes mandible, buccal/oral cavity and tongue, pharyngoesophagus, recipient vessels and frozen neck, maxilla/midface, skull base, scalp and free-flap pedicle safety.
- Cross-checked against Janis Essentials Chapters 45–46, Q&A Companion Chapters 45–46 and UEMS ETR PRAS Version 2/2024 Head and Neck reconstruction competencies (pp. 103–108) plus Microsurgery (p. 121).
- Updated osteoradionecrosis/dental extraction content using the 2024 ISOO–MASCC–ASCO guideline. Removed historical fixed ORN risk and radiation-dose statements, and corrected routine prophylactic HBO advice.
- Mapped cards to existing mandibular reconstruction, head-and-neck cancer, pharyngoesophageal reconstruction and scalp/calvarial lesson sections. Study Room content was not used to generate the cards; no lesson or route was edited.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_52_REVIEW.md`. Source map updated.
- CI run `47653095713`: `npm install`, `npm run build` and `npm run worker:check` all passed. Chapter 53 is closed.
- **Next Pearls flashcard chapter: Chapter 53 — Surgical Management of Migraine Headaches (printed p. 517 onward).**


## 2026-12-06 — Pearls Chapter 53: Surgical Management of Migraine Headaches
- Completed source-first review of Pearls of Wisdom Chapter 53, printed pp. 517–521.
- Added **25 original cards** and integrated them into the main Pearls flashcard index.
- Cross-checked against Janis Essentials Chapter 25 (pp. 315–328), Q&A Companion Chapter 25 (pp. 233–239) and UEMS ETR PRAS Version 2/2024 p. 92 (advanced nerve-related knowledge).
- Updated older diagnostic language to contemporary ICHD-3 framing; maintained neurologist-led diagnosis and strict multidisciplinary candidate selection.
- Qualified the peripheral trigger hypothesis, nerve-block/Botox localisation, and intranasal contact-point indications. Historical outcome percentages are not represented as guaranteed results.
- Mapped all cards to existing migraine lesson sections. No Study Room content, route, section, checkpoint or Knowledge Check was edited or created.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_53_REVIEW.md`. Source map updated.
- Technical closure complete: `npm install`, `npm run build` and `npm run worker:check` all passed in CI run `47654806524`. Chapter 55 is closed.
- **Next Pearls flashcard chapter: Chapter 54 — Dental Anatomy and Occlusion (printed p. 523 onward).**


## 2026-12-06 — Pearls Chapter 54: Dental Anatomy and Occlusion
- Completed source-first review of Pearls of Wisdom Chapter 54, printed pp. 523–531.
- Added **27 original cards** covering tooth structure, dental surfaces and directional terms, occlusal relationships, Angle classification, archbar dental landmarks, clinical occlusal assessment and functional guidance.
- Kept all content within the chapter's scope; excluded facial fracture and facial trauma management content.
- No dedicated Study Room lesson exists for this topic. Cards use a standalone chapter key; no unrelated lesson mapping was invented and no Study Room lesson or route was created or edited.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_54_REVIEW.md`. Source map updated.
- CI run `47653597558`: `npm install`, `npm run build` and `npm run worker:check` all passed. Chapter 54 is closed.
- **Next Pearls flashcard chapter: Chapter 55 — Local and Regional Flaps for Head and Neck Reconstruction (printed p. 533 onward).**


## 2026-12-06 — Pearls Chapter 55: Local and Regional Flaps for Head and Neck Reconstruction
- Completed source-first review of Pearls of Wisdom Chapter 55, printed pp. 533–551.
- Added **35 original cards** and integrated them into the main Pearls flashcard index. Coverage includes local flap mechanics, nasal, lip and cheek reconstruction, regional muscle/perforator flaps, and scalp/forehead reconstruction.
- Cross-checked against Janis Essentials Chapters 4, 39, 41 and 42, Q&A Companion local flap and head-and-neck reconstruction sections, and UEMS ETR PRAS 2024 reconstructive/craniofacial competencies.
- Applied clinical safeguards to historical rules and thresholds; no universal flap ratio or defect percentage is presented as an absolute indication.
- No dedicated Study Room lesson was used as a false destination. No Study Room lesson, route, section, checkpoint or Knowledge Check was created or modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_55_REVIEW.md`. Source map updated.
- Technical closure complete: `npm install`, `npm run build` and `npm run worker:check` all passed in CI run `47654806524`. Chapter 55 is closed.
- **Next Pearls flashcard chapter: Chapter 56 — Benign Skin Lesions (printed p. 555 onward).**


## 2026-12-06 — Pearls Chapter 56: Benign Skin Lesions
- Completed source-first review of Pearls of Wisdom Chapter 56, printed pp. 555–561.
- Added **35 original cards** and integrated them into the main Pearls flashcard index. Coverage includes melanocytic nevi, vascular lesions, benign fibrous/inflammatory lesions, premalignant lesions and benign subcutaneous lesions.
- Cross-checked against Janis Essentials Chapters 22–23, Q&A Companion Chapters 22–23, and UEMS ETR PRAS 2024 skin-neoplasia/vascular-anomaly competencies.
- Applied clinical safeguards to source-era content: ISSVA terminology, propranolol as first-line systemic therapy for most problematic infantile hemangiomas, correct Kasabach–Merritt association, individualised CMN and dysplastic-nevus management, and risk-based nevus sebaceous excision.
- No dedicated Study Room lesson was identified for this topic. Cards use a standalone Pearls chapter key; no unrelated Study Room lesson or route was created or edited.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_56_REVIEW.md`. Source map updated.
- Technical closure complete: CI run [`47655260414`](https://github.com/cyberfa38/plastquest/actions/runs/47655260414) passed `npm install`, `npm run build` and `npm run worker:check`. Chapter 56 is closed.
- **Next Pearls flashcard chapter: Chapter 57 — Malignant Skin Lesions (Basal Cell and Squamous Cell Carcinoma), printed p. 563 onward.**


## 2026-12-06 — Pearls Chapter 57: Malignant Skin Lesions (Basal Cell and Squamous Cell Carcinoma)
- Completed source-first review of Pearls of Wisdom Chapter 57, printed pp. 563–566.
- Added **33 original flashcards** and integrated them into the main Pearls flashcard index. Coverage includes keratinocyte carcinoma foundations, BCC and cSCC risk factors, histological patterns, biopsy, excision, Mohs surgery, nodal staging, reconstruction and advanced disease.
- Cross-checked against Janis Essentials Chapter 20 (pp. 255–275), Q&A Companion Chapter 20 (pp. 181–197) and UEMS ETR PRAS Version 2/2024 (pp. 127–132).
- Reconciled the 2016 source with the 2023 European BCC guideline and 2026 European cSCC guideline updates. Removed obsolete ingenol mebutate treatment advice, avoided fixed historical metastatic percentages and universal excision-margin rules, and updated advanced systemic treatment principles.
- Mapped cards to the verified existing `skin-soft-tissue-non-melanoma-skin-cancer` lesson sections as destinations only. Study Room content, routes, checkpoints and Knowledge Checks were not used as source material or modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_57_REVIEW.md`.
- Technical closure complete: CI run [`47656150752`](https://github.com/cyberfa38/plastquest/actions/runs/47656150752) passed `npm install`, `npm run build` and `npm run worker:check`. Chapter 57 is closed.
- **Next Pearls flashcard chapter: Chapter 58 — Malignant Melanoma: Basis and Treatment (printed p. 567 onward).**


## 2026-12-06 — Pearls Chapter 58: Malignant Melanoma
- Completed source-first review of Pearls of Wisdom Chapter 58, printed pp. 567–573.
- Added **35 original flashcards** and integrated them into the main Pearls flashcard index. Coverage includes melanoma risk and subtypes, clinical assessment, diagnostic biopsy, pathology, Breslow thickness, AJCC8 staging, imaging, wide local excision, SLNB, nodal and in-transit disease, systemic therapy, nail-unit melanoma, reconstruction and follow-up.
- Cross-checked against Janis Essentials Chapter 20 (pp. 255–275), Q&A Companion Chapter 20 (pp. 181–197) and UEMS ETR PRAS Version 2/2024 (pp. 127–132).
- Reconciled the 2016 source with the ESMO cutaneous melanoma guideline update approved November 2024 and the 2024 EADO/EDF/EORTC treatment guideline. Corrected outdated completion lymphadenectomy and systemic-treatment recommendations; aligned AJCC8, WLE margins, SLNB thresholds, imaging and contemporary adjuvant/neoadjuvant therapy.
- Mapped cards to the verified existing `skin-soft-tissue-melanoma-focused` lesson sections as destinations only. Study Room content, routes, checkpoints and Knowledge Checks were not used as source material or modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_58_REVIEW.md`.
- Technical closure complete: CI run [`47656643667`](https://github.com/cyberfa38/plastquest/actions/runs/47656643667) passed `npm install`, `npm run build` and `npm run worker:check`. Chapter 58 is closed.
- **Next Pearls flashcard chapter: Chapter 59 — Craniofacial Syndromes (printed p. 577 onward).**


## 2026-12-06 — Pearls Chapter 59: Craniofacial Syndromes
- Audited Pearls Chapter 59, printed pp. 577–582, and added **34 original flashcards** in `src/data/pearlsChapter59.ts`.
- Integrated the chapter deck into the main Pearls flashcard index. All 34 card IDs are unique.
- Validated all 34 lesson/section destinations: 10 cards to existing Craniosynostosis / syndromes; 20 to existing Craniofacial clefts sections; 4 to existing Pierre Robin sequence sections.
- Clinical content updated for contemporary genetic nomenclature, 22q11.2 testing and perioperative calcium monitoring, Stickler surveillance, syndromic airway assessment, and individualised craniofacial planning.
- No Study Room lesson, lesson content, route, checkpoint or Knowledge Check was created or modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_59_REVIEW.md`. Source map updated.
- Technical closure complete: CI run [#3213](https://github.com/cyberfa38/plastquest/actions/runs/47658191741) passed `npm install`, `npm run build` and `npm run worker:check`. Chapter 59 is closed.
- **Next Pearls flashcard chapter: Chapter 60 — Craniosynostosis (printed p. 583 onward).**


## 2026-12-06 — Pearls Chapter 60: Craniosynostosis
- Audited Pearls Chapter 60 (printed pp. 583–594) against Essentials Chapter 26 (pp. 329–345), Q&A Companion Chapter 26, the existing Craniosynostosis Study Room lesson and UEMS 2024 (pp. 63–64).
- Added **30 original clinically reviewed flashcards** in `src/data/pearlsChapter60.ts` and integrated them into the main index.
- All cards map to existing sections in the `craniosynostosis` lesson. No Study Room lesson, content, route, section, checkpoint or Knowledge Check was modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_60_REVIEW.md`. Source map updated.
- CI verification pending; do not mark Chapter 60 closed until `npm install`, `npm run build` and `npm run worker:check` pass.
- **Next Pearls flashcard chapter: Chapter 61 — Cleft Lip and Palate (printed p. 595 onward).**


## 2026-12-06 — Pearls Chapter 61: Cleft Lip and Palate
- Audited Pearls Chapter 61 (printed pp. 595–602), using the existing Cleft Lip and Cleft Palate Study Room lesson structures and UEMS 2024 cleft curriculum material for clinical alignment.
- Added **31 original clinically reviewed flashcards** in `src/data/pearlsChapter61.ts`: 16 Cleft Lip and 15 Cleft Palate.
- All cards map to verified existing sections in the two relevant Study Room lessons. No Study Room lesson, route, section, checkpoint or Knowledge Check was created or modified.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_61_REVIEW.md`. Source map updated.
- [x] CI #3225 passed all three required checks; documentation-only follow-up CI #3228 also passed all three required checks. Chapter 61 is closed.
- **Next Pearls flashcard chapter: Chapter 62 — Velopharyngeal Inadequacy (printed p. 603 onward).**

2026-12-06 — Pearls Chapter 62: Velopharyngeal Inadequacy
- Inspected Pearls Chapter 62 (printed pp. 603–608 for the teaching content), Essentials of Plastic Surgery Q&A Companion Chapter 31 (pp. 281–288), and UEMS 2024 Secondary Speech Surgery competencies (pp. 56–57); cross-checked assessment principles against current ASHA cleft/resonance assessment guidance.
- Added **35 original clinically reviewed flashcards** in `src/data/pearlsChapter62.ts`, covering terminology, causes, speech findings, closure anatomy and patterns, perceptual and instrumental assessment, hearing, nonoperative options, surgical principles, airway risk and clinical synthesis.
- Mapped all cards to 12 verified existing sections of `velopharyngeal-dysfunction-assessment-and-management`. No Study Room lesson, route, section, checkpoint or Knowledge Check was created or modified.
- Source-era closure-pattern percentages and rigid age thresholds were not presented as universal values. Chapter 63 remains the home for detailed pharyngoplasty techniques and broader speech-therapy content.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_62_REVIEW.md`. Source map updated.
- CI verification pending for the Chapter 62 integration and documentation commits.
- **Next Pearls flashcard chapter: Chapter 63 — Pharyngoplasty / Pharyngeal Flaps / Speech Therapy (printed p. 611 onward).**
