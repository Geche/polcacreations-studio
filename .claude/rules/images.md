---
description: Image format, dimensions, and accessibility standards
glob: "**/*.{jpg,jpeg,png,webp,avif,svg}"
---

# Image Standards

## Formats

| Format | Use case | Notes |
|---|---|---|
| WebP | Photography, screenshots, case study covers | 80–85% quality. The default for everything visual |
| AVIF | Progressive enhancement | Handled automatically by next/image; you don't manually convert |
| SVG | Logos, icons, geometric illustrations | Optimize via SVGO before commit |
| PNG | Only when transparency is needed and SVG won't work | Rare |
| JPEG | Never in committed assets | Convert to WebP before committing |

## Dimensions

- **Hero / above-the-fold**: 2400×1600 source, served responsive via next/image
- **Case study cover**: 1600×1000
- **Inline screenshots**: 1600 wide max
- **Avatars and small thumbs**: 400×400 square
- **OG images**: 1200×630 exactly (Open Graph spec)

## Naming and paths

- **kebab-case only**: `equity-onboarding-cover.webp`, never `EquityOnboarding.WEBP`
- **Per-project folders**: `/public/images/work/<project-slug>/<image-name>.webp`
- **Per-post folders**: `/public/images/writing/<post-slug>/<image-name>.webp`
- **Generic UI assets**: `/public/images/ui/<name>.svg`

## Alt text

1. **Describe what's in the image**, not "image of". "Six-step onboarding flow showing ID capture and KYC verification" not "Image showing the onboarding"
2. **Decorative images get `alt=""`** (empty string). Omitting alt entirely means screen readers read the filename, which is worse

## In Next.js

Use the `<Image />` component, never `<img>`:

```tsx
import Image from 'next/image'

<Image
  src="/images/work/equity-onboarding/hero.webp"
  alt="Six-step onboarding flow showing ID capture and KYC verification"
  width={1600}
  height={1000}
  priority={false}
  sizes="(max-width: 768px) 100vw, 1200px"
/>
```

- `priority={true}` reserved for one image per page (the hero)
- `sizes` matters for performance. Without it, the browser downloads the largest variant on every viewport
- `width` and `height` are required to prevent CLS

## Optimization checklist before commit

- WebP at 80–85% quality
- File size under 300KB for screenshots, under 100KB for thumbs
- SVGs run through SVGO
- No images committed to `/content/` — they go in `/public/images/`

## Don't

- **Don't commit JPEG.** Convert to WebP first
- **Don't use `<img>` directly** unless documenting why next/image won't work
- **Don't ship a hero image over 400KB.** It will fail Core Web Vitals on 3G
- **Don't omit alt text.** Empty string is acceptable for decorative; omission is not
