import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sectionThemes } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export function useSectionTheme(targetRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const entries = Object.entries(sectionThemes);

    const triggers = entries.map(([id, theme]) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => applyTheme(target, theme, reduceMotion),
        onEnterBack: () => applyTheme(target, theme, reduceMotion),
      })
    );

    applyTheme(target, sectionThemes.home, true);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [targetRef]);
}

function applyTheme(
  el: HTMLElement,
  theme: { bg: string; fg: string; muted: string },
  instant: boolean
) {
  el.style.setProperty('--muted', theme.muted);
  el.dataset.themeBg = theme.bg;
  const sectionId =
    Object.entries(sectionThemes).find(([, value]) => value.bg === theme.bg)?.[0] ?? 'home';
  el.dataset.theme = sectionId;

  if (instant) {
    gsap.set(el, {
      backgroundColor: theme.bg,
      color: theme.fg,
    });
    return;
  }

  gsap.to(el, {
    backgroundColor: theme.bg,
    color: theme.fg,
    duration: 0.65,
    ease: 'power2.out',
    overwrite: 'auto',
  });
}
