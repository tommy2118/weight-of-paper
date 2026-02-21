# CLAUDE.md

## Project Overview

"The Weight of Paper" is a single literary essay by Tommy A. Caruso Sr. about a military veteran sitting alone at a bar, reflecting on twenty years of service while listening to loud civilians posture about things they've never done. The piece is contemplative, quiet, and heavy. The site exists to present this story — nothing else. No blog, no portfolio, no about page. The story is the homepage.

## Stack

- Eleventy 3.1.x (static site generator)
- Tailwind CSS 4.1.x (CSS-first configuration via `@theme`)
- Stimulus 3.2.x (one controller: reading progress)
- Nunjucks (templating)
- Google Fonts (Lora, serif — story body only)

No DaisyUI. No analytics. No contact forms. No build tools beyond what the spec requires.

## Design Direction

### Mood

Bar lighting. Bourbon amber. Cigarette smoke. The design should feel like sitting alone in a dim room reading something that matters. Dark-first, no light mode toggle — the darkness is the experience.

### Color Palette (OKLCH)

All colors use OKLCH with warm hues. No neutral grays — everything leans warm (hue ~50-80).

```css
@theme {
  --color-surface-900: oklch(0.14 0.01 50);    /* deepest background */
  --color-surface-800: oklch(0.20 0.01 50);    /* raised surface, footer */
  --color-text: oklch(0.88 0.02 80);           /* story body text, warm off-white */
  --color-text-muted: oklch(0.55 0.02 60);     /* attribution, footer text */
  --color-accent: oklch(0.65 0.12 65);         /* bourbon amber — progress bar, rules */
  --color-accent-muted: oklch(0.45 0.08 65);   /* dimmed amber — hover, borders */
}
```

Not pure black. Not pure white. The palette breathes warmth.

### Typography

- **Story body:** Lora (Google Fonts), 400 and 400 italic only. No bold weights — the story has no bold.
- **UI text:** System sans-serif stack (`system-ui, -apple-system, sans-serif`). Attribution line, footer, meta.
- **Line height:** 1.8 for story prose. Generous — let the text breathe.
- **Max width:** `38rem` for the prose column. Comfortable reading measure.

