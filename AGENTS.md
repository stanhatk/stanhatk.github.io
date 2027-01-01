# AGENTS.md

Personal portfolio and journal at https://stanhatk.github.io, built with [Astro](https://astro.build) and hosted on GitHub Pages. Output is fully static.

## Commands

```bash
pnpm install
pnpm dev            # http://localhost:4321 with live reload
pnpm build          # builds to dist/ (slow the first time: it optimises every screenshot, then caches)
pnpm preview        # serves dist/
pnpm check          # type and content schema check
pnpm check:links    # checks internal links and images in dist/; run pnpm build first
pnpm format         # Prettier; format:check runs in CI
```

There is no unit test suite. `check`, `build` and `check:links` are the tests, and CI runs all three.

## Add a project

1. Put screenshots in `src/assets/projects/<name>/`.
2. Create `src/content/projects/<name>.mdx`. The file name becomes the URL `/projects/<name>/`.

```mdx
---
title: "Project name"
description: "One line shown on the card and under the title"
cover: ../../assets/projects/<name>/front.png
order: 15
tags: [Vue, TypeScript]
links:
  - label: Visit site
    url: https://example.com
---

<Gallery
  images={[
    ["<name>/list.png", "Project list"],
    ["<name>/detail.png", "Project detail"],
  ]}
  caption="What these screens show"
/>

<Compare pairs={[["<name>/light.png", "<name>/dark.png"]]} caption="Light and dark themes" />
```

- `order`: lowest first. Existing projects are spaced by 10, so new ones fit in between.
- `featured: true` shows it on the homepage, which takes the first five.
- `coverDark`: the cover screen in dark mode. It turns the cover into a light/dark slider. Keep this slider for any project with both themes.
- `coverFocus`: CSS `object-position` if the card crops the cover badly. `coverCaption`: text under the cover.
- `tags`: technologies. The portfolio page offers a filter for tags used by at least two projects.
- `Gallery`, `Compare` and `Video` need no import. A wrong image path fails the build.
- Only state facts the owner has given; do not invent technologies, clients or results.

## Add a journal post

Create `src/content/posts/YYYY-MM-DD-slug.md` with `title`, `date`, `description`, `tags`, `categories` and optionally `comments: true`. It is published at `/blog/YYYY/slug/`.
