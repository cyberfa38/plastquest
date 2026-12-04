# Gender Affirmation Surgery — Internal Content Review

**Status:** Source review and technical CI completed; eligible for Interactive release  
**Lesson:** `src/LearningEngine/genderAffirmationSurgeryLesson.ts`  
**Study Room sequence:** Aesthetic Surgery, Chapter 126  
**Source mapping:** Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 126, pp. 1775–1796; Q&A Companion, 2nd ed., Chapter 126, pp. 1126–1137; UEMS ETR PRAS Version 2/2024, Genitourinary Surgery — Gender Reassignment Surgery, pp. 82–83.

## Source review and coverage

### Janis Chapter 126
- Facial feminisation: facial gender analysis, frontonasal–orbital complex, CT/3D planning, forehead contouring and anterior frontal sinus table setback, hairline correction/transplantation, middle- and lower-third procedures, and thyroid cartilage reduction.
- Facial masculinisation: forehead augmentation, standard rhinoplasty principles, three-dimensional chin augmentation and thyroid cartilage reconstruction.
- Transfeminine chest: hormone-related breast development, implant and fat-grafting options, NAC position, implant plane and mastopexy considerations.
- Transmasculine chest: technique selection by skin excess/elasticity and NAC features; periareolar/concentric approaches versus double-incision mastectomy with free nipple grafts; scar, NAC sensation and contour trade-offs.
- Metoidioplasty: simple, ring and Belgrade variants; use of hormonally enlarged clitoral tissue; urethral lengthening and standing-micturition goals.
- Phalloplasty: reconstructive components, radial forearm free flap as the most frequently used technique, other flap options, urethral reconstruction, fistula/stricture risk, flap loss, donor-site morbidity and implant-related complications.
- Transfeminine genital reconstruction: penile/scrotal skin inversion, alternatives, neovaginal lining, hair considerations, contraction/stenosis, lubrication and long-term dilation.

### Q&A Companion Chapter 126
- Reviewed the chapter question set and answer explanations across facial gender determinants, facial feminisation and masculinisation, neck cartilage, imaging, forehead and hairline, chest surgery, surgical sequence, metoidioplasty, phalloplasty and neovaginal reconstruction.
- Questions in PLASTQUEST are original, clinically framed single-best-answer items; source questions are not copied verbatim.

### UEMS 2024 mapping
- pp. 82–83: Gender Reassignment Surgery objective and competency tiers.
- BASIC knowledge: gender identity and dysphoria, associated diagnoses and psychosocial support, contraindications, national/international guidance, MDT assessment, hormone effects and detransition.
- INTERMEDIATE knowledge: chest/breast masculinisation and feminisation, genital reconstruction techniques and procedures of the breast and face.
- ADVANCED knowledge: reconstruction choices for female-to-male, male-to-female and gender-nonconforming patients; mastectomy; metoidioplasty versus phalloplasty; phallus and urethral reconstruction; testicular implants, vaginectomy, facial feminisation and breast augmentation.
- Clinical skills progress from MDT participation and psychological assessment to patient-centred decision support and MDT pathway leadership.
- Technical skills progress from local flaps and prosthesis assessment to complex flap elevation and specific gender-affirming procedures.
- These tiers are retained as internal curriculum mapping; they are not exposed as source-attribution questions in the learner interface.

## Editorial and clinical safeguards
- Use respectful, patient-centred terminology. Do not imply that every patient wants every procedure or follows a fixed sequence.
- The source includes older eligibility and WPATH SOC 7-era descriptions. The learner-facing lesson does not reproduce historical letter-count or fixed waiting-period requirements as universal current rules. It directs users to current local/national guidance and multidisciplinary pathways.
- Do not promise urinary, sexual, sensory, aesthetic or psychosocial outcomes. Explain limitations, staging, donor-site morbidity and revision risk.
- Keep source names, chapter/page references and UEMS labels out of learner-facing lesson prose and question stems.
- No outside web material was added; lesson content is based on the user's source library and clearly identified synthesis.

## Automated content audit
- 23 unique teaching sections; no duplicate section IDs.
- 20 unique single-best-answer Knowledge Check questions.
- All 20 questions parse with five options and valid answer indices.
- All explanations exceed the minimum quality-length check and provide clinical rationale.
- Study Room topic already existed in the curriculum tree. New lesson file and renderer integration were added without creating a duplicate topic.
- Import, direct availability and route integration are present in `src/App.tsx`. All three CI gates passed.

## Release gate
- `sourceReviewStatus` is reviewed.
- GitHub Actions run `47338972866` passed `npm install`, `npm run build` and `npm run worker:check`.
- Do not mark the lesson released until all three checks pass.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.
