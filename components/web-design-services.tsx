import { Section } from "@/components/section";
import { ds } from "@/lib/ds";
import { profileLinks, serviceAudiences, serviceProcessSteps } from "@/lib/portfolio-data";

export function WebDesignServices() {
  return (
    <Section
      id="web-services"
      surface="light"
      eyebrow="Web Services"
      title="Select Portfolio Website Design Services"
      description="Alongside my core enterprise IT and information security work, I occasionally build clean, responsive portfolio websites for professionals, researchers, newcomers, and consultants."
    >
      <div className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {serviceAudiences.map((audience, index) => (
          <article
            key={audience.title}
            className={`${ds.card} group relative flex flex-col overflow-hidden ${ds.cardInteractive}`}
          >
            <div className={`mb-5 ${ds.iconPlate}`}>0{index + 1}</div>
            <h3 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ds-color-heading)]">
              {audience.title}
            </h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-[1.65] text-[var(--ds-color-muted)]">
              {audience.description}
            </p>
            <div className="mt-6">
              <a
                href={audience.href}
                className={`${ds.btnSecondary} w-full sm:w-auto`}
                aria-label={`${audience.actionLabel} for ${audience.title}`}
              >
                {audience.actionLabel}
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className={`${ds.card} reveal mt-8 sm:mt-10`}>
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ds-color-heading)] sm:text-2xl">
            Structured Four-Step Process
          </h3>
          <p className="mt-2.5 max-w-3xl text-[0.95rem] leading-[1.7] text-[var(--ds-color-muted)]">
            A concise, transparent workflow keeps every site focused, accessible, and straightforward
            to review before publishing.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceProcessSteps.map((step, index) => (
            <article key={step.title} className={ds.cardNested}>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#0f766e]">
                Step 0{index + 1}
              </p>
              <h4 className="mt-2.5 text-base font-semibold tracking-[-0.01em] text-[var(--ds-color-heading)]">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-6 text-[var(--ds-color-muted)]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className={`${ds.surfaceDark} reveal mt-8 sm:mt-10`}>
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#38bdf8]/[0.08] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Interested in a clean, professional portfolio website?
            </h3>
            <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-[#cbd5e1]">
              Reach out on LinkedIn or by email to discuss scope, structure, and sample concepts.
            </p>
          </div>
          <a
            href={profileLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ds.btnOnDarkPrimary} w-full shrink-0 md:w-auto`}
            aria-label="Connect with Ahmad Niknam on LinkedIn"
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </Section>
  );
}
