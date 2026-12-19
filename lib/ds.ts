/**
 * Phase 5 Enterprise Cybersecurity Design System tokens.
 * Dual-mode WCAG 2.1 validated contrast:
 * - Dark surfaces (#0B1120 / #151E2D / #263548): Security Teal #65BFAF (8.63:1 / 7.67:1 / 5.71:1), Soft White #F1F5F9.
 * - Light surfaces (#F1F5F9 / #FFFFFF): Deep Teal #256E64 (5.49:1 / 6.01:1), body copy #475569 (6.92:1).
 */
export const ds = {
  /** Section label pill on light surfaces */
  sectionEyebrow:
    "mb-4 inline-flex max-w-full items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3 py-1.5 shadow-[var(--ds-shadow-eyebrow)]",
  sectionEyebrowDot: "h-1.5 w-1.5 shrink-0 rounded-full bg-[#256e64]",
  sectionEyebrowText:
    "font-mono text-[0.68rem] font-semibold uppercase leading-snug tracking-[0.14em] text-[#256e64]",

  sectionTitle:
    "text-pretty text-3xl font-semibold tracking-[-0.03em] text-[var(--ds-color-heading)] sm:text-[2.1rem] sm:leading-[1.16]",

  sectionDescription: "mt-3.5 max-w-3xl text-[1rem] leading-[1.7] text-[var(--ds-color-muted)]",

  /** Long-form section body */
  bodyMuted: "text-[0.98rem] leading-[1.75] text-[var(--ds-color-muted)]",

  /** Standard content card — crisp architectural hairline border and restrained shadow */
  card:
    "rounded-[var(--ds-radius-card)] border border-[#d8e0ea] bg-white p-6 shadow-[var(--ds-shadow-card)] sm:p-7",

  cardInteractive:
    "transition duration-300 hover:-translate-y-0.5 hover:border-[#263548]/35 hover:shadow-[var(--ds-shadow-card-hover)]",

  /** Elevated contact info card */
  cardContact:
    "rounded-[var(--ds-radius-card)] border border-[#d8e0ea] bg-white p-6 shadow-[var(--ds-shadow-elevated)] transition duration-300 hover:-translate-y-0.5 hover:border-[#263548]/35 hover:shadow-[var(--ds-shadow-elevated-hover)] sm:p-7",

  /** Highlight / lead panel on light backgrounds */
  cardHighlight:
    "relative overflow-hidden rounded-[var(--ds-radius-card)] border border-[#d8e0ea] bg-white p-7 shadow-[var(--ds-shadow-elevated)] sm:p-8",

  /** Dark enterprise editorial panel (Graphite → Deep Navy) */
  surfaceDark:
    "relative overflow-hidden rounded-[var(--ds-radius-card)] border border-white/10 bg-gradient-to-br from-[#0b1120] via-[#151e2d] to-[#1e2c3e] p-7 text-[#f1f5f9] shadow-[var(--ds-shadow-dark-panel)] sm:p-8",

  /** Inset metadata block inside white cards */
  insetSurface:
    "rounded-xl border border-[#d8e0ea]/90 bg-[#f1f5f9] p-4 text-sm font-medium leading-6 text-[var(--ds-color-muted)]",

  /** Metadata / status chips */
  chip:
    "inline-flex items-center rounded-md border border-[#d8e0ea] bg-[#f1f5f9] px-2.5 py-1 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.09em] text-[#263548]",

  chipDense: "px-2.5 py-1 text-[0.64rem] tracking-[0.09em]",

  chipTeal:
    "inline-flex items-center rounded-md border border-[#256e64]/20 bg-[#e8f4f1] px-2.5 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.09em] text-[#256e64]",

  chipSky:
    "inline-flex items-center rounded-md border border-[#263548]/20 bg-[#edf2f7] px-2.5 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.09em] text-[#263548]",

  tag:
    "inline-flex items-center rounded-md border border-[#d8e0ea] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#334155]",

  /** Nested grid tiles */
  cardNested:
    "rounded-xl border border-[#d8e0ea] bg-[#f8fafc] p-5",

  /** Primary CTA on light surfaces — Graphite/Steel Blue with Soft White text */
  btnPrimary:
    "inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg bg-[#151e2d] px-5 py-2.5 text-center text-sm font-semibold text-[#f1f5f9] shadow-[var(--ds-shadow-primary)] transition hover:bg-[#263548] hover:shadow-[var(--ds-shadow-primary-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#256e64] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ds-ring-offset)]",

  /** Secondary CTA on light surfaces */
  btnSecondary:
    "inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-center text-sm font-semibold text-[#151e2d] shadow-[var(--ds-shadow-secondary)] transition hover:border-[#256e64]/50 hover:bg-[#f1f5f9] hover:text-[#256e64] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#256e64] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ds-ring-offset)]",

  /** Hero / Dark-surface primary CTA — Security Teal #65BFAF with Deep Navy #0B1120 ink (8.63:1 AAA) */
  btnHeroPrimary:
    "inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg bg-[#65bfaf] px-5 py-2.5 text-center text-sm font-semibold text-[#0b1120] shadow-[0_8px_22px_-12px_rgba(101,191,175,0.45)] transition hover:bg-[#7bcbbc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]",

  btnOnDarkPrimary:
    "inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#65bfaf] px-5 py-2.5 text-center text-sm font-semibold text-[#0b1120] shadow-[0_8px_22px_-12px_rgba(101,191,175,0.4)] transition hover:bg-[#7bcbbc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]",

  btnOnDarkSecondary:
    "inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/18 bg-[#151e2d]/80 px-5 py-2.5 text-center text-sm font-semibold text-[#f1f5f9] transition hover:border-[#65bfaf]/55 hover:bg-[#263548]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]",

  btnOnDarkGhost:
    "inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/14 bg-transparent px-5 py-2.5 text-center text-sm font-semibold text-[#cbd5e1] transition hover:border-[#65bfaf]/50 hover:bg-white/[0.06] hover:text-[#f1f5f9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]",

  /** Inline text links */
  linkOnDark:
    "inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-[#cbd5e1] underline-offset-4 transition hover:text-[#65bfaf] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]",

  linkInline:
    "inline-flex min-h-[42px] items-center gap-1 rounded-lg px-1 py-2 text-sm font-semibold text-[#256e64] underline-offset-4 transition hover:text-[#1e5c54] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#256e64] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ds-ring-offset)]",

  /** Monospace index plate */
  iconPlate:
    "flex h-10 w-10 items-center justify-center rounded-lg border border-[#263548]/40 bg-[#151e2d] font-mono text-xs font-semibold tracking-[0.06em] text-[#65bfaf] shadow-[var(--ds-shadow-icon)]",

  skillIconPlate:
    "mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#263548]/40 bg-[#151e2d] font-mono text-xs font-semibold tracking-[0.06em] text-[#65bfaf] shadow-[var(--ds-shadow-icon)] transition group-hover:border-[#65bfaf]/45 group-hover:bg-[#263548]",

  listBullet:
    "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#256e64]",

  timelineLine:
    "before:absolute before:left-[15px] before:top-4 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-[#256e64] before:via-[#cbd5e1] before:to-transparent",

  timelineDot:
    "absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#151e2d] font-mono text-[0.65rem] font-semibold text-[#65bfaf] shadow-[var(--ds-shadow-timeline)]",

  timelineDotCurrent:
    "absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#256e64] font-mono text-[0.65rem] font-semibold text-white shadow-[var(--ds-shadow-timeline)]",

  datePill:
    "inline-flex shrink-0 items-center rounded-md border border-[#256e64]/20 bg-[#e8f4f1] px-3 py-1.5 font-mono text-xs font-semibold text-[#1e5c54]"
} as const;
