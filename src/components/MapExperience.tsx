import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hubNode, storyChapters } from '@/data/chapters';
import { scrollToId } from '@/lib/scroll';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  panels: Record<string, ReactNode>;
  onChapterChange?: (id: string) => void;
};

const CHAPTER_VH = 200;

export function MapExperience({ panels, onChapterChange }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    if (!root || !viewport) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileQuery = window.matchMedia('(max-width: 900px)');
    let ctx: gsap.Context | null = null;

    const applyMobile = () => {
      ScrollTrigger.getById('map-story')?.kill();
      ctx?.revert();
      ctx = null;
      gsap.set(viewport.querySelectorAll('[data-overlay]'), { clearProps: 'all', opacity: 1, pointerEvents: 'auto' });
      gsap.set(viewport.querySelector('[data-map-stage]'), { opacity: 0, pointerEvents: 'none' });
      gsap.set(viewport.querySelectorAll('[data-emerge]'), { opacity: 0 });
      gsap.set(viewport, { clearProps: 'position,top,left,width,height,maxWidth,maxHeight,margin,padding,boxSizing,transform' });
    };

    const setupDesktop = () => {
      ScrollTrigger.getById('map-story')?.kill();
      ctx?.revert();

      const activeChapters = storyChapters.filter((ch) => ch.id !== 'home');
      const mapStage = viewport.querySelector<HTMLElement>('[data-map-stage]');
      const overlays = activeChapters.map((ch) =>
        viewport.querySelector<HTMLElement>(`[data-overlay="${ch.id}"]`)
      );
      const emergeNodes = activeChapters.map((ch) =>
        viewport.querySelector<HTMLElement>(`[data-emerge="${ch.id}"]`)
      );
      const mapNodes = activeChapters.map((ch) =>
        viewport.querySelector<HTMLElement>(`[data-map-node="${ch.id}"]`)
      );

      gsap.set(overlays, { opacity: 0, pointerEvents: 'none' });
      gsap.set(emergeNodes, {
        opacity: 0,
        scale: 0.45,
        xPercent: -50,
        yPercent: -50,
      });
      gsap.set(mapStage, { opacity: 1, scale: 1, pointerEvents: 'auto' });
      gsap.set(mapNodes, { opacity: 1, scale: 1 });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            id: 'map-story',
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.55,
            pin: viewport,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                activeChapters.length - 1,
                Math.floor(self.progress * activeChapters.length)
              );
              onChapterChange?.(activeChapters[idx]?.id ?? 'about');
            },
          },
        });

        activeChapters.forEach((chapter, index) => {
          const overlay = overlays[index];
          const emerge = emergeNodes[index];
          const mapNode = mapNodes[index];
          if (!overlay || !emerge || !mapNode || !mapStage) return;

          const pos = chapter.position;

          tl.to(mapStage, { opacity: 1, scale: 1, duration: 0.35 }, index === 0 ? 0 : '>');
          tl.to(mapNode, { scale: 1.18, duration: 0.3 }, '<+=0.05');

          tl.set(emerge, {
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            backgroundColor: chapter.color,
            color: chapter.textColor,
            opacity: 0,
            scale: 0.5,
          });
          tl.to(
            emerge,
            {
              opacity: 1,
              scale: 1.15,
              left: '56%',
              top: '46%',
              duration: 0.55,
              ease: 'power2.out',
            },
            '>-0.05'
          );
          tl.to(mapNode, { opacity: 0.25, scale: 0.92, duration: 0.35 }, '<');

          tl.to(
            emerge,
            {
              scale: 42,
              left: '50%',
              top: '50%',
              duration: 0.85,
              ease: 'power2.inOut',
            },
            '>-0.05'
          );
          tl.to(
            mapStage,
            { opacity: 0, scale: 0.94, duration: 0.4, ease: 'power1.in' },
            '<+=0.25'
          );

          tl.to(
            overlay,
            {
              opacity: 1,
              pointerEvents: 'auto',
              duration: 0.4,
            },
            '>-0.2'
          );
          tl.to(emerge, { opacity: 0, duration: 0.25 }, '<+=0.05');

          tl.to({}, { duration: 1.05 });

          if (index < storyChapters.length - 1) {
            tl.to(overlay, { opacity: 0, pointerEvents: 'none', duration: 0.4 });
            tl.set(mapNode, { opacity: 1, scale: 1 });
            tl.set(emerge, { scale: 0.5, opacity: 0 });
            tl.to(mapStage, { opacity: 1, scale: 1, duration: 0.35 });
          }
        });
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const syncMode = () => {
      if (reduceMotion || mobileQuery.matches) applyMobile();
      else setupDesktop();
    };

    syncMode();
    mobileQuery.addEventListener('change', syncMode);

    return () => {
      mobileQuery.removeEventListener('change', syncMode);
      ScrollTrigger.getById('map-story')?.kill();
      ctx?.revert();
    };
  }, [onChapterChange]);

  return (
    <div ref={rootRef} className="map-experience relative">
      <div
        ref={viewportRef}
        className="map-viewport relative z-10 h-[100dvh] w-full overflow-hidden md:h-screen"
      >
        <div className="canvas-grid pointer-events-none absolute inset-0" aria-hidden />

        <div
          data-map-stage
          className="absolute inset-3 z-[5] origin-center scale-[0.82] overflow-hidden bg-transparent md:inset-5 md:left-[300px]"
        >
          <div className="canvas-grid-soft pointer-events-none absolute inset-0 z-0" aria-hidden />

          <svg
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {storyChapters.map((ch) => (
              <line
                key={ch.id}
                x1={hubNode.position.x}
                y1={hubNode.position.y}
                x2={ch.position.x}
                y2={ch.position.y}
                stroke="#b8bcc6"
                strokeWidth="0.45"
                strokeDasharray="1.4 1.1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <button
            type="button"
            data-map-node={hubNode.id}
            onClick={() => scrollToId('home')}
            className="absolute z-[3] -translate-x-1/2 -translate-y-1/2 rounded-full px-6 py-3 text-[15px] font-bold text-white shadow-[var(--shadow-panel)] ring-2 ring-white/80"
            style={{
              left: `${hubNode.position.x}%`,
              top: `${hubNode.position.y}%`,
              backgroundColor: hubNode.color,
            }}
          >
            {hubNode.nodeLabel}
          </button>

          {storyChapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              data-map-node={ch.id}
              onClick={() => scrollToId(ch.id)}
              className="absolute z-[3] -translate-x-1/2 -translate-y-1/2 rounded-full px-5 py-2.5 text-[14px] font-bold shadow-[var(--shadow-panel)] ring-2 ring-black/5 transition-transform hover:scale-105"
              style={{
                left: `${ch.position.x}%`,
                top: `${ch.position.y}%`,
                backgroundColor: ch.color,
                color: ch.textColor,
              }}
            >
              {ch.nodeLabel}
            </button>
          ))}
        </div>

        {storyChapters
          .filter((ch) => ch.id !== 'home')
          .map((ch) => (
          <div
            key={`emerge-${ch.id}`}
            data-emerge={ch.id}
            className="pointer-events-none absolute z-20 whitespace-nowrap rounded-full px-7 py-3.5 text-[16px] font-bold shadow-[var(--shadow-pop)] ring-2 ring-white/40"
            style={{ backgroundColor: ch.color, color: ch.textColor }}
          >
            {ch.nodeLabel}
          </div>
        ))}

        {storyChapters
          .filter((ch) => ch.id !== 'home')
          .map((ch) => (
          <div
            key={`overlay-${ch.id}`}
            id={ch.id}
            data-overlay={ch.id}
            className="absolute inset-0 z-30 overflow-y-auto overscroll-contain"
            style={{ backgroundColor: ch.color, color: ch.textColor }}
          >
            {panels[ch.id]}
          </div>
        ))}
      </div>

      <div
        className="map-scroll-track relative"
        style={{ height: `${storyChapters.length * CHAPTER_VH}vh` }}
      >
        {storyChapters
          .filter((ch) => ch.id !== 'home')
          .map((ch) => (
          <div
            key={ch.id}
            className="map-anchor"
            style={{ height: `${CHAPTER_VH}vh` }}
            data-chapter-anchor={ch.id}
          />
        ))}
      </div>
    </div>
  );
}
