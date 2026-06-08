---
description: Component inventory mapped from the template — what to build, what to skip, naming and structure conventions
glob: "**/components/**/*.{tsx,ts}"
---

# Components

Inventory of components needed for v1, mapped from the template's HTML sections in `/template-source/polcacreations/index.html`.

## Layout components

Built once, reused everywhere.

### `<Header />` (from `.header`, `.navbar`)
- Sticky top navigation, transparent on hero, solid (with border) when scrolled
- Logo left, nav links center, CTA button right
- Mobile: hamburger opens a full-screen offcanvas menu
- The template uses `.navbar-active` class for the scrolled state — implement via `IntersectionObserver` on the hero, not scroll listeners
- Theme toggle lives here

### `<Footer />` (from `.footer`)
- Multi-column: brand/intro, services list, contact, social
- Bottom row: copyright + secondary links
- Newsletter form in template — **omit in v1** (out of scope), or link to external service

### `<ThemeToggle />`
- Two-state toggle, persists in localStorage as `polca-theme=dark|light`
- Reads `prefers-color-scheme` on first visit if no stored preference
- Applies `data-theme="light"` to `<html>`; CSS custom properties switch under that selector

## Page sections (home, in order)

### `<Hero />` (from `.banner`)
- Massive H1 (use `display` token, 100px clamping down on mobile)
- Sub-title and intro paragraph
- Primary CTA button
- Optional: animated text strips on left/right edges (the template has scrolling text rails — port if doing so doesn't bloat the bundle)

### `<AgencyIntro />` (from `.agency`)
Likely rename to `<About />` or `<StudioIntro />` for a solo portfolio
- Two-column: image left, headline + body right
- Stats row (clients, projects, years)

### `<PortfolioGrid />` (from `.portfolio`)
- Featured work cards. The template has TWO portfolio styles:
  - Grid (alt-wrapper): images with hover overlay revealing title and category
  - Sliding text marquee with project titles (`.portfolio__text-slider`)
- Pick one for home; use the grid on `/work`

### `<Offer />` / `<Services />` (from `.offer`)
- Services list with CTA. Light-theme section by default in the template (note `.light` class) — preserve this visual reversal even when overall site is dark
- Solo designer version: list of service areas (Product, Design Systems, UX Research) not separate detail pages

### `<Testimonial />` (from `.testimonial`)
- Quote slider. The template uses Swiper.js — use `swiper/react` package
- For v1, two or three testimonials is enough; don't fabricate
- If you don't have testimonials yet, omit the section

### `<Writing />` (from `.blog`)
- Recent posts, 3-up grid
- Each card: image, date, category, title, excerpt

### `<NextPageCTA />` (from `.next-page`)
- Large CTA to /contact or /work
- Big arrow, primary color accent

## Project / case study components

### `<ProjectCard />`
- Used in `/work` grid and on home `<PortfolioGrid />`
- Props: `slug`, `title`, `client`, `coverImage`, `tags`
- Hover: overlay reveals title + tags, image scales

### `<ProjectHeader />` (from `.project-single`)
- Large title, metadata row (client, year, role), cover image

### `<ProjectBody />`
- MDX renderer with custom components for callouts, image rows, pull-quotes

### `<ProjectFooter />`
- Previous / Next project navigation
- Back to /work link

## Writing components

### `<PostCard />`
- Used in `/writing` index and home `<Writing />` section
- Props: `slug`, `title`, `summary`, `publishedAt`, `tags`

### `<PostHeader />` and `<PostBody />`
- Similar to project equivalents, leaner metadata

## MDX components

These render inside MDX bodies. Export from a single `components/mdx/index.tsx`:

- `<Image />` — wrapper around `next/image` enforcing alt text
- `<Callout type="note|warning|success" />` — colored box with icon
- `<Quote />` — pull quote with optional attribution
- `<ImageRow>` — multi-image row (2-up, 3-up)
- `<Stat value="40%" label="conversion lift" />` — big number with context
- `<CodeBlock language="ts">` — syntax-highlighted code

## UI primitives

### `<Button />`
Variants from `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--tertiary`. Single component with `variant` prop. Preserve the slide-fill hover animation via pseudo-element CSS.

```tsx
type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
  href?: string  // renders as Link if present, else button
  children: React.ReactNode
}
```

### `<Container />`
Max-width wrapper. Replaces Bootstrap's `.container` / `.container-fluid`. Tailwind: `mx-auto w-full max-w-screen-xl px-4 lg:px-8`.

### `<Section />`
Section wrapper with consistent vertical padding. Tailwind: `py-16 lg:py-24` for normal sections, `py-24 lg:py-32` for hero.

## Naming and structure

```
components/
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ThemeToggle.tsx
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── PortfolioGrid.tsx
│   ├── Services.tsx
│   ├── Testimonial.tsx
│   ├── Writing.tsx
│   └── NextPageCTA.tsx
├── cards/
│   ├── ProjectCard.tsx
│   └── PostCard.tsx
├── mdx/
│   ├── index.tsx        # exports the components map
│   ├── Image.tsx
│   ├── Callout.tsx
│   ├── Quote.tsx
│   ├── ImageRow.tsx
│   └── Stat.tsx
└── ui/
    ├── Button.tsx
    ├── Container.tsx
    └── Section.tsx
```

## Conventions

- **PascalCase** for component files. `ProjectCard.tsx`, not `project-card.tsx`
- **One component per file**, default export plus type export
- **Props typed inline** for simple components, in a `Props` type for complex ones
- **Server components by default**. Add `'use client'` only when interaction is needed (`<ThemeToggle />`, `<Header />` for scroll state, sliders)
- **No prop drilling beyond two levels**. If a deeper component needs context, use React Context locally, not globally
- **Accessibility checked before commit**: keyboard nav works, focus visible, ARIA labels on icon-only buttons, alt text on images

## What NOT to build

- Team components (`<TeamMember />`, etc.) — you're solo
- Service detail pages — services live on /about or home
- Newsletter signup form — out of scope
- Custom cursor — drop
- Preloader — drop (Next.js handles loading with Suspense, not jQuery preloaders)
- FAQ accordion — out of scope unless needed for one specific case study
