# Global Study Room Coverage Audit

**Audit date:** 2026-12-04  
**Scope:** All visible Study Room worlds, topic registry, source crosswalk, direct/pilot routing, Medical Search registration and known duplicate/placeholder decisions.  
**Status:** Global Study Room Coverage Audit complete. Navigation, Knowledge Search and route reconciliation are verified. DFSP is intentionally deferred as an internal, unmapped node because no approved Study Room source inspected to date supports a dedicated DFSP pathway. Independent clinical/editorial approval remains a separate release gate.

## Executive inventory

- **8 Study Room worlds** are registered.
- **145 visible topics** are present across the eight worlds.
- **148 curriculum registry entries** are present; three are internal crosswalk-only entries rather than visible navigation topics.
- No duplicate topic labels were found within a visible world. The 145 Knowledge Search topic cards match the 145 visible Study Room topics exactly: no missing cards, stale extras or duplicate cards.
- After the navigation/crosswalk corrections in this audit, all 145 visible topics have matching curriculum registry names and source mappings. Route reconciliation found 0 uncovered topics: all 145 resolve through a direct Study Room route or a registered pilot lesson (117 direct route conditions and 35 pilot registrations, including intentional aliases/shared routes).
- Current visible-topic source statuses: **119 source-mapped** and **26 reviewed**. No topic is marked learning-ready; independent clinical/editorial approval remains a separate gate.
- Fat Grafting, Hair Transplantation and Soft-tissue Sarcoma now have dedicated learner-facing lessons and direct Study Room routes.

## Navigation and routing corrections completed

1. Removed the standalone **Aesthetic complications** topic. Complications remain in Complication Prevention and procedure-specific lessons.
2. Removed the **Rhinoplasty principles** crosswalk-only duplicate; Rhinoplasty and Secondary Rhinoplasty remain separate.
3. Removed **Peripheral nerve injuries** from visible navigation and the topic registry, preserving its lesson file and Medical Search record. **Nerve transfers** remains visible and is now source-mapped.
4. Added **Breast assessment** and **Oncoplastic techniques** to the visible Breast world, matching their existing lessons and source mappings.
5. Replaced the overlapping **Skin cancer and melanoma** overview with **Benign and Premalignant Skin Lesions**. Melanoma and Non-melanoma skin cancer remain independent deep dives; the new parent lesson focuses on benign pigmented/non-pigmented lesions, premalignant lesions, diagnostic safety and follow-up.
6. Added an **Otoplasty** pilot/search alias to the existing **Prominent ear** lesson. This reuses the same clinical content rather than creating a duplicate lesson.
7. Normalised the Breast registry label from **Augmentation** to **Breast augmentation**.
8. Added/activated source mappings for Vascularized Composite Allografts and Transplant Immunology, Velopharyngeal Dysfunction, Chemical Peels, Genioplasty, Otoplasty, Hair Transplantation, Fat Grafting, Gender Affirmation Surgery, Nerve Transfers, Wound Healing, Sutures and Needles, Basics of Flaps and Perforator Flaps.
9. Kept **Facial fractures** and **Mandibular fractures** in the Study Room curriculum. The exclusion of the first five facial-fracture cases applies only to the 2014 Case Review index, not to Study Room teaching.
10. Kept the intentional cross-domain reuse of Facial Soft-Tissue Trauma in Trauma & Emergency and the Head & Neck source crosswalk; both refer to the same lesson, not duplicate content.

## Domain-level coverage findings

| World | Visible topics | Audit result |
|---|---:|---|
| Foundations | 16 | Visible topics align with the registry; source mapping completed for the four previously unmapped core pilots. |
| Skin & Soft Tissue | 11 | Benign and Premalignant Skin Lesions, Melanoma, Non-melanoma Skin Cancer and Soft-tissue Sarcoma are separately visible; DFSP and Margins and reconstruction remain internal. |
| Head & Neck | 27 | Visible topics align with the registry; Velopharyngeal Dysfunction mapping activated. Facial Soft-Tissue Trauma remains cross-linked to Trauma. |
| Breast | 14 | Breast Assessment and Oncoplastic Techniques added; Breast Augmentation label aligned. |
| Trunk & Lower Extremity | 9 | Visible topics align with the registry and existing lesson routes. |
| Hand & Upper Extremity | 28 | Nerve Transfers mapped; Peripheral Nerve Injuries remains out of navigation by prior decision while its search record is retained. |
| Aesthetic Surgery | 28 | Aesthetic Complications removed; Otoplasty reuses Prominent Ear; Fat Grafting and Hair Transplantation have dedicated lessons. |
| Trauma & Emergency | 12 | All 12 topics are implemented, routed and included in the completed pathway. |

