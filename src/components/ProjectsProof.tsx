import { COMPLETED_PROJECTS } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

export function ProjectsProof() {
  return (
    <section id="projects" className="py-16 lg:py-24 border-b border-[#E2E2DC] bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E2DC] mb-10">
          <div>
            <p className="text-xs font-medium text-[#1E3F35] mb-2">
              Delivered Residences · Quantified Outcomes
            </p>
            <h2
              className="font-display font-semibold text-[#141517] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Built to outlast dampness, steam, and daily use.
            </h2>
          </div>
          <p className="text-sm text-[#52555A] max-w-md">
            Every residential handover includes laser measurement verification, factory-cut UPVC
            assembly, and post-fit soft-close hinge calibration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COMPLETED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col bg-[#F7F7F5] rounded-lg border border-[#E2E2DC] overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAEAE4] border-b border-[#E2E2DC]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#52555A] mb-2">
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.scope}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#141517] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#52555A] leading-relaxed">
                    {project.outcome}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2E2DC]">
                  <div>
                    <p className="text-xs text-[#52555A]">{project.metricOneLabel}</p>
                    <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                      {project.metricOneValue}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#52555A]">{project.metricTwoLabel}</p>
                    <p className="font-mono text-sm font-semibold text-[#141517] tabular-nums">
                      {project.metricTwoValue}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
