import { lazy, Suspense, useState } from 'react';
import { ChevronRight, Image, Stethoscope, ArrowLeft } from 'lucide-react';
import { useI18n } from './i18n';
import { selectionHaptic } from './utils/haptics';
import {
  caseRegistry,
  getCaseWorlds,
  getCasesByWorld,
  type CaseRegistryEntry,
} from './data/caseRegistry';

const UniversalCase = lazy(() => import('./UniversalCase'));
const GustiloCase = lazy(() => import('./GustiloCase'));
const RadialHumerusCase = lazy(() => import('./RadialHumerusCase'));
const DetailedTraumaCase = lazy(() => import('./DetailedTraumaCase'));
const FacialTraumaBossExam = lazy(() => import('./FacialTraumaBossExam'));
const PanfacialBossExam = lazy(() => import('./PanfacialBossExam'));

type RematchQuestion = { title: string; question: string; options: string[]; correct: number; feedback: string; source: string };
type ExamResult = { score: number; maxScore: number; missed: RematchQuestion[]; answers?: number[] };
type VerifiedReward = { attemptId: string; awardedXP: number };
type Props = {
  onExamComplete?: (caseId: string, result: ExamResult, verifiedReward?: VerifiedReward) => void;
  initialCaseId?: string;
  onChallengeScore?: (caseId: string, score: number, maxScore: number, answers: number[]) => void;
};

const CaseLoading = () => {
  const { t } = useI18n();
  return <div className="page case-arena" aria-live="polite"><p>{t('caseArena.loading')}</p></div>;
};

export default function CaseArena({ onExamComplete, initialCaseId, onChallengeScore }: Props) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<CaseRegistryEntry | null>(
    () => caseRegistry.find((item) => item.id === initialCaseId) ?? null,
  );
  const [filter, setFilter] = useState('All');
  const worlds = getCaseWorlds();
  const visible = getCasesByWorld(filter);
  const backToLibrary = () => setSelected(null);

  if (selected) {
    const onCaseExamComplete = (caseId: string, result: ExamResult, verifiedReward?: VerifiedReward) => {
      onExamComplete?.(caseId, result, verifiedReward);
      if (result.answers) onChallengeScore?.(caseId, result.score, result.maxScore, result.answers);
    };

    switch (selected.experience) {
      case 'gustilo':
        return <Suspense fallback={<CaseLoading />}><GustiloCase onBack={backToLibrary} /></Suspense>;
      case 'radial-humerus':
        return <Suspense fallback={<CaseLoading />}><RadialHumerusCase onBack={backToLibrary} /></Suspense>;
      case 'facial-trauma-boss':
        return (
          <Suspense fallback={<CaseLoading />}>
            <>
              <button className="back-link" onClick={backToLibrary}><ArrowLeft size={16} /> {t('nav.caseArena')}</button>
              <FacialTraumaBossExam onComplete={(result, verifiedReward) => onCaseExamComplete('boss-facial-trauma-boss', result, verifiedReward)} />
            </>
          </Suspense>
        );
      case 'panfacial-boss':
        return (
          <Suspense fallback={<CaseLoading />}>
            <>
              <button className="back-link" onClick={backToLibrary}><ArrowLeft size={16} /> Case Arena</button>
              <PanfacialBossExam onComplete={(result, verifiedReward) => onCaseExamComplete('boss-panfacial-boss', result, verifiedReward)} />
            </>
          </Suspense>
        );
      case 'universal':
        return (
          <Suspense fallback={<CaseLoading />}>
            <UniversalCase
              key={selected.id}
              selected={selected}
              onBack={backToLibrary}
            />
          </Suspense>
        );
      case 'detailed':
      default:
        return (
          <Suspense fallback={<CaseLoading />}>
            <DetailedTraumaCase
              caseId={selected.id}
              onBack={backToLibrary}
              onExamComplete={onCaseExamComplete}
            />
          </Suspense>
        );
    }
  }

  return (
    <div className="page case-arena">
      <section className="curriculum-intro">
        <div className="eyebrow"><Stethoscope size={14} /> {t('caseArena.imageFirst')}</div>
        <h1>{t('nav.caseArena')}</h1>
        <p>{t('caseArena.description')}</p>
      </section>
      <div className="case-filter">
        {worlds.map((world) => (
          <button className={filter === world ? 'active' : ''} key={world} onClick={() => { void selectionHaptic(); setFilter(world); }}>
            {world}
          </button>
        ))}
      </div>
      <div className="case-grid">
        {visible.map((item) => (
          <button className="case-card" key={item.id} onClick={() => { void selectionHaptic(); setSelected(item); }}>
            <div className="case-card-top">
              <span>{item.world}</span>
              <span className="case-image-icon"><Image size={16} /></span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.prompt}</p>
            <div className="case-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="case-card-bottom">{t('caseArena.start')} <ChevronRight size={15} /></div>
          </button>
        ))}
      </div>
    </div>
  );
}
