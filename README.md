# stanhatk.github.io

Personal portfolio and journal: [stanhatk.github.io](https://stanhatk.github.io/)

Built with [Astro](https://astro.build) and hosted on [GitHub Pages](https://pages.github.com/).

## Local development

Requires Node.js 24 and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/stanhatk/stanhatk.github.io.git
cd stanhatk.github.io
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321` with live reload.

## Editing

| What                                    | Where                   |
| --------------------------------------- | ----------------------- |
| Projects                                | `src/content/projects/` |
| Project screenshots                     | `src/assets/projects/`  |
| Journal posts                           | `src/content/posts/`    |
| CV                                      | `src/data/resume.json`  |
| Countries on the map                    | `src/data/places.json`  |
| Contact links, navigation, GitHub repos | `src/data/site.ts`      |
| Homepage text                           | `src/pages/index.astro` |
| Colours and styles                      | `src/styles/global.css` |

See [AGENTS.md](AGENTS.md) for step-by-step recipes to add a project or a post.

## License

MIT
