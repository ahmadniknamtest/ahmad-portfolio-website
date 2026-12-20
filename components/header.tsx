"use client";

import { navItems } from "@/lib/portfolio-data";
import { useCallback, useEffect, useMemo, useState } from "react";

export function Header() {
  const sectionIds = useMemo(() => navItems.map((item) => item.href.replace("#", "")), []);
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  const updateActiveSection = useCallback(() => {
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const activationPoint = headerHeight + 36;
    const scrollBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    if (scrollBottom) {
      setActiveSection(sectionIds[sectionIds.length - 1]);
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    let currentSection = sections[0];

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= activationPoint) {
        currentSection = section;
      }
    }

    if (currentSection?.id) {
      setActiveSection(currentSection.id);
    }
  }, [sectionIds]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [updateActiveSection]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0b1120]/[0.94] shadow-[var(--ds-shadow-header)] backdrop-blur-xl backdrop-saturate-150">
      <nav
        className="mx-auto flex max-w-[88rem] flex-col gap-2.5 px-5 py-3 sm:px-8 md:flex-row md:items-center md:justify-between xl:px-12"
        aria-label="Primary navigation"
      >
        <a
          href="#hero"
          className="inline-flex w-fit items-center gap-2.5 rounded-lg text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-[#f1f5f9] transition hover:text-[#65bfaf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[#65bfaf]/35 bg-[#151e2d] font-mono text-[0.68rem] font-semibold tracking-tight text-[#65bfaf]"
            aria-hidden="true"
          >
            AN
          </span>
          <span>Ahmad Niknam</span>
        </a>

        <div className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#151e2d]/90 p-1 md:w-auto md:overflow-visible md:gap-0.5">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveSection(id)}
                className={`shrink-0 rounded-md px-3 py-1.5 text-[0.8125rem] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] md:px-3.5 ${
                  isActive
                    ? "bg-[#263548] text-[#65bfaf] shadow-[inset_0_0_0_1px_rgba(101,191,175,0.28)]"
                    : "text-[#cbd5e1] hover:bg-white/[0.06] hover:text-[#f1f5f9]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
