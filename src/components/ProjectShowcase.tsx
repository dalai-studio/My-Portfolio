import { projects } from '@/data/content';
import { ProjectCard } from './ProjectCard';

export function ProjectShowcase() {
  return (
    <div className="min-h-full px-6 py-20 md:pl-[320px] md:pr-16 md:py-24">
      <div className="mx-auto w-full max-w-[980px]">
        <p className="label-meta mb-5 opacity-70">Selected work</p>
        <h2 className="display-section mb-4 max-w-[12ch] text-balance">
          Four AI-native businesses.
        </h2>
        <p className="body-lead mb-16 max-w-[40ch] opacity-80">
          4th Orbit ventures — each one a case study in product, GTM and measurable outcomes.
        </p>

        <div className="flex flex-col gap-16 md:gap-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
