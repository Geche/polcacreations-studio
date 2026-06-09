---
description: Design tokens — colors from the brand SVGs, typography from the template
glob: "**/*.{ts,tsx,jsx,js,css,scss,mdx}"
---

# Design Tokens

Colors come from the brand logo files in `/public/brand/`. Typography is borrowed from the template at `/template-source/polcacreations/assets/scss/base/_typography.scss` because the brand has no published type system and the template's scale is solid.

If you change a token, change the `@theme` block in `app/globals.css` and this file in the same commit. (This project uses Tailwind v4, which declares tokens in CSS — there is no `tailwind.config.ts`.) Drift between them is the most common source of design regressions.

## Brand colors (from /public/brand/Main-Logo.svg)

The brand is **aubergine and gold**, not orange and black. Pure black is not used; the brand's "black equivalent" is deep aubergine `#24083f`.

### Aubergine — the brand dark color

- `aubergine.800` — `#24083f` (DEFAULT) — base brand color, used as dark-theme background AND as dark text on light backgrounds
- `aubergine.700` — `#2d0b56` — slightly lighter, used for raised cards on dark
- `aubergine.900` — `#1a0530` — slightly darker, used for recessed surfaces
- `aubergine.950` — `#10031c` — deepest, footer or modal scrim
- Full ramp 50-950 available in the `@theme` block of `app/globals.css` for opacity-free alternatives

### Gold — the accent

- `gold.500` — `#c8a84b` (DEFAULT) — the dominant gold, used for accents, CTAs, hover states
- `gold.700` — `#9b7e35` — darker gold, used for gradient companion and as the strong border on dark theme
- Use the gradient `bg-gold-gradient` (linear, light gold to dark gold at 135°) for hero buttons and feature emphasis — this matches the gradient observed in the logo

### Supporting

- `white` — `#ffffff` — text on dark theme; logo white variant fills
- `border.DEFAULT` — `rgba(200, 168, 75, 0.2)` — subtle gold-tinted border on dark
- `border.strong` — `#9b7e35` — gold border for emphasis
- `border.light` — `#e8e0d0` — warm off-white border for light theme (avoid pure `#d9d9d9` from template; it reads cold next to gold)
- `muted.DEFAULT` — `rgba(255,255,255,0.65)` — muted text on dark
- `muted.dark` — `#5a4a30` — muted text on light (aubergine-gold blend)

## Contrast — what passes, what doesn't

Computed ratios (WCAG 2.1):

| Foreground | Background | Ratio | AA Normal | AA Large | AAA Normal |
|---|---|---|---|---|---|
| White | Aubergine | 17.77:1 | ✓ | ✓ | ✓ |
| Gold 500 | Aubergine | 7.75:1 | ✓ | ✓ | ✓ |
| Gold 700 | Aubergine | 4.60:1 | ✓ | ✓ | ✗ |
| Aubergine | White | 17.77:1 | ✓ | ✓ | ✓ |
| Gold 500 | White | 2.29:1 | ✗ | ✗ | ✗ |
| Gold 700 | White | 3.87:1 | ✗ | ✓ | ✗ |

**Rules that follow from the math:**

- On dark theme: white for body, gold for headings/accents/CTAs. Both safe.
- On light theme: aubergine for body and headings, gold ONLY for accents on large elements (CTA buttons with filled aubergine background, decorative dividers, hover underlines). NEVER gold for body text, navigation links, or small text on white.
- The gold gradient (`bg-gold-gradient`) is for button fills, not text. Same contrast rules as flat gold.

## Theme switching

Use a `data-theme` attribute on `<html>`, switched via JS, persisted in localStorage:

```css
:root, [data-theme="dark"] {
  --bg: #24083f;          /* aubergine.800 */
  --fg: #ffffff;
  --accent: #c8a84b;      /* gold.500 */
}

[data-theme="light"] {
  --bg: #ffffff;
  --fg: #24083f;
  --accent: #c8a84b;      /* same accent both themes */
}
```

