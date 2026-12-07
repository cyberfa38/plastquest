export type MedicalFigureAsset = { src: string; alt: string; license: 'CC-BY-4.0' | 'CC0'; attribution: string; sourceUrl: string; verified: true };
/** Add only assets whose licence and attribution have been checked. Missing figures are intentionally omitted. */
export const mediaManifest: Record<string, MedicalFigureAsset> = {};
