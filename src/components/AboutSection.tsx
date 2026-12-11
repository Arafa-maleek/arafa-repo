import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/portfolio';
import {
  MaskedReveal,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  VELOTICS_EASE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 lg:py-32 bg-zinc-50 dark:bg-[#09090B]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-12 lg:gap-16 items-start">
          {/* Left Column (60% desktop): Tag, heading, and concise narrative */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-6"
          >
            <motion.p
              variants={STAGGER_ITEM}
              className="font-mono text-xs sm:text-[13px] tracking-[0.06em] text-emerald-800 dark:text-emerald-400 tabular-nums"
            >
              {ABOUT_CONTENT.tag}
            </motion.p>

            <MaskedReveal mode="view" delay={0.05} className="pb-2 -mb-2">
              <h2
                id="about-heading"
                className="font-display font-medium tracking-[-0.028em] leading-[1.08] text-3xl sm:text-4xl lg:text-[2.75rem] text-zinc-950 dark:text-zinc-50"
              >
                {ABOUT_CONTENT.heading}
              </h2>
            </MaskedReveal>

            <div className="space-y-5 pt-2 max-w-[62ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  variants={STAGGER_ITEM}
                  className="text-base sm:text-[1.0625rem] leading-[1.75] text-zinc-700 dark:text-zinc-300"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Right Column (40% desktop): Quiet hairline-ruled profile summary */}
          <motion.dl
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:pt-8 border-y border-zinc-200 dark:border-zinc-800/90 divide-y divide-zinc-200 dark:divide-zinc-800/90"
          >
            {ABOUT_CONTENT.facts.map((fact, idx) => (
              <motion.div
                key={fact.label}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: VELOTICS_EASE,
                    },
                  },
                }}
                className="py-5 first:pt-5 last:pb-5 flex flex-col gap-1"
              >
                <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {fact.label}
                </dt>
                <dd className="font-display text-lg sm:text-[1.2rem] font-medium tracking-tight text-zinc-950 dark:text-zinc-100">
                  {fact.value}
                </dd>
                <dd className="font-mono text-xs text-emerald-800 dark:text-emerald-400/90 mt-0.5">
                  {fact.detail}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
