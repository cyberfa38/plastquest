// Clinical visual data contracts are defined in this module to keep lesson content independent of React.
import type { AppLanguage } from '../i18n';
export type VisualLanguage=AppLanguage;
export type VisualReviewStatus='draft'|'needs_review'|'approved';
export type VisualCategory='anatomy'|'surgical-technique'|'classification'|'algorithm'|'mechanism'|'clinical-case';
export type VisualInteractionMode='static-zoom'|'hotspots'|'layers'|'sequence'|'before-after';
export type VisualPlacement='after-intro'|'after-bullets'|'after-table'|'before-checkpoint';
export interface LocalizedText{en:string;tr?:string;de?:string;es?:string;fr?:string}
export interface ClinicalApprovalRecord{reviewerId:string;reviewedAt:string;assetVersion:string;assetSha256ByAssetId:Record<string,string>}
export interface VisualAssetRef{assetId:string;srcWebp:string;width:number;height:number;alt:LocalizedText;isAiGenerated:boolean;assetVersion:string;sha256?:string;dynamicApproved?:boolean;role?:'primary'|'secondary'|'layer'|'step';label?:LocalizedText;description?:LocalizedText;defaultVisible?:boolean}
export interface VisualHotspot{id:string;xPercent:number;yPercent:number;label:LocalizedText;description:LocalizedText;clinicalPearl?:LocalizedText;assetId?:string|null;emphasis?:'default'|'vascular'|'nerve'|'danger-zone'}
export interface VisualLayer{id:string;label:LocalizedText;asset:VisualAssetRef;defaultVisible?:boolean}
export interface VisualSequenceStep{stepNumber:number;title:LocalizedText;description:LocalizedText;asset:VisualAssetRef;hotspots?:VisualHotspot[]}
export interface LessonVisualBlock{id:string;sectionId?:string|null;questionId?:string|null;category:VisualCategory;mode:VisualInteractionMode;title:LocalizedText;caption?:LocalizedText;learningObjective?:LocalizedText;placement:VisualPlacement;reviewStatus:VisualReviewStatus;provenance:'source-supported'|'verified-research'|'editorial-teaching'|'awaiting-clinical-review';sourceIds:string[];approval?:ClinicalApprovalRecord;primaryAsset?:VisualAssetRef;secondaryAsset?:VisualAssetRef;hotspots?:VisualHotspot[];layers?:VisualLayer[];steps?:VisualSequenceStep[]}
export interface QuestionVisualAttachment{id:string;asset:VisualAssetRef;caption?:LocalizedText;hotspots?:VisualHotspot[];reviewStatus:VisualReviewStatus;provenance:'source-supported'|'verified-research'|'editorial-teaching'|'awaiting-clinical-review';sourceIds:string[];approval?:ClinicalApprovalRecord}
export function resolveLocalizedText(value:LocalizedText|undefined,language:VisualLanguage):string{return value?.[language]?.trim()||value?.en||''}
export function collectVisualAssets(block:LessonVisualBlock):VisualAssetRef[]{return [...(block.primaryAsset?[block.primaryAsset]:[]),...(block.secondaryAsset?[block.secondaryAsset]:[]),...(block.layers||[]).map(x=>x.asset),...(block.steps||[]).map(x=>x.asset)]}
export function hasRequiredVisualAssets(block:LessonVisualBlock):boolean{switch(block.mode){case'static-zoom':case'hotspots':return !!block.primaryAsset;case'before-after':return !!block.primaryAsset&&!!block.secondaryAsset;case'layers':return !!block.layers?.length;case'sequence':return !!block.steps?.length}}
function validApproval(approval:ClinicalApprovalRecord|undefined,assets:VisualAssetRef[]):boolean{return !!approval&&!!approval.reviewerId.trim()&&Number.isFinite(Date.parse(approval.reviewedAt))&&!!approval.assetVersion.trim()&&assets.length>0&&assets.every(asset=>approval.assetVersion===asset.assetVersion&&/^[a-f0-9]{64}$/i.test(approval.assetSha256ByAssetId[asset.assetId]||''))}
const publishedPath=(asset:VisualAssetRef)=>asset.srcWebp.startsWith('/assets/study-room/approved/')||(asset.dynamicApproved===true&&asset.srcWebp.includes('/api/study-room/visual-assets/approved/'));
export function isVisualApprovedForLearners(block:LessonVisualBlock):boolean{if(block.reviewStatus!=='approved'||!hasRequiredVisualAssets(block))return false;const assets=collectVisualAssets(block);return assets.every(asset=>publishedPath(asset))&&validApproval(block.approval,assets)}
export function isQuestionVisualApprovedForLearners(visual:QuestionVisualAttachment):boolean{return visual.reviewStatus==='approved'&&publishedPath(visual.asset)&&validApproval(visual.approval,[visual.asset])}
