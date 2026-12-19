import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { experienceItems } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <Section
      id="experience"
      surface="white"
      eyebrow="Experience"
      title="Professional Experience in Information Security & Enterprise IT"
      description="Over a decade of progressive experience in IT infrastructure, systems administration, networking, and technical operations—now centered on cybersecurity, cloud security, and identity governance."
    >
      {/* Experience cards intentionally stay fully opaque (no scroll-locked fade) so long timelines never appear dimmed after scrolling or anchor jumps */}
      <div className={`relative space-y-6 ${ds.timelineLine}`}>
        {experienceItems.map((item, index) => {
          const isCurrentRole = index === 0;
          return (
            <article key={`${item.role}-${item.period}`} className="relative pl-12">
              <span className={isCurrentRole ? ds.timelineDotCurrent : ds.timelineDot}>
                {index + 1}
              </span>
              <div
                className={`${ds.card} ${ds.cardInteractive} relative overflow-hidden ${
                  isCurrentRole ? "border-[#256e64]/40 bg-[#f8fafc]/85" : ""
                }`}
              >
                {isCurrentRole ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0b1120] via-[#256e64] to-[#263548]"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    {isCurrentRole ? (
                      <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#256e64]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#256e64]" aria-hidden="true" />
                        Current Position
                      </p>
                    ) : null}
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ds-color-heading)]">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] font-semibold text-[#151e2d]">
                      {item.company}
                    </p>
                    <p className="mt-0.5 text-sm text-[#475569]">{item.location}</p>
                  </div>
                  <span className={ds.datePill}>{item.period}</span>
                </div>

                <p className="mt-4 max-w-4xl text-[0.95rem] leading-[1.7] text-[#334155]">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-x-8 gap-y-2.5 border-t border-[#d8e0ea]/80 pt-5 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]"
                    >
                      <span className={ds.listBullet} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
