# Polca Creations Studio — Project Spec (v1)

Status: **approved 2026-06-08**. This spec governs the first build increment. It was
produced through the brainstorming workflow and supersedes the draft route table in
CLAUDE.md where the two differ (differences are called out in §9).

## 0. v1 thesis

A lean, fast, dependency-light **structural shell**. No case-study or writing content
exists yet, so v1 ships the pages that can be genuinely *finished* without that content
(`/`, `/about`, `/contact`) plus honest "coming soon" stubs for the content-driven
routes. The content pipeline (MDX, detail pages, cards) is a deliberate *later*
increment, designed against a real first case study rather than guessed at now.

Guiding constraints (from CLAUDE.md and `.claude/rules/`):

- Visual baseline is the template at `/template-source/`. **Do not regenerate the design** —
  port structure, apply the aubergine/gold tokens.
- Brand is **aubergine (`#24083f`) + gold (`#c8a84b`)**, never the template's orange/black.
- Audience partly on 3G/4G in East Africa → performance is a first-class requirement.
- No jQuery, no GSAP, no Bootstrap, no custom cursor, no preloader.

## 1. Scope & routes

| Route | v1 status | Built from |
|---|---|---|
| `/` | **Build** — lean home | `index.html` (banner / agency / offer / next-page) |
| `/about` | **Build** | `about-us.html` + `our-story.html`, merged |
| `/contact` | **Build** — `mailto:`-based | `contact-us.html` |
| `/work` | **Stub** — "coming soon" | — |
| `/writing` | **Stub** — "coming soon" | — |
| `/work/[slug]` | **Not in v1** | deferred |
| `/writing/[slug]` | **Not in v1** | deferred |
| 404 | **Build** — `not-found.tsx` | `404.html` |

**Cut entirely** (per CLAUDE.md): team pages, `service-single`, `client-feedback`,
`faq`, the four alternate home variants, all `-light` page variants, the sponsor/client
logo strip, the newsletter form.

**Deferred to later increments (explicitly NOT in v1):**

- MDX content pipeline (`@next/mdx` + frontmatter parsing)
- `/work` and `/writing` index templates (real grids)
- `/work/[slug]` and `/writing/[slug]` renderers
- MDX components: `Image`, `Callout`, `Quote`, `ImageRow`, `Stat`, `CodeBlock`
- `ProjectCard`, `PostCard`
- Contact form backend (real submission pipeline)
- Self-hosted analytics
- OG image generation

## 2. Home composition

```
Hero → StudioIntro → Services → ContactCTA → Footer
```

Every section uses real, content-independent copy. **No** portfolio grid (nothing to
feature), **no** testimonials (none exist — CLAUDE.md says omit), **no** writing strip
(no posts), **no** sponsor logos (clients under NDA). A confident lean page reads better
than placeholders advertising absence.

## 3. File structure

```
app/
  layout.tsx          # <html data-theme>, Inter, no-flash theme script
  page.tsx            # home
  about/page.tsx
  contact/page.tsx
  work/page.tsx       # ComingSoon stub
  writing/page.tsx    # ComingSoon stub
  not-found.tsx
  sitemap.ts
  robots.ts
components/
  layout/   Header.tsx   Footer.tsx   ThemeToggle.tsx
  sections/ Hero.tsx   StudioIntro.tsx   Services.tsx   ContactCTA.tsx
  ui/       Button.tsx   Container.tsx   Section.tsx   ComingSoon.tsx
hooks/      useInView.ts
lib/        site.ts     # nav links, email address, social links — single source of truth
```

Conventions per `.claude/rules/components.md`: PascalCase files, one component per file,
Server Components by default, `'use client'` only where interaction requires it
(`ThemeToggle`, `Header` scroll state).

## 4. Components (v1 only)

**Build now:**

- **Header** — sticky top nav; transparent over hero, solid (with border) when scrolled.
  Scrolled state detected via an `IntersectionObserver` sentinel on the hero, **not**
  scroll listeners. Logo left (`full-logo-alt-white.svg`; `logomark-white.svg` on mobile),
  nav center, CTA + `ThemeToggle` right. Mobile: hamburger → full-screen offcanvas menu.
- **Footer** — brand/intro, nav column, contact, social row. **Newsletter omitted.**
- **ThemeToggle** — two-state, persists `localStorage['polca-theme'] = dark|light`,
  reads `prefers-color-scheme` on first visit. Applies `data-theme` to `<html>`.
- **Button** — variants `primary | secondary | ghost`; CSS pseudo-element slide-fill hover
  (no JS); renders `<a>`/`next/link` when `href` is present, else `<button>`.
