# PLASTQUEST Video Factory

A small, isolated Remotion package for producing English-only PLASTQUEST medical micro-learning videos. It does not add runtime dependencies to the main app or change the Worker, D1 schema, billing, or deployment pipeline.

## First render — EP. 01 ALT Flap

From the repository root:

```bash
npm --prefix video-factory install
npm run build-reel -- --ep=01 --lang=en --image=/absolute/path/to/ep01-alt-flap-base.webp
```

The generated MP4 is written to `video-factory/out/ep01-alt-flap.mp4`.

You can also run it from inside this directory:

```bash
npm install
npm run build-reel -- --ep=01 --lang=en --image=/absolute/path/to/ep01-alt-flap-base.webp
```

The image is copied into `public/assets/ep01-alt-flap-base.webp`. Keep the image as a conceptual visual only: it is not an anatomically validated perforator map.

## Output

- 1080 × 1920 portrait
- 30 fps
- 45 seconds
- H.264 MP4, CRF 18
- English on-screen narration captions
- PLASTQUEST dark navy / teal identity with restrained vascular orange accents

## Clinical review

The first episode avoids fixed perforator percentages and treats the surface midpoint as a localisation starting point, not a guarantee. The generated image is marked as conceptual artwork. Verify all anatomy and references against approved educational sources before publishing. Add a reviewed voiceover track in a later production pass; the first renderer produces a silent visual cut.

## Cost and privacy

Rendering is local. No AI API, external voice service, Cloudflare upload, billing activation, or production deployment is performed by this package.
