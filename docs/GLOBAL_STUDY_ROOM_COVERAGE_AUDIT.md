# Global Study Room Coverage Audit

**Audit date:** 2026-12-04  
**Scope:** All visible Study Room worlds, topic registry, source crosswalk, direct/pilot routing, Medical Search registration and known duplicate/placeholder decisions.  
**Status:** Navigation and source-mapping alignment completed; final CI verification pending. Content completeness gaps are recorded below and remain open.

## Executive inventory

- **8 Study Room worlds** are registered.
- **144 visible topics** are present across the eight worlds.
- **149 curriculum registry entries** are present; five are internal crosswalk-only entries rather than visible navigation topics.
- No duplicate topic labels were found within a visible world.
- After the navigation/crosswalk corrections in this audit, all 144 visible topics have matching curriculum registry names and source mappings.
- Current visible-topic source statuses: **118 source-mapped** and **26 reviewed**. No topic is marked learning-ready; independent clinical/editorial approval remains a separate gate.
- **Two visible Aesthetic topics still lack a learner-facing lesson/route:** Fat grafting and Hair transplantation. Their primary and Q&A sources are identified and their crosswalk entries are mapped; dedicated interactive lessons remain to be created.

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
| Skin & Soft Tissue | 10 | Parent skin-cancer overview and focused melanoma/NMSC deep dives are visible. Four additional source-crosswalk subtopics remain internal pending content decisions. |
| Head & Neck | 27 | Visible topics align with the registry; Velopharyngeal Dysfunction mapping activated. Facial Soft-Tissue Trauma remains cross-linked to Trauma. |
| Breast | 14 | Breast Assessment and Oncoplastic Techniques added; Breast Augmentation label aligned. |
| Trunk & Lower Extremity | 9 | Visible topics align with the registry and existing lesson routes. |
| Hand & Upper Extremity | 28 | Nerve Transfers mapped; Peripheral Nerve Injuries remains out of navigation by prior decision while its search record is retained. |
| Aesthetic Surgery | 28 | Aesthetic Complications removed; Otoplasty reuses Prominent Ear; Fat Grafting and Hair Transplantation still need dedicated lessons. |
| Trauma & Emergency | 12 | All 12 topics have been implemented/audited; final topic CI and documentation checks are being closed. |

## Internal crosswalk-only entries

The five entries not shown as standalone navigation topics are:
- **Facial soft-tissue trauma** under Head & Neck: intentional cross-domain source mapping to the same Trauma & Emergency lesson.
- **Soft-tissue sarcoma**, **DFSP**, **Benign lesions**, and **Margins and reconstruction** under Skin & Soft Tissue: these are not currently visible as separate topics. DFSP and soft-tissue sarcoma require a future decision on dedicated lessons and navigation; margins/reconstruction may be retained as a subtopic within skin cancer lessons rather than a separate navigation item.

## Remaining content gaps and next work

1. **Fat grafting:** Janis Essentials Chapter 107 (pp. 1486–1499), Q&A Companion Chapter 107 (pp. 939–946), UEMS 2024 Aesthetic Surgery (pp. 25–26). Build the dedicated interactive lesson next in the Aesthetic sequence.
2. **Hair transplantation:** Janis Essentials Chapter 108 (pp. 1500–1512), Q&A Companion Chapter 108 (pp. 947–954). Build the dedicated interactive lesson after Fat Grafting; no separate UEMS competency was identified in the reviewed source set.
3. **DFSP and soft-tissue sarcoma:** source-crosswalk nodes exist but there is no dedicated visible lesson route. The user previously requested DFSP as a distinct topic; plan source inspection and a non-duplicative tumour pathway.
4. **Benign and premalignant skin lesions:** a dedicated 10-section lesson with 12 original Knowledge Checks is now implemented; learner-facing route and CI validation are being closed.
5. **Margins and reconstruction:** keep as an internal competency/subtopic unless the source audit demonstrates a distinct non-duplicative lesson is needed.

## Medical Search and learner-facing editorial rules

- The Otoplasty alias is registered in Medical Search and reuses the Prominent Ear pilot source.
- Peripheral Nerve Injuries remains in Medical Search while its Study Room navigation alias is removed.
- Learner-facing lessons and questions must not name Janis, UEMS, chapters or source books; provenance remains in lesson metadata and internal review files only.
- Knowledge Checks must test clinical decisions, not awareness of curriculum wording or source statements.
- Avoid repeated section-level answer reveals when the same knowledge is tested in the lesson-level Knowledge Check.
- Do not expose in-development placeholders; only topics with an interactive lesson/pilot route should be presented as ready.

## CI and release gate

- Latest CI must be re-run after the Skin & Soft Tissue lesson refactor and registry updates.
- Do not mark this audit complete until `npm install`, `npm run build` and `npm run worker:check` all pass on the final code state.
- Do not mark source-mapped lessons learning-ready until independent clinical/editorial approval is recorded.
