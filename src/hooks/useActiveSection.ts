import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { storyChapters } from '@/data/chapters';

gsap.registerPlugin(ScrollTrigger);

export function useActiveSection(mapChapterId?: string | null) {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const homeTrigger = ScrollTrigger.create({
      trigger: '#home',
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveId('home'),
      onEnterBack: () => setActiveId('home'),
    });

    const mobile = window.matchMedia('(max-width: 900px)');

    const mobileTriggers = storyChapters.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `[data-overlay="${id}"]`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          if (mobile.matches) setActiveId(id);
        },
        onEnterBack: () => {
          if (mobile.matches) setActiveId(id);
        },
      })
    );

    return () => {
      homeTrigger.kill();
      mobileTriggers.forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    if (mapChapterId && !window.matchMedia('(max-width: 900px)').matches) {
      setActiveId(mapChapterId);
    }
  }, [mapChapterId]);

  return activeId;
}
