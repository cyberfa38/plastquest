export type FlapAtlasCategory = 'free' | 'pedicled_muscle' | 'local_cutaneous';
export type LocalFlapMechanism = 'advancement' | 'rotation' | 'transposition' | 'interpolation' | 'island' | 'bilobed' | 'keystone';
export type FlapDefectSize = 'under_1_5_cm' | '1_5_to_2_5_cm' | 'over_2_5_cm';
export type FlapDefectDepth = 'partial_thickness' | 'full_thickness';
export type FlapAtlasVisualType = 'ai_medical_illustration' | 'licensed_clinical_photo' | 'licensed_reference_figure';

export type FlapAtlasLandmark = {
  id: string;
  labelKey: string;
  x: number;
  y: number;
  layer: 'skin' | 'fascia' | 'muscle' | 'artery' | 'vein' | 'nerve' | 'bone' | 'pedicle' | 'perforator' | 'incision' | 'defect';
  reviewStatus: 'pending' | 'clinically_reviewed' | 'rejected';
};

export type FlapAtlasVisual = {
  id: string;
  src: string;
  visualType: FlapAtlasVisualType;
  clinicalReviewStatus: 'pending' | 'clinically_reviewed' | 'rejected';
  format: 'webp' | 'avif';
  aspectRatio: '4:3';
  altKey: string;
  captionKey?: string;
  landmarks: FlapAtlasLandmark[];
  generatedAt?: string;
  promptVersion?: string;
  reviewerRole?: 'plastic_surgeon' | 'anatomist' | 'editorial';
  sourceReferences?: string[];
};

export type FlapAtlasCatalogEntry = {
  id: string;
  category: FlapAtlasCategory;
  nameKey: string;
  shortNameKey: string;
  regions: string[];
  mechanisms?: LocalFlapMechanism[];
  aestheticSubunits?: string[];
  defectSizes?: FlapDefectSize[];
  defectDepths?: FlapDefectDepth[];
  visualIds: string[];
  sourceReferences: string[];
  clinicalReviewStatus: 'pending' | 'in_review' | 'approved';
};

export type FlapAtlasFilterState = {
  category: FlapAtlasCategory;
  region?: string;
  mechanism?: LocalFlapMechanism;
  aestheticSubunit?: string;
  defectSize?: FlapDefectSize;
  defectDepth?: FlapDefectDepth;
  query?: string;
};

/**
 * Clinical publication gate:
 * - AI illustrations are never represented as clinical photographs.
 * - A visual cannot be published as approved until the whole visual and its
 *   anatomical landmarks have been reviewed by an appropriately qualified clinician.
 * - Landmark coordinates are normalized to the 0..1000 viewBox and UI labels
 *   are resolved from language dictionaries, never embedded in the image.
 */
export function canPublishFlapVisual(visual: FlapAtlasVisual): boolean {
  return visual.clinicalReviewStatus === 'clinically_reviewed'
    && visual.landmarks.every(landmark => landmark.reviewStatus === 'clinically_reviewed');
}
