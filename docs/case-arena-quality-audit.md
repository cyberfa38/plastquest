# Case Arena Clinical Quality Audit

This tracker is a release gate, not a claim that content is complete. Each case must be reviewed against the four approved source files, and its case-specific module must satisfy the deep-case standard.

## Audit status
- **PASS**: source checked, all relevant sections case-specific, no unsupported claims, oral answer/drawing/examiner questions clinically complete.
- **REWORK**: audit found superficial, generic, unsupported, or missing content.
- **PENDING**: not yet audited in this full pass.

## Mandatory review checklist per case
- [ ] Case prompt and image interpretation match the source scenario
- [ ] Classification and differential diagnosis
- [ ] Immediate priorities / safety
- [ ] History
- [ ] Focused physical examination
- [ ] Investigations: indication, expected result, impact on decision
- [ ] Treatment decision and rationale; alternatives
- [ ] Operative sequence, anatomy, technique, and technical details where source-supported
- [ ] Drawing steps and key labels
- [ ] Complications (early/late, functional/technical)
- [ ] Postoperative care, rehabilitation, follow-up
- [ ] Long-term pathway
- [ ] Critical errors / examiner traps
- [ ] Oral answer is structured and speakable
- [ ] Examiner questions include follow-ups and decision challenges
- [ ] Exact source provenance; unsupported details removed or flagged
- [ ] Mobile UI renders all content; no empty/placeholder tabs
- [ ] Build/routing checks pass

## Case-by-case status

| Case ID | Status | Notes |
| `trauma-humerus` | REWORKED / SOURCE AUDIT IN PROGRESS | Case 45 checked against Case Review, Janis Chapter 94/82 and Board Review tendon-transfer sections. Ultrasound claim removed as unsupported; EMG timing, examination, open-vs-closed decision and tendon-transfer source provenance tightened. Renderer/build review pending. |
| `trauma-ankle-3c` | REWORKED / SOURCE AUDIT IN PROGRESS | Gustilo IIIC module corrected for source support: CTA removed as unsupported; arteriography and source-specific acute sequence/timing differences added. Renderer/build review still pending. |
| `trauma-tibia-3c` | REWORKED / SOURCE AUDIT IN PROGRESS | Case 21 checked: CTA removed; arteriography indication, Gustilo III C definition, proximal gastrocnemius anatomy, bone-gap thresholds, amputation indications, critical errors and staged operative sequence refined. Renderer/build review pending. |
| `trauma-leg-middle` | REWORKED / SOURCE AUDIT IN PROGRESS | Case 22 checked against Case Review, Janis Ch.67 and Board Review. Unsupported CTA and induced-membrane strategy removed from source-derived content; arteriography indication, soleus limitations and bone-gap source thresholds clarified. Renderer/build review pending. |
| `trauma-leg-distal` | REWORKED / SOURCE AUDIT IN PROGRESS | Case 23 checked against Case Review and Board Review: CTA removed; plain films/angiography indications, local/free flap options, reverse sural pedicle endpoint, single-vessel end-to-side strategy, recipient vessels outside injury zone and source-specific bone-gap/timing points added. Renderer/build review pending. |
| `hand-degloving` | REWORKED / SOURCE AUDIT IN PROGRESS | Janis Ch.90 reviewed: unsupported routine tendon ultrasound claim removed; graft-bed/paratenon, NPWT <48h, large-defect flap selection, fascia glide surface and reconstruction prerequisites refined. Renderer/build review pending. |
| `hand-metacarpal` | REWORKED / SOURCE AUDIT IN PROGRESS | Case Review Case 48 + Janis Ch.76 + Board Review checked: source-specific angulation thresholds and discrepancies shown, rotation/scissoring emphasis, fight-bite red flag, imaging, Jahss, fixation selection, rehab and critical errors deepened. Renderer/build review pending. |
| `hand-jersey` | REWORKED / SOURCE AUDIT IN PROGRESS | Janis Ch.80 + Board Review Ch.36 reviewed: Leddy–Packer Types I–IV, type-specific urgency/treatment, prognosis, bone fixation vs pull-out, max 1 cm advancement, late salvage and lumbrical-plus warning added. Renderer/build review pending. |
| `hand-degloving-2` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `facial-trauma-nerve` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `trauma-plantar-crush` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `nasal-amputation` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `burn-electrical` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `burn-hot-water` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `burn-hand-necrosis` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `burn-escharotomy` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `burn-scalp` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `breast-reduction` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `breast-radiation` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `breast-tubular` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `breast-gynecomastia` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `poland` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `massive-weight-loss` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `abdominoplasty-fdl` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `oral-scc` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `dfsp-back` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `melanoma` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `cleft-lip` | REWORKED / SOURCE AUDITED | Replaced shallow summary with deep Case Review 2014 Case 11 + Janis Ch.29 module. |
| `syndactyly` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `giant-nevus` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `haemangioma-eye` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `facial-palsy` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `scalp-radiation` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `sternum-defect` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `blepharoplasty` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `rhinoplasty` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |
| `case-review-lip-cancer` | PENDING | Full source-to-module review still required; do not treat existing content as validated. |

