import { aboutStatements, profile } from '@/data/content';

export function AboutSection() {
  return (
    <div className="min-h-full px-6 py-20 md:pl-[320px] md:pr-16 md:py-24">
      <div className="mx-auto w-full max-w-[980px]">
        <p className="label-meta mb-5 opacity-70">Introduction</p>
        <h2 className="display-section mb-6 max-w-[14ch] text-balance">
          Hi, I&apos;m {profile.name.split(' ')[0]}. I build AI businesses for real markets.
        </h2>
        <p className="body-lead mb-14 max-w-[46ch] opacity-80">
          Not a biography card — a working philosophy. Short statements about how I think, build
          and scale.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {aboutStatements.map((item) => (
            <article key={item.label} className="rounded-[22px] bg-black/[0.05] p-6 md:p-8">
              <p className="label-meta mb-3 opacity-60">{item.label}</p>
              <p className="text-[clamp(1.05rem,1.8vw,1.35rem)] font-semibold leading-snug tracking-[-0.02em]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
