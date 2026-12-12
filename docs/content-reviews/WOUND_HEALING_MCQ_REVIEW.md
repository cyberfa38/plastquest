# Wound Healing MCQ Content Review — Internal QA

Date: 2026-12-01
Reviewer: PLASTQUEST AI-assisted content review (not a licensed human clinical reviewer)
Source checked: Essentials of Plastic Surgery: Q&A Companion (2023), Chapter 1 Wound Healing, including the chapter question text and answer explanations retrieved from the Library.
Scope: Original PLASTQUEST questions reviewed for source-concept consistency, answer key, distractor plausibility, clinical accuracy, ambiguity, and EBOPRAS relevance. The source is used for concepts only; no source question is reproduced verbatim.
**Disposition:** Questions marked `content-inspected` only. None is marked `clinically-reviewed` or `approved`; human clinician review remains a release gate.

## Item-by-item review

| ID | Concept / key | Source consistency & clinical QA | Distractors / ambiguity | EBOPRAS level | Disposition |
|---|---|---|---|---|
| WH-Q1 | Healing phases; overlap | Matches 3 phases, overlap, variable duration; vasoconstriction precedes vasodilation | Added a fifth distractor; avoid confusing fetal-healing option | Core | Content-inspected; stem/options revised |
| WH-Q2 | Neutrophil in first 24 h | Directly matches chapter; macrophage dominant after ~48 h | Good plausible cell distractors | Core | Content-inspected |
| WH-Q3 | Type I collagen in skin | Directly matches chapter | Distractors are collagen types; fair recall | Foundational/Core | Content-inspected |
| WH-Q4 | 6-week remodeling; net collagen static | Direct match; quantity stable while organization/cross-linking continues | One best answer; distractors target common phase confusion | Core | Content-inspected |
| WH-Q5 | Type III at ~3 weeks | Direct match; type III is early and later replaced by type I | Distractors are collagen subtypes | Core | Content-inspected |
| WH-Q6 | Tensile strength ~80% | Chapter states 80% at 10 weeks and maximum ~80%; evidence described from rat study | Wording now says approximate; learners should not treat timing as exact for every patient | Core | Content-inspected; retain caveat |
| WH-Q7 | TGF-β fibroblast migration/proliferation | Direct match. FGF increases fibroblast/keratinocyte proliferation; VEGF endothelial; EGF keratinocyte/fibroblast; PDGF fibroblast/endothelial/smooth muscle | Distractors are plausible growth-factor swaps; one best answer | Advanced/Core | Content-inspected |
| WH-Q8 | Myofibroblast contraction | Direct match | Cell-type distractors clear | Core | Content-inspected |
| WH-Q9 | Loss of contact inhibition | Direct match for split-thickness graft donor-site re-epithelialization; stem narrowed to that setting | Distractors are cellular processes; clear | Core | Content-inspected; stem revised |
| WH-Q10 | Edge apposition defines primary/secondary healing | Direct match; closure method itself is not defining | Plausible mechanism/closure distractors | Core | Content-inspected |
| WH-Q11 | Cutis laxa | Direct match; distinguishes from EDS/progeroid syndromes | Distractors are related connective-tissue disorders; fair | Core | Content-inspected |
| WH-Q12 | Vitamin A in long-term steroid use | Direct match; benefit context limited and not general supplementation | Vitamin options plausible; answer clear | Core | Content-inspected |
| WH-Q13 | Cotinine | Source supports urine cotinine for cessation assessment; caveat added because nicotine replacement can also yield positive cotinine | Distractors are tests; specificity caveat prevents overclaim | Core | Content-inspected; stem/explanation revised |
| WH-Q14 | Nicotine reduces local blood supply | Source answer is reduced local blood supply; mechanism should not imply nicotine is the sole smoking-related mechanism | Distractors clear but should be interpreted as nicotine-specific | Advanced | Content-inspected |
| WH-Q15 | Chemotherapy after 14 days | Source chapter answer is 14 days after closure; real timing is individualized and oncology coordination required | Distractors timing-based; source-specific exam answer is explicit | Advanced | Content-inspected; wording revised |
| WH-Q16 | Biofilm evades immune response | Source directly supports immune evasion; other listed claims are false/overstated | Good conceptual distractors; avoid treating as absolute resistance | Advanced | Content-inspected; stem revised |
| WH-Q17 | Keloid extends beyond original borders | Direct diagnostic distinction from hypertrophic scar | Distractors represent other scar patterns | Foundational | Content-inspected |
| WH-Q18 | Multimodal keloid treatment | Chapter's answer framework favors combination therapy for least recurrence; actual modality depends on site/size/patient | Broad strategy answer; should not imply a universal regimen | Advanced | Content-inspected; stem revised |
| WH-Q19 | Tissue hypoxia as key failure-to-heal cause | Direct match; causes include perfusion, smoking, prior injury, radiation; infection also affects oxygen tension | Distractors are less central; single-best answer | Core | Content-inspected |
| WH-Q20 | Smoking reduces oxygenation and attenuates inflammatory/proliferative phases | Chapter supports reduced oxygenation/aerobic metabolism, attenuated inflammation/proliferation, reduced collagen; cessation around 4 weeks reverses some effects | One combination best; avoid overly mechanistic certainty | Advanced | Content-inspected |