## Important
The current app's presence of content is not evidence of clinical completeness. Existing cases may contain generic synthesis, outdated statements, or unsupported claims. Do not label a case complete until the checklist is signed off.

| `hand-flexor-tendon` | REWORKED / SOURCE AUDIT IN PROGRESS | New Zones I–V case built from Case Review Ch.43, Janis Ch.80, Board Review Ch.36: exam, zones, timing discrepancies, retrieval, zone-specific repair, pulley venting, partial injury, rehab and examiner questions. Renderer/build validation pending. |

| `hand-digital-nerve` | REWORKED / SOURCE AUDIT IN PROGRESS | New case based on Janis Ch.71 & Ch.94: sensory testing, open laceration exploration, tension-free epineurial repair, gap grafting, timing, rehab, neuroma and examiner traps. Renderer/build validation pending. |

| `hand-arterial-injury` | REWORKED / SOURCE AUDIT IN PROGRESS | New source-based hand vascular injury module: clinical vascular signs, Allen/Doppler, imaging only when stable/equivocal, exploration, repair vs selected ligation, vein grafting, arch decisions, coverage and monitoring. Routing verified by content checks; build pending. |

| `hand-extensor-tendon` | REWORKED / SOURCE AUDIT IN PROGRESS | Comprehensive Zones I–VIII module: mallet, central slip/Elson, fight bite, sagittal bands, zone-specific repair, splinting and rehabilitation. Routing verification and build pending. |

| `hand-tendon-transfer` | REWORKED / SOURCE AUDIT IN PROGRESS | Radial palsy tendon transfer: principles, preop requirements, timing, Brand/Boyes/FCU options, routing, tension, rehab and complications. Build validation pending. |

| `hand-ulnar-claw` | REWORKED / SOURCE AUDIT IN PROGRESS | Ulnar palsy and claw correction: high/low palsy, Bouvier test, Zancolli lasso, Bunnell–Stiles, static transfer, donor selection and complications. Build validation pending. |

| `hand-opponensplasty` | REWORKED / SOURCE AUDIT IN PROGRESS | Median palsy: opposition biomechanics, EIP, Camitz, FDS, Huber, vectors, tensioning, immobilisation and sensory limitations. Build validation pending. |

| `hand-combined-median-ulnar` | REWORKED / SOURCE AUDIT IN PROGRESS | Combined low palsy: functional priorities, sensory reconstruction, opposition, adduction, tip pinch, intrinsic reconstruction and donor considerations. Build validation pending. |

| `hand-peripheral-nerve-repair` | REWORKED / SOURCE AUDIT IN PROGRESS | Sunderland, clinical assessment, EMG timing, exploration timing, tension-free repair, grafting, regeneration, prognosis and rehab. Build validation pending. |

| `brachial-plexus-trauma` | REWORKED / SOURCE AUDIT IN PROGRESS | Root avulsion vs rupture, exam, imaging, EMG timing, nerve graft/transfer, functional priorities and late reconstruction. Build verification pending. |

| `obstetric-brachial-plexus-palsy` | REWORKED / SOURCE AUDIT IN PROGRESS | Birth palsy classification, clinical scales, EMG limitations, primary surgery threshold, secondary shoulder deformity and late reconstruction. Build validation pending. |

| `facial-palsy` | REWORKED / SOURCE AUDIT IN PROGRESS | House–Brackmann, branch exam, corneal protection, acute repair/graft, XII–VII/cross-face/masseteric, static sling, regional/free muscle transfer, synkinesis. Source timing differences preserved. |

| `panfacial-trauma` | REWORKED / SOURCE AUDIT IN PROGRESS | Panfacial case: goals, pattern-dependent sequencing (no universal order), occlusion/MMF, buttress and ZMC reconstruction, orbit, NOE, frontal sinus, postop checks, A2 model answer, drawing and examiner questions. Source synthesis/build validation pending. |
| `facial-trauma` | REWORKED / SOURCE AUDIT IN PROGRESS | Comprehensive source-based facial trauma: ATLS, examination, CT, ZMC, orbit emergencies/indications, Le Fort, NOE, frontal sinus, mandible, nasal injury, operative principles and critical errors. Build verification pending. |
