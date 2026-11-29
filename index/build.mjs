import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const pagesRoot = "/blork";

const sites = JSON.parse(await readFile(path.join(root, "sites.json"), "utf8"));
if (!Array.isArray(sites) || sites.length === 0) {
  throw new Error("sites.json must be a non-empty array");
}

const cards = sites
  .map((site) => {
    const slug = String(site.slug || "").trim();
    const title = String(site.title || "").trim();
    const summary = String(site.summary || "").trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`Invalid slug "${site.slug}". Use the folder name: lowercase letters, numbers, and hyphens.`);
    }
    if (!title) throw new Error(`Site "${slug}" needs a title`);
    const href = `${pagesRoot}/${slug}/`;
    return { slug, title, summary, href };
  })
  .map(
    (site) => `        <li>
          <a class="card" href="${escapeAttr(site.href)}">
            <p class="card__slug">${escapeText(site.slug)}</p>
            <h2>${escapeText(site.title)}</h2>
            <p>${escapeText(site.summary)}</p>
            <span class="card__go">Open site</span>
          </a>
        </li>`,
  )
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Practice sites</title>
    <meta name="description" content="Practice company sites published from this repository." />
    <link rel="stylesheet" href="${pagesRoot}/index.css" />
  </head>
  <body>
    <main>
      <header>
        <p class="kicker">Practice sites</p>
        <h1>A shelf of fictional companies</h1>
        <p class="lede">Each card opens a site built in this repository and published on GitHub Pages.</p>
      </header>
      <ul class="cards">
${cards}
      </ul>
    </main>
  </body>
</html>
`;

const css = `:root {
  color-scheme: light;
  --bg: #f3f0e8;
  --ink: #1c1915;
  --muted: #5e584f;
  --line: #ddd6c8;
  --card: #fffcf7;
  --accent: #1f5c6b;
  --accent-ink: #f7fbfb;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 18px/1.5 "Iowan Old Style", Palatino, "Palatino Linotype", Georgia, serif;
}

main {
  width: min(880px, calc(100% - 40px));
  margin: 0 auto;
  padding: 72px 0 96px;
}

.kicker {
  margin: 0 0 12px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}

h1 {
  margin: 0;
  font-size: clamp(40px, 6vw, 64px);
  font-weight: 560;
  letter-spacing: -0.03em;
  line-height: 1.02;
}

.lede {
  max-width: 38rem;
  margin: 16px 0 0;
  color: var(--muted);
}

.cards {
  display: grid;
  gap: 16px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.card {
  display: block;
  padding: 24px 24px 22px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  color: inherit;
  text-decoration: none;
}

.card:hover {
  border-color: #c9bfae;
}

.card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.card__slug {
  margin: 0 0 8px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.card h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 560;
  letter-spacing: -0.02em;
}

.card p {
  margin: 8px 0 0;
  color: var(--muted);
}

.card__go {
  display: inline-block;
  margin-top: 18px;
  padding: 8px 12px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--accent-ink);
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 14px;
  font-weight: 650;
}
`;

await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, "index.html"), html);
await writeFile(path.join(dist, "index.css"), css);
await writeFile(path.join(dist, ".nojekyll"), "");
console.log(`Wrote index for ${sites.length} site${sites.length === 1 ? "" : "s"}`);

function escapeText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeText(value).replaceAll('"', "&quot;");
}
