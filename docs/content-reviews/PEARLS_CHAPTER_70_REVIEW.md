# Pearls Chapter 70 — Vascular Anomalies: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 70, pp. 665–672 (2016).  
**Deck:** `src/data/pearlsChapter70.ts`  
**Existing Study Room destination:** `skin-soft-tissue-vascular-anomalies`  
**Learner-facing source attribution:** Hidden; provenance remains in card metadata.

## Scope and output
- Added **35 original flashcards** covering ISSVA terminology, vascular tumours versus malformations, infantile and congenital haemangiomas, propranolol safety, KHE/Kasabach–Merritt phenomenon, lobular capillary haemangioma, capillary malformation, Sturge–Weber, lymphatic and venous malformations, sclerotherapy, AVM flow/staging/embolisation, and vascular overgrowth syndromes.
- Cards map to existing sections in the vascular-anomalies lesson scaffold. No Study Room lesson prose, checkpoints, MCQs, routes, XP or progression logic was modified.
- Stable IDs use `pearls:ch70:`; source chapter and printed-page provenance are stored internally.

## Clinical/editorial safeguards
1. **ISSVA terminology:** Preserve the tumour-versus-malformation distinction but use the updated 2025 ISSVA living classification as the current reference. Avoid using “haemangioma” as a generic label for every vascular birthmark.
2. **Flow classification:** Describe malformations by vessel type, flow, extent and syndromic context; the 2016 source's simplified categories are not treated as the complete current taxonomy.
3. **Infantile haemangioma:** Typical onset after birth and proliferative/involuting course are retained, but exact age and involution percentages are not universal.
4. **High-risk lesions:** Functional threat, ulceration, structural anomaly risk and permanent disfigurement guide early specialist assessment; size alone is not the only criterion.
5. **Multiple cutaneous lesions:** Five or more lesions prompt consideration of hepatic assessment under current paediatric protocols, not a diagnosis of visceral disease.
6. **Propranolol:** Oral propranolol is first-line systemic therapy for most problematic infantile haemangiomas. The old source-era prednisone/propranolol equivalence is corrected. Feeding-related hypoglycaemia precautions and cardiovascular/respiratory adverse effects are included.
7. **Other IH treatments:** Topical timolol is limited to selected thin superficial lesions; systemic corticosteroids are generally second-line; laser and surgery are selected options rather than routine early treatment.
8. **Congenital haemangioma:** RICH, NICH and PICH are distinguished. GLUT-1 status is supportive pathology, not a substitute for clinical history.
9. **Kasabach–Merritt:** Correctly associated with kaposiform haemangioendothelioma and tufted angioma, not ordinary infantile haemangioma.
10. **Lymphatic malformation:** Macrocystic/microcystic terminology is retained while noting that the 5 mm threshold varies. Sclerotherapy is not presented as a universal cure; treatment is morphology- and anatomy-dependent.
11. **Venous malformation:** TEK is identified as the gene encoding TIE2. Imaging, symptoms and localized intravascular coagulopathy are considered in extensive disease.
12. **AVM:** Fast-flow physiology, Schöbinger staging and nidus-based planning are emphasised. Proximal feeder occlusion or unplanned partial excision is not recommended as definitive treatment.
13. **Syndromes:** Klippel–Trenaunay (slow-flow) is distinguished from Parkes Weber (fast-flow); CLOVES is placed within the PIK3CA-related overgrowth spectrum; CM-AVM includes RASA1 and EPHB4 associations.

## Contemporary cross-checks
- AAP Clinical Practice Guideline for Infantile Hemangiomas (2019): oral propranolol first-line systemic therapy, risk stratification, imaging indications, propranolol safety, topical timolol and second-line corticosteroids.
- Updated ISSVA Classification of Vascular Anomalies, living document (2025): current tumour and malformation categories and expanded flow/syndromic terminology.
- Canadian Paediatric Society, “Vascular anomalies in childhood: When to treat and when to refer” (2022): current terminology and referral approach.
- Japanese Clinical Practice Guidelines for Vascular Tumors and Malformations (published 2026): evidence-based management and safety context.
- 2026 review, “Interventional Radiology Management of Vascular Anomalies”: current sclerotherapy and embolisation principles.

## Quality checks
- 35 unique card IDs, all with Chapter 70 provenance and printed pages within pp. 665–672.
- Destination section IDs checked against existing `vascularAnomaliesLessonScaffold`.
- Central index sorted by source chapter.
- No Study Room lesson or progression logic changed.
- Cards remain `source-extracted`; this internal review is not represented as independent specialist sign-off.

## Release gate
Next source chapter confirmed from the Pearls contents: **Chapter 71 — Wound Healing/Keloids and Negative Pressure Wound Therapy**, beginning at printed p. 676.

Verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit.
