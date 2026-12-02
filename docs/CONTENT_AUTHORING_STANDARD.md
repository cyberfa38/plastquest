# PLASTQUEST Content Authoring Standard

This document is the permanent editorial and educational standard for every PLASTQUEST lesson. Follow it for every new topic and every major rewrite. Do not require the user to restate these rules.

## 1. Curriculum order
- Follow the topic order already displayed in Study Room, within the book's sequence.
- Complete one topic to the agreed quality standard before moving to the next.
- The Essentials of Plastic Surgery topic/chapter sequence is the primary navigation spine. Do not reorder topics for convenience.
- Existing pilot content (including Reconstructive Ladder) is not automatically accepted as finished. Rebuild it when its turn arrives if it does not meet this standard.

## 2. Source hierarchy
1. **Primary teaching source:** Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition (2022), using the corresponding chapter as the backbone for lesson structure, terminology, facts, tables, classifications, clinical principles and level of detail.
2. **Question-writing and assessment companion:** Janis & Jones, *Essentials of Plastic Surgery: Q&A Companion*, 2nd edition (2023). Use it to identify examinable angles, common misconceptions, question coverage and explanations. It supplements assessment; it does not replace the Essentials chapter as the teaching source.
3. **UEMS 2024 curriculum:** use to map learning outcomes and ensure competency coverage, not to displace the chapter's structure.
4. **Other guidelines / current evidence:** use only when needed to clarify a time-sensitive or clinically evolving point. Clearly label such additions as external updates and cite the actual guideline/source.
5. **General model knowledge:** never silently fill gaps or override the book. If the requested sources do not support a detail, state that it is not specified in the source or ask before adding an external explanation.

## 3. Lesson quality — Wound Healing is the reference benchmark
Every topic must be a complete, coherent teaching module, not a short outline or a list of headings. Match the depth, explanatory quality, organisation and clinical usefulness of the Wound Healing lesson.

A lesson should normally include:
- A clear orientation: why the topic matters in plastic surgery and where it fits in clinical practice.
- Core principles and relevant anatomy/biology.
- Classifications, scales, staging systems and key definitions where relevant.
- A logical, sufficiently detailed explanation following the Essentials chapter's own sequence.
- Practical clinical assessment: history, examination, investigations and interpretation.
- Treatment options with indications, selection factors, technical principles and limitations.
- Complications, pitfalls, outcomes and follow-up.
- Clinical translation: how the knowledge changes a decision at the bedside or in theatre.
- A concise EBOPRAS synthesis / oral-answer framework.
- Active-recall checkpoints throughout, not only at the end.

Do not force irrelevant headings into a topic. Preserve the chapter's distinctive content and emphasis. Include important tables and comparisons in a readable form. Explain terms before using them. Avoid vague statements such as "consider patient factors" without naming the relevant factors.

## 4. Questions
- Write original, clinically meaningful, single-best-answer questions. They should test knowledge, interpretation or clinical decisions—not the learner's ability to remember which book said something.
- Never use phrases such as "According to Essentials", "the Q&A Companion states", "as described in the chapter", "the source recommends", or "which option is supported by the book" in question stems, lesson prose or learner-facing explanations.
- Keep source mapping in code metadata / internal editorial documentation only. Source names and citations do not belong in the learner-facing stem.
- Use the Q&A Companion to guide the range and style of examinable concepts, but rewrite every item in original language and clinical context. Do not copy its question wording or options.
- Distractors must be plausible, mutually exclusive and clinically defensible. Avoid absurd distractors, ambiguous wording, trick wording and multiple correct answers.
- Every answer explanation must teach the underlying principle and explain why the correct option is correct. Where useful, briefly explain why the closest distractor is wrong.
- Audit every question for factual accuracy, answer-key correctness, ambiguity, distractor quality, source consistency and clinical relevance.
- Never use a question merely to test a page number, author, book title or source-specific phrasing.

## 5. Learner-facing language and presentation
- Write directly to the learner as a high-quality plastic surgery teaching resource.
- Do not narrate the research process ("the chapter says", "the source lists", "according to the book"). State the medical concept directly.
- Use precise standard medical terminology, define unfamiliar terms and maintain consistent British English spelling where appropriate (e.g. haemostasis, oedema, epithelialisation).
- Prefer explanatory paragraphs supported by concise bullets and well-designed tables. Avoid overly compressed notes and repetitive filler.
- Do not invent numerical cut-offs, timelines, classifications or treatment protocols. Preserve qualifications and uncertainty present in the primary text.
- Do not present a textbook value as a universal clinical rule if it is context-dependent.

## 6. Source verification and provenance
- Open and inspect the exact Essentials chapter before drafting. Do not rely on memory, summaries, search snippets or prior generated content.
- Inspect the corresponding Q&A Companion chapter before writing the question bank.
- Confirm chapter title, edition and page range from the actual files. Never guess page references.
- Maintain per-lesson source metadata and review status honestly. "Inspected" is not "clinically reviewed" or "approved".
- Distinguish source-derived content from external updates in internal metadata. Cite external updates in the lesson where supported by the product.
- Automated builds and question audits do not constitute clinical approval.

## 7. Implementation and completion
- Implement the lesson in the existing reusable lesson schema and route it into Study Room.
- Add/update its curriculum source crosswalk entry and prerequisites.
- Ensure the visible Study Room topic label matches the route key.
- Check all question stems for source-referential language before committing.
- Run the repository's full build/check workflow. Fix failures caused by the change before calling the topic complete.
- Do not claim a lesson is complete merely because it compiles. Content must also meet this editorial standard.
- Preserve existing learning/progress systems; do not break XP, completion, weak-point tracking or oral exam flow.
- At handoff, report the lesson sections, question count, source status, commit(s), and verified CI result. Clearly disclose any remaining gaps.

## 8. Required final quality checklist
Before marking a topic ready, confirm:
- [ ] Correct Study Room sequence
- [ ] Essentials chapter inspected and used as primary teaching spine
- [ ] Corresponding Q&A Companion inspected and used for assessment design
- [ ] Full lesson depth comparable to Wound Healing
- [ ] All relevant chapter topics, tables, classifications and key numbers represented accurately
- [ ] Clinical assessment and management principles included where relevant
- [ ] Original clinical MCQs with strong distractors and explanations
- [ ] No learner-facing "source says / according to the book" wording
- [ ] Case / application and oral challenge included
- [ ] Source mapping and review status accurate
- [ ] Study Room routing verified
- [ ] Full build/check successful
- [ ] No claim of clinical approval without human review
