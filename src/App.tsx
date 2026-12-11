import { useCallback, useEffect, useMemo, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'motion/react';
import {
  NAV_ITEMS,
  PROJECTS,
  type ProjectCategoryId,
  type ProjectItem,
  type SectionId,
} from './data/portfolio';
import { ScrollProgressBar, type ThemeMode } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ApproachSection } from './components/ApproachSection';
import { ContactFooter } from './components/ContactFooter';

const THEME_STORAGE_KEY = 'arafa-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light'
      ? 'light'
      : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [projectFilter, setProjectFilter] = useState<ProjectCategoryId>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }, [theme]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      if (window.scrollY < 96) {
        setActiveSection('overview');
        return;
      }

      const readingLine = window.scrollY + window.innerHeight * 0.34;
      let current: SectionId = 'overview';

      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= readingLine) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const visibleProjects = useMemo(
    () =>
      projectFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === projectFilter),
    [projectFilter],
  );

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return visibleProjects.findIndex((project) => project.id === selectedProjectId);
  }, [selectedProjectId, visibleProjects]);

  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? visibleProjects[selectedIndex] : null;

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const element = document.getElementById(targetId);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (NAV_ITEMS.some((item) => item.id === targetId)) {
      setActiveSection(targetId as SectionId);
    }
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProjectId(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleStepModal = useCallback(
    (direction: -1 | 1) => {
      if (visibleProjects.length < 2 || selectedIndex < 0) return;
      const nextIndex =
        (selectedIndex + direction + visibleProjects.length) %
        visibleProjects.length;
      setSelectedProjectId(visibleProjects[nextIndex].id);
    },
    [selectedIndex, visibleProjects],
  );

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-300">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-700 focus:text-white focus:text-sm focus:font-medium"
          >
            Skip to content
          </a>

          <ScrollProgressBar />
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          <main id="main-content">
            <Hero
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onNavigate={handleNavigate}
            />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection
              theme={theme}
              activeFilter={projectFilter}
              onFilterChange={setProjectFilter}
              onSelectProject={handleSelectProject}
            />
            <ApproachSection />
          </main>

          <ContactFooter
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onNavigate={handleNavigate}
          />

          <ProjectModal
            project={selectedProject}
            totalCount={visibleProjects.length}
            currentIndex={selectedIndex}
            onClose={handleCloseModal}
            onStep={handleStepModal}
          />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
