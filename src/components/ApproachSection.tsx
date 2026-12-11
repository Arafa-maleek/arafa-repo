import { motion } from 'motion/react';
import { ENGINEERING_PILLARS } from '../data/portfolio';
import {
  MaskedReveal,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  VELOTICS_EASE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="py-24 lg:py-32 border-t border-zinc-200/90 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-[#0C0C0F]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14">
          <div className="space-y-3 max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: VELOTICS_EASE }}
              className="font-mono text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400 tabular-nums"
            >
              04. Engineering Focus &amp; Mentorship
            </motion.p>
            <MaskedReveal mode="view">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-50">
                How I Build
              </h2>
            </MaskedReveal>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.1, ease: VELOTICS_EASE }}
            className="text-[15px] sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-400 max-w-md"
          >
            Three principles that guide how I design backend systems, deploy applied AI under constraints, and support fellow learners.
          </motion.p>
        </div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-3 border-y border-zinc-300/80 dark:border-zinc-800 divide-y md:divide-y-0 md:divide-x divide-zinc-300/80 dark:divide-zinc-800"
        >
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              variants={STAGGER_ITEM}
              className={`flex flex-col justify-between gap-8 py-9 md:py-11 ${
                idx === 0
                  ? 'md:pr-9'
                  : idx === 1
                    ? 'md:px-9'
                    : 'md:pl-9'
              }`}
            >
              <div className="space-y-4">
                <span className="inline-block font-mono text-sm font-medium text-emerald-800 dark:text-emerald-400 tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold tracking-tight leading-snug text-zinc-950 dark:text-zinc-50">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-zinc-700 dark:text-zinc-400">
                  {pillar.summary}
                </p>
              </div>

              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                {pillar.disciplines.join(' · ')}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
