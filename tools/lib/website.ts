// The website for GitHub Pages: one static page with every style, a switcher for the 6 standard
// prompts, the benchmark summary and the install command. Built by scripts/site.ts in CI and deployed
// by .github/workflows/pages.yml. Answers come only from the generated examples, like the gallery.

import type { BenchmarkResult } from "./benchmark.js";
import { BASELINE_STYLE, toCell, type GalleryInput } from "./gallery.js";
import { readExample } from "./launch.js";
import { HF_DATASET_URL, PAGES_URL, REPO_URL, SUMMARY, TAGLINE } from "./project.js";
import { CATEGORIES, type Style } from "./styles.js";

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** JSON that is safe inside a <script> element. */
export const scriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

function ordered(styles: Style[]): Style[] {
  const rank = (s: Style) => CATEGORIES.indexOf(s.meta.category);
  return [...styles].sort((a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug));
}

export interface SiteData {
  prompts: { id: string; title: string; prompt: string }[];
  /** The baseline style's "before" answers, one per prompt, as HTML. */
  without: string[];
  styles: { slug: string; name: string; category: string; descriptor: string; answers: string[] }[];
}

export function siteData(input: GalleryInput, baselineSlug: string = BASELINE_STYLE): SiteData {
  const answers = (slug: string, side: "before" | "after") => {
    const md = input.examples.get(slug);
    return input.prompts.map((_, i) => {
      const pair = md ? readExample(md, i + 1) : undefined;
      return pair ? toCell(pair[side]) : "";
    });
  };
  return {
    prompts: input.prompts.map((p) => ({ id: p.id, title: p.title, prompt: p.prompt })),
    without: answers(baselineSlug, "before"),
    styles: ordered(input.styles)
      .filter((s) => input.examples.has(s.slug))
      .map((s) => ({ slug: s.slug, name: s.meta.name, category: s.meta.category, descriptor: s.meta.descriptor, answers: answers(s.slug, "after") })),
  };
}

const CSS = `
:root{--bg:#fafaf9;--fg:#1c1917;--muted:#57534e;--line:#e7e5e4;--card:#fff;--accent:#1d4ed8;--warn:#b42318;--warnbg:#fff4f2}
@media (prefers-color-scheme:dark){:root{--bg:#0c0a09;--fg:#f5f5f4;--muted:#a8a29e;--line:#292524;--card:#1c1917;--accent:#93c5fd;--warn:#fca5a5;--warnbg:#2a1210}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--accent)}
main,header,footer{max-width:1120px;margin:0 auto;padding:0 20px}
header{padding-top:56px;padding-bottom:8px}
h1{font-size:clamp(28px,5vw,44px);line-height:1.15;margin:0 0 12px;letter-spacing:-.02em}
.lede{font-size:18px;color:var(--muted);max-width:680px;margin:0 0 24px}
.install{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.install code{overflow-wrap:anywhere;max-width:100%;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 14px;font-size:15px}
button,select,input{font:inherit;color:inherit}
button{background:var(--fg);color:var(--bg);border:0;border-radius:8px;padding:10px 14px;cursor:pointer}
.links{margin-top:16px;display:flex;gap:16px;flex-wrap:wrap}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:12px;margin:40px 0 8px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px}
.stat b{display:block;font-size:26px}
.stat span{color:var(--muted);font-size:14px}
.note{color:var(--muted);font-size:14px}
.controls{display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin:40px 0 16px}
.controls label{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--muted)}
.controls select,.controls input{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-width:220px;max-width:100%}
.prompt{font-size:15px;color:var(--muted);margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:8px}
.card.without{background:var(--warnbg);border-color:var(--warn)}
.card h3{margin:0;font-size:17px}
.card .cat{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.card .desc{font-size:14px;color:var(--muted);margin:0}
.card .answer{font-size:15px;border-top:1px solid var(--line);padding-top:10px;overflow-wrap:anywhere}
.card .actions{margin-top:auto;font-size:14px;display:flex;gap:12px}
footer{padding-top:40px;padding-bottom:56px;color:var(--muted);font-size:14px}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
`;

