# Ahmad Niknam — Professional Portfolio

Personal professional portfolio for **Ahmad Niknam**, Information Security and IT Systems Administrator at ASI Engineering (Regina, Saskatchewan, Canada), with over 10 years of experience across enterprise IT infrastructure, systems administration, networking, and technical operations.

- **Production URL:** https://ahmadniknam.com
- **LinkedIn:** https://www.linkedin.com/in/ahmad-niknam/
- **GitHub Profile:** https://github.com/AhmadNiknam
- **Source Repository:** https://github.com/ahmadniknamtest/ahmad-portfolio-website
- **Email:** contact@ahmadniknam.com

> Note: The personal/professional GitHub profile (`AhmadNiknam`) and the portfolio source repository owner (`ahmadniknamtest`) are distinct. Professional profile links intentionally continue pointing to `https://github.com/AhmadNiknam`.

## Professional Positioning

The portfolio highlights:

- Information Security, Cybersecurity & IT Governance
- Identity and Access Management (Microsoft Entra ID, MFA, SSO, App Registrations, Azure RBAC)
- Cloud Security (Microsoft Azure, Azure Key Vault, Microsoft 365 & SharePoint governance)
- Endpoint Security & Device Management Initiatives (Microsoft Defender, Microsoft Intune, MDM compliance)
- Enterprise IT Infrastructure & Networking (Windows Server, Active Directory, DNS/DHCP, VPN, PRTG)
- Security & IT Automation (PowerShell, Microsoft Graph API, PnP PowerShell, GitHub Actions)
- Supporting Technical Web Systems (Next.js, Vercel, Supabase, documented deployment workflows)

Copy intentionally distinguishes established experience, current responsibilities, and developing/ongoing security initiatives.

## Technology Stack

- **Framework:** Next.js 16 (`16.4.5`, App Router, Turbopack, static prerendering)
- **UI & Language:** React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme inline` tokens)
- **Typography:** Self-hosted via `next/font/google` (`Inter` and `JetBrains Mono`)
- **Hosting & Edge:** Vercel (application hosting, HTTPS/TLS termination, and WWW redirect) + Cloudflare (authoritative DNS only, proxy disabled)

## Repository Structure

```text
app/
  layout.tsx            # Root layout, Google Fonts, SEO, Open Graph & Twitter metadata
  page.tsx              # Single-page portfolio composition
  globals.css           # Tailwind v4 tokens, base styles, reduced-motion rules
  opengraph-image.tsx   # Dynamic 1200x630 Open Graph PNG card
  robots.ts             # robots.txt metadata route
  sitemap.ts            # sitemap.xml metadata route (canonical homepage only)
  _samples/             # Archived legacy demo routes (private folder, non-routable)
components/
  header.tsx            # Sticky navigation (only client component)
  hero.tsx              # Dark enterprise hero with static topology backdrop & portrait
  section.tsx           # Shared alternating surface section wrapper
  about.tsx             # Background, verified credentials, and focus cards
  skills.tsx            # 6-domain technical capability framework
  projects.tsx          # Technical case studies (purpose, implementation, outcome, stack)
  experience.tsx        # Career timeline with elevated current ASI Engineering position
  contact.tsx           # Focus areas and direct professional contact channels
  footer.tsx            # Dark bookend footer
  web-design-services.tsx # Preserved unmounted legacy component
lib/
  ds.ts                 # Centralized Tailwind class-bundle design system tokens
  portfolio-data.ts     # Structured portfolio copy, credentials, skills, projects, experience
public/
  favicon.svg           # AN monogram favicon synchronized with Phase 5 palette
  profile-ahmad-2026-v2.jpg # Active hero portrait
  profile-ahmad-2026.jpg    # Preserved unused legacy portrait
docs/
  archive/              # Archived historical planning documentation
