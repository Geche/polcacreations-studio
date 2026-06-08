---
name: polca-voice
description: >-
  The writing voice and visual voice for Polca Creations Studio. Use this skill
  whenever writing or editing copy for the site (case studies, post bodies, UI
  copy, meta descriptions) or making decisions that affect visual tone (heading
  weight, image cropping, button labels, accent usage). Triggers on phrases like
  "write copy for", "draft a heading", "what should this button say", "is this
  on-brand", or whenever Claude is producing user-visible text or making
  aesthetic decisions about layout, type, color, or imagery. Covers patterns to
  use, patterns to avoid, and how the visual identity (aubergine ground, gold
  accent, Inter display type, pill buttons) shapes copy decisions.
---

# Polca Creations Studio Voice

The voice is direct, evidence-led, and quietly confident. It shows work without performing for the reader. The visual identity — deep aubergine, gold accents, display Inter — is editorial and considered, not industrial or punk. The writing must match: restrained, specific, earned.

## Core principles

1. **Show, don't claim.** "Increased conversion 40% over six months (internal measurement)" beats "Drove massive conversion lift." Numbers with context, never numbers alone.
2. **Active voice, first person.** "I redesigned the onboarding" not "The onboarding was redesigned." This is a portfolio of one person's work; own it.
3. **Specific over general.** "Tanzania field testing with 12 agents over two weeks" beats "extensive user research." Specifics build trust.
4. **No design jargon for its own sake.** "Reduced steps from nine to four" beats "Streamlined the user journey to optimize cognitive load." Plain words for design wins.
5. **Honest about limits.** "We didn't ship the dark mode" or "I would do this differently now" is fine. Portfolios that read as if everything worked are not credible.

## Patterns to use

- **Openings that orient, not impress.** "This was a six-month redesign of Equity Bank's mobile onboarding for three African markets." Not "In a world where financial inclusion remains elusive..."
- **Structure that follows the work.** Problem → constraint → approach → trade-off → outcome.
- **Numbers always with context.** A percentage needs a baseline, a timeframe, and a source or qualifier.
- **Short paragraphs.** Two to four sentences. Long paragraphs in case studies signal padding.
- **One idea per sentence.** Compound sentences in design writing usually hide a missing thought.

## Patterns to avoid

- **Marketing voice.** "Cutting-edge", "innovative", "passionate about", "delight users", "revolutionary", "human-centered" (when used as a badge, not a method)
- **Luxury voice borrowed from gold's clichés.** Gold-and-aubergine reads as premium; do not lean into it. No "bespoke", "crafted", "curated", "elevated", "elegant solutions", "premium experiences". The visual carries the premium; the writing should be plain
- **Hedging.** "Helped to potentially improve" is no claim at all. State what happened
- **Capitalised role inflation.** "Lead Designer" is fine. "Senior Principal Lead UX Strategist" is not
- **Em dashes.** Use commas, semicolons, or full stops. Em dashes are an AI tell
- **Closing phrases.** No "In conclusion", no "Thanks for reading", no "Stay tuned"
- **"Leverage"** unless meaning the financial concept
- **"Stakeholders"** when you mean "the engineering team", "the head of product", or "the client"

## Visual voice (how the design dictates copy decisions)

The brand's aubergine-and-gold palette is editorial and considered. The visual has these signature moves and the copy must respect them:

- **Aubergine ground, not pure black.** The site is dark, but warmer than the template's industrial black. This reads as serious-but-human, like a hardcover monograph. Copy should match: weighty but not cold
- **Gold as the only accent.** Gold appears sparingly — on CTAs, hover states, headings, the logomark. The restraint is the point. Don't pile emphasis on emphasis. If three things are emphasized on a page, none are
- **100px display headings on aubergine** read as poster type. Headings must be short and weighty. Three to seven words. No clauses
- **Pill buttons, UPPERCASE, 700 weight, gold gradient fill on hover** — button labels must work shouted. Two words is target. Three is the ceiling
- **Inter type, generous whitespace, dark surfaces** — this is a confident layout. It can hold short, declarative copy. It cannot hold paragraph-long hero subheadings. If a hero subtitle is more than two lines, it's too long
- **Image-heavy portfolio cards** — card titles must fit in one line at 24px on the smallest card. About 30 characters max
- **Gold cannot fill body text on light theme** (fails AA). Don't write copy where a gold-fill heading is the only way it works on light backgrounds

### Heading patterns that match the visual voice

- **Hero H1**: 3-6 words. Statement, not question. "I design financial products." "Work that ships."
- **Section titles (H2)**: 2-5 words. "Selected work." "Recent writing." "About me."
- **Card titles (H4)**: 2-6 words. The project name, plain.
- **Eyebrow / sub-title (H6 or label)**: 1-3 words, UPPERCASE, often in gold. "Case study." "2024." "Fintech."

### When the visual voice and the writing voice conflict

Sometimes the layout wants a short heading and the content needs more setup. **Resolve in favor of the layout.** Move the context to the paragraph below the heading, not the heading itself.

## When this skill triggers

- Drafting any visible copy: hero text, button labels, error messages, empty states, form labels, captions
- Writing or editing case study bodies and post bodies
- Producing meta descriptions, OG titles, SEO descriptions
- Reviewing copy from collaborators or AI drafts
- Picking words for UI elements (nav labels, breadcrumbs, link text)
- Making layout decisions that interact with copy length

## UI copy specifically

- **Buttons say what happens.** "Send message" not "Submit". "Download CV (PDF, 240KB)" not "Click here"
- **Errors say what to do.** "Email address must include @" not "Invalid input"
- **Empty states are useful, not cute.** "No case studies yet. The first one will appear here once published." not "Nothing here... yet!"
- **Labels are sentence case in forms, UPPERCASE only on buttons and eyebrow labels**

## Examples

**Weak:** "I had the incredible opportunity to lead a transformative redesign that revolutionized how Equity Bank's customers experience digital onboarding across multiple African markets."

**Strong:** "I led the redesign of Equity Bank's digital onboarding for Kenya, Tanzania, and South Sudan over eight months. The team was four designers and six engineers. The launch covered 2.1 million existing customers."

---

**Weak:** Hero H1: "Welcome to Polca Creations — A Bespoke Studio Crafting Elevated Digital Experiences"

**Strong:** Hero H1: "I design financial products."
Sub: "Senior UX designer at Equity Bank Kenya. Solo studio for fintech and product work across East Africa."

---

**Weak:** Button: "Begin your bespoke design journey"

**Strong:** Button: "EMAIL LAWRENCE"

---

**Weak:** Card title: "A premium case study showcasing the elevated redesign of Equity Bank's onboarding"

**Strong:** Card title: "Equity onboarding redesign"
Card sub (eyebrow, gold): "EQUITY BANK · 2024"

---

**Weak:** Empty state: "Our curated collection is being thoughtfully prepared. Stay tuned for crafted insights."

**Strong:** Empty state: "No posts yet. First one in draft."

## Self-check before submitting copy

Read it aloud. If a phrase makes you slightly cringe, it's marketing voice. If you'd never say it out loud to a colleague, it doesn't belong on the site. If the heading would look ridiculous in 100px display type on aubergine, it's the wrong length. If you used any word from the "luxury voice" list, delete it.