## Internal crosswalk-only entries

The three entries not shown as standalone navigation topics are:
- **Facial soft-tissue trauma** under Head & Neck: intentional cross-domain source mapping to the same Trauma & Emergency lesson.
- **DFSP** and **Margins and reconstruction** under Skin & Soft Tissue: DFSP remains internal pending a directly inspected subtype-specific source; margins/reconstruction are integrated into relevant tumour lessons. Soft-tissue Sarcoma is now a visible independent lesson.

## Final disposition and release gates

1. **DFSP — intentionally deferred, not an untracked gap:** direct inspection of the approved Essentials Chapter 96 and Q&A Chapter 96 material, the relevant UEMS 2024 Sarcoma syllabus pages, and Library search results did not identify sufficient approved DFSP-specific Study Room teaching content. Search surfaced DFSP-specific detail in Case Arena material only; this is outside the Study Room source hierarchy and is not imported. DFSP remains internal and `unmapped`. Reopen only when an approved Study Room source is directly inspected. Do not invent DFSP margins, molecular details, systemic therapy or Mohs indications.
2. **Margins and reconstruction:** disposition complete; keep these principles integrated into relevant tumour lessons rather than creating a duplicate visible topic.
3. **Independent clinical/editorial approval:** this is a separate release gate, not a navigation/coverage audit blocker. All AI-assisted source mapping and lesson content remain at inspected/source-mapped status until an independent specialist review is recorded.

## Medical Search and learner-facing editorial rules

- The Otoplasty alias is registered in Medical Search and reuses the Prominent Ear pilot source.
- Peripheral Nerve Injuries remains in Medical Search while its Study Room navigation alias is removed.
- Learner-facing lessons and questions must not name Janis, UEMS, chapters or source books; provenance remains in lesson metadata and internal review files only.
- Knowledge Checks must test clinical decisions, not awareness of curriculum wording or source statements.
- Avoid repeated section-level answer reveals when the same knowledge is tested in the lesson-level Knowledge Check.
- Do not expose in-development placeholders; only topics with an interactive lesson/pilot route should be presented as ready.

## CI and release gate

- Latest CI run `47416082673` passed `npm install`, `npm run build` and `npm run worker:check` on commit `39b1fa56bcc42a60d56f54eda2146dd85ae98e7e`. The CI validator confirmed 133 imported lesson records.
- Latest roadmap/audit reconciliation commit will trigger a fresh CI run; confirm it passes before considering this documentation change complete.
- Do not mark source-mapped lessons learning-ready until independent clinical/editorial approval is recorded.


## 2026-12-05 — Current-HEAD coverage reconciliation (supersedes prior inventory counts)

- Current Study Room navigation contains **143 visible topics across 8 worlds**: Foundations 16; Skin & Soft Tissue 11; Head & Neck 25; Breast 14; Trunk & Lower Extremity 9; Hand & Upper Extremity 28; Aesthetic Surgery 28; Trauma & Emergency 12.
- Knowledge Search now contains **143 topic cards**, matching the 143 visible Study Room topics exactly. No missing cards, stale cards or duplicate world/topic keys were found.
- The previous two stale Knowledge Search cards — **Facial fractures** and **Mandibular fractures** — were removed. Both were also removed from the curriculum source crosswalk topic seed. Facial Trauma and Facial Soft-tissue Trauma remain available; no soft-tissue trauma lesson was removed.
- Crosswalk registry contains 146 entries. All 143 visible topics have a matching crosswalk topic (case-insensitive). The remaining crosswalk-only entries are intentional internal tumour/shared-domain records, not visible Study Room topics.
- Route reconciliation: 118 direct Study Room route conditions and 35 registered pilot keys, including shared/alias routes. Every one of the 143 visible topics resolves through a direct route or registered pilot; zero visible topics are uncovered.
- LessonRenderer inspection confirms independent per-section Reveal answer / Hide answer state and a separate final Knowledge Check route. These controls are not merged.
- The current full-text lesson search index contains 37 indexed entries. This count is not the same as the 143 topic-card catalogue; search cards and section-level full-text indexing are separate layers.
- Latest pre-audit CI run #2610 passed `npm install`, `npm run build` and `npm run worker:check` on commit `7fb91fa44ae022128a48381439aa301242f22ecf`. The Knowledge Search and crosswalk corrections in commits `ed751eccf64a0ea79ab77256934e1ab670b025e2` and `a9b66c27ef63e8bba5fa08786993a74390cb0666` require a fresh CI run; do not infer their success from #2610.
- Independent clinical/editorial validation and final visual UI inspection remain separate release gates. No topic is declared clinically approved or learning-ready by this engineering coverage audit.
