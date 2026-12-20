import Image from "next/image";
import { ds } from "@/lib/ds";
import {
  heroBadges,
  heroCard,
  heroEyebrow,
  heroHeadlineLines,
  heroProfileImageSrc,
  profileLinks
} from "@/lib/portfolio-data";

function BadgeIcon({ label }: { label: string }) {
  const common = "h-3.5 w-3.5 shrink-0 text-[#65bfaf]";
  if (label.includes("AZ-104")) {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.9-1"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M17 18a4 4 0 0 0 0-8 5 5 0 0 0-9.9-1"
          stroke="#94a3b8"
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }
  if (label.includes("Entra") || label.includes("M365")) {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="#94a3b8" strokeWidth="1.75" opacity="0.85" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="#94a3b8" strokeWidth="1.75" opacity="0.85" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3 5 6v5.2c0 4.5 3 8.4 7 9.8 4-1.4 7-5.3 7-9.8V6l-7-3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="m9.2 12 1.9 1.9 3.7-3.9"
        stroke="#94a3b8"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Understated architectural network/trust topology vector.
 * Low opacity, static, crisp — aligned with Deep Navy, Steel Blue, and Security Teal.
 */
function SecurityTopologyBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.16]"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="topology-vignette" cx="74%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#65bfaf" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#263548" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g stroke="url(#topology-vignette)" strokeWidth="1" fill="none">
        <path d="M900 70 L1060 150 L1230 100 L1390 210" />
        <path d="M1060 150 L995 310 L1190 365 L1360 300" />
        <path d="M1230 100 L1190 365 L1295 520" />
        <path d="M790 265 L995 310 L880 490 L1100 570 L1295 520" />
        <path d="M1100 570 L1150 710" />
        <path d="M70 610 L215 545 L380 605 L535 535" opacity="0.45" />
      </g>

      <g fill="#65bfaf" opacity="0.55">
        <circle cx="900" cy="70" r="2.25" fill="#94a3b8" />
        <circle cx="1060" cy="150" r="2.75" />
        <circle cx="1230" cy="100" r="2.25" fill="#94a3b8" />
        <circle cx="1390" cy="210" r="2" fill="#94a3b8" />
        <circle cx="995" cy="310" r="2.75" />
        <circle cx="1190" cy="365" r="2.5" />
        <circle cx="1360" cy="300" r="2" fill="#94a3b8" />
        <circle cx="880" cy="490" r="2.25" fill="#94a3b8" />
        <circle cx="1100" cy="570" r="2.75" />
        <circle cx="1295" cy="520" r="2.25" fill="#94a3b8" />
      </g>
    </svg>
  );
}

const profileSocialIconClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#0b1120]/55 text-[#cbd5e1] transition hover:border-[#65bfaf]/50 hover:bg-[#263548]/75 hover:text-[#65bfaf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151e2d]";

