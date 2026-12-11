import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategoryId,
  type ProjectItem,
} from '../data/portfolio';
import {
  MaskedReveal,
  ResilientImage,
  TACTILE_SPRING,
  VELOTICS_EASE,
  VIEWPORT_ONCE,
  type ThemeMode,
} from './MotionPrimitives';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  theme: ThemeMode;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, theme, onSelect }: ProjectCardProps) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const [hovered, setHovered] = useState(false);

  const spotlightColor =
    theme === 'dark'
      ? 'rgba(16, 185, 129, 0.45)'
      : 'rgba(4, 120, 87, 0.32)';
  const surfaceGlowColor =
    theme === 'dark'
      ? 'rgba(16, 185, 129, 0.09)'
      : 'rgba(4, 120, 87, 0.045)';

  const borderSpotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 68%)`;
  const innerSpotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${surfaceGlowColor}, transparent 72%)`;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.article
      layout
      layoutId={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      viewport={VIEWPORT_ONCE}
      whileHover={{ y: -6 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: VELOTICS_EASE,
        y: TACTILE_SPRING,
        layout: { duration: 0.42, ease: VELOTICS_EASE },
      }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Inspect architecture details for ${project.title}`}
      className="group relative rounded-2xl p-[1px] bg-zinc-200 dark:bg-zinc-800 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
    >
      {/* Cursor-tracking spotlight border halo */}
      <motion.div
        aria-hidden="true"
        style={{ background: borderSpotlight }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 rounded-2xl"
      />

      {/* Inner single-elevation card container (r_inner = 16px - 1px = 15px) */}
      <div className="relative flex flex-col flex-1 rounded-[15px] overflow-hidden bg-white dark:bg-[#111114]">
        <motion.div
          aria-hidden="true"
          style={{ background: innerSpotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Thematic Visual Banner */}
        <motion.div
          layoutId={`project-media-${project.id}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950"
        >
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            fallbackSubtitle={project.discipline}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"
          />
        </motion.div>

        {/* Card Copy & Quiet Unboxed Tech Stack */}
        <div className="relative z-20 flex flex-col flex-1 justify-between gap-6 p-6 sm:p-7">
          <div className="space-y-3">
            <p className="font-mono text-xs text-emerald-800 dark:text-emerald-400 tabular-nums flex items-center gap-2">
              <span>{project.index}</span>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                ·
              </span>
              <span>{project.discipline}</span>
            </p>

            <motion.h3
              layoutId={`project-title-${project.id}`}
              className="font-display text-xl sm:text-[1.4rem] font-semibold tracking-tight leading-snug text-zinc-950 dark:text-zinc-50 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors duration-200"
            >
              {project.title}
            </motion.h3>

            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-400">
              {project.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-zinc-200/90 dark:border-zinc-800/80 flex flex-col gap-4">
            <p className="font-mono text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.techStack.join(' · ')}
            </p>

            <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors duration-200">
              <span>View architecture</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsSectionProps {
  theme: ThemeMode;
  activeFilter: ProjectCategoryId;
  onFilterChange: (category: ProjectCategoryId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  theme,
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 border-t border-zinc-200/90 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          <div className="space-y-3 max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: VELOTICS_EASE }}
              className="font-mono text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400 tabular-nums"
            >
              03. Selected Work
            </motion.p>
            <MaskedReveal mode="view">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-50">
                Featured Projects
              </h2>
            </MaskedReveal>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.1, ease: VELOTICS_EASE }}
              className="text-[15px] sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-400"
            >
              Select any system below to open its full architectural breakdown, design trade-offs, and interactive data-flow diagram.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.14, ease: VELOTICS_EASE }}
            role="tablist"
            aria-label="Filter featured projects by discipline"
            className="flex items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-[#111114] overflow-x-auto max-w-full"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`relative min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400 ${
                    isSelected
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="projectFilterIndicator"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800/95 border border-zinc-200/90 dark:border-zinc-700/80 shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                theme={theme}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