Tailwind's `darkMode: ['class', '[data-theme="dark"]']` picks this up. Use `bg-bg text-fg` in components for theme-aware backgrounds; the variables resolve to the right value based on the active theme.

## Typography

### Family
- `--font-sans` — `Inter` via `next/font/google` (NOT the template's `@import` URL — Next.js font loader is required for proper performance)
- Weights to load: 400 (body), 500 (links), 600 (h3-h6), 700 (display, h2, buttons)
- Subsets: `latin`. No need for extended Latin or Cyrillic unless content demands

### Scale (from template's _typography.scss)

| Token | Size / Line-height | Use |
|---|---|---|
| `display` | 100px / 130px | H1, hero (desktop only) |
| `display-alt` | 75px / 85px | Lighter hero variant |
| `h2` | 55px / 70px | Section titles |
| `h3` | 40px / 50px | Subsection titles |
| `h4` | 24px / 34px | Card titles |
| `h5` | 20px / 30px | Small headings |
| `h6` | 16px / 24px | Eyebrow labels |
| `primary` | 20px / 30px | Lead paragraph |
| `secondary` | 28px / 38px | Pull-quotes |
| `body` | 16px / 30px | Default body |
| `link` | 16px / 18px | Links, buttons |
| `tertiary` | 14px / 24px | Small text, metadata |

The 100px display is **desktop-only**. Use `display-fluid` for responsive headings: `clamp(48px, 8vw, 100px)`.

## Buttons

The template's pill shape (50px radius), UPPERCASE, 700 weight, 16/32 padding still applies. Color variants now:

| Variant | Border | Text | Fill on hover |
|---|---|---|---|
| `primary` | `gold.500` | `gold.500` | Fills with `bg-gold-gradient`, text turns `aubergine.800` |
| `secondary` | `gold.700` (subtle) | `white` (dark theme) / `aubergine.800` (light) | Fills with `gold.500`, text turns `aubergine.800` |
| `ghost` | transparent | `gold.500` | Underline appears, no fill |

Preserve the slide-fill hover animation from the template (CSS pseudo-element, not JS).

## Spacing, shadows, motion

- Section vertical padding: `120px` desktop, `60px` mobile (Tailwind: `py-section-y-sm lg:py-section-y`)
- Container max-width: `1320px`
- Default transition: `300ms ease-in-out`
- Button slide-fill: `600ms ease`
- Shadows: `gold-glow` (subtle, for hover lift on dark) and `gold-glow-strong` (for focus/active)

## What NOT to use from the template

- The orange `#ff7425` — replaced by gold. Don't use orange anywhere
- Pure black `#000000` — replaced by aubergine. Don't use pure black for backgrounds
- Custom cursor — drop
- Bootstrap grid — use Tailwind grid/flex
- Font Awesome — use lucide-react or per-icon imports

## Logo files (in /public/brand/)

| File | Use |
|---|---|
| `main-logo.svg` | Master file with all four colors. Don't use directly; use one of the specific variants below |
| `full-logo.svg` | Full wordmark, color, on light backgrounds |
| `full-logo-alt.svg` | Full wordmark, color, alternate layout |
| `full-logo-alt-white.svg` | Full wordmark, white, on dark backgrounds (use as the primary logo for the dark site) |
| `logo-black.svg` | Logotype only, aubergine, on light backgrounds |
| `logo-white.svg` | Logotype only, white, on dark backgrounds |
| `logomark.svg` | Mark only (no wordmark), color |
| `logomark-white.svg` | Mark only, white |

For the dark-theme site:
- Header (desktop): `full-logo-alt-white.svg`
- Header (mobile): `logomark-white.svg`
- Footer: `full-logo-alt-white.svg`
- Favicon source: `logomark.svg` (export to ICO/PNG via your build)
- OG image source: `main-logo.svg` (with brand background)
