import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { skillGroups, type SkillGroup } from "@/lib/portfolio-data";

function CapabilityIcon({ type }: { type: SkillGroup["icon"] }) {
  const cls = "h-4.5 w-4.5 shrink-0 text-[#65bfaf]";
  switch (type) {
    case "sec":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 5 6v5.2c0 4.5 3 8.4 7 9.8 4-1.4 7-5.3 7-9.8V6l-7-3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="m9.2 12 1.9 1.9 3.7-3.9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "iam":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13 12h8m-3 0v3m-3-3v2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "m365":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" opacity="0.8" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" opacity="0.8" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "inf":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "aut":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="m8 10 2.5 2L8 14m4 0h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "end":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 21h8m-4-4v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

function maturityChipClass(maturity: SkillGroup["maturity"]) {
  if (maturity === "Developing Initiatives") return ds.chipSky;
  if (maturity === "Current Focus") return ds.chipTeal;
  return ds.chip;
}

function topAccentClass(maturity: SkillGroup["maturity"]) {
  if (maturity === "Developing Initiatives") return "from-[#263548] via-[#64748b] to-transparent";
  if (maturity === "Current Focus") return "from-[#256e64] via-[#65bfaf] to-transparent";
  return "from-[#151e2d] via-[#263548] to-transparent";
}

export function Skills() {
  return (
    <Section
      id="skills"
      surface="white"
      eyebrow="Technical Capabilities"
      title="Technical capabilities spanning security governance, cloud identity, and infrastructure."
      description="Organized to distinguish established infrastructure expertise, active administration responsibilities, and developing security maturity initiatives."
    >
      <div className="reveal grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className={`${ds.card} group relative flex h-full flex-col overflow-hidden ${ds.cardInteractive}`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${topAccentClass(group.maturity)}`}
              aria-hidden="true"
            />
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className={`${ds.skillIconPlate} mb-0`}>
                <CapabilityIcon type={group.icon} />
              </div>
              <span className={`${maturityChipClass(group.maturity)} ${ds.chipDense}`}>
                {group.maturity}
              </span>
            </div>
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
              Domain · {group.code}
            </p>
            <h3 className="mt-1 text-[1.08rem] font-semibold tracking-[-0.015em] text-[var(--ds-color-heading)]">
              {group.title}
            </h3>
            <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-[var(--ds-color-muted)]">
              {group.summary}
            </p>
            <ul className="mt-5 flex-1 space-y-2 border-t border-[#d8e0ea]/80 pt-4">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-2.5 text-sm font-medium leading-snug text-[#151e2d]"
                >
                  <span className={ds.listBullet} aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
