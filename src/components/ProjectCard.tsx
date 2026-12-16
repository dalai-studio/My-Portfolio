import { ArrowUpRight, Code2 } from 'lucide-react';
import type { projects } from '@/data/content';

type Project = (typeof projects)[number];

type Props = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: Props) {
  const tilt = index % 2 === 0 ? -3.5 : 3.5;
  const offset = index % 2 === 0 ? 'md:ml-0 md:mr-auto' : 'md:ml-auto md:mr-0';

  return (
    <article
      data-project-card
      className={`group relative w-full max-w-[720px] ${offset}`}
      style={{ ['--tilt' as string]: `${tilt}deg` }}
    >
      <div
        className="relative overflow-hidden rounded-[28px] p-6 shadow-[var(--shadow-pop)] transition-transform duration-500 ease-[var(--ease-ui)] will-change-transform md:p-8"
        style={{
          backgroundColor: project.accent,
          transform: `rotate(var(--tilt))`,
        }}
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="label-meta mb-2 text-black/55">{project.role}</p>
            <h3 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.04em] text-[#171717]">
              {project.title}
            </h3>
          </div>
          <span className="rounded-full bg-black/10 px-3 py-1 text-[12px] font-semibold text-black/70">
            0{index + 1}
          </span>
        </div>

        <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[20px] bg-white/30">
          <div
            aria-hidden
            className="absolute -right-8 top-8 h-[70%] w-[55%] rounded-[18px] bg-white/55 shadow-[var(--shadow-panel)]"
            style={{ transform: 'rotate(6deg)' }}
          />
          <div
            aria-hidden
            className="absolute right-6 top-14 h-[58%] w-[48%] rounded-[16px] bg-[#171717]/[0.08] backdrop-blur-[1px]"
            style={{ transform: 'rotate(-3deg)' }}
          />
          <div className="relative z-[1] flex h-full flex-col justify-between p-5 md:p-7">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/70 px-3 py-1 text-[12px] font-semibold text-black/75"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="max-w-[34ch] text-[clamp(1rem,1.5vw,1.2rem)] font-medium leading-snug text-[#171717]/opacity-90">
              {project.description}
            </p>
          </div>
        </div>

        <ul className="mb-6 flex flex-wrap gap-2">
          {project.outcomes.map((item) => (
            <li
              key={item}
              className="rounded-[10px] bg-black/10 px-3 py-1.5 text-[12.5px] font-semibold text-[#171717]"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171717] px-5 text-[13px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              Live project <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="inline-flex h-11 items-center rounded-full bg-black/10 px-5 text-[13px] font-semibold text-black/60">
              Private / in-market
            </span>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white/50 px-5 text-[13px] font-semibold text-[#171717] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Code2 size={15} /> GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