- **Container** — `mx-auto w-full max-w-[1320px] px-4 lg:px-8`.
- **Section** — consistent vertical rhythm (120px desktop / 60px mobile).
- **Hero** — large `display-fluid` H1 (`clamp(48px, 8vw, 100px)`), sub-title, intro,
  primary CTA.
- **StudioIntro** — two-column (image + headline/body) plus a small stat row
  (years, focus areas). No fabricated client/project counts.
- **Services** — list of service areas (Product, Design Systems, UX Research). Keeps the
  template's `.light` visual reversal even on the dark site (per components.md).
- **ContactCTA** — large CTA in the template's `next-page` style, pointing at `/contact`.
- **ComingSoon** — shared stub body used by `/work` and `/writing`.

**Hook:** `useInView` — thin `IntersectionObserver` wrapper for scroll-reveal.

**Deferred** (do not build in v1): `ProjectCard`, `PostCard`, `PortfolioGrid`,
`Testimonial`, `Writing`, all MDX components, project/post header–body–footer renderers.

## 5. Theming

- `data-theme` attribute on `<html>`, **dark by default**.
- CSS custom properties already defined in `app/globals.css` (`--bg`, `--fg`, `--accent`,
  `--border`, `--muted`) under `:root, [data-theme="dark"]` and `[data-theme="light"]`.
- A small **inline no-flash script** in `<head>` (in `layout.tsx`) sets `data-theme` from
  `localStorage` / `prefers-color-scheme` before first paint, to avoid a theme flash.
- Components consume theme via the CSS variables, not class-based dark variants.

## 6. Motion — CSS-only

- `useInView` toggles a `.is-visible` reveal class as sections enter the viewport; CSS
  handles the fade/translate. (~1KB, no animation dependency.)
- Button slide-fill, hover, and focus transitions are pure CSS.
- `@media (prefers-reduced-motion: reduce)` disables transforms/transitions.
- **No** custom cursor, **no** preloader, **no** GSAP/jQuery/Framer Motion in v1.
  (Framer Motion may be reconsidered later when work grids/case studies want choreography.)

## 7. Accessibility & performance

- **WCAG 2.2 AA.** Real keyboard navigation, visible `focus-visible` rings
  (`gold-glow-strong`), a skip-to-content link, semantic landmarks, ARIA labels on
  icon-only buttons.
- **Gold is never used as text on white** (2.29:1 — fails AA). Gold = CTAs, accents,
  hover states, and headings on dark only.
- `next/image` for all raster imagery; logos stay SVG. Per `.claude/rules/images.md`.
- **Targets:** Lighthouse 90+ performance and accessibility; landing-page JS under 200KB
  gzip (trivially met with the CSS-only approach); Core Web Vitals pass on mobile.

## 8. SEO

- Per-page `metadata` (title + description) for all five live routes.
  `metadataBase` is already configured in `layout.tsx`.
- `sitemap.ts` and `robots.ts` (App Router route handlers) list **live routes only** —
  the `[slug]` routes don't exist yet.
- OG image generation deferred; v1 relies on metadata defaults.

## 9. Known doc drift & tooling gaps (flagged, to resolve as follow-ups)

These are inconsistencies in the *existing* repo docs, recorded here rather than silently
worked around:

1. **Tailwind config location.** CLAUDE.md and `.claude/rules/design-tokens.md` reference
   a `tailwind.config.ts`, but the project uses **Tailwind v4** with tokens declared in
   `app/globals.css` via `@theme`. There is no config file and one should not be
   reintroduced. **The `@theme` block in `globals.css` is the single source of truth for
   tokens.** Follow-up: update CLAUDE.md + design-tokens.md to say so.
2. **Missing npm scripts.** CLAUDE.md documents `typecheck`, `format`, and `test`
   commands that are absent from `package.json`. v1 adds `typecheck` (`tsc --noEmit`) and
   `format` (Prettier). A test runner (Vitest) is deferred — the only v1 logic worth
   testing is `useInView` and the theme helper; the implementation plan will decide
   whether to add it now or with the content pipeline.

## 10. Definition of done (v1)

- [ ] `/`, `/about`, `/contact` built and styled to the template structure with brand tokens
- [ ] `/work`, `/writing` render the `ComingSoon` stub
- [ ] `not-found.tsx` styled
- [ ] Header (with scroll state + offcanvas), Footer, ThemeToggle working
- [ ] Theme toggle persists and has no flash on load
- [ ] CSS-only reveals; `prefers-reduced-motion` respected
- [ ] Keyboard nav, focus states, skip link, contrast all verified
- [ ] `sitemap.ts` + `robots.ts` present
- [ ] `pnpm build` clean; `tsc --noEmit` clean; Lighthouse 90+ perf/a11y on home
- [ ] No new runtime dependencies beyond what CSS-only motion requires (i.e. none)
