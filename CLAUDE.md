# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Commands, content directories and basic gotchas are in AGENTS.md:

@AGENTS.md

## Additional commands

The dev server runs at `http://localhost:8080` with live reload. There is no test suite; check changes with a build and the rendered page.

```bash
# One-off build in Docker, without local Ruby
docker compose run --rm --entrypoint "" jekyll bash -c "bundle install && bundle exec jekyll build"

# Format a single file
npx prettier --write _projects/foo.md
```

- `npx prettier . --check` already fails on several files, and no CI workflow enforces it. Format only the files you touch.
- Avoid `bin/deploy`: it force-pushes `gh-pages` and deletes everything in the working directory except `_site`, `.git`, `CNAME` and `.gitignore`, including gitignored files. Deploy by pushing to `master`.

## Architecture

**Config drives rendering.** `_config.yml` holds site-wide feature flags (`enable_*`), social links, collections, scholar settings, and CDN URLs, versions and SRI hashes under `third_party_libraries`. Templates read these through `site.*`. When bumping a library version, update its `integrity` hashes too, or browsers will block it.

**Page assembly.** Most layouts wrap `_layouts/default.liquid`, which includes `head.liquid` and every `_includes/scripts/*.liquid`. Each script include decides for itself whether to emit anything, based on site flags or page front matter. A new JS feature usually needs its CSS in `head.liquid`, a script include, and a library entry in `_config.yml`.

Front matter that loads optional libraries: `images.compare`, `images.slider`, `chart.chartjs`, `chart.echarts`, `chart.vega_lite`, `mermaid.enabled`, `map`, `code_diff`, `tikzjax`, `pseudocode`, `pretty_table`, `toc.sidebar`, `toc.beginning`. Without the matching flag, the markup renders but does nothing.

**CV.** `/cv/` renders `assets/json/resume.json` (loaded into `site.data.resume` by jekyll-get-json), with sections chosen by `jsonresume` in `_config.yml`. `_data/cv.yml` is only a fallback when no resume data exists and still holds the theme's Einstein sample, so edit `resume.json` even though the README points to `cv.yml`.

**Projects.** `_pages/projects.md` lists only the categories in its `display_categories` (currently `work`), sorted by ascending `importance`. A project with any other `category` gets a page but no card. Project screenshots live in `assets/img/<project>/`.

**Images.** Use `{% include figure.liquid path="assets/img/..." %}`. It references `-480`, `-800` and `-1400` `.webp` variants that jekyll-imagemagick generates at build time; do not create or commit them.

**Navigation.** The navbar is built from `_pages/` front matter: `nav: true` and `nav_order`.

**Styling.** `assets/css/main.scss` imports the `_sass/` partials and is itself processed by Liquid. Light and dark colors are CSS variables in `_sass/_themes.scss`. Production CSS goes through PurgeCSS, so a class that appears only in strings built at runtime can be stripped in production while working locally.

**Theme leftovers.** Many posts, news items, `_bibliography/papers.bib` and pages are al-folio demo content. Hidden ones use `published: false` or `nav: false`. `CUSTOMIZE.md`, `FAQ.md` and `INSTALL.md` are upstream docs, useful for theme features but not specific to this site.

## CI details

- `deploy.yml` has a path filter: pushes that change only `.scss`, `.bib`, `.rb` or `Gemfile` outside `assets/` do not deploy. Trigger the workflow manually (`workflow_dispatch`) in that case.
- `main.yml` runs monthly to sync changes from upstream `alshedivat/al-folio`.
- Root-level Markdown files are copied into the public site unless listed under `exclude` in `_config.yml`, as this file and `AGENTS.md` are.
