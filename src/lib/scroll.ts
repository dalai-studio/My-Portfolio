import type Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { storyChapters } from '@/data/chapters';

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function scrollToId(id: string) {
  if (id === 'home') {
    const home = document.getElementById('home');
    if (lenisInstance && home) {
      lenisInstance.scrollTo(home, { offset: 0, duration: 1.15 });
      return;
    }
    home?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const story = ScrollTrigger.getById('map-story');
  const chapterIndex = storyChapters.findIndex((ch) => ch.id === id);

  if (story && chapterIndex >= 0) {
    // Land in the "show content" portion of each chapter beat
    const progress = (chapterIndex + 0.62) / storyChapters.length;
    const target = story.start + (story.end - story.start) * progress;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { duration: 1.2 });
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: 0, duration: 1.15 });
    return;
  }

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
