---
name: one-more-island-design
description: Design and implement the One More Island website around its novel, readers, and dark coastal literary identity.
---

# One More Island: website design system

One More Island is the home of Richard W. Bown's novel of the same name. The
site should introduce the book and its world, then make it easy for readers to
stay in touch. It is an Astro site deployed to GitHub Pages.

## 1. Message and purpose

### Core positioning

An editorial home for a contemporary novel about Peter Watchett, Sandport, and
the possibility of starting again. The novel and its human concerns are the
identity of this site; it is not a general author résumé or a technology site.

### Who is this site for?

Readers discovering the book through a recommendation, search, or the author.
They may be meeting Richard or the story for the first time, so give them a
clear, warm introduction without assuming prior knowledge.

### What the site is for

Help visitors understand the book's mood and premise, see its cover, read a
small taste of its voice, and find a simple way to receive occasional updates.
Newsletter invitations should be clear and low-pressure, with consent and
privacy presented plainly.

### Themes and voice

Literary, intimate, grounded, quietly hopeful, and attentive to place. Let the
writing and cover do the expressive work. Avoid sales language, false urgency,
and claims the book itself does not support.

## 2. UI principles

### Editorial, not templated

- Treat the novel as the centre of the experience. Establish a clear reading
  order: book cover, Peter's story and a passage from the novel first; the
  fuller précis, publication timing, and a quiet newsletter invitation later.
- Let the cover carry the book title. Lead with the story rather than repeating
  the title as a large headline or making a promise about what the book will do.
- Keep headings sparse. Let the characters, story details, and the writing
  itself carry the page instead of adding labels to every section.
- Do not put a newsletter or other conversion button in the book introduction.
  Make the book cover and its contents the reason to stay on the page.
- Use generous space so visitors can pause and read. Content should feel
  personal, not squeezed into a funnel.
- Use a small number of purposeful sections rather than generic cards,
  dashboards, badges, or repeated calls to action.
- Let book artwork and carefully chosen words carry the visual identity.
  Supporting decoration should suggest Sandport and the coast without
  competing with either.
- Keep the author and book context human and specific; do not turn the site
  into a product pitch.

### Tone and visual restraint

- Use the existing dark theme as the only theme. Do not add a theme switch,
  light palette, OS-theme detection, or theme preference storage.
- Preserve the site's dark coastal identity: deep blue-green backgrounds,
  quiet sea-glass details, warm paper-like text, and a restrained coral accent.
- Keep surfaces calm and mostly flat. Use contrast, alignment, typography, and
  spacing before adding panels, borders, shadows, or rounded containers.
- Avoid gradients, glossy effects, generic SaaS styling, excessive animation,
  decorative icons without a clear purpose, and unnecessary visual novelty.
- Maintain a strong sense of space on large screens without sacrificing a
  compact, readable flow on phones.

### Typography

- Use DM Sans consistently for navigation, paragraphs, forms, and other
  interface text and all headings, matching Richard's author site. Reserve
  Fraunces for an occasional literary detail such as a passage from the novel.
- Keep those type roles consistent across every page. Establish hierarchy
  through size, weight, measure, and whitespace rather than adding typefaces
  or ornamental treatments.
- Keep paragraphs to comfortable line lengths and provide enough line-height
  for unhurried reading.

### Colour and contrast

Use the existing dark-theme values in `src/styles/theme.css` as the fixed site
palette. Do not add one-off colours where a token or a restrained neutral will
work.

| Token             | Value     |
| ----------------- | --------- |
| Background        | `#13222a` |
| Foreground        | `#ede7da` |
| Accent            | `#e8794f` |
| Accent foreground | `#13222a` |
| Muted surface     | `#1b2f39` |
| Muted text        | `#a9b6bc` |
| Border            | `#2e4652` |
| Sea detail        | `#7fc0cc` |
| Soft sea surface  | `#1f3b46` |

Preserve readable contrast for text, controls, focus indicators, and links.
Never use colour alone to communicate a state.

## 3. Interaction and accessibility

- Keep semantic landmarks, a working skip link, descriptive image text, and
  visible keyboard focus.
- Make navigation, newsletter controls, and links usable by keyboard and at
  touch-sized viewports.
- Respect reduced-motion preferences and do not make animation necessary to
  understand the page.
- Keep newsletter consent and privacy links visible and understandable.

## 4. Implementation conventions

- Follow the repository's Astro, TypeScript, Tailwind CSS, and component
  conventions. Prefer existing tokens and components over parallel systems.
- Keep the site statically renderable and avoid adding client-side state when
  plain HTML and CSS are sufficient.
- Keep assets in `public/` or the existing asset pipeline and use paths that
  work in the production build.
- Validate changes with the repository's existing lint, formatting, and build
  commands. Use a local preview to inspect the rendered page at desktop and
  mobile widths before considering a design complete.
