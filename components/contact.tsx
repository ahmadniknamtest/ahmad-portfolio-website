import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { profileLinks } from "@/lib/portfolio-data";

const focusAreas = [
  {
    label: "Governance",
    title: "Information Security & IT Governance",
    accent: "text-[#256e64]"
  },
  {
    label: "Cloud & IAM",
    title: "Cloud Security & Identity Management",
    accent: "text-[#263548]"
  },
  {
    label: "Operations",
    title: "Enterprise Infrastructure",
    accent: "text-[#256e64]"
  },
  {
    label: "Engineering",
    title: "Security & IT Automation",
    accent: "text-[#263548]"
  }
] as const;

export function Contact() {
  return (
    <Section
      id="contact"
      surface="light"
      eyebrow="Contact"
      title="Connect on Cybersecurity, IT Governance, and Enterprise Technology."
      description="Based in Regina, Saskatchewan. Open to professional networking, knowledge sharing, and technical collaboration in information security, cloud security, IT governance, and enterprise systems administration."
    >
      <div className="reveal grid items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
        <div className={`${ds.cardContact} flex flex-col justify-between`}>
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-[var(--ds-color-heading)]">
              Areas of Professional Focus
            </h3>
            <p className="mt-3 text-[0.95rem] leading-[1.68] text-[var(--ds-color-muted)]">
              I welcome conversations with cybersecurity practitioners, IT leaders, technical teams,
              and executive stakeholders sharing insights across enterprise security, Microsoft cloud
              governance, resilient infrastructure, and operational automation.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <div key={area.title} className={`${ds.insetSurface} p-3.5`}>
                <p
                  className={`font-mono text-[0.64rem] font-semibold uppercase tracking-[0.12em] ${area.accent}`}
                >
                  {area.label}
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-[var(--ds-color-heading)]">
                  {area.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className={`${ds.surfaceDark} flex flex-col justify-between`}>
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#65bfaf]/[0.08] blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-10 h-40 w-40 rounded-full bg-[#263548]/[0.28] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#65bfaf]">
              Direct Channels
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#f1f5f9]">
              Connect professionally
            </h3>
            <p className="mt-3 text-[0.95rem] leading-[1.68] text-[#cbd5e1]">
              LinkedIn or direct email are the best ways to connect regarding information security,
              IT governance, cloud security, identity management, enterprise systems administration,
              or technical collaboration.
            </p>
          </div>

          <div className="relative mt-6">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={profileLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={ds.btnOnDarkPrimary}
                aria-label="Connect with Ahmad Niknam on LinkedIn"
              >
                <svg className="mr-2 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a-1.998 1.998 0 1 1 0-3.996 1.998 1.998 0 0 1 0 3.996zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href={profileLinks.email}
                className={ds.btnOnDarkSecondary}
                aria-label={`Email Ahmad Niknam at ${profileLinks.emailLabel}`}
              >
                <svg className="mr-2 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.75" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Email Direct
              </a>
              <a
                href={profileLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className={ds.btnOnDarkGhost}
              >
                <svg className="mr-2 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
            <p className="mt-5 border-t border-white/10 pt-4 font-mono text-xs font-medium text-[#94a3b8]">
              linkedin.com/in/ahmad-niknam · {profileLinks.emailLabel}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
