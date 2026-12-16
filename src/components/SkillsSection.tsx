import { education, skillGroups } from '@/data/content';

export function SkillsSection() {
  return (
    <div className="min-h-full px-6 py-20 md:pl-[320px] md:pr-16 md:py-24">
      <div className="mx-auto w-full max-w-[980px]">
        <p className="label-meta mb-5 opacity-70">Capabilities</p>
        <h2 className="display-section mb-12 max-w-[14ch] text-balance">
          Skills shaped by markets, not courses alone.
        </h2>

        <div className="mb-14 grid gap-8 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <p className="label-meta mb-4 opacity-55">{group.category}</p>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-full border border-black/10 bg-white/50 px-4 py-2 text-[14px] font-semibold tracking-[-0.01em] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((ed) => (
            <div
              key={ed.school}
              className="rounded-[20px] border border-black/10 bg-white/45 px-6 py-5"
            >
              <p className="text-[1.35rem] font-bold tracking-[-0.03em]">{ed.school}</p>
              <p className="mt-1 text-[14px] opacity-70">{ed.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