const SCRIPT = `
const data = JSON.parse(document.getElementById("data").textContent);
const repo = document.body.dataset.repo;
const promptSel = document.getElementById("prompt");
const catSel = document.getElementById("category");
const search = document.getElementById("search");
const grid = document.getElementById("grid");
const promptText = document.getElementById("prompt-text");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
data.prompts.forEach((p, i) => promptSel.add(new Option(p.title, String(i))));
[...new Set(data.styles.map((s) => s.category))].forEach((c) => catSel.add(new Option(c, c)));
function render() {
  const i = Number(promptSel.value);
  const q = search.value.trim().toLowerCase();
  promptText.textContent = "Prompt: " + data.prompts[i].prompt;
  const cards = [];
  if (data.without[i] && !catSel.value && !q) {
    cards.push('<article class="card without"><span class="cat">Baseline</span><h3>Without a style</h3><p class="desc">The same model with no style file.</p><div class="answer">' + data.without[i] + "</div></article>");
  }
  for (const s of data.styles) {
    if (catSel.value && s.category !== catSel.value) continue;
    if (q && !(s.name + " " + s.descriptor + " " + s.slug).toLowerCase().includes(q)) continue;
    cards.push('<article class="card"><span class="cat">' + esc(s.category) + "</span><h3>" + esc(s.name) + '</h3><p class="desc">' + esc(s.descriptor) + '</p><div class="answer">' + s.answers[i] + '</div><div class="actions"><a href="' + repo + "/blob/main/styles/" + s.slug + '/WRITING.md">WRITING.md</a><a href="' + repo + "/blob/main/styles/" + s.slug + '/examples.md">All examples</a></div></article>');
  }
  grid.innerHTML = cards.join("") || '<p class="note">No style matches.</p>';
}
promptSel.addEventListener("change", render);
catSel.addEventListener("change", render);
search.addEventListener("input", render);
document.getElementById("copy").addEventListener("click", (e) => {
  navigator.clipboard.writeText(document.getElementById("cmd").textContent).then(() => { e.target.textContent = "Copied"; });
});
render();
`;

/** index.html for GitHub Pages. */
export function renderSite(data: SiteData, benchmark: BenchmarkResult): string {
  const shorter = Math.round((1 - benchmark.after.words / benchmark.before.words) * 100);
  const stat = (value: string, label: string) => `<div class="stat"><b>${value}</b><span>${label}</span></div>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Awesome Writing Styles</title>
<meta name="description" content="${escapeHtml(SUMMARY)}">
<link rel="canonical" href="${PAGES_URL}">
<meta property="og:title" content="Awesome Writing Styles">
<meta property="og:description" content="${escapeHtml(TAGLINE)}">
<meta property="og:url" content="${PAGES_URL}">
<meta property="og:image" content="${PAGES_URL}social-preview.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt">
<style>${CSS}</style>
</head>
<body data-repo="${REPO_URL}">
<header>
<h1>${escapeHtml(TAGLINE)}</h1>
<p class="lede">${escapeHtml(SUMMARY)} Works in Claude Code, Codex, Cursor, Copilot and any agent that reads project instructions.</p>
<div class="install"><code id="cmd">npx awesome-writing-styles add plain-english</code><button id="copy" type="button">Copy</button></div>
<p class="note">Or generate one from your own site: <code>npx awesome-writing-styles init https://your-site.com</code>. Then check any text: <code>npx awesome-writing-styles check &lt;file&gt;</code>.</p>
<div class="links"><a href="${REPO_URL}">GitHub</a><a href="https://www.npmjs.com/package/awesome-writing-styles">npm</a><a href="${REPO_URL}/blob/main/BENCHMARK.md">Benchmark</a><a href="${HF_DATASET_URL}">Hugging Face</a><a href="llms.txt">llms.txt</a><a href="styles.json">styles.json</a></div>
</header>
<main>
<section aria-labelledby="bench">
<h2 id="bench" class="note">Benchmark: ${benchmark.before.answers} answers to the same ${benchmark.prompts} prompts, with and without a style</h2>
<div class="stats">
${stat(`${benchmark.before.matches} → ${benchmark.after.matches}`, "anti-slop pattern matches")}
${stat(`${benchmark.before.exclamations} → ${benchmark.after.exclamations}`, "exclamation marks")}
${stat(`${shorter}%`, shorter >= 0 ? "shorter answers" : "longer answers")}
</div>
<p class="note">Counted from the committed examples, with no model judging. <a href="${REPO_URL}/blob/main/BENCHMARK.md">What these numbers do and do not show</a>.</p>
</section>
<section aria-labelledby="styles">
<div class="controls">
<h2 id="styles" style="margin:0 auto 0 0">${data.styles.length} presets, same prompt</h2>
<label>Prompt <select id="prompt"></select></label>
<label>Category <select id="category"><option value="">All categories</option></select></label>
<label>Search <input id="search" type="search" placeholder="stripe, plain, playful"></label>
</div>
<p class="prompt" id="prompt-text"></p>
<div class="grid" id="grid" aria-live="polite"></div>
</section>
</main>
<footer>
<p>Same model, output unedited. Styles named "-inspired" describe publicly observable writing patterns and are not affiliated with or endorsed by the companies they name. Content is CC0 1.0. <a href="${REPO_URL}">Contribute a style on GitHub</a>.</p>
</footer>
<script type="application/json" id="data">${scriptJson(data)}</script>
<script>${SCRIPT}</script>
</body>
</html>
`;
}
