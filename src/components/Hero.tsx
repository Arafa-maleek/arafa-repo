import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { DOMAIN_RIBBON_ITEMS, PROFILE } from '../data/portfolio';
import {
  Magnetic,
  MaskedReveal,
  ResilientImage,
  ThemeSwitch,
  VELOTICS_EASE,
  type ThemeMode,
} from './MotionPrimitives';

interface HeroProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (targetId: string) => void;
}

export function Hero({ theme, onToggleTheme, onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['-2%', '10%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.09]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const handleScrollLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    onNavigate(targetId);
  };

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-x-clip bg-zinc-50 dark:bg-[#09090B]"
    >
      {/* Full-bleed blended editorial portrait stage */}
      <div className="relative min-h-[100svh] md:min-h-[680px] lg:min-h-[88svh] xl:min-h-[820px] flex flex-col overflow-hidden">
        {/* Bounded wide canvas so portrait composition holds cleanly on ultra-wide screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto overflow-hidden"
        >
          {/* Floating ambient emerald atmosphere layered softly behind subject */}
          <motion.div
            style={{ y: glowY }}
            animate={{ opacity: [0.42, 0.72, 0.42], scale: [1, 1.04, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[10%] left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[8%] w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[600px] lg:h-[600px] rounded-full bg-emerald-600/18 dark:bg-emerald-500/20 blur-3xl z-10 mix-blend-soft-light"
          />

          {/* Seamless parallax portrait positioned behind the typography while preserving clear facial framing */}
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, ease: VELOTICS_EASE }}
            className="absolute inset-x-0 top-12 sm:top-8 h-[76%] sm:h-[80%] md:inset-y-0 md:h-full md:left-[18%] lg:left-[26%] xl:left-[30%] md:right-0"
          >
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              className="absolute -inset-y-8 inset-x-0 will-change-transform"
            >
              <ResilientImage
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                fallbackTitle={PROFILE.name}
                fallbackSubtitle="Backend & AI Systems Engineer"
                className="w-full h-full object-cover object-[52%_14%] sm:object-[52%_13%] md:object-[54%_14%] lg:object-[52%_15%] transition-[filter] duration-500 brightness-[1.01] contrast-[1.03] saturate-[0.88] dark:brightness-[0.72] dark:contrast-[1.12] dark:saturate-[0.84]"
              />
            </motion.div>

            {/* Dark-mode obsidian tonal glaze so warm grey backdrop harmonizes seamlessly with #09090B */}
            <div className="hidden dark:block absolute inset-0 bg-gradient-to-tr from-[#09090B] via-[#09090B]/35 to-emerald-950/20" />
            {/* Light-mode alabaster tonal veil harmonizing backdrop with #FAFAFA */}
            <div className="dark:hidden absolute inset-0 bg-gradient-to-tr from-zinc-50 via-zinc-50/32 to-zinc-100/18" />

            {/* Desktop & tablet horizontal left feather dissolving portrait behind name and body copy */}
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-zinc-50 via-zinc-50/78 via-[28%] to-transparent to-[68%] dark:from-[#09090B] dark:via-[#09090B]/80 dark:via-[28%] dark:to-transparent dark:to-[70%]" />

            {/* Far-right soft feather for clean seamless edge on wide/ultra-wide viewports */}
            <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-zinc-50 via-zinc-50/30 via-[10%] to-transparent to-[28%] dark:from-[#09090B] dark:via-[#09090B]/40 dark:via-[10%] dark:to-transparent dark:to-[28%]" />
          </motion.div>

          {/* Subtle top vignette protecting sticky header and hero utility controls */}
          <div className="absolute inset-x-0 top-0 h-36 sm:h-40 bg-gradient-to-b from-zinc-50/92 via-zinc-50/48 to-transparent dark:from-[#09090B]/92 dark:via-[#09090B]/50 dark:to-transparent" />

          {/* Generous bottom vignette melting portrait seamlessly into the overlapping typography and page floor */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] sm:h-[58%] md:h-[54%] lg:h-[52%] bg-gradient-to-t from-zinc-50 via-zinc-50/92 via-[38%] to-transparent dark:from-[#09090B] dark:via-[#09090B]/92 dark:via-[36%] dark:to-transparent" />
        </div>

        {/* Accessible screen-reader announcement for the background editorial portrait */}
        <span className="sr-only">{PROFILE.portraitAlt}</span>

        {/* Foreground editorial typography & controls */}
        <div className="relative z-20 flex-1 w-full max-w-6xl mx-auto px-6 sm:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16 lg:pb-20 flex flex-col justify-between gap-10">
          {/* Top utility strip keeping header clean while exposing high-contrast theme switch immediately */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: VELOTICS_EASE }}
            className="flex items-center justify-between gap-4"
          >
            <p className="font-mono text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 truncate">
              {PROFILE.eyebrow}
            </p>
            <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
          </motion.div>

          {/* Editorial copy positioned so the display name sweeps organically across the blended portrait */}
          <div className="pt-[31svh] sm:pt-[37svh] md:pt-20 lg:pt-24 space-y-6 sm:space-y-7">
            <h1 className="font-display font-medium tracking-[-0.032em] leading-[0.94] text-[clamp(2.55rem,8.8vw,6.25rem)] text-zinc-950 dark:text-zinc-50 max-w-4xl drop-shadow-[0_2px_18px_rgba(250,250,250,0.88)] dark:drop-shadow-[0_8px_32px_rgba(9,9,11,0.72)]">
              <MaskedReveal delay={0.06} className="pb-2 -mb-2 pr-2 -mr-2">
                <span className="block">Muhammad</span>
              </MaskedReveal>
              <MaskedReveal delay={0.16} className="pb-3 -mb-3 pr-4 -mr-4">
                <span className="block">
                  Muhammad{' '}
                  <em className="italic font-normal text-emerald-900 dark:text-emerald-300">
                    Arafa
                  </em>
                </span>
              </MaskedReveal>
            </h1>

            <div className="max-w-xl space-y-4">
              <MaskedReveal delay={0.26} className="pb-1.5 -mb-1.5">
                <p className="text-base sm:text-lg lg:text-[1.1875rem] font-medium leading-snug text-emerald-800 dark:text-emerald-400">
                  {PROFILE.headline}
                </p>
              </MaskedReveal>

              <MaskedReveal delay={0.35} className="pb-1.5 -mb-1.5">
                <p className="text-[15px] sm:text-base lg:text-[1.0625rem] leading-[1.7] text-zinc-800 dark:text-zinc-300 max-w-[56ch]">
                  {PROFILE.bio}
                </p>
              </MaskedReveal>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: VELOTICS_EASE }}
              className="pt-2 flex flex-col gap-8"
            >
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <Magnetic>
                  <a
                    href="#projects"
                    onClick={(e) => handleScrollLink(e, 'projects')}
                    className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 sm:px-7 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-zinc-950 text-sm sm:text-[15px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <a
                    href="#contact"
                    onClick={(e) => handleScrollLink(e, 'contact')}
                    className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 sm:px-7 py-3 rounded-xl border border-zinc-400/80 dark:border-zinc-700 text-zinc-950 dark:text-zinc-100 bg-zinc-50/70 dark:bg-[#09090B]/55 backdrop-blur-sm hover:border-zinc-950 dark:hover:border-zinc-300 hover:bg-zinc-900/[0.05] dark:hover:bg-white/[0.06] text-sm sm:text-[15px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-600 dark:text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:group-hover:text-zinc-100"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>

              {/* Clean unboxed footer line spanning base of hero stage */}
              <div className="pt-5 border-t border-zinc-300/80 dark:border-zinc-800/90 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs text-zinc-700 dark:text-zinc-400 tabular-nums">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span>04 Featured Systems</span>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span>03 Core Disciplines</span>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span>Python &amp; Applied AI Focus</span>
                </div>
                <span className="hidden sm:inline text-zinc-600 dark:text-zinc-400">
                  {PROFILE.portraitCaption}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle kinetic domain ribbon acting as an editorial divider */}
      <div
        aria-hidden="true"
        className="border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-[#0D0D10] py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-kinetic-marquee">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-8 pr-8 font-mono text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 whitespace-nowrap"
            >
              {DOMAIN_RIBBON_ITEMS.map((label) => (
                <span key={`${loopIndex}-${label}`} className="inline-flex items-center gap-8">
                  <span>{label}</span>
                  <span className="text-emerald-700 dark:text-emerald-500">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
