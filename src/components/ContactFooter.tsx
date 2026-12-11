import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import {
  Magnetic,
  MaskedReveal,
  ThemeSwitch,
  VELOTICS_EASE,
  VIEWPORT_ONCE,
  type ThemeMode,
} from './MotionPrimitives';

type CopyState = 'idle' | 'copied' | 'error';

interface ContactFooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (targetId: string) => void;
}

export function ContactFooter({
  theme,
  onToggleTheme,
  onNavigate,
}: ContactFooterProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2400);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopyState('copied');
        scheduleReset();
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.className = 'fixed -left-[9999px] opacity-0';
        document.body.appendChild(textarea);
        textarea.select();
        const succeeded = document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopyState(succeeded ? 'copied' : 'error');
      } catch {
        setCopyState('error');
      }
      scheduleReset();
    }
  };

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    onNavigate(targetId);
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 lg:py-32 border-t border-zinc-200/90 dark:border-zinc-800/80"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, ease: VELOTICS_EASE }}
                className="font-mono text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400 tabular-nums"
              >
                05. Contact
              </motion.p>

              <MaskedReveal mode="view">
                <h2 className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-3xl sm:text-5xl text-zinc-950 dark:text-zinc-50">
                  Let&apos;s build resilient software together.
                </h2>
              </MaskedReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.1, ease: VELOTICS_EASE }}
                className="text-base leading-[1.7] text-zinc-700 dark:text-zinc-400 max-w-xl"
              >
                Open to backend engineering roles, applied AI collaborations, offline-first research prototypes, and Python mentorship opportunities.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.6, delay: 0.14, ease: VELOTICS_EASE }}
                className="pt-2 pb-7 border-b border-zinc-200 dark:border-zinc-800 space-y-4"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    Direct Contact
                  </p>
                  <p className="font-mono text-lg sm:text-2xl font-medium tracking-tight text-zinc-950 dark:text-zinc-100 tabular-nums select-all">
                    {PROFILE.phone}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-zinc-950 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:border-zinc-900 dark:hover:border-zinc-300 hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.04] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                  >
                    <Phone className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" aria-hidden="true" />
                    <span>Call {PROFILE.phone}</span>
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.6, delay: 0.2, ease: VELOTICS_EASE }}
                className="pt-1 space-y-4"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    Email
                  </p>
                  <p className="font-mono text-lg sm:text-2xl font-medium tracking-tight text-zinc-950 dark:text-zinc-100 select-all break-all">
                    {PROFILE.email}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className={`inline-flex items-center justify-center min-w-[164px] min-h-[46px] px-6 py-3 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400 ${
                        copyState === 'copied'
                          ? 'bg-emerald-800 text-white dark:bg-emerald-400 dark:text-zinc-950'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-zinc-950'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copyState === 'copied' ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: VELOTICS_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Copied!</span>
                          </motion.span>
                        ) : copyState === 'error' ? (
                          <motion.span
                            key="error"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: VELOTICS_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Copy manually</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: VELOTICS_EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Copy email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </Magnetic>

                  <Magnetic strength={0.18}>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:border-zinc-900 dark:hover:border-zinc-300 hover:bg-zinc-900/[0.04] dark:hover:bg-white/[0.04] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
                    >
                      <Mail className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </Magnetic>
                </div>
              </motion.div>
            </div>

            {/* Direct Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.18, ease: VELOTICS_EASE }}
              className="lg:col-span-5 lg:pt-10"
            >
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 pb-4">
                Elsewhere
              </p>
              <ul className="border-y border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800">
                {PROFILE.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400 rounded-sm"
                    >
                      <div className="min-w-0">
                        <span className="block font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                          {social.label}
                        </span>
                        <span className="block font-mono text-xs text-zinc-600 dark:text-zinc-400 truncate mt-0.5">
                          {social.handle}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-5 h-5 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#09090B]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 tabular-nums">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchor(e, item.id)}
                className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
            <a
              href="#overview"
              onClick={(e) => handleAnchor(e, 'overview')}
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-700 dark:text-zinc-300 hover:border-emerald-700/60 dark:hover:border-emerald-500/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
