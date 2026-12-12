# Sprint 3 · Flap Atlas Wave 2

Wave 2 adds rectus abdominis (VRAM/TRAM; Mathes–Nahai III) and gastrocnemius (medial/lateral heads; Mathes–Nahai I).

## Approved assets

All four assets are clinician-approved, 800×600 (4:3), clean WebP files. They are intentionally not committed as binaries; the user will upload the ZIP contents to `public/assets/flaps/wave2/`.

- `rectus-anatomy-approved.webp` — supplied by the user from the approved “Rektus Abdominis Damar Anatomisi-6” plate.
- `rectus-design-approved.webp` — unilateral VRAM marking over the right rectus muscle, transverse TRAM marking, superior/inferior transfer arrows.
- `gastroc-anatomy-approved.webp` — posterior lower-leg anatomy, separate sural pedicles, midline raphe, common peroneal nerve.
- `gastroc-design-approved.webp` — single right lower limb in pure medial profile, medial gastrocnemius rotation toward the proximal tibia.

## Coordinate verification

Hotspot coordinates in `src/data/flapAtlasWave2.ts` were reviewed against temporary 10% x/y grid overlays. The grid images are working files only and are excluded from production assets. Origin is top-left; values are percentages of the 800×600 canvas.

| Asset | Landmark | x% | y% |
|---|---|---:|---:|
| Rectus anatomy | Superior epigastric system | 42 | 18 |
| Rectus anatomy | Inferior epigastric system | 43 | 82 |
| Rectus anatomy | Deep-surface vascular entry | 62 | 43 |
| Rectus anatomy | Arcuate line | 50 | 57 |
| Rectus design | VRAM vertical design | 39 | 43 |
| Rectus design | TRAM transverse design | 50 | 75 |
| Rectus design | Superior transfer | 52 | 8 |
| Rectus design | Inferior transfer | 52 | 91 |
| Gastrocnemius anatomy | Popliteal artery | 50 | 7 |
| Gastrocnemius anatomy | Medial sural pedicle | 43 | 13 |
| Gastrocnemius anatomy | Lateral sural pedicle | 59 | 13 |
| Gastrocnemius anatomy | Medial head | 37 | 48 |
| Gastrocnemius anatomy | Lateral head | 63 | 47 |
| Gastrocnemius anatomy | Midline raphe | 50 | 47 |
| Gastrocnemius anatomy | Common peroneal nerve | 76 | 40 |
| Gastrocnemius anatomy | Fibular neck | 77 | 49 |
| Gastrocnemius design | Medial head rotation | 43 | 53 |
| Gastrocnemius design | Proximal tibia target | 68 | 54 |

## Clinical and implementation notes

- Clinical copy, hotspot labels and notes are authored in EN/TR/DE/ES/FR.
- Asset manifest: `public/assets/flaps/wave2/manifest.json`.
- Style anchor: approved PMMC plate. Artwork is unlabelled; localized labels remain in the UI.
- No binary image assets are included in this branch. Upload the four approved WebP files before CI / visual QA.
- Educational reference only; not a substitute for operative planning or local clinical protocols.