function ProfileSocialIcons() {
  return (
    <div className="mt-3 flex items-center justify-center gap-2" role="group" aria-label="Professional profile links">
      <a
        href={profileLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={profileSocialIconClass}
        aria-label="View Ahmad Niknam on LinkedIn"
      >
        <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a-1.998 1.998 0 1 1 0-3.996 1.998 1.998 0 0 1 0 3.996zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a
        href={profileLinks.github}
        target="_blank"
        rel="noopener noreferrer"
        className={profileSocialIconClass}
        aria-label="View Ahmad Niknam on GitHub"
      >
        <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      </a>
      <a
        href={profileLinks.email}
        className={profileSocialIconClass}
        aria-label={`Email Ahmad Niknam at ${profileLinks.emailLabel}`}
      >
        <svg className="h-[16px] w-[16px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}

function ScrollCue() {
  return (
    <div
      className="pointer-events-none hidden justify-center pb-5 text-[#94a3b8] [@media(min-height:820px)]:flex"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-1 motion-safe:animate-[hero-scroll-nudge_2.6s_ease-in-out_infinite]">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#94a3b8]/80">
          Scroll
        </span>
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 5v12m0 0 4.5-4.5M12 17l-4.5-4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden border-b border-[#263548]/70 bg-[#0b1120] text-[#f1f5f9]"
      aria-labelledby="hero-title"
    >
      {/* Layered Deep Navy -> Graphite executive backdrop */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_62%_58%_at_76%_30%,rgba(38,53,72,0.52)_0%,rgba(21,30,45,0.88)_42%,rgba(11,17,32,1)_78%)]" />
      <div className="hero-grid-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_85%_80%_at_55%_42%,#000_25%,transparent_100%)]" />
      <SecurityTopologyBackdrop />
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[24rem] w-[24rem] rounded-full bg-[#65bfaf]/[0.05] blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[88rem] grid-cols-1 items-center gap-8 px-5 pb-10 pt-8 sm:gap-10 sm:px-8 sm:pb-12 sm:pt-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(290px,340px)] lg:gap-x-12 lg:pb-10 lg:pt-9 xl:gap-x-16 xl:px-12 xl:pb-12 xl:pt-12">
        <div className="order-2 flex min-w-0 flex-col lg:order-1 animate-rise">
          <div className="mb-5 inline-flex w-fit max-w-full items-center gap-2 rounded-md border border-[#65bfaf]/28 bg-[#151e2d]/85 px-3 py-1.5 sm:mb-6">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65bfaf]" aria-hidden="true" />
            <p className="font-mono text-[0.64rem] font-semibold uppercase leading-snug tracking-[0.14em] text-[#65bfaf] sm:text-[0.68rem]">
              {heroEyebrow}
            </p>
          </div>

          <h1
            id="hero-title"
            className="max-w-[44rem] text-pretty font-semibold tracking-[-0.035em] text-[#f1f5f9] text-[clamp(2rem,3.8vw+0.75rem,3.25rem)] leading-[1.1] sm:leading-[1.09]"
          >
            {heroHeadlineLines.map((line, i) => (
              <span key={line}>
                {line}
                {i < heroHeadlineLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>

          <p className="mt-4 max-w-[39rem] text-[0.95rem] leading-[1.68] text-[#cbd5e1] sm:mt-5 sm:text-[1rem] xl:text-[1.02rem]">
            <strong className="font-semibold text-[#f1f5f9]">Information Security and IT Systems Administrator</strong>{" "}
            at ASI Engineering (Regina, SK), with 10+ years across enterprise infrastructure, networking,
            and systems operations. Focused on Azure, Entra ID, IT governance, PowerShell automation,
            and Zero Trust initiatives.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-md border border-[#263548] bg-[#151e2d]/85 px-3 py-1.5 text-[0.8rem] font-medium text-[#f1f5f9]"
              >
                <BadgeIcon label={badge} />
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-6 flex min-w-0 flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#experience" className={ds.btnHeroPrimary}>
              View Experience
            </a>
            <a href="#projects" className={ds.btnOnDarkSecondary}>
              Explore Security &amp; IT Projects
            </a>
          </div>
        </div>

        {/* Profile card scaled ~18% smaller (max-w 340px vs 416px) for balanced 1366x768 fit */}
        <div className="order-1 mx-auto w-full max-w-[17.5rem] sm:max-w-[18.75rem] lg:order-2 lg:mx-0 lg:ml-auto lg:max-w-[21.25rem] animate-float-in">
          <div className="relative rounded-[var(--ds-radius-frame)] border border-[#263548]/90 bg-gradient-to-b from-[#151e2d]/95 to-[#0e1624]/98 p-4 shadow-[0_24px_52px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md sm:p-4.5">
            <div className="relative mb-3.5 aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#0b1120]">
              <Image
                src={heroProfileImageSrc}
                alt={`${heroCard.name} — ${heroCard.role} at ${heroCard.company}`}
                fill
                sizes="(min-width: 1024px) 21.25rem, (min-width: 640px) 18.75rem, calc(100vw - 2.5rem)"
                priority
                className="object-cover object-[center_18%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/35 via-transparent to-transparent" />
            </div>

            <div className="text-center">
              <h2 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-[#f1f5f9]">
                {heroCard.name}
              </h2>
              <p className="mt-1 text-[0.8125rem] font-medium leading-snug text-[#cbd5e1]">
                {heroCard.role}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#94a3b8]">
                {heroCard.company} · {heroCard.location}
              </p>
              <ProfileSocialIcons />
            </div>

            <div className="mt-3.5 flex items-center justify-center gap-2 rounded-md border border-[#65bfaf]/25 bg-[#0b1120]/75 px-3 py-2 text-center">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65bfaf]" aria-hidden="true" />
              <span className="font-mono text-[0.68rem] font-medium tracking-[0.04em] text-[#f1f5f9]">
                {heroCard.statusLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}
