import type { PlasticSurgeryLesson, LessonSection, LessonQuestion } from './lessonSchema';

const section = (
  id: string,
  title: string,
  kind: LessonSection['kind'],
  content: string,
  bullets: string[],
  question: string,
  expectedAnswer: string,
  explanation: string
): LessonSection => ({
  id, title, kind, content, bullets,
  checkpoint: { question, expectedAnswer, explanation }
});

const question = (
  id: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  answer: string,
  explanation: string,
  weakPointTags: string[],
  difficulty: LessonQuestion['difficulty'] = 'core'
): LessonQuestion => ({
  id,
  type: 'single-best-answer',
  prompt,
  options,
  correctIndex,
  answer,
  explanation,
  weakPointTags,
  difficulty,
  reviewStatus: 'content-inspected',
  sourceId: 'medial-thigh-lift-knowledge'
});

export const medialThighLiftLesson: PlasticSurgeryLesson = {
  id: 'medial-thigh-lift',
  topic: 'Medial thigh lift',
  world: 'Aesthetic Surgery',
  version: '0.1.0',
  summary: 'Assess medial thigh skin and fat excess, choose a resection vector that matches the deformity, preserve groin lymphatic and vascular structures, provide durable fascial support and manage contour and wound complications.',
  objectives: [
    'Describe the superficial fascial system, Colles’ fascia and the medial thigh support anatomy',
    'Identify the femoral triangle and the structures that must be protected during proximal dissection',
    'Assess skin excess, fat distribution, skin quality and the horizontal or vertical component of thigh ptosis',
    'Select liposuction alone, transverse, vertical or combined excision according to the deformity',
    'Plan a classic medial thigh lift using standing markings, a pinch test and appropriate patient positioning',
    'Explain fixation to Colles’ fascia and the alternative fascio-fascial suspension technique',
    'Adapt the operation for massive-weight-loss patients and distinguish the role of skin avulsion',
    'Preserve the great saphenous vein and the lymphatic-bearing soft tissue near the femoral triangle',
    'Recognise and manage wound, scar, contour, lymphatic and thromboembolic complications'
  ],
  prerequisites: ['Skin and subcutaneous anatomy', 'Liposuction', 'Wound healing', 'Aesthetic patient assessment', 'Body contouring'],
  tags: ['medial thigh lift', 'medial thighplasty', 'thigh lift', 'Colles fascia', 'femoral triangle', 'lymphoedema', 'saphenous vein', 'massive weight loss', 'skin avulsion', 'fascio-fascial suspension'],
  levels: ['beginner', 'core-resident', 'advanced', 'specialist-board'],
  estimatedMinutes: 110,
  uemsCompetencies: [
    'ADVANCED technical skill: perform or manage thigh lift within body-contouring surgery',
    'BASIC knowledge: skin and subcutis anatomy, regional blood and nerve supply, relaxed skin tension lines, thromboembolic disease and prophylaxis, and prophylactic antibiotics',
    'INTERMEDIATE knowledge: acquired skin-excess patterns, incision placement, complications of skin-tailoring surgery and principles of liposuction',
    'INTERMEDIATE clinical skills: take a focused body-contouring history, assess skin excess and laxity, document the deformity and translate the patient’s concern into an appropriate plan',
    'ADVANCED clinical skills: individualised surgical planning, psychological suitability, risk-benefit analysis, informed consent and discussion of secondary effects or alternatives',
    'BASIC technical skills: wound management, closure and closed-suction drainage'
  ],
  sourceReviewStatus: 'reviewed',
  sources: [
    {
      sourceId: 'essentials-2022-ch121',
      title: 'Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022)',
      chapter: 'Chapter 121: Medial Thigh Lift',
      pageRange: 'pp. 1711–1716',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'essentials-qa-2023-ch121',
      title: 'Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023)',
      chapter: 'Chapter 121: Medial Thigh Lift',
      pageRange: 'pp. 1082–1088',
      mappingVerified: true,
      contentInspected: true
    },
    {
      sourceId: 'uems-2024-body-contouring',
      title: 'UEMS European Training Requirements for PRAS, Version 2/2024',
      chapter: 'Body Contouring, Liposuction and Fat Grafting',
      pageRange: 'pp. 25–27',
      mappingVerified: true,
      contentInspected: true
    }
  ],
  sections: [
    section(
      'mtl-purpose',
      'What the operation is designed to correct',
      'key-points',
      'Medial thigh lift treats redundant medial thigh skin, with or without localised fat excess. The deformity may be predominantly proximal and horizontal, extending along the upper medial thigh crease, or more extensive and vertical, reaching down the thigh. The operation must correct the actual direction and extent of laxity without compromising the groin lymphatic structures or creating a scar that is more problematic than the original contour.',
      [
        'Define whether the main problem is fat, skin, or both.',
        'Map the proximal, middle and distal extent of skin redundancy.',
        'Separate horizontal from vertical laxity before choosing the incision.',
        'Balance contour improvement against scar position and lymphatic risk.'
      ],
      'What is the first decision that guides the choice of medial thigh lift?',
      'Determine whether the deformity is mainly fat excess, proximal horizontal skin excess, or more extensive vertical skin excess.',
      'The location and vector of the laxity determine whether liposuction, a transverse incision, a longitudinal incision or a combined pattern is appropriate.'
    ),
    section(
      'mtl-anatomy-layers',
      'Medial thigh skin, fat and superficial fascia',
      'anatomy',
      'The medial thigh has relatively thin epidermis and dermis. Beneath the dermis are two fat layers separated by a relatively weak superficial fascial system (SFS). Deep to the subcutaneous fat lies the stronger Colles’ fascia. The distinction matters: the superficial system is part of the tissue being elevated, while the deeper fascial structures provide the support used for suspension.',
      [
        'Medial thigh skin is relatively thin.',
        'Two subcutaneous fat layers are separated by a weak SFS.',
        'Colles’ fascia is a strong deep fascial structure.',
        'The support layer must be identified before fixation.'
      ],
      'Which fascial structure provides a strong deep support for the classic medial thigh lift?',
      'Colles’ fascia.',
      'It forms an anatomic shelf at the perineal–medial thigh junction and can support the elevated superficial tissues.'
    ),
    section(
      'mtl-colles',
      'Colles’ fascia and the perineal-thigh crease',
      'anatomy',
      'Colles’ fascia attaches to the ischiopubic rami, to Scarpa’s fascia of the abdominal wall and to the posterior border of the urogenital diaphragm. It is particularly strong where the perineum meets the medial thigh and helps define the perineal-thigh crease. In the classic operation, it is identified near the origin of the adductor muscles on the ischiopubic ramus. Medial retraction of the vulvar skin and superficial fat helps expose the deeper fascial shelf.',
      [
        'Attachment: ischiopubic rami, Scarpa’s fascia and posterior urogenital diaphragm.',
        'The strongest relevant area lies at the perineal-medial thigh junction.',
        'Identify it near the adductor origin on the ischiopubic ramus.',
        'The fascia is a fixation point, not a substitute for careful soft-tissue handling.'
      ],
      'Where is Colles’ fascia most useful as a suspension point in a classic medial thigh lift?',
      'At its strong perineal–medial thigh junction near the origin of the adductor muscles on the ischiopubic ramus.',
      'The strong fascial shelf provides durable support for the elevated superficial tissues.'
    ),
    section(
      'mtl-femoral-triangle',
      'Femoral triangle and proximal danger zone',
      'anatomy',
      'The femoral triangle is bounded superiorly by the inguinal ligament, medially by the medial border of adductor longus and laterally by sartorius. It contains the femoral nerve, artery and vein, as well as lymphatic channels. During medial thigh lift, the triangle is marked as a no-go region. The soft tissue between the mons pubis and femoral triangle must be preserved to protect lymphatic drainage and reduce the risk of postoperative lymphoedema.',
      [
        'Superior boundary: inguinal ligament.',
        'Medial boundary: adductor longus.',
        'Lateral boundary: sartorius.',
        'Femoral neurovascular structures and lymphatics lie within the triangle.',
        'Do not violate the triangle or excise the intervening lymphatic-bearing soft tissue.'
      ],
      'Which muscle forms the medial border of the femoral triangle?',
      'Adductor longus.',
      'The medial border is a key marking landmark; the triangle must be avoided during proximal dissection.'
    ),
    section(
      'mtl-history-exam',
      'History and physical examination',
      'clinical-application',
      'Take a complete history and examine the patient standing and with the legs apart. Document previous weight loss, current weight stability, prior body-lift procedures, smoking, comorbidities, nutritional concerns and thromboembolic risk. Map the distribution of fat and skin excess, skin quality, scars and the degree of laxity in the upper, middle and distal thigh. Assess whether the problem is primarily horizontal, vertical or mixed, and record asymmetry and the patient’s functional or aesthetic priorities.',
      [
        'Clarify the weight trajectory and whether weight has stabilised.',
        'Record previous abdominal or lower-body contouring procedures.',
        'Assess skin quality, fat excess and the extent of laxity.',
        'Document the horizontal and vertical components separately.',
        'Assess VTE risk and factors affecting wound healing.'
      ],
      'Why should the thigh deformity be assessed with the patient standing?',
      'Standing makes the location and extent of skin and soft-tissue excess easier to assess and mark accurately.',
      'Preoperative planning depends on gravity-related skin redundancy and a realistic assessment of the closure line.'
    ),
    section(
      'mtl-procedure-selection',
      'Choose the operation from the deformity vector',
      'algorithm',
      'Treatment is based on the relative contribution of fat and skin excess. Liposuction alone may be appropriate for localised fat excess when skin quality is satisfactory. A transverse medial thigh lift is directed at predominantly proximal horizontal excess. A longitudinal medial thigh excision addresses more extensive vertical laxity along the thigh. Combined patterns can be used when both components are substantial. A vertical resection is described as improving only the upper one-third of the thigh, so the expected correction must be matched to the actual extent of the deformity.',
      [
        'Fat excess with adequate skin recoil: consider liposuction alone.',
        'Predominantly proximal horizontal laxity: transverse medial crease excision.',
        'More extensive vertical laxity: longitudinal medial thigh excision.',
        'Mixed deformity: combine vectors only when examination supports it.',
        'Do not promise correction beyond the extent of the chosen resection.'
      ],
      'A patient has isolated proximal horizontal skin excess with reasonable skin quality below the upper thigh. Which pattern is most appropriate?',
      'A transverse medial thigh lift.',
      'The transverse pattern is designed to correct proximal horizontal laxity; a longitudinal scar is unnecessary when the deformity does not extend distally.'
    ),
    section(
      'mtl-liposuction-alone',
      'Liposuction without skin excision',
      'clinical-application',
      'When the deformity is predominantly localised fat excess and the skin has sufficient recoil, liposuction alone may improve the medial thigh contour. The examination must confirm that removing volume will not leave or worsen skin redundancy. In selected massive-weight-loss patients with a moderate residual lipodystrophy, liposuction can also be combined with a skin-excision procedure. The choice depends on skin quality and the distribution of the residual excess.',
      [
        'Use liposuction alone only when skin quality and recoil are adequate.',
        'Substantial redundant skin requires an excisional component.',
        'Liposuction can be combined with a lift in selected patients.',
        'Avoid treating a skin problem as if it were only a fat problem.'
      ],
      'What is the key limitation of liposuction alone in a patient with marked medial thigh skin laxity?',
      'It removes fat but does not remove redundant skin and may leave the laxity more visible.',
      'The procedure must address the tissue component causing the contour problem.'
    ),
    section(
      'mtl-marking',
      'Preoperative marking for the classic transverse lift',
      'clinical-application',
      'Mark the patient standing upright with the knees slightly apart and use a same-sex chaperone because the marking involves an intimate area. Mark the medial thigh crease from the pubic tubercle toward the perineal-thigh crease. Mark the femoral triangle as a reminder to avoid it, and identify areas of fat excess for liposuction. A pinch test estimates the amount of skin that can be removed. The typical transverse resection described is about 5–7 cm, but the actual amount is patient-dependent and must be determined by the pinch test rather than a fixed measurement.',
      [
        'Mark standing with knees slightly apart.',
        'Use an appropriate chaperone.',
        'Mark from the pubic tubercle to the perineal-thigh crease.',
        'Mark the femoral triangle as a no-go zone.',
        'Use a pinch test; the average transverse resection is approximately 5–7 cm.'
      ],
      'How should the patient be positioned for preoperative marking?',
      'Standing upright with the knees slightly apart.',
      'This position allows the surgeon to see and assess the true distribution of the redundant soft tissue; a chaperone should be present.'
    ),
    section(
      'mtl-marking-vector',
      'Incision limits and the vertical extension',
      'comparison',
      'For a classic transverse lift, the anterior incision begins at the pubic tubercle and the posterior incision stops at the perineal-thigh crease; it no longer needs to extend to the buttock crease. The posterior extension and prone positioning used in older descriptions are not required for this pattern. If skin laxity extends beyond the upper third of the medial thigh, a vertical ellipse can be added, creating a T-shaped pattern. This extension should be based on the actual distribution of laxity, not added routinely.',
      [
        'Classic posterior incision ends at the perineal-thigh crease.',
        'Do not routinely extend the scar to the buttock crease.',
        'A vertical ellipse is added when laxity extends beyond the upper third.',
        'A combined pattern may create a T-shaped scar.'
      ],
      'When is a vertical component added to the classic transverse medial thigh lift?',
      'When skin laxity extends beyond the upper third of the medial thigh.',
      'The vertical extension addresses a more extensive vertical component that a transverse excision alone cannot correct.'
    ),
    section(
      'mtl-positioning',
      'Patient positioning and preparation',
      'text',
      'For the classic operation, place the patient supine in the frog-leg position. Stirrups are not routinely needed when the posterior incision ends at the perineal-thigh crease. Apply foot and ankle compression devices and perform the appropriate perioperative thromboembolic risk assessment. A prone position is unnecessary for the classic pattern and creates an avoidable anaesthetic and repositioning burden.',
      [
        'Classic transverse lift: supine frog-leg position.',
        'Stirrups are unnecessary when the incision ends at the perineal crease.',
        'Use mechanical VTE prophylaxis and individualise additional prophylaxis.',
        'Prone positioning is not routinely required.'
      ],
      'What is the standard operating-table position for a classic medial thigh lift?',
      'Supine in the frog-leg position.',
      'The incision is confined to the medial thigh and perineal crease, so routine prone positioning is unnecessary.'
    ),
    section(
      'mtl-dissection',
      'Dissection and tissue preservation',
      'algorithm',
      'The inferior flap is dissected only a short distance beyond the planned skin excision, approximately 2–3 cm in the classic description. Identify and preserve the underlying musculofascial structures. Avoid violating the femoral triangle and protect the soft tissue between the mons pubis and the triangle. Excessive undermining or removal of this proximal tissue can compromise lymphatic drainage and increase the risk of lymphoedema. The skin and superficial fat are elevated while the deeper fascial support is preserved for fixation.',
      [
        'Limit undermining to the amount required for advancement.',
        'The classic inferior flap dissection extends approximately 2–3 cm beyond the planned excision.',
        'Do not violate the underlying musculofascia.',
        'Preserve the lymphatic-bearing tissue adjacent to the femoral triangle.'
      ],
      'Which proximal soft tissue must be preserved to reduce the risk of postoperative lymphoedema?',
      'The soft tissue between the mons pubis and the femoral triangle.',
      'This region contains important lymphatic drainage pathways and should not be aggressively excised.'
    ),
    section(
      'mtl-colles-fixation',
      'Classic fixation to Colles’ fascia',
      'text',
      'After identifying Colles’ fascia near the adductor origin, the superficial fascial system of the medial thigh is anchored to it. This transfers closure tension away from the skin and provides a strong proximal suspension point. The deep dermis and subcuticular layers are then closed, with a drain placed according to the operative plan. Durable fixation matters because recurrent thigh ptosis is common when the closure lacks a reliable support structure.',
      [
        'Identify Colles’ fascia near the adductor origin.',
        'Anchor the medial thigh SFS to the strong fascial shelf.',
        'Close the superficial fascial, deep dermal and subcuticular layers.',
        'Do not rely on skin closure alone to resist the lifting force.'
      ],
      'Which tissue layer is anchored to Colles’ fascia in the classic technique?',
      'The superficial fascial system of the medial thigh.',
      'The fascial attachment provides support and reduces the load carried by the skin closure.'
    ),
    section(
      'mtl-massive-weight-loss',
      'Medial thigh lift after massive weight loss',
      'clinical-application',
      'Massive-weight-loss patients often have severe horizontal skin laxity extending along the medial thigh. The modified approach focuses on this horizontal excess with a longitudinal medial thigh incision; the transverse groin-crease incision is minimised and used mainly to remove standing cutaneous deformities or dog-ears. An L-shaped transition may be used. Because the principal lift vector is horizontal, fixation to Colles’ fascia is not required in this pattern. If feasible, abdominal contouring is performed before thigh lift to improve the overall contour and avoid repeating work after the abdominal envelope has been addressed.',
      [
        'Severe horizontal laxity is the dominant problem in many post-weight-loss patients.',
        'Use a longitudinal medial thigh excision to address the horizontal excess.',
        'Minimise the transverse groin component and use it mainly for dog-ear correction.',
        'Colles’ fascia anchoring is not required when the lift vector is horizontal.',
        'When possible, complete abdominal contouring before the thigh lift.'
      ],
      'In a post-massive-weight-loss patient with extensive horizontal thigh laxity, is Colles’ fascia anchoring routinely required?',
      'No. The described longitudinal excision corrects the horizontal laxity, so Colles’ fascia anchoring is not required for that vector.',
      'Fixation should support the intended lift vector; the massive-weight-loss modification uses a different vector from the classic transverse lift.'
    ),
    section(
      'mtl-avulsion',
      'Skin avulsion technique',
      'comparison',
      'The avulsion approach combines aggressive liposuction beneath the planned skin-resection area with removal of the excess skin by avulsion, usually from proximal to distal. The proposed advantage is preservation of underlying veins, lymphatics, nerves and connective tissue, which may reduce lymphocele and lymphoedema problems. Liposuction of surrounding areas is less aggressive and is used for contour blending. This technique does not eliminate contour irregularity or venous thromboembolism risk; patients still require standard risk assessment and prophylaxis.',
      [
        'Aggressive liposuction is performed under the skin planned for resection.',
        'The excess skin is avulsed, usually proximal to distal.',
        'Underlying veins, lymphatics, nerves and connective tissue are intended to be preserved.',
        'Surrounding contour liposuction is less aggressive.',
        'Do not assume a proven reduction in operative duration, downtime or VTE risk.'
      ],
      'What is the principal proposed advantage of the skin-avulsion technique?',
      'Preservation of underlying lymphatics and other soft-tissue structures, reducing the risk of lymphocele and lymphoedema.',
      'The technique has not been shown to shorten operating time or recovery, prevent contour irregularity, or reduce VTE risk. These outcomes still depend on patient factors and standard perioperative care.'
    ),
    section(
      'mtl-fascio-fascial',
      'Fascio-fascial suspension technique',
      'comparison',
      'Fascio-fascial suspension is an alternative to fixation at Colles’ fascia. The incision is transverse and placed parallel to, but approximately 6–7 cm below, the inguinal crease. The skin and fat are undermined to the fascia of adductor longus and gracilis. These fascial layers are overlapped and closed by an amount corresponding to the planned skin and fat resection. The tension is borne by the fascial overlap rather than by the skin closure alone.',
      [
        'The incision lies approximately 6–7 cm below and parallel to the inguinal crease.',
        'Dissect to adductor longus and gracilis fascia.',
        'Overlap and close the fascia to create the suspension.',
        'The skin is then closed under reduced tension.'
      ],
      'Which structures provide support in fascio-fascial suspension?',
      'The fascia of adductor longus and gracilis.',
      'Their overlap provides the support instead of the classic Colles’ fascia fixation.'
    ),
    section(
      'mtl-vein',
      'Great saphenous vein preservation',
      'pitfall',
      'During longitudinal medial thigh excision, the great (long) saphenous vein must be identified and preserved. Injury can cause prolonged lower-extremity swelling. This is an important difference from simply planning the skin incision: the vein may be at risk during the longitudinal component and must be protected during dissection and tissue handling.',
      [
        'Identify and preserve the great saphenous vein during vertical excision.',
        'Avoid unnecessary deep dissection around the vein.',
        'Injury may lead to prolonged lower-limb swelling.'
      ],
      'What is the important consequence of injuring the great saphenous vein during a vertical thigh lift?',
      'Prolonged swelling of the lower extremity.',
      'Preservation of the vein is a specific technical point during the longitudinal medial thigh approach.'
    ),
    section(
      'mtl-closure-drains',
      'Closure, drains and compression',
      'text',
      'The classic closure approximates the superficial fascial system, then the deep dermis and subcuticular layer. Closed-suction drainage is used in the described operation, and a compression garment is applied. In the postoperative course described, the drain is commonly removed after 5–7 days, while compression garments are used for 2–4 weeks. These timings are a reference framework; actual drain removal depends on output and the clinical situation.',
      [
        'Layered closure includes superficial fascia, deep dermis and subcuticular layers.',
        'Use closed-suction drainage as indicated.',
        'Compression garments are used for approximately 2–4 weeks.',
        'The described drain removal interval is about 5–7 days, adjusted to output.'
      ],
      'What is the main purpose of anchoring and layered fascial closure rather than closing the skin under tension?',
      'To transfer the lifting force to strong fascia and reduce tension on the skin closure.',
      'This helps limit scar widening and recurrent ptosis.'
    ),
    section(
      'mtl-complications',
      'Complications and failure patterns',
      'complications',
      'Reported complications include skin irregularities and depressions, hypertrophic scars, flattening of the buttocks from closure tension, vulvar distortion, lymphoedema and recurrent thigh ptosis. Wound separation, seroma, lymphocele, haematoma and infection should also be anticipated as potential postoperative problems in skin-tailoring surgery. The complication rate reported in the chapter varies widely, approximately 13–59%, reflecting different patient populations and techniques.',
      [
        'Contour: irregularity, depression and buttock flattening.',
        'Scar: hypertrophy and wound-healing problems.',
        'Position: vulvar distortion from excessive or misdirected tension.',
        'Lymphatic: lymphoedema and lymphocele.',
        'Durability: recurrent thigh ptosis when fixation is inadequate.'
      ],
      'Which two problems are particularly linked to inadequate suspension or excessive closure tension?',
      'Recurrent thigh ptosis and flattening of the buttocks from closure tension.',
      'A strong fascial suspension helps prevent recurrent descent, while careful tension distribution protects adjacent contour.'
    ),
    section(
      'mtl-postop',
      'Postoperative care and follow-up',
      'text',
      'Postoperative care includes compression, daily dressing changes and early ambulation. Consider perioperative anticoagulation after individual VTE risk assessment. The described postoperative plan uses compression garments for 2–4 weeks, drain removal at approximately 5–7 days, driving restriction for 1–2 weeks and exercise restriction for 6 weeks. At follow-up, assess wound healing, drain output, limb swelling, lymphatic complications, scar quality, contour and recurrence of ptosis.',
      [
        'Encourage early ambulation and individualise VTE prophylaxis.',
        'Use compression for the described 2–4 week period.',
        'Monitor wounds, drain output, swelling and lymphatic problems.',
        'Driving is restricted for 1–2 weeks and exercise for 6 weeks in the described protocol.',
        'Review scar maturation, contour and recurrent ptosis.'
      ],
      'Which follow-up findings should prompt concern for a lymphatic complication?',
      'Persistent or increasing limb swelling, lymphocele or signs of lymphoedema.',
      'These findings require assessment of lymphatic drainage and the proximal soft tissues that were dissected.'
    ),
    section(
      'mtl-vte',
      'Thromboembolic risk and patient safety',
      'clinical-application',
      'Body-contouring patients require an explicit assessment of thromboembolic risk. The surgeon must understand VTE pathogenesis, prevention and management, and select perioperative antibiotic prophylaxis according to the procedure and patient factors. Early ambulation and mechanical compression are routine elements of the postoperative pathway; pharmacological prophylaxis is considered according to individual risk and bleeding considerations rather than applied automatically without assessment.',
      [
        'Assess individual VTE risk before surgery.',
        'Apply mechanical prophylaxis and encourage early ambulation.',
        'Consider pharmacological prophylaxis according to patient-specific risk.',
        'Discuss wound, scar, lymphatic and thromboembolic complications during consent.'
      ],
      'Should the use of pharmacological VTE prophylaxis be decided without an individual risk assessment?',
      'No. The patient’s thromboembolic and bleeding risks must be assessed individually.',
      'A one-size-fits-all plan is not appropriate because thromboembolic risk and bleeding risk vary between patients.'
    ),
    section(
      'mtl-uems',
      'Patient selection and informed consent',
      'key-points',
      'Careful patient selection is essential. Assess the body-contour problem, document skin excess and laxity, and translate the patient’s concerns into a realistic surgical plan. Evaluate psychological suitability, balance expected benefit against scar, wound and lymphatic risks, identify unrealistic expectations, and discuss secondary effects and alternatives. The operation should not be offered when the likely benefit does not justify its risks.',
      [
        'Select patients only when the expected contour improvement justifies the scar and complication risks.',
        'Assess psychological suitability, expectations and informed consent.',
        'Discuss scar visibility, contour limits, lymphatic complications and VTE risk.',
        'Recognise when surgery is not in the patient’s best interests.'
      ],
      'A patient requests a thigh lift but has unrealistic expectations and is unwilling to accept a long visible scar. What is the most appropriate next step?',
      'ADVANCED.',
      'The procedure appears in the advanced technical skills and procedures list for body contouring.'
    ),
    section(
      'mtl-synthesis',
      'Final procedure-selection framework',
      'algorithm',
      'Begin with a standing examination and classify the deformity by fat excess, proximal horizontal laxity and longitudinal vertical laxity. Choose liposuction alone only when skin recoil is adequate. Choose a classic transverse lift for proximal horizontal excess and anchor the superficial fascial system to Colles’ fascia. Add a vertical component when laxity extends beyond the upper third. In massive-weight-loss patients with extensive horizontal laxity, use a longitudinal medial incision and do not add Colles’ fascia fixation solely by habit. Consider the fascio-fascial alternative or skin avulsion only in appropriately selected patients. Throughout the operation, preserve the femoral triangle, proximal lymphatic-bearing soft tissue and great saphenous vein.',
      [
        'Fat excess + good recoil → liposuction alone.',
        'Proximal horizontal excess → classic transverse lift with Colles’ fascia suspension.',
        'Laxity beyond upper third → add a vertical component.',
        'Massive weight loss + extensive horizontal laxity → longitudinal medial excision; Colles’ fixation is not required for this vector.',
        'Fascio-fascial suspension → adductor longus and gracilis fascia.',
        'Skin avulsion → potential lymphatic preservation; VTE risk still requires assessment.'
      ],
      'A post-weight-loss patient has marked laxity from the groin to the knee. Which approach best addresses the deformity and which two structures require specific protection?',
      'A longitudinal medial thigh excision addresses the extensive horizontal skin excess; preserve the great saphenous vein and the lymphatic-bearing tissue around the femoral triangle.',
      'The incision vector must match the extensive deformity, while preserving venous return and proximal lymphatic drainage.'
    )
  ],
  knowledgeCheck: [
    question('mtl-q1', 'Which structure provides the strong fascial shelf used for suspension in the classic medial thigh lift?', ['Sartorius fascia', 'Colles’ fascia', 'Iliotibial tract', 'Adductor magnus tendon', 'Fascia lata at the lateral thigh'], 1, 'Colles’ fascia.', 'It is particularly strong at the perineal–medial thigh junction and supports the elevated superficial tissues.', ['anatomy', 'fixation']),
    question('mtl-q2', 'Which muscle forms the medial border of the femoral triangle?', ['Sartorius', 'Gracilis', 'Adductor longus', 'Adductor magnus', 'Pectineus'], 2, 'Adductor longus.', 'The medial border is the medial edge of adductor longus; the triangle also contains the femoral neurovascular bundle and lymphatic channels.', ['femoral-triangle', 'anatomy']),
    question('mtl-q3', 'Why should the soft tissue between the mons pubis and femoral triangle be preserved?', ['To prevent injury to the obturator nerve', 'To reduce the risk of lymphoedema', 'To avoid damage to the lateral femoral cutaneous nerve', 'To prevent hamstring weakness', 'To protect the profunda femoris artery'], 1, 'To reduce the risk of lymphoedema.', 'The proximal soft tissue contains important lymphatic drainage pathways and should not be aggressively excised.', ['lymphatic-risk', 'safety']),
    question('mtl-q4', 'How should a patient be positioned for preoperative marking of a classic medial thigh lift?', ['Supine with legs together', 'Standing upright with knees slightly apart', 'Prone with hips extended', 'Lithotomy with stirrups', 'Lateral decubitus'], 1, 'Standing upright with the knees slightly apart.', 'Standing allows the location and extent of soft-tissue excess to be assessed more reliably; a chaperone should be present.', ['marking', 'patient-safety']),
    question('mtl-q5', 'A patient has isolated proximal horizontal skin excess. Which incision pattern is most appropriate?', ['Longitudinal medial excision to the knee', 'Transverse medial thigh crease excision', 'Lateral thigh excision', 'Circular excision around the knee', 'Liposuction alone in all cases'], 1, 'Transverse medial thigh crease excision.', 'A transverse lift addresses proximal horizontal laxity; a longitudinal scar is unnecessary if the deformity does not extend distally.', ['procedure-selection', 'vectors']),
    question('mtl-q6', 'The classic transverse resection is planned from the pubic tubercle towards which landmark?', ['Greater trochanter', 'Perineal-thigh crease', 'Lateral gluteal fold', 'Patellar border', 'Popliteal crease'], 1, 'The perineal-thigh crease.', 'The classic posterior incision ends at the perineal-thigh crease rather than extending routinely to the buttock crease.', ['marking']),
    question('mtl-q7', 'What test is used to estimate the safe amount of skin that can be removed?', ['Tinel test', 'Allen test', 'Pinch test', 'Bunnell test', 'Doppler compression test'], 2, 'Pinch test.', 'The resection amount is patient-dependent; an average value is not a substitute for examination and pinch testing.', ['marking', 'planning']),
    question('mtl-q8', 'What is the standard operating-table position for a classic medial thigh lift?', ['Prone with hips flexed', 'Supine frog-leg position', 'Lateral decubitus with pillow support', 'Supine with legs adducted', 'Lithotomy with high stirrups'], 1, 'Supine in the frog-leg position.', 'The classic incision ends at the perineal-thigh crease, so prone positioning and routine stirrups are unnecessary.', ['positioning']),
    question('mtl-q9', 'When should a vertical ellipse be added to a classic transverse medial thigh lift?', ['Whenever liposuction is performed', 'When laxity extends beyond the upper third of the medial thigh', 'Only when the patient has a history of bariatric surgery', 'When the femoral triangle is prominent', 'To prevent all scar widening'], 1, 'When laxity extends beyond the upper third of the medial thigh.', 'The vertical component addresses more distal vertical skin excess that cannot be corrected with the transverse component alone.', ['vectors', 'procedure-selection']),
    question('mtl-q10', 'Which fascial layer is anchored to Colles’ fascia in the classic technique?', ['Deep investing fascia', 'Superficial fascial system of the medial thigh', 'Fascia of sartorius', 'Adductor longus tendon', 'Dermis alone'], 1, 'The superficial fascial system of the medial thigh.', 'Anchoring the SFS transfers lifting force to the strong fascial shelf rather than leaving the skin closure to bear the tension.', ['fixation']),
    question('mtl-q11', 'In a post-massive-weight-loss patient with extensive horizontal medial thigh laxity, which incision pattern is emphasised?', ['Classic transverse crease incision alone', 'Longitudinal medial thigh incision', 'Lateral thigh incision only', 'Circumferential knee incision', 'No skin excision'], 1, 'Longitudinal medial thigh incision.', 'The modified approach focuses on severe horizontal laxity with a longitudinal medial excision; the transverse component is minimised.', ['massive-weight-loss', 'vectors']),
    question('mtl-q12', 'Is fixation to Colles’ fascia required for the described longitudinal lift in massive-weight-loss patients?', ['Yes, in every case', 'No, because the principal lift vector is horizontal', 'Only if the saphenous vein is divided', 'Only when the femoral triangle is exposed', 'It replaces the need for liposuction'], 1, 'No; it is not required for that lift vector.', 'The described massive-weight-loss modification corrects horizontal laxity and does not require Colles’ fascia anchoring.', ['massive-weight-loss', 'fixation']),
    question('mtl-q13', 'Which structures are overlapped in the fascio-fascial suspension technique?', ['Sartorius and iliotibial tract fascia', 'Gracilis and adductor longus fascia', 'Rectus femoris and vastus medialis fascia', 'Colles’ and Scarpa’s fascia', 'Hamstring and gluteal fascia'], 1, 'Gracilis and adductor longus fascia.', 'The fascial overlap provides support instead of the classic Colles’ fascia anchoring.', ['fascio-fascial', 'fixation']),
    question('mtl-q14', 'Where is the incision placed in the fascio-fascial suspension technique?', ['At the inguinal crease', 'Approximately 6–7 cm below and parallel to the inguinal crease', 'At the lateral thigh crease', 'At the gluteal fold', 'At the knee crease'], 1, 'Approximately 6–7 cm below and parallel to the inguinal crease.', 'This incision allows access to the adductor longus and gracilis fascia for overlap and suspension.', ['fascio-fascial', 'marking']),
    question('mtl-q15', 'What is the principal proposed advantage of the skin-avulsion technique?', ['Eliminates venous thromboembolism risk', 'Guarantees a shorter operation', 'Preserves underlying lymphatics and other soft tissues', 'Prevents all contour irregularity', 'Removes the need for compression'], 2, 'Preservation of underlying lymphatics and other soft tissues.', 'The approach is intended to reduce lymphocele and lymphoedema by preserving underlying veins, lymphatics, nerves and connective tissue; it does not remove other procedural risks.', ['avulsion', 'lymphatic-risk']),
    question('mtl-q16', 'Which statement about skin avulsion and venous thromboembolism is correct?', ['It removes the need for VTE assessment', 'It is proven to reduce VTE risk', 'Standard VTE assessment and prophylaxis are still required', 'Anticoagulation is contraindicated', 'Early ambulation is unnecessary'], 2, 'Standard VTE assessment and prophylaxis are still required.', 'The technique is not established to reduce VTE risk, so patients still require individual risk assessment and appropriate prophylaxis.', ['avulsion', 'vte']),
    question('mtl-q17', 'Which vein must be preserved during a longitudinal medial thigh excision?', ['Small saphenous vein', 'Great saphenous vein', 'Femoral vein', 'Popliteal vein', 'Anterior tibial vein'], 1, 'Great saphenous vein.', 'The saphenous vein should be preserved during medial thigh excision because injury can cause prolonged lower-extremity swelling. The operation also requires preservation of the underlying veins, lymphatics and connective tissue, particularly near the femoral triangle.', ['vein-preservation', 'safety']),
    question('mtl-q18', 'Which complication may result from excessive closure tension?', ['Improved buttock projection', 'Flattening of the buttocks', 'Permanent quadriceps paralysis', 'Patellar instability', 'Reduced lymphatic drainage only'], 1, 'Flattening of the buttocks.', 'Tension from wound closure can flatten the buttocks; vector and suspension planning should avoid this.', ['complications', 'closure']),
    question('mtl-q19', 'Which postoperative issue is most consistent with injury to proximal lymphatic-bearing tissue?', ['Isolated ankle weakness', 'Lymphoedema or lymphocele', 'Patellar tendon rupture', 'Foot drop', 'Achilles contracture'], 1, 'Lymphoedema or lymphocele.', 'The proximal tissue between the mons pubis and femoral triangle should be preserved to protect lymphatic drainage.', ['complications', 'lymphatic-risk']),
    question('mtl-q20', 'A patient requests a thigh lift but has unrealistic expectations and is unwilling to accept a long visible scar. What is the most appropriate next step?', ['Proceed because the patient has skin excess', 'Offer a more extensive excision to maximise correction', 'Reassess expectations, explain scar and complication trade-offs, and defer surgery if concerns remain', 'Promise that the scar will be inconspicuous', 'Perform liposuction alone regardless of skin quality'], 2, 'Reassess expectations and explain the trade-offs; defer surgery if concerns remain.', 'A technically correct operation is not appropriate when the patient cannot accept its predictable scar or understands neither the limits nor the risks. Shared decision-making may lead to postponing or declining surgery.', ['patient-selection', 'consent'], 'advanced')
  ],
  caseLinks: [],
  oralChallenge: 'A patient after massive weight loss has severe medial thigh skin laxity from groin to knee and moderate residual fat excess. Describe your assessment, incision vector, fixation strategy, structures to preserve, postoperative plan and the complications you would discuss.',
  lastReviewed: '2026-12-04'
};
