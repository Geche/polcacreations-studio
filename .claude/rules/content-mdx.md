---
description: MDX authoring conventions for /content
glob: content/**/*.{md,mdx}
---

# Content MDX Rules

These rules apply to every file under `/content/`.

## Frontmatter — case studies

Case studies live at `/content/work/<slug>.mdx`. Required frontmatter:

```yaml
---
title: "Project name as you'd say it out loud"
client: "Client name, or 'Personal project', or 'Confidential' if under NDA"
year: 2025
role: "Lead UX | Design Systems | Research | etc."
summary: "Under 200 chars. Used in cards, OG tags, and meta description."
coverImage: "/images/work/<slug>/cover.webp"
tags: ["fintech", "mobile", "design-systems"]
featured: false   # Show on landing page if true
publishedAt: "2025-03-15"
---
```

## Frontmatter — posts

Posts live at `/content/writing/<slug>.mdx`. Required frontmatter:

```yaml
---
title: "Post title"
publishedAt: "2025-03-15"
summary: "Under 200 chars."
tags: ["design", "fintech"]
---
```

## Body conventions

- **Lead with a one-sentence summary.** No "In this post we will explore..." preambles.
- **Headings**: H2 for main sections, H3 for subsections. Never skip levels. H1 is the title in frontmatter, not in the body.
- **Images**: use the `<Image />` component from `/components/mdx/`, never raw `![]()` markdown. Always include alt text. See `@.claude/rules/images.md`.
- **Code blocks** declare a language: ` ```ts` not ` ``` `.
- **Quotes**: only quote real, attributable sources. Don't invent statistics. Numbers need context and a source or qualifier like `(internal measurement)`.
- **Voice**: follows `@.claude/skills/polca-voice/SKILL.md`.

## Case study structure

A good case study follows this rough shape, in order:

1. **Context** — one paragraph: who the client was, what the product was, when this happened, what role you held
2. **Problem** — what was actually broken; quantified if possible
3. **Constraints** — regulatory, technical, organizational, timeline. Skip this and the work looks magical
4. **Approach** — what you did and why, not a methodology lecture
5. **Trade-offs** — what you cut, what you compromised on
6. **Outcome** — measured impact, with caveats. Honest about what you didn't ship
7. **What you'd do differently** — optional but builds credibility

A case study without sections 3, 5, and 7 reads like marketing copy.

## Available MDX components

Custom components exported from `/components/mdx/`:

- `<Image src alt width height />` — wraps next/image, enforces alt
- `<Callout type="note|warning|success">...</Callout>` — colored callout box
- `<Quote attribution="...">...</Quote>` — pull quote
- `<ImageRow>{children}</ImageRow>` — multi-image row
- `<Stat value="40%" label="conversion lift" source="internal" />` — big-number callout

Use these in MDX bodies. Plain markdown still works for everything else.

## Don't

- **Don't include unsourced numbers.** "Improved conversion 40%" without a baseline and timeframe is not a claim, it's noise
- **Don't write in marketing voice.** The site shows work, it doesn't sell
- **Don't include client logos** without explicit permission. Default to text descriptions of the client
- **Don't reproduce confidential UI** screenshots from work under NDA. Redact, abstract, or describe instead
- **Don't reuse the same opening pattern across posts.** Variety in lead sentences signals genuine writing
