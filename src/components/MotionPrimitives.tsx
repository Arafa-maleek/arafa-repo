import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { Moon, Sun } from 'lucide-react';

export const VELOTICS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 32,
  mass: 0.75,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: VELOTICS_EASE,
    },
  },
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-emerald-700 dark:bg-emerald-400 pointer-events-none"
    />
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  mode?: 'mount' | 'view';
  className?: string;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.72,
  mode = 'mount',
  className = '',
}: MaskedRevealProps) {
  if (mode === 'view') {
    return (
      <div className={`overflow-hidden pb-1 -mb-1 ${className}`}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration, delay, ease: VELOTICS_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden pb-1 -mb-1 ${className}`}>
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration, delay, ease: VELOTICS_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.24,
  className = '',
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.45 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    const maxOffset = 8;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX * strength)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY * strength)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export type ThemeMode = 'dark' | 'light';

interface ThemeSwitchProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeSwitch({ theme, onToggle }: ThemeSwitchProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!isDark}
      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#111114] text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-emerald-700/60 dark:hover:border-emerald-500/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-400"
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>Light theme</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>Dark theme</span>
        </>
      )}
    </button>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#0d1412] to-zinc-950 text-zinc-200 p-8 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-emerald-400/80"
        >
          <rect
            x="6"
            y="6"
            width="36"
            height="36"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M14 24H34M24 14V34"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-base font-semibold tracking-tight text-zinc-100">
          {fallbackTitle}
        </span>
        {fallbackSubtitle ? (
          <span className="mt-1 font-mono text-xs text-zinc-400">
            {fallbackSubtitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
