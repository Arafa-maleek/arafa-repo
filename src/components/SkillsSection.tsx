import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SKILL_CATEGORIES,
  SKILL_FILTERS,
  type SkillCategoryId,
} from '../data/portfolio';
import {
  MaskedReveal,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  TACTILE_SPRING,
  VELOTICS_EASE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === activeFilter);

  const isFilteredSingle = activeFilter !== 'all';

  return (
    <section
      id="skills"
      className="py-24 lg:py-32 border-t border-zinc-200/90 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Heading & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          <div className="space-y-3 max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: VELOTICS_EASE }}
              className="font-mono text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400 tabular-nums"
            >
              02. Capabilities
            </motion.p>
            <MaskedReveal mode="view">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-50">
                Core Competencies
              </h2>
            </MaskedReveal>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.1, ease: VELOTICS_EASE }}
              className="text-[15px] sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-400"
            >
              Tools and disciplines organized across backend architecture, machine learning pipelines, and resilient delivery workflows.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.14, ease: VELOTICS_EASE }}
            role="tablist"
            aria-label="Filter core competencies by category"
            className="flex items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-[#111114] overflow-x-auto max-w-full"
          >
            {SKILL_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400 ${
                    isSelected
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="skillFilterIndicator"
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

        {/* Animated Category Grid with Reflow */}
        <motion.div
          layout
          className={`grid gap-6 lg:gap-8 ${
            isFilteredSingle
              ? 'grid-cols-1'
              : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((category) => (
              <motion.section
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{
                  duration: 0.45,
                  ease: VELOTICS_EASE,
                  layout: { duration: 0.4, ease: VELOTICS_EASE },
                }}
                aria-labelledby={`skill-heading-${category.id}`}
                className="flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 sm:p-8"
              >
                <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800/90">
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <span className="font-mono text-xs text-emerald-800 dark:text-emerald-400 tabular-nums">
                      {category.index}.
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {String(category.items.length).padStart(2, '0')} items
                    </span>
                  </div>
                  <h3
                    id={`skill-heading-${category.id}`}
                    className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                  >
                    {category.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
                    {category.description}
                  </p>
                </div>

                <motion.ul
                  variants={STAGGER_CONTAINER}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className={
                    isFilteredSingle
                      ? 'pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8'
                      : 'pt-2 flex flex-col'
                  }
                >
                  {category.items.map((skill, idx) => (
                    <motion.li
                      key={skill}
                      variants={STAGGER_ITEM}
                      layout="position"
                      className="group flex items-center justify-between gap-4 py-3.5 border-b border-zinc-100 dark:border-zinc-800/70 last:border-b-0 transition-colors"
                    >
                      <span className="font-mono text-[13px] text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors duration-200">
                        {skill}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-zinc-400 dark:text-zinc-600 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-200 tabular-nums shrink-0"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
