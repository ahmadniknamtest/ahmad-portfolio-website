import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { aboutHighlights, supportingCredentials } from "@/lib/portfolio-data";

function AboutIcon({ code }: { code: string }) {
  const cls = "h-4 w-4 shrink-0 text-[#65bfaf]";
  if (code === "01") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 5 6v5.2c0 4.5 3 8.4 7 9.8 4-1.4 7-5.3 7-9.8V6l-7-3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="m9.2 12 1.9 1.9 3.7-3.9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (code === "02") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.9-1A3.5 3.5 0 0 1 17 18H7Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M12 12.5v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (code === "03") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="m8 10 2.5 2L8 14m4 0h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function About() {
  return (
    <Section
      id="about"
      surface="light"
      eyebrow="About"
      title="Bridging enterprise IT operations, cloud administration, and information security."
      description="Over a decade of foundational infrastructure and systems experience, now applied to cybersecurity governance, identity protection, and resilient Microsoft cloud operations."
    >
      <div className="reveal grid items-stretch gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:gap-7">
        <div className={`${ds.cardHighlight} flex flex-col justify-between`}>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#256e64] via-[#263548] to-transparent"
            aria-hidden="true"
          />
          <div className="space-y-4">
            <p className={ds.bodyMuted}>
              Ahmad Niknam is an{" "}
              <strong className="font-semibold text-[var(--ds-color-heading)]">
                Information Security and IT Systems Administrator at ASI Engineering
              </strong>{" "}
              with over 10 years of experience in IT infrastructure, systems administration,
              networking, and technical operations across multi-site environments.
            </p>
            <p className={ds.bodyMuted}>
              His established background spans Windows Server, Active Directory, DNS/DHCP, VPN,
              endpoint support, PRTG monitoring, and user-focused operations—strengthened by
              Canadian IT workplace readiness training through Saskatchewan Polytechnic and ongoing
              web systems support for research groups at the University of Regina.
            </p>
            <p className={ds.bodyMuted}>
              In his current role across ASI Engineering and ASI Software, he administers Microsoft
              Azure, Entra ID, Azure RBAC, Key Vault, and Microsoft 365 governance while supporting
              security policies, access reviews, PowerShell/Graph automation, GitHub access
              governance, and evolving Zero Trust, Defender, and Intune initiatives.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#d8e0ea]">
            <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
              Verified Credentials
            </p>
            <ul className="mt-3 space-y-3">
              {supportingCredentials.map((credential) => (
                <li key={credential.title} className={ds.insetSurface}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--ds-color-heading)]">
                      {credential.title}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#256e64]">
                      {credential.issued}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#64748b]">{credential.issuer}</p>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--ds-color-muted)]">
                    {credential.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {aboutHighlights.map((item) => (
            <article
              key={item.title}
              className={`${ds.card} ${ds.cardInteractive} flex h-full flex-col p-6`}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263548]/30 bg-[#151e2d]">
                  <AboutIcon code={item.code} />
                </span>
                <span
                  className={
                    item.maturity === "Ongoing Initiatives"
                      ? ds.chipSky
                      : item.maturity === "Current Focus"
                        ? ds.chipTeal
                        : ds.chip
                  }
                >
                  {item.maturity}
                </span>
              </div>
              <h3 className="text-[1.06rem] font-semibold tracking-[-0.015em] text-[var(--ds-color-heading)]">
                {item.title}
              </h3>
              <p className="mt-2.5 flex-1 text-[0.92rem] leading-[1.68] text-[var(--ds-color-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
