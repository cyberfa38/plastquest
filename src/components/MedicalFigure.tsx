import type { MedicalFigureAsset } from '../data/mediaManifest';
/** Renders only verified open-access assets. No placeholder is shown when no asset exists. */
export default function MedicalFigure({asset, className=''}:{asset?:MedicalFigureAsset;className?:string}) {
 if (!asset || !asset.verified || !['CC-BY-4.0','CC0'].includes(asset.license)) return null;
 return <figure className={`medical-figure ${className}`}><img src={asset.src} alt={asset.alt} loading="lazy"/><figcaption>{asset.attribution} · {asset.license}</figcaption></figure>;
}
