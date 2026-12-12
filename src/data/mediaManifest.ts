import type { FlapAtlasVisual } from './flapAtlasSchema';

export type MedicalFigureAsset = {
  src: string;
  alt: string;
  license: 'CC-BY-4.0' | 'CC0';
  attribution: string;
  sourceUrl: string;
  verified: true;
  visualType: 'licensed_reference_figure' | 'licensed_clinical_photo';
  clinicalReviewStatus: 'clinically_reviewed';
};

/**
 * Static, pre-generated media only. No runtime image generation.
 * Add assets only after source/licence review or clinician approval.
 * AI illustrations must be marked ai_medical_illustration and must never be
 * represented as clinical photographs.
 */
export const mediaManifest: Record<string, MedicalFigureAsset> = {};

export const flapAtlasVisualManifest: Record<string, FlapAtlasVisual> = {};
