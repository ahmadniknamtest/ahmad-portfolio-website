# Ahmad Niknam — Professional Portfolio

Personal professional portfolio for **Ahmad Niknam**, Information Security and IT Systems Administrator at ASI Engineering (Regina, Saskatchewan, Canada), with over 10 years of experience across enterprise IT infrastructure, systems administration, networking, and technical operations.

- **Production URL:** https://ahmadniknam.com
- **LinkedIn:** https://www.linkedin.com/in/ahmad-niknam/
- **GitHub:** https://github.com/AhmadNiknam
- **Email:** contact@ahmadniknam.com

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

- **Framework:** Next.js 16 (App Router, Turbopack, static prerendering)
- **UI & Language:** React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme inline` tokens)
- **Typography:** Self-hosted via `next/font/google` (`Inter` and `JetBrains Mono`)
- **Hosting:** Vercel (static routes with response headers configured in `next.config.ts`)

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

Install dependencies from the lockfile:

```bash
npm ci
```

Start the local development server (use `-p 3001` if port `3000` is occupied):

```bash
npm run dev -- -p 3001
```

## Validation & Build Commands

```bash
npx tsc --noEmit   # TypeScript static type validation
npm run lint       # ESLint (core-web-vitals + TypeScript rules)
npm run build      # Next.js production build & static route generation
npm audit          # Read-only dependency vulnerability check
```

To preview the compiled production build locally:

```bash
npm run start -- -p 3001
```

## Deployment Architecture

The site deploys to **Vercel** from the GitHub `main` branch (`https://ahmadniknam.com`). All active routes (`/`, `/_not-found`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`) are statically prerendered with zero backend, database, API endpoints, forms, or client-side auth.

Legacy demo routes are preserved in `app/_samples/`, which Next.js App Router excludes from public routing so retired `/samples/*` URLs return `404`.

## Security Considerations

### Implemented Controls
- Static site architecture with no backend, database, auth, cookies, or user-input forms.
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
- No secrets, credentials, tenant identifiers, or internal employer infrastructure details are stored in source code.

### Recommended Future Improvements (Not Yet Implemented)
- Verify deployed response headers directly on `https://ahmadniknam.com` after each release (including checking for overlap with any Vercel platform header rules).
- Consider evolving CSP into a full nonce/hash-based policy with `default-src 'self'` after testing compatibility with Next.js hydration and optimized images.
- Replace profile-root GitHub URLs on individual project cards with direct repository links once confirmed.
- Enable GitHub branch protection, Dependabot alerts, and CI status checks (`tsc`, `lint`, `build`) on pull requests.

## Accessibility Considerations

- Dual-mode contrast-validated palette (`#65BFAF` on dark `#0B1120` / `#151E2D` surfaces; darkened `#256E64` / `#1E5C54` on light `#F1F5F9` / `#FFFFFF` surfaces; `#0B1120` ink on `#65BFAF` CTAs).
- Semantic landmarks, logical heading hierarchy, `aria-current="location"` on active navigation links, `aria-hidden="true"` on decorative SVGs, and `focus-visible` outlines.
- Global `@media (prefers-reduced-motion: reduce)` override; career timeline cards do not rely on scroll-locked opacity animations.
- Manual screen-reader, keyboard-only, and live multi-viewport verification should be performed before each production release.

## Maintenance Guidance

- Update career history, projects, skills, and contact links in `lib/portfolio-data.ts`.
- Keep color tokens centralized in `app/globals.css` and `lib/ds.ts`; update `app/opengraph-image.tsx` and `public/favicon.svg` if the brand palette changes.
- Keep `*.tsbuildinfo`, `.next`, `node_modules`, and `.env*` out of version control (`.gitignore`).
- Do not edit `next-env.d.ts` manually; it is managed by Next.js.
- Before removing any archived files in `app/_samples/`, `docs/archive/`, `components/web-design-services.tsx`, or `public/profile-ahmad-2026.jpg`, verify no external references require them.
