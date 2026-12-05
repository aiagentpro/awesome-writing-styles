// Builds the GitHub Pages website into a folder. CI runs it in .github/workflows/pages.yml; nothing it
// writes is committed.
// Usage: npm run site -- --out ../_site

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadPatterns } from "../lib/antislop.js";
import { runBenchmark } from "../lib/benchmark.js";
import { loadGalleryInput } from "../lib/gallery.js";
import { findRepoRoot } from "../lib/paths.js";
import { renderSite, siteData } from "../lib/website.js";

const outIndex = process.argv.indexOf("--out");
const out = outIndex === -1 ? undefined : process.argv[outIndex + 1];
if (!out) {
  console.error("Usage: npm run site -- --out <folder>");
  process.exit(1);
}

const root = findRepoRoot();
const input = loadGalleryInput(root);
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "index.html"), renderSite(siteData(input), runBenchmark(input, loadPatterns(root))));
writeFileSync(path.join(out, ".nojekyll"), "");
// Published alongside the page so agents and tools can fetch them from the site too.
for (const [from, to] of [
  ["llms.txt", "llms.txt"],
  [path.join("data", "styles.json"), "styles.json"],
  [path.join("data", "benchmark.json"), "benchmark.json"],
  [path.join("docs", "launch", "social-preview.png"), "social-preview.png"],
]) {
  copyFileSync(path.join(root, from!), path.join(out, to!));
}
console.log(`Wrote the website for ${input.styles.length} styles to ${out}.`);
