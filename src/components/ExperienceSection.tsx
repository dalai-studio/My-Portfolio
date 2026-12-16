import { experience } from '@/data/content';

export function ExperienceSection() {
  return (
    <div className="min-h-full px-6 py-20 md:pl-[320px] md:pr-16 md:py-24">
      <div className="mx-auto w-full max-w-[980px]">
        <p className="label-meta mb-5 opacity-70">Journey</p>
        <h2 className="display-section mb-14 max-w-[12ch] text-balance">
          A career written in revenue.
        </h2>

        <ol className="relative space-y-0">
          {experience.map((item) => (
            <li
              key={`${item.org}-${item.year}`}
              className="relative grid gap-3 border-t border-black/15 py-8 md:grid-cols-[180px_1fr] md:gap-10"
            >
              <p className="label-meta pt-1 opacity-60">{item.year}</p>
              <div>
                <h3 className="text-[clamp(1.35rem,2.4vw,1.85rem)] font-bold tracking-[-0.03em]">
                  {item.role}
                </h3>
                <p className="mt-1 text-[15px] font-semibold opacity-75">{item.org}</p>
                <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed opacity-80">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
