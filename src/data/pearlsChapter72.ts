import type { Flashcard } from './flashcards';

type PearlsCard = Flashcard & {
  sourceTitle: string; sourceChapter: number; sourcePages: string; sourceEdition: string;
  sourceReviewStatus: 'source-extracted' | 'clinically-validated';
};

const rows = [
  {
    "id": "graft-relationships",
    "section": "graft-concepts",
    "title": "Graft definitions and classifications",
    "q": "How are autografts, isografts, allografts and xenografts classified?",
    "a": "Autograft: within the same individual; isograft: between genetically identical individuals; allograft: between different individuals of the same species; xenograft: between different species.",
    "e": "These terms describe donor–recipient relationship, not graft thickness. Cadaveric skin is an allograft; porcine skin is a xenograft.",
    "p": "694–695"
  },
  {
    "id": "temporary-coverage",
    "section": "graft-concepts",
    "title": "Graft definitions and classifications",
    "q": "What is the role of cadaveric allograft or porcine xenograft in burn wound management?",
    "a": "They provide temporary biological coverage until the wound is ready for definitive autografting.",
    "e": "Allograft may initially vascularise before immune rejection; xenograft is generally rejected earlier. They are temporary coverage, not definitive replacement.",
    "p": "695"
  },
  {
    "id": "composite-definition",
    "section": "graft-concepts",
    "title": "Graft definitions and classifications",
    "q": "What is a composite skin graft?",
    "a": "A graft containing skin together with another tissue component, such as cartilage, fat or muscle.",
    "e": "Composite grafts depend on diffusion initially and have limited size because they lack an intrinsic vascular pedicle.",
    "p": "695"
  },
  {
    "id": "composite-size",
    "section": "graft-concepts",
    "title": "Graft definitions and classifications",
    "q": "What limits the size of a composite graft containing cartilage?",
    "a": "Its size is limited by diffusion and revascularisation from the recipient bed; the source gives a traditional approximate upper diameter of 1–1.5 cm.",
    "e": "This is a historical rule of thumb, not a universal hard limit. Viability depends on tissue composition, thickness, recipient-bed vascularity and technique.",
    "p": "695"
  },
  {
    "id": "stsg-ftsg-composition",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "What tissue layers are included in an STSG versus an FTSG?",
    "a": "An STSG contains the epidermis and part of the dermis; an FTSG contains the epidermis and the entire dermis.",
    "e": "Dermal content influences contraction, donor-site healing, appearance and function.",
    "p": "694–695"
  },
  {
    "id": "ftsg-advantages",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "What are the main advantages of an FTSG compared with an STSG?",
    "a": "Better colour, thickness and texture match, greater durability, and less secondary contraction.",
    "e": "FTSG is useful for selected small, cosmetically or functionally sensitive defects when a well-vascularised recipient bed and primary donor-site closure are achievable.",
    "p": "695"
  },
  {
    "id": "ftsg-limitations",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "What are the main limitations of an FTSG?",
    "a": "It has a more demanding vascular requirement, a limited donor area, and the donor site usually requires primary closure.",
    "e": "Selection depends on bed quality, defect size, function, cosmesis and donor-site morbidity.",
    "p": "695"
  },
  {
    "id": "stsg-donor-sites",
    "section": "contraction-donor",
    "title": "Graft contraction and donor-site selection",
    "q": "What are common donor sites for STSGs?",
    "a": "The anterior or lateral thigh is commonly used in adults; the buttock may be used in children. Abdomen, back, chest and scalp are alternatives in selected cases.",
    "e": "Choose according to surface area, thickness, colour, texture, hair, positioning and donor-site morbidity.",
    "p": "695"
  },
  {
    "id": "ftsg-donor-sites",
    "section": "contraction-donor",
    "title": "Graft contraction and donor-site selection",
    "q": "What are common donor sites for FTSGs?",
    "a": "Preauricular, postauricular, supraclavicular, volar forearm and inguinal regions.",
    "e": "Match colour, texture, thickness and hair pattern. Design the donor site so primary closure is possible without excessive tension.",
    "p": "695"
  },
  {
    "id": "ftsg-defatting",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "Why is excess subcutaneous fat removed from a harvested FTSG?",
    "a": "To reduce diffusion distance and improve contact with the recipient bed, supporting imbibition and graft take.",
    "e": "Defat carefully while preserving the dermis and its vascular plexus. Dermal injury can compromise viability.",
    "p": "695"
  },
  {
    "id": "primary-secondary-contraction",
    "section": "contraction-donor",
    "title": "Graft contraction and donor-site selection",
    "q": "How do primary and secondary skin-graft contraction differ?",
    "a": "Primary contraction is immediate shrinkage after harvest, mainly due to dermal elastic recoil; secondary contraction develops during healing and is driven by myofibroblast activity.",
    "e": "More dermis produces greater primary contraction but generally less secondary contraction.",
    "p": "695"
  },
  {
    "id": "thickness-contraction",
    "section": "contraction-donor",
    "title": "Graft contraction and donor-site selection",
    "q": "Which graft type undergoes greater primary contraction, and which greater secondary contraction?",
    "a": "Thicker grafts, especially FTSGs, undergo greater primary contraction; thinner grafts, especially STSGs, undergo greater secondary contraction.",
    "e": "Do not confuse immediate shrinkage at harvest with later wound contracture.",
    "p": "695"
  },
  {
    "id": "thickness-appendages",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "How does graft thickness affect transfer of sweat glands and hair follicles?",
    "a": "Thicker grafts contain more dermal appendages, so they have greater potential to transfer sweat glands and hair follicles.",
    "e": "Actual function depends on survival, reinnervation and donor-site anatomy. Hair-bearing donor skin may be undesirable at some recipient sites.",
    "p": "695"
  },
  {
    "id": "thickness-sensation",
    "section": "graft-types",
    "title": "STSG, FTSG and composite grafts",
    "q": "How does graft thickness influence sensory recovery?",
    "a": "Thicker grafts may have greater long-term sensory potential, while thinner grafts may reinnervate sooner.",
    "e": "Recovery is variable and depends on recipient-bed innervation, graft survival, site and time. Do not promise normal sensation.",
    "p": "695"
  },
  {
    "id": "meshing-benefits",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "What are the main advantages of meshing an STSG?",
    "a": "It expands coverage, conforms to irregular surfaces and permits drainage of blood and serum, reducing fluid collection beneath the graft.",
    "e": "Useful for large or irregular wounds and when donor skin is limited. It trades cosmesis for expansion and drainage.",
    "p": "694–695"
  },
  {
    "id": "meshing-ratio",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "What surface-area expansion is intended by common meshing ratios such as 1:1.5 and 1:2?",
    "a": "A 1:1.5 ratio is intended to provide about 50% expansion; a 1:2 ratio is intended to double the original area.",
    "e": "Actual expansion depends on graft elasticity, mesher design, technique and wound geometry. The nominal ratio is not a guarantee of exact final area.",
    "p": "694"
  },
  {
    "id": "meshing-maximum",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "Can a meshed STSG provide several times its original surface area?",
    "a": "Yes. Large expansion ratios can substantially increase coverage, but the trade-off is a more open mesh pattern and poorer cosmesis.",
    "e": "The source mentions expansion up to sixfold; this is not a routine target or guarantee. Choose a ratio based on donor availability, wound geometry and priorities.",
    "p": "694"
  },
  {
    "id": "meshing-disadvantages",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "What are the main disadvantages of a meshed skin graft?",
    "a": "The characteristic waffled or cobblestone appearance and greater secondary contraction.",
    "e": "Meshing may be beneficial when coverage and drainage are priorities, but sheet grafts are usually preferred when appearance is critical and donor skin is sufficient.",
    "p": "694"
  },
  {
    "id": "meshing-avoid",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "In which anatomical regions should meshing generally be avoided when a sheet graft is feasible?",
    "a": "Cosmetically sensitive areas such as the face, hand and forearm, and areas crossing joints where contracture may impair function.",
    "e": "This is a guiding principle rather than an absolute prohibition. The defect, donor availability, wound bed and alternatives determine the choice.",
    "p": "694"
  },
  {
    "id": "bolster-purpose",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "What is the purpose of a tie-over bolster dressing after skin graft placement?",
    "a": "It maintains uniform contact between graft and recipient bed, limits shear and helps prevent haematoma or seroma.",
    "e": "Secure the graft without excessive pressure that could impair perfusion. NPWT is an alternative in selected wounds.",
    "p": "694"
  },
  {
    "id": "bolster-duration",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "How long is a skin-graft bolster commonly left undisturbed?",
    "a": "Often around 5–7 days, depending on graft, site, wound condition and surgeon’s protocol.",
    "e": "The source gives 5–7 days and a shorter interval for contaminated sites, but timing should be individualised. Early unnecessary removal risks shear.",
    "p": "694"
  },
  {
    "id": "stsg-donor-healing",
    "section": "ftsg-donor-care",
    "title": "Donor-site care",
    "q": "How does an STSG donor site re-epithelialise?",
    "a": "From epithelial cells at the wound edges and surviving epithelial appendages, especially hair follicles and sweat-gland structures in retained dermis.",
    "e": "The donor site heals by re-epithelialisation; the removed dermis is not regenerated as a full-thickness dermal layer. Harvest depth influences healing and re-harvest potential.",
    "p": "695"
  },
  {
    "id": "stsg-donor-time",
    "section": "ftsg-donor-care",
    "title": "Donor-site care",
    "q": "What determines the healing time of an STSG donor site?",
    "a": "Harvest thickness is a major determinant: thinner harvests generally heal faster than thicker harvests.",
    "e": "The source gives approximately one week for thin and 2–3 weeks for thicker graft donor sites. Actual healing varies with depth, site, age, perfusion, infection and dressing.",
    "p": "695"
  },
  {
    "id": "donor-dressing",
    "section": "ftsg-donor-care",
    "title": "Donor-site care",
    "q": "What principles should guide dressing selection for an STSG donor site?",
    "a": "Maintain a protected, moist wound environment, control exudate and pain, and allow epithelialisation without traumatic dressing changes.",
    "e": "The source lists older named products and heat-drying techniques. Modern choices include non-adherent, foam, silicone, hydrocolloid and other dressings; no single product is universally superior.",
    "p": "695"
  },
  {
    "id": "ftsg-donor-closure",
    "section": "ftsg-donor-care",
    "title": "Donor-site care",
    "q": "How is the donor site of an FTSG usually managed?",
    "a": "It is usually closed primarily, provided closure can be achieved without excessive tension or distortion.",
    "e": "Plan donor-site shape and location before harvest. If primary closure is not feasible, reconsider graft size or donor site.",
    "p": "695"
  },
  {
    "id": "graft-take-phases",
    "section": "graft-take",
    "title": "The stages of graft take",
    "q": "What are the three classic phases of skin-graft take?",
    "a": "Plasmatic imbibition, inosculation and revascularisation.",
    "e": "These phases are a useful framework, but biological events overlap. Stable contact with a vascular recipient bed is essential throughout.",
    "p": "696"
  },
  {
    "id": "imbibition",
    "section": "graft-take",
    "title": "The stages of graft take",
    "q": "What is plasmatic imbibition in skin-graft take?",
    "a": "The early uptake of nutrients and fluid from the recipient bed by diffusion into the graft before an effective vascular connection is established.",
    "e": "The source gives a traditional duration of 48–72 hours. Timing is approximate; avoid shear and fluid collections during this vulnerable phase.",
    "p": "696"
  },
  {
    "id": "inosculation",
    "section": "graft-take",
    "title": "The stages of graft take",
    "q": "What is inosculation during skin-graft take?",
    "a": "Alignment and connection of donor-graft capillary channels with recipient-bed vessels.",
    "e": "It follows the initial diffusion phase and contributes to restoration of circulation. Close contact and minimal movement support this process.",
    "p": "696"
  },
  {
    "id": "revascularisation",
    "section": "graft-take",
    "title": "The stages of graft take",
    "q": "What happens during revascularisation of a skin graft?",
    "a": "A vascular connection is established between the graft and recipient bed, restoring effective perfusion.",
    "e": "The source describes completion by day seven, but timing varies. Neovascularisation may involve ingrowth from the bed, vessel connections or both.",
    "p": "696"
  },
  {
    "id": "recipient-bed",
    "section": "indications-bed",
    "title": "Recipient-bed requirements",
    "q": "Which exposed structures are unsuitable for immediate skin graft take if their vascular covering is absent?",
    "a": "Bare cortical bone, cartilage and tendon without periosteum, perichondrium or paratenon, respectively.",
    "e": "A graft requires a vascularised surface. Healthy granulation tissue or an appropriate vascularised covering may make selected areas graftable later.",
    "p": "696"
  },
  {
    "id": "graft-failure",
    "section": "failure-complications",
    "title": "Graft failure and aftercare",
    "q": "What are the major causes of skin-graft failure?",
    "a": "Haematoma or seroma, inadequate recipient-bed vascularity or debridement, shear, infection and poor graft-to-bed contact.",
    "e": "The source identifies haematoma or seroma as the most common cause. Assess wound bed, haemostasis, fixation, movement and patient factors before repeat grafting.",
    "p": "696"
  },
  {
    "id": "bacterial-threshold",
    "section": "failure-complications",
    "title": "Graft failure and aftercare",
    "q": "Should a single bacterial-count threshold decide whether a skin graft can take?",
    "a": "No. A historical threshold of 10⁵ organisms per gram is quoted in older texts, but it should not be used as a stand-alone clinical decision rule.",
    "e": "Interpret infection clinically, consider tissue quality and perfusion, debride when indicated and use cultures selectively. Microbial burden cannot be reduced to one universal cutoff.",
    "p": "696"
  },
  {
    "id": "graft-adherence",
    "section": "graft-take",
    "title": "The stages of graft take",
    "q": "What contributes to the early adherence of a skin graft to its recipient bed?",
    "a": "Fibrin deposition initially helps bind the graft to the wound bed; later vascular ingrowth and fibrous tissue strengthen adherence.",
    "e": "Prevent movement and fluid accumulation while adherence develops.",
    "p": "696"
  },
  {
    "id": "graft-orientation",
    "section": "harvest-application",
    "title": "Meshing, application and fixation",
    "q": "In which orientation should a free skin graft be placed on the recipient bed?",
    "a": "With the dermal surface facing the recipient bed and the epidermal surface facing outward.",
    "e": "Incorrect orientation prevents appropriate graft-bed contact and can cause graft loss. Confirm orientation before fixation.",
    "p": "695–696"
  },
  {
    "id": "graft-aftercare",
    "section": "failure-complications",
    "title": "Graft failure and aftercare",
    "q": "What long-term care is important after a skin graft has healed?",
    "a": "Regular moisturising and protection from desiccation, with scar care and sun protection as appropriate.",
    "e": "Grafted skin may have reduced sweat and sebaceous function. Monitor pliability, contracture and skin breakdown.",
    "p": "696"
  }
];

export const chapter72Cards: PearlsCard[] = rows.map(r => ({
  id: `pearls:ch72:${r.id}`, lessonId: 'skin-soft-tissue-skin-grafting', topic: 'Skin Grafting', world: 'Skin & Soft Tissue',
  sectionId: r.section, sectionTitle: r.title, question: r.q, answer: r.a, explanation: r.e,
  tags: ['skin-grafting', r.section, r.id], sourceReviewStatus: 'source-extracted',
  sourceTitle: 'Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom',
  sourceChapter: 72, sourcePages: r.p, sourceEdition: '3rd edition (2016)',
}));
