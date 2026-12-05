// Writes data/styles.json, data/benchmark.json, llms.txt, GALLERY.md, BENCHMARK.md and the Copilot
// plugin manifests in .github/plugin/ (mirrored from .claude-plugin/) from the style folders, and
// refreshes the gallery and benchmark blocks between their markers in README.md and its translations. Nothing else in a README is touched.
// Usage: npm run build-data        (write the files)
//        npm run check-data        (fail if the committed files are out of date; used in CI)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadPatterns } from "../lib/antislop.js";
import { BENCHMARK_END, BENCHMARK_START, buildBenchmarkJson, renderBenchmarkPage, renderReadmeBenchmark, runBenchmark } from "../lib/benchmark.js";
import { buildLlmsTxt, buildStylesJson } from "../lib/build.js";
import { loadGalleryInput, README_LANGUAGES, renderGalleryPage, renderReadmeGallery, replaceGalleryBlock, replaceMarkedBlock } from "../lib/gallery.js";
import { findRepoRoot } from "../lib/paths.js";
import { buildCopilotMarketplace, buildCopilotPlugin } from "../lib/distribution.js";

const root = findRepoRoot();
const gallery = loadGalleryInput(root);
const styles = gallery.styles;
const readJson = (file: string) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const benchmark = runBenchmark(gallery, loadPatterns(root));

const outputs: [string, string][] = [
  [path.join("data", "styles.json"), buildStylesJson(styles)],
  [path.join("data", "benchmark.json"), buildBenchmarkJson(benchmark)],
  ["llms.txt", buildLlmsTxt(styles)],
  ["GALLERY.md", renderGalleryPage(gallery)],
  ["BENCHMARK.md", renderBenchmarkPage(benchmark)],
  [path.join(".github", "plugin", "plugin.json"), buildCopilotPlugin(readJson(path.join(".claude-plugin", "plugin.json")))],
  [path.join(".github", "plugin", "marketplace.json"), buildCopilotMarketplace(readJson(path.join(".claude-plugin", "marketplace.json")))],
];
const errors: string[] = [];
for (const [file, lang] of README_LANGUAGES) {
  const full = path.join(root, file);
  if (!existsSync(full)) continue;
  const withGallery = replaceGalleryBlock(readFileSync(full, "utf8"), renderReadmeGallery(gallery, lang));
  if (withGallery === undefined) {
    errors.push(`${file} has no gallery markers.`);
    continue;
  }
  const updated = replaceMarkedBlock(withGallery, BENCHMARK_START, BENCHMARK_END, renderReadmeBenchmark(benchmark, lang));
  if (updated === undefined) errors.push(`${file} has no benchmark markers.`);
  else outputs.push([file, updated]);
}
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

if (process.argv.includes("--check")) {
  const stale = outputs.filter(([file, text]) => {
    const full = path.join(root, file);
    return !existsSync(full) || readFileSync(full, "utf8") !== text;
  });
  if (stale.length > 0) {
    console.error(`Out of date: ${stale.map(([f]) => f).join(", ")}. Run npm run build-data and commit the result.`);
    process.exit(1);
  }
  console.log("Generated files are up to date.");
} else {
  for (const [file, text] of outputs) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), text);
  }
  console.log(`Wrote ${outputs.map(([f]) => f).join(", ")} for ${styles.length} styles.`);
}
