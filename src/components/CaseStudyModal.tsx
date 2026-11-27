import { useEffect } from 'react';
import { ArrowRight, Lock, X } from 'lucide-react';
import { CaseStudy } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onRequestProject: (serviceValue: string, prefillNote: string) => void;
}

export function CaseStudyModal({
  caseStudy,
  onClose,
  onRequestProject,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!caseStudy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-outline-variant/30 bg-surface-base text-on-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 w-full overflow-hidden sm:h-72">
          <SafeImage
            src={caseStudy.image}
            alt={caseStudy.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-secondary-container"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute right-6 bottom-5 left-6 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 font-mono text-xs text-secondary-fixed">
              {caseStudy.isProtected && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
              <span className="uppercase">{caseStudy.kicker}</span>
              <span className="opacity-75">{caseStudy.yearOrStatus}</span>
            </div>
            <h3
              id="case-modal-title"
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {caseStudy.title}
            </h3>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {caseStudy.description}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {caseStudy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-outline-variant/25 bg-surface-low p-4"
              >
                <div className="font-display text-2xl font-extrabold tabular-nums text-primary-accent">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                The Challenge
              </span>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {caseStudy.challenge}
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-primary-accent">
                Studio Execution
              </span>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {caseStudy.execution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-outline-variant/20 pt-5">
            {caseStudy.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-surface-high px-2.5 py-1 font-mono text-xs text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-outline-variant/30 px-5 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-high hover:text-on-surface"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() =>
                onRequestProject(
                  caseStudy.recommendedService,
                  `Interested in a similar build to ${caseStudy.title}. Please share the full breakdown / protected access.`
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary-container px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-container"
            >
              <span>
                {caseStudy.isProtected
                  ? 'Request NDA Access in Inquiry'
                  : 'Scope Similar Project'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