## QA limitations / next steps
- This review checked chapter text/answer explanations and clinically common principles; it is not a substitute for a human plastic-surgery faculty review.
- Source chapter's 20-question coverage is represented conceptually but this bank is not a complete chapter question set or a substitute for reading the source.
- Human reviewer should confirm question keys, language, clinical nuance, and exam appropriateness before setting any item to `clinically-reviewed` or `approved`.
- XP/mastery remain disabled while the lesson's source-review status is scaffold/unreviewed.
- Wrong-answer weak-point and spaced-review tracking is local-device persistence, not account/cloud sync yet.


## 2026-12-04 — Lesson implementation quality pass
- Inspected the live Study Room scaffold in `src/LearningEngine/lessonSchema.ts` against the directly retrieved Chapter 1 teaching text and Q&A answer explanations.
- Expanded the systemic/local factor section to include source-supported comorbidities, oxygen delivery, infection and biofilm behaviour, smoking constituents and cessation, cotinine interpretation, corticosteroids, selected vitamin deficiencies, antineoplastic timing caveats, lathyrogens and abnormal-scar distinctions/management.
- Removed all 10 inline checkpoints from this scaffold because each answer was already disclosed in its own visible teaching section. The 20-question end-of-lesson bank remains the recall assessment.
- Removed learner-facing source-attribution wording from the lesson.
- Added a fifth option to each of the 20 original Knowledge Checks; all answer indices were retained and each item still has one intended best answer.
- Verification: the Wound Healing record contains 10 teaching sections and 20 Knowledge Checks, each with five options. This is a code/content consistency check, not clinical validation.
- Status remains `inspected` / `content-inspected`. No UEMS competency code was added because a directly verified topic-specific mapping was not available in the inspected excerpt. Independent specialist clinical review remains outstanding; XP/mastery must remain locked.
- Initial CI run `47418900453` failed at the Wound Healing quality gate because the script still required four options after the lesson was correctly updated to five. `npm install` passed; build stopped at the explicit option-count assertion, so `worker:check` was skipped.
- Updated `scripts/check-wound-healing-quality.mjs` to require five non-empty options and report the five-option standard. Follow-up CI run `47419082256` was superseded by run `47419119737` on the latest lesson commit. Run `47419119737` passed all three gates: `npm install`, `npm run build`, and `npm run worker:check`.

## PR #9 regression check — 2026-12-12

- Re-inspected WH-Q19 and WH-Q20 on live main. Their learner-facing prompts, answers and explanations use direct clinical language; source IDs remain internal metadata only. No wording change was required.
- Question IDs and answer keys are unchanged. Review status remains source-inspected; independent specialist clinical validation is pending.
