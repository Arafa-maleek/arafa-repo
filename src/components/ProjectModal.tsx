import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { ResilientImage, VELOTICS_EASE } from './MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
}

export function ProjectModal({
  project,
  totalCount,
  currentIndex,
  onClose,
  onStep,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onStep(-1);
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onStep(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, totalCount, onClose, onStep]);

  useEffect(() => {
    if (project && scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: VELOTICS_EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/78 backdrop-blur-md"
          />

          {/* Shared-layout expanded modal container */}
          <motion.div
            layoutId={`project-card-${project.id}`}
            transition={{ duration: 0.44, ease: VELOTICS_EASE }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0D0D10] shadow-2xl"
          >
            {/* Floating high-contrast close action */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/80 hover:bg-zinc-950 text-zinc-100 border border-white/15 backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div ref={scrollRef} className="overflow-y-auto flex-1">
              {/* Shared visual banner */}
              <motion.div
                layoutId={`project-media-${project.id}`}
                className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden bg-zinc-950"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.discipline}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/15"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 pr-16">
                  <p className="font-mono text-xs text-emerald-300 tabular-nums mb-2">
                    {project.index} · {project.discipline}
                  </p>
                  <motion.h3
                    id={`modal-title-${project.id}`}
                    layoutId={`project-title-${project.id}`}
                    className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-tight leading-tight text-white"
                  >
                    {project.title}
                  </motion.h3>
                </div>
              </motion.div>

              {/* Structured Architectural Body */}
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: VELOTICS_EASE }}
                className="p-6 sm:p-8 lg:p-10 space-y-10"
              >
                {/* Overview & unboxed stack line */}
                <div className="space-y-4 pb-8 border-b border-zinc-200 dark:border-zinc-800">
                  <p className="text-base sm:text-[1.0625rem] leading-relaxed text-zinc-800 dark:text-zinc-200 max-w-3xl">
                    {project.summary}
                  </p>
                  <p className="font-mono text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400">
                    {project.techStack.join(' · ')}
                  </p>
                </div>

                {/* Problem Context & Approach */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2.5">
                    <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      Problem Context
                    </h4>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-400">
                      {project.architecture.context}
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      Architectural Approach
                    </h4>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-400">
                      {project.architecture.approach}
                    </p>
                  </div>
                </div>

                {/* Custom Vector System Diagram */}
                <div className="space-y-3">
                  <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    System Flow Diagram
                  </h4>
                  <figure className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] p-4 sm:p-6">
                    <ProjectArchitectureDiagram diagramId={project.diagramId} />
                    <figcaption className="mt-4 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 font-mono text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.architecture.diagramCaption}
                    </figcaption>
                  </figure>
                </div>

                {/* Key Engineering Highlights */}
                <div className="space-y-4">
                  <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    Key Engineering Decisions
                  </h4>
                  <ol className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
                    {project.architecture.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="py-3.5 flex items-baseline gap-4 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="font-mono text-xs text-emerald-800 dark:text-emerald-400 tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Core Modules */}
                <div className="space-y-4">
                  <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    Module Responsibilities
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    {project.architecture.modules.map((mod) => (
                      <div
                        key={mod.name}
                        className="pt-3.5 border-t border-zinc-200 dark:border-zinc-800/80 space-y-1"
                      >
                        <dt className="font-mono text-[13px] font-medium text-zinc-950 dark:text-zinc-100">
                          {mod.name}
                        </dt>
                        <dd className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {mod.role}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            </div>

            {/* Modal Footer Stepping Controls */}
            {totalCount > 1 ? (
              <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B]">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalCount).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => onStep(1)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
