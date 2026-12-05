# Ear Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/earReconstructionLesson.ts`  
**Topic key:** `Ear reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapters 32, 33 and 43, pp. 400–429 and 577–589.** Inspected for microtia, prominent ear, auricular anatomy, partial and total ear reconstruction, regional coverage, otoplasty and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 43: Ear Reconstruction, pp. 397–405.** Inspected for auricular anatomy, reconstruction methods, timing, microtia, prominent ear, partial defects, ear trauma and replantation.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 66: Congenital Ear Deformities, pp. 635–642.** Inspected for microtia, syndromic associations, reconstruction timing, Brent/Nagata stages, rib harvest and donor morbidity, alloplastic frameworks and hearing rehabilitation.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 77: Ear Reconstruction, pp. 743–750.** Inspected for auricular anatomy, vascularity, innervation, partial ear defects, Banner/Dieffenbach/Antia–Buch flaps, lobule reconstruction, TPF coverage, amputation and microvascular replantation.
5. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 93: High-Yield Topics, pp. 881–883.** Inspected for prominent ear techniques, neonatal molding, cryptotia, constricted ear, microtia timing and auricular sensory anatomy.
6. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 9: Ear (Cancer and Reconstruction), pp. 37–40.** Inspected for partial auricular defects, local/regional options, Antia–Buch, Banner, cartilage support and replantation.
7. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 14: Microtia, pp. 59–63.** Inspected for microtia work-up, syndromic assessment, hearing evaluation, Brent and Nagata techniques, alloplastic reconstruction, prostheses, BAHA and complications.
8. **UEMS 2024 ETR, Ear Anomalies and Ear Reconstruction, printed pp. 76–77.** Inspected for congenital/acquired ear anomalies, assessment, hearing, reconstruction options, multidisciplinary coordination and follow-up.

## Existing lesson and integration inventory

- 18 teaching sections in the existing order.
- 18 section-level checkpoints, each with question, expected answer and explanation.
- 20 final MCQs with unique IDs (`ear-q01`–`ear-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 66, 77 and 93 and Case Review 2014 Chapters 9 and 14 to the lesson's internal source metadata. Existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Ear reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- auricular anatomy, aesthetic landmarks, embryology, vascular supply and sensory innervation;
- microtia and acquired/congenital auricular deformity assessment;
- syndromic associations and the need to assess mandibular development, facial nerve function and hearing;
- autologous costal cartilage, Brent/Nagata-style staged reconstruction and framework carving;
- temporoparietal fascia coverage, porous polyethylene and prosthetic reconstruction;
- partial defects, Antia–Buch advancement, regional flaps, cartilage support and lobule reconstruction;
- acute ear trauma, preservation of viable tissue and microsurgical replantation;
- prominent ear correction, cryptotia, constricted ear and split earlobe;
- framework exposure, infection, donor-site morbidity and long-term follow-up.

### Coverage gaps or source nuances

1. **Microtia timing is more variable than the lesson's 10–12 year wording suggests.** Case Review describes Brent reconstruction beginning as early as 6 years and Nagata not before 10 because of cartilage requirements. Pearls Chapter 66 favours 9–10 years or later for adequate framework cartilage, while its high-yield chapter also cites 6–7 years. The lesson's “often around 10–12 years” is a conservative protocol but may be too narrow if read as the standard. Timing should remain technique-, cartilage- and patient-dependent.
2. **Hearing rehabilitation and BAHA sequencing:** the lesson correctly states that hearing rehabilitation should not wait for auricular reconstruction, but does not explain the surgical sequencing issue. Case Review and Pearls note that mastoid-region skin may be needed for framework coverage; coordinated otology/plastic surgery planning and transcutaneous devices can permit different timing.
3. **Middle-ear/canal reconstruction criteria:** the lesson says imaging is selected according to the otologic question but does not name the Jahrsdoerfer score or the key selection criteria for canal/middle-ear reconstruction (cochlear function, inner-ear anatomy and middle-ear/mastoid aeration).
4. **Early prominent-ear molding:** Pearls describes taping/splinting in the first 3–6 months of life, when cartilage is more malleable. This early non-operative option is not explicit in the lesson.
5. **Partial-defect algorithm detail:** Case Review and Pearls provide more specific options: Tanzer wedge excision for selected defects up to about 2 cm, Banner flap for upper-third defects, Dieffenbach/postauricular or Converse tunnel techniques for larger middle-third defects, contralateral chondrocutaneous composite flaps and cartilage struts for larger lobular defects. The lesson covers the main principles but not all these named options and thresholds.
6. **Prominent-ear technique breadth:** the lesson covers Mustardé and Furnas principles but does not name all described options such as Stenström scoring, Luckett excision and Graham–Gault techniques. These are optional advanced details rather than a core omission.
7. **Alloplastic and prosthetic pathway:** the lesson covers exposure/infection risk and osseointegrated prostheses. The Case Review adds that BAHA placement and external canal/middle-ear surgery should be coordinated to avoid compromising the reconstruction and that hearing aids may be needed very early in bilateral disease.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 18/18 present.
- **Final MCQs:** 20/20 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `auricular-anatomy` checkpoint / `ear-q01` (three structural tiers);
  - `embryology-vascularity` checkpoint / `ear-q02` (dominant arterial supply);
  - `clinical-assessment` checkpoint / `ear-q04` (hearing assessment);
  - `autologous-framework` checkpoint / `ear-q07` (contralateral template);
  - `soft-tissue-coverage` checkpoint / `ear-q08` (TPF coverage);
  - `alloplastic-prosthetic` checkpoint / `ear-q09` (vascularised cover for porous polyethylene);
  - `partial-defects` checkpoint / `ear-q11` (Antia–Buch flap);
  - `regional-flaps` checkpoint / `ear-q12` (cartilage support);
  - `acute-trauma` checkpoint / `ear-q13` (replantation);
  - `deformity-correction` checkpoint / `ear-q15` (prominent-ear anatomy);
  - `complications` checkpoint / `ear-q18` (framework exposure);
  - `clinical-planning` checkpoint / `ear-q20` (complete reconstruction plan).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and UEMS recorded.
- Section checkpoint coverage: 18/18.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2336** completed successfully after the source-metadata update.


## Cross-lesson consistency note — Microtia timing

- The separate Microtia lesson states that autologous reconstruction is often around 6–10 years, whereas this Ear Reconstruction lesson says often around 10–12 years. Source protocols vary by technique: Brent may begin around 6 years, Nagata is generally not before 10, and Pearls contains both 6–7 and 9–10+ year references. Treat timing as technique-, cartilage- and patient-dependent; harmonisation is pending approval.


## Cross-lesson note

- The Microtia lesson's new source review confirms the timing variation: 6–10 years in that lesson versus 10–12 years in this Ear Reconstruction lesson. The difference is technique-dependent and should be harmonised after approval.
