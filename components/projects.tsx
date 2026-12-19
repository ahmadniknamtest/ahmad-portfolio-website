import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { projects } from "@/lib/portfolio-data";

export function Projects() {
  return (
    <Section
      id="projects"
      surface="light"
      eyebrow="Technical Case Studies"
      title="Automation, audit tooling, and resilient web systems."
      description="Selected technical projects structured around purpose, implementation, operational outcome, and technology stack—without fabricated metrics or confidential infrastructure details."
    >
      <div className="reveal grid items-stretch gap-6 md:grid-cols-2 lg:gap-7">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`${ds.card} group relative flex h-full flex-col overflow-hidden ${ds.cardInteractive}`}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#263548] via-[#256e64] to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className={ds.iconPlate}>0{index + 1}</div>
              <span className={`${ds.chipTeal} ${ds.chipDense}`}>
                {project.status ?? "Case Study"}
              </span>
            </div>

            <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ds-color-heading)] sm:text-[1.26rem]">
              {project.title}
            </h3>

            {project.date || project.associatedWith ? (
              <p className="mt-1.5 font-mono text-xs font-medium text-[#64748b]">
                {[project.date, project.associatedWith].filter(Boolean).join(" · ")}
              </p>
            ) : null}

            <dl className="mt-5 space-y-3.5 text-sm leading-6">
              <div>
                <dt className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-[#64748b]">
                  Project Purpose
                </dt>
                <dd className="mt-1 text-[0.93rem] text-[var(--ds-color-muted)]">
                  {project.purpose}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-[#64748b]">
                  Technical Implementation
                </dt>
                <dd className="mt-1 text-[0.93rem] text-[var(--ds-color-muted)]">
                  {project.implementation}
                </dd>
              </div>
            </dl>

            <div className={`${ds.insetSurface} mt-5`}>
              <span className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-[#256e64]">
                Operational Outcome
              </span>
              <p className="mt-1 text-sm leading-6 text-[#151e2d]">{project.impact}</p>
            </div>

            <div className="mb-6 mt-5">
              <p className="mb-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-[#64748b]">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className={ds.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto border-t border-[#d8e0ea]/80 pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ds.btnPrimary}
                >
                  View Repository on GitHub
                  <span aria-hidden="true" className="ml-1.5 font-normal">
                    →
                  </span>
                </a>
              ) : (
                <p className="font-mono text-xs font-medium text-[#64748b]">
                  {project.repoNote ?? "Internal / non-public repository."}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
