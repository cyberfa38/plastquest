# Global Study Room Coverage Audit

**Audit date:** 2026-12-04  
**Scope:** All visible Study Room worlds, curriculum registry, lesson routing, pilot routing, source crosswalk, and Knowledge Search.  
**Status:** First-pass audit complete; remediation remains in progress. This document is an internal editorial/engineering review, not a clinical approval.

## 1. Curriculum and registry alignment

- The Study Room currently exposes **144 topic entries** across eight worlds.
- The source crosswalk contains **149 registry rows**. Four rows exist only in the Skin & Soft Tissue registry and are not visible as standalone Study Room topics: **Soft-tissue sarcoma, DFSP, Benign lesions, and Margins and reconstruction**. These appear to be tumour subtopic scaffolding rather than separate learner-facing topics; decide whether to integrate them explicitly into the skin tumour pathway or expose them as distinct topics after checking the relevant lesson content.
- **Facial soft-tissue trauma** is intentionally represented in both Head & Neck and Trauma & Emergency as a cross-domain link to the same lesson. This is a deliberate shared topic, not a duplicate lesson.
- The visible world lists and curriculum topic seed otherwise align by topic name.

## 2. Study Room route coverage

- **142/144 visible topics** resolve to a direct lesson route or a registered interactive pilot.
- **Fat grafting** and **Hair transplantation** are visible and source-mapped but currently have no dedicated learner-facing lesson, direct renderer route, or pilot registration. These are the two confirmed Study Room coverage gaps.
- **Otoplasty** is intentionally routed to the existing Prominent Ear lesson; its alias is registered in the pilot catalogue and Medical Search. Do not create a duplicate Otoplasty lesson.
- Trauma & Emergency has all 12 topics routed, including the final Tetanus and Rabies topic. The latest CI run for this work passed.

## 3. Source crosswalk

- All visible topics have source mappings in the current crosswalk, including the shared Facial Soft-Tissue Trauma node.
- The four registry-only Skin & Soft Tissue entries remain unmapped and need a decision on whether they are genuine standalone curriculum topics or should be folded into the existing skin tumour pathway.
- A source-mapped status is not a release approval. Lesson content still requires clinical/editorial review and the agreed CI checks.
- No learner-facing lesson or question should mention Janis, UEMS, chapter numbers, page numbers, or ask what a source explicitly says. Source details belong only in internal review material.

## 4. Knowledge Search audit

- The Knowledge Search topic catalogue has been rebuilt from the eight canonical Study Room world lists and now contains **144 topic cards**, one for each visible topic. A follow-up check found no duplicate world/topic keys.
- The rebuild removed the duplicate **Abdominal wall reconstruction** card and stale/ambiguous labels including **Tendon injuries, Nerve injuries, Hand fractures, and Facelift and neck lift**. Current canonical topic names now drive Study and AI Exam actions.
- The full-text index is generated from the `lessons` array (132 lesson/scaffold objects in the current registry, with eligible sections over 30 characters) plus **35 interactive-pilot entries**. The 35 count refers only to pilot entries, not the total full-text index. Fat Grafting and Hair Transplantation have been added to the lesson registry.
- Full-text search remains dependent on ensuring every eligible lesson is included in the `lessons` array and that section IDs resolve correctly. The current 132-object registry should be compared against the 144 visible topic list to identify missing lessons and intentional aliases.
- Search topic cards and full-text entries should resolve to canonical world/topic names and valid lesson routes.

## 5. Duplicate and overlap review

- **Skin cancer and melanoma**, **Melanoma**, and **Non-melanoma skin cancer** are all visible. The broad umbrella scaffold contains 9 teaching sections, including separate BCC, cSCC, melanoma pathology/staging, melanoma excision/nodal management, advanced disease and reconstruction sections. The focused Melanoma scaffold contains 11 teaching sections; the focused Non-melanoma Skin Cancer scaffold contains 12. The overlap is substantial, not merely a shared introduction. Re-scope the umbrella to general lesion assessment, benign/premalignant lesions, biopsy principles and rare tumours (including DFSP) or remove it after migrating any unique material. Keep the focused melanoma and NMSC lessons as the definitive detailed pathways.
- **Otoplasty / Prominent ear** is one lesson with two curriculum labels; retain the shared route.
- **Facial soft-tissue trauma** is a shared cross-domain topic and should continue to use one lesson.
- The previous Aesthetic Complications umbrella topic remains removed; complications stay in procedure-specific lessons and the general Complication Prevention topic.

