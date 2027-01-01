# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Commands and content recipes are in AGENTS.md:

@AGENTS.md

## Architecture

- **Content** lives in `src/content/` and is validated by `src/content.config.ts`. Pages read it through `src/lib/content.ts`, which also defines sorting, URLs and the year, tag and category archives.
- **Site settings** (navigation, contact links, analytics, comments, GitHub repositories, homepage tools) are in `src/data/site.ts`. The CV page renders `src/data/resume.json`, in JSON Resume format.
- **URLs are a contract.** They match the former Jekyll site, including `/feed.xml` and `/sitemap.xml`. `src/pages/sitemap.xml.ts` is written by hand, so add new top-level pages there.
- **GitHub page:** `src/lib/github.ts` fetches live data during the build and falls back to `src/data/github.json`. Visitors never call the API.
- **Images:** `src/lib/images.ts` loads project screenshots by path. Full-screen Mac screenshots (3456x2234) get a `menu-bar` class that crops the black strip at the top.
- **Comments** (Giscus) match threads by page title, so renaming a post with comments detaches its thread.

## Design

The theme is day and night. The homepage hero splits a world map of `src/data/places.json` at a draggable line, and the theme switch moves that line. The same yellow line appears on light/dark project covers and sliders. Use it only where something is really compared.

- Colours are CSS variables at the top of `src/styles/global.css`, set for light and for `[data-theme="dark"]`. The hero keeps its own fixed day and night colours.
- The single typeface is Fixel Display, from the Ukrainian company MacPaw.
- No UI framework: plain CSS and small scripts inside components. Everything must work with the keyboard, without JavaScript, and with reduced motion.
- `ProjectCard` renders a script next to its `<article>`, so grid rules use `:nth-of-type`, not `:nth-child`.

## Deployment

`.github/workflows/deploy.yml` builds, checks and publishes `dist/` to the `gh-pages` branch on every push to `master`, and weekly to refresh the GitHub page. Pull requests are built but not published. Pushes that change only Markdown files in the repository root do not deploy.

The previous Jekyll site is kept at the git tag `jekyll-final`.
