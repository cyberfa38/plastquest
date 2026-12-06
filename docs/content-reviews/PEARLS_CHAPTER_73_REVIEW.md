# Pearls Chapter 73 — Microsurgery and Flaps: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 73, printed pp. 697–710 (2016).  
**Deck:** `src/data/pearlsChapter73.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Existing Study Room destinations:** `foundations-microsurgery`, `foundations-basics-of-flaps`, and `foundations-perforator-flaps`.  
**Learner-facing source attribution:** Hidden; provenance remains in internal card metadata.

## Scope and distribution

Added **44 original flashcards** distributed across the existing Foundations lessons:

- **Microsurgery — 30 cards:** flap definition and patient selection; ischaemia and preservation principles; anastomotic configuration and suture methods; size mismatch; supermicrosurgery; coupler selection; vessel handling and vasospasm; thrombosis and Virchow’s triad; anticoagulant mechanisms and limitations; no-reflow; Acland testing; vein graft remodelling; clinical monitoring; buried flaps; urgent salvage; leech therapy; functional muscle tension.
- **Flap principles and vascular anatomy — 20 cards:** Mathes–Nahai muscle classification; angiosome concept; Cormack–Lamberty fasciocutaneous classification; random flaps and delay; arc of rotation; ischaemia–reperfusion injury; vascularised bone; gracilis, radial forearm, lateral arm, fibula, parascapular, latissimus, trapezius, pectoralis major, groin, paramedian forehead, nasolabial, deltopectoral and reverse sural flap anatomy; soleus/gastrocnemius selection.
- **Perforator flap planning — 4 cards:** CTA mapping, ALT pedicle, vastus lateralis supply and deep inferior epigastric artery origin.

The lesson assignments are complementary and use existing IDs only. No new Study Room lesson, route, checkpoint, question bank, XP rule or progression logic was created.

## Editorial and clinical safeguards

1. Historical flap survival, re-exploration, salvage and warm-ischaemia figures are not presented as guaranteed outcomes or universal cut-offs.
2. Cooling may extend tissue tolerance but does not eliminate ischaemic injury; tissue type, temperature, perfusion and preservation conditions matter.
3. End-to-end and end-to-side anastomoses are selected according to distal perfusion, vessel quality, calibre, geometry and available recipient vessels; neither is claimed to be universally superior.
4. The old 2:1–3:1 vessel discrepancy estimate is not used as a hard limit. Several technical options are described, with the goal of a smooth, tension-free lumen.
5. Supermicrosurgery thresholds vary between definitions; the source’s <0.8 mm value is expressed as approximate rather than universal.
6. Couplers are framed for selected, soft, pliable veins. Contemporary comparative work suggests shorter anastomosis time with broadly comparable outcomes in appropriate cases, not universal device superiority.
7. Microsuture sizes and needle selection are principles-based, not fixed vessel-diameter mandates.
8. Acland strip testing is described as a gentle patency assessment; avoid traumatic forceps manipulation.
9. Heparin, aspirin, dextran and thrombolytics are not recommended as routine regimens. Their mechanisms, potential indications and clinically relevant risks are separated.
10. Hypercoagulability and smoking are not labelled automatic contraindications. Individual thrombotic, bleeding, wound-healing and recipient-vessel risks are considered.
11. No-reflow is explained as microcirculatory dysfunction despite restored large-vessel flow, not as a synonym for anastomotic thrombosis.
12. Clinical examination remains central to flap monitoring. Doppler and tissue-oxygenation technologies are presented as adjuncts with device-specific limitations.
13. A lost implantable Doppler signal is not equated automatically with flap failure; verify against clinical findings without delaying urgent escalation when compromise is suspected.
14. Suspected acute vascular compromise prompts urgent microsurgical assessment and timely exploration when indicated. A recent retrospective extremity cohort supports early intervention but is not converted into a universal minute-based rule.
15. Leech therapy is limited to selected venous congestion when surgical options are unsuitable or exhausted. Aeromonas infection and bleeding risks are highlighted; no fixed antibiotic regimen is prescribed.
16. Named flap anatomy is contextualised where a one-vessel textbook answer would be incomplete. Examples include reverse sural venous/perforator connections, the segmental soleus supply, and the difference between a generic forehead flap and a supratrochlear-based paramedian forehead flap.
17. Chapter 25 already contains dedicated microsurgical breast reconstruction cards. This deck avoids duplicating its DIEP/SIEA selection, breast recipient-vessel planning, ICG breast perfusion and breast-specific venous superdrainage material.

## Contemporary cross-checks

- A 2025 meta-analysis of mechanical versus hand-sewn venous anastomosis found shorter anastomosis time with couplers; outcomes remain subject to selection and study-design limitations (PMID 40713241; DOI 10.1016/j.jcms.2025.07.015).
- A 2026 single-centre randomised study found shorter venous anastomosis time with a coupler and no statistically significant difference in flap survival or thrombosis; it was not powered to establish equivalence (DOI 10.1186/s44452-026-00036-6).
- A 2025 retrospective extremity free-flap cohort reported 71.7% salvage among re-explored flaps and an association between timely intervention and salvage; this is cohort-specific evidence, not a universal time threshold (PMID 41942431; DOI 10.5152/j.aott.2025.25353).
- Existing UEMS ETR PRAS Version 2/2024 Microsurgery mapping in the Study Room remains the destination curriculum. This flashcard pass does not modify its competency statements or claim independent UEMS sign-off.

## Quality checks

- **44 original cards**; IDs use the `pearls:ch73:` namespace.
- Every card has internal chapter, page and edition provenance.
- All destination lesson IDs and section IDs were verified against existing lesson scaffolds.
- No Study Room teaching prose, checkpoints, Knowledge Checks, routes, XP or progression logic were changed.
- All cards remain `source-extracted`; internal editorial cross-checking is not independent specialist approval.

## Release gate

Verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit.
