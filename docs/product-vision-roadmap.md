# PLASTQUEST Product Vision & Roadmap

## Vision
PLASTQUEST is a comprehensive, gamified plastic surgery learning platform. It is not merely an EBOPRAS question bank or an exam-specific coaching tool. It supports learners across the full specialty—from foundational science and clinical assessment to operative planning, reconstruction, aesthetic surgery, complications, and professional development.

## Product pillars
1. **Curriculum** — structured, comprehensive specialty map; topic content linked to vetted sources and curriculum standards.
2. **Learning engine** — learn, active recall, spaced repetition, application, presentation, and deliberate revisit.
3. **Clinical simulation** — case-based diagnosis, prioritization, investigations, treatment planning, operative reasoning, complications, and follow-up.
4. **Game layer** — XP, levels, skill trees, quests, achievements, streaks, mastery, boss encounters, unlocks, and optional competitive play.
5. **Personalization** — adapt the learning path to mastery, confidence, recency, missed concepts, and learner goals.
6. **Community** — cohorts, friendly leaderboards, team challenges, case discussions, and peer practice (with moderation and privacy controls).
7. **Product platform** — account-based progress, cross-device sync, accessible responsive UI, analytics, admin/content tooling, and subscription entitlements.

## Audience and use cases
- Medical students exploring plastic surgery.
- Plastic surgery residents building specialty knowledge and clinical reasoning.
- Fellows and practicing surgeons refreshing specific topics.
- Exam candidates using dedicated exam tracks (including EBOPRAS) without limiting the platform's main curriculum.

## Learning loop
**Explore → Learn → Recall → Apply → Explain → Challenge → Review**

A topic can be mastered through multiple activity types, not by marking a page complete. The system should distinguish content exposure, recall performance, case performance, oral presentation, and durable mastery.

## Curriculum structure
Use the Essentials of Plastic Surgery organization as an initial navigational backbone while allowing a source-agnostic, standards-mapped curriculum:
- Foundations
- Skin & Soft Tissue
- Head & Neck
- Breast
- Trunk & Lower Extremity
- Hand & Upper Extremity
- Aesthetic Surgery
- Cross-cutting Trauma & Emergency pathway
- Future cross-cutting tracks: research/evidence, safety, ethics, communication, perioperative care, complications

Book chapters are a reference map, not the entire curriculum. Do not claim topic-to-chapter/page mappings unless directly verified.

## Game progression principles
- XP rewards meaningful learning actions; avoid farming or duplicate rewards.
- Mastery is separate from XP and should be evidence-based.
- Skills represent competency dimensions (anatomy, assessment, investigations, decision-making, operative planning, complications, communication, etc.).
- Quests are actionable learning goals, ideally generated from current learner needs.
- Boss encounters assess integrated skills and should provide transparent feedback.
- Weak points are temporary learning signals, not permanent labels.
- Streaks should encourage consistency without punishing missed days excessively.
- Cosmetic rewards and social competition should never distort educational quality.

## Exam tracks
Exam preparation is an optional, focused pathway layered over the complete curriculum. It can provide timed stations, oral-answer structure, examiner follow-up, scoring rubrics, and exam blueprint coverage. The platform's core content remains broader than any single examination.

## Content quality and safety
- Clearly distinguish source-grounded content, editorial synthesis, and AI-generated feedback.
- Provide references and provenance where feasible.
- Keep medical content educational; do not present it as patient-specific medical advice.
- Build a content review workflow with versioning, reviewer status, correction history, and reporting.
- Avoid fabricated citations, chapter/page references, or unsupported clinical claims.

## Commercial readiness principles
Build toward:
- Account-based persistence and cross-device synchronization.
- Secure authentication and authorization.
- Server-side entitlement checks (not UI-only locks).
- Subscription/billing integration after core product validation.
- Free tier and clearly defined paid value.
- Privacy, data export/deletion, terms, disclaimers, and support processes.
- Admin tools for curriculum/content management and analytics.
- Modular architecture to support mobile/PWA and future localization.

## Development roadmap
### Phase 1 — Foundation and prototype integrity
- Comprehensive curriculum taxonomy and source mapping.
- Stable case catalog and learning modules.
- Reliable progress model and analytics.
- Clear prototype vs production status.
- Build and test automation.

### Phase 2 — Core learning gameplay
- Unified topic learning experience.
- Recall, quiz, case, oral presentation and review activities.
- Mastery model with spaced review.
- Skill tree and quest generation.
- Consistent XP rules and achievement definitions.

### Phase 3 — Clinical simulation
- Structured case workflow and decision checkpoints.
- Investigation selection and interpretation.
- Treatment/operative planning.
- Complication and follow-up branches.
- AI feedback with rubrics and source/provenance.

### Phase 4 — Account & cloud platform
- Authentication, verified email, recovery.
- User-scoped progress sync and conflict resolution.
- Profile, preferences, data export/delete.
- Admin/founder roles and moderation.
- Security/privacy review.

### Phase 5 — Community and monetization
- Cohorts, optional leaderboards, team quests.
- Subscription and entitlement system.
- Content bundles or advanced simulation tiers.
- Analytics, onboarding, retention experiments, and product feedback.

## Non-negotiable product decisions
- Do not narrow the platform to the founder's personal exam weaknesses.
- Do not confuse exam preparation with the entire specialty curriculum.
- Do not claim production-ready authentication, billing, or cloud sync until verified end-to-end.
- Do not claim a build passes without checking CI.
- Prefer small, verifiable, committed increments.
