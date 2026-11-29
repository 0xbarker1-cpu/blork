# Practice sites

This repository publishes every practice site to GitHub Pages from one workflow. The project site is [https://0xbarker1-cpu.github.io/blork/](https://0xbarker1-cpu.github.io/blork/).

Each folder under `sites/` is its own static export. A push to `main` builds every site, generates the index from `sites.json`, and deploys them as one Pages artifact.

| Path | What it is |
| --- | --- |
| `sites/<slug>/` | One site. The folder name is the URL slug. |
| `sites.json` | The index list. Only sites named here appear on the home page. |
| `index/build.mjs` | Writes the home page into `dist/`. |

Current sites:

- [Blork Trading Company](https://0xbarker1-cpu.github.io/blork/blork-trading/) in `sites/blork-trading/`

## Add a site

1. Create `sites/<slug>/`. The folder name is the public slug: lowercase letters, numbers, and hyphens. The site must build with `npm run build` and write a static export to `out/`.
2. Set Next `basePath` and `assetPrefix` to `/blork/<slug>` (the same string, including the repository name). Also set `output: 'export'`. Root-absolute links, images, fonts, and scripts need that prefix, or they will request `https://0xbarker1-cpu.github.io/...` instead of `https://0xbarker1-cpu.github.io/blork/<slug>/...`.
3. Add one object to `sites.json` with `slug` (the folder name), `title`, and `summary`. The index links to `/blork/<slug>/`.
4. Push to `main`. The workflow installs, builds, and publishes the new folder beside the others.

`node_modules`, `.next`, and `out` are gitignored. Do not commit them.

To work on Blork locally:

```bash
cd sites/blork-trading
npm install
npm run dev
```