## 6. Remediation order

1. Source-grounded **Fat Grafting** and **Hair Transplantation** lessons have been created and integrated into Study Room routes and the full-text lesson registry. Verify their CI and review their search routing.
2. Resolve the Skin & Soft Tissue tumour umbrella/focused-lesson overlap and decide the four hidden registry-only tumour entries.
3. Knowledge Search topic cards have been rebuilt to all 144 visible topics; verify exact canonical names, no duplicates, and working Study/AI Exam actions.
4. Continue auditing full-text indexing for all lesson sections and stable open-section routing.
5. Re-run the global route/source/duplicate audit and all three CI checks: `npm install`, `npm run build`, `npm run worker:check`.

## 7. Verification update

- Fat Grafting and Hair Transplantation lesson, route, search registry and Knowledge Search catalogue commits all passed GitHub Actions. The latest relevant runs `47367323343` and `47367307070` passed `npm install`, `npm run build` and `npm run worker:check`.
- Knowledge Search catalogue validation: 144 cards, no duplicate world/topic keys.
- Route coverage after integration: all 144 visible topics resolve to direct lesson routes or registered interactive pilots.

## Release gates

No lesson is to be labelled learning-ready solely because it has a route or source mapping. Require source inspection, clinically meaningful non-repetitive teaching and Knowledge Checks, independent clinical/editorial approval, learner-facing source-free language, and successful CI.


## 2026-12-05 — Corrected current-HEAD coverage reconciliation (supersedes all prior counts and fracture exclusions)

- Canonical Study Room inventory: **145 unique visible topics across 8 worlds** — Foundations 16; Skin & Soft Tissue 11; Head & Neck 27; Breast 14; Trunk & Lower Extremity 9; Hand & Upper Extremity 28; Aesthetic Surgery 28; Trauma & Emergency 12.
- Knowledge Search contains **145 topic cards**, with 145 unique world/topic keys. Every visible topic has exactly one matching card; there are no missing, stale or duplicate cards.
- Facial fractures and Mandibular fractures are included in the Head & Neck curriculum, Study Room routes, Medical Search and source crosswalk. The earlier statement that they had been removed was incorrect and is superseded. Facial trauma, Facial soft-tissue trauma, Facial fractures and Mandibular fractures remain distinct curriculum topics.
- Source crosswalk topic seed contains **148 entries / 147 unique topic labels**. The repeated Facial soft-tissue trauma label is an intentional cross-domain mapping. All 145 visible Study Room topics have a matching source-crosswalk topic.
- Route reconciliation: **120 direct route aliases and 35 pilot registrations**. Every one of the 145 visible topics resolves through a direct Study Room route or registered pilot; zero visible topics are uncovered.
- Structured Medical Search registry imports **134 lesson/scaffold objects**, plus **35 interactive-pilot search records**. This full-text index is distinct from the 145 topic-card catalogue.
- Lesson search validation now requires both Facial fractures and Mandibular fractures to be present in the structured index and the learner-facing Medical Search catalogue; the former contradictory exclusion guard was removed.
- Independent section-level Reveal Answer checkpoints remain separate from each lesson's final Knowledge Check. The two fracture lessons were checked individually: 14 section checkpoints and a separate 15-question final Knowledge Check in each.
- Latest current-HEAD build validation: GitHub Actions **#2627** passed `npm install`, `npm run build` and `npm run worker:check` on `c5d17a0a0cfe0b5d6e37200389ff09f97613d4f4`. The first validator CI attempt (#2629) caught a regex-escaping syntax error in the new script; that defect was corrected in commit `48abf063fc47e7defc156897f57e80612d7f3271`. GitHub Actions #2633 passed on `48abf063fc47e7defc156897f57e80612d7f3271`: `npm install`, the new global coverage validator and all existing build checks, TypeScript, Vite build and `npm run worker:check` succeeded.
- Independent clinical/editorial validation and final visual UI inspection remain separate release gates. No topic is declared clinically approved or learning-ready by this engineering coverage audit.
