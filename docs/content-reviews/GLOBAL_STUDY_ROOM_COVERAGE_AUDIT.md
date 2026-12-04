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

- The Knowledge Search topic catalogue contains **55 topic cards**, substantially fewer than the 144 visible Study Room topics.
- The topic catalogue contains **two Abdominal wall reconstruction cards** with different descriptions. Consolidate these into one card.
- The catalogue still contains broad/legacy labels that do not exactly match the current curriculum, including **Tendon injuries, Nerve injuries, Hand fractures, and Facelift and neck lift**. These should be mapped to the current canonical topics or removed; do not route users to nonexistent or ambiguous topics.
- The catalogue does not currently expose several visible topics, including **Fat grafting, Hair transplantation, Melanoma, Non-melanoma skin cancer, Nasal and ear trauma, Eyelid and ocular emergencies, Hand trauma, Tetanus and rabies considerations, and Crush and degloving**.
- The full-text index currently contains **35 indexed sections**, all registered as interactive-pilot entries. This is not yet comprehensive full-text coverage of the Study Room lesson library. Do not describe it as a complete search across every lesson until all eligible lesson sections are indexed.
- Search topic cards and full-text entries should resolve to canonical world/topic names and valid lesson routes.

## 5. Duplicate and overlap review

- **Skin cancer and melanoma**, **Melanoma**, and **Non-melanoma skin cancer** are all visible. The latter two have dedicated focused lesson scaffolds; the broad umbrella lesson must be checked for overlap. Retain the umbrella only if it serves a clearly distinct introductory/triage purpose and does not repeat the focused lessons. Otherwise merge its unique teaching into the focused lessons and remove the redundant navigation entry.
- **Otoplasty / Prominent ear** is one lesson with two curriculum labels; retain the shared route.
- **Facial soft-tissue trauma** is a shared cross-domain topic and should continue to use one lesson.
- The previous Aesthetic Complications umbrella topic remains removed; complications stay in procedure-specific lessons and the general Complication Prevention topic.

## 6. Remediation order

1. Create and integrate source-grounded **Fat Grafting** and **Hair Transplantation** lessons. Source mappings already identify Janis Essentials Chapters 107 and 108 and their Q&A Companion chapters. Inspect the actual source files before authoring.
2. Resolve the Skin & Soft Tissue tumour umbrella/focused-lesson overlap and decide the four hidden registry-only tumour entries.
3. Rebuild Knowledge Search topic cards from the canonical visible curriculum or otherwise align the catalogue to all 144 topics; remove duplicate and stale aliases.
4. Expand full-text indexing beyond the current 35 interactive-pilot sections, with stable canonical lesson IDs and valid open-section routing.
5. Re-run the global route/source/duplicate audit and all three CI checks: `npm install`, `npm run build`, `npm run worker:check`.

## Release gates

No lesson is to be labelled learning-ready solely because it has a route or source mapping. Require source inspection, clinically meaningful non-repetitive teaching and Knowledge Checks, independent clinical/editorial approval, learner-facing source-free language, and successful CI.
