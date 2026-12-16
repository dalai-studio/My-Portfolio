import { useCallback, useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingNavigation } from '@/components/FloatingNavigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { SkillsSection } from '@/components/SkillsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { MapExperience } from '@/components/MapExperience';
import { useLenis } from '@/hooks/useLenis';
import { useActiveSection } from '@/hooks/useActiveSection';
import { sectionThemes } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLenis(true);
  const [mapChapterId, setMapChapterId] = useState<string | null>(null);
  const activeId = useActiveSection(mapChapterId);

  const onChapterChange = useCallback((id: string) => {
    setMapChapterId(id);
  }, []);

  const panels = useMemo(
    () => ({
      about: <AboutSection />,
      work: <ProjectShowcase />,
      skills: <SkillsSection />,
      experience: <ExperienceSection />,
      contact: <ContactSection />,
    }),
    []
  );

  const theme = sectionThemes[activeId] ?? sectionThemes.home;

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener('load', refresh);
    window.addEventListener('resize', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', refresh);
    };
  }, []);

  return (
    <div
      className="group/theme min-h-[100dvh]"
      style={{
        backgroundColor: activeId === 'home' ? '#F3F4F6' : theme.bg,
        color: theme.fg,
        ['--muted' as string]: theme.muted,
        transition: 'background-color 0.45s var(--ease-ui), color 0.45s var(--ease-ui)',
      }}
      data-theme={activeId}
    >
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <FloatingNavigation activeId={activeId} />

      <main id="main-content">
        <div className="canvas-grid">
          <HeroSection />
        </div>
        <MapExperience panels={panels} onChapterChange={onChapterChange} />
      </main>

      <Footer />
    </div>
  );
}
