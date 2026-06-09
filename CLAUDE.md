# Polcacreations Studio

A creative studio site showcasing UX, UI, and product design work. Long-form case studies, occasional writing, contact.

## Owner

Lawrence Chege. Senior UX/UI Designer at Equity Bank Kenya, based in Nairobi.

## Status

Pre-scaffold. PROJECT_SPEC.md does not exist yet. Before any code is written, run the `spec-before-code` skill or invoke `/office-hours` from gstack. Do not skip this step.

## Template origin

The visual baseline is an HTML/SCSS template at `/template-source/polcacreations/` — originally an agency/studio multipage template. It includes pages this project does NOT need (team, multiple service detail pages, FAQ, five home variants). The first task after scoping is to **decide which template pages map to this project's routes and which get cut**.

## Design tokens (brand palette + template typography)

Colors come from the brand logo SVGs in `/public/brand/`. The template's original orange-on-black palette is not used — the brand is **aubergine and gold**. Typography is borrowed from the template because it has a solid scale and the brand has no published type system.

**Colors** (dark theme by default — the brand's "dark" is aubergine, not pure black):

- Primary brand dark: `#24083f` (aubergine) — used as dark-theme bg AND as dark text on light
- Primary accent: `#c8a84b` (gold) — for CTAs, headings, hover states, the logomark
- Secondary accent: `#9b7e35` (dark gold) — gradient companion and strong borders
- Gradient (`bg-gold-gradient`): linear, `#c8a84b → #9b7e35` at 135deg — for button hover fills
- White: `#ffffff` — body text on dark theme
- Light theme bg: `#ffffff`; light theme text: `#24083f` (aubergine, not pure black)

**Typography**: Inter (via `next/font/google`), weights 400/500/600/700. Display sizes intentionally large:

- H1: 100px / 130px (desktop only — use `display-fluid` clamp on real headings)
- H2: 55px / 70px · H3: 40px / 50px · H4: 24px / 34px · H5: 20px / 30px · H6: 16px / 24px
- Body: 16px / 30px weight 400 · Links/buttons: 16px / 18px weight 500

**Buttons**: pill-shaped (50px radius), 16px/32px padding, weight 700, UPPERCASE, 1px border. Hover fills with gold gradient slide animation left-to-right.

**Contrast story** (all WCAG 2.1 ratios computed):

- White on aubergine: 17.77:1 (AAA) ✓
- Gold on aubergine: 7.75:1 (AAA) ✓
- Aubergine on white: 17.77:1 (AAA) ✓
- Gold on white: 2.29:1 — FAILS even AA Large. Never use gold for text on light theme; gold is for CTAs (with aubergine fill), accents, and hover states only on light

See `@.claude/rules/design-tokens.md` for the full reference and the `@theme` block in `app/globals.css` for the encoded version (this project uses Tailwind v4, which declares tokens in CSS — there is no `tailwind.config.ts`). Logo SVGs are in `/public/brand/`.

## Stack

- **Framework**: Next.js 15+, App Router, TypeScript, React Server Components by default
- **Styling**: Tailwind CSS with custom tokens (config seeded from template)
- **Content**: MDX files under `/content/`. See `@.claude/rules/content-mdx.md`
- **Images**: WebP/AVIF via `next/image`. See `@.claude/rules/images.md`
- **Voice**: see `@.claude/skills/polca-voice/SKILL.md`
- **Deploy**: Dokploy on a self-hosted VPS, behind Traefik. Defer to the user-level `nextjs-dokploy-deploy` skill for the Dockerfile, .dockerignore, and env split

## Routes (draft — confirm in PROJECT_SPEC.md)

Mapped from the template's pages, with the agency-template cuts noted:

| Route             | Maps from template                 | Notes                                                                            |
| ----------------- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `/`               | `index.html` (dark)                | Sections: banner, agency, portfolio, offer, testimonial, blog, next-page, footer |
| `/work`           | `our-projects.html`                | Project index with filter                                                        |
| `/work/[slug]`    | `project-single.html`              | Individual case study                                                            |
| `/writing`        | `blog.html`                        | Notes and essays                                                                 |
| `/writing/[slug]` | `blog-single.html`                 | Individual post                                                                  |
| `/about`          | `about-us.html` + `our-story.html` | Merge into one page                                                              |
| `/contact`        | `contact-us.html`                  | Form + direct email                                                              |

**Cut from template**: `our-teams.html`, `team-single.html` (you're solo), `service-single.html` (services live on /about, not a separate detail tree), `client-feedback.html` (testimonials live on home/about), `faq.html` (overkill for a portfolio), the four other home variants and all `-light` versions of pages (the toggle is a runtime concern, not a separate route).

## Commands

- Install: `pnpm install`
- Dev: `pnpm dev`
- Build: `pnpm build`
- Lint: `pnpm lint --fix`
- Type check: `pnpm typecheck`
- Test: `pnpm test`
- Format: `pnpm format`
- Build Docker locally: `docker build -t polca --build-arg NEXT_PUBLIC_SITE_URL=http://localhost:3000 .`

## Constraints

- Lighthouse target: 90+ on performance and accessibility (downgraded from 95+ because of the heavy display typography and image-rich layout; 95+ is achievable but requires more aggressive image optimization and lazy-loading than v1 needs)
- Core Web Vitals must pass on mobile. Audience partly on 3G/4G in East Africa
- WCAG 2.2 AA: real keyboard navigation, real focus states, contrast verified — the brand palette has strong inherent contrast (white-on-aubergine and aubergine-on-white both hit AAA). The one rule that follows from the math: **gold cannot be used as text fill on white backgrounds** (2.29:1 fails AA). Gold is for CTAs, accents, hover states, and headings on dark only
- No tracking pixels in v1. Self-hosted analytics later
- Bundle size budget: under 200KB JS for landing page (gzip). The custom-cursor effect in the template adds weight; consider dropping it or making it opt-in
- The custom cursor in the template is a notable performance and accessibility liability on mobile and for users with motion sensitivity. **Default to disabled on touch devices and behind `prefers-reduced-motion`.**

## Theming

The template is dark-by-default with a light variant. For v1:

- Default theme: dark (matches `index.html`)
- Light theme: optional toggle, persisted in localStorage, respects `prefers-color-scheme` on first visit
- Implement via a `data-theme="light"` attribute on `<html>` and CSS custom properties, not class-based variants (the template uses class variants like `.home-light` which is harder to maintain in React)

## Audience

- **Primary**: hiring managers and design leads at fintech and product companies
- **Secondary**: peers in the African design and product community
- **Excluded**: general public looking for design tutorials or templates

## Out of scope (v1)

- Login or accounts
- Comments
- Search (Algolia, MeiliSearch, etc.)
- Newsletter signup form (link to external service instead)
- E-commerce or paid downloads
- Multi-language content
- Real-time features
- The template's custom cursor effect (drop unless explicitly requested for v2)
- The template's preloader animation (jQuery-driven, not needed in a React app)

## Don't

- **Don't regenerate the visual design.** The template at `/template-source/polcacreations/` is the design baseline. Read it, port the structure, use the tokens
- **Don't port jQuery code.** The template uses jQuery for animations, sliders (Swiper), cursors, and scroll effects. Use React-native alternatives: Framer Motion or CSS animations for motion, Swiper React (separate package) for sliders, react-intersection-observer for scroll triggers
- **Don't add Vercel-only features.** No edge runtime, no Vercel revalidation API. Standalone build runs on Dokploy
- **Don't invent project content.** Case studies, client names, screenshots, and metrics come from me
- **Don't add a CMS.** v1 is MDX in git
- **Don't bypass the spec.** If `PROJECT_SPEC.md` is missing, that's the first deliverable
- **Don't fight the plugins.** gstack, Superpowers, Frontend Design own the workflow
- **Don't commit `.env*` files.** Build args go in Dokploy "Build Args", runtime env in "Environment"

## Plugins and skills assumed installed

At user level (`~/.claude/`):

- Superpowers (skills: brainstorming, TDD, debugging, code review)
- Frontend Design by Anthropic
- Code Review by Anthropic (`/code-review`)
- Security Guidance
- Claude-Mem
- gstack (specialist commands)
- `nextjs-dokploy-deploy` skill
- `spec-before-code` skill

## First session

1. Read this file, the rules under `.claude/rules/`, the template at `/template-source/`, and the brand logos in `/public/brand/`
2. Trigger `spec-before-code`. Approve the spec section by section. Commit `PROJECT_SPEC.md`
3. Read `/template-source/polcacreations/index.html` end to end — that's the homepage you're porting structurally (but not coloring)
4. Compare the route table above to your spec and confirm cuts
5. Verify the `@theme` block in `app/globals.css` matches `@.claude/rules/design-tokens.md`. Both encode the aubergine/gold brand, not the template's orange/black (Tailwind v4 — tokens live in CSS, not a `tailwind.config.ts`)
6. Scaffold the Next.js project with `output: 'standalone'`. Load Inter via `next/font/google`
7. Set up `<html data-theme="dark">` as the default. The theme toggle is a v1 feature
8. Stop. Hand control back. Do not build pages until the spec, tokens, and brand assets are wired
