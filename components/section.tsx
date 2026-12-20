import type { ReactNode } from "react";
import { ds } from "@/lib/ds";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  surface?: "light" | "white";
  children: ReactNode;
};

const backToHeroClassName =
  "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#d8e0ea] bg-white px-3.5 py-2 text-xs font-medium text-[#151e2d] shadow-[var(--ds-shadow-chip)] transition hover:border-[#256e64]/45 hover:bg-[#f1f5f9] hover:text-[#256e64] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#256e64] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ds-ring-offset)] sm:text-[0.8125rem]";

function BackToHeroLink() {
  return (
    <a href="#hero" className={backToHeroClassName} aria-label="Back to top">
      Back to top
      <span aria-hidden="true">↑</span>
    </a>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  surface = "light",
  children
}: SectionProps) {
  const surfaceClass =
    surface === "white"
      ? "border-y border-[#d8e0ea]/80 bg-white"
      : "bg-[#f1f5f9]";

  return (
    <section className={`${surfaceClass} py-16 sm:py-20 lg:py-24`}>
      <div
        id={id}
        className="mx-auto max-w-[88rem] scroll-mt-[var(--section-scroll-offset)] px-5 sm:px-8 xl:px-12"
      >
        <div className="reveal mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className={`${ds.sectionEyebrow} mb-0`}>
              <span className={ds.sectionEyebrowDot} aria-hidden="true" />
              <span className={ds.sectionEyebrowText}>{eyebrow}</span>
            </p>
            <BackToHeroLink />
          </div>
          <div className="mt-4 max-w-3xl">
            <h2 className={ds.sectionTitle}>{title}</h2>
            {description ? <p className={ds.sectionDescription}>{description}</p> : null}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