next.config.ts          # Baseline HTTP security headers
```

## Local Development

Install dependencies deterministically from the lockfile:

```bash
npm ci
```

Start the local development server (use `-p 3001` if port `3000` is occupied):

```bash
npm run dev -- -p 3001
```

## Validation & Build Commands

```bash
npx tsc --noEmit      # TypeScript static type validation
npm run lint          # ESLint (core-web-vitals + TypeScript rules)
npm run build         # Next.js production build & static route generation
npm audit             # Read-only dependency vulnerability check
npm audit --omit=dev  # Production-only dependency vulnerability check
```

To preview the compiled production build locally:

```bash
npm run start -- -p 3001
```

## Deployment & DNS Architecture

- **Authoritative DNS (Cloudflare):** Cloudflare provides authoritative DNS management. Website DNS records are configured in **DNS Only** mode with Cloudflare's reverse proxy disabled; Cloudflare reverse proxy protection, WAF protection, and CDN caching are **not** currently enabled for this website.
- **Hosting & HTTPS/TLS (Vercel):** Vercel provides application hosting, static edge delivery, and HTTPS/TLS termination for `https://ahmadniknam.com`.
- **Canonical Domain & Redirect:** The canonical production domain is `https://ahmadniknam.com`. Vercel manages the permanent **HTTP 308** redirect from `https://www.ahmadniknam.com` to `https://ahmadniknam.com`.
- **Application Security Headers:** Baseline HTTP security headers are configured at the application layer in `next.config.ts`.
- **Runtime Surface:** All active routes (`/`, `/_not-found`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`) are statically prerendered with zero database, API routes, Server Actions, forms, or client-side authentication. Because `images.unoptimized` uses the Next.js default (`false`), Vercel's **`/_next/image` Image Optimization API** remains active at runtime for the local portrait asset (with `remotePatterns: []` and `dangerouslyAllowSVG: false`).
- **Retired Legacy Routes:** Demo portfolio pages are preserved in `app/_samples/`, which Next.js App Router excludes from public routing so retired `/samples/*` URLs return `404`.

### Intended Deployment Workflow

The active development branch is `develop/antigravity` and the production branch is `main`. The intended workflow is:

1. Prepare development changes on a non-production branch (`develop/antigravity`).
2. Review and validate changes locally (`npx tsc --noEmit`, `npm run lint`, `npm run build`).
3. Commit and push changes to GitHub (`https://github.com/ahmadniknamtest/ahmad-portfolio-website`).
4. Open a pull request targeting `main`.
5. Validate the resulting Vercel preview deployment.
6. Merge approved changes into `main`.
7. Verify the production deployment on `https://ahmadniknam.com`.

Automatic deployments are the intended workflow; deployment status and live response headers must always be independently verified in Vercel after merging rather than assumed.

## Security Considerations

### Implemented Controls
- Static route output with no database, auth, cookies, Server Actions, API routes, or user-input forms.
- Zero `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or third-party tracking/analytics scripts.
- External links using `target="_blank"` include `rel="noopener noreferrer"`.
- Baseline HTTP response headers configured in `next.config.ts`:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
  - `Cross-Origin-Opener-Policy: same-origin`
  - `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; object-src 'none';`
- No secrets, credentials, tenant identifiers, or internal employer infrastructure details are stored in source code. (The Google Search Console verification meta tag in `app/layout.tsx` is a public domain-ownership token.)
- Dependency baseline updated in Phase 6.1 (`next@16.4.5`, `eslint-config-next@16.4.5`, `overrides.postcss: "^8.5.23"`, non-forced `npm audit fix`) with `0` reported vulnerabilities at the time of that check.

### Recommended Future Improvements & Caveats
- Verify deployed HTTPS/TLS behavior, the Vercel-managed HTTP 308 redirect from `www` to apex, and live response headers directly on `https://ahmadniknam.com` after each release (including checking compatibility with the HSTS `preload` directive before submitting to any browser preload list).
- Consider evolving the baseline CSP into a stricter nonce/hash-based policy after testing compatibility with Next.js hydration and optimized images.
- Consider setting `poweredByHeader: false` in `next.config.ts` to omit `X-Powered-By: Next.js`.
- Project case study links currently point to the professional GitHub profile (`https://github.com/AhmadNiknam`); replace with verified direct repository URLs once individual repositories are confirmed.
- Enable GitHub branch protection, Dependabot alerts, and CI status checks (`tsc`, `lint`, `build`) on pull requests.
- This repository documentation does **not** claim a completed penetration test, formal security certification, or full external compliance audit.

## Dependency Management & Maintenance

- **Reproducible installs:** Use `npm ci` for deterministic installations from `package-lock.json`.
- **Review before approval:** Review proposed dependency changes (and inspect `package.json` and `package-lock.json` diffs together) before approving updates.
- **Vulnerability assessment:** Run both `npm audit` and `npm audit --omit=dev` to distinguish development/build-time findings from production dependencies.
- **Controlled remediation:** Evaluate vulnerability severity, applicability, and remediation impact before executing `npm audit fix`. Do **not** execute `npm audit fix --force` without explicit authorization and a documented compatibility assessment.
- **Framework alignment:** Keep `next` and `eslint-config-next` aligned on the same exact version (`16.4.5`).
- **Post-change validation:** After any approved dependency change, run TypeScript (`npx tsc --noEmit`), ESLint (`npm run lint`), and production build (`npm run build`) validation.
- **`overrides.postcss` rationale:** `next` pins an older exact version of `postcss` internally while `@tailwindcss/postcss` v4 requires `postcss@^8.5.6`. `package.json` maintains `"overrides": { "postcss": "^8.5.23" }` so both packages resolve to a single compatible, patched `postcss` `8.5.x` version.
- **Current audit baseline:** The most recent local vulnerability audits (`npm audit` and `npm audit --omit=dev`) reported `0` vulnerabilities. Because advisories change continuously, re-run audits before future releases.
- **Content updates:** Manage career history, projects, skills, and contact links in `lib/portfolio-data.ts`.
- **Brand tokens & assets:** Keep color tokens centralized in `app/globals.css` and `lib/ds.ts`; update `app/opengraph-image.tsx` and `public/favicon.svg` if the brand palette changes.
- **Git hygiene:** Keep `*.tsbuildinfo`, `.next`, `node_modules`, and `.env*` out of version control (`.gitignore`). Do not edit `next-env.d.ts` manually.
- **Archived files:** Before removing any preserved files in `app/_samples/`, `docs/archive/`, `components/web-design-services.tsx`, or `public/profile-ahmad-2026.jpg`, verify no external references require them.

## Accessibility Considerations

- Dual-mode contrast-validated palette (`#65BFAF` on dark `#0B1120` / `#151E2D` surfaces; darkened `#256E64` / `#1E5C54` on light `#F1F5F9` / `#FFFFFF` surfaces; `#0B1120` ink on `#65BFAF` CTAs).
- Semantic landmarks, logical heading hierarchy, `aria-current="location"` on active navigation links, `aria-hidden="true"` on decorative SVGs, and `focus-visible` outlines.
- Global `@media (prefers-reduced-motion: reduce)` override; career timeline cards do not rely on scroll-locked opacity animations.
- Manual screen-reader, keyboard-only, and live multi-viewport verification should be performed before each production release.
