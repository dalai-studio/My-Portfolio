import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/content';

const TYPED_HEADLINE = 'I build AI ventures that turn ambition into revenue.';

const STORY_POINTS = [
  <>
    Founder of 4th Orbit — four AI-native businesses spanning products, voice agents, campus hiring and recruitment.
  </>,
  <>
    22 years scaling P&amp;L, GTM and enterprise growth across{' '}
    <span className="font-bold text-[#451A03]">Flipkart Group</span>,{' '}
    <span className="font-bold text-[#0F172A]">WareIQ</span>,{' '}
    <span className="font-bold text-[#7F1D1D]">IndiaMART</span> and{' '}
    <span className="font-bold text-[#1E3A8A]">Jio</span>.
  </>,
];

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [typedText, setTypedText] = useState('');
  const [step, setStep] = useState(0);
  const [morph, setMorph] = useState(0); // 0 = full orange, 1 = zoomed-out pill

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setTypedText(TYPED_HEADLINE);
      setIsDone(true);
      setStep(STORY_POINTS.length);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(TYPED_HEADLINE.slice(0, index));
      if (index >= TYPED_HEADLINE.length) {
        window.clearInterval(timer);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      if (progress >= 0.50) setStep(2);
      else if (progress >= 0.20) setStep(1);
      else setStep(0);

      // Zoom-out morph from full orange canvas -> rounded pill (0.70 -> 1.0)
      const m = Math.min(1, Math.max(0, (progress - 0.70) / 0.30));
      setMorph(m);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scale = 1 - morph * 0.72;
  const radius = morph < 0.5 ? morph * 80 : 40 + (morph - 0.5) * 900;

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative min-h-[280dvh] bg-[#F3F4F6]"
      style={{
        backgroundImage: 'radial-gradient(#dadde1 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="sticky top-0 flex h-[100dvh] items-center justify-center overflow-hidden">
        {/* Morphing Orange Canvas -> Pill (fades out as MapExperience takes over) */}
        <div
          className="relative flex h-full w-full items-start overflow-hidden bg-[#EC963E] px-6 pb-10 pt-24 text-white transition-[border-radius,opacity] duration-150 md:pl-[320px] md:pr-12 md:pt-16"
          style={{
            transform: `perspective(1200px) rotateX(${morph * 5}deg) scale(${scale})`,
            borderRadius: `${radius}px`,
            transformOrigin: 'center center',
            opacity: morph > 0.75 ? Math.max(0, 1 - (morph - 0.75) * 4) : 1,
          }}
        >
          {/* Full-screen story text (fades out as it shrinks into pill) */}
          <div
            className="mx-auto w-full max-w-[780px] transition-opacity duration-200"
            style={{ opacity: Math.max(0, 1 - morph * 2.2) }}
          >
            <p className="label-meta mb-3 text-white/80">
              {profile.label}
            </p>

            <h1
              className={`mb-6 max-w-[16ch] text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.03em] transition-colors duration-500 ${
                step > 0 ? 'text-white/55' : 'text-white'
              }`}
            >
              {typedText}
            </h1>

            <div className="space-y-5">
              {STORY_POINTS.map((point, idx) => {
                const visible = step >= idx + 1;
                return (
                  <p
                    key={idx}
                    className={`max-w-[44ch] text-[clamp(1.05rem,1.6vw,1.35rem)] font-bold leading-[1.35] tracking-[-0.01em] text-white transition-all duration-500 ${
                      visible
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-6 opacity-0'
                    }`}
                  >
                    {point}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Pill label (fades in when zoomed out) */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200"
            style={{ opacity: Math.max(0, (morph - 0.35) * 1.6) }}
          >
            <span className="text-[clamp(1.6rem,3vw,2.6rem)] font-bold tracking-[-0.02em] text-white">
              Who is Biswanath?
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