```css
@theme {
  --font-story: "Lora", "Georgia", "Times New Roman", serif;
  --font-ui: system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

### Layout

Radically simple. Top to bottom:

1. **Title** — Lora italic, centered, generous top padding
2. **Author attribution** — small, sans-serif, muted color, centered
3. **Thin horizontal rule** — accent color, narrow width
4. **Story prose** — 38rem max-width, centered, 1.8 line-height
5. **Footer** — minimal, muted, author name and year

No nav bar. No sidebar. No hero image. No decorative elements beyond the rule.

### Spacing

- Generous vertical whitespace between sections. `py-16` minimum on mobile, `py-24` on desktop.
- Paragraph spacing via margin-bottom, not double line breaks.
- The page should feel unhurried.

### Mobile

- Prose column is already narrow (38rem), so responsive behavior is minimal.
- Reduce vertical padding on mobile. Title size scales down.
- Reading progress bar works at all widths.

### Print Styles

Someone will print this. Print styles are not optional.

- White background, dark text
- Lora font preserved (it's a system-installable font, and the serif fallback is fine)
- Author attribution appears as footer
- Reading progress bar hidden
- No Stimulus controllers rendered
- Clean, readable, respectful of the text

## Key Files

| File | Purpose |
|------|---------|
| `eleventy.config.js` | Build configuration, pathPrefix for GitHub Pages |
| `src/assets/css/main.css` | Tailwind theme tokens, prose styling, print styles |
| `src/assets/js/application.js` | Stimulus setup, reading-progress registration |
| `src/assets/js/controllers/reading_progress_controller.js` | Scroll progress bar |
| `src/_data/site.json` | Site metadata (title, author, description, URL) |
| `src/_includes/layouts/base.njk` | HTML shell — no nav partial |
| `src/_includes/layouts/story.njk` | Story-specific layout: title block, rule, prose wrapper |
| `src/_includes/partials/head.njk` | `<head>` contents, Google Fonts link, OG meta |
| `src/_includes/partials/footer.njk` | Minimal footer: author, year |
| `src/_includes/partials/scripts.njk` | Stimulus importmap, application.js |
| `src/index.md` | The story (markdown with frontmatter, uses story.njk layout) |

### Files This Project Does NOT Have

- `src/_includes/partials/nav.njk` — no navigation
- `src/_data/navigation.json` — no navigation
- `src/about.njk`, `src/contact.njk` — single page site
- `src/content/`, `src/portfolio/` — no collections
- `src/assets/fonts/` — Lora loaded via Google Fonts CDN
- `src/404.njk` — single page, no routes to 404 from

## Stimulus Controllers

| Controller | Status | Purpose |
|------------|--------|---------|
| `reading_progress_controller.js` | **Use** | Bourbon-amber progress bar, fixed top |
| `toggle_controller.js` | Skip | No toggleable elements |
| `mobile_nav_controller.js` | Skip | No navigation |
| `form_controller.js` | Skip | No forms |
| `animate_controller.js` | Skip | No scroll animations — content appears immediately |
| `clipboard_controller.js` | Skip | No share/copy functionality |
| `analytics_controller.js` | Skip | No analytics for v1 |

The reading progress controller needs one modification from the spec version: the progress bar color should use `var(--color-accent)` instead of `var(--color-primary)`.

## Content Strategy

- **The story is the homepage.** `src/index.md` uses the `story.njk` layout and contains the full text of "The Weight of Paper."
- **No collections.** No posts, no tags, no dates. One piece of content.
- **site.json is minimal.** Name, author, description, URL, language, theme color. No phone, no social, no analytics, no forms.
- **OG meta matters.** The story should share well — title, description, and a solid OG image (can be generated later, use a placeholder path for now).

## Conventions

### From the Spec (follow exactly)

- ESM everywhere (`"type": "module"` in package.json)
- Three npm scripts only: `dev`, `build`, `clean`
- CSS processing via `eleventy.before` hook (no separate PostCSS config file)
- Stimulus via CDN importmap (no npm bundle for production)
- Controllers named `[name]_controller.js`, registered explicitly in `application.js`
- `@source` directives in main.css for Tailwind class detection
- `| url` filter on all asset paths for pathPrefix support
- Layouts in `src/_includes/layouts/`, partials in `src/_includes/partials/`

### Project-Specific

- **No nav partial include in base.njk.** The `base.njk` for this project omits the nav include entirely.
- **story.njk extends base.njk.** Adds the title block, horizontal rule, prose wrapper `<article>`, and reading-progress controller attachment.
- **Prose styling lives in `@layer components`** as a `.prose-story` class. Not inline utilities on every paragraph — the markdown renderer produces bare `<p>` tags.
- **All colors reference theme tokens.** No hardcoded hex or oklch values in templates or component styles. Always `var(--color-*)` or the corresponding Tailwind class.
- **Commit messages explain why.** Not "add footer" but "add minimal footer with author attribution for print and screen."

## Deployment

- **Repo:** `weight-of-paper` on GitHub (tommy2118)
- **URL:** `tommy2118.github.io/weight-of-paper/`
- **pathPrefix:** `process.env.GITHUB_ACTIONS ? "/weight-of-paper/" : "/"`
- **Deploy workflow:** `.github/workflows/deploy.yml` per spec

## Implementation Sequence

Ordered tasks, each scoped to roughly one day of work.

### Task 1: Scaffold

Set up the project skeleton so `npm run dev` starts without errors.

- `package.json` (name: `weight-of-paper`, minimal deps per spec)
- `eleventy.config.js` (passthrough copies, CSS processing hook, pathPrefix)
- `.gitignore`
- `src/_data/site.json` (minimal: name, author, description, url, language, theme color)
- `src/assets/css/main.css` (Tailwind import, @source directives, empty @theme block)
- `src/assets/js/application.js` (Stimulus setup, no controllers yet)
- `src/index.md` (placeholder frontmatter, "Hello world" body)
- `src/_includes/layouts/base.njk` (HTML shell, no nav include)
- `src/_includes/partials/head.njk`
- `src/_includes/partials/footer.njk` (placeholder)
- `src/_includes/partials/scripts.njk`
- `.github/workflows/deploy.yml`
- `npm install` and verify `npm run dev` works

### Task 2: Design Tokens and Base Styles

Establish the visual identity so the page looks right before the story goes in.

- Populate `@theme` block with full color palette, font stacks, and any custom spacing
- Add Google Fonts `<link>` for Lora (400, 400i) in `head.njk`
- Style `base.njk` body: dark background, warm text color
- Build `.prose-story` component class in `@layer components`: max-width, line-height, paragraph spacing, first-line/drop-cap if appropriate, blockquote styling
- Style the horizontal rule (thin, accent color, centered, constrained width)
- Build footer: author name, year, muted color, centered
- Add `prefers-reduced-motion` media query
- Verify: page renders with correct colors, fonts load, dark background fills viewport

### Task 3: Story Layout and Content

Create the story-specific layout and drop in the actual content.

- Create `src/_includes/layouts/story.njk` extending `base.njk`: title in Lora italic, author attribution, horizontal rule, `<article>` prose wrapper
- Move story text into `src/index.md` with proper frontmatter (layout: `layouts/story.njk`, title, author, description)
- Tune typography: verify line-height, paragraph spacing, and reading measure look right in the browser
- Test at mobile widths — adjust padding, title size
- Add print styles (needs real content to verify: white bg, dark text, Lora preserved, attribution footer, progress bar hidden)
- Verify print stylesheet renders cleanly (`Cmd+P` preview)

### Task 4: Reading Progress and Polish

Add the one interactive behavior and finalize details.

- Create `src/assets/js/controllers/reading_progress_controller.js` (per spec, with accent color)
- Register in `application.js`
- Add `.reading-progress` utility in main.css using `var(--color-accent)`
- Attach controller to `<body>` in `base.njk` (or `story.njk`)
- Wire up OG meta tags in `head.njk` (title, description, URL — image placeholder is fine)
- Populate `site.json` with final metadata
- Final review: accessibility (focus states, color contrast WCAG AA), responsive behavior, print styles
- `npm run build` produces clean `dist/`

### Task 5: Deploy

Ship it.

- Initialize git repo
- Create GitHub repo (`weight-of-paper`)
- Enable GitHub Pages (source: GitHub Actions)
- Push to `main`, verify deploy workflow succeeds
- Verify site at `tommy2118.github.io/weight-of-paper/`
- Create `README.md` per spec requirements

## Current State

Blank canvas. Two files exist:

- `STATIC_SITE_SPEC.md` — the canonical build specification (read-only reference)
- `the-weight-of-paper.md` — the story source text (will be moved to `src/index.md` during Task 3)

Nothing is scaffolded. No `package.json`, no `node_modules`, no `src/` directory.
